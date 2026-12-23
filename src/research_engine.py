"""Discrete-event simulation. Signal at a completed bar, fill at a subsequent tradable open."""
from __future__ import annotations

from bisect import bisect_right
from datetime import date,timedelta
import math


from . import practice as desk, market_clock as clock, strategy_model as model
from .practice_live_orders import levels
from .lab_store import digest, LabError


def rebalance_dates(venues,days,cadence,interval):
    if cadence=="daily":
        return set(days)
    if cadence=="schedule":
        return set(days[::interval])
    last=date.fromisoformat(days[-1])
    until=last+timedelta(days=7 if cadence=="weekly" else 34)
    actual=sorted({d for mkt in venues for d in clock.sessions(mkt,days[0],str(until))})
    def period(d):
        t=date.fromisoformat(d)
        return t.isocalendar()[:2] if cadence=="weekly" else (t.year,t.month)
    return {d for d,nextday in zip(actual,actual[1:]) if period(d)!=period(nextday) and d<=days[-1]}


def stats(curve,trades,a,initial):
    months={}
    previous=initial
    for pt in curve:
        month=pt["day"][:7]
        months[month]=months.get(month,1)*pt["nav"]/max(previous,1e-6)
        previous=pt["nav"]
    span=max(1,(date.fromisoformat(curve[-1]["day"])-date.fromisoformat(curve[0]["day"])).days+1)
    total=curve[-1]["nav"]/initial
    mean=sum(x["nav"] for x in curve)/len(curve)
    gross=sum(row["gross"] for row in trades)
    return dict(totalReturn=total-1,annual=math.expm1(min(700,365.25/span*math.log(total))) if total>0 else -1.,
        calendarDays=span,maxDrawdown=max(x["drawdown"] for x in curve),trades=len(trades),
        turnover=gross/max(1e-6,mean),gross=gross,fees=desk.usd(a["fees"]),slip=desk.usd(a["slip"]),
        capital=initial,final=curve[-1]["nav"],benchmark=curve[-1]["benchmark"]/initial-1,
        realized=desk.usd(a["realized"]),dividends=desk.usd(a["distributions"]),
        monthly=[dict(month=m,change=v-1) for m,v in months.items()])


class Engine:
    def __init__(self,dm,tape,doc):
        self.dm,self.tape,self.doc=dm,tape,doc
        self.p=tape.plan
        self.r=doc["rules"]
        self.members=set(doc["pool"]["members"])
        self.minutes=self.p["minutes"] or self.r["schedule"]["minutes"]
        self.mark=tape.initial()
        self.a=desk.fresh_account()
        self.capital=self.p["capital"]
        self.a.update(cash=self.capital*desk.USD,peak=self.capital*desk.USD)
        self.basis=self.a["cash"]
        self.peak=self.basis
        self.held=self.a["holdings"]
        self.trades=[]
        self.audits=[]
        self.risks=[]
        self.managed={}
        self.orders=[]
        self.pending={}
        self.curve=[]
        self.minute_curve=[]
        self.lock={}
        self.last_day={}
        self.benchmark=self.p["benchmark"]
        self.bench_start=None
        self.actual_days=[]
        self.venues={self.p["meta"][s]["market"] for s in self.members}
        self.sessions=sorted({d for v in self.venues for d in clock.sessions(v,self.p["start"],self.p["end"])})
        self.rotate=rebalance_dates(self.venues,self.sessions,self.p["cadence"],self.r["schedule"]["interval"])
        self.instrument_days={v:clock.sessions(v,self.p["start"],self.p["end"]) for v in self.venues}
        self.stop_count=0
        self.max_dd=0.
        self.prior_tiers={}
        self.minute_slot={}

    def action(self,s,b):
        if self.last_day.get(s)==b.day:
            return
        self.last_day[s]=b.day
        if s not in self.held:
            return
        split,div=self.tape.actions[s].get(b.day,(1,0))
        h=self.held[s]
        if split!=1:
            old=h["units"]
            h["units"]=round(old*split)
            if h["units"]<=0:
                raise LabError(s+" 拆并股不足最小精度。")
            if "liveHigh" in h:
                h["liveHigh"]=round(h["liveHigh"]/split)
            if "high" in h:
                h["high"]/=split
            self.close_order(s,"企业行动撤余量")
            self.risks.append(dict(symbol=s,day=b.day,ts=b.ts,reason=f"拆并股 {split:g} 倍"))
        if div:
            q=self.tape.quote(s,b.day,b.ts,div)
            pay=desk.portion(desk.price(q),h["units"],1000)
            self.a["cash"]+=pay
            self.a["realized"]+=pay
            self.a["distributions"]+=pay
            self.risks.append(dict(symbol=s,day=b.day,ts=b.ts,reason="税前现金分红",amount=desk.usd(pay)))

    def close_order(self,s,reason):
        if s in self.pending:
            o=self.pending.pop(s)
            o["state"]=reason

    def update(self,s,goal,ts,day,why,decision,risk=False):
        current=self.held.get(s,{}).get("units",0)
        earlier=self.pending.get(s)
        if earlier and (earlier["risk"] and not risk or earlier["goal"]==goal and earlier["risk"]==risk):
            return
        self.close_order(s,"已替换")
        if current==goal:
            return
        v=self.mark[s]["market"]
        trade_day,end=clock.active_day(v,ts)
        # A minute DAY order does not jump a closed session. The model must
        # check anew on the next local day. Daily close signals target next open.
        if self.tape.minute_run and trade_day!=day:
            if risk:
                self.managed[s]=why
            return
        order=dict(orderId=len(self.orders)+1,symbol=s,goal=goal,qty=abs(goal-current)/1000,filled=0,
                   side="buy" if goal>current else "sell",signalAt=ts,signalDay=day,day=trade_day,
                   expires=end,decision=decision,risk=risk,state="待成交",why=why)
        self.orders.append(order)
        self.pending[s]=order
        if risk and not goal:
            self.managed[s]=why

    def fill(self,s,b):
        o=self.pending[s]
        if b.day>o["day"] or b.ts>=o["expires"]:
            self.close_order(s,"已过期")
            return
        if (o["day"]!=b.day or b.ts<o["signalAt"] or b.volume<=0 or b.auction or b.suspended):
            return
        q=self.tape.quote(s,b.day,int(b.ts),b.open)
        current=self.held.get(s,{}).get("units",0)
        needed=o["goal"]-current
        if needed==0 or (needed>0)!=(o["side"]=="buy"):
            self.close_order(s,"目标已满足")
            return
        step=q["step"]
        capacity=int(b.volume*1000*self.p["participationBp"]/10000)//step*step
        n=min(abs(needed),capacity)//step*step
        if needed>0:
            if model.group_held(self.a,q):
                # Never open a peer until the previous holding has actually exited.
                return
            if self.lock.get(s)==b.day:
                self.close_order(s,"当日已止损")
                return
            if q.get("premium") and desk.buy_rule(q,self.dm,{s:self.tape.premium(s,b.ts)}):
                self.close_order(s,"溢价拦截")
                return
            n=min(n,desk.affordable(q,self.a["cash"]))
            if not n and capacity>=step:
                self.close_order(s,"资金不足")
                return
        if not n:
            return
        result=desk.trade(self.a,q,n,o["side"],o["why"])
        result.update(ts=int(b.ts),knownAt=int(b.available),signalAt=o["signalAt"],orderId=o["orderId"],
                      decision=o["decision"],source=q["source"],time=q["quoteAt"])
        self.trades.append(result)
        o["filled"]+=n/1000
        o["state"]="部分成交"
        if o["risk"]:
            self.lock[s]=b.day
        if not self.held.get(s):
            self.managed.pop(s,None)
        if self.held.get(s,{}).get("units",0)==o["goal"]:
            self.close_order(s,"已成交")
        if self.a["cash"]+sum(x["cost"] for x in self.held.values())!=self.basis+self.a["realized"]:
            raise LabError("历史组合微美元核账未通过。")

    def valuation(self):
        value=self.a["cash"]+sum(desk.portion(desk.price(self.mark[s]),p["units"],1000) for s,p in self.held.items())
        self.peak=max(self.peak,value)
        self.a["peak"]=max(self.a["peak"],value)
        for risk in self.a["risk"].values():
            if risk.get("reset"):
                risk["peak"]=max(risk["peak"],value)
        self.max_dd=max(self.max_dd,1-value/max(self.peak,1))
        return value

    def act(self,ts,group):
        # Simultaneous sells settle before buys. No order can use the bar that generated it.
        for s,b in group.items():
            self.action(s,b)
        for s in sorted(set(group)&self.pending.keys(),key=lambda s:(self.pending[s]["side"]=="buy",s)):
            self.fill(s,group[s])
        for s,b in group.items():
            if b.suspended:
                continue
            q=self.tape.quote(s,b.day,ts,b.close)
            self.mark[s]=q
            if s in self.held:
                self.held[s]["quote"]=q
                if self.tape.minute_run and b.volume>0 and not b.auction:
                    self.intraday(s,b,q,ts)
                elif not self.tape.minute_run:
                    self.held[s]["high"]=max(self.held[s].get("high",0),q["price"])
            if s in self.pending and ts>=self.pending[s]["expires"]:
                self.close_order(s,"已过期")

    def intraday(self,s,b,q,ts):
        h=self.held[s]
        f=self.tape.facts(ts-1,[s]).get(s,{})
        ratio=f["stop"]/f["close"] if f.get("stop") and f.get("close") else 0.
        q["prev"]=f.get("raw") or b.open
        take,stop,name=levels(h,self.r["exit"],dict(lines={s:ratio}))
        low=desk.convert(b.low*q["rate"])
        high=desk.convert(b.high*q["rate"])
        # If both cross inside one minute the negative scenario wins. A new
        # high in this bar can tighten the trail only on subsequent bars.
        reason=self.managed.get(s) or (name if low<=stop else "固定止盈" if high>=take else "")
        h["liveHigh"]=max(h.get("liveHigh",0),high)
        h["high"]=max(h.get("high",0),q["price"])
        if reason and not (s in self.pending and self.pending[s]["risk"]):
            self.stop_count+=1
            self.risks.append(dict(day=b.day,ts=ts,symbol=s,reason=reason,stop=desk.usd(stop),take=desk.usd(take),
                                   observed=b.low if low<=stop else b.high))
            self.update(s,0,ts,b.day,reason,None,True)
            self.lock[s]=b.day

    def evaluate(self,ts,day,nav,rotate,active=None):
        doc=self.doc
        observations=self.tape.facts(ts,None if rotate else self.held.keys())
        pm={s:self.tape.premium(s,ts) for s in observations if self.mark[s].get("premium")}
        blocked={s for s,v in self.lock.items() if v==day}|self.managed.keys()
        score=model.screen(self.dm,self.r,doc["pool"],self.mark,observations,self.a,self.actual_days,nav,pm,
                           risk_only=not rotate,blocked=blocked)
        desired=model.goals(self.r,score,self.a,self.mark,nav)
        reasons={x["symbol"]:x["reason"] for x in score["candidates"]}
        tiers={t:d["tier"] for t,d in score["guards"].items()}
        for t,n in tiers.items():
            if self.prior_tiers.get(t,0)!=n:
                self.risks.append(dict(ts=ts,day=day,symbol=t,reason=score["guards"][t]["reason"] or "回撤限制解除",tier=n))
        self.prior_tiers=tiers
        for e in score["events"]:
            if e["tier"]==2:
                self.a["risk"][e["mode"]]={"pending":True}
        model.settle_guards(self.r,score,self.a,nav,score["messages"])
        detail=dict(id=len(self.audits)+1,ts=ts,day=day,kind="rotation" if rotate else "risk",
                    count=len(score["candidates"]),poolId=doc["pool"]["poolId"],cash=desk.usd(self.a["cash"]),
                    nav=desk.usd(nav),tiers=tiers,candidates=score["candidates"],notes=score["messages"])
        if rotate or score["exits"] or any(tiers.values()) or not self.tape.minute_run:
            self.audits.append(detail)
        for s,n in desired.items():
            forced=s in score["exits"] or s in self.managed or (tiers[model.sleeve(self.r["template"],self.mark[s])]>0
                   and n<self.held.get(s,{}).get("units",0))
            if active is not None and s not in active:
                if forced and n==0:
                    self.managed[s]=score["exits"].get(s) or "组合回撤退出"
                continue
            if not rotate and not forced:
                continue
            if s in self.managed:
                n=0
            if s in blocked and n>self.held.get(s,{}).get("units",0):
                continue
            reason=self.managed.get(s) or score["exits"].get(s) or ("组合回撤减仓" if forced else reasons.get(s,"策略调仓"))
            if forced and s not in self.pending:
                self.risks.append(dict(day=day,ts=ts,symbol=s,reason=reason))
            self.update(s,n,ts,day,reason,detail["id"],forced)

    def snapshot(self,ts,day,nav):
        b=self.tape.previous(self.benchmark,ts)
        k=self.tape.daily[self.benchmark]
        i=bisect_right(self.tape.sources[self.benchmark],ts)-1
        adjusted=b["price"]*float(k.adj.iat[i])/float(k.close.iat[i])
        if not self.curve:
            base=self.tape.daily[self.benchmark]
            first=bisect_right(self.tape.sources[self.benchmark],min(b.ts for b in self.tape.events[0][1].values()))-1
            base_price=self.tape.previous(self.benchmark,min(b.ts for b in self.tape.events[0][1].values()))
            self.bench_start=base_price["price"]*float(base.adj.iat[first])/float(base.close.iat[first])
        self.curve.append(dict(ts=ts,day=day,nav=desk.usd(nav),cash=desk.usd(self.a["cash"]),
                     benchmark=self.capital*adjusted/self.bench_start,drawdown=1-nav/self.peak,
                     positions=len(self.held),fees=desk.usd(self.a["fees"])))

    def run(self,progress=lambda *_:None):
        self.tape.compile(self.doc,lambda v,m:progress(v*.22,m))
        events=self.tape.events
        instant_count=len(events)
        last_progress=0
        for index,(ts,group) in enumerate(events):
            if index-last_progress>=max(1,min(100,instant_count//30)):
                progress(.22+.77*index/instant_count,f"推进事件 {index:,} / {instant_count:,}")
                last_progress=index
            day=next(iter(group.values())).day
            if not self.actual_days or self.actual_days[-1]!=day:
                self.actual_days.append(day)
            next_day=index+1==instant_count or next(iter(events[index+1][1].values())).day!=day
            self.act(ts,group)
            nav=self.valuation()
            if self.tape.minute_run:
                active={s for s,b in group.items() if not b.suspended and not b.auction and b.volume>0}
                rotate=False
                for s in active:
                    m=self.mark[s]["market"]
                    opening,_,_,closing=clock.window(m,day)
                    slot=(ts-1-opening)//(60*self.minutes)
                    if (day,slot)!=self.minute_slot.get(m) and ts<closing:
                        self.minute_slot[m]=(day,slot)
                        rotate=True
                if rotate or self.held or any(x.get("pending") for x in self.a["risk"].values()):
                    self.evaluate(ts,day,nav,rotate,active)
                if index%max(1,instant_count//1200)==0 or next_day:
                    self.minute_curve.append(dict(ts=ts,day=day,nav=desk.usd(nav),cash=desk.usd(self.a["cash"]),
                                                  positions=len(self.held),drawdown=1-nav/self.peak))
            elif next_day:
                self.evaluate(ts,day,nav,day in self.rotate)
            if next_day:
                self.snapshot(ts,day,nav)
        for s in list(self.pending):
            self.close_order(s,"区间结束未成交")
        metrics=stats(self.curve,self.trades,self.a,self.capital)
        metrics["maxDrawdown"]=max(self.max_dd,metrics["maxDrawdown"])
        metrics["riskEvents"]=len(self.risks)
        return dict(name=self.doc["name"],strategyId=self.doc["strategyId"],version=self.doc["version"],
              metrics=metrics,curve=self.curve,intraday=self.minute_curve,trades=self.trades,
              decisions=self.audits,risks=self.risks,orders=self.orders,definition=self.doc,
              holdings=[dict(symbol=s,qty=h["units"]/1000,cost=desk.usd(h["cost"])) for s,h in self.held.items()],
              fingerprint=digest([self.trades,self.curve,self.orders]))


def run(dm,tape,progress=lambda *_:None):
    results=[]
    docs=tape.plan["docs"]
    for i,doc in enumerate(docs):
        offset=27+int(i*70/len(docs))
        title=f'{doc["name"]} · '
        progress(offset,title+"准备策略")
        engine=Engine(dm,tape,doc)
        result=engine.run(lambda v,msg:progress(int(offset+v*70/len(docs)),title+msg))
        result["comparable"]=not any(tape.plan["meta"][s].get("premium") and tape.daily[s].premium.isna().any()
                                     for s in doc["pool"]["members"])
        results.append(result)
    p=tape.plan
    return dict(results=results,period=p["period"],capital=p["capital"],benchmark=p["benchmark"],symbols=p["symbols"],
              cost=dict(feeBp=desk.FEE,slipBp=desk.SLIP,participationBp=p["participationBp"]),
              cadence=p["cadence"],minutes=p.get("minutes"),sample=p["sample"],currency="USD",
              requestedSymbols=p.get("_input",{}).get("symbols",[]),**tape.details())
