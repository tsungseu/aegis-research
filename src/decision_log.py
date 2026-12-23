"""Historical decisions and the source observations that explain every candidate."""
from __future__ import annotations

import json
import math
from datetime import date
from uuid import uuid4

from . import lab_store as store, practice_sync as sync
from .lab_store import dump,private,check_fields,identifier
from .practice_quotes import FUNDS, GROUPS


def record(db,scope,slot,day,kind,strategy,version,candidates,**detail):
    from .practice import stamp
    if existing:=db.execute("SELECT id FROM decision_round WHERE scope=? AND slot=?",(scope,slot)).fetchone():
        return existing[0]
    key=uuid4().hex
    rows=list(candidates)
    r=dict(id=key,day=day,kind=kind,strategy=strategy,version=version,count=len(rows),
           selected=sum(x.get("weight",0)>0 for x in rows),time=stamp(),slot=slot,**detail)
    db.execute("INSERT INTO decision_round VALUES(?,?,?,?,?,?,?,?)",
               (key,scope,slot,day,kind,strategy,version,dump(r)))
    db.executemany("INSERT INTO candidate_result VALUES(?,?,?,?,?)",
        ((key,item["symbol"],item["result"],item.get("rank"),dump(item)) for item in rows))
    store.bump(db)
    return key


def freeze_candidates(dm,mode,marks,frame,held,targets,trace,pm,day,risk_only=False):
    """Merge native selectors' observations with the *unfiltered* input set."""
    symbols=list(held) if risk_only else (
        (list(GROUPS) if mode in ("mixed","stocks") else [])+
        (list(FUNDS) if mode in ("mixed","etf") else [])+
        ([r["symbol"] for r in dm.cfg["universe"]] if mode=="global" else []))
    rows=[]
    for s in dict.fromkeys(symbols):
        q=marks.get(s,{})
        item=dict(symbol=s,name=q.get("name",s),day=q.get("day",day),source=q.get("source","未取得"),
                  group=q.get("group",""),price=q.get("local"),currency=q.get("currency"),
                  premium=pm.get(s),held=s in held,weight=targets.get(s,0),rank=None,
                  result="持仓检查" if risk_only else "依据不足",
                  reason="仅检查风险" if risk_only else "无有效同日行情或指标窗口不足",facts=[])
        if not risk_only:
            item.update(trace.get(s,{}))
            if targets.get(s,0)>0:
                item["result"]="入选"
        rows.append(item)
    return rows


def persist_batch(db,dm,initial,quote,intent,extra,marks,frame):
    if intent["mode"]=="manual":
        return None
    if quote.get("decisionId"):
        return quote["decisionId"]
    from .practice import stamp
    info=quote.get("audit",{})
    day=extra.get("signalDay") or info.get("day") or (quote["orders"] or [{}])[0].get("day",stamp()[:10])
    mode=intent["mode"]
    rotating=not quote.get("riskOnly") and extra.get("trigger") not in ("日常风控","盘中风控")
    orders=quote.get("orders",[])
    detail=info.get("candidates",[])
    if not detail:
        detail=[dict(symbol=x["symbol"],result="保护退出" if not rotating else "已成交",
                     reason=x["why"],weight=0,price=x["reference"],day=x["day"]) for x in orders]
    traded={r["symbol"]:r for r in orders}
    updated=[]
    for row in detail:
        order=traded.get(row["symbol"])
        label=row.get("execution") or ("入选未下单" if row.get("weight") else "未下单")
        if order:
            label=("部分成交 · 风险待退出" if row.get("deferredQty") and order["side"]=="sell" else
                   "部分成交" if row.get("deferredQty") else
                   "已退出" if order["side"]=="sell" and row["symbol"] not in initial["holdings"] else "已成交")
        updated.append(dict(row,execution=label))
    slot=info.get("slot") or "ticket:"+quote["ticket"]
    return record(db,"account",slot,day,"rotation" if rotating else "risk",
                  info.get("strategyId",mode),info.get("version",0),updated,
                  source=quote["source"],trigger=extra.get("trigger","手动试算并执行"),
                  pool=info.get("pool"),snapshot=info.get("snapshot"),settings=info.get("settings",dm.cfg["strategy"]),
                  notes=quote.get("notes",[]),targets=quote.get("targets",[]),
                  cashBefore=quote.get("before"),cashAfter=quote.get("after"),
                  guards=info.get("guards"),policy=info.get("policy"),
                  riskBefore=info.get("riskBefore"),riskAfter=initial.get("risk",{}))


def query(db,scope,op,args):
    from .order_bookkeeping import history
    if op=="decisionGet":
        check_fields(args,("decisionId",))
        did=identifier(args["decisionId"])
        result=db.execute("SELECT record FROM decision_round WHERE id=? AND scope=?",(did,scope)).fetchone()
        if not result:
            private()
        return dict(decision=json.loads(result[0]),orders=history(db,scope,{"decisionId":did,"limit":200})["items"])
    check_fields(args,(),("symbol","day","strategyId","version","result","kind","decisionId","from","to","limit","cursor"))
    candidate=op=="candidateList"
    where=["d.scope=?"]
    params=[scope]
    filters={k:v for k,v in args.items() if k not in ("cursor","limit")}
    for field,col in (("day","d.day="),("from","d.day>="),("to","d.day<="),("kind","d.kind="),
                      ("strategyId","d.strategy="),("version","d.version="),("decisionId","d.id="),
                      ("symbol","c.symbol="),("result","c.result=")):
        if field in args and args[field]!="":
            where.append(col+"?")
            params.append(args[field])
    join=bool(candidate or args.get("symbol") or args.get("result"))
    limit=args.get("limit",50)
    offset,ceiling=store.page_cursor(db,args.get("cursor"),[scope,op,filters],limit)
    if ceiling is None:
        ceiling=db.execute("SELECT COALESCE(MAX(rowid),0) FROM decision_round WHERE scope=?",(scope,)).fetchone()[0]
    where.append("d.rowid<=?")
    query=("SELECT d.id,"+("c.record" if candidate else "d.record")+" FROM decision_round d "
           +("JOIN candidate_result c ON d.id=c.decision_id " if join else "")+"WHERE "+" AND ".join(where))
    if join and not candidate:
        query+=" GROUP BY d.id"
    query+=" ORDER BY d.rowid DESC"+(", c.rank IS NULL,c.rank,c.symbol" if candidate else "")
    rows=db.execute(query+" LIMIT ? OFFSET ?",(*params,ceiling,limit+1,offset)).fetchall()
    more=store.next_cursor(db,[scope,op,filters],offset+limit,ceiling) if len(rows)>limit else None
    items=[dict(json.loads(row),decisionId=did) for did,row in rows[:limit]]
    if candidate and items:
        # Append execution outcomes without changing the observations frozen at selection.
        keys=sorted({x["decisionId"] for x in items})
        markers=",".join("?" for _ in keys)
        by_symbol={}
        for did,s,oid,state,raw in db.execute(
                f"SELECT decision_id,symbol,id,state,record FROM orders WHERE scope=? AND decision_id IN ({markers}) "
                "ORDER BY rowid",(scope,*keys)):
            order=json.loads(raw)
            by_symbol.setdefault((did,s),[]).append(dict(orderId=oid,state=state,status=order["status"],
                     side=order["side"],filled=order["filledQty"],qty=order["qty"]))
        for x in items:
            linked=by_symbol.get((x["decisionId"],x["symbol"]),[])
            if linked:
                x["orders"]=linked
                if not x.get("execution") or x["execution"] in ("入选未下单","未下单"):
                    x["execution"]=linked[-1]["status"]
    return dict(items=items,cursor=more)
