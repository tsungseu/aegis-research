"""Offline, clock-controlled acceptance tests. No user account or OpenD login."""
import datetime as dt
import json
import math
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import pandas as pd
import numpy as np

from src import practice_auto as auto, practice_sync as sync
from src.data_manager import DataManager
from src.desk import Workstation
from src.feeds import FeedJobs
from src.mobile import MobileService
from src.opend import OpenDFeed, selected
from src.practice import PracticeService, save
from src.practice_live import LiveWorker
from src.practice_realtime import regular, validated, venue, CN, HK, prior_session
from src.practice_quotes import NY, PracticeQuotes, SEED, item
from tests.test_opend import OfflineContext, push_packet, sdk


class Replay:
    def __init__(self,**kwargs):
        self.connected=True
        self.issues={}
        self.markets={"US":"AFTERNOON","HK":"MORNING","SH":"MORNING","SZ":"MORNING"}
        self.rights={"US":"LV1","HK":"LV2","CN":"LV1"}
        self.ticks=[]
        self.generation=1
        self.closed=False
    def watch(self,client,spec):
        self.codes=set(spec["codes"])
    def drain(self):
        quotes,self.ticks=self.ticks,[]
        return dict(connected=self.connected,message="已连接" if self.connected else "OpenD 未连接",
                    markets=self.markets,rights=self.rights,quotes=quotes,issues=self.issues,generation=self.generation)
    def close(self):
        self.closed=True


class LiveAccountTests(unittest.TestCase):
    def setUp(self):
        t=tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.cfg=Path(__file__).parent/"fixtures/universe.yaml"
        self.dm=DataManager(self.cfg,t.name)
        self.wx=MobileService(lambda:self.dm)
        self.addCleanup(self.wx.feed.close)
        self.desk=Workstation(self.dm,{},FeedJobs())
        self.worker=LiveWorker(PracticeQuotes(),Replay)
        self.addCleanup(self.worker.close)
        day=pd.read_parquet(SEED,columns=["date"]).date.max()+pd.offsets.BDay(1)
        self.now=dt.datetime.combine(day.date(),dt.time(10,0,5),NY)
        self.start=self.now
        self.sequence=0

    def web(self,op,**args):
        return self.desk.process({"action":"paper"+op,"args":args})["paper"]
    def mini(self,op,**args):
        return self.wx.request("paper"+op,args)
    def options(self,**kw):
        v=self.web("Claim")
        args=dict(enabled=True,mode="mixed",execution="live",scope="all",interval=15,
                  takeBps=800,stopBps=300,trailBps=0,version=v["version"])
        args.update(kw)
        return args
    def enable(self,**kw):
        choice=self.options(**kw)
        status=self.mini("Auto",**choice)["auto"]
        self.assertTrue(status["enabled"])
        self.assertEqual(status["execution"],"live")
        self.assertEqual(self.tick(),[])
        self.feed=self.worker.feed
        self.targets=list(self.worker.model["weights"] or {})
        return status
    def quote(self,symbol,ratio=1.002,age=0,**kw):
        self.sequence+=1
        base=self.worker.model["marks"][symbol]["local"]
        t=self.now-dt.timedelta(seconds=age)
        raw=dict(state="NORMAL",suspended=False,prev=base,last=base*ratio,vol=10000+self.sequence,
                 time=t.strftime("%Y-%m-%d %H:%M:%S"))
        raw.update(kw)
        return venue(symbol),raw,False
    def tick(self,*prices,elapsed=0):
        self.now+=dt.timedelta(seconds=elapsed)
        if self.worker.feed:
            self.worker.feed.ticks.extend(prices)
        return self.worker.step(self.dm,now=self.now,refresh=False)
    def account(self):
        return self.mini("State")["account"]
    def open_all(self,**kw):
        self.enable(**kw)
        self.assertTrue(self.targets,self.worker.model["error"])
        orders=self.tick(*(self.quote(s) for s in self.targets))
        self.assertEqual(len(orders),len(self.targets))
        return orders
    def state(self):
        with sync.store(self.dm,writing=False) as db:
            return sync.read(db,"stream")

    def test_requires_explicit_grant_and_bounded_percentages(self):
        for bad in (dict(stopBps=True),dict(stopBps=0),dict(trailBps=-1),dict(takeBps=50001),
                    dict(stopBps=9501),dict(takeBps=0.1),dict(interval=1),dict(interval="5"),
                    dict(execution="broker"),dict(scope="cash"),dict(price=1),dict(source="test")):
            with self.subTest(bad=bad),self.assertRaises(ValueError):
                self.web("Auto",**self.options(**bad))
        incomplete=self.options()
        del incomplete["stopBps"]
        with self.assertRaises(ValueError):
            self.mini("Auto",**incomplete)
        self.assertFalse(self.web("Version")["auto"]["enabled"])
        self.assertEqual(self.account()["cash"],1000)
        self.assertFalse(self.dm.holdings_path.is_file())

    def test_disconnected_never_runs_the_close_engine_or_uses_daily_prices(self):
        self.enable()
        self.feed.connected=False
        self.assertEqual(self.tick(*(self.quote(s) for s in self.targets)),[])
        self.assertEqual(self.web("Version")["auto"]["phase"],"offline")
        with patch.object(auto,"_acquire",side_effect=AssertionError("wrong mode")):
            auto.run_once(self.dm,now=self.now)
        self.assertEqual(self.account()["trades"],0)
        self.assertTrue(self.web("Version")["auto"]["enabled"])
        with self.assertRaisesRegex(ValueError,"实时报价"):
            self.web("Plan",revision=1,intent=dict(mode="manual",symbol="AAPL",side="buy",quantity="1"))

    def test_mixed_opend_buys_are_exactly_once_and_share_real_prices(self):
        orders=self.open_all()
        self.assertEqual({e["kind"] for e in orders},{"stock","etf"})
        for x in orders:
            ref=self.worker.model["marks"][x["symbol"]]["local"]
            self.assertAlmostEqual(x["reference"],ref*1.002,places=5)
            self.assertGreater(x["price"],x["reference"])
            self.assertIn("10:00:05",x["quoteAt"])
        self.assertEqual(self.tick(*(self.quote(s) for s in self.targets)),[])
        a=self.account()
        self.assertEqual(a,self.web("State")["account"])
        self.assertEqual(a["trades"],len(orders))
        self.assertGreaterEqual(a["cash"],0)
        self.assertAlmostEqual(sum(e["delta"] for e in a["history"]),a["cash"],places=6)
        self.assertTrue(all(e["automatic"] and e["execution"]=="live" and e["quoteSource"]=="富途 OpenD"
                            for e in a["history"][:-1]))
        json.dumps(self.web("Version"),allow_nan=False)

    def test_missing_permissions_suspended_invalid_stale_and_future_ticks(self):
        self.enable()
        s=self.targets[0]
        for key in ("BMP","NO","N/A","DELAY"):
            self.feed.rights["US"]=key
            self.assertFalse(self.tick(self.quote(s)))
        self.feed.rights["US"]="LV1"
        for kw in (dict(state="SUSPENDED"),dict(state="N/A"),dict(suspended=True),dict(last=0.),
                   dict(vol=0),dict(prev=math.nan),dict(last=math.inf),dict(time="bad"),dict(age=11),
                   dict(age=-4),dict(age=86400)):
            with self.subTest(kw=kw):
                self.assertFalse(self.tick(self.quote(s,**kw)))
        self.assertEqual(self.account()["trades"],0)
        self.feed.issues={"US."+s:"订阅额度或频率受限"}
        self.assertFalse(self.tick(self.quote(s)))
        self.feed.issues={}
        self.assertTrue(self.tick(self.quote(s)))

    def test_closed_early_close_premarket_holiday_weekend_and_lunch(self):
        self.enable()
        s=self.targets[0]
        self.feed.markets["US"]="CLOSED"
        self.assertFalse(self.tick(self.quote(s)))
        self.feed.markets["US"]="AFTERNOON"
        for hour,minute in ((9,29),(16,0),(17,30)):
            self.now=self.start.replace(hour=hour,minute=minute)
            self.assertFalse(self.tick(self.quote(s)))
        self.assertFalse(regular("US.QQQ",dt.datetime(2026,12,19,10,tzinfo=NY),self.feed.markets))
        for m,zone,hour,minute,session,valid in (("SH",CN,9,30,"MORNING",True),("SZ",CN,11,30,"MORNING",False),
            ("HK",HK,12,45,"AFTERNOON",False),("HK",HK,13,1,"AFTERNOON",True),("SH",CN,14,57,"AFTERNOON",False),
            ("US",NY,9,30,"AFTERNOON",True),("US",NY,13,0,"CLOSED",False)):
            self.assertEqual(regular(m+".X",dt.datetime(2026,12,17,hour,minute,tzinfo=zone),{m:session}),valid)

    def test_fixed_take_profit_is_immediate_and_reentry_locked_across_restart(self):
        self.open_all(mode="stocks",interval=30)
        s=self.targets[0]
        self.now+=dt.timedelta(seconds=1)
        sold=self.tick(self.quote(s,1.10))
        self.assertEqual([(o["side"],o["why"]) for o in sold],[("sell","固定止盈")])
        self.assertFalse(self.tick(self.quote(s,1.10)))
        self.web("Auto",enabled=False)
        self.assertFalse(self.mini("Version")["auto"]["enabled"])
        self.mini("Auto",**self.options(mode="stocks",interval=5))
        other=LiveWorker(PracticeQuotes(),Replay)
        self.addCleanup(other.close)
        self.now+=dt.timedelta(minutes=35)
        other.step(self.dm,now=self.now,refresh=False)
        other.feed.ticks=[self.quote(s,1.12)]
        self.assertEqual(other.step(self.dm,now=self.now,refresh=False),[])
        self.assertNotIn(s,[p["symbol"] for p in self.account()["positions"]])

    def test_first_crossing_survives_a_rebound_in_same_second(self):
        self.open_all(mode="stocks")
        s=self.targets[0]
        fall=self.quote(s,.96)
        recovered=self.quote(s,1.01)
        result=self.tick(fall,recovered)
        self.assertEqual(len(result),1)
        self.assertEqual(result[0]["why"],"固定止损")
        self.assertAlmostEqual(result[0]["reference"],fall[1]["last"],places=5)
        self.assertFalse(self.tick(fall,recovered))
        self.assertEqual(self.account()["trades"],3)

    def test_moving_stop_uses_position_peak_and_persists(self):
        self.open_all(mode="stocks",takeBps=2000,trailBps=200)
        s=self.targets[0]
        self.now+=dt.timedelta(seconds=1)
        self.assertFalse(self.tick(self.quote(s,1.06)))
        with sync.store(self.dm,writing=False) as db:
            self.assertGreater(sync.account(db)["holdings"][s]["liveHigh"],0)
        self.now+=dt.timedelta(seconds=1)
        sold=self.tick(self.quote(s,1.035))
        self.assertEqual(sold[0]["why"],"移动止损")
        self.assertGreater(sold[0]["realized"],0)

    def test_etf_stop_does_not_wait_for_rebalance_or_other_quotes(self):
        self.open_all(mode="etf",interval=30)
        s=self.targets[0]
        self.now+=dt.timedelta(seconds=14)
        orders=self.tick(self.quote(s,.955))
        self.assertEqual(len(orders),1)
        self.assertIn("止损",orders[0]["why"])
        self.assertEqual(orders[0]["side"],"sell")
        self.assertEqual(self.account()["positions"][0]["symbol"],self.targets[1])

    def test_symbol_needs_entry_condition_then_rechecks_each_interval(self):
        self.enable(mode="stocks",interval=5,takeBps=3500)
        s=self.targets[0]
        self.assertFalse(self.tick(self.quote(s,.997)))
        self.assertEqual(self.state()["rows"][0]["role"],"候选")
        self.assertEqual(self.tick(self.quote(s,1.005))[0]["side"],"buy")
        self.assertFalse(self.tick(self.quote(s,1.035)))
        self.now+=dt.timedelta(minutes=5)
        after=self.tick(self.quote(s,1.035))
        self.assertEqual(after[0]["side"],"sell")
        self.assertIn("下调",after[0]["why"])
        self.assertFalse(self.tick(self.quote(s,1.035)))

    def test_same_timestamp_lower_volume_and_replayed_ticks_do_not_stop(self):
        self.open_all(mode="stocks")
        s=self.targets[0]
        self.assertFalse(self.tick(self.quote(s,.80,vol=1)))
        self.assertFalse(self.tick(self.quote(s,.80,age=1)))
        self.assertIn(s,[p["symbol"] for p in self.account()["positions"]])

    def test_live_manual_focus_and_ticket_only_with_fresh_quote(self):
        self.enable(mode="stocks")
        with self.assertRaises(ValueError):
            self.mini("Watch",symbol="unknown",price=100)
        self.mini("Watch",symbol="SPY")
        self.assertFalse(self.tick(self.quote("SPY")))
        self.assertIn("SPY",self.feed.codes)
        with patch("src.practice_live.utc_now",side_effect=lambda:self.now):
            d=self.web("State")
            intent=dict(mode="manual",symbol="SPY",quantity="0.01",side="buy")
            args=dict(revision=d["account"]["revision"],intent=intent,version=d["version"])
            preview=self.mini("Plan",**args)
            self.assertTrue(preview["live"])
            self.now+=dt.timedelta(seconds=1)
            self.tick(self.quote("SPY"))
            self.web("Trade",**args,ticket=preview["ticket"])
            self.assertEqual(self.account()["history"][0]["execution"],"live")
        with patch("src.practice_live.utc_now",return_value=self.now+dt.timedelta(seconds=11)):
            with self.assertRaisesRegex(ValueError,"实时报价"):
                self.mini("Plan",revision=2,intent=intent)

    def test_leader_and_switch_off_during_processing(self):
        self.enable()
        other=LiveWorker(PracticeQuotes(),Replay)
        self.addCleanup(other.close)
        self.assertEqual(other.step(self.dm,now=self.now,refresh=False),[])
        self.assertIsNone(other.feed)
        orig=self.feed.drain
        def off():
            packet=orig()
            self.web("Auto",enabled=False)
            return packet
        self.feed.drain=off
        self.assertFalse(self.tick(*(self.quote(s) for s in self.targets)))
        self.assertFalse(self.mini("Version")["auto"]["enabled"])
        self.assertEqual(self.account()["trades"],0)

    def test_disconnection_empties_usable_cache_and_preserves_holding(self):
        self.open_all(mode="stocks")
        first=self.account()
        self.feed.connected=False
        self.feed.generation+=1
        self.assertFalse(self.tick(self.quote(self.targets[0],.50)))
        self.assertFalse(self.state()["cache"])
        self.assertEqual(self.account()["cash"],first["cash"])
        self.feed.connected=True
        self.assertFalse(self.tick())
        self.assertFalse(self.state()["cache"])
        self.assertEqual(self.account()["trades"],first["trades"])

    def test_stale_daily_history_does_not_prevent_protective_exit(self):
        self.open_all(mode="stocks")
        s=self.targets[0]
        self.now+=dt.timedelta(days=1)
        self.assertEqual(self.tick(self.quote(s,.95))[0]["side"],"sell")
        self.assertIsNone(self.worker.model["weights"])
        self.assertFalse(self.tick(self.quote(s,1.01)))

    def test_whole_batch_rolls_back_on_error_and_can_retry(self):
        self.enable()
        with patch("src.practice_live_orders.commit_batch",side_effect=ValueError("abort")):
            with self.assertRaises(ValueError):
                self.tick(*(self.quote(s) for s in self.targets))
        self.assertEqual(self.account()["cash"],1000)
        self.assertEqual(self.account()["trades"],0)
        self.assertFalse(self.state()["slots"])
        self.assertTrue(self.tick(*(self.quote(s) for s in self.targets)))

    def test_local_currency_and_timestamp_are_validated_in_venue_clock(self):
        feed=Replay().drain()
        t=dt.datetime(2026,12,17,10,10,0,tzinfo=CN)
        raw=dict(last=7.,prev=6.9,suspended=False,state="NORMAL",vol=6000,time="2026-12-17 10:09:58")
        meta=item("510300.SH","沪深300","etf","CN","CNY",6.9,t.date(),1/7,100)
        rates={"USD":pd.Series([7.],index=[pd.Timestamp("2026-12-16")])}
        q,err=validated("510300.SH","SH.510300",raw,meta,rates,feed,t)
        self.assertEqual(err,"")
        self.assertEqual((q["price"],q["step"]),(1.,100000))
        self.assertIsNone(validated("510300.SH","SH.510300",raw,meta,{},feed,t)[0])
        self.assertIsNone(validated("510300.SH","SZ.510300",raw,meta,rates,feed,t)[0])

    def test_manual_ticket_rechecks_the_current_price_and_trading_session(self):
        self.now=self.now.replace(hour=15,minute=59,second=57)
        self.enable(mode="stocks")
        self.web("Watch",symbol="SPY")
        self.tick(self.quote("SPY"))
        with patch("src.practice_live.utc_now",side_effect=lambda:self.now):
            d=self.web("State")
            args=dict(revision=d["account"]["revision"],version=d["version"],
                      intent=dict(mode="manual",symbol="SPY",side="buy",quantity="0.01"))
            quote=self.mini("Plan",**args)
            self.now+=dt.timedelta(seconds=1)
            self.tick(self.quote("SPY",1.004))
            with self.assertRaisesRegex(ValueError,"重新预览"):
                self.web("Trade",**args,ticket=quote["ticket"])
            self.now+=dt.timedelta(seconds=2)
            with self.assertRaisesRegex(ValueError,"实时报价"):
                self.web("Plan",**args)
            state=self.web("State")
            self.assertEqual(state["auto"]["phase"],"waiting")
            self.assertFalse(any(r["eligible"] for r in state["auto"]["live"]["rows"]))
            self.assertEqual(state["account"]["trades"],0)

    def test_held_crossing_survives_concurrent_data_refresh(self):
        self.open_all(mode="stocks")
        before=self.feed.drain
        def publish():
            row=before()
            sync.publish_premiums(self.dm,{"513100.SH":.03})
            return row
        self.feed.drain=publish
        symbol=self.targets[0]
        self.assertFalse(self.tick(self.quote(symbol,.91)))
        self.feed.drain=before
        self.assertEqual(self.tick(self.quote(symbol,1.002))[0]["why"],"固定止损")
        self.assertEqual(self.account()["trades"],3)

    def test_minute_ohlc_uses_only_validated_prints_and_resets_after_grant(self):
        self.enable(mode="stocks")
        s="SPY"
        self.web("Watch",symbol=s)
        self.assertFalse(self.tick(self.quote(s,1.002),self.quote(s,1.01),self.quote(s,.993)))
        first=self.web("Bars",symbol=s)["samples"]
        self.assertEqual(len(first),1)
        base=self.worker.model["marks"][s]["local"]
        self.assertEqual(first[0][1:],[round(base*v,6) for v in (1.002,1.01,.993,.993)])
        self.assertFalse(self.tick(self.quote(s,.5,age=20)))
        self.now+=dt.timedelta(seconds=21)
        self.tick(self.quote(s,1.001))
        same=self.mini("Bars",symbol=s)["samples"][0]
        self.assertEqual(same[:4],first[0][:4])
        self.assertEqual(same[4],round(base*1.001,6))
        self.now+=dt.timedelta(minutes=1)
        self.tick(self.quote(s,1.03))
        self.assertEqual(len(self.mini("Bars",symbol=s)["samples"]),2)
        self.web("Auto",enabled=False)
        self.assertNotIn("samples",self.web("Bars",symbol=s))
        self.web("Auto",**self.options(mode="stocks"))
        self.assertEqual(self.web("Bars",symbol=s)["samples"],[])

    def test_drawdown_reduction_and_exit_apply_even_in_same_slot(self):
        self.open_all(mode="etf",interval=30)
        def peak(value):
            with sync.store(self.dm) as db:
                a=sync.account(db)
                a["peak"]=value
                save(db,a)
        peak(1_100_000_000)
        orders=self.tick(self.quote(self.targets[0]))
        self.assertGreater(len(orders),0)
        self.assertEqual({o["why"] for o in orders},{"组合回撤减仓"})
        a=self.account()
        self.assertLessEqual(a["marketValue"],.5*a["equity"])
        self.assertFalse(self.tick(self.quote(self.targets[0])))
        peak(1_180_000_000)
        orders=self.tick(self.quote(self.targets[0]))
        self.assertTrue(all("组合清仓" in o["why"] for o in orders))
        self.assertFalse(self.account()["positions"])
        self.now+=dt.timedelta(minutes=30)
        self.assertFalse(self.tick(*(self.quote(s) for s in self.targets)))

    def test_market_calendar_skips_only_a_confirmed_holiday(self):
        self.assertEqual(prior_session("2026-09-07","US"),"2026-09-07")
        dates={"US":("2026-09-08",("2026-09-03","2026-09-04","2026-09-08"))}
        self.assertEqual(prior_session("2026-09-07","US",dates),"2026-09-04")
        self.assertEqual(prior_session("2026-09-07","CN",dates),"2026-09-07")
        self.assertEqual(prior_session("2026-09-09","US",dates),"2026-09-09")
        self.now+=dt.timedelta(days=1)
        self.enable(mode="stocks")
        self.assertIsNone(self.worker.model["weights"])
        drain=self.feed.drain
        last=str(pd.Timestamp(self.start.date()-dt.timedelta(days=1)).date())
        self.feed.drain=lambda:{**drain(),"calendars":{"US":(self.now.date().isoformat(),(last,))}}
        self.tick()
        self.assertTrue(self.worker.model["weights"],self.worker.model["error"])

    def test_cross_market_qdii_entry_block_and_premium_exit_with_no_new_tick(self):
        bars=pd.read_parquet(SEED)
        day=bars.date.max()-pd.offsets.BDay(4)
        path=PracticeQuotes.path(self.dm)
        path.parent.mkdir(exist_ok=True)
        bars[bars.date<=day].to_parquet(path,index=False)
        self.now=dt.datetime.combine((day+pd.offsets.BDay()).date(),dt.time(10,11,3),CN)
        dates=pd.bdate_range(end=day,periods=86)
        for k,rate in (("usdcny",7.),("hkdcny",.9)):
            pd.DataFrame(dict(date=dates,**{k:rate})).to_parquet(self.dm.fx_dir/(k.upper()+".parquet"),index=False)
        for asset in self.dm.all_assets:
            symbol=asset["symbol"]
            ratio={"513100.SH":1.009,"510300.SH":1.004}.get(symbol,.999)
            px=2.*np.power(ratio,np.arange(len(dates)))
            pd.DataFrame(dict(date=dates,symbol=symbol,open=px,high=px*1.01,low=px*.99,close=px,
                              volume=2e6)).to_parquet(self.dm._parquet_path(symbol),index=False)
        s="513100.SH"
        sync.publish_premiums(self.dm,{s:.0201})
        self.enable(mode="global")
        self.assertTrue(self.targets,self.worker.model["error"])
        self.assertNotIn(s,self.targets)
        sync.publish_premiums(self.dm,{s:.02})
        self.tick()
        self.assertIn(s,self.worker.model["weights"])
        order=self.tick(self.quote(s))[0]
        self.assertEqual(order["side"],"buy")
        self.assertEqual(order["qty"]%100,0)
        self.assertAlmostEqual(order["reference"],order["raw"]/7.,places=5)
        sync.publish_premiums(self.dm,{s:.055})
        self.assertFalse(self.tick())
        sync.publish_premiums(self.dm,{s:.0551})
        order=self.tick()[0]
        self.assertEqual(order["side"],"sell")
        self.assertEqual(order["why"],"高溢价强平")
        self.assertEqual(self.account()["trades"],2)

    @unittest.skipUnless(sdk,"futu-api")
    def test_sdk_packet_queue_quote_only_rights_and_heartbeat(self):
        class Context(OfflineContext):
            def request_trading_days(self,market,start,end):
                self.market=market
                return 0,[{"time":"2026-09-04","trade_date_type":"WHOLE"}]
            def get_global_state(self):
                return 0,dict(qot_logined=True,market_us="AFTERNOON")
            def get_user_info(self,fields):
                self.fields=fields
                return 0,dict(us_qot_right="LV1",nick_name="PII_NOT_RETAINED")
        ctx=Context()
        mono=[100.]
        f=OpenDFeed(connector=lambda _: (sdk,ctx),clock=lambda:mono[0],capture=True)
        self.addCleanup(f.close)
        f.watch("paper-live",dict(selected(["QQQ"],"",1),calendars=("US",)),background=False)
        f.tick()
        snap=f.drain()
        self.assertEqual(snap["calendars"]["US"][1],("2026-09-04",))
        self.assertEqual(ctx.market,sdk.TradeDateMarket.US)
        self.assertEqual(ctx.fields,[sdk.UserInfoField.QOTRIGHT])
        self.assertEqual(snap["rights"]["US"],"LV1")
        self.assertNotIn("PII_NOT_RETAINED",str(snap))
        self.assertEqual(ctx.calls,[(["US.QQQ"],[sdk.SubType.QUOTE])])
        cb=ctx.handlers["StockQuoteHandlerBase"]
        for price in (96.,103.):
            packet=push_packet("BasicQot")
            rec=packet.s2c.basicQotList[0]
            rec.secStatus=1
            rec.curPrice=price
            cb.on_recv_rsp(packet)
        out=f.drain()
        self.assertEqual([q["last"] for _,q,_ in out["quotes"]],[96.,103.])
        self.assertEqual(out["quotes"][0][1]["state"],"NORMAL")
        mono[0]+=11
        self.assertFalse(f.drain()["connected"])


if __name__=="__main__":
    unittest.main()
