"""Personal foreground watch. Subscriptions never require an automatic trading authorization."""
from __future__ import annotations

from datetime import datetime,timezone
from zoneinfo import ZoneInfo
import math
import time
import threading
from types import SimpleNamespace
from uuid import uuid4

from . import market_history as history, market_clock as clock, research_data
from . import practice_sync as sync, lab_store as store
from .lab_store import LabError, check_fields, identifier
from .opend import OpenDFeed, selected
from .practice_realtime import validated

OPS={"quoteSnapshot","quoteRelease","labBars","alertSave","alertDelete","alertList"}
_registry={}
_lock=threading.Lock()


def _lease(dm,client,close=False):
    key=store.digest([str(dm.data_dir.resolve()),identifier(client)])
    with _lock:
        old=_registry.get(key)
        if close:
            if old:
                _registry.pop(key)[0].close()
            return
        if not old:
            old=(OpenDFeed(capture=True),0)
            def expire():
                while True:
                    time.sleep(10)
                    with _lock:
                        latest=_registry.get(key)
                        if not latest or latest[0] is not old[0]:
                            return
                        if time.monotonic()-latest[1]>16:
                            break
                with _lock:
                    if key in _registry and _registry[key][0] is old[0] and time.monotonic()-_registry[key][1]>16:
                        _registry.pop(key)[0].close()
            threading.Thread(target=expire,daemon=True,name="aegis-quote-lease").start()
        _registry[key]=(old[0],time.monotonic())
        return old[0]


def cross(alerts,quote):
    """Only validated records, strictly ordered even for two prints in the same second."""
    fired=[]
    for a in alerts:
        if a["symbol"]!=quote["symbol"]:
            continue
        at=[quote["quoteEpoch"],quote.get("quoteVolume",0)]
        if a.get("seen") and a["seen"]>=at:
            continue
        a["seen"]=at
        v=quote["local"]
        now=v>=a["price"] if a["direction"]=="above" else v<=a["price"]
        if now and a.get("hit") is False:
            a["count"]+=1
            a["last"]=quote["quoteAt"]
            fired.append(dict(id=a["id"],symbol=a["symbol"],seen=at,price=v,direction=a["direction"],threshold=a["price"]))
        a["hit"]=now
    return fired


def _bars(dm,quotes,params):
    check_fields(params,("symbols","period"),("sample",))
    from .strategy_catalog import symbols
    names=symbols(params["symbols"])
    p=params["period"]
    if not 1<=len(names)<=4 or p not in ("1d","line","1","3","5","15","30","60"):
        raise LabError("请选择一至四只证券和有效周期。")
    pack=research_data.sample(full=True) if params.get("sample") is True else {}
    output=[]
    for symbol in names:
        source=dm
        period="1d" if p=="1d" else "1m"
        # The default daily plot and ticket use the same close snapshot.
        if period=="1d":
            try:
                bars=quotes.bars(dm,symbol)
                bars.update(zone=clock.ZONE[clock.market(symbol)],day=bars["bars"][-1][0],source="账户日线 · 收盘")
                output.append(bars)
                continue
            except (IndexError,ValueError):
                pass
        m=history.metadata(dm,symbol,period)
        if not m:
            m=next((x for x in pack.get("records",[]) if x["symbol"]==symbol and x["period"]==period),None)
            if m:
                source=SimpleNamespace(data_dir=research_data.PUBLIC)
        if m:
            d=history.read_data(source,m)
            if p not in ("1d","line","1"):
                buckets=[(int(ts)-clock.window(clock.market(symbol),day)[0])//(60*int(p)) for ts,day in zip(d.ts,d.day)]
                d=d.groupby(["day",buckets],sort=True).agg(dict(ts="min",open="first",high="max",low="min",close="last",volume="sum")).reset_index(drop=True)
            if p=="line":
                d=d[d.day==d.day.iloc[-1]]
            rows=[[int(b.ts),b.open,b.high,b.low,b.close,b.volume] for b in d.tail(520).itertuples()]
            # Mini-program JS engines may lack IANA timezone support. Keep epoch
            # timestamps for ordering and send exchange-local labels in parallel.
            zone=ZoneInfo(m["zone"])
            out=dict(symbol=symbol,currency=m["currency"],bars=rows,zone=m["zone"],day=m["end"],
                     localTimes=[datetime.fromtimestamp(b[0],zone).strftime("%Y-%m-%d %H:%M:%S") for b in rows],
                     source=m["provider"]+" · 历史",version=m["id"])
        elif p=="1d":
            try:
                out=quotes.bars(dm,symbol)
                out.update(zone=clock.ZONE[clock.market(symbol)],day=out["bars"][-1][0],source="本地日线")
            except (IndexError,ValueError):
                out=dict(symbol=symbol,bars=[],source="缺少日线")
        else:
            out=dict(symbol=symbol,bars=[],source="未归档该证券分钟线")
        output.append(out)
    return dict(items=output,period=p)


def request(dm,quotes,op,args):
    if op=="labBars":
        return _bars(dm,quotes,args)
    if op=="quoteRelease":
        check_fields(args,("client",))
        _lease(dm,args["client"],True)
        return dict(released=True)
    if op.startswith("alert"):
        with sync.store(dm) as db:
            rules=sync.read(db,"priceAlerts",[])
            if op=="alertList":
                check_fields(args)
                return dict(items=rules)
            rid=args.pop("requestId",None)
            def edit():
                if op=="alertSave":
                    check_fields(args,("symbol","price","direction"))
                    try:
                        px=float(args["price"])
                    except (TypeError,ValueError):
                        raise LabError("提醒价须为正数。") from None
                    if not math.isfinite(px) or px<=0 or args["direction"] not in ("above","below") or len(rules)>=100:
                        raise LabError("请输入有效价格、方向，最多 100 项。")
                    rules.append(dict(id=uuid4().hex,symbol=clock.symbol_id(args["symbol"]),price=px,
                        direction=args["direction"],count=0,last="",hit=None))
                else:
                    check_fields(args,("id",))
                    if not any(a["id"]==args["id"] for a in rules):
                        store.private()
                    rules[:]=[a for a in rules if a["id"]!=args["id"]]
                sync.put(db,"priceAlerts",rules)
                return dict(items=rules)
            return store.receipt(db,"account",rid,op,args,edit)
    check_fields(args,("client","symbol","interval"),("symbols",))
    client=identifier(args["client"])
    focus=clock.symbol_id(args["symbol"])
    codes=list(dict.fromkeys([focus]+[clock.symbol_id(s) for s in args.get("symbols",[])]))
    spec=selected(codes[:24],focus,args["interval"])
    spec.update(probe=True,calendars=("US","HK","CN"))
    feed=_lease(dm,client)
    feed.watch(client,spec)
    _,out=feed.snapshot(client)
    packet=feed.drain()
    out["unsubscribed"]=codes[24:]
    out["fired"]=[]
    out["valid"]={}
    if not packet["connected"]:
        out.update(connected=False,detail=packet["message"],quotes={},points=[],ticks=[],bars=[],book=None)
        return out
    marks,_,rates=quotes.book(dm)
    now=datetime.now(timezone.utc)
    lookup={v:s for s,v in spec["codes"].items()}
    with sync.store(dm) as db:
        rules=sync.read(db,"priceAlerts",[])
        changed=False
        for code,raw,_ in packet["quotes"]:
            s=lookup.get(code)
            if not s or s not in marks:
                continue
            q,error=validated(s,code,raw,marks[s],rates,packet,now)
            if q and rules:
                out["fired"].extend(cross(rules,q))
                changed=True
        if changed:
            sync.put(db,"priceAlerts",rules)
            if out["fired"]:
                store.bump(db)
    for s,q in out["quotes"].items():
        if s in marks:
            valid,reason=validated(s,spec["codes"][s],q,marks[s],rates,packet,now)
            out["valid"][s]=dict(fresh=bool(valid),reason=reason)
    return out
