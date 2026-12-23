"""Order accounting with integer micro-USD, millishares and immutable partial fills.

All functions run inside the owner's existing ledger transaction. Replay shares the
state machine but uses a separate account object, scope and event log.
"""
from decimal import Decimal, ROUND_CEILING
import json
import re
import time
from uuid import uuid4

from . import lab_store as store, practice as desk, practice_sync as sync
from .lab_store import LabError, available, sellable, check_fields, dump, expect
from .market_clock import active_day, symbol_id

OPEN = ("open", "partial")
STATES = {"open":"待成交","partial":"部分成交","filled":"已成交","cancelled":"已撤",
          "expired":"已过期","rejected":"已拒绝"}
POLICIES = {"risk_first":"风控优先","manual_first":"手动优先","auto_manage":"量化完全接管"}


def money(a):
    return dict(accountRev=a["revision"],cashUsdMicros=a["cash"],availableUsdMicros=available(a),
                reservedUsdMicros=a["cash"]-available(a))


def freeze_cost(price, rate, qty):
    gross = Decimal(str(price))*Decimal(str(rate))*qty*1000
    return int((gross * (desk.SCALE+desk.FEE)/desk.SCALE).to_integral_value(rounding=ROUND_CEILING))


def _limit(value, q):
    if not isinstance(value,str) or not re.fullmatch(r"(?:0|[1-9]\d{0,6})(?:\.\d{1,6})?",value):
        raise LabError("限价须为原币正数，最多 6 位小数。",field="limit")
    p=Decimal(value)
    tick=Decimal(str(q.get("tick",0.001 if q["market"]=="CN" or p<1 else 0.01)))
    if p<=0 or p % tick:
        raise LabError(f"请核对报价步长 {tick} {q['currency']}。",field="limit")
    return str(p)


def _write(db,a,o,reason):
    key=o["orderId"]
    o["orderRev"]+=1
    o["reason"]=reason
    o["remaining"]=o["units"]-o["filledUnits"]
    o["qty"]=o["units"]/1000
    o["filledQty"]=o["filledUnits"]/1000
    o["status"]=STATES[o["state"]]
    holds=a.setdefault("holds",{})
    if o["state"] in OPEN:
        h=dict(symbol=o["symbol"],cash=0,units=0)
        if o["side"]=="sell":
            h["units"]=o["remaining"]
        else:
            h["cash"]=freeze_cost(o["limit"],o["rate"],o["remaining"])
        holds[key]=h
        db.execute("INSERT OR REPLACE INTO holds VALUES(?,?,?,?,?)",
                   (key,o["scope"],h["cash"],h["units"],o["symbol"]))
    else:
        holds.pop(key,None)
        db.execute("DELETE FROM holds WHERE order_id=? AND scope=?",(key,o["scope"]))
    o["frozenMicros"]=holds.get(key,{}).get("cash",0)
    o["frozenQty"]=holds.get(key,{}).get("units",0)/1000
    db.execute("""INSERT INTO orders VALUES(?,?,?,?,?,?,?,?)
        ON CONFLICT(id) DO UPDATE SET state=excluded.state,record=excluded.record""",
        (key,o["scope"],o["symbol"],o["state"],o["day"],o["origin"],o.get("decisionId"),dump(o)))
    db.execute("INSERT INTO order_event(order_id,revision,record) VALUES(?,?,?)",
               (key,o["orderRev"],dump(dict(time=desk.stamp(),state=o["state"],reason=reason,
                   filled=o["filledQty"],reserved=o["frozenMicros"],remaining=o["remaining"]/1000))))
    a["revision"]+=1
    store.reconcile(a)
    store.check_holds(db,a,o["scope"])
    store.bump(db)


def open_orders(db,scope="account",symbol=None):
    sql="SELECT record FROM orders WHERE scope=? AND state IN ('open','partial')"
    params=[scope]
    if symbol is not None:
        sql+=" AND symbol=?"
        params.append(symbol)
    return [json.loads(r[0]) for r in db.execute(sql+" ORDER BY rowid",params)]


def cancel(db,a,scope,args):
    check_fields(args,("orderId","orderRev"))
    r=db.execute("SELECT record FROM orders WHERE id=? AND scope=?",
                 (store.identifier(args["orderId"]),scope)).fetchone()
    if not r:
        store.private()
    o=json.loads(r[0])
    if o["state"] not in OPEN:
        raise LabError("该委托已经结束。","ORDER_CLOSED")
    expect(args["orderRev"],o["orderRev"],"委托")
    o["state"]="cancelled"
    _write(db,a,o,"用户撤销未成交部分")
    return {**o,**money(a)}


def release(db,a,scope,reason,*,symbol=None,automatic=None,expiry=None):
    count=0
    for o in open_orders(db,scope,symbol):
        if automatic is not None and bool(o.get("automatic"))!=automatic:
            continue
        if expiry is not None and o["expires"]>expiry:
            continue
        o["state"]="expired" if expiry is not None else "cancelled"
        _write(db,a,o,reason)
        count+=1
    return count


def authorized_quantity(db,a,scope,symbol,n,policy,*,risk=False):
    """Resolve conflicts before computing the actual sellable or affordable amount."""
    if not any(v["symbol"]==symbol for v in a.get("holds",{}).values()):
        return n
    if policy=="auto_manage" or (policy=="risk_first" and risk):
        release(db,a,scope,"风控撤销冲突余单" if risk else "量化接管撤销冲突余单",symbol=symbol)
        return n
    if risk:
        return min(n,sellable(a,symbol))
    return 0


def _terms(dm,a,q,args,pm,ts):
    check_fields(args,("side","qty","type"),("limit","tif","symbol","instrumentId"))
    side=args["side"]
    n=desk.units(args["qty"])
    kind=args["type"]
    if side not in ("buy","sell") or kind not in ("limit","market"):
        raise LabError("仅支持市价或当日限价模拟委托。")
    if q["market"] not in ("US","HK","CN"):
        raise LabError("没有该市场的交易单位或日历，当前仅可观察。")
    if q["market"]=="HK" and not q.get("verifiedLot"):
        raise LabError("港股每手份数未核验，请先完善标的资料。")
    if n%q["step"]:
        raise LabError(f"数量须为 {q['step']/1000:g} 股的整数倍。")
    if side=="buy":
        reason=desk.buy_rule(q,dm,pm)
        if reason:
            raise LabError(reason)
    if side=="sell" and sellable(a,q["symbol"])<n:
        raise LabError("可卖数量不足，请核对未成交委托。","INSUFFICIENT_AVAILABLE")
    if q["day"] < a["holdings"].get(q["symbol"],{}).get("quote",{}).get("day",""):
        raise LabError("参考行情早于持仓记录。","STALE_QUOTE")
    limit=None
    if kind=="limit":
        if args.get("tif","DAY")!="DAY":
            raise LabError("限价委托只支持当日有效。")
        limit=_limit(args.get("limit"),q)
        day,expires=active_day(q["market"],ts)
        reserved=freeze_cost(limit,q["rate"],n)
        fee=(reserved*desk.FEE+desk.SCALE)//(desk.SCALE+desk.FEE)
    else:
        if "limit" in args or args.get("tif","IOC")!="IOC":
            raise LabError("市价委托不能附带限价。")
        day,expires=q["day"],0
        _,gross,fee,delta=desk.cost(q,n,side)
        if gross<=0 or not delta:
            raise LabError("委托金额小于账本精度。")
        reserved=-delta
    if side=="buy" and reserved>available(a):
        raise LabError("可用资金不足，不能融资或使用已冻结资金。","INSUFFICIENT_AVAILABLE")
    return dict(side=side,symbol=q["symbol"],name=q["name"],type=kind,limit=limit,
                day=day,expires=expires,rate=q["rate"],currency=q["currency"],units=n,
                source=q["source"],reference=q["local"],usd=q["price"],
                quoteTime=q.get("quoteAt",q["day"]),estimateFee=desk.usd(fee),
                expectedHold=desk.usd(reserved) if side=="buy" else 0,
                expectedUnits=n/1000 if side=="sell" else 0,
                market=q["market"],autoEpoch=a.get("autoEpoch",0),
                execution="live" if q.get("live") else "close",accountRev=a["revision"])


def preview(db,dm,a,scope,args,marks,pm,ts):
    if ("instrumentId" in args)==("symbol" in args):
        raise LabError("请指定一个证券代码。")
    sym=symbol_id(args.get("symbol",args.get("instrumentId")))
    if sym not in marks:
        raise LabError("没有允许使用的参考报价。","STALE_QUOTE")
    terms=_terms(dm,a,marks[sym],args,pm,ts)
    return {**money(a),**terms,**store.preview(db,scope,"order",dict(args=args,terms=terms),ttl=90),
           "qty":terms["units"]/1000,"orderExpires":terms["expires"],
            "warning":("收盘参考价仅用于估算。无有效实时报价时挂单不会成交。" if args["type"]=="limit"
                       and scope=="account" else "模拟成交，滑点已计入成交价。")}


def _log_fill(db,a,o,q,n,quote_id,why):
    item=desk.trade(a,q,n,o["side"],why)
    fill_id=uuid4().hex
    item.update(fillId=fill_id,orderId=o["orderId"],time=desk.stamp() if o["scope"]=="account" else q.get("quoteAt",q["day"]),origin=o["origin"],
                source="量化模拟" if o.get("automatic") else "手动交易",
                automatic=bool(o.get("automatic")),strategyVersion=o.get("strategyVersion"),
                decisionId=o.get("decisionId"),quoteSource=q["source"],
                quoteAt=q.get("quoteAt",q["day"]),execution=o["execution"],mode=o.get("mode","manual"))
    db.execute("INSERT INTO fills VALUES(?,?,?,?,?)",
               (fill_id,o["orderId"],o["scope"],quote_id,dump(item)))
    if o["scope"]=="account":
        desk.log(db,item)
    o["filledUnits"]+=n
    o["lastFill"]=item
    return item


def submit(db,dm,a,scope,args,marks,pm,ts,origin):
    check_fields(args,("previewId","accountRev"))
    expect(args["accountRev"],a["revision"])
    old=store.take_preview(db,scope,"order",args["previewId"])
    before=old["terms"]
    if before["symbol"] not in marks:
        raise LabError("报价已失效。","STALE_QUOTE")
    q=marks[before["symbol"]]
    now=_terms(dm,a,q,old["args"],pm,ts)
    if before.keys()!=now.keys() or any(v!=now[k] for k,v in before.items() if k!="quoteTime"):
        raise LabError("报价、汇率或账户有变化，请重新预览。","PREVIEW_EXPIRED")
    o=dict(now,scope=scope,orderId=uuid4().hex,orderRev=0,state="open",filledUnits=0,
           createdAt=desk.stamp() if scope=="account" else q.get("quoteAt",q["day"]),createdEpoch=ts,origin=origin,
           automatic=False)
    if scope!="account":
        o["execution"]="replay"
    if now["type"]=="market":
        if scope!="account":
            # In a historical scenario an instruction is only eligible on the
            # next event. The recorded last price is an estimate, not a fill.
            day,expires=active_day(q["market"],ts)
            o.update(limit=str(q["local"]*1.0015),expires=expires,day=day)
            if o["side"]=="buy" and freeze_cost(o["limit"],o["rate"],o["units"])>available(a):
                raise LabError("可用资金不足以覆盖下一事件市价的估计占用。")
            _write(db,a,o,"等待下一有效事件")
        else:
            _log_fill(db,a,o,q,o["units"],o["orderId"],"手动模拟市价")
            o["state"]="filled"
            _write(db,a,o,"已按有效参考价模拟成交")
    else:
        _write(db,a,o,"当日有效，等待符合限价的有效行情")
    return {**o,**money(a)}


def queue_replay(db,a,scope,q,qty,side,decision,doc,ts,reason):
    """A minute signal may only request an order for a following executable event."""
    if scope=="account":
        raise LabError("历史模拟不能写入日常账户。")
    day,expiry=active_day(q["market"],ts)
    if day!=q["day"]:
        return False
    estimate=str(round(q["local"]*(1+desk.SLIP/desk.SCALE),9))
    if side=="buy" and freeze_cost(estimate,q["rate"],qty)>available(a):
        qty-=q["step"]
    if qty<=0:
        return False
    order=dict(scope=scope,orderId=uuid4().hex,orderRev=0,state="open",filledUnits=0,
        symbol=q["symbol"],name=q["name"],currency=q["currency"],limit=estimate,units=qty,rate=q["rate"],
        type="market",createdAt=q["quoteAt"],createdEpoch=ts,day=day,expires=expiry,side=side,
        execution="replay",origin="演练策略",automatic=True,decisionId=decision,mode=doc["rules"]["template"],
        strategyVersion=doc["version"],strategyId=doc["strategyId"],signalReason=reason)
    _write(db,a,order,"等待下一有效分钟")
    return True


def match(db,dm,a,scope,q,quantity,event_id,ts,pm=None,*,previous_epoch=None):
    """Consume a *single event's* capacity in FIFO order; never use cumulative volume."""
    symbol=q["symbol"]
    if not any(v["symbol"]==symbol for v in a.get("holds",{}).values()):
        return []
    if scope=="account":
        from .practice_realtime import acceptable_time
        if not q.get("live") or not acceptable_time(ts,q.get("quoteEpoch",0)):
            return []
    slot=f"print:{symbol}:{q['day']}:{event_id}"
    if not db.execute("INSERT OR IGNORE INTO execution_slot VALUES(?,?,?)",(scope,slot,"[]")).rowcount:
        return []
    rows=[]
    for o in open_orders(db,scope,symbol):
        if ts>o["expires"] or (ts==o["expires"] and scope=="account"):
            o["state"]="expired"
            _write(db,a,o,"交易日结束，释放余量")
            continue
        if o["day"]!=q["day"] or ts<=o["createdEpoch"]:
            continue
        if q.get("live") and q.get("quoteEpoch",0)<o["createdEpoch"]:
            continue
        if previous_epoch is not None and previous_epoch<o["createdEpoch"]:
            continue
        qty=max(0,int(quantity))//q["step"]*q["step"]
        if o["type"]=="limit":
            price=Decimal(str(q["local"]))*(desk.SCALE+(desk.SLIP if o["side"]=="buy" else -desk.SLIP))/desk.SCALE
            if (o["side"]=="buy" and price>Decimal(o["limit"])) or (
                    o["side"]=="sell" and price<Decimal(o["limit"])):
                continue
        if o["side"]=="buy" and desk.buy_rule(q,dm,pm if pm is not None else sync.premiums(db)):
            o["state"]="cancelled"
            _write(db,a,o,"溢价超限或待核验，撤销余量")
            continue
        if o["side"]=="buy" and o.get("automatic"):
            from .strategy_model import group_held
            if group_held(a,q):
                o["state"]="cancelled"
                _write(db,a,o,"同源持仓尚未退出，撤销自动买入")
                continue
        a["holds"].pop(o["orderId"])
        n=min(qty,o["remaining"])
        if o["side"]=="buy":
            n=min(n,desk.affordable(q,available(a)))
        if n:
            rows.append(_log_fill(db,a,o,q,n,str(event_id),o.get("signalReason") or
                                 ("模拟限价成交" if o["type"]=="limit" else "模拟市价成交")))
            quantity-=n
        left=o["units"]-o["filledUnits"]
        o["rate"]=q["rate"]
        if not left:
            o["state"]="filled"
            reason="全部成交"
        elif o["type"]=="market" or (o["side"]=="buy" and freeze_cost(o["limit"],q["rate"],left)>available(a)):
            o["state"]="cancelled"
            reason="可成交量或剩余可用资金不足，撤销余量"
        elif n:
            o["state"]="partial"
            reason="部分成交，继续冻结余量"
        else:
            a["holds"][o["orderId"]]=dict(symbol=symbol,cash=o["frozenMicros"],
                                           units=o["remaining"] if o["side"]=="sell" else 0)
            continue
        _write(db,a,o,reason)
    return rows


def book_legacy(db,item,scope="account"):
    """Journal an already booked ticket. Never charge it twice."""
    order_id=item.get("orderId") or uuid4().hex
    fill_id=item.get("fillId") or uuid4().hex
    item.update(orderId=order_id,fillId=fill_id)
    n=round(item["qty"]*1000)
    record=dict(orderId=order_id,scope=scope,orderRev=1,symbol=item["symbol"],name=item["name"],
                type="market",state="filled",status="已成交",side=item["side"],day=item["day"],
                units=n,filledUnits=n,filledQty=n/1000,qty=n/1000,remaining=0,
                limit=None,frozenMicros=0,frozenQty=0,createdAt=item["time"],
                origin=item.get("origin","自动交易"),automatic=bool(item.get("automatic")),
                strategyVersion=item.get("strategyVersion"),decisionId=item.get("decisionId"),
                lastFill=item,reason=item["why"],currency=item["currency"])
    db.execute("INSERT INTO orders VALUES(?,?,?,?,?,?,?,?)",
               (order_id,scope,item["symbol"],"filled",item["day"],record["origin"],item.get("decisionId"),dump(record)))
    db.execute("INSERT INTO order_event(order_id,revision,record) VALUES(?,?,?)",
               (order_id,1,dump(dict(time=item["time"],state="filled",reason=item["why"],filled=n/1000))))
    db.execute("INSERT INTO fills VALUES(?,?,?,?,?)",(fill_id,order_id,scope,fill_id,dump(item)))
    store.bump(db)
    return order_id


def history(db,scope,args,*,fills=False):
    check_fields(args,(),("symbol","day","orderId","decisionId","state","source","before","limit"))
    count=store.integer(args.get("limit",50),1,200)
    where=["o.scope=?"]
    params=[scope]
    for key,col in (("symbol","symbol"),("day","day"),("orderId","id"),("state","state"),("decisionId","decision_id")):
        if args.get(key):
            where.append("o."+col+"=?")
            params.append(args[key])
    if args.get("source"):
        if args["source"] not in ("manual","auto"):
            raise LabError("请选择手动或量化来源。",field="source")
        where.append("json_extract(o.record,'$.automatic')=?")
        params.append(int(args["source"]=="auto"))
    query=("SELECT f.rowid,f.record FROM fills f JOIN orders o ON f.order_id=o.id AND f.scope=o.scope"
           if fills else "SELECT o.rowid,o.record FROM orders o")
    primary="f.rowid" if fills else "o.rowid"
    if args.get("before"):
        where.append(primary+"<?")
        params.append(store.integer(args["before"],1,2**53))
    result=db.execute(query+" WHERE "+" AND ".join(where)+" ORDER BY "+primary+" DESC LIMIT ?",
                      (*params,count+1)).fetchall()
    items=[json.loads(s) for _,s in result[:count]]
    if not fills and args.get("orderId") and items:
        items[0]["events"]=[json.loads(x[0]) for x in db.execute(
            "SELECT record FROM order_event WHERE order_id=? ORDER BY seq",(args["orderId"],))]
        from .ledger_analysis import analyze
        items[0]["fills"]=analyze(db,None,scope,order=args["orderId"])
    return dict(items=items,before=result[count-1][0] if len(result)>count else None)


def attribution(db,a,scope,marks=None):
    from .ledger_analysis import analyze
    return {**analyze(db,a,scope,marks=marks),**money(a)}
