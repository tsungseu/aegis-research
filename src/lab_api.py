"""Versioned private operations shared by the Streamlit and mini-program adapters."""
from __future__ import annotations

import json
import time

from . import practice_sync as sync, lab_store as store, order_bookkeeping as orders
from .lab_store import LabError,check_fields
from . import strategy_catalog as catalog, market_history, auto_grants, research_jobs, replay_lab, quote_watch

ORDER={"orderPreview","orderSubmit","orderCancel","orderList","fillList","pnlBreakdown","receiptGet"}
LOG={"decisionList","candidateList","decisionGet"}
IMPORT={"importStart","importChunk","importPreview","importCommit"}
OPS=ORDER|LOG|catalog.ACTIONS|IMPORT|auto_grants.OPS|research_jobs.OPS|replay_lab.OPS|quote_watch.OPS|{
    "capabilities","labStatus","marketInventory","labBundle"}


def required(a):
    if not a:
        raise LabError("请先领取 1,000 美元模拟资金。","NOT_FUNDED")
    return a


def read_ticket(db,scope,args):
    check_fields(args,("requestId",))
    row=db.execute("SELECT result FROM request_receipt WHERE scope=? AND request_id=?",
                   (scope,store.identifier(args["requestId"]))).fetchone()
    if not row:
        store.private()
    return json.loads(row[0])


def order_op(db,dm,a,scope,op,args,marks,pm,ts,origin):
    if op in ("orderList","fillList"):
        return orders.history(db,scope,args,fills=op=="fillList")
    if op=="receiptGet":
        return read_ticket(db,scope,args)
    if op in LOG:
        from .decision_log import query
        return query(db,scope,op,args)
    if op=="pnlBreakdown":
        check_fields(args)
        return orders.attribution(db,required(a),scope,marks)
    required(a)
    if op=="orderPreview":
        return orders.preview(db,dm,a,scope,args,marks,pm,ts)
    rid=args.pop("requestId",None)
    def apply():
        if op=="orderCancel":
            return orders.cancel(db,a,scope,args)
        return orders.submit(db,dm,a,scope,args,marks,pm,ts,origin)
    return store.receipt(db,scope,rid,op,args,apply)


def request(dm,quotes,op,params,origin):
    from . import practice as desk, practice_auto as auto
    args=dict(params)
    if args.pop("apiVersion",2)!=2 or op not in OPS:
        raise LabError("请更新客户端后重试。")
    if op=="capabilities":
        check_fields(args)
        return dict(schema=2,version="0.2.0-beta",actions=sorted(OPS),policies=orders.POLICIES,
                    orderTypes=["market","limit"],trading="paper",serverTime=time.time())
    if op in catalog.ACTIONS:
        return catalog.request(dm,quotes,op,args)
    if op in quote_watch.OPS:
        return quote_watch.request(dm,quotes,op,args)
    if op in auto_grants.OPS:
        return auto_grants.request(dm,quotes,op,args,origin)
    if op in research_jobs.OPS:
        return research_jobs.request(dm,quotes,op,args)
    if op in replay_lab.OPS or (op in ORDER|LOG and "sessionId" in args):
        if op in ORDER|LOG:
            store.identifier(args["sessionId"])
        return replay_lab.request(dm,quotes,op,args,origin)
    if op in IMPORT:
        return market_history.upload(dm,op,args)
    if op=="marketInventory":
        return market_history.inventory(dm,args)
    if op=="labBundle":
        check_fields(args,(),("initial","marketRev"))
        market_rev=sync.version(dm,None,{},quotes.source(dm))
        marks,frame,_=quotes.book(dm)
        with sync.store(dm) as db:
            a=sync.account(db)
            live=auto.is_live(auto._state(db))
            desk.settle(db,a,marks,frame,live=live)
            if live:
                from .practice_live import current_quotes
                marks=current_quotes(db,marks)
            if a and a.get("holds") and orders.release(db,a,"account","交易日结束",expiry=time.time()):
                desk.save(db,a)
            info=desk.overview(db,a,marks)
            info["history"]=info["history"][:15]
            payload=dict(revision=sync.read(db,"labRevision",0),accountRev=(a or {}).get("revision",0),marketRev=market_rev,
                    account=info,auto=auto.status(db),time=time.time(),alerts=sync.read(db,"priceAlerts",[]),
                    favorites=sync.read(db,"favorites",[]),groups=[catalog.get_group(db,r[0]) for r in db.execute(
                         "SELECT id FROM watch_group WHERE deleted=0 ORDER BY name,id")],
                    orders=orders.history(db,"account",{"limit":40})["items"],fills=orders.history(db,"account",{"limit":30},fills=True)["items"],
                    pnl=orders.attribution(db,a,"account",marks) if a else {},limitStatus=sync.read(db,"limitObserver",{}))
        payload["strategies"]=catalog.request(dm,quotes,"strategyList",{})["items"]
        if args.get("initial") or ("marketRev" in args and args["marketRev"]!=market_rev):
            payload["schema"]=catalog.request(dm,quotes,"strategyFields",{})
            payload["sample"]=research_jobs.request(dm,quotes,"sampleInfo",{})
            payload["ranges"]=research_jobs.request(dm,quotes,"researchRanges",{})
            payload["policies"]=orders.POLICIES
        return payload
    if op=="labStatus":
        check_fields(args)
        with sync.store(dm,writing=False) as db:
            a=sync.account(db)
            return dict(revision=sync.read(db,"labRevision",0),accountRev=(a or {}).get("revision",0),
                        marketRev=sync.version(dm,None,{},quotes.source(dm)),
                        funds=orders.money(a) if a else None,auto=auto.status(db),time=time.time(),
                        favorites=sync.read(db,"favorites",[]))
    if op in ORDER|LOG:
        need_price=op in ("orderSubmit","orderPreview","pnlBreakdown")
        marks,frame,_=quotes.book(dm) if need_price else ({},None,None)
        with sync.store(dm) as db:
            a=sync.account(db)
            cfg=auto._state(db)
            ts=time.time()
            if need_price:
                desk.settle(db,a,marks,frame,live=auto.is_live(cfg))
            if a and a.get("holds"):
                if orders.release(db,a,"account","交易日结束",expiry=ts):
                    desk.save(db,a)
            if need_price and auto.is_live(cfg):
                from .practice_live import current_quotes
                live=current_quotes(db,marks)
                if op=="pnlBreakdown" or (op=="orderPreview" and args.get("type")=="market"):
                    marks=live
                elif op=="orderSubmit":
                    marks={**marks,**live}
                    r=db.execute("SELECT payload FROM preview WHERE id=? AND scope='account'",
                                 (store.identifier(args.get("previewId")),)).fetchone()
                    if r and json.loads(r[0])[1].get("terms",{}).get("type")=="market":
                        marks=live
                else:
                    marks={**marks,**live}
            result=order_op(db,dm,a,"account",op,args,marks,sync.premiums(db),ts,origin)
            if op in ("orderSubmit","orderCancel") and not result.get("replayed"):
                desk.record_live(db,a)
        if op=="orderSubmit" and a.get("holds") and getattr(dm,"owner_id",None):
            from .limit_worker import ensure
            ensure(dm)
        return result
    raise LabError("无法识别该操作。")
