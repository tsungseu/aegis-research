"""Small local research queue. The worker never holds the portfolio lock while computing or downloading."""
from __future__ import annotations

import gzip
import json
import logging
import math
import sqlite3
import threading
import time
from uuid import uuid4

from . import practice_sync as sync, market_history as history, research_data as data, research_engine as engine
from . import lab_store as store
from .lab_store import LabError, private, dump, check_fields, identifier, integer

OPS={"researchStart","researchCheck","researchReport","marketSync","jobStatus","jobList","jobCancel","jobRetry",
     "sampleInfo","samplePrepare","researchRanges"}
START={"researchStart","researchCheck","marketSync","samplePrepare"}
SECTIONS=("curve","intraday","orders","trades","risks","decisions")
LOG=logging.getLogger(__name__)
_gate=threading.Semaphore(2)


class Cancelled(Exception):
    pass


def _directory(dm):
    root=dm.data_dir.resolve()/"research"
    root.mkdir(exist_ok=True)
    if root.resolve()!=root:
        raise LabError("研究结果目录不在当前账户。")
    return root


def _file(dm,key):
    root=_directory(dm)
    p=root/(identifier(key)+".sqlite3")
    if p.resolve().parent!=root:
        private()
    return p


def _result(dm,key,result,progress):
    """Publish a complete report in one rename. Candidate rows stay paginatable without expanding a whole run."""
    target=_file(dm,key)
    temp=target.with_suffix(".new")
    db=sqlite3.connect(temp)
    try:
        db.execute("CREATE TABLE results(idx INTEGER,section TEXT,n INTEGER,payload BLOB,PRIMARY KEY(idx,section,n))")
        def put(i,name,n,x):
            db.execute("INSERT INTO results VALUES(?,?,?,?)",(i,name,n,gzip.compress(dump(x).encode(),compresslevel=2)))
        for i,r in enumerate(result["results"]):
            r["lengths"]={}
            for section in SECTIONS:
                rows=r.pop(section)
                r["lengths"][section]=len(rows)
                for n,row in enumerate(rows):
                    if section=="decisions":
                        candidates=row.pop("candidates")
                        put(i,"candidates",row["id"],candidates)
                    if n%128==0:
                        progress(98,"归档 "+r["name"])
                    put(i,section,n,row)
            r["preview"]={}
        put(-1,"summary",0,result)
        db.commit()
    finally:
        db.close()
    temp.replace(target)


def _report(dm,args):
    check_fields(args,("jobId",),("index","section","limit","offset","decision"))
    key=identifier(args["jobId"])
    section=args.get("section","summary")
    if section not in ("summary","candidates",*SECTIONS):
        raise LabError("请选择可用的研究明细。")
    with sync.store(dm,writing=False) as db:
        row=_job(db,key)
        if row["status"]!="done" or row["type"]!="researchStart":
            raise LabError("研究尚未产出完整结果。")
    path=_file(dm,key)
    if not path.is_file():
        raise LabError("已完成的报告文件缺失，请从备份恢复。")
    index=integer(args.get("index",0),0,7)
    limit=integer(args.get("limit",50),1,200)
    offset=integer(args.get("offset",0),0,10000000)
    db=sqlite3.connect(path.as_uri()+"?mode=ro&immutable=1",uri=True)
    try:
        def fetch(i,name,n):
            res=db.execute("SELECT payload FROM results WHERE idx=? AND section=? AND n=?",(i,name,n)).fetchone()
            if not res:
                private()
            return json.loads(gzip.decompress(res[0]))
        if section=="summary":
            summary=fetch(-1,"summary",0)
            for i,r in enumerate(summary["results"]):
                for name in ("curve", "intraday"):
                    length=r["lengths"].get(name,0)
                    stride=max(1,math.ceil(length/500))
                    # Sample only for the overview plot. Keep exact endpoints
                    # and leave the source rows available in the detail pages.
                    r[name]=[json.loads(gzip.decompress(x[0])) for x in db.execute(
                        "SELECT payload FROM results WHERE idx=? AND section=? AND (n%?=0 OR n=?) ORDER BY n",
                        (i,name,stride,length-1))]
            return summary
        if section=="candidates":
            entries=fetch(index,section,integer(args.get("decision"),1))
            rows=entries[offset:offset+limit+1]
        else:
            rows=[json.loads(gzip.decompress(x[0])) for x in db.execute(
                "SELECT payload FROM results WHERE idx=? AND section=? AND n>=? ORDER BY n LIMIT ?",
                (index,section,offset,limit+1))]
        return dict(items=rows[:limit],offset=offset,next=offset+limit if len(rows)>limit else None)
    finally:
        db.close()


def _job(db,key):
    row=db.execute("SELECT record FROM research_job WHERE id=?",(identifier(key),)).fetchone()
    if not row:
        private()
    return json.loads(row[0])


def _put(db,job):
    job["updated"]=time.time()
    db.execute("UPDATE research_job SET status=?,updated=?,record=? WHERE id=?",
               (job["status"],job["updated"],dump(job),job["jobId"]))
    if job["status"] not in ("running","queued"):
        store.bump(db)


def _sync(dm,spec,progress):
    pairs=[]
    for s in spec["symbols"]:
        for period in spec["periods"]:
            if period=="1m" and s in history.FX:
                continue
            pairs.append((s,period))
    finished=[]
    issues=[]
    for i,(s,f) in enumerate(pairs):
        progress(1+int(95*i/max(1,len(pairs))),f"下载 {s} · {f} ({i+1}/{len(pairs)})",True)
        try:
            m=history.sync_one(dm,s,f,spec["start"],spec["end"],spec.get("source","free"),spec.get("replace") is True)
            finished.append(dict(symbol=s,period=f,rows=m["rows"],gaps=m["gaps"],id=m["id"]))
        except LabError as exc:
            issues.append(dict(symbol=s,period=f,message=str(exc),code=exc.code))
    return dict(imported=finished,errors=issues)


def _run(dm,quotes,key):
    tick=0
    def progress(n,message,force=False):
        nonlocal tick
        now=time.monotonic()
        if not force and now-tick<.12:
            return
        tick=now
        with sync.store(dm) as db:
            state=_job(db,key)
            if state["status"] not in ("queued","running"):
                raise Cancelled()
            state.update(progress=max(state["progress"],n),message=message,status="running")
            _put(db,state)
    sealed={}
    try:
        with sync.store(dm,writing=False) as db:
            spec=json.loads(db.execute("SELECT request FROM research_job WHERE id=?",(key,)).fetchone()[0])
            kind=_job(db,key)["type"]
        progress(1,"准备数据与交易日历",True)
        with _gate:
            progress(2,"核对数据版本",True)
            if kind=="marketSync":
                sealed=_sync(dm,spec,progress)
            elif kind=="samplePrepare":
                from tools.prepare_history import run
                progress(10,"下载并验证公共历史样本，完成前可离开本页",True)
                run(root=data.PUBLIC,progress=progress)
                sealed=dict(sample=data.sample())
            else:
                tape=data.Tape(dm,quotes,spec,progress)
                if kind=="researchCheck":
                    sealed=dict(coverage=tape.details())
                else:
                    result=engine.run(dm,tape,progress)
                    progress(97,"写入完整回测报告",True)
                    _result(dm,key,result,progress)
                    sealed=dict(count=tape.size,versions=tape.versions)
        status="done"
        message="任务已完成"
        if sealed.get("errors"):
            status="failed"
            message=f"成功 {len(sealed['imported'])} 项，{len(sealed['errors'])} 项未完成 · "+sealed["errors"][0]["message"]
    except Cancelled:
        status,message="cancelled","已取消，未发布不完整报告"
    except (ValueError,SystemExit) as exc:
        status,message="failed",str(exc)[:400]
        sealed["code"]=getattr(exc,"code","INVALID")
    except Exception:
        LOG.exception("历史研究未完成")
        status,message="failed","研究失败，已保留原始数据。请重新检查归档和磁盘空间。"
    with sync.store(dm) as db:
        job=_job(db,key)
        if job["status"]=="cancelling":
            status,message="cancelled","已取消，未发布不完整报告"
        if job["status"] not in ("running","queued","cancelling"):
            return
        job.update(status=status,progress=100 if status=="done" else job["progress"],message=message,
                   finished=time.time(),**sealed)
        _put(db,job)
    _file(dm,key).with_suffix(".new").unlink(missing_ok=True)
    if status=="cancelled":
        _file(dm,key).unlink(missing_ok=True)

def _ranges(dm,quotes,args):
    check_fields(args,(),("symbols",))
    marks,frame,rates=quotes.book(dm)
    symbols=data.catalog.symbols(args.get("symbols",[]))
    target=symbols or data.catalog.members(dm,"mixed")
    frame=frame[frame.symbol.isin(target)]
    if frame.empty:
        return dict(start=None,end=None,count=0)
    with sync.store(dm,writing=False) as db:
        archives={s:json.loads(record) for s,record in db.execute(
            "SELECT symbol,record FROM data_manifest WHERE period='1d' AND active=1")}
    assets=set(data.catalog.members(dm,"global"))
    missing=sorted(s for s in assets if s not in marks and s not in archives)
    for key,ccy in zip(history.FX,("USD","HKD")):
        if key not in archives and (ccy not in rates or not len(rates[ccy])):
            missing.append(key)
    groups=frame.sort_values("date").groupby("symbol")
    day=groups.nth(61)
    # A newly refreshed US feed can be ahead of CN, HK or FX archives.
    # Suggest the common closing date. The run still checks every individual session.
    ends=[groups.date.max().min().date().isoformat()]
    required=set(target)
    if not symbols and not missing:
        required.update(assets)
        required.update(history.FX)
    for s in required:
        if s in archives:
            ends.append(archives[s]["end"])
        elif s in history.FX:
            series=rates.get("USD" if s==history.FX[0] else "HKD")
            if series is not None and len(series):
                ends.append(series.index.max().date().isoformat())
        elif s in marks:
            ends.append(marks[s]["day"])
    start=day.date.max().date().isoformat() if len(day) else None
    end=min(ends)
    if start and end<start:
        return dict(start=start,end=None,count=len(groups),missingDaily=missing,warmup=61,symbols=sorted(groups.groups.keys()),
                    scope="日线或汇率无共同可用区间，请先检查覆盖并补齐历史。")
    return dict(start=start,end=end,count=len(groups),symbols=sorted(groups.groups.keys()),
                missingDaily=missing,warmup=61,scope="美股内置历史，跨市场与自定义名单请另检查覆盖")


def request(dm,quotes,op,args):
    if op=="sampleInfo":
        check_fields(args)
        return data.sample()
    if op=="researchRanges":
        return _ranges(dm,quotes,args)
    if op=="researchReport":
        return _report(dm,args)
    if op in ("jobList","jobStatus"):
        check_fields(args,("jobId",) if op=="jobStatus" else ())
        with sync.store(dm) as db:
            now=time.time()
            stalled=db.execute("SELECT record FROM research_job WHERE status IN ('queued','running','cancelling') AND updated<?",
                               (now-300,)).fetchall()
            for r, in stalled:
                state=json.loads(r)
                state.update(status="failed",message="任务中断，可按原始输入重试。",code="INTERRUPTED")
                _put(db,state)
            if op=="jobStatus":
                return _job(db,args["jobId"])
            return dict(items=[json.loads(r[0]) for r in db.execute(
                "SELECT record FROM research_job ORDER BY updated DESC LIMIT 40")])
    rid=identifier(args.pop("requestId",None))
    if op=="jobCancel":
        check_fields(args,("jobId",))
        with sync.store(dm) as db:
            def cancel():
                job=_job(db,args["jobId"])
                if job["status"] in ("queued","running"):
                    job.update(status="cancelling",message="正在取消")
                    _put(db,job)
                return job
            return store.receipt(db,"account",rid,op,args,cancel)
    kind=op
    raw=args.copy()
    if op=="jobRetry":
        check_fields(args,("jobId",))
        with sync.store(dm,writing=False) as db:
            previous=_job(db,args["jobId"])
            kind=previous["type"]
            raw=json.loads(db.execute("SELECT request FROM research_job WHERE id=?",(args["jobId"],)).fetchone()[0])["_input"]
    if kind in ("researchStart","researchCheck"):
        spec=data.plan(dm,quotes,raw)
    elif kind=="marketSync":
        check_fields(raw,("symbols","periods","start","end"),("source","replace"))
        history.date_range(raw["start"],raw["end"])
        if not isinstance(raw["symbols"],list) or not 1<=len(raw["symbols"])<=550:
            raise LabError("请指定 1 至 550 个有效标的。")
        if not isinstance(raw["periods"],list) or not 1<=len(raw["periods"])<=2:
            raise LabError("请选择同步周期。")
        spec=dict(raw,symbols=list(dict.fromkeys(history.code(s) for s in raw["symbols"])),
                  periods=list(dict.fromkeys(history.period(v) for v in raw["periods"])))
    else:
        check_fields(raw)
        spec={}
    key=uuid4().hex
    with sync.store(dm) as db:
        def submit():
            now=time.time()
            if db.execute("SELECT COUNT(*) FROM research_job WHERE status IN ('running','queued') AND updated>?",
                          (now-300,)).fetchone()[0]>=4:
                raise LabError("已有四个任务，请稍候或先取消任务。","TEMPORARY")
            state=dict(jobId=key,created=now,updated=now,status="queued",message="已排队",progress=0,type=kind,
                       period=spec.get("period"),start=spec.get("start"),end=spec.get("end"),
                       symbols=spec.get("symbols",[]),retryOf=args.get("jobId"))
            db.execute("INSERT INTO research_job VALUES(?,?,?,?,?)",(key,"queued",now,dump(dict(spec,_input=raw)),dump(state)))
            return state
        result=store.receipt(db,"account",rid,op,args,submit)
    if not result.get("replayed"):
        threading.Thread(target=_run,args=(dm,quotes,key),daemon=True,name="aegis-research").start()
    return result
