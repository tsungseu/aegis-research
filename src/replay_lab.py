"""Two authenticated clients share a server-side event clock, never the ordinary practice wallet."""
from __future__ import annotations

from collections import OrderedDict
from datetime import datetime
import json
import threading
import time
from uuid import uuid4
from zoneinfo import ZoneInfo

from . import lab_store as store, practice_sync as sync, practice as desk
from . import strategy_catalog as catalog, strategy_model as strategy
from . import order_bookkeeping as orders, market_clock as clock, research_data as data
from . import decision_log
from .lab_store import LabError,check_fields,dump,identifier,private,expect,integer
from .practice_live_orders import levels
from .practice_quotes import item

OPS={"replayStart","replayList","replayState","replayControl"}
CACHE=OrderedDict()
LOCK=threading.RLock()
SPEEDS=(1,5,20,60)
US=ZoneInfo("America/New_York")
START=datetime(2026,1,14,9,30,tzinfo=US).timestamp()
# elapsed time, QQQ, executable shares, headline, connectivity
SCENES=[
    (0,50.10,0,"开盘 · 可试挂 50 美元买入 4 股 QQQ",True),
    (6,49.825262,2,"触价 · 本次可成交 2 股",True),
    (12,50.30,10,"报价回升 · 可撤销剩余数量",True),
    (18,50.30,0,"模拟断线 · 暂停撮合",False),
    (24,50.40,10,"恢复连接 · 只使用新报价",True),
    (30,47.80,100,"跌破止损线",True),
    (30.5,51.50,100,"同秒反弹 · 保护已锁定",True),
    (36,39.50,100,"组合急跌 · 检查回撤",True),
    (42,41.20,100,"恢复交易 · 同日禁止自动买回",True),
    (48,42.50,100,"收盘演练结束",True),
]


def _load(db,sid=None):
    if sid:
        row=db.execute("SELECT record FROM replay_session WHERE id=?",(identifier(sid),)).fetchone()
        if not row:
            private()
    else:
        row=db.execute("SELECT record FROM replay_session ORDER BY rowid DESC LIMIT 1").fetchone()
    return json.loads(row[0]) if row else None


def _save(db,x):
    a=x["account"]
    store.reconcile(a)
    store.check_holds(db,a,x["sessionId"])
    db.execute("INSERT INTO replay_session VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET revision=excluded.revision,"
               "status=excluded.status,record=excluded.record",(x["sessionId"],x["revision"],x["status"],dump(x)))
    store.bump(db)


def _timeline(dm,quotes,x):
    if x["source"]=="builtin":
        return None
    key=(str(dm.data_dir.resolve()),x["sessionId"])
    with LOCK:
        if key in CACHE:
            CACHE.move_to_end(key)
            return CACHE[key]
    tape=data.Tape(dm,quotes,x["plan"])
    if x.get("versions") and x["versions"]!=tape.versions:
        raise LabError("行情版本与演练开始时不同，旧场景已暂停，请恢复归档。","STALE_REV")
    tape.compile(x["doc"])
    with LOCK:
        CACHE[key]=tape
        while len(CACHE)>5:
            CACHE.popitem(last=False)
    return tape


def _script(index,scenario):
    elapsed,px,qty,message,connected=SCENES[index]
    if scenario=="drawdown" and index==2:
        qty=30
    if scenario=="drawdown" and index in (5,6):
        px=50.20
        message="盘中横盘 · 等待组合检查"
    ts=START+elapsed
    group={}
    for s,k,v,group_name in (("QQQ","etf",px,"US_TECH"),("SPY","etf",px*.8,"US_BROAD"),("AAPL","stock",px*1.1,"TECH")):
        q=item(s,s+" · 演练",k,"US","USD",v,"2026-01-14",source="内置演练 · 模拟报价",group=group_name)
        q.update(local=round(v,6),price=round(v,6),quoteAt=datetime.fromtimestamp(ts,US).isoformat(),
                 quoteEpoch=ts,prev=50.,simulated=True)
        group[s]=(q,qty*1000 if s=="QQQ" else 30000,q)
    return ts,group,message,connected


def _event(x,tape,index):
    if tape is None:
        return _script(index,x["scenario"])
    ts,rows=tape.events[index]
    result={}
    for s,b in rows.items():
        q=tape.quote(s,b.day,ts,b.close)
        q["historical"]=True
        op=tape.quote(s,b.day,b.ts,b.open)
        qty=0 if b.suspended or b.auction else int(b.volume*1000*tape.plan["participationBp"]/10000)
        result[s]=(q,qty,op)
    return ts,result,"真实历史 · 已完成分钟",True


def _readout(db,x):
    if not x:
        return dict(active=False)
    a=x["account"]
    nav,positions=desk.valuation(a,x["marks"])
    v={k:x.get(k) for k in ("sessionId","source","scenario","status","revision","speed","cursor","length","clock",
        "message","connected","trails","versions","created","auto","policy","name","logs","start","end","symbols")}
    v.update(active=True,readonly=x["status"] in ("archived","ended"),marks=list(x["marks"].values()),
             positions=positions,nav=desk.usd(nav),fees=desk.usd(a["fees"]),realized=desk.usd(a["realized"]),
             guard=a["risk"],orders=orders.history(db,x["sessionId"],{"limit":30})["items"],
             fills=orders.history(db,x["sessionId"],{"limit":30},fills=True)["items"],**orders.money(a))
    return v


def _delta(x,tape):
    i=x["cursor"]
    if i+1>=x["length"]:
        return 0
    if not tape:
        return SCENES[i+1][0]-SCENES[i][0]
    return min(60,tape.events[i+1][0]-tape.events[i][0])


def _notice(x,symbol,reason):
    x["logs"]=[dict(symbol=symbol,reason=reason,ts=x["clock"],index=x["cursor"]),*x["logs"][:19]]


def _auto_fill(db,x,s,q,n,side,why,did):
    a=x["account"]
    if x["source"]=="history":
        if orders.queue_replay(db,a,x["sessionId"],q,n,side,did,x["doc"],x["clock"],why):
            _notice(x,s,"已委托 · 等待下一分钟")
        return
    order=desk.trade(a,q,n,side,why)
    doc=x["doc"]
    order.update(time=q["quoteAt"],source=doc["name"],quoteSource=q["source"],origin="演练策略",
                 strategyVersion=doc["version"],strategyId=doc["strategyId"],decisionId=did,
                 automatic=True,execution="replay",quoteAt=q["quoteAt"])
    orders.book_legacy(db,order,x["sessionId"])
    a["revision"]+=1
    _notice(x,s,order["label"]+f' {n/1000:g} · '+why)


def _protect(db,dm,x,tape,group,cap,day):
    """Independent per-event stops. Preserve the first valid trigger if the account cannot exit yet."""
    a=x["account"]
    nav=desk.valuation(a,x["marks"])[0]
    a["peak"]=max(a["peak"],nav)
    doc=x["doc"]
    r=doc["rules"]
    opt=dm.cfg["strategy"]
    for s,h in list(a["holdings"].items()):
        if s not in group or cap[s]<=0:
            continue
        q=group[s][0]
        t=strategy.sleeve(r["template"],q)
        tier,msg,changed,_=strategy.legacy.guard(a,x["days"],nav,t,opt)
        take,stop,line=levels(h,r["exit"],dict(lines={}))
        px=desk.price(q)
        low=high=px
        if tape:
            bar=tape.events[x["cursor"]][1][s]
            low,high=(desk.convert(v*q["rate"]) for v in (bar.low,bar.high))
        h["liveHigh"]=max(high,h.get("liveHigh",0))
        why=x["pending"].get(s) or ("组合清仓 · "+msg if tier==2 else line if low<=stop else "固定止盈" if high>=take else "")
        if not why:
            continue
        x["pending"][s]=why
        x["locks"][s]=day
        if tier==2:
            a["risk"][t]={"pending":True}
        desired=orders.authorized_quantity(db,a,x["sessionId"],s,h["units"],x["policy"],risk=True)
        n=min(desired,cap[s])//q["step"]*q["step"]
        detail=dict(symbol=s,result="保护退出" if n else "退出待处理",reason=why,day=day,price=q["local"],weight=0,
                    currency=q["currency"],rate=q["rate"],quoteAt=q["quoteAt"],source=q["source"],
                    heldQty=h["units"]/1000,available=desk.usd(store.available(a)),
                    facts=[dict(ruleId=line,observed=desk.usd(low),threshold=desk.usd(stop),op="lte",
                                status="触发" if low<=stop else "未触发"),
                           dict(ruleId="止盈",observed=desk.usd(high),threshold=desk.usd(take),op="gte",
                                status="触发" if high>=take else "未触发")])
        did=decision_log.record(db,x["sessionId"],f"risk:{x['cursor']}:{s}",day,"risk",doc["strategyId"],
                 doc["version"],[detail],source=x["name"],settings=r,trigger=why,cashBefore=desk.usd(a["cash"]))
        if n:
            _auto_fill(db,x,s,q,n,"sell",why,did)
            cap[s]-=n
        if s in a["holdings"]:
            _notice(x,s,"仍有风险持仓等待退出")
        else:
            x["pending"].pop(s,None)
            if tier==2 and not any(strategy.sleeve(r["template"],h["quote"])==t for h in a["holdings"].values()):
                a["risk"][t]={"date":day}


def _rotate(db,dm,x,tape,group,cap,day):
    a=x["account"]
    doc=x["doc"]
    r=doc["rules"]
    slot=str(int(x["clock"]//(r["schedule"]["minutes"]*60)))
    if x.get("lastSlot")==slot or x["pending"]:
        return
    x["lastSlot"]=slot
    if tape:
        facts=tape.facts(x["clock"])
    else:
        facts={s:dict(day=day,close=q["price"],raw=q["local"],ma20=q["price"]*.96,ma50=q["price"]*.9,
              high20=q["price"],vol20=.42 if q["kind"]=="stock" else .22,volume=1000000,turnover=50000000,
              volume_ratio=1.1,return_5d=.05,return_20d=.1,return_60d=.22,return_1d=.01,atr=1,below=0,
              log_momentum_r2=.42 if s=="QQQ" else .32,stock_score=.34,stop=q["price"]*.94) for s,q in x["marks"].items()}
    nav=desk.valuation(a,x["marks"])[0]
    blocked={s for s,d in x["locks"].items() if d==day}
    report=strategy.screen(dm,r,doc["pool"],x["marks"],facts,a,x["days"],nav,x["premiums"],blocked=blocked)
    goal=strategy.goals(r,report,a,x["marks"],nav)
    did=decision_log.record(db,x["sessionId"],"rotate:"+slot,day,"rotation",doc["strategyId"],doc["version"],
            report["candidates"],pool=doc["pool"],source=x["name"],settings=r,trigger="演练调仓",cashBefore=desk.usd(a["cash"]))
    for s in sorted(goal,key=lambda s:goal[s]>a["holdings"].get(s,{}).get("units",0)):
        if s not in group or cap[s]<=0 or s in blocked:
            continue
        q=group[s][0]
        delta=goal[s]-a["holdings"].get(s,{}).get("units",0)
        if not delta:
            continue
        forced=s in report["exits"]
        allowed=orders.authorized_quantity(db,a,x["sessionId"],s,abs(delta),x["policy"],risk=forced)
        n=min(allowed,cap[s])//q["step"]*q["step"]
        if delta>0:
            if strategy.group_held(a,q):
                _notice(x,s,"同源持仓尚未退出，暂缓买入")
                continue
            n=min(n,desk.affordable(q,store.available(a)))
        if n:
            _auto_fill(db,x,s,q,n,"buy" if delta>0 else "sell",report["exits"].get(s,"演练目标调仓"),did)
            cap[s]-=n
    strategy.settle_guards(r,report,a,nav,report["messages"])

def _tick(db,dm,x,tape):
    i=x["cursor"]+1
    ts,group,message,connected=_event(x,tape,i)
    x.update(cursor=i,clock=ts,message=message,connected=connected)
    a=x["account"]
    scope=x["sessionId"]
    day=next(iter(group.values()))[0]["day"]
    if not x["days"] or x["days"][-1]!=day:
        x["days"].append(day)
    orders.release(db,a,scope,"已过期",expiry=ts-.01)
    if connected:
        cap={}
        for s,(q,n,op) in group.items():
            if tape and q.get("premium"):
                x["premiums"][s]=tape.premium(s,ts-1)
            cap[s]=n
            if n>=q["step"]:
                hits=orders.match(db,dm,a,scope,op,n,str(i),ts,x["premiums"])
                cap[s]-=sum(round(f["qty"]*1000) for f in hits)
                for hit in hits:
                    _notice(x,s,f"{hit['label']} {hit['qty']:g} 股 · "+hit["why"])
                    if s in x["pending"] and s not in a["holdings"]:
                        x["pending"].pop(s,None)
                        t=strategy.sleeve(x["doc"]["rules"]["template"],q)
                        if a["risk"].get(t,{}).get("pending") and not any(
                           strategy.sleeve(x["doc"]["rules"]["template"],h["quote"])==t for h in a["holdings"].values()):
                            a["risk"][t]={"date":day}
            x["marks"][s]=q
            if s in a["holdings"]:
                a["holdings"][s]["quote"]=q
            trail=x["trails"].setdefault(s,[])
            trail.append([ts,q["local"]])
            del trail[:-390]
        if x["auto"]!="off" and i:
            _protect(db,dm,x,tape,group,cap,day)
            if x["auto"]=="strategy":
                _rotate(db,dm,x,tape,group,cap,day)
        a["peak"]=max(a["peak"],desk.valuation(a,x["marks"])[0])
    else:
        _notice(x,"系统",message)
    orders.release(db,a,scope,"当地收盘",expiry=ts)
    if i==x["length"]-1:
        orders.release(db,a,scope,"演练结束")
        x.update(status="ended",auto="off")
        x["revision"]+=1


def _advance(db,dm,x,tape,wall):
    if x["status"]!="playing":
        return
    elapsed=max(0,wall-x["wall"])*x["speed"]+x.get("offset",0)
    while x["status"]=="playing" and elapsed>=_delta(x,tape):
        elapsed-=_delta(x,tape)
        _tick(db,dm,x,tape)
    x.update(wall=wall,offset=elapsed)


def _prepare(dm,quotes,args):
    check_fields(args,("source",),("scenario","choice","sample","symbols","start","end","sampleId","previousId","baseRev","report"))
    kind=args["source"]
    scenario=args.get("scenario","touch")
    if kind not in ("history","builtin") or scenario not in ("touch","drawdown"):
        raise LabError("请选择有效的演练场景。")
    choice=args.get("choice",{"template":"etf"})
    now=time.time()
    if "report" in args:
        # Do not silently re-resolve a followed list, changed draft or refreshed
        # market archive when following a link from a historical result.
        from . import research_jobs
        anchor=args["report"]
        check_fields(anchor,("jobId","index"),("day",))
        if kind!="history" or any(k in args for k in ("choice","sample","symbols","start","end","sampleId")):
            raise LabError("报告回放必须使用原报告的策略与数据。")
        key=identifier(anchor["jobId"])
        summary=research_jobs.request(dm,quotes,"researchReport",{"jobId":key})
        if summary["period"]!="1m":
            raise LabError("只有分钟报告可逐事件回放。")
        idx=integer(anchor["index"],0,len(summary["results"])-1)
        with sync.store(dm,writing=False) as db:
            plan=json.loads(db.execute("SELECT request FROM research_job WHERE id=?",(key,)).fetchone()[0])
        doc=plan["docs"][idx]
        if anchor.get("day"):
            if anchor["day"] not in summary["days"]:
                raise LabError("该日期不在报告的有效交易日内。")
            plan["start"]=plan["end"]=anchor["day"]
        symbols=plan["symbols"]
        plan["docs"]=[doc]
        if plan.get("minutes"):
            doc["rules"]["schedule"]["minutes"]=plan["minutes"]
    elif kind=="history":
        spec={k:v for k,v in args.items() if k in ("start","end","symbols","sample","sampleId")}
        if "start" not in spec or "end" not in spec or not spec.get("symbols"):
            raise LabError("请先选择真实分钟档案、标的与区间。")
        plan=data.plan(dm,quotes,dict(spec,period="1m",choices=[choice]))
        doc=plan["docs"][0]
        symbols=plan["symbols"]
    else:
        with sync.store(dm,writing=False) as db:
            doc=catalog.resolve(db,dm,choice)
        symbols=["QQQ","SPY","AAPL"]
        doc["pool"]=dict(type="fixed",poolId=store.digest(symbols)[:20],members=symbols)
        plan={}
    x=dict(sessionId=uuid4().hex,source=kind,scenario=scenario,status="paused",revision=1,speed=1,wall=now,
           auto="off",policy="risk_first",symbols=symbols,created=desk.stamp(),cursor=-1,offset=0,days=[],logs=[],
           locks={},pending={},doc=doc,plan=plan,name=doc["name"],marks={},premiums={},trails={},account=desk.fresh_account())
    tape=_timeline(dm,quotes,x)
    if tape:
        if "report" in args and tape.versions!=summary["versions"]:
            raise LabError("报告所用归档已更改，请恢复对应版本再回放。","STALE_REV")
        x.update(length=len(tape.events),versions=tape.versions,marks=tape.initial(),start=tape.days[0],end=tape.days[-1])
    else:
        x.update(length=len(SCENES),start="2026-01-14",end="2026-01-14")
    return x,tape


def _control(db,dm,x,tape,args):
    check_fields(args,("action","baseRev"),("speed","count","mode","policy"))
    expect(args["baseRev"],x["revision"],"演练控制")
    if x["status"] in ("archived","ended"):
        raise LabError("历史场景只读，请重新开始。","READ_ONLY")
    action=args["action"]
    if action=="step":
        x["status"]="paused"
        x["offset"]=0
        for _ in range(integer(args.get("count",1),1,500)):
            _tick(db,dm,x,tape)
            if x["status"]=="ended":
                break
    elif action in ("play","pause","speed"):
        speed=args.get("speed",x["speed"])
        if type(speed) is not int or speed not in SPEEDS:
            raise LabError("演练支持 1、5、20、60 倍速。")
        x.update(wall=time.time(),speed=speed)
        if action!="speed":
            x["status"]="playing" if action=="play" else "paused"
    elif action=="auto":
        if args.get("mode") not in ("off","protect","strategy") or args.get("policy") not in orders.POLICIES:
            raise LabError("请选择演练保护方式和委托冲突策略。")
        x.update(auto=args["mode"],policy=args["policy"])
        if x["auto"]=="off":
            orders.release(db,x["account"],x["sessionId"],"关闭演练自动授权",automatic=True)
        _notice(x,"演练","已关闭自动交易" if x["auto"]=="off" else orders.POLICIES[x["policy"]]+" · "+x["name"])
    else:
        raise LabError("不支持此演练操作。")
    x["revision"]+=1
    return dict(sessionId=x["sessionId"],revision=x["revision"])


def request(dm,quotes,op,args,origin):
    from .lab_api import order_op
    if op=="replayList":
        check_fields(args)
        with sync.store(dm,writing=False) as db:
            return dict(items=[{k:x[k] for k in ("sessionId","source","status","created","cursor","length","revision","name")}
                for x in (json.loads(r[0]) for r in db.execute("SELECT record FROM replay_session ORDER BY rowid DESC LIMIT 30"))])
    if op=="replayStart":
        rid=identifier(args.pop("requestId",None))
        x,tape=_prepare(dm,quotes,args)
        with sync.store(dm) as db:
            def create():
                old=_load(db)
                if old:
                    if args.get("previousId")!=old["sessionId"]:
                        raise LabError("另一端已有新演练，请先刷新。","STALE_REV")
                    expect(args.get("baseRev"),old["revision"],"演练控制")
                    orders.release(db,old["account"],old["sessionId"],"场景归档")
                    old.update(status="archived",revision=old["revision"]+1,auto="off")
                    _save(db,old)
                _tick(db,dm,x,tape)
                _save(db,x)
                return dict(sessionId=x["sessionId"])
            receipt=store.receipt(db,"scenarios",rid,op,args,create)
            return _readout(db,_load(db,receipt["sessionId"]))
    sid=args.pop("sessionId",None)
    with sync.store(dm,writing=False) as db:
        x=_load(db,sid)
    if not x:
        if op=="replayState":
            return dict(active=False)
        private()
    sid=x["sessionId"]
    moving=x["status"]=="playing"
    tape=_timeline(dm,quotes,x) if moving or (op=="replayControl" and args.get("action")=="step") else None
    with sync.store(dm) as db:
        x=_load(db,sid)
        if x["status"]=="playing" and x["source"]=="history" and tape is None:
            raise LabError("演练已在另一端继续，请刷新。","STALE_REV")
        before=x["cursor"]
        _advance(db,dm,x,tape,time.time())
        if op=="replayControl":
            rid=args.pop("requestId",None)
            info=store.receipt(db,sid,rid,op,args,lambda:_control(db,dm,x,tape,args))
            _save(db,x)
            return dict(_readout(db,x),replayed=info["replayed"])
        if x["cursor"]!=before:
            _save(db,x)
        if op=="replayState":
            check_fields(args)
            return _readout(db,x)
        if op in ("orderSubmit","orderPreview","orderCancel"):
            if x["status"] in ("archived","ended"):
                raise LabError("已归档或结束的场景只读。","READ_ONLY")
            if not x["connected"] and op!="orderCancel":
                raise LabError("演练断线，等待新报价。","STALE_QUOTE")
        result=order_op(db,dm,x["account"],sid,op,args,x["marks"],x["premiums"],x["clock"],origin)
        if op in ("orderSubmit","orderCancel"):
            _save(db,x)
        return result
