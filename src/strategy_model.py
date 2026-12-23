"""The rule evaluator is shared by previews, live grants, replay and historical jobs."""
from __future__ import annotations

import math
from copy import deepcopy
import numpy as np
import pandas as pd

from . import practice as desk
from . import practice_strategy as legacy
from .lab_store import LabError, available, sellable, digest
from .practice_quotes import _price_file, GROUPS, FUNDS
from .strategy_catalog import FIELDS, OPS
from .strategy_engine import QuantEngine


def warmup(r,kind):
    needed=max(21,r["rank"]["window"],r["exit"]["atrDays"],20+r["exit"]["maBreakDays"]-1)
    used=str(r["where"])+r["rank"]["field"]
    if (kind=="stock" and r["baseFilter"]) or "stock_score" in used or "return_60d" in used:
        needed=max(needed,61)
    if "ma50" in used:
        needed=max(50,needed)
    return needed


def indicators(bars,r):
    """One row per completed, trading session. Raw price levels execute, adjusted levels signal."""
    d=bars.sort_values("day")
    if "suspended" in d:
        d=d[~d.suspended]
    d=d.drop_duplicates("day",keep="last").reset_index(drop=True)
    p=d.adj.astype(float)
    v=d.volume.astype(float)
    fx=d.get("cny",1.) if r["currency"]=="CNY" else 1.
    p=p*fx
    factor=p/d.close
    hi=d.high*factor
    lo=d.low*factor
    ma=p.rolling(20).mean()
    true=pd.concat([hi-lo,(hi-p.shift()).abs(),(lo-p.shift()).abs()],axis=1).max(axis=1)
    atr=true.rolling(r["exit"]["atrDays"]).mean()
    vol=np.log(p/p.shift()).rolling(20).std()*np.sqrt(252)
    ratio=v.rolling(5).mean()/v.rolling(20).mean().replace(0,np.nan)
    stock=(.5*np.log(p/p.shift(20))+.3*np.log(p/p.shift(60))+.2*np.log(p/p.shift(5))
           +.05*np.log(ratio.clip(lower=1e-10)).clip(-1,1))
    valid=p.notna() & (p>0)
    score=QuantEngine._scores(p.where(valid,1.).to_numpy(),r["rank"]["window"])
    score[valid.rolling(r["rank"]["window"]).sum().fillna(0).to_numpy()!=r["rank"]["window"]]=np.nan
    metrics=pd.DataFrame(dict(day=d.day,close=p,raw=d.close,ma20=ma,ma50=p.rolling(50).mean(),
        below=(p<ma).rolling(r["exit"]["maBreakDays"]).min(),high20=p.rolling(20).max(),
        return_1d=p/p.shift()-1,return_5d=p/p.shift(5)-1,return_20d=p/p.shift(20)-1,
        return_60d=p/p.shift(60)-1,volume_ratio=ratio,turnover=(v*d.close).rolling(20).median(),
        vol20=vol,stock_score=stock,log_momentum_r2=score,atr=atr,volume=v,
        stop=hi.rolling(20).max()-float(r["exit"]["atrFactor"])*atr,
        premium=d.get("premium",np.nan)))
    return metrics.replace([np.inf,-np.inf],np.nan)


def clean(record):
    return {k:(None if pd.isna(v) else float(v) if isinstance(v,(float,int,np.number)) else v)
            for k,v in record.items()}


def evaluate(node,obs,trail):
    for group in ("all","any"):
        if group in node:
            result=[evaluate(x,obs,trail) for x in node[group]]
            return (all if group=="all" else any)(result)
    k=node["field"]
    threshold=(obs.get(node["ref"]) if "ref" in node else node["valueBp"]/10000 if "valueBp" in node else node["value"])
    actual=obs.get(k)
    passed=actual is not None and threshold is not None and OPS[node["op"]](actual,threshold)
    trail.append(dict(ruleId=k,label=FIELDS[k][0],op=node["op"],observed=actual,threshold=threshold,
                      ref=node.get("ref"),status=("依据不足" if actual is None or threshold is None else
                          "通过" if passed else "未通过")))
    return passed


def eligible(mode,q):
    if not q:
        return False
    if mode=="global":
        return q["kind"]=="etf" and q["market"] in ("CN","US","HK")
    return q["market"]=="US" and (mode=="mixed" or q["kind"]==("stock" if mode=="stocks" else "etf"))


def sleeve(mode,q):
    return ("stocks" if q.get("kind")=="stock" else "etf") if mode=="mixed" else mode


def group_key(q):
    s=q["symbol"]
    return q.get("group") or GROUPS.get(s) or FUNDS.get(s,[None,s])[1] or s


def group_held(a,q):
    """Re-check after sales. A closed market or frozen sell may have kept a peer."""
    return next((s for s,p in a["holdings"].items() if s!=q["symbol"]
                 and p["quote"]["kind"]==q["kind"] and group_key(p["quote"])==group_key(q)),None)


def stop_reason(q,f,p,pm,opt):
    if q.get("premium") and pm is not None and pm>opt["qdii_force_sell_premium"]+1.e-12:
        return "QDII 溢价强平"
    if q["kind"]=="stock":
        cost=p["cost"]/(1000*p["units"])
        if q["price"]<=cost*.88 or q["price"]<=max(cost,p.get("high",0))*.82:
            return "个股成本或高点止损"
    if f.get("below")==1:
        return "连续跌破 MA20"
    if q["kind"]!="stock" and f.get("stop") is not None and f.get("close") is not None and f["close"]<=f["stop"]:
        return "ATR 吊灯止损"
    return ""


def base(f,q,trail):
    stock=q["kind"]=="stock"
    def test(k,actual,op,v):
        ok=actual is not None and v is not None and OPS[op](actual,v)
        trail.append(dict(ruleId=k,observed=actual,op=op,threshold=v,
                          status="依据不足" if actual is None or v is None else "通过" if ok else "未通过"))
        return ok
    conditions=[test("MA20",f.get("close"),"gt",f.get("ma20"))]
    if stock:
        conditions.extend([test("股价",q["price"],"gte",5),test("MA50",f.get("ma20"),"gt",f.get("ma50")),
            test("年化波动下限",f.get("vol20"),"gte",.35),test("年化波动上限",f.get("vol20"),"lte",1.8),
            test("20日涨幅",f.get("return_20d"),"gte",.08),test("60日涨幅",f.get("return_60d"),"gt",0),
            test("距高点",f.get("close"),"gte",(f["high20"]*.8 if f.get("high20") else None)),
            test("单日涨幅",f.get("return_1d"),"lte",.35),test("成交额中位数",f.get("turnover"),"gte",25e6)])
    else:
        conditions.extend([test("动量",f.get("log_momentum_r2"),"gt",0),
                           test("吊灯线",f.get("close"),"gt",f.get("stop"))])
    return all(conditions)


def screen(dm,r,pool,marks,features,account,days,nav,pm,*,risk_only=False,blocked=()):
    """Pure evaluation. No ledger or data access. Missing group members never imply a liquidation."""
    mode=r["template"]
    held=account["holdings"]
    opt=dm.cfg["strategy"]
    alloc=r["allocate"]
    assets=("stocks","etf") if mode=="mixed" else (mode,)
    weights,exits,tiers,budgets,guards={},{},{},{},{}
    messages,events,rows,keep=[],[],[],set()
    results={t:[] for t in assets}
    for t in assets:
        budgets[t]=(alloc["stocksBp"]/10000 if t=="stocks" else 1-alloc["stocksBp"]/10000) if mode=="mixed" else 1.
        tier,msg,changed,dd=legacy.guard(account,days,nav,t,opt)
        tiers[t]=tier
        guards[t]=dict(tier=tier,drawdown=dd,reason=msg)
        if msg:
            messages.append(legacy.MODES[t]+" · "+msg)
        if changed:
            events.append(dict(mode=t,day=days[-1],tier=tier))
    for s,p in held.items():
        q=marks.get(s,p["quote"])
        t=sleeve(mode,q)
        reason=(guards[t]["reason"] if tiers[t]==2 else stop_reason(q,features.get(s,{}),p,pm.get(s),opt))
        if reason:
            exits[s]=reason
        elif s not in pool["members"] or not eligible(mode,q):
            keep.add(s)
    unlocked=bool(pool["members"]) and any(eligible(mode,marks.get(s)) for s in pool["members"])
    protective=risk_only or not unlocked
    if not unlocked:
        messages.append(pool.get("error") or "没有适用的候选标的，仅检查现有持仓风险。")
    for s in (list(held) if risk_only else pool["members"]):
        q=marks.get(s) or held.get(s,{}).get("quote") or {}
        f=dict(features.get(s,{}),premium=pm.get(s))
        t=sleeve(mode,q)
        g=group_key(q) if q else s
        facts=[]
        row=dict(symbol=s,name=q.get("name",s),group=g,kind=q.get("kind"),day=f.get("day") or q.get("day") or days[-1],currency=q.get("currency"),
            price=q.get("local"),rate=q.get("rate"),source=q.get("source","未取得"),score=None,rank=None,
            premium=pm.get(s),facts=facts,vol=f.get("vol20"),stop=f.get("stop"),held=s in held,
            quoteAt=q.get("quoteAt",q.get("day")),heldQty=held.get(s,{}).get("units",0)/1000,
            available=desk.usd(available(account)),signalCurrency=r["currency"],signalClose=f.get("close"),
            weight=0,groupCheck="未评估",result="依据不足",reason="行情、汇率或预热不足")
        rows.append(row)
        if s in exits:
            row.update(result="持仓止损",reason=exits[s])
            if tiers[t]==2:
                actual,op,line=guards[t]["drawdown"],"gte",.28 if t=="stocks" else opt["dd_clear_threshold"]
            elif "溢价" in exits[s]:
                actual,op,line=pm.get(s),"gt",opt["qdii_force_sell_premium"]
            elif "MA20" in exits[s]:
                actual,op,line=f.get("close"),"lt",f.get("ma20")
                row["reason"]=f"连续 {r['exit']['maBreakDays']} 日跌破 MA20"
            elif q["kind"]=="stock":
                cost=held[s]["cost"]/(1000*held[s]["units"])
                actual,op,line=q["price"],"lte",max(cost*.88,held[s].get("high",0)*.82)
            else:
                actual,op,line=f.get("close"),"lte",f.get("stop")
            facts.append(dict(ruleId=row["reason"],observed=actual,op=op,threshold=line,
                              status="继续保护" if tiers[t]==2 and actual<line else "触发"))
            continue
        if risk_only:
            row.update(result="持仓检查",reason="仅检查风险，未执行排名")
            continue
        if q and not eligible(mode,q):
            row.update(result="类型不符",reason="市场或证券类型不适用于该模板")
            continue
        if tiers[t]==2 or s in blocked:
            row.update(result="禁止新增",reason=guards[t]["reason"] if tiers[t]==2 else "当日保护退出，禁止自动买回")
            continue
        if q.get("premium"):
            v=pm.get(s)
            cap=opt["qdii_max_buy_premium"]
            facts.append(dict(ruleId="溢价上限",observed=v,op="lte",threshold=cap,
                             status="依据不足" if v is None else "通过" if v<=cap+1.e-12 else "未通过"))
            if v is None or v>cap+1.e-12:
                row.update(result="溢价待核验" if v is None else "溢价拦截",
                           reason="缺少有效参考净值，禁止新增" if v is None else f"{v:.2%} 超过 {cap:.2%}，禁止新增")
                if s in held:
                    keep.add(s)
                continue
        if not q or f.get("close") is None or f.get("vol20") is None or not f.get("volume"):
            if s in held:
                keep.add(s)
            continue
        if r["baseFilter"] and not base(f,q,facts):
            row.update(result="趋势过滤",reason="基础筛选未通过，展开查看实测值")
            if s in held and q["kind"]=="etf" and f.get("ma20") and f["close"]<=f["ma20"] and not f.get("below"):
                keep.add(s)
                row.update(reason="首次未站上 MA20，保留现有仓位并检查止损")
            continue
        if not evaluate(r["where"],f,facts):
            row.update(result="条件过滤",reason="自定义条件未通过")
            continue
        field=r["rank"]["field"]
        if t=="stocks" and mode=="mixed" and field=="log_momentum_r2" and alloc["method"]=="template":
            field="stock_score"
        score=f.get(field)
        if score is None:
            if s in held:
                keep.add(s)
            continue
        bonus=1+opt["swap_buffer_ratio"] if s in held and score>0 else 1.
        sc=score*bonus if r["rank"]["order"]=="desc" else score/bonus
        row.update(score=score,adjusted=sc,metric=field,result="排名落选",reason="未进入目标排名")
        results[t].append(row)
    for t,candidates in results.items():
        reverse=r["rank"]["order"]=="desc"
        for i,x in enumerate(sorted(candidates,key=lambda x:x["score"],reverse=reverse),1):
            x["rawRank"]=i
        selected=[]
        used={group_key(held[s]["quote"]) for s in keep
              if sleeve(mode,held[s]["quote"])==t}
        for i,x in enumerate(sorted(candidates,key=lambda x:x["adjusted"],reverse=reverse),1):
            x["rank"]=i
            if x["group"] in used:
                x.update(groupCheck="互斥",result="同源互斥",reason=x["group"]+" 已有保留持仓或入选证券")
            elif len(selected)<alloc["top"]:
                used.add(x["group"])
                selected.append(x)
                x.update(groupCheck="通过")
        method=alloc["method"]
        preset=t=="stocks" and method=="template"
        raw=[1. if method=="equal" else 1/max(.05,x["vol"]) for x in selected]
        for i,x in enumerate(selected):
            portion=([.60,.35][i] if i<2 else 0.) if preset else raw[i]/sum(raw)
            cap=.6 if preset and mode=="mixed" and alloc["capBp"]==5000 else alloc["capBp"]/10000
            w=min(portion,cap)*budgets[t]*(.5 if tiers[t]==1 else 1.)
            if w:
                x.update(result="入选",weight=math.floor(w*1e8)/1e8,reason=f"{legacy.MODES[t]} · 排名 {x['rank']}")
                weights[x["symbol"]]=x["weight"]
    return dict(weights=weights,exits=exits,keep=sorted(keep),guards=guards,budgets=budgets,
                messages=messages,events=events,candidates=rows,riskOnly=protective,pool=pool)

def latest(dm,doc,marks,frame,rates,account,cutoff=None):
    """Use the unfilled venue series for each security. FX observations never come from a later day."""
    r=doc["rules"]
    symbols=set(doc["pool"]["members"])|account["holdings"].keys()
    us={s:d for s,d in frame[frame.symbol.isin(symbols)].groupby("symbol",sort=False)}
    result={}
    for s in symbols:
        q=marks.get(s)
        if not q:
            continue
        if s in us and q["source"]!="本地 ETF 日线":
            bars=us[s].copy()
        else:
            path=dm._parquet_path(s)
            if not path.exists():
                continue
            bars=_price_file(path).copy()
            spec=next((x for x in dm.all_assets if x["symbol"]==s),{})
            for k in ("open","high","low","close","adj"):
                if k in bars:
                    bars[k]*=float(spec.get("price_scale",1))
        bars["date"]=pd.to_datetime(bars.date)
        bars=bars[bars.date<=pd.Timestamp(cutoff or q["day"])].sort_values("date").copy()
        if not len(bars):
            continue
        bars["day"]=bars.date.dt.strftime("%Y-%m-%d")
        if "volume" not in bars:
            bars["volume"]=0
        if "adj" not in bars:
            bars["adj"]=bars["close"]
        if r["currency"]=="CNY" and q["currency"]!="CNY":
            fx=rates.get(q["currency"])
            if fx is None or not len(fx):
                continue
            bars["cny"]=fx.reindex(pd.DatetimeIndex(bars.date),method="ffill",tolerance=pd.Timedelta(days=10)).to_numpy()
        last=clean(indicators(bars,r).iloc[-1].to_dict())
        if last["day"]<=q["day"]:
            result[s]=last
        p=account["holdings"].get(s)
        if p:
            peak=bars.loc[bars.day>=p["since"],"close"].max()
            if pd.notna(peak):
                p["high"]=max(p.get("high",0),float(peak)*q["rate"])
    return result


def goals(r,model,account,marks,nav):
    """Targets are units, not signed quantities. Size after fees, then sell before buying."""
    held=account["holdings"]
    targets={s:p["units"] for s,p in held.items() if model["riskOnly"] or s in model["keep"]}
    if not model["riskOnly"]:
        for s,w in model["weights"].items():
            if s in marks:
                targets[s]=desk.affordable(marks[s],round(nav*w))
    for s in model["exits"]:
        targets[s]=0
    for t,guard in model["guards"].items():
        if guard["tier"]!=1:
            continue
        active=[s for s in targets if s in marks and sleeve(r["template"],marks[s])==t and targets[s]]
        scale=sum(desk.portion(desk.price(marks[s]),targets[s],1000) for s in active)
        cap=round(nav*model["budgets"][t]*.5)
        if scale>cap:
            for s in active:
                step=marks[s]["step"]
                targets[s]=targets[s]*cap//scale//step*step
    return {s:n for s,n in targets.items()}|{s:0 for s in held if s not in targets}


def settle_guards(r,model,a,nav,notes):
    for e in model["events"]:
        if e["tier"]==2:
            if any(sleeve(r["template"],p["quote"])==e["mode"] for p in a["holdings"].values()):
                notes.append("仍有风险持仓待退出，冷静期尚未开始")
                a["risk"][e["mode"]]={"pending":True}
            else:
                a["risk"][e["mode"]]=dict(date=e["day"])
        elif e["tier"]==0:
            a["risk"][e["mode"]]=dict(reset=True,peak=nav)


def batch(dm,doc,initial,marks,frame,rates,pm,*,db=None,policy="risk_first",risk_only=False,
          prepared=None,days=None,scope="account",blocked=(),slot=None,execute=True):
    from .order_bookkeeping import authorized_quantity
    a=deepcopy(initial)
    r=doc["rules"]
    nav,rows=desk.valuation(a,marks)
    if days is None:
        days=sorted({str(pd.Timestamp(d).date()) for d in frame.date.unique()})
    if not days:
        raise LabError("尚无完整日线可供筛选。","COVERAGE_GAP")
    if prepared is None:
        prepared=latest(dm,doc,marks,frame,rates,a)
    model=screen(dm,r,doc["pool"],marks,prepared,a,days,nav,pm,risk_only=risk_only,blocked=blocked)
    desired=goals(r,model,a,marks,nav)
    notes=model["messages"].copy()
    reasons={row["symbol"]:row for row in model["candidates"]}
    orders=[]
    targets=[]
    changes=[]
    for s,n in desired.items():
        current=a["holdings"].get(s,{}).get("units",0)
        if s in reasons:
            reasons[s]["targetQty"]=n/1000
        if s not in marks:
            notes.append(s+" 缺少可用报价，等待恢复")
            if s in reasons:
                reasons[s]["execution"]="暂缓 · 缺少可用报价"
            continue
        q=marks[s]
        why=model["exits"].get(s) or reasons.get(s,{}).get("reason") or "调至目标仓位"
        if s in model["weights"]:
            w=model["weights"][s]
            targets.append(dict(symbol=s,name=q["name"],weight=w,budget=desk.usd(round(nav*w)),qty=n/1000,day=q["day"],why=why))
            if not n:
                notes.append(s+" 预算不足最小交易单位")
                reasons[s]["execution"]="入选未下单 · 预算不足最小交易单位"
            elif n==current:
                reasons[s]["execution"]="入选 · 无需调仓"
        if current!=n:
            changes.append((n>current,s,abs(n-current),why))
    for buying,s,n,why in sorted(changes,key=lambda x:x[0]):
        q=marks[s]
        row=reasons.get(s,{})
        forced=not buying and (s in model["exits"] or model["guards"][sleeve(r["template"],q)]["tier"]>0)
        if buying and (peer:=group_held(a,q)):
            row["execution"]="暂缓 · 同源持仓 "+peer+" 尚未退出"
            notes.append(s+" "+row["execution"])
            continue
        if db is not None and execute:
            count=authorized_quantity(db,a,scope,s,n,policy,risk=forced)
        else:
            count=n if not any(x["symbol"]==s for x in a.get("holds",{}).values()) else min(n,sellable(a,s)) if forced else 0
        if count<n:
            notes.append(s+(" 风控待退出，手动委托仍冻结剩余份额" if forced else " 手动委托未结束，暂缓调仓"))
            row["execution"]="风控待退出 · 仍有冻结份额" if forced else "暂缓 · 手动委托未结束"
            row["deferredQty"]=(n-count)/1000
        if buying:
            block=desk.buy_rule(q,dm,pm)
            if block:
                notes.append(s+" "+block)
                row["execution"]="暂缓 · "+block
                continue
            count=min(count,desk.affordable(q,available(a)))
            if count and -desk.cost(q,count,"buy")[-1]<desk.USD:
                count=0
            if not count and not row.get("execution"):
                row["execution"]="入选未下单 · 可用资金或交易金额不足"
            if n>count:
                row["deferredQty"]=(n-count)/1000
        if count and execute:
            orders.append(desk.trade(a,q,count,"buy" if buying else "sell",why))
    if execute:
        settle_guards(r,model,a,nav,notes)
    audit=dict(day=days[-1],strategyId=doc["strategyId"],version=doc["version"],pool=doc["pool"],settings=r,
               guards=model["guards"],policy=policy,
               snapshot=digest(prepared),riskBefore=initial["risk"],candidates=model["candidates"],slot=slot)
    quote=dict(source=doc["name"],revision=initial["revision"],before=desk.usd(initial["cash"]),after=desk.usd(a["cash"]),
        nav=desk.usd(nav),orders=orders,notes=notes,targets=targets,fees=desk.usd(a["fees"]-initial["fees"]),
        slip=desk.usd(a["slip"]-initial["slip"]),buys=sum(x["side"]=="buy" for x in orders),
        sells=sum(x["side"]=="sell" for x in orders),audit=audit,riskOnly=model["riskOnly"])
    quote["ticket"]=digest([initial["opened"],initial["revision"],initial.get("autoEpoch",0),quote])
    return quote,a


def trial(dm,account,marks,frame,rates,pm,r,pool):
    doc=dict(strategyId="trial",version=0,pool=pool,rules=r,name="策略试算")
    quote,_=batch(dm,doc,account or desk.fresh_account(),marks,frame,rates,pm)
    return dict(quote,funded=bool(account),cashWeight=round(1-sum(t["weight"] for t in quote["targets"]),8),
                pool=pool,candidates=quote.pop("audit")["candidates"])
