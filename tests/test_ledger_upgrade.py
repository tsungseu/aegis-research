"""V01/V16. Pre-upgrade data, failures, restart, recovery and user isolation."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
import json
from pathlib import Path
import sqlite3
import tempfile
import unittest
from unittest.mock import patch

from src import decision_log,lab_store as lab,practice as desk,practice_sync as sync
from src import strategy_catalog,practice_auto
from src.data_manager import DataManager
from src.practice_quotes import item
from tools.ledger_recovery import recover


class LedgerUpgrade(unittest.TestCase):
    def setUp(self):
        root=tempfile.TemporaryDirectory()
        self.addCleanup(root.cleanup)
        self.root=Path(root.name)
        self.a=self.manager("alice")
        self.b=self.manager("bob")
        self.path=self.a.data_dir/"practice/ledger.sqlite3"
        self.service=desk.PracticeService()

    def manager(self,who):
        return DataManager(Path(__file__).parent/"fixtures/universe.yaml",data_dir=self.root/who)

    def call(self,dm,op,**kw):
        return self.service.request(dm,op,kw,origin="测试")

    def seed(self):
        self.path.parent.mkdir(parents=True,exist_ok=True)
        a=desk.fresh_account()
        a.update(autoEpoch=5,risk={"etf":dict(peak=1234567890,reset=True)})
        q=item("QQQ","纳指","etf","US","USD",520,"2026-12-14")
        with closing(sqlite3.connect(self.path)) as db:
            db.executescript("""
                CREATE TABLE profile(id INTEGER PRIMARY KEY CHECK(id=1), state TEXT NOT NULL);
                CREATE TABLE events(id INTEGER PRIMARY KEY, record TEXT NOT NULL);
                CREATE TABLE batches(ticket TEXT PRIMARY KEY, receipt TEXT NOT NULL);
                CREATE TABLE marks(day TEXT PRIMARY KEY, nav INTEGER NOT NULL);
                CREATE TABLE shared(name TEXT PRIMARY KEY, value TEXT NOT NULL);
            """)
            desk.log(db,dict(side="gift",delta=1000,cash=1000,time=a["opened"]))
            x=desk.trade(a,q,500,"buy","旧版买入")
            x.update(time=a["opened"])
            desk.log(db,x)
            a["revision"]+=1
            db.execute("INSERT INTO profile VALUES (1,?)",(desk.dump(a),))
            db.execute("INSERT INTO marks VALUES ('2026-12-14',?)",(a["cash"]+260_000_000,))
            cfg=practice_auto._state(db)
            cfg.update(enabled=True,mode="etf",epoch=5,execution="close")
            for k,v in (("auto",cfg),("favorites",["QQQ","GLD"]),("principal","alice")):
                sync.put(db,k,v)
            db.commit()
        return a

    def test_abort_then_repeat_migrate_rollback_and_forward_after_new_trade(self):
        original=self.seed()
        snapshot=self.root/"copies/before.sqlite3"
        old=recover(self.path,"snapshot",snapshot)
        with self.assertRaises(sqlite3.OperationalError),patch.object(lab,"DDL",lab.DDL+";SQL ERR"):
            with sync.store(self.a):
                self.fail()
        self.assertEqual(recover(self.path),old)
        self.assertEqual(recover(snapshot),old)
        for _ in range(2):
            with sync.store(self.a) as db:
                self.assertEqual(sync.account(db),original)
                self.assertEqual(sync.read(db,"favorites"),["QQQ","GLD"])
                status=practice_auto.status(db)
                self.assertTrue(status["enabled"])
                self.assertEqual((status["policy"],status["epoch"]),("manual_first",5))
                self.assertEqual(db.execute("SELECT COUNT(*) FROM orders").fetchone()[0],1)
                self.assertEqual(db.execute("SELECT COUNT(*) FROM events").fetchone()[0],2)
                self.assertNotIn("orderId",json.loads(db.execute("SELECT record FROM events WHERE id=2").fetchone()[0]))
        migrated=recover(self.path)
        self.assertTrue(migrated["unchangedAfterMigration"])
        dest=self.b.data_dir/"practice/ledger.sqlite3"
        self.assertEqual(recover(self.path,"rollback",dest),old)
        self.assertEqual(recover(dest),old)
        with sync.store(self.b) as db:
            self.assertEqual(sync.account(db),original)
        self.assertFalse(self.call(self.b,"paperClaim")["created"])
        first=self.call(self.a,"orderList",orderId="legacy-2")["items"][0]
        self.assertEqual(first["lastFill"]["quoteSource"],"当时未记录")
        self.assertEqual(first["fills"][0]["side"],"buy")
        self.assertEqual(self.call(self.a,"pnlBreakdown")["differenceMicros"],0)
        p=self.call(self.a,"orderPreview",symbol="QQQ",type="market",side="sell",qty="0.25")
        ticket=dict(previewId=p["previewId"],accountRev=p["accountRev"],requestId="sell-1")
        sale=self.call(self.a,"orderSubmit",**ticket)
        self.assertEqual(sale["state"],"filled")
        with self.assertRaisesRegex(ValueError,"禁止降级"):
            recover(self.path,"rollback",self.root/"discard.sqlite3")
        self.assertFalse((self.root/"discard.sqlite3").exists())
        dm=self.manager("repaired")
        target=dm.data_dir/"practice/ledger.sqlite3"
        after=recover(self.path,"forward",target)
        self.assertEqual(after,recover(target))
        self.assertEqual((after["gifts"],after["trades"],after["cashMicros"]),(1,2,sale["cashUsdMicros"]))
        self.assertTrue(self.call(dm,"orderSubmit",**ticket)["replayed"])
        self.assertFalse(self.call(dm,"paperClaim")["created"])
        with self.assertRaisesRegex(ValueError,"覆盖"):
            recover(self.path,"forward",target)
        print("V16 recovery",old,migrated,after)

    def test_fault_during_claim_and_purchase_concurrent_restarts(self):
        self.assertFalse(self.call(self.a,"labBundle")["account"]["active"])
        with patch.object(desk,"log",side_effect=RuntimeError("crash")),self.assertRaises(RuntimeError):
            self.call(self.a,"paperClaim")
        self.assertEqual(recover(self.path)["events"],0)
        def claim(i):
            return desk.PracticeService().request(self.a,"paperClaim",{},origin="移动" if i%2 else "桌面")
        with ThreadPoolExecutor(5) as pool:
            results=list(pool.map(claim,range(20)))
        self.assertEqual(sum(r["created"] for r in results),1)
        self.assertEqual(recover(self.path)["gifts"],1)
        p=self.call(self.a,"orderPreview",symbol="AAPL",type="market",qty="0.1",side="buy")
        ticket=dict(requestId="one",accountRev=p["accountRev"],previewId=p["previewId"])
        with patch.object(desk,"record_live",side_effect=RuntimeError("crash")),self.assertRaises(RuntimeError):
            self.call(self.a,"orderSubmit",**ticket)
        self.assertEqual(recover(self.path)["cashMicros"],desk.GIFT)
        self.assertEqual(self.call(self.a,"orderList")["items"],[])
        def place(i):
            return desk.PracticeService().request(self.a,"orderSubmit",ticket)
        with ThreadPoolExecutor(5) as pool:
            tickets=list(pool.map(place,range(20)))
        self.assertEqual(len({s["orderId"] for s in tickets}),1)
        self.assertEqual(sum(not r["replayed"] for r in tickets),1)
        info=recover(self.path)
        self.assertEqual((info["trades"],info["gifts"]),(1,1))
        self.assertFalse(claim(21)["created"])
        with closing(sqlite3.connect(self.path)) as db:
            db.execute("DELETE FROM profile")
            db.commit()
        for op in ["paperClaim","labBundle","paperState"]:
            with self.assertRaisesRegex(ValueError,"恢复"):
                self.call(self.a,op)
        with self.assertRaises(ValueError):
            recover(self.path)
        print("V01 20 claims + 20 order retries, interrupted before commit",info)

    def test_cross_user_handles_and_cursor_ownership(self):
        a,b=self.a,self.b
        for dm in (a,b):
            self.call(dm,"paperClaim")
        p=self.call(a,"orderPreview",symbol="QQQ",type="limit",side="buy",qty="1",limit="20")
        ticket=dict(accountRev=p["accountRev"],previewId=p["previewId"],requestId="buy")
        with self.assertRaises(ValueError):
            self.call(b,"orderSubmit",**ticket)
        order=self.call(a,"orderSubmit",**ticket)
        oid=order["orderId"]
        d=self.call(a,"strategyDraftSave",name="A",baseRev=0,rules=strategy_catalog.template(a,"etf"),requestId="d")
        g=self.call(a,"watchGroupSave",name="核心",members=["QQQ","SPY"],baseRev=0,requestId="g")
        session=self.call(a,"replayStart",source="builtin",scenario="touch",requestId="scene")
        upload=self.call(a,"importStart",name="a.csv",size=3)
        with sync.store(a) as db:
            for slot in ("rotation","guard"):
                did=decision_log.record(db,"account",slot,"2026-12-17","risk","etf",1,[])
        token=self.call(a,"decisionList",limit=1)["cursor"]
        for op,args in (
            ("strategyGet",dict(strategyId=d["strategyId"])),
            ("strategyPublish",dict(strategyId=d["strategyId"],baseRev=1,requestId="pub")),
            ("watchGroupDelete",dict(groupId=g["groupId"],baseRev=1,requestId="delete")),
            ("orderCancel",dict(orderId=oid,orderRev=1,requestId="cancel")),
            ("receiptGet",dict(requestId="buy")),
            ("replayState",dict(sessionId=session["sessionId"])),
            ("decisionList",dict(cursor=token,limit=1)),
            ("decisionGet",dict(decisionId=did)),
            ("importChunk",dict(uploadId=upload["uploadId"],offset=0,data="YWFh")),
            ("orderList",dict(apiVersion=1)),
            ("orderList",dict(userId="alice"))):
            with self.subTest(op=op),self.assertRaises(ValueError):
                self.call(b,op,**args)
        self.assertEqual(self.call(b,"orderList",orderId=oid)["items"],[])
        self.assertEqual(self.call(b,"candidateList",decisionId=did)["items"],[])
        self.assertEqual(self.call(a,"labStatus")["funds"]["reservedUsdMicros"],20_016_000)
        self.assertEqual(self.call(b,"labStatus")["funds"]["reservedUsdMicros"],0)
        self.assertEqual(self.call(b,"watchGroupList")["items"],[])
        print("V16 isolated user A and B",recover(self.path),recover(b.data_dir/"practice/ledger.sqlite3"))
