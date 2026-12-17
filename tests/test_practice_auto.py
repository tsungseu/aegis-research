"""Run both paper adapters against disposable accounts. No broker and no external feeds."""
import datetime as dt
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import tempfile
import threading
import time
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd

from src import practice_auto as auto, practice_sync as sync
from src.data_manager import DataManager
from src.desk import Workstation
from src.feeds import FeedJobs
from src.mobile import MobileService
from src.practice import GIFT, save
from src.strategy_engine import QuantEngine
from src.practice_quotes import SEED, NY, FUNDS, PracticeQuotes


class AutomaticPaperTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.cfg = Path(__file__).parent / "fixtures/universe.yaml"
        self.dm = DataManager(self.cfg, self.root)
        self.web = Workstation(self.dm, {}, FeedJobs())
        self.wx = MobileService(lambda: DataManager(self.cfg, self.root))
        self.addCleanup(self.wx.feed.close)
        self.frame = pd.read_parquet(SEED)
        self.day = self.frame.date.max()
        self.quotes = PracticeQuotes()

    def desk(self, action, **args):
        return self.web.process(dict(action="paper"+action, args=args))["paper"]

    def mini(self, action, **args):
        return self.wx.request("paper"+action, args)

    def enable(self, mode="mixed", interval=5, client=None):
        client = client or self.desk
        d = client("Claim")
        return client("Auto", enabled=True, mode=mode, interval=interval,
                      scope="all", version=d["version"])["auto"]

    def manual(self, symbol="AAPL"):
        d = self.desk("State")
        args = dict(intent=dict(mode="manual", side="buy", quantity="0.01", symbol=symbol),
                    version=d["version"], revision=d["account"]["revision"])
        return dict(args, ticket=self.desk("Plan", **args)["ticket"])

    def now(self, day=None):
        return dt.datetime.combine((day if day is not None else self.day).date(), dt.time(17), NY)

    def run_day(self):
        return auto.run_once(self.dm, self.quotes, now=self.now(), refresh=False)

    def advance(self, changes=None, skip=(), count=1):
        frames = [self.frame]
        for _ in range(count):
            self.day += pd.offsets.BDay(1)
            next_rows = frames[-1].groupby("symbol", sort=False).tail(1).copy()
            next_rows = next_rows[~next_rows.symbol.isin(skip)].copy()
            next_rows["date"] = self.day
            next_rows["split"] = 1.
            next_rows["dividend"] = 0.
            for s, ratio in (changes or {}).items():
                for name in ("open", "high", "low", "close", "adj"):
                    next_rows.loc[next_rows.symbol == s, name] *= ratio
            frames.append(next_rows)
        self.frame = pd.concat(frames).sort_values(["symbol", "date"]).reset_index(drop=True)
        self.frame.to_parquet(self.quotes.path(self.dm), index=False)

    def test_no_grant_no_worker_activity_and_no_implicit_gift(self):
        self.assertFalse(self.mini("Version")["auto"]["enabled"])
        with self.assertRaises(ValueError):
            self.desk("Auto", enabled=True, mode="mixed", scope="all", interval=1, version="")
        with patch.object(self.quotes, "book", side_effect=AssertionError("no market read while off")):
            self.assertFalse(self.run_day()["enabled"])
        self.assertFalse(self.mini("State")["account"]["active"])
        self.assertFalse(self.dm.holdings_path.exists())

    def test_strict_grant_stale_version_rejected_and_disable_needs_no_quote(self):
        d = self.mini("Claim")
        base = dict(mode="mixed", scope="all", enabled=True, interval=5, version=d["version"])
        for invalid in ({"enabled": 1}, {"mode": "manual"}, {"mode": []}, {"interval": True},
                        {"interval": 2}, {"scope": "cash"}, {"price": 10}, {"version": "stale"}):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                self.desk("Auto", **{**base, **invalid})
        self.desk("Auto", **base)
        with self.assertRaises(ValueError):
            self.mini("Auto", **base)
        with patch.object(PracticeQuotes, "source", side_effect=AssertionError("do not read quotes")):
            self.assertFalse(self.mini("Auto", enabled=False)["auto"]["enabled"])
            self.assertFalse(self.desk("Auto", enabled=False)["auto"]["enabled"])
        with self.assertRaises(ValueError):
            self.mini("Auto", **base)
        self.assertEqual(self.desk("State")["account"]["trades"], 0)

    def test_shared_automatic_sells_before_buys_and_separate_manual_scope(self):
        self.desk("Claim")
        old = self.manual()
        self.desk("Trade", **old)
        pending = self.manual()
        self.enable(client=self.mini)
        self.assertTrue(self.desk("Version")["auto"]["enabled"])
        with self.assertRaises(ValueError):
            self.desk("Trade", **pending)
        with self.assertRaisesRegex(ValueError, "关闭"):
            self.desk("Strategy", mode="stocks", scope="cash", version=0)
        with self.assertRaisesRegex(ValueError, "关闭"):
            self.mini("Plan", intent=dict(mode="etf", scope="all"), revision=2)
        s = self.run_day()
        self.assertEqual(s["phase"], "done")
        d = self.mini("State")
        self.assertEqual(d["account"], self.desk("State")["account"])
        self.assertEqual(d["selection"]["scope"], "cash")
        a = d["account"]
        fills = [e for e in reversed(a["history"]) if e.get("automatic")]
        self.assertEqual(fills[0]["side"], "sell")
        self.assertEqual(fills[0]["symbol"], "AAPL")
        self.assertEqual({e["kind"] for e in fills[1:]}, {"stock", "etf"})
        self.assertTrue(all(e["origin"]=="自动交易" and e["cash"]>=0 and e["why"] for e in fills))
        self.assertAlmostEqual(sum(e["delta"] for e in a["history"]), a["cash"], places=6)
        self.assertEqual(s["history"][1]["origin"], "微信端")
        self.assertEqual(self.desk("Auto", enabled=False)["auto"]["operator"], "Web 端")
        self.assertEqual(a, self.mini("State")["account"])
        self.assertFalse(self.dm.holdings_path.exists())

    def test_background_replay_restart_off_on_and_two_runners(self):
        self.enable("etf", 1)
        with ThreadPoolExecutor(max_workers=6) as pool:
            list(pool.map(lambda _: auto.run_once(DataManager(self.cfg, self.root),
                          now=self.now(), refresh=False), range(6)))
        first = self.desk("State")["account"]
        self.assertTrue(first["trades"])
        self.mini("Auto", enabled=False)
        self.enable("stocks", 20)
        self.run_day()
        self.assertEqual(self.desk("State")["account"], first)
        with sync.store(self.dm) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM batches").fetchone()[0], 1)
        self.advance()
        self.assertEqual(self.run_day()["history"][0]["label"], "策略调仓")
        self.assertTrue(all(r["kind"]=="stock" for r in self.mini("State")["account"]["positions"]))

    def test_stop_during_network_invalidates_pending_worker_even_after_reenable(self):
        self.enable()
        before = self.desk("State")["account"]
        entered, release = threading.Event(), threading.Event()
        def prepare(*_):
            entered.set()
            release.wait(10)
        with patch.object(auto, "_prepare", side_effect=prepare), ThreadPoolExecutor(1) as pool:
            job = pool.submit(self.run_day)
            self.assertTrue(entered.wait(5))
            self.assertEqual(self.mini("Version")["auto"]["phase"], "checking")
            self.mini("Auto", enabled=False)
            self.enable("etf", 1, client=self.mini)
            release.set()
            job.result(10)
        self.assertEqual(before, self.desk("State")["account"])
        self.assertEqual(self.run_day()["mode"], "etf")
        self.assertTrue(self.mini("State")["account"]["trades"])

    def test_abandoned_lease_can_recover_and_rollback_preserves_every_fill(self):
        self.enable()
        job = auto._acquire(self.dm, self.day.date().isoformat())
        self.assertTrue(job)
        self.assertEqual(self.run_day()["phase"], "checking")
        with sync.store(self.dm) as db:
            a = sync.read(db, auto.KEY)
            a["until"] = time.time()-1
            sync.put(db, auto.KEY, a)
        from src import practice
        with patch.object(practice, "observe", side_effect=ValueError("test rollback")):
            self.assertEqual(self.run_day()["phase"], "waiting")
        state = self.mini("State")
        self.assertEqual(state["account"]["trades"], 0)
        self.assertEqual(state["auto"]["lastDay"], "")
        with sync.store(self.dm) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM batches").fetchone()[0], 0)
            a = sync.read(db, auto.KEY)
            a["retry"] = 0
            sync.put(db, auto.KEY, a)
        self.assertEqual(self.run_day()["phase"], "done")

    def test_calendar_guard_and_session_interval(self):
        for h,m,expected in ((16,19,"2026-12-11"), (16,20,"2026-12-14")):
            self.assertEqual(auto.eligible_day(dt.datetime(2026,12,14,h,m,tzinfo=NY)),expected)
        self.assertEqual(auto.eligible_day(dt.datetime(2026,12,13,17,tzinfo=NY)), "2026-12-11")
        self.enable("stocks", 5)
        first = self.run_day()
        self.advance(count=4)
        four = self.run_day()
        self.assertEqual(four["rebalanceDay"],first["lastDay"])
        self.assertEqual(four["history"][0]["label"], "日常风控")
        self.assertEqual(four["remaining"], 1)
        self.advance()
        fifth = self.run_day()
        self.assertEqual(fifth["rebalanceDay"], str(self.day.date()))
        self.assertEqual(fifth["remaining"], 5)

    def test_real_cost_stop_between_rotations_no_replacement_purchase(self):
        self.enable("mixed", 20)
        self.run_day()
        a = self.mini("State")["account"]
        target = next(p["symbol"] for p in a["positions"] if p["kind"]=="stock")
        self.advance({target:.84})
        report = self.run_day()
        self.assertEqual(report["history"][0]["label"], "日常风控")
        self.assertEqual(report["history"][0]["buys"], 0)
        after = self.desk("State")["account"]
        self.assertNotIn(target, [p["symbol"] for p in after["positions"]])
        self.assertIn("止损", next(e["why"] for e in after["history"] if e["symbol"]==target))

    def test_daily_etf_stop_without_waiting_for_twentieth_close(self):
        self.enable("etf",20)
        self.run_day()
        target = self.desk("State")["account"]["positions"][0]["symbol"]
        self.advance({target:.92})
        report = self.run_day()
        self.assertEqual(report["history"][0]["buys"], 0)
        after = self.desk("State")["account"]
        self.assertNotIn(target, [p["symbol"] for p in after["positions"]])
        self.assertIn("止损", next(e["why"] for e in after["history"] if e["symbol"]==target))

    def test_half_exit_cooldown_and_reopening_on_twentieth_session(self):
        self.enable("etf",20)
        self.run_day()
        with sync.store(self.dm) as db:
            a = sync.account(db)
            a["peak"] = int(GIFT/.91)
            save(db,a)
        self.advance()
        self.run_day()
        reduced = self.mini("State")["account"]
        self.assertLessEqual(reduced["marketValue"], reduced["equity"]*.5+.001)
        self.assertTrue(reduced["marketValue"])
        with sync.store(self.dm) as db:
            a = sync.account(db)
            a["peak"] = int(GIFT/.86)
            save(db,a)
        self.advance()
        self.run_day()
        self.assertFalse(self.mini("State")["account"]["positions"])
        self.advance(count=19)
        self.run_day()
        self.assertFalse(self.mini("State")["account"]["positions"])
        self.advance()
        self.assertEqual(self.run_day()["history"][0]["label"], "策略调仓")
        with sync.store(self.dm) as db:
            self.assertTrue(sync.account(db)["risk"]["etf"]["reset"])

    def test_stale_future_incomplete_and_missing_held_quote_are_never_filled(self):
        self.enable("etf",1)
        for day in (self.day-pd.offsets.BDay(1), self.day+pd.offsets.BDay(1)):
            result = auto.run_once(self.dm,now=self.now(day),refresh=False)
            self.assertEqual(result["phase"],"waiting")
            self.assertFalse(self.desk("State")["account"]["trades"])
            self.mini("Auto",enabled=False)
            self.enable("etf",1)
        self.run_day()
        a = self.desk("State")["account"]
        held = a["positions"][0]["symbol"]
        self.advance(skip=[held])
        self.assertEqual(self.run_day()["phase"],"waiting")
        self.assertEqual(a["trades"], self.desk("State")["account"]["trades"])
        self.mini("Auto",enabled=False)
        self.enable("etf",1)
        self.advance(skip=[s for s in FUNDS if s!="SPY"][:7])
        self.assertEqual(self.run_day()["phase"],"waiting")
        self.assertEqual(a["trades"], self.desk("State")["account"]["trades"])

    def test_refresh_network_outage_defers_and_does_not_expose_exception(self):
        self.enable()
        with patch.object(auto,"fetch_us",side_effect=OSError("sensitive-network-details")):
            outcome=auto.run_once(self.dm,now=self.now(self.day+pd.offsets.BDay(1)))
        self.assertEqual(outcome["phase"],"waiting")
        self.assertIn("retryAt",outcome)
        self.assertNotIn("sensitive",json.dumps(outcome))
        self.assertEqual(self.desk("State")["account"]["trades"],0)

    def test_full_quote_count_but_incomplete_history_cannot_liquidate(self):
        self.enable("mixed",1)
        self.run_day()
        before = self.desk("State")["account"]
        self.advance()
        self.frame[self.frame.date==self.day].to_parquet(self.quotes.path(self.dm),index=False)
        status=self.run_day()
        self.assertEqual(status["phase"],"waiting")
        self.assertIn("窗口不足",status["message"])
        self.assertIn("retryAt",status)
        self.assertEqual(self.desk("State")["account"]["trades"],before["trades"])

    def test_persisted_grant_runs_without_foreground_requests_and_survives_server_restart(self):
        self.enable("mixed",5,client=self.mini)
        day=self.day.date().isoformat()
        with patch.object(auto,"eligible_day",return_value=day), patch.object(auto,"fetch_us",side_effect=AssertionError("valid fixture is local")):
            runner=auto.ensure_runner(self.dm)
            self.assertIs(runner,auto.ensure_runner(self.dm))
            try:
                # Observe the server through SQLite only. No client request starts, drives or accepts a batch.
                deadline=time.monotonic()+12
                while time.monotonic()<deadline:
                    with sync.store(self.dm,writing=False) as db:
                        if auto.status(db)["lastDay"]==day:break
                    threading.Event().wait(.05)
                else:self.fail("worker never committed")
            finally:
                runner.stop.set()
                runner.thread.join(3)
            before=self.desk("State")["account"]
            self.assertTrue(before["trades"])
            second=auto.ensure_runner(self.dm)
            self.assertIsNot(runner,second)
            second.stop.set()
            second.thread.join(3)
            self.assertEqual(self.mini("State")["account"],before)
            self.assertTrue(self.mini("Version")["auto"]["enabled"])
            auto._runners.pop(self.dm.data_dir.resolve(),None)

    def test_foreign_pool_refuses_to_trade_without_local_bars_and_fx(self):
        self.enable("global")
        state=self.run_day()
        self.assertEqual(state["phase"],"waiting")
        self.assertEqual(self.mini("State")["account"]["cash"],1000)
        self.assertFalse(state["lastDay"])

    def write_global(self):
        # A QDII with the best trend and a weaker mainland ETF in a different group.
        dates = pd.bdate_range(end=self.day, periods=84)
        for k, rate in (("usdcny",7.),("hkdcny",.9)):
            pd.DataFrame(dict(date=dates,**{k:rate})).to_parquet(self.dm.fx_dir/(k.upper()+".parquet"),index=False)
        for asset in self.dm.all_assets:
            symbol = asset["symbol"]
            rate = {"513100.SH":1.009,"510300.SH":1.004}.get(symbol,.999)
            px = 2 * np.power(rate,np.arange(len(dates)))
            pd.DataFrame(dict(date=dates,symbol=symbol,open=px,high=px*1.01,low=px*.99,
                         close=px,volume=2e6)).to_parquet(self.dm._parquet_path(symbol), index=False)

    def test_global_qdii_force_exit_between_rotations_at_exact_threshold(self):
        # Only completed local bars are admitted, regardless of the injected US test clock.
        self.day -= pd.offsets.BDay(3)
        self.frame = self.frame[self.frame.date<=self.day].copy()
        self.quotes.path(self.dm).parent.mkdir(exist_ok=True)
        self.frame.to_parquet(self.quotes.path(self.dm),index=False)
        self.write_global()
        symbol = "513100.SH"
        sync.publish_premiums(self.dm,{symbol:.02})
        self.enable("global", 20)
        first = self.run_day()
        self.assertEqual(first["phase"], "done", first["message"])
        positions = lambda: {p["symbol"]:p["qty"] for p in self.desk("State")["account"]["positions"]}
        self.assertGreater(positions()[symbol],0)
        self.assertEqual(positions()[symbol]%100,0)
        self.advance()
        self.write_global()
        sync.publish_premiums(self.dm,{symbol:.055})
        self.assertEqual(self.run_day()["history"][0]["message"],"未触发止损或减仓")
        self.assertIn(symbol,positions())
        self.advance()
        self.write_global()
        sync.publish_premiums(self.dm,{symbol:.0551})
        fire = self.run_day()["history"][0]
        self.assertEqual((fire["label"],fire["sells"],fire["buys"]),("日常风控",1,0),fire["message"])
        self.assertNotIn(symbol,positions())
        self.assertIn("高溢价强平",self.mini("State")["account"]["history"][0]["why"])

    def test_global_above_two_percent_does_not_open_qdii(self):
        self.write_global()
        sync.publish_premiums(self.dm,{"513100.SH":.0201})
        self.enable("global",1)
        self.assertEqual(self.run_day()["phase"],"done")
        held=[p["symbol"] for p in self.desk("State")["account"]["positions"]]
        self.assertIn("510300.SH",held)
        self.assertNotIn("513100.SH",held)

    def test_off_cycle_single_below_ma_or_lost_ranking_is_not_a_stop(self):
        key="QQQ"
        engine=QuantEngine(self.dm.cfg)
        p=pd.DataFrame({key:[100.]*40+[99.9], "SPY":np.linspace(100,125,41)})
        for consecutive in (False,True):
            exits={}
            if consecutive:p.loc[len(p)-2,key]=99.95
            _,weights=engine.evaluate_snapshot(p,p+5,p-5,{},[key],risk_exits=exits)
            self.assertNotIn(key,weights)
            self.assertEqual(key in exits,consecutive)
        self.assertIn("连续两日",exits[key])

    def test_manual_orders_still_use_fresh_prices_while_enabled(self):
        self.enable("stocks")
        self.run_day()
        args=self.manual("QQQ")
        self.mini("Trade",**args)
        state=self.desk("State")
        self.assertEqual(state["account"]["history"][0]["origin"],"微信端")
        self.assertTrue(state["auto"]["enabled"])
        self.assertEqual(self.run_day()["phase"],"done")
        self.assertEqual(self.mini("State")["account"],state["account"])

    def test_settings_change_pauses_without_fills(self):
        self.enable("mixed")
        self.dm.cfg["strategy"]["top_n"] += 1
        self.assertEqual(self.run_day()["phase"],"waiting")
        self.assertEqual(self.mini("State")["account"]["trades"],0)


if __name__ == "__main__":
    unittest.main()
