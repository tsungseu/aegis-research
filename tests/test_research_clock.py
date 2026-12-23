import json
from pathlib import Path
import tempfile
import unittest
import math

from src import practice,market_history as history,research_data as data,research_engine as engine
from src.data_manager import DataManager
from src.lab_store import LabError
from tests.history_fixture import prices,trial,fx


class Simulation(unittest.TestCase):
    def setUp(self):
        w=tempfile.TemporaryDirectory()
        self.addCleanup(w.cleanup)
        self.dm=DataManager(Path(__file__).parent/"fixtures/universe.yaml",data_dir=w.name)
        self.q=practice.PracticeQuotes()

    def run_case(self,**params):
        p=data.plan(self.dm,self.q,params)
        r=engine.run(self.dm,data.Tape(self.dm,self.q,p))
        json.dumps(r,allow_nan=False)
        return r

    def test_multiple_sessions_gap_and_future_never_changes_past(self):
        symbols=["QQQ","AAPL","510300.SH"]
        args=dict(symbols=symbols,start="2026-03-02",end="2026-03-03",period="1m",choices=[trial("mixed"),trial("global")])
        prices(self.dm,"SPY",minute=False)
        fx(self.dm,args["start"],args["end"])
        prices(self.dm,"QQQ")
        prices(self.dm,"510300.SH")
        bars=prices(self.dm,"AAPL",drop=20)
        with self.assertRaisesRegex(LabError,"09:50"):
            self.run_case(**args)
        history.publish(self.dm,"AAPL","1m","local",bars.iloc[[20]])
        result=self.run_case(**args)
        self.assertEqual(result["count"],2040)
        for r in result["results"]:
            self.assertTrue(r["trades"])
            self.assertTrue(r["curve"][0]["positions"])
            self.assertTrue(all(t["ts"]>=t["signalAt"] and t["knownAt"]>t["signalAt"] for t in r["trades"]))
            self.assertAlmostEqual(sum(t["fee"] for t in r["trades"]),r["metrics"]["fees"])
        second=self.run_case(**args)
        self.assertEqual([x["fingerprint"] for x in result["results"]],[x["fingerprint"] for x in second["results"]])
        bars.loc[bars.day==args["end"],["open","high","low","close","adj"]]*=.78
        history.publish(self.dm,"AAPL","1m","local",bars,replace=True)
        later=self.run_case(**args)
        self.assertEqual(result["results"][0]["curve"][0],later["results"][0]["curve"][0])
        self.assertNotEqual(result["results"][0]["fingerprint"],later["results"][0]["fingerprint"])

    def test_period_ends_and_monthly_compound(self):
        start,end="2026-01-05","2026-04-08"
        for s in ("QQQ","SPY"):
            prices(self.dm,s,start,end,minute=False)
        args=dict(period="1d",symbols=["QQQ","SPY"],start=start,end=end,choices=[trial("etf")])
        r=self.run_case(**args)["results"][0]
        schedule={x["day"] for x in r["decisions"] if x["kind"]=="rotation"}
        self.assertIn("2026-04-02",schedule)
        self.assertNotIn("2026-04-03",schedule)
        self.assertNotIn(end,schedule)
        self.assertEqual(r["trades"][0]["day"],"2026-01-12")
        m=r["metrics"]
        self.assertAlmostEqual(math.prod(x["change"]+1 for x in m["monthly"]),1+m["totalReturn"])
        self.assertEqual(m["turnover"],m["gross"]/(sum(x["nav"] for x in r["curve"])/len(r["curve"])))
        monthly=self.run_case(**args,cadence="monthly")["results"][0]
        self.assertEqual([x["day"] for x in monthly["decisions"] if x["kind"]=="rotation"],
                         ["2026-01-30","2026-02-27","2026-03-31"])
        with self.assertRaisesRegex(LabError,"日线"):
            self.run_case(**dict(args,start="2025-08-12"))

    def test_short_day_day_remainder_expires(self):
        start=end="2026-11-27"
        prices(self.dm,"SPY",start,end,minute=False)
        bars=prices(self.dm,"QQQ",start,end)
        bars.volume=1.
        history.publish(self.dm,"QQQ","1m","local",bars,replace=True)
        result=self.run_case(period="1m",symbols=["QQQ"],start=start,end=end,choices=[trial("etf")])
        self.assertEqual(result["count"],210)
        self.assertTrue(any(x["state"]=="已过期" and x["filled"]>0 for x in result["results"][0]["orders"]))
        self.assertLessEqual(sum(t["qty"] for t in result["results"][0]["trades"]),2.1)
