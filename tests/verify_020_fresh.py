"""Network check of the four-template bootstrap. Only an isolated archive is written."""
from datetime import date,timedelta
from pathlib import Path
import json
import sys
import tempfile
import time

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from src.data_manager import DataManager
from src.practice import PracticeService


def run():
    with tempfile.TemporaryDirectory(prefix="aegis-020-empty-") as root:
        dm=DataManager(ROOT/"config/universe.default.yaml",data_dir=root)
        service=PracticeService()
        def api(name,**args):
            return service.request(dm,name,args)
        def job(kind,**args):
            key=api(kind,requestId=kind,**args)["jobId"]
            limit=time.monotonic()+280
            while time.monotonic()<limit:
                state=api("jobStatus",jobId=key)
                if state["status"]=="done":
                    return state
                if state["status"]=="failed":
                    raise AssertionError((state["message"],state.get("errors",[])))
                time.sleep(.2)
            raise TimeoutError(kind)
        info=api("researchRanges")
        missing=info["missingDaily"]
        assert len(missing)>=3 and "HKDCNY=X" in missing
        start=str(date.fromisoformat(info["start"])-timedelta(days=170))
        print("Empty machine",start,info["end"],missing,flush=True)
        loaded=job("marketSync",symbols=missing,periods=["1d"],start=start,end=info["end"],source="free")
        print("Fetched",json.dumps(loaded["imported"],ensure_ascii=False),flush=True)
        assert not api("researchRanges")["missingDaily"]
        done=job("researchStart",period="1d",start=info["start"],end=info["end"],cadence="weekly",
                 choices=[dict(template=m) for m in ("mixed","stocks","etf","global")])
        report=api("researchReport",jobId=done["jobId"])
        assert len(report["results"])==4
        print("PASS",report["count"],report["start"],report["end"],report["limitations"])
        assert not api("labBundle")["account"]["active"]


if __name__=="__main__":
    run()
