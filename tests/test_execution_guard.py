"""Clock and connection boundary checks against the real limit and signal workers."""
from datetime import datetime,timedelta
from types import SimpleNamespace
from unittest.mock import patch
import pandas as pd

from src import lab_api, limit_worker, practice as desk, practice_auto, practice_sync as sync
from src import quote_watch, order_bookkeeping as orders, strategy_catalog
from src.lab_store import available
from src.practice_quotes import NY
from tests.test_order_lifecycle import LedgerCase
from tests.test_practice_live import Replay


class ExecutionGuard(LedgerCase):
    def setUp(self):
        super().setUp()
        self.now=datetime(2026,12,17,10,0,5,tzinfo=NY)
        self.feed=Replay()
        self.marks,self.frame,self.rates=self.service.quotes.book(self.dm)
        self.fixed=patch.object(lab_api,"time",SimpleNamespace(time=lambda:self.now.timestamp()))
        self.fixed.start()
        self.addCleanup(self.fixed.stop)

    def tick(self,vol,*,age=0,initial=False,price=49.825262,delay=1):
        self.now+=timedelta(seconds=delay)
        q=dict(last=price,prev=self.marks["QQQ"]["local"],vol=vol,state="NORMAL",suspended=False,
               time=(self.now-timedelta(seconds=age)).strftime("%Y-%m-%d %H:%M:%S"))
        self.feed.ticks=[("US.QQQ",q,initial)]
        with sync.store(self.dm) as db:
            return limit_worker.observe(db,self.dm,sync.account(db),self.marks,self.rates,
                                        self.feed.drain(),self.now)

    def test_day_order_no_catchup_on_reconnect_denial_or_invalid_ticks(self):
        self.order(qty="7")
        self.assertFalse(self.tick(3000,initial=True))
        self.assertFalse(self.tick(3000,delay=0))
        self.assertEqual(self.tick(3001,delay=0)[0]["qty"],1)
        self.assertFalse(self.tick(3000))
        self.assertFalse(self.tick(4500,age=11))
        self.assertFalse(self.tick(4501,age=-3))
        self.assertFalse(self.tick(5000))
        self.feed.connected=False
        self.assertFalse(self.tick(6000))
        self.feed.connected=True
        self.assertFalse(self.tick(12000))
        self.feed.generation+=1
        self.assertFalse(self.tick(20000))
        self.assertFalse(self.tick(30000,delay=13))
        self.feed.rights.clear()
        self.assertFalse(self.tick(45000))
        self.feed.rights.update(US="LV1")
        self.assertFalse(self.tick(56000))
        self.assertFalse(self.tick(56002,price=54))
        filled=self.tick(56004)
        self.assertEqual((len(filled),filled[0]["qty"]),(1,2))
        self.assertFalse(self.tick(56004,delay=0))
        view=self.request("orderList",orderId=filled[0]["orderId"])["items"][0]
        self.assertEqual([x["qty"] for x in view["fills"]],[1,2])
        self.assertEqual((view["state"],view["filledQty"],view["frozenMicros"]),("partial",3,200160000))
        self.now=self.now.replace(hour=16)
        self.assertFalse(self.tick(90000))
        self.assertEqual(self.request("orderList")["items"][0]["state"],"expired")
        self.assertEqual(self.request("labStatus")["funds"]["reservedUsdMicros"],0)
        print("V13 reconnected",view["state"],view["filledQty"],"DAY expired, 0 reserved")

    def test_stop_releases_automatic_only_and_preserves_grant_generation(self):
        self.order(qty="1")
        for i,n in enumerate((5,15,30)):
            r=strategy_catalog.template(self.dm,"etf")
            r["pool"]["members"]=["SPY","QQQ"]
            r["schedule"].update(execution="live",minutes=n)
            doc=self.request("strategyDraftSave",name="M"+str(n),baseRev=0,rules=r,requestId="d"+str(n))
            self.request("strategyPublish",strategyId=doc["strategyId"],baseRev=1,requestId="p"+str(n))
            p=self.request("autoPreview",policy="manual_first",choice=dict(strategyId=doc["strategyId"],version=1))
            ack=self.request("autoApply",requestId="on"+str(n),previewId=p["previewId"])
            self.assertEqual((ack["auto"]["minutes"],ack["auto"]["epoch"]),(n,i+1))
        with sync.store(self.dm) as db:
            a=sync.account(db)
            o=orders.open_orders(db)[0]
            o.update(orderId="pending-auto",orderRev=0,automatic=True,symbol="SPY")
            orders._write(db,a,o,"模拟自动余单")
            desk.save(db,a)
            self.assertEqual(available(a),899_920_000)
        stop=self.request("autoStop",requestId="stop")
        self.assertTrue(stop["acknowledged"])
        self.assertFalse(stop["auto"]["enabled"])
        self.assertEqual(stop["auto"]["epoch"],4)
        again=self.request("autoStop",requestId="stop")
        self.assertTrue(again["replayed"])
        with sync.store(self.dm) as db:
            self.assertEqual([o["symbol"] for o in orders.open_orders(db)],["QQQ"])
            self.assertEqual(available(sync.account(db)),949_960_000)
        print("V13 grant 5/15/30 min, epochs 1 2 3, confirmed stop",stop["auto"]["epoch"])

    def test_close_intervals_count_distinct_sessions_only(self):
        days=sorted(self.frame.loc[self.frame.symbol=="SPY","date"].unique())
        with sync.store(self.dm) as db:
            a=sync.account(db)
        for n in (1,5,20):
            cfg=dict(interval=n,mode="mixed",rebalanceDay=str(pd.Timestamp(days[-n-1]).date()))
            def ready(frame):
                return practice_auto._schedule(cfg,a,self.marks,frame,self.dm)
            partial=self.frame[self.frame.date<days[-1]]
            self.assertEqual(ready(pd.concat([partial,partial])),(False,1))
            self.assertEqual(ready(self.frame),(True,n))

    def test_quote_alert_edges_and_stale_repeats(self):
        spec=dict(symbol="QQQ",direction="above",price=50)
        self.request("alertSave",**spec,requestId="alert")
        alerts=self.request("alertList")["items"]
        def send(at,v,s="QQQ"):
            return quote_watch.cross(alerts,dict(symbol=s,quoteEpoch=at[0],quoteVolume=at[1],
                                               quoteAt="10:00:00",local=v))
        self.assertFalse(send((1,1),40))
        self.assertFalse(send((1,2),60,"AAPL"))
        self.assertEqual(len(send((1,2),50)),1)
        self.assertFalse(send((1,2),40))
        self.assertFalse(send((1,1),40))
        self.assertFalse(send((2,1),60))
        self.assertFalse(send((3,1),49))
        self.assertEqual(len(send((3,2),50)),1)
        self.assertEqual(alerts[0]["count"],2)
