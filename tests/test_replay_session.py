"""V10, V11, V12, V13 and V16 exercise both presentation adapters' shared command surface."""
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from src import practice as desk,practice_sync as sync,replay_lab as replay
from src.data_manager import DataManager
from src.lab_store import LabError


class SessionTests(unittest.TestCase):
    def setUp(self):
        self.dm=self.workspace()
        self.web=desk.PracticeService()
        self.mobile=desk.PracticeService()
        self.n=0
        self.web.request(self.dm,"paperClaim",{})
        self.state=None
        self.before=self.account()

    def workspace(self):
        root=tempfile.TemporaryDirectory()
        self.addCleanup(root.cleanup)
        return DataManager(Path(__file__).parent/"fixtures/universe.yaml",data_dir=root.name)

    def account(self):
        with sync.store(self.dm,writing=False) as db:
            return sync.account(db),sync.read(db,"auto"),db.execute("SELECT COUNT(*) FROM events").fetchone()[0]

    def call(self,op,**args):
        self.n+=1
        if op!="replayStart":
            args["sessionId"]=self.state["sessionId"]
        if op in ("replayStart","replayControl","orderSubmit","orderCancel"):
            args["requestId"]="rpc"+str(self.n)
        if op=="replayControl":
            args.setdefault("baseRev",self.state["revision"])
        result=(self.web if self.n%2 else self.mobile).request(self.dm,op,args)
        json.dumps(result,allow_nan=False)
        if op.startswith("replay"):
            self.state=result
        return result

    def start(self,scenario="touch"):
        args=dict(source="builtin",scenario=scenario)
        if self.state:
            args.update(previousId=self.state["sessionId"],baseRev=self.state["revision"])
        return self.call("replayStart",**args)

    def step(self,count=1):
        return self.call("replayControl",action="step",count=count)

    def trade(self,side="buy",qty="4",limit="50"):
        args=dict(symbol="QQQ",type="limit" if limit else "market",side=side,qty=qty)
        if limit:
            args["limit"]=limit
        p=self.call("orderPreview",**args)
        return self.call("orderSubmit",previewId=p["previewId"],accountRev=p["accountRev"])

    def test_cold_offline_partial_cancel_break_rebound_independent(self):
        with patch("requests.sessions.Session.request",side_effect=AssertionError("unexpected network")):
            x=self.start()
            self.assertEqual(len(x["trails"]["QQQ"]),1)
            self.assertEqual(self.trade()["reservedUsdMicros"],200160000)
            x=self.step()
            self.assertEqual((x["cashUsdMicros"],x["availableUsdMicros"]),(900120160,800040160))
            o=x["orders"][0]
            c=self.call("orderCancel",orderId=o["orderId"],orderRev=o["orderRev"])
            self.assertEqual(c["availableUsdMicros"],900120160)
            self.call("replayControl",action="auto",mode="protect",policy="risk_first")
            self.assertFalse(self.step(2)["connected"])
            with self.assertRaises(LabError):
                self.trade()
            self.assertTrue(self.step()["connected"])
            self.assertEqual(self.step()["fills"][0]["reference"],47.8)
            self.assertEqual(len(self.step()["fills"]),2)
            old=x["sessionId"]
            self.start()
            self.assertTrue(self.web.request(self.dm,"replayState",dict(sessionId=old))["readonly"])
            with self.assertRaises(LabError):
                self.mobile.request(self.dm,"orderPreview",dict(sessionId=old,symbol="QQQ",type="market",side="buy",qty="1"))
            self.assertEqual(self.before,self.account())

    def test_speed_changes_wall_wait_not_execution_and_no_future(self):
        def run(speed):
            self.start()
            self.trade()
            with patch("src.replay_lab.time.time",return_value=1800000000.):
                self.call("replayControl",action="play",speed=speed)
            with patch("src.replay_lab.time.time",return_value=1800000000.+7/speed):
                x=self.call("replayState")
                self.assertEqual(x["cursor"],1)
                self.assertEqual(len(x["trails"]["QQQ"]),2)
            with patch("src.replay_lab.time.time",return_value=1800000000.+60/speed):
                x=self.call("replayState")
                self.assertEqual(x["status"],"ended")
            return [(r["symbol"],r["price"],r["qty"],r["delta"],r["time"]) for r in x["fills"]]
        self.assertEqual(run(1),run(60))
        self.assertEqual(self.account(),self.before)

    def test_drawdown_and_ownership(self):
        x=self.start("drawdown")
        self.step()
        self.trade(qty="18",limit=None)
        self.step(3)
        self.call("replayControl",action="auto",mode="protect",policy="risk_first")
        y=self.step(3)
        self.assertEqual(y["positions"],[])
        self.assertTrue(y["guard"]["etf"]["date"])
        self.assertIn("组合清仓",y["fills"][0]["why"])
        with self.assertRaises(LabError):
            self.web.request(self.workspace(),"replayState",dict(sessionId=x["sessionId"]))
        with self.assertRaises(LabError):
            self.call("replayControl",baseRev=1,action="play")
        self.assertEqual(self.before,self.account())
