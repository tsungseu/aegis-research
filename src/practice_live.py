"""Single-writer intraday service shared by the Web and WeChat processes."""
from __future__ import annotations

import logging
import time
from uuid import uuid4

from . import practice_sync as sync
from . import practice_auto as auto
from .opend import OpenDFeed
from .practice import assert_keys, stamp
from .practice_live_orders import process
from .practice_realtime import acceptable_time, signals, utc_now, venue

LEASE = 15
LOG = logging.getLogger(__name__)


def probe():
    """A user-initiated connection check. No subscriptions, credentials or ledger updates."""
    from .practice_realtime import RIGHTS
    feed=OpenDFeed(capture=True)
    try:
        feed.watch("check",dict(codes={},wanted=set(),focus="",interval=1,probe=True),background=False)
        feed.tick()
        data=feed.drain()
        markets=[s for s in ("US","HK","CN") if data["rights"].get(s) in RIGHTS]
        return dict(connected=data["connected"],message=data["message"],markets=markets,port=feed.port)
    finally:
        feed.close()


def reset_stream(db,cfg):
    from .practice_tape import reset
    reset(db)
    old=sync.read(db,"stream",{})
    # Never clear a same-day stop lock or a completed slot by toggling or restarting.
    stream={key:old.get(key,{}) for key in ("locks","slots","seen","pendingExit")}
    stream.update(epoch=cfg["epoch"],owner="",until=0,connected=False,rows=[],cache={},
                  phase="ready",message="正在检查富途 OpenD",watch=[],serial=0)
    sync.put(db,"stream",stream)
    sync.put(db,"liveFocus",{})


def public_status(db,cfg):
    stream=sync.read(db,"stream",{})
    phase=stream.get("phase","ready")
    message=stream.get("message","正在检查富途 OpenD")
    fresh=stream.get("until",0)>time.time() and stream.get("epoch")==cfg["epoch"]
    connected=bool(stream.get("connected") and fresh)
    rows=stream.get("rows",[])
    if not fresh and stream.get("owner"):
        phase,message="waiting","后台检查超时，等待本机服务接管"
    now=utc_now()
    for row in rows:
        q=stream.get("cache",{}).get(row["symbol"])
        if row.get("eligible") and (not connected or not q or not _fresh(stream,q,now)):
            row.update(eligible=False,price=None,reason="等待新报价")
    if connected and phase in ("live","partial"):
        n=sum(bool(row["eligible"]) for row in rows)
        if not n:
            phase,message="waiting","实时行情过期，等待新报价"
        elif n<len(rows):
            phase,message="partial",f"有效报价 {n}/{len(rows)} · 逐次检查止盈止损"
    live=dict(connected=connected,source="富途 OpenD",rows=rows,signalDay=stream.get("signalDay",""),
              serial=stream.get("serial",0),nextSlot=stream.get("nextSlot"),checked=stream.get("checked",""))
    return {"phase":phase,"message":message,"live":live}


def focus(dm,quotes,args,origin):
    """A foreground manual ticket can request one extra quote per client, never a price."""
    assert_keys(args,"symbol")
    s=args["symbol"]
    if not isinstance(s,str) or not venue(s) or s not in quotes.book(dm)[0]:
        raise ValueError("该证券尚未接入富途实时行情")
    with sync.store(dm) as db:
        if not auto.is_live(auto._state(db)):
            raise ValueError("当前未使用盘中模式")
        extra=sync.read(db,"liveFocus",{})
        extra[origin]={"symbol":s,"expires":time.time()+120}
        sync.put(db,"liveFocus",extra)
    return {"symbol":s}


def _fresh(stream,q,now):
    from .practice_realtime import regular
    return (acceptable_time(now.timestamp(),q["quoteEpoch"]) and
            regular(venue(q["symbol"]),now,stream.get("markets",{})))


def current_quotes(db, known):
    """Return live marks only. A last observation may value a position but never fill an order."""
    t=time.time()
    stream=sync.read(db,"stream",{})
    if not stream.get("connected") or stream.get("until",0)<=t or stream.get("epoch")!=auto._state(db)["epoch"]:
        return {}
    now=utc_now()
    return {s:{**known.get(s,{}),**q} for s,q in stream.get("cache",{}).items()
            if _fresh(stream,q,now)}


def _take(dm,owner):
    with sync.store(dm) as db:
        cfg=auto._state(db)
        st=sync.read(db,"stream",{})
        if not auto.is_live(cfg) or st.get("epoch")!=cfg["epoch"]:
            return None
        if st.get("owner") not in ("",owner) and st.get("until",0)>time.time():
            return None
        if st.get("owner")!=owner or st.get("until",0)<=time.time():
            st.update(owner=owner,cache={},rows=[],connected=False,phase="ready",
                      message="正在连接本机 OpenD",until=time.time()+LEASE)
            sync.put(db,"stream",st)
        return cfg["epoch"]


def _mine(cfg,st,owner,epoch):
    return (auto.is_live(cfg) and cfg["epoch"]==epoch==st.get("epoch")
            and st.get("owner")==owner and st.get("until",0)>time.time())


def _pause(db,cfg,st,message,phase="waiting"):
    if st.get("message")!=message or st.get("phase")!=phase:
        auto._event(cfg,"盘中暂停",message)
        sync.put(db,auto.KEY,cfg)
    st.update(message=message,phase=phase,cache={},rows=[],connected=False,until=time.time()+LEASE,
              checked=stamp())
    sync.put(db,"stream",st)


def _source_key(dm,quotes):
    p=quotes.source(dm)
    return dm.fingerprint(),str(p),p.stat().st_mtime_ns


class LiveWorker:
    def __init__(self, quotes, factory=OpenDFeed):
        self.quotes=quotes
        self.factory=factory
        self.owner=uuid4().hex
        self.epoch=None
        self.feed=None
        self.spec=None
        self.model=None
        self.model_key=None
        self.refreshed=0
        self.next_refresh=0
        self.next_sync=0
        self.next_premium=0
        self.jobs=None
        self.last_check=0
        self.dm=None
        self.cfg_time=None
        self.held_batch=None

    def close(self):
        if self.feed:
            self.feed.close()
        self.feed=self.spec=self.model=self.model_key=None
        self.epoch=None
        self.held_batch=None
        self.next_refresh=self.next_sync=self.next_premium=self.last_check=0

    def _watch(self, symbols, world):
        codes={s:venue(s) for s in symbols if venue(s)}
        if self.spec!=codes:
            self.feed.watch("paper-live",dict(codes=codes,focus="",interval=1,probe=True,
                            calendars=("US","CN","HK") if world else ("US",),
                            wanted={(code,"QUOTE") for code in codes.values()}))
            self.spec=codes

    def _background(self, dm, cfg, model):
        # Never wait on an HTTP provider in the risk loop or while owning a SQL transaction.
        now=time.monotonic()
        if model["refresh"] and now>=self.next_refresh:
            self.next_refresh=now+900
            self.quotes.start(dm)
        if cfg["mode"]=="global" or model["local"] or model.get("qdii"):
            if self.jobs is None:
                from .feeds import FeedJobs
                self.jobs=FeedJobs()
            if model["local"] and now>=self.next_sync:
                self.next_sync=now+900
                self.jobs.start(dm,"sync")
            if (cfg["mode"]=="global" or model.get("qdii")) and now>=self.next_premium:
                self.next_premium=now+90
                self.jobs.start(dm,"quotes")

    def _fail(self,dm,message,phase="waiting"):
        with sync.store(dm) as db:
            cfg=auto._state(db)
            st=sync.read(db,"stream",{})
            if _mine(cfg,st,self.owner,self.epoch):
                if (message!=st.get("message") or phase!=st.get("phase") or
                        st.get("until",0)-time.time()<LEASE-4):
                    _pause(db,cfg,st,message,phase)
        return []

    def step(self,dm,*,now=None,refresh=True):
        """One server-only pass. A clock or connector may only be supplied by Python tests."""
        with sync.store(dm,writing=False) as db:
            cfg=auto._state(db)
            st=sync.read(db,"stream",{})
            if not auto.is_live(cfg):
                return []
            account=sync.account(db)
            premiums=sync.premiums(db)
            watch={r["symbol"] for r in sync.read(db,"liveFocus",{}).values() if r["expires"]>time.time()}
        if not _mine(cfg,st,self.owner,self.epoch):
            if self.feed:
                self.close()
            self.epoch=_take(dm,self.owner)
            if not self.epoch or self.epoch!=cfg["epoch"]:
                return []
        if not account or account.get("autoEpoch")!=cfg["epoch"] or sync.selection(account)["mode"]!=cfg["mode"]:
            return self._fail(dm,"账户或策略已变化，请重新开启")
        if auto._settings(dm,cfg["mode"])!=cfg.get("settings"):
            return self._fail(dm,"策略参数或轮动池已变化，请关闭后重新开启")
        if self.feed is None:
            self.feed=self.factory(capture=True)
            self._watch(set(account["holdings"])|watch,cfg["mode"]=="global")
        source=self.feed.drain()
        if not source["connected"]:
            self.held_batch=None
            return self._fail(dm,source["message"],"offline")
        # A concurrent manual fill or refreshed price book invalidates the model,
        # not a crossing that is still fresh. Revalidate it on the next pass.
        if self.held_batch and self.held_batch[0]==source["generation"]:
            source["quotes"]=self.held_batch[1]+source["quotes"]
        self.held_batch=None
        if len(source["quotes"])>4096:
            return self._fail(dm,"行情积压，等待新报价")
        instant=now or utc_now()
        if cfg.get("choice"):
            from .strategy_catalog import resolve
            with sync.store(dm,writing=False) as db:
                cfg["doc"]=resolve(db,dm,cfg["choice"])
        market=_source_key(dm,self.quotes)
        calendars=source.get("calendars",{})
        bucket=int(instant.timestamp()//(60*cfg["minutes"]))
        key=(market,account["revision"],cfg["epoch"],auto.eligible_day(instant),calendars,bucket,
             tuple(sorted(premiums.items())))
        if (self.model_key and self.model_key[-2]==bucket and self.model_key[2]==cfg["epoch"]
                and self.model and self.model.get("doc") and cfg.get("doc")):
            cfg["doc"]=self.model["doc"]
        if key!=self.model_key or time.monotonic()-self.refreshed>60:
            self.model=signals(dm,self.quotes,account,cfg,premiums,instant,calendars)
            self.model["qdii"]=any(h["quote"].get("premium") for h in account["holdings"].values())
            self.model_key=key
            self.refreshed=time.monotonic()
        model=self.model
        self._watch(set(account["holdings"])|set(model["weights"] or {})|watch,cfg["mode"]=="global")
        if refresh:
            self._background(dm,cfg,model)
        if (not source["quotes"] and time.monotonic()-self.last_check<.8
                and st.get("connected") and now is None):
            return []
        self.last_check=time.monotonic()
        with sync.store(dm) as db:
            cur=auto._state(db)
            st=sync.read(db,"stream",{})
            if not _mine(cur,st,self.owner,self.epoch):
                return []
            user=sync.account(db)
            if (not user or user.get("autoEpoch")!=self.epoch or user["revision"]!=account["revision"]
                    or _source_key(dm,self.quotes)!=market or sync.premiums(db)!=premiums):
                self.held_batch=(source["generation"],source["quotes"])
                return []
            st["watch"]=sorted(watch)
            if model.get("doc"):
                cur["poolId"]=model["doc"]["pool"]["poolId"]
            st["markets"]=source["markets"]
            previous=st.get("phase")
            previous_rows=st.get("rows")
            orders=process(db,dm,cur,user,st,model,source,now or utc_now())
            if orders or st["rows"]!=previous_rows:
                st["serial"]=st.get("serial",0)+1
            if not orders and previous!=st["phase"] and st["phase"] in ("live","waiting","standby"):
                label={"live":"盘中监控","waiting":"等待行情","standby":"策略观察"}[st["phase"]]
                auto._event(cur,label,st["message"],day=model["day"])
            if orders or previous!=st["phase"]:
                sync.put(db,auto.KEY,cur)
            st.update(until=time.time()+LEASE,checked=stamp())
            sync.put(db,"stream",st)
            return orders

    def cycle(self,ref,config):
        from .data_manager import DataManager
        try:
            mtime=config.stat().st_mtime_ns
            if self.dm is None or self.cfg_time!=mtime:
                self.dm=DataManager(config,ref.data_dir)
                self.dm.owner_id=getattr(ref,"owner_id",None)
                self.cfg_time=mtime
            self.step(self.dm)
        except Exception:
            LOG.exception("盘中模拟检查未完成")
            self._fail(ref,"本批次未执行，请检查行情、权限和账本")
        if self.feed:
            # SDK callbacks wake the risk loop. They never touch SQLite themselves.
            self.feed.arrived.wait(.8)
            return .04
        return 2
