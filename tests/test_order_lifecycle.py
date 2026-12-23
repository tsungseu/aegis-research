"""V01, V11, V12, V14 and V16. Each principal owns a disposable workspace."""
import concurrent.futures
import json
import sqlite3
import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import patch

from src import practice_sync as sync, practice, order_bookkeeping as ob, lab_store as ls
from src.data_manager import DataManager
from src.practice_quotes import item


class LedgerCase(unittest.TestCase):
    def setUp(self):
        work=tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.dm=DataManager(Path(__file__).parent/'fixtures/universe.yaml',data_dir=work.name)
        self.service=practice.PracticeService()
        self.request("paperClaim")

    def request(self,op,**args):
        result=self.service.request(self.dm,op,args,origin="端 A")
        json.dumps(result,allow_nan=False)
        return result

    def order(self,qty="4",limit="50.00",side="buy",rid="first",symbol="QQQ"):
        args=dict(symbol=symbol,qty=qty,side=side,type="limit" if limit else "market")
        if limit:
            args.update(limit=limit)
        p=self.request("orderPreview",**args)
        self.intent=dict(requestId=rid,accountRev=p["accountRev"],previewId=p["previewId"])
        return self.request("orderSubmit",**self.intent)


class Lifecycle(LedgerCase):
    def test_partial_fill_cancel_retries_and_source(self):
        order=self.order()
        self.assertEqual((order['reservedUsdMicros'],order['availableUsdMicros']),(200_160_000,799_840_000))
        self.assertTrue(self.request("orderSubmit",**self.intent)['replayed'])
        with self.assertRaisesRegex(ValueError,"同一请求"):
            self.request("orderSubmit",**{**self.intent,"accountRev":9})
        with sync.store(self.dm) as db:
            a=sync.account(db)
            now=order["createdEpoch"]+1
            q=item("QQQ","纳指","etf","US","USD",49.83,order["day"])
            q.update(price=49.825262,local=49.825262,live=True,quoteEpoch=now)
            self.assertEqual(len(ob.match(db,self.dm,a,"account",q,2000,"sample",now)),1)
            self.assertEqual(ob.match(db,self.dm,a,"account",q,2000,"sample",now),[])
            self.assertEqual(a["cash"],900_120_160)
            self.assertEqual(ls.available(a),800_040_160)
            practice.save(db,a)
        o=self.request("orderList")["items"][0]
        self.assertEqual(o["frozenMicros"],100080000)
        with self.assertRaisesRegex(ValueError,"已在另一端"):
            self.request("orderCancel",orderId=o["orderId"],orderRev=1,requestId="stale")
        cancel=dict(orderId=o["orderId"],orderRev=o["orderRev"],requestId="cancel-A")
        def run(i):
            return practice.PracticeService().request(self.dm,"orderCancel",cancel,origin="端 B")
        with concurrent.futures.ThreadPoolExecutor(5) as pool:
            results=list(pool.map(run,range(20)))
        self.assertEqual(sum(not r["replayed"] for r in results),1)
        self.assertEqual(results[-1]["availableUsdMicros"],900_120_160)
        with sync.store(self.dm) as db:
            self.assertEqual(sync.account(db)["holdings"]["QQQ"]["units"],2000)
        f=self.request("fillList")["items"]
        self.assertEqual((len(f),f[0]["origin"],f[0]["fee"]),(1,"端 A",0.079840))
        self.assertEqual(self.request("pnlBreakdown")["differenceMicros"],0)

    def test_frozen_cash_blocks_legacy_and_no_price_injection(self):
        self.order(qty="10",limit="99")
        state=self.request("paperState")["account"]
        self.assertAlmostEqual(state["available"],9.208)
        with self.assertRaises(ValueError):
            self.request("paperPlan",intent=dict(mode="manual",side="buy",symbol="QQQ",quantity="1"),
                         revision=state["revision"])
        with self.assertRaises(ValueError):
            self.request("orderPreview",symbol="QQQ",qty="1",type="market",side="buy",price=1)
        with self.assertRaises(ValueError):
            self.request("orderPreview",symbol="QQQ",qty="1",type="market",side="buy")

    def test_reserve_expire_and_rollback(self):
        order=self.order()
        with self.assertRaises(RuntimeError):
            with sync.store(self.dm) as db:
                a=sync.account(db)
                ob.release(db,a,"account","测试回滚")
                raise RuntimeError("crash")
        with sync.store(self.dm) as db:
            a=sync.account(db)
            self.assertEqual(len(a["holds"]),1)
            self.assertEqual(ob.release(db,a,"account","到期",expiry=order["expires"]),1)
            self.assertEqual(ls.available(a),practice.GIFT)
            practice.save(db,a)
        self.assertEqual(self.request("orderList")["items"][0]["state"],"expired")

    def test_market_confirmation_and_holds_protect_sell(self):
        o=self.order(qty="0.5",limit=None)
        self.assertEqual(o["state"],"filled")
        self.order(qty="0.4",limit="2000",side="sell",rid="sale")
        st=self.request("paperState")["account"]
        self.assertAlmostEqual(st["positions"][0]["availableQty"],0.1)
        with self.assertRaisesRegex(ValueError,"可卖"):
            self.request("paperPlan",intent=dict(mode="manual",symbol="QQQ",quantity="0.2",side="sell"),
                         revision=st["revision"])

    def test_conflict_policies(self):
        with sync.store(self.dm) as db:
            a=sync.account(db)
            q=item("ZZ","测试","stock","US","USD",10,"2026-12-18")
            practice.trade(a,q,10000,"buy","建仓")
            o=dict(orderId="ord",orderRev=0,scope="account",symbol="ZZ",side="sell",units=6000,filledUnits=0,
                   state="open",day=q["day"],origin="测试",limit="11",rate=1)
            ob._write(db,a,o,"冻结")
            self.assertEqual(ob.authorized_quantity(db,a,"account","ZZ",10000,"manual_first",risk=True),4000)
            self.assertEqual(ob.authorized_quantity(db,a,"account","ZZ",10000,"risk_first"),0)
            self.assertEqual(ob.authorized_quantity(db,a,"account","ZZ",10000,"risk_first",risk=True),10000)
            o.update(orderId="other",orderRev=0,state="open",filledUnits=2000)
            practice.trade(a,q,2000,"sell","已成交")
            ob._write(db,a,o,"冻结")
            self.assertEqual(ob.authorized_quantity(db,a,"account","ZZ",8000,"auto_manage"),8000)
            practice.save(db,a)

    def test_migration_creates_usable_backup_only_once(self):
        p=self.dm.data_dir/"practice/ledger.sqlite3"
        with sync.store(self.dm) as db:
            db.execute("PRAGMA user_version=0")
            db.execute("DROP TABLE orders")
        with sync.store(self.dm) as db:
            self.assertEqual(db.execute("PRAGMA user_version").fetchone()[0],2)
            self.assertEqual(sync.account(db)["cash"],practice.GIFT)
        path=p.with_name("ledger.before-020.sqlite3")
        self.assertTrue(path.is_file())
        src=sqlite3.connect(path)
        try:
            self.assertEqual(src.execute("SELECT count(*) FROM events").fetchone()[0],1)
            self.assertEqual(src.execute("PRAGMA user_version").fetchone()[0],0)
        finally:
            src.close()
        previous=path.read_bytes()
        self.assertFalse(self.request("paperClaim")["created"])
        self.assertEqual(path.read_bytes(),previous)
