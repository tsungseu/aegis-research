"""V08–V10 with verified public data. Run tools/prepare_history.py locally before this test."""
import argparse
from datetime import datetime
import json
import math
from pathlib import Path
import shutil
import sys
import tempfile
import time
from types import SimpleNamespace
from unittest.mock import patch
from zoneinfo import ZoneInfo

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from src import market_history as history, practice, practice_sync as sync
from src import research_data as data, research_engine as engine, lab_store
from src.data_manager import DataManager
from tests.history_fixture import trial


def sandbox(path):
    dm=DataManager(ROOT/"config/universe.default.yaml",data_dir=path)
    for key in ("fx_rates","market_daily"):
        for item in (ROOT/"data"/key).glob("*.parquet"):
            shutil.copyfile(item,dm.data_dir/key/item.name)
    return dm


def snapshot(dm):
    with sync.store(dm,writing=False) as db:
        a=sync.account(db)
        return dict(cash=a["cash"],rev=a["revision"],positions=len(a["holdings"]),auto=a.get("autoEpoch",0),
            events=db.execute("SELECT count(*) FROM events").fetchone()[0])


def run(dest):
    started=time.monotonic()
    info=data.sample(full=True)
    if not info["ready"]:
        raise SystemExit(info["message"])
    evidence=dict(start=info["start"],end=info["end"],symbols=info["symbols"],sampleId=info["sampleId"])
    with tempfile.TemporaryDirectory(prefix="aegis-verify-market-") as path:
        dm=sandbox(path)
        client=practice.PracticeService()
        q=client.quotes
        def api(op,**kw):
            value=client.request(dm,op,kw,origin="V09")
            json.dumps(value,allow_nan=False)
            return value
        api("paperClaim")
        before=snapshot(dm)
        daily=dict(period="1d",start="2026-10-20",end="2026-12-16",
                   choices=[dict(template=s) for s in ["mixed","etf","global","stocks"]])
        minute=dict(period="1m",symbols=info["symbols"],start=info["start"],end=info["end"],
                    choices=[trial("mixed"),trial("global")])
        def simulate(spec):
            tape=data.Tape(dm,q,data.plan(dm,q,spec))
            value=engine.run(dm,tape)
            for z in value["results"]:
                m=z["metrics"]
                assert abs(math.prod(1+b["change"] for b in m["monthly"])-1-m["totalReturn"])<1e-9
                assert abs(m["fees"]-sum(t["fee"] for t in z["trades"]))<1e-6
                assert abs(m["turnover"]-m["gross"]/(sum(x["nav"] for x in z["curve"])/len(z["curve"])))<1e-9
                assert m["maxDrawdown"]>=max(x["drawdown"] for x in z["curve"])
                assert all(t["signalAt"]<=t["ts"]<t["knownAt"] for t in z["trades"])
                assert all(d["count"]==len(d["candidates"]) for d in z["decisions"])
                assert all(d["count"]==len(z["definition"]["pool"]["members"]) for d in z["decisions"] if d["kind"]=="rotation")
            return value
        def digest(x):
            return [r["fingerprint"] for r in x["results"]]
        def compact(x):
            return dict(count=x["count"],versions=x["versions"],sessions=len(x["days"]),limitations=x["limitations"],
                        results=[dict(name=z["name"],comparable=z["comparable"],metrics=z["metrics"],
                                  fingerprint=z["fingerprint"],orders=len(z["orders"]),
                                  rounds=len(z["decisions"]),curve=z["curve"],
                                  trades=[{k:t[k] for k in ("symbol","day","side","qty","time","ts","signalAt","knownAt","fee","delta","orderId")} for t in z["trades"]])
                                 for z in x["results"]])
        d=simulate(daily)
        assert len(d["results"])==4 and all(r["trades"] for r in d["results"])
        assert not next(z for z in d["results"] if z["strategyId"]=="global")["comparable"]
        assert any("历史成分" in item for item in d["limitations"])
        assert digest(d)==digest(simulate(daily))
        evidence["daily"]=compact(d)
        print("PASS daily",d["count"],"bars",len(d["symbols"]),"symbols, two identical runs",flush=True)
        original=simulate(dict(minute,sample=True,sampleId=info["sampleId"]))
        assert all(x["trades"] for x in original["results"])
        assert len(original["days"])>=2 and any(x["curve"][0]["positions"] for x in original["results"])
        evidence["minute"]=compact(original)
        evidence["manifest"]=original["manifest"]
        operator=SimpleNamespace(data_dir=data.PUBLIC)
        for m in info["records"]:
            s,f=m["symbol"],m["period"]
            if s not in info["symbols"]+["SPY","CNY=X","HKDCNY=X"]:
                continue
            frame=history.read_data(operator,m)
            if s=="AAPL" and f=="1m":
                which=frame.index[(frame.day==info["start"])&(frame.volume>0)&~frame.suspended][20]
                one=frame.loc[[which]]
                frame=frame.drop(index=which)
                missing=datetime.fromtimestamp(one.ts.iloc[0],ZoneInfo("America/New_York")).strftime("%Y-%m-%d %H:%M")
                revise_options=dict(source=m["source"],adjust=m["adjust"])
            history.publish(dm,s,f,m["source"],frame,adjust=m["adjust"])
        try:
            simulate(minute)
        except lab_store.LabError as exc:
            assert "AAPL" in str(exc) and missing in str(exc),str(exc)
            evidence["blocked"]=str(exc)
        else:
            raise AssertionError("one-minute gap not blocked")
        history.publish(dm,"AAPL","1m",data=one,**revise_options)
        restored=simulate(minute)
        assert digest(original)==digest(restored)
        evidence["restored"]=digest(restored)
        print("PASS",missing,"blocked and repaired",original["count"],"bars",flush=True)
        old=None
        def replay(speed):
            nonlocal old
            spec=dict(source="history",sample=True,sampleId=info["sampleId"],symbols=info["symbols"],
                      start=info["start"],end=info["end"],requestId="start"+str(speed))
            if old:
                spec.update(previousId=old["sessionId"],baseRev=old["revision"])
            x=api("replayStart",**spec)
            assert x["cursor"]==0 and all(len(v)<=1 for v in x["trails"].values())
            assert all(qt["quoteEpoch"]<=x["clock"] for qt in x["marks"])
            sid=x["sessionId"]
            p=api("orderPreview",sessionId=sid,symbol="510300.SH",type="market",qty="100",side="buy")
            api("orderSubmit",sessionId=sid,previewId=p["previewId"],accountRev=p["accountRev"],requestId="buy")
            time0=1_800_000_000.
            with patch("src.replay_lab.time.time",return_value=time0):
                api("replayControl",sessionId=sid,action="play",baseRev=x["revision"],speed=speed,requestId="play")
            with patch("src.replay_lab.time.time",return_value=time0+121/speed):
                middle=api("replayState")
                assert middle["cursor"]==2 and len(middle["fills"])==1
                assert max(t for trail in middle["trails"].values() for t,_ in trail)<=middle["clock"]
            with patch("src.replay_lab.time.time",return_value=time0+60*x["length"]/speed):
                old=api("replayState")
            assert old["status"]=="ended"
            assert old["positions"][0]["qty"]==100
            return dict(cash=old["cashUsdMicros"],available=old["availableUsdMicros"],nav=old["nav"],events=old["length"],
                        fills=[{k:f[k] for k in ("symbol","side","time","qty","delta","fee","price")} for f in old["fills"]])
        slow=replay(1)
        first=old["sessionId"]
        fast=replay(60)
        assert slow==fast
        assert api("replayState",sessionId=first)["readonly"]
        assert before==snapshot(dm)
        evidence.update(replay1=slow,replay60=fast,before=before,after=snapshot(dm),seconds=round(time.monotonic()-started,3))
        print("PASS 1x and 60x",slow["events"],"events, independent balances",flush=True)
    dest.parent.mkdir(exist_ok=True,parents=True)
    dest.write_text(json.dumps(evidence,allow_nan=False,ensure_ascii=False,indent=2),encoding="utf8")


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--out",type=Path,default=ROOT/"work"/"history-020.json")
    run(parser.parse_args().out)
