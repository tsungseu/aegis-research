"""Intraday fills against the existing micro-dollar ledger. No broker order API."""
from __future__ import annotations

from .practice import (USD, SCALE, affordable, buy_rule, commit_batch, fingerprint, portion,
                       price, record_live, trade, usd, valuation)
from .practice_strategy import MODES, guard
from .practice_realtime import acceptable_time, blocked, regular, validated, venue
from .lab_store import available
from .order_bookkeeping import authorized_quantity


def levels(h, protection, model):
    """Use the inclusive buy cost and a high-water mark owned by this lot."""
    units = h["units"]
    avg = portion(h["cost"],1000,units)
    peak = max(h.get("liveHigh",0), price(h["quote"]) if h["quote"].get("live") else 0)
    stop = portion(avg,SCALE-protection["stopBps"],SCALE)
    take = portion(avg,SCALE+protection["takeBps"],SCALE)
    why = "固定止损"
    if protection["trailBps"] and peak:
        trail = portion(peak,SCALE-protection["trailBps"],SCALE)
        if trail > stop:
            stop,why = trail,"移动止损"
    q = h["quote"]
    if q["kind"]=="stock":
        line = max(portion(avg,88,100),portion(peak,82,100))
        if line>stop:
            stop,why = line,"个股风控止损"
    ratio = model["lines"].get(q["symbol"])
    if ratio and q.get("prev"):
        line = round(q["prev"]*q["rate"]*ratio*USD)
        if line>stop:
            stop,why = line,"吊灯止损"
    return take,stop,why


def _reason(h, q, cfg, model, premiums, options):
    take,stop,name = levels(h,cfg["protection"],model)
    px=price(q)
    premium=premiums.get(q["symbol"])
    if q.get("premium") and premium is not None and premium>options["qdii_force_sell_premium"]+1e-12:
        return "高溢价强平"
    if px<=stop:
        return name
    if px>=take:
        return "固定止盈"
    return ""


def _targets(account, model, cfg, day, nav, options):
    # Limit each sleeve independently. A liquidation remains active while a
    # venue is closed, so the next valid quote can still close that position.
    mode=cfg["mode"]
    sleeves=("stocks","etf") if mode=="mixed" else (mode,)
    caps={}
    force={}
    for sleeve in sleeves:
        tier,msg,changed,_ = guard(account,model["days"],nav,sleeve,options)
        if changed and tier==0:
            account["risk"][sleeve] = {"reset":True,"peak":nav}
        if changed and tier==2:
            account["risk"][sleeve]={"pending":True}
        if account["risk"].get(sleeve,{}).get("pending"):
            tier,msg=2,"组合清仓待完成"
        caps[sleeve] = (1.,.5,0.)[tier]
        if tier==2:
            for s,h in account["holdings"].items():
                if mode!="mixed" or (h["quote"]["kind"]=="stock")==(sleeve=="stocks"):
                    force[s]="组合清仓 · "+msg
    def scope(s):
        if mode!="mixed":
            return mode
        return "stocks" if model["marks"][s]["kind"]=="stock" else "etf"
    targets={s:f*caps[scope(s)] for s,f in (model["weights"] or {}).items() if caps[scope(s)]>0}
    return targets,force,caps


def _sale_or_purchase(account,q,n,side,reason):
    entry=trade(account,q,n,side,reason)
    entry.update(quoteAt=q["quoteAt"], quoteSource="富途 OpenD")
    if side=="buy":
        h=account["holdings"][q["symbol"]]
        h["liveHigh"]=max(h.get("liveHigh",0),price(q))
    return entry


def _reduce(account, cache, caps, dm, mode,authorize):
    """Apply the ETF drawdown ceiling even during an already completed rotation slot."""
    sleeve="etf" if mode=="mixed" else mode
    if sleeve=="stocks" or caps.get(sleeve)!=.5:
        return []
    defensive=dm.cfg["defensive_asset"]["symbol"] if mode=="global" else None
    risk={s:h for s,h in account["holdings"].items() if s!=defensive
          and (mode!="mixed" or h["quote"]["kind"]=="etf")}
    nav,_=valuation(account,{})
    value={s:portion(price(h["quote"]),h["units"],1000) for s,h in risk.items()}
    total=sum(value.values())
    ceiling=nav//(4 if mode=="mixed" else 2)
    if total<=ceiling:
        return []
    orders=[]
    for s,h in risk.items():
        if s not in cache:
            continue
        q=cache[s]
        # Round the remaining position down including the simulated trading costs.
        remain=affordable(q,ceiling*value[s]//total)
        if h["units"]>remain:
            n=authorize(s,h["units"]-remain,True)
            if n:
                orders.append(_sale_or_purchase(account,q,n,"sell","组合回撤减仓"))
    return orders


def _fill(db, dm, cfg, account, model, orders, label, day,decision=None):
    from .practice_auto import _event
    intent={"mode":cfg["mode"],"scope":"all"}
    ticket=fingerprint(dict(opened=account["opened"],epoch=cfg["epoch"],revision=account["revision"],
                            day=day,orders=orders,execution="live"))
    quote=dict(orders=orders,source=cfg.get("title") or MODES[cfg["mode"]],ticket=ticket,decisionId=decision,
               before=usd(account["cash"]-sum(round(x["delta"]*USD) for x in orders)),after=usd(account["cash"]))
    if not decision:
        quote["audit"]=dict(day=day,strategyId=cfg.get("strategyId",cfg["mode"]),version=cfg.get("version",0),
            candidates=[dict(symbol=o["symbol"],result="保护退出",reason=o["why"],price=o["reference"],
                             source=o["quoteSource"],day=day,quoteAt=o["quoteAt"],facts=o.get("protectionFacts",[]))
                        for o in orders])
    commit_batch(db,dm,{},model["frame"],quote,account,intent,"自动交易",
                 automatic=dict(execution="live",trigger=label,signalDay=day,minutes=cfg["minutes"],
                                strategyId=cfg.get("strategyId",cfg["mode"]),strategyVersion=cfg.get("version",0),
                                epoch=cfg["epoch"]))
    buys=sum(o["side"]=="buy" for o in orders)
    sells=len(orders)-buys
    notes=[f"{o['symbol']} {o['label']} {o['qty']:g} 股 · ${o['reference']:g} · {o['why']}" for o in orders]
    _event(cfg,label,f"买入 {buys} 笔 · 卖出 {sells} 笔",day=day,buys=buys,sells=sells,notes=notes)


def _entry_block(q, model, premiums, dm):
    rule=buy_rule(q,dm,premiums)
    if rule:
        return rule
    if q["local"] < q["prev"]:
        return "等待回到昨收以上"
    ratio=model["lines"].get(q["symbol"])
    if ratio and q["local"]<=q["prev"]*ratio:
        return "低于吊灯止损线"
    return ""


def process(db,dm,cfg,account,stream,model,feed,now):
    """Process quotes in delivery order. Snapshot, fills, stop locks and checkpoint commit atomically."""
    from . import practice_sync as sync
    from . import practice_tape
    from .practice import actions
    from .strategy_model import group_held
    now_s=now.timestamp()
    premiums=sync.premiums(db)
    options=dm.cfg["strategy"]
    held=account["holdings"]
    original=fingerprint(account)
    if model["day"] and any(h.get("through","")<model["day"] for h in held.values()):
        actions(db,account,model["frame"])
    symbols=set(held)|set(model["weights"] or {})|set(stream.get("watch",[]))
    by_code={venue(s):s for s in symbols if venue(s)}
    cache=stream["cache"]
    errors={}
    def authorize(s,n,risk=False):
        count=authorized_quantity(db,account,"account",s,n,cfg.get("policy","manual_first"),risk=risk)
        if count<n:
            errors[s]="手动委托冻结，风险待退出" if risk else "与手动委托冲突，暂停此标的调仓"
        return count
    samples={}
    stopped={}
    if stream.get("generation")!=feed["generation"] or not feed["connected"]:
        cache.clear()
    stream["generation"]=feed["generation"]
    for s,q in list(cache.items()):
        code=venue(s)
        why=blocked(code,feed,now)
        if s not in symbols or why or not acceptable_time(now_s,q["quoteEpoch"]):
            cache.pop(s,None)
            errors[s]=why or "行情已过期"
    if not feed["connected"]:
        stream.update(rows=[],connected=False,phase="offline",message=feed["message"])
        return []
    for code,raw,initial in feed["quotes"]:
        s=by_code.get(code)
        if not s:
            continue
        h=held.get(s)
        meta=model["marks"].get(s) or (h or {}).get("quote")
        if not meta:
            continue
        q,error=validated(s,code,raw,meta,model["rates"],feed,now)
        if not q:
            cache.pop(s,None)
            errors[s]=error
            continue
        last=stream["seen"].get(s)
        rank=[q["quoteEpoch"],q["quoteVolume"]]
        if last and rank<=last:
            continue
        if h and q["day"]<h["quote"]["day"]:
            errors[s]="持仓日期晚于报价"
            cache.pop(s,None)
            continue
        # An overnight corporate action can otherwise look like a stop. Require
        # a restated reference close before trading through that discrepancy.
        if (meta["day"]<q["day"] and meta.get("local") and
                abs(q["prev"]/meta["local"]-1)>.20):
            errors[s]="昨收差异异常，等待核对公司行动"
            cache.pop(s,None)
            continue
        stream["seen"][s]=rank
        practice_tape.observe(db,samples,q,cache.get(s))
        cache[s]=q
        errors.pop(s,None)
        if h:
            h["quote"]=q
            h["liveHigh"]=max(h.get("liveHigh",0),price(q))
            reason=_reason(h,q,cfg,model,premiums,options)
            if reason:
                stopped.setdefault(s,(q,reason,levels(h,cfg["protection"],model)))
            nav,_=valuation(account,{})
            account["peak"]=max(account["peak"],nav)
            for g in account["risk"].values():
                if g.get("reset"):
                    g["peak"]=max(g["peak"],nav)
    practice_tape.append(db,samples)
    orders=[]
    day=max((q["day"] for q in cache.values()),default=model["day"])
    nav,_=valuation(account,{})
    targets,force,caps=_targets(account,model,cfg,day,nav,options) if cache else ({},{},{})
    # A premium or a portfolio-level break may arrive independently of a new price.
    for s,h in held.items():
        if s not in cache:
            continue
        reason=force.get(s) or _reason(h,cache[s],cfg,model,premiums,options)
        if reason:
            stopped.setdefault(s,(cache[s],reason,levels(h,cfg["protection"],model)))
    # Stops are independent of rotation slots, a missing peer quote or a signal refresh.
    unresolved=stream.setdefault("pendingExit",{})
    for s in list(unresolved):
        if s not in held:
            unresolved.pop(s)
        elif s in cache:
            stopped.setdefault(s,(cache[s],unresolved[s],levels(held[s],cfg["protection"],model)))
    for s,(q,why,trigger_levels) in stopped.items():
        if s not in cache or s not in held:
            continue
        n=authorize(s,held[s]["units"],True)
        h=held[s]
        take,stop,line=trigger_levels
        if n:
            order=_sale_or_purchase(account,q,n,"sell",why)
            order["protectionFacts"]=[dict(ruleId=line,observed=q["price"],threshold=usd(stop),op="lte",
                                           status="触发" if price(q)<=stop else "未触发"),
                                      dict(ruleId="止盈",observed=q["price"],threshold=usd(take),op="gte",
                                           status="触发" if price(q)>=take else "未触发")]
            if q.get("premium"):
                order["protectionFacts"].append(dict(ruleId="溢价强平",observed=premiums.get(s),op="gt",
                    threshold=options["qdii_force_sell_premium"],status="触发" if "溢价" in why else "未触发"))
            orders.append(order)
        if s in held:
            unresolved[s]=why
        else:
            unresolved.pop(s,None)
        stream["locks"][s]=q["day"]
    for sleeve,guard_state in list(account["risk"].items()):
        if guard_state.get("pending") and not any(
                cfg["mode"]!="mixed" or (h["quote"]["kind"]=="stock")==(sleeve=="stocks") for h in held.values()):
            account["risk"][sleeve]={"date":day}
    reduced=_reduce(account,cache,caps,dm,cfg["mode"],authorize)
    orders.extend(reduced)
    if orders:
        _fill(db,dm,cfg,account,model,orders,"盘中风控",day)
    pending=[]
    fills=[]
    slot=int(now_s//(60*cfg["minutes"]))
    key=f"{cfg['minutes']}:{slot}"
    for order in reduced:
        stream["slots"][order["symbol"]]=key
    if model["weights"] is not None and not orders and not unresolved:
        nav,_=valuation(account,{})
        for s in sorted(set(targets)|set(held)):
            if s in model.get("keep",()) and s not in model["exits"]:
                continue
            if s not in cache:
                continue
            q=cache[s]
            if stream["locks"].get(s,"")>=q["day"]:
                errors[s]="今日已退出，暂停回补"
                continue
            if stream["slots"].get(s)==key:
                continue
            weight=targets.get(s,0)
            desired=affordable(q,round(nav*weight))
            current=held[s]["units"] if s in held else 0
            delta=desired-current
            if delta<0:
                why=model["exits"].get(s,"下调目标仓位" if weight else "移出本次组合")
                if not desired or portion(price(q),-delta,1000)>=USD:
                    n=authorize(s,-delta,s in model["exits"] and "止损" in why)
                    if n:
                        fills.append(_sale_or_purchase(account,q,n,"sell",why))
                stream["slots"][s]=key
            elif delta>0:
                reason=_entry_block(q,model,premiums,dm)
                if reason:
                    errors[s]=reason
                else:
                    pending.append((s,delta))
            else:
                stream["slots"][s]=key
        # Never fund a buy with an assumed sale or stale valuation from another
        # open position. Closed foreign venues retain their last valuation.
        missing=any(s not in cache and (not venue(s) or regular(venue(s),now,feed["markets"]))
                    for s in held)
        for s,delta in pending:
            if missing:
                errors[s]="等待持仓报价"
                continue
            q=cache[s]
            if peer:=group_held(account,q):
                errors[s]="同源持仓 "+peer+" 尚未退出"
                continue
            n=min(authorize(s,delta),affordable(q,available(account)))
            if n>0 and portion(price(q),n,1000)>=USD:
                why=model["reasons"].get(s,"策略目标")+" · 盘中不低于昨收"
                fills.append(_sale_or_purchase(account,q,n,"buy",why))
                stream["slots"][s]=key
            elif not n:
                errors[s]="可用现金不足一个交易单位"
            else:
                stream["slots"][s]=key
        decision=None
        if cache and model.get("candidates"):
            from .decision_log import record
            doc=model.get("doc",{})
            filled={o["symbol"]:"已退出" if o["side"]=="sell" and o["symbol"] not in held else "已成交" for o in fills}
            detail=[dict(x,execution=filled.get(x["symbol"]) or errors.get(x["symbol"])
                       or ("入选未下单" if x.get("weight") else "未下单"),
                       livePrice=cache.get(x["symbol"],{}).get("price"),
                       liveAt=cache.get(x["symbol"],{}).get("quoteAt")) for x in model["candidates"]]
            decision=record(db,"account",f'live:{cfg["epoch"]}:{key}',day,"rotation",
                cfg.get("strategyId",cfg["mode"]),cfg.get("version",0),detail,pool=doc.get("pool"),
                settings=doc.get("rules",cfg["protection"]),snapshot=model.get("snapshot"),
                trigger="盘中调仓",source=cfg.get("title",MODES[cfg["mode"]]),signalDay=model["day"],
                riskAfter=account["risk"],cashBefore=usd(account["cash"]-sum(round(x["delta"]*USD) for x in fills)),
                cashAfter=usd(account["cash"]))
        if fills:
            _fill(db,dm,cfg,account,model,fills,"盘中调仓",day,decision)
    rows=[]
    for s in sorted(symbols,key=lambda sym:(sym not in held,sym)):
        q=cache.get(s)
        h=held.get(s)
        code=venue(s)
        reason=errors.get(s) or blocked(code,feed,now)
        if not reason and stream["locks"].get(s) and q and stream["locks"][s]>=q["day"]:
            reason="今日已退出，暂停回补"
        if not reason and not q:
            reason="等待有效报价"
        row=dict(symbol=s,price=q["price"] if q else None,quoteAt=q["quoteAt"] if q else "",
                 qty=h["units"]/1000 if h else 0,eligible=bool(q),reason=reason,
                 role="持仓" if h else "候选" if s in (model["weights"] or {}) else "关注")
        if h:
            take,stop,why=levels(h,cfg["protection"],model)
            row.update(take=usd(take),stop=usd(stop),stopType=why,
                       high=usd(h.get("liveHigh",0)) or None)
        rows.append(row)
    n=sum(bool(v["eligible"]) for v in rows)
    if model["error"]:
        phase,message="waiting",model["error"]+"，仅监控可用持仓"
    elif not rows:
        phase,message="standby","策略当前没有入选标的，保留现金"
    elif n:
        phase="live" if n==len(rows) else "partial"
        message=f"有效报价 {n}/{len(rows)} · 逐次检查止盈止损"
    else:
        phase,message="waiting",rows[0]["reason"] or "等待实时行情"
    stream.update(rows=rows,connected=True,phase=phase,message=message,
                  signalDay=model["day"],nextSlot=int((slot+1)*cfg["minutes"]*60))
    if not fills and not orders and original!=fingerprint(account):
        record_live(db,account)
    return orders+fills
