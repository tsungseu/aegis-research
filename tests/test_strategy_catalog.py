"""Dual-client frozen pools, version conflicts, guard thresholds and full candidate evidence."""
import copy
import json
import tempfile
import unittest
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

from src import lab_store as store, practice_sync as sync, practice, strategy_catalog as catalog
from src import strategy_model as model, practice_auto as auto
from src.data_manager import DataManager
from src.practice_quotes import item
from src.practice_strategy import guard


class StrategyCase(unittest.TestCase):
    def setUp(self):
        work=tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.dm=DataManager(Path(__file__).parent/"fixtures/universe.yaml",data_dir=work.name)
        self.service=practice.PracticeService()
        self.request("paperClaim")
        self.rules=catalog.template(self.dm,"etf")
        self.rules["pool"]["members"]=["QQQ","SPY"]
        self.rules["baseFilter"]=False

    def request(self,op,**args):
        v=self.service.request(self.dm,op,args)
        json.dumps(v,allow_nan=False)
        return v

    def save(self,rules=None):
        s=self.request("strategyDraftSave",name="前两名",baseRev=0,rules=rules or self.rules,requestId="draft")
        self.key=s["strategyId"]
        self.choice=dict(strategyId=self.key,version=1)
        return self.request("strategyPublish",strategyId=self.key,baseRev=1,requestId="publish")

    def enable(self):
        p=self.request("autoPreview",choice=self.choice,policy="risk_first")
        return self.request("autoApply",requestId="on",previewId=p["previewId"])["auto"]

    def test_v03_same_round_keeps_earlier_members_and_removed_holdings(self):
        p=self.request("orderPreview",symbol="QQQ",qty="0.01",type="market",side="buy")
        self.request("orderSubmit",requestId="buy-first",accountRev=p["accountRev"],previewId=p["previewId"])
        g=self.request("watchGroupSave",name="核心",members=["QQQ","SPY"],baseRev=0,requestId="g1")
        r=copy.deepcopy(self.rules)
        r["pool"]=dict(type="follow",groupId=g["groupId"])
        self.save(r)
        with sync.store(self.dm,writing=False) as db:
            before=catalog.resolve(db,self.dm,self.choice)["pool"]
        self.request("watchGroupSave",groupId=g["groupId"],name="核心",members=g["members"]+["GLD","AAPL"],baseRev=1,requestId="g2")
        preview=self.request("strategyPreview",rules=r)
        self.assertEqual(next(x for x in preview["candidates"] if x["symbol"]=="AAPL")["result"],"类型不符")
        self.assertNotEqual(before["poolId"],preview["pool"]["poolId"])
        self.assertEqual(before["members"],["QQQ","SPY"])
        self.assertEqual(len(self.request("strategyPreview",rules=self.rules)["candidates"]),2)
        self.request("watchGroupSave",groupId=g["groupId"],name="核心",members=["SPY","GLD"],baseRev=2,requestId="g3")
        self.request("watchGroupDelete",groupId=g["groupId"],baseRev=3,requestId="g4")
        self.assertTrue(self.request("strategyPreview",rules=r)["riskOnly"])
        with sync.store(self.dm,writing=False) as db:
            self.assertEqual(sync.account(db)["holdings"]["QQQ"]["units"],10)
        print("V03",before["poolId"],preview["pool"]["poolId"],"AAPL 类型不符，删组后 QQQ 仍持有 0.010 股")

    def test_v06_concurrent_versions_conflict_diff_retry_isolation(self):
        d=self.save()
        r=copy.deepcopy(self.rules)
        r["where"]={"any":[dict(field="return_5d",op="gt",valueBp=10),dict(field="close",op="gt",ref="ma20")]}
        def edit(i):
            try:
                self.request("strategyDraftSave",name="研究",strategyId=self.key,baseRev=d["revision"],rules=r,requestId="p"+str(i))
                return "ok"
            except store.LabError as exc:
                return exc.code
        with ThreadPoolExecutor(2) as pool:
            self.assertCountEqual(pool.map(edit,range(2)),["ok","STALE_REV"])
        diff=self.request("strategyDiff",strategyId=self.key,left=1)
        self.assertTrue(diff["changes"])
        self.assertEqual(self.request("strategyGet",**self.choice)["rules"]["where"],{"all":[]})
        self.assertFalse(self.request("autoStatus")["auto"]["enabled"])
        r["allocate"]["capBp"]=5001
        with self.assertRaises(store.LabError) as e:
            self.request("strategyPreview",rules=r)
        self.assertEqual(e.exception.field,"单只上限")
        with self.assertRaises(store.LabError):
            self.request("strategyGet",strategyId="another")
        self.assertEqual(self.request("strategyGet",strategyId=self.key)["revision"],3)

    def test_v12_preview_fence_and_switch_no_order_or_cadence_reset(self):
        self.save()
        cfg=self.enable()
        self.assertTrue(cfg["enabled"])
        with sync.store(self.dm) as db:
            current=auto._state(db)
            current["rebalanceDay"]="2026-01-08"
            sync.put(db,auto.KEY,current)
        p=self.request("autoPreview",choice=self.choice,policy="manual_first")
        q=self.request("autoPreview",choice=self.choice,policy="auto_manage")
        cfg2=self.request("autoApply",previewId=p["previewId"],requestId="switch")["auto"]
        self.assertEqual(cfg2["rebalanceDay"],"2026-01-08")
        self.assertGreater(cfg2["epoch"],cfg["epoch"])
        with self.assertRaises(store.LabError):
            self.request("autoApply",previewId=q["previewId"],requestId="too-late")
        self.assertFalse(self.request("autoStop",requestId="stop")["auto"]["enabled"])
        self.assertFalse(self.request("autoApply",previewId=p["previewId"],requestId="switch")["auto"]["enabled"])

    def test_v07_thresholds_and_full_facts(self):
        r=catalog.template(self.dm,"global")
        r["pool"]["members"]=["QQQ","513100.SH"]
        r["baseFilter"]=False
        d="2026-12-18"
        marks={"QQQ":item("QQQ","纳指","etf","US","USD",50,d,group="N"),
               "513100.SH":item("513100.SH","纳指","etf","CN","CNY",1,d,group="N",premium=True)}
        f={s:dict(day=d,close=50,vol20=.25,volume=100000,log_momentum_r2=.5) for s in marks}
        a=practice.fresh_account()
        def check(v):
            return model.screen(self.dm,r,r["pool"],marks,f,a,[d],practice.GIFT,{"513100.SH":v})
        self.assertEqual(check(.02)["candidates"][1]["result"],"同源互斥")
        self.assertEqual(check(.0201)["candidates"][1]["groupCheck"],"未评估")
        self.assertEqual(check(None)["candidates"][1]["result"],"溢价待核验")
        practice.trade(a,marks["513100.SH"],1000,"buy","sample")
        self.assertFalse(check(.055)["exits"])
        self.assertIn("513100.SH",check(.0551)["exits"])
        for mode,dd,n in (("etf",.12,20),("stocks",.28,15)):
            a["risk"]={}
            checktier=lambda x:guard(a,[d],int(practice.GIFT*(1-x)),mode,self.dm.cfg["strategy"])[0]
            self.assertEqual(checktier(.0799),0)
            self.assertEqual(checktier(.08),1 if mode=="etf" else 0)
            self.assertEqual(checktier(dd),2)
            a["risk"][mode]={"date":"2026-11-01"}
            days=[f"2026-11-{x:02}" for x in range(2,n+2)]
            self.assertEqual(guard(a,days[:-1],800000000,mode,self.dm.cfg["strategy"])[0],2)
            self.assertEqual(guard(a,days,800000000,mode,self.dm.cfg["strategy"])[0],0)

    def test_v15_custom_auto_daily_through_existing_worker(self):
        import datetime as dt
        from unittest.mock import patch
        self.save()
        self.enable()
        marks,frame,_=self.service.quotes.book(self.dm)
        day=str(frame.date.max().date())
        with patch.object(auto,"eligible_day",return_value=day):
            auto.run_once(self.dm,self.service.quotes,now=dt.datetime.now(dt.timezone.utc),refresh=False)
            auto.run_once(self.dm,self.service.quotes,now=dt.datetime.now(dt.timezone.utc),refresh=False)
        rows=self.request("decisionList")["items"]
        self.assertEqual(len(rows),1,self.request("autoStatus"))
        self.assertEqual(rows[0]["count"],2)
        self.assertEqual(rows[0]["strategy"],self.key)
        self.assertEqual(len(self.request("candidateList",decisionId=rows[0]["id"])["items"]),2)
        self.assertTrue(self.request("decisionGet",decisionId=rows[0]["id"])["orders"])
