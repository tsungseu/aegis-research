"""V07, V12, V15. Verify explanations from the persisted journal, not from a re-run."""
import pandas as pd

from src import practice as desk, practice_sync as sync, strategy_catalog as catalog
from src import strategy_model as model, decision_log, lab_store, order_bookkeeping
from src.practice_quotes import item
from tests.test_order_lifecycle import LedgerCase


class HistoricalDecision(LedgerCase):
    def setUp(self):
        super().setUp()
        day=self.day="2026-12-16"
        self.marks={"QQQ":item("QQQ","纳指","etf","US","USD",50,day,group="N"),
            "513100.SH":item("513100.SH","纳指","etf","CN","CNY",3,day,rate=1/7,lot=100,group="N",premium=True),
            "510300.SH":item("510300.SH","沪深","etf","CN","CNY",42,day,rate=1/7,lot=100,group="S"),
            "GLD":item("GLD","黄金","etf","US","USD",20,day,group="G")}
        self.features={s:dict(day=day,close=50,vol20=.25,volume=100000,log_momentum_r2=value)
                       for s,value in zip(self.marks,[.50,.45,.42,.3])}
        r=catalog.template(self.dm,"global")
        r["baseFilter"]=False
        r["pool"]["members"]=list(self.marks)
        self.rules=r
        d=self.request("strategyDraftSave",name="跨市复盘",rules=r,baseRev=0,requestId="v1")
        self.key=d["strategyId"]
        self.request("strategyPublish",strategyId=self.key,baseRev=1,requestId="pub1")
        self.frame=pd.DataFrame(dict(symbol=["QQQ"],date=pd.to_datetime([day]),split=[1],dividend=[0]))

    def run_round(self,i,*,risk_only=False,v=.0201):
        with sync.store(self.dm) as db:
            doc=catalog.resolve(db,self.dm,dict(strategyId=self.key,version=1))
            q,a=model.batch(self.dm,doc,sync.account(db),self.marks,self.frame,{},{"513100.SH":v},
                            db=db,prepared=self.features,slot="turn-"+str(i),risk_only=risk_only)
            extra=dict(trigger="日常风控" if risk_only else "策略调仓",signalDay=self.day,
                       strategyId=self.key,strategyVersion=1)
            intent=dict(mode="global",scope="all")
            if q["orders"]:
                desk.commit_batch(db,self.dm,self.marks,self.frame,q,a,intent,"测试策略",automatic=extra)
            else:
                decision_log.persist_batch(db,self.dm,a,q,intent,extra,self.marks,self.frame)
            return db.execute("SELECT id FROM decision_round WHERE slot=?",("turn-"+str(i),)).fetchone()[0]

    def test_more_than_twelve_rounds_restart_version_change_and_stable_cursor(self):
        first=self.run_round(1)
        for i in range(2,16):
            self.run_round(i)
        a=self.request("decisionList",strategyId=self.key,version=1,limit=4)
        self.assertEqual(len(a["items"]),4)
        self.assertIsNotNone(a["cursor"])
        self.rules["rank"]["order"]="asc"
        changed=self.request("strategyDraftSave",name="新版",strategyId=self.key,baseRev=2,
                             rules=self.rules,requestId="v2")
        self.request("strategyPublish",strategyId=self.key,baseRev=changed["revision"],requestId="pub2")
        self.service=desk.PracticeService()
        guard=self.run_round(16,risk_only=True)
        self.assertEqual(self.request("decisionGet",decisionId=guard)["decision"]["kind"],"risk")
        self.assertEqual([x["symbol"] for x in self.request("candidateList",decisionId=guard)["items"]],["QQQ"])
        old=a["items"].copy()
        with self.assertRaises(lab_store.LabError):
            self.request("decisionList",version=2,cursor=a["cursor"])
        while a["cursor"]:
            a=self.request("decisionList",strategyId=self.key,version=1,limit=4,cursor=a["cursor"])
            old+=a["items"]
        self.assertEqual(len(set(x["id"] for x in old)),15)
        self.assertEqual(old[-1]["id"],first)
        self.assertTrue(all(r["count"]==len(r["pool"]["members"])==4 for r in old))
        self.assertTrue(all(r["settings"]["rank"]["order"]=="desc" for r in old))
        self.assertEqual(self.request("strategyGet",strategyId=self.key,version=2)["rules"]["rank"]["order"],"asc")
        rows={x["symbol"]:x for x in self.request("candidateList",decisionId=first)["items"]}
        blocked=rows["513100.SH"]
        self.assertEqual((blocked["result"],blocked["groupCheck"]),("溢价拦截","未评估"))
        self.assertEqual((blocked["facts"][0]["observed"],blocked["facts"][0]["threshold"]),(.0201,.02))
        self.assertIn("入选未下单",rows["510300.SH"]["execution"])
        self.assertEqual(rows["GLD"]["result"],"排名落选")
        order=self.request("decisionGet",decisionId=first)["orders"][0]
        self.assertEqual(rows["QQQ"]["orders"][0]["orderId"],order["orderId"])
        self.assertEqual((order["strategyVersion"],rows["QQQ"]["execution"]),(1,"已成交"))
        for s in ("513100.SH","510300.SH"):
            self.assertNotIn(s,self.request("labStatus")["favorites"])
            self.assertFalse(rows[s]["held"])
            result=self.request("candidateList",day=self.day,symbol=s,strategyId=self.key,version=1)
            self.assertEqual(result["items"][-1]["decisionId"],first)
        with sync.store(self.dm) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM candidate_result").fetchone()[0],61)
        print("V15 rounds",len(old),"first",first,"pool",old[0]["pool"]["poolId"],"order",order["orderId"],
              [(s,x["result"],x["execution"]) for s,x in rows.items()])

    def test_kept_premium_position_blocks_peer_even_during_failed_exit(self):
        q=self.marks["513100.SH"]
        with sync.store(self.dm) as db:
            a=sync.account(db)
            desk.trade(a,q,100000,"buy","建仓")
            doc=catalog.resolve(db,self.dm,dict(strategyId=self.key,version=1))
            for premium in (None,.0201,.055):
                r=model.screen(self.dm,self.rules,doc["pool"],self.marks,self.features,a,[self.day],
                               desk.GIFT,{"513100.SH":premium})
                self.assertNotIn("QQQ",r["weights"])
                self.assertIn("513100.SH",r["keep"])
            o=dict(orderId="s",orderRev=0,scope="account",symbol=q["symbol"],side="sell",units=100000,
                   filledUnits=0,state="open",day=self.day,origin="手动",limit="4",rate=q["rate"])
            order_bookkeeping._write(db,a,o,"手动挂卖")
            quote,updated=model.batch(self.dm,doc,a,self.marks,self.frame,{},{"513100.SH":.0551},
                                  db=db,prepared=self.features,policy="manual_first")
            self.assertNotIn("QQQ",updated["holdings"])
            self.assertIn("513100.SH",updated["holdings"])
            self.assertTrue(any("同源" in m for m in quote["notes"]))
            self.assertTrue(any("风控待退出" in m for m in quote["notes"]))
            db.rollback()
