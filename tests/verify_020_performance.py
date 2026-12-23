"""V17. Non-network timings with a private, hot quote cache and actual SQLite commits."""
import argparse
import json
import math
import os
from pathlib import Path
import platform
import sys
import tempfile
import time

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from src import decision_log, practice, practice_sync as sync
from src.data_manager import DataManager
from tests.history_fixture import prices, trial


def peak_mib():
    if os.name=="nt":
        import ctypes
        from ctypes import wintypes as w
        class Counters(ctypes.Structure):
            _fields_=[("cb",w.DWORD),("faults",w.DWORD),("peak",ctypes.c_size_t),
                      ("rest",ctypes.c_size_t*7)]
        c=Counters()
        c.cb=ctypes.sizeof(c)
        proc=ctypes.windll.kernel32.GetCurrentProcess
        proc.restype=w.HANDLE
        f=ctypes.windll.psapi.GetProcessMemoryInfo
        f.argtypes=[w.HANDLE,ctypes.POINTER(Counters),w.DWORD]
        if not f(proc(),ctypes.byref(c),c.cb):
            raise ctypes.WinError()
        return round(c.peak/1024**2,2)
    import resource
    return round(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss/(1024**2 if sys.platform=="darwin" else 1024),2)


def measure(times,fn,*args,**kwargs):
    start=time.perf_counter()
    data=fn(*args,**kwargs)
    json.dumps(data,allow_nan=False)
    times.append(round((time.perf_counter()-start)*1000,3))
    return data


def summary(values,budget):
    assert values
    ix=math.ceil(.95*len(values))-1
    return dict(count=len(values),p95=sorted(values)[ix],limit=budget,max=max(values),ms=values)


def timings(dm):
    service=practice.PracticeService()
    def req(op,**args):
        return service.request(dm,op,args,origin="V17")
    req("paperClaim")
    spec=dict(type="limit",side="buy",qty="4",limit="50.00",symbol="QQQ")
    req("orderPreview",**spec)
    preview,cancel,submit,queries=[],[],[],[]
    for i in range(100):
        p=measure(preview,req,"orderPreview",**spec)
        o=measure(submit,req,"orderSubmit",requestId=f"submit-{i}",previewId=p["previewId"],accountRev=p["accountRev"])
        result=measure(cancel,req,"orderCancel",requestId=f"cancel-{i}",orderId=o["orderId"],orderRev=o["orderRev"])
        assert result["availableUsdMicros"]==practice.GIFT
    with sync.store(dm) as db:
        assert db.execute("SELECT count(*) FROM holds").fetchone()[0]==0
        for batch in range(500):
            day=f"2026-03-{batch%5+2:02d}"
            rows=[dict(symbol=f"T{i:03d}",result="入选" if i<2 else "落选",rank=i+1,rawRank=i+1,day=day,
                price=100+i,source="synthetic",weight=.45 if i<2 else 0,reason="按得分排序",
                facts=[dict(label="收盘价",observed=100+i,op="gt",threshold=99,status="通过")]) for i in range(200)]
            decision_log.record(db,"account",f"case-{batch}",day,"rotation","etf",1,rows)
        assert db.execute("SELECT COUNT(*) FROM candidate_result").fetchone()[0]==100000
    for i in range(50):
        q=dict(symbol=f"T{i*3:03d}",day=f"2026-03-{i%5+2:02d}",limit=40)
        page=measure(queries,req,"candidateList",**q)
        assert len(page["items"])==40 and page["cursor"]
        assert all(x["symbol"]==q["symbol"] and x["day"]==q["day"] for x in page["items"])
    other=practice.PracticeService().request(dm,"candidateList",q)
    assert other["items"]==page["items"]
    return dict(preview=summary(preview,500),submit=summary(submit,500),cancel=summary(cancel,500),
                query=summary(queries,1000),candidateRows=100000)


def research(dm):
    service=practice.PracticeService()
    def req(op,**args):
        return service.request(dm,op,args,origin="V17 job")
    symbols=["QQQ","AAPL","MSFT","SPY","NVDA"]
    start,end="2026-03-02","2026-03-27"
    for s in symbols:
        bars=prices(dm,s,start,end)
        assert len(bars)==7800 and bars.day.nunique()==20
    args=dict(symbols=symbols,start=start,end=end,period="1m",choices=[trial("mixed")],minutes=15)
    grant=req("autoPreview",choice=dict(template="mixed"),policy="risk_first")
    assert req("autoApply",previewId=grant["previewId"],requestId="on")["auto"]["enabled"]
    now=time.perf_counter
    def changed(idle,key):
        until=now()+240
        while now()<until:
            j=req("jobStatus",jobId=key)
            if j["status"] not in idle:
                return j
            time.sleep(.015)
        raise AssertionError("research job timeout")
    then=now()
    one=req("researchStart",requestId="cancel-test",**args)
    j=changed(("queued",),one["jobId"])
    first_ms=round(1000*(now()-then),3)
    assert j["status"]=="running" and j["progress"]>0,j
    stop=[]
    status=measure(stop,req,"autoStop",requestId="stop")
    assert status["acknowledged"] and not status["auto"]["enabled"]
    cancel=now()
    req("jobCancel",jobId=one["jobId"],requestId="cancel-run")
    job=changed(("queued","running","cancelling"),one["jobId"])
    assert job["status"]=="cancelled",job
    cancel_ms=round(1000*(now()-cancel),3)
    init=now()
    resumed=req("jobRetry",jobId=one["jobId"],requestId="restart")
    assert resumed["jobId"]!=one["jobId"] and resumed["retryOf"]==one["jobId"]
    key=resumed["jobId"]
    running=changed(("queued",),key)
    progress_ms=round(1000*(now()-init),3)
    assert running["progress"]>0,running
    job=changed(("queued","running","cancelling"),key)
    assert job["status"]=="done" and job["count"]==39000,job
    duration=round(now()-init,3)
    report=req("researchReport",jobId=key)
    z=report["results"][0]
    assert len(z["curve"])==20 and len(z["intraday"])>20 and z["metrics"]["trades"]>0
    assert not req("autoStatus")["auto"]["enabled"]
    assert req("pnlBreakdown")["cashUsdMicros"]==practice.GIFT
    return dict(symbols=symbols,start=start,end=end,count=job["count"],sessions=20,firstMs=first_ms,
                stopMs=stop[0],cancelMs=cancel_ms,afterCancel=job["retryOf"]==one["jobId"],
                resumeProgressMs=progress_ms,runSeconds=duration,lengths=z["lengths"],fingerprint=z["fingerprint"])


def run(dest):
    t=time.perf_counter()
    result=dict(system=platform.platform(),cpu=platform.processor(),processors=os.cpu_count(),
                python=platform.python_version(),cache="local SQLite FULL, hot quote cache, no network, JSON encoding included")
    with tempfile.TemporaryDirectory(prefix="aegis-perf-") as directory:
        dm=DataManager(ROOT/"tests/fixtures/universe.yaml",data_dir=directory)
        result.update(timings(dm))
        result["research"]=research(dm)
        result.update(peakWorkingSetMiB=peak_mib(),elapsedSeconds=round(time.perf_counter()-t,3))
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text(json.dumps(result,indent=2,ensure_ascii=False,allow_nan=False),encoding="utf-8")
    for k in ("preview","submit","cancel","query"):
        stats=result[k]
        print(k,stats["count"],"P95",stats["p95"],"ms")
        if k!="submit":
            assert stats["p95"]<=stats["limit"],stats
    print(result["research"],"Peak MiB",result["peakWorkingSetMiB"])
    assert max(result["research"][k] for k in ("firstMs","resumeProgressMs"))<=3000


if __name__=="__main__":
    ap=argparse.ArgumentParser()
    ap.add_argument("--out",type=Path,default=ROOT/"work"/"performance-020.json")
    run(ap.parse_args().out)
