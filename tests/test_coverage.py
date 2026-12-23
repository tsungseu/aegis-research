"""V04/V09. No lookahead in FX, calendar boundaries, imports or point-in-time price reads."""
import base64
import json
import tempfile
from pathlib import Path
import unittest

import pandas as pd

from src import market_history as history,market_clock as clock,practice
from src.data_manager import DataManager
from src.research_data import Rates
from src.lab_store import LabError


class DataTest(unittest.TestCase):
    def setUp(self):
        self.dm=self.workspace()
        self.service=practice.PracticeService()

    def workspace(self):
        d=tempfile.TemporaryDirectory()
        self.addCleanup(d.cleanup)
        return DataManager(Path(__file__).parent/"fixtures/universe.yaml",data_dir=d.name)

    def call(self,op,**args):
        r=self.service.request(self.dm,op,args)
        json.dumps(r,allow_nan=False)
        return r

    def data(self,day="2026-11-27",s="QQQ"):
        ts=clock.minutes(clock.market(s),day,s)
        return pd.DataFrame(dict(ts=ts,open=50.,close=50.,low=49.,high=51.,volume=2000))

    def upload(self,d,parquet=False):
        raw=d.to_parquet(index=False) if parquet else d.to_csv(index=False).encode()
        uid=self.call("importStart",name="prices."+("parquet" if parquet else "csv"),size=len(raw))["uploadId"]
        half=len(raw)//2
        for i,b in [(0,raw[:half]),(0,raw[:half]),(half,raw[half:])]:
            self.call("importChunk",uploadId=uid,offset=i,data=base64.b64encode(b).decode())
        return uid

    def preview(self,uid,zone="America/New_York"):
        return self.call("importPreview",uploadId=uid,symbol="QQQ",period="1m",zone=zone,label="start",adjust="raw")

    def commit(self,d,parquet=False):
        uid=self.upload(d,parquet)
        p=self.preview(uid)
        return self.call("importCommit",uploadId=uid,previewId=p["previewId"])

    def test_valid_twice_bad_then_recover(self):
        d=self.data()
        self.assertEqual(len(d),210)
        a=self.commit(d)
        b=self.commit(d,True)
        self.assertEqual((a["digest"],a["rows"]),(b["digest"],210))
        print("V04 相同 CSV 和 Parquet 归一后",a["digest"],a["rows"],"根")
        self.assertEqual(len(self.call("marketInventory",allVersions=True)["items"]),1)
        changed=pd.concat([d,d.head(1).assign(close=50.5)])
        with self.assertRaisesRegex(LabError,"冲突"):
            self.preview(self.upload(changed))
        with self.assertRaises(LabError):
            self.preview(self.upload(d.assign(date="2026-11-27 09:30").drop(columns="ts")),"UTC")
        self.assertEqual(history.metadata(self.dm,"QQQ","1m")["id"],a["id"])
        uid=self.upload(d.assign(close=50.5))
        p=self.preview(uid)
        self.assertEqual(p["changed"],210)
        with self.assertRaises(LabError):
            self.call("importCommit",uploadId=uid,previewId=p["previewId"])
        self.assertEqual(history.metadata(self.dm,"QQQ","1m")["id"],a["id"])
        other=self.workspace()
        with self.assertRaises(LabError):
            history.upload(other,"importCommit",dict(uploadId=uid,previewId=p["previewId"],replace=True))
        new=self.call("importCommit",uploadId=uid,previewId=p["previewId"],replace=True)
        self.assertNotEqual(new["id"],a["id"])
        self.assertEqual(history.read_data(self.dm,a).iloc[-1].close,50.)

    def test_broken_optional_pack_does_not_block_sign_in(self):
        from unittest.mock import patch
        with patch("src.research_data.PUBLIC",self.dm.data_dir):
            (self.dm.data_dir/"verified.json").write_text("{",encoding="utf8")
            self.assertFalse(self.call("labBundle",initial=True)["sample"]["ready"])

    def test_holiday_halfday_lunch_auction_suspension(self):
        self.assertFalse(clock.sessions("US","2026-11-26","2026-11-26"))
        s="510300.SH"
        d=self.data("2026-12-18",s)
        d.loc[0,["volume","suspended"]]=[0,1]
        d["suspended"]=d.suspended.fillna(0)
        bars=history.normalize(d,s,"1m")
        c=history.coverage(bars,s,"1m","2026-12-18","2026-12-18")
        self.assertEqual((c["suspended"],c["zeroVolume"],c["auctions"],c["gaps"]),(1,1,1,0))
        start,left,right,end=clock.window("CN","2026-12-18")
        self.assertFalse(set(range(left,right,60))&set(bars.ts))
        self.assertEqual(len(bars),238)
        c=history.coverage(bars.drop(index=120),s,"1m","2026-12-18","2026-12-18")
        self.assertEqual(c["examples"],["2026-12-18 13:00"])

    def test_fx_is_asof_and_missing_is_not_forward_filled(self):
        usd=pd.DataFrame(dict(available=[1000,3000],close=[7.20,9.]))
        hkd=pd.DataFrame(dict(available=[1000,3000],close=[.92,1.2]))
        fx=Rates(dict(zip(history.FX,(usd,hkd))))
        cny,usd=fx.pair("HKD",2500)
        self.assertAlmostEqual(72*cny,66.24)
        self.assertAlmostEqual(72*usd,9.20)
        for ts in (999,1000000):
            with self.assertRaises(LabError):
                fx.pair("HKD",ts)

    def test_hk_verified_board_lot(self):
        from src.order_bookkeeping import _terms
        from src.practice_quotes import item
        mark=item("3033.HK","恒生科技","etf","HK","HKD",4.,"2026-11-27",.13)
        self.assertEqual(mark["step"],200000)
        a=practice.fresh_account()
        with self.assertRaisesRegex(LabError,"200"):
            _terms(self.dm,a,mark,dict(side="buy",qty="100",type="market"),{},0)
        t=_terms(self.dm,a,mark,dict(side="buy",qty="200",type="market"),{},0)
        self.assertEqual(t["units"],200000)

    def test_checked_daily_interval_survives_rolling_quote_refresh(self):
        from unittest.mock import patch
        from src import research_data as data
        q=self.service.quotes
        marks,frame,rates=q.book(self.dm)
        info=self.call("researchRanges")
        args=dict(period="1d",start=info["start"],end=info["end"],symbols=["AAOI"],
                  choices=[dict(template="stocks")])
        baseline=data.Tape(self.dm,q,data.plan(self.dm,q,args))
        recent=frame[frame.symbol!="AAOI"]
        shifted=pd.concat([recent,frame[frame.symbol=="AAOI"].sort_values("date").iloc[4:]])
        with patch.object(q,"book",return_value=(marks,shifted,rates)):
            rerun=data.Tape(self.dm,q,data.plan(self.dm,q,args))
        pd.testing.assert_frame_equal(baseline.daily["AAOI"],rerun.daily["AAOI"])
        self.assertTrue(any("随包" in d["provider"] for d in rerun.manifest if d["symbol"]=="AAOI"))
