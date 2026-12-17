"""Exercise both adapters and independent SQLite connections, without a real user ledger."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
import json
from pathlib import Path
import sqlite3
import tempfile
import threading
import unittest
from unittest.mock import patch

import pandas as pd
from src.data_manager import DataManager
from src.desk import Workstation
from src.feeds import FeedJobs
from src.mobile import MobileService
from src.practice import desktop_service
from src.practice_quotes import SEED, PracticeQuotes
from src import practice_sync as sync


class PairedAccountTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.config = Path(__file__).parent / "fixtures/universe.yaml"
        self.dm = DataManager(self.config, self.root)
        self.gateway = MobileService(lambda: DataManager(self.config, self.root))
        self.addCleanup(self.gateway.feed.close)
        self.desktop = Workstation(self.dm, {}, FeedJobs())
        self.db = self.root / "practice/ledger.sqlite3"

    def web(self, name, **args):
        return self.desktop.process(dict(action="paper" + name, args=args))["paper"]

    def mini(self, name, **args):
        return self.gateway.request("paper" + name, args)

    def ticket(self, client, symbol="AAPL", quantity="0.2", side="buy", intent=None):
        d = client("State")
        args = dict(intent=intent or dict(mode="manual", symbol=symbol, side=side, quantity=quantity),
                    revision=d["account"]["revision"], version=d["version"])
        preview = client("Plan", **args)
        return dict(args, ticket=preview["ticket"])

    def race(self, call1, call2):
        gate = threading.Barrier(2)
        def run(fn):
            gate.wait(5)
            try:
                return fn()
            except ValueError as e:
                return str(e)
        with ThreadPoolExecutor(max_workers=2) as pool:
            return list(pool.map(run, [call1, call2]))

    def test_dual_claim_one_gift_and_both_directions(self):
        idle = self.web("Version")
        self.assertEqual(idle["revision"], 0)
        self.assertFalse(self.mini("State")["account"]["active"])
        r = self.race(lambda: self.web("Claim"), lambda: self.mini("Claim"))
        self.assertEqual(sum(x["created"] for x in r), 1)
        self.assertEqual(r[0]["account"], r[1]["account"])
        self.assertNotEqual(idle["version"], self.mini("Version")["version"])
        one = self.ticket(self.mini)
        self.web("Trade", **one)
        self.assertTrue(self.mini("Trade", **one)["replayed"])
        self.mini("Trade", **self.ticket(self.web, side="sell", quantity="0.05"))
        self.web("Trade", **self.ticket(self.web, symbol="QQQ"))
        a = self.mini("State")["account"]
        self.assertEqual(a, self.web("State")["account"])
        self.assertEqual(a["trades"], 3)
        self.assertEqual([e["origin"] for e in a["history"][:3]], ["Web 端", "微信端", "Web 端"])
        self.assertEqual({p["symbol"]: p["qty"] for p in a["positions"]}, {"QQQ": .2, "AAPL": .15})
        self.assertFalse(self.dm.holdings_path.exists())

    def test_conflicting_simultaneous_buys_do_not_overdraw(self):
        self.web("Claim")
        quotes = {q["symbol"]: q for q in self.web("State")["quotes"]}
        one = self.ticket(self.web, "SPY", str(quotes["SPY"]["maxBuy"]))
        two = self.ticket(self.mini, "AAPL", str(quotes["AAPL"]["maxBuy"]))
        results = self.race(lambda: self.web("Trade", **one), lambda: self.mini("Trade", **two))
        self.assertEqual(sum(isinstance(x, dict) for x in results), 1)
        self.assertIn("重新预览", next(v for v in results if isinstance(v, str)))
        state = self.mini("State")["account"]
        self.assertEqual(state["trades"], 1)
        self.assertGreaterEqual(state["cash"], 0)
        self.assertEqual(state, self.web("State")["account"])

    def test_double_submit_exactly_one_fill_and_replay_after_restart(self):
        self.mini("Claim")
        one = self.ticket(self.web)
        results = self.race(lambda: self.web("Trade", **one), lambda: self.mini("Trade", **one))
        self.assertEqual(sum(r["replayed"] for r in results), 1)
        desktop_service.cache_clear()
        self.desktop = Workstation(DataManager(self.config, self.root), {}, FeedJobs())
        self.assertTrue(self.web("Trade", **one)["replayed"])
        self.assertEqual(self.mini("State")["account"]["trades"], 1)

    def test_shared_selection_is_persistent_and_cannot_override_newer_settings(self):
        with self.assertRaises(ValueError):
            self.web("Strategy", mode="mixed", scope="cash", version=0)
        a = self.web("Claim")["account"]
        ticket = self.ticket(self.mini, intent=dict(mode="mixed", scope="cash"))
        options = dict(mode="stocks", scope="all", version=0)
        changed = self.web("Strategy", **options)
        self.assertEqual(changed["previousVersion"], ticket["version"])
        self.assertEqual(changed["version"], self.mini("Version")["version"])
        self.assertEqual(self.mini("State")["selection"], {"mode": "stocks", "scope": "all", "version": 1})
        self.assertEqual(self.mini("Strategy", **options)["selection"]["version"], 1)
        with self.assertRaisesRegex(ValueError, "重新预览"):
            self.web("Trade", **ticket)
        with self.assertRaisesRegex(ValueError, "另一端"):
            self.mini("Strategy", mode="etf", scope="all", version=0)
        self.mini("Strategy", mode="etf", scope="cash", version=1)
        self.assertEqual(self.web("State")["selection"]["mode"], "etf")
        self.assertEqual(self.web("State")["account"], a)
        self.assertEqual(self.web("State")["strategies"], self.mini("State")["strategies"])
        for key, value in [("mode", "override"), ("scope", "margin"), ("version", True), ("symbol", "QQQ")]:
            with self.assertRaises(ValueError):
                self.web("Strategy", **{**options, key: value})

    def test_strategy_plans_identical_and_research_overrides_ignored(self):
        self.mini("Claim")
        self.desktop.state["options"]["strategy"]["top_n"] = 1
        self.desktop.state["options"]["manual"] = {"513100.SH": .01}
        for mode in ("stocks", "etf", "mixed"):
            intent = {"mode": mode, "scope": "all"}
            args = dict(intent=intent, revision=1)
            self.assertEqual(self.web("Plan", **args), self.mini("Plan", **args))
        self.web("Trade", **self.ticket(self.mini, intent={"mode": "mixed", "scope": "all"}))
        self.assertEqual(self.mini("State")["selection"]["scope"], "all")
        self.assertEqual(self.web("State")["account"], self.mini("State")["account"])

    def test_legacy_database_upgrades_without_new_credit(self):
        a = self.mini("Claim")
        self.web("Trade", **self.ticket(self.web))
        before = self.web("State")["account"]
        with closing(sqlite3.connect(self.db)) as db:
            state = json.loads(db.execute("SELECT state FROM profile").fetchone()[0])
            state.pop("selection")
            db.execute("UPDATE profile SET state=?", (json.dumps(state),))
            db.execute("DROP TABLE shared")
            db.commit()
        self.assertEqual(self.mini("Claim")["account"], before)
        self.assertEqual(self.web("State")["selection"]["version"], 0)
        self.assertEqual(before["opened"], a["account"]["opened"])
        self.assertLess(before["cash"], 1000)
        self.assertEqual(len(before["history"]), 2)

    def test_legacy_receipt_restores_last_executed_strategy_and_scope(self):
        self.mini("Claim")
        self.mini("Trade", **self.ticket(self.mini, intent=dict(mode="etf", scope="all")))
        self.mini("Trade", **self.ticket(self.mini, symbol="AAPL", quantity="0.001"))
        previous = self.mini("State")["account"]
        with sync.store(self.dm) as db:
            old = sync.account(db)
            old.pop("selection")
            db.execute("UPDATE profile SET state=?", (json.dumps(old),))
            db.execute("DROP TABLE shared")
        expected = {"mode": "etf", "scope": "all", "version": 0}
        self.assertEqual(self.web("Version")["selection"], expected)
        self.assertEqual(self.mini("State")["selection"], expected)
        self.assertEqual(self.web("State")["account"], previous)
        self.assertFalse(self.web("Claim")["created"])

    def test_history_cursor_is_identical_on_both_clients(self):
        self.web("Claim")
        with sync.store(self.dm) as db:
            db.executemany("INSERT INTO events(record) VALUES(?)", [(json.dumps({"side": "test"}),)] * 183)
        recent = self.web("State")["account"]["history"]
        self.assertEqual(len(recent), 150)
        cursor = recent[-1]["id"]
        older = self.mini("History", before=cursor)
        self.assertEqual(older, self.web("History", before=cursor))
        self.assertEqual([t["id"] for t in recent + older["history"]], list(range(184, 0, -1)))
        self.assertEqual(older["history"][-1]["side"], "gift")

    def test_shared_premium_and_price_freshness(self):
        self.web("Claim")
        d = self.dm
        days = pd.date_range("2026-12-07", periods=10)
        pd.DataFrame(dict(date=days, usdcny=7.)).to_parquet(d.fx_dir / "USDCNY.parquet")
        pd.DataFrame(dict(date=days, open=3., high=3., low=3., close=3., volume=999)).to_parquet(
            d._parquet_path("513100.SH"))
        def note(client):
            return next(q["note"] for q in client("State")["quotes"] if q["symbol"] == "513100.SH")
        self.assertIn("核验", note(self.web))
        sync.publish_premiums(d, {"513100.SH": .01})
        self.assertEqual(note(self.mini), "")
        plan = self.ticket(self.web, "513100.SH", quantity="100")
        sync.publish_premiums(d, {"513100.SH": .04})
        self.assertIn("超限", note(self.web))
        self.assertEqual(note(self.mini), note(self.web))
        with self.assertRaisesRegex(ValueError, "重新预览"):
            self.mini("Trade", **plan)
        with sync.store(d) as db:
            sync.put(db, "premium", {"until": 1, "prices": {"513100.SH": .01}})
        self.assertIn("核验", note(self.mini))
        self.assertEqual(self.web("Bars", symbol="513100.SH")["currency"], "CNY")

    def test_bars_and_version_are_read_only_and_ticker_checked(self):
        self.web("Claim")
        for sym in ("AAPL", "QQQ"):
            data = self.web("Bars", symbol=sym)
            self.assertEqual(data, self.mini("Bars", symbol=sym))
            ref = next(q for q in self.web("State")["quotes"] if q["symbol"] == sym)
            self.assertEqual((data["bars"][-1][0], data["currency"]), (ref["day"], ref["currency"]))
            self.assertAlmostEqual(data["bars"][-1][4], ref["local"], places=4)
        for sym in ("../config/universe.yaml", 1, ["AAPL"]):
            with self.assertRaises(ValueError):
                self.web("Bars", symbol=sym)
        with patch.object(self.gateway.practice.quotes, "book", side_effect=AssertionError("heavy poll")):
            self.assertEqual(self.mini("Version"), self.web("Version"))
        with self.assertRaises(ValueError):
            self.web("Version", revision=1)

    def test_refresh_coordination_and_merging_across_clients(self):
        base = pd.read_parquet(SEED)
        def add(pair):
            symbol, new = pair
            frame = base[base.symbol == symbol].copy()
            frame["symbol"] = new
            return PracticeQuotes().save(self.dm, {new: frame})
        before = self.mini("Version")
        with ThreadPoolExecutor(max_workers=2) as pool:
            self.assertEqual(list(pool.map(add, [("QQQ", "PAIRX"), ("AAPL", "PAIRY")])), [1, 1])
        self.assertNotEqual(before["version"], self.web("Version")["version"])
        self.assertTrue({"PAIRX", "PAIRY"} <= {q["symbol"] for q in self.mini("State")["quotes"]})
        with patch("src.practice_quotes.threading.Thread") as worker:
            self.assertTrue(self.web("Refresh")["active"])
            self.assertTrue(self.mini("Refresh")["active"])
            self.assertEqual(worker.call_count, 1)
        self.assertEqual(self.web("Progress"), self.mini("Progress"))
        with sync.store(self.dm) as db:
            sync.put(db, "refresh", {"expires": 1, "active": True, "owner": "old"})
        self.assertFalse(self.mini("Progress")["active"])

    def test_corrupt_account_must_never_be_replaced_with_fresh_gift(self):
        self.web("Claim")
        with sync.store(self.dm) as db:
            db.execute("UPDATE profile SET state=?", ("bad-data",))
        with self.assertRaises(ValueError):
            self.mini("Claim")
        with closing(sqlite3.connect(self.db)) as db:
            self.assertEqual(db.execute("SELECT state FROM profile").fetchone()[0], "bad-data")
            self.assertEqual(db.execute("SELECT count(*) FROM events").fetchone()[0], 1)


if __name__ == "__main__":
    unittest.main()
