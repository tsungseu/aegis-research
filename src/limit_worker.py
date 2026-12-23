"""Observe day orders independently of the strategy grant. Only incremental trade volume counts."""
from datetime import datetime,timezone
import logging
import threading
import time
from uuid import uuid4

from . import practice_sync as sync, order_bookkeeping as book, practice as desk
from .practice_realtime import validated, venue, blocked, MAX_AGE
from .lab_store import digest

_registry={}
_lock=threading.Lock()


def observe(db,dm,account,marks,rates,source,now):
    ts=now.timestamp()
    before=account["revision"]
    book.release(db,account,"account","交易日结束",expiry=ts)
    pending={venue(o["symbol"]):o["symbol"] for o in book.open_orders(db)}
    cache=sync.read(db,"limitObserver",{})
    generation=source.get("generation")
    continuous=(source["connected"] and cache.get("connected") and cache.get("generation")==generation
                and 0<=ts-cache.get("checked",0)<=MAX_AGE)
    last={s:v for s,v in cache.get("seen",{}).items()
          if continuous and s in pending.values() and not blocked(venue(s),source,now)}
    fills=[]
    for code,raw,initial in source["quotes"] if source["connected"] else ():
        s=pending.get(code)
        if not s or s not in marks:
            continue
        q,_=validated(s,code,raw,marks[s],rates,source,now)
        if not q:
            last.pop(s,None)
            continue
        if marks[s]["day"]<q["day"] and abs(q["prev"]/marks[s]["local"]-1)>.20:
            last.pop(s,None)
            continue
        stamp=[q["day"],q["quoteEpoch"],q["quoteVolume"]]
        previous=last.get(s)
        if previous and (stamp<=previous or (stamp[0]==previous[0] and stamp[-1]<previous[-1])):
            continue
        last[s]=stamp
        if initial or not previous or previous[0]!=q["day"] or stamp[-1]<=previous[-1]:
            continue
        capacity=int((stamp[-1]-previous[-1])*1000)
        fills.extend(book.match(db,dm,account,"account",q,capacity,digest(stamp)[:24],ts,
                                previous_epoch=previous[1]))
    sync.put(db,"limitObserver",dict(seen=last,connected=source["connected"],checked=ts,generation=generation,
             message=source.get("message","") if not source["connected"] else "仅按有效新增成交量撮合"))
    if account["revision"]!=before:
        desk.record_live(db,account)
    return fills


def _loop(dm):
    from .opend import OpenDFeed
    quotes=desk.PracticeQuotes()
    client=None
    current={}
    owner=uuid4().hex
    key=dm.data_dir.resolve()
    try:
        while True:
            try:
                with sync.store(dm) as db:
                    orders=book.open_orders(db)
                    prior=sync.read(db,"limitLease",{})
                    active=prior.get("owner")==owner or prior.get("until",0)<time.time()
                    if orders and active:
                        sync.put(db,"limitLease",dict(owner=owner,until=time.time()+8))
                if not orders:
                    with _lock,sync.store(dm,writing=False) as db:
                        if not book.open_orders(db):
                            _registry.pop(key,None)
                            return
                    continue
                if not active:
                    if client:
                        client.close()
                        client=None
                        current={}
                    time.sleep(2)
                    continue
                codes={o["symbol"]:venue(o["symbol"]) for o in orders if venue(o["symbol"])}
                if client is None:
                    client=OpenDFeed(capture=True)
                if codes!=current:
                    current=codes
                    client.watch("paper-orders",dict(codes=codes,focus="",interval=1,probe=True,
                        calendars=("US","CN","HK"),wanted={(c,"QUOTE") for c in codes.values()}))
                feed=client.drain()
                marks,frame,rates=quotes.book(dm) if feed["quotes"] else ({},None,{})
                with sync.store(dm) as db:
                    lease=sync.read(db,"limitLease",{})
                    if lease.get("owner")==owner and lease.get("until",0)>=time.time():
                        account=sync.account(db)
                        desk.settle(db,account,marks,frame,live=True)
                        observe(db,dm,account,marks,rates,feed,datetime.now(timezone.utc))
                client.arrived.wait(.75 if feed["connected"] else 2)
            except Exception:
                logging.exception("模拟委托等待下一次有效行情")
                time.sleep(2)
    finally:
        if client:
            client.close()


def ensure(dm):
    key=dm.data_dir.resolve()
    with _lock:
        task=_registry.get(key)
        if not task or not task.is_alive():
            task=_registry[key]=threading.Thread(target=_loop,args=(dm,),daemon=True,name="aegis-day-orders")
            task.start()
        return task
