"""Shared manual and automatic signals for the USD sandbox, separate from the CNY ledger."""
from __future__ import annotations

import json, math
from pathlib import Path
import numpy as np
import pandas as pd
from .practice_quotes import GROUPS, FUNDS
from .strategy_engine import QuantEngine

STRATEGIES=json.loads((Path(__file__).resolve().parents[1]/'config/practice_strategies.json').read_text(encoding='utf8'))
MODES={s['key']:s['title'] for s in STRATEGIES}
CASH='USD.CASH'


def guard(account,days,nav,asset,options):
    """Risk anchors for the paper account only. Only a confirmed exit starts a pause."""
    risk=account['risk'].get(asset,{})
    peak=max(account['peak'],nav)
    dd=max(0.,1-nav/max(peak,1))
    wait=15 if asset=='stocks' else options['dd_cooldown_days']
    if risk.get("pending"):
        return 2,'组合清仓待完成',True,dd
    if risk.get('date'):
        elapsed=sum(d>risk['date'] for d in days)
        if elapsed<wait:
            return 2,f'冷静期还剩 {wait-elapsed} 个交易日',False,dd
        if not risk.get("reset"):return 0,'冷静期满，按本次净值重设风控高点',True,0.
    if risk.get('reset'):
        dd=max(0.,1-nav/max(nav,risk['peak'],1))
    stop=.28 if asset=='stocks' else options['dd_clear_threshold']
    if dd+1e-12>=stop:return 2,f'回撤达到 {stop:.0%}，目标为现金',True,dd
    if asset!='stocks' and dd+1e-12>=options['dd_reduce_threshold']:
        return 1,'达到减仓线，目标风险仓位减半',False,dd
    return 0,'',False,dd


def stock_selection(df,marks,held,day,trace=None):
    """Same filters and positive holding buffer as the two-position stock simulation."""
    scores=[];stopped={}
    order={s:i for i,s in enumerate(GROUPS)}
    for s,v in df[df.symbol.isin(GROUPS)].groupby('symbol',sort=False):
        if len(v)<61 or s not in marks or marks[s]['day']!=day or str(v.date.iloc[-1].date())!=day:continue
        p=v.adj.to_numpy(float)
        vol=v.volume.to_numpy(float)
        if not (p[-61:]>0).all() or vol[-1]<=0:continue
        last=float(p[-1]);ma=float(p[-20:].mean())
        if trace is not None:
            trace[s]=dict(result="趋势过滤",reason="价格、趋势、波动或流动性过滤",facts=[])
        if s in held:
            pos=held[s];reference=marks[s]['price']
            cost=pos['cost']/(1000*pos['units'])
            highs=v.loc[v.date>=pd.Timestamp(pos['since']),'close']
            best=max(cost,float(highs.max()) if len(highs) else 0)
            if reference<=cost*.88 or reference<=best*.82 or (last<ma and p[-2]<p[-21:-1].mean()):
                stopped[s]='成本、回撤或均线止损'
                if trace is not None:
                    trace[s].update(result="持仓止损",reason=stopped[s],cost=cost,high=best,ma=ma,close=last)
                continue
        sd=np.std(np.diff(np.log(p[-21:])),ddof=1)*np.sqrt(252.)
        if trace is not None:
            trace[s]["facts"]=[dict(ruleId=k,observed=float(v),op=op,threshold=float(b))
                for k,v,op,b in (("股价",marks[s]["price"],">=",5),("年化波动下限",sd,">=",.35),
                ("年化波动上限",sd,"<=",1.8),("MA20",last,">",ma),("MA50",ma,">",p[-50:].mean()),
                ("20日涨幅",last/p[-21]-1,">=",.08),("60日涨幅",last/p[-61]-1,">",0),
                ("距高点",last/max(p[-20:]),">=",.8),("单日涨幅",last/p[-2]-1,"<=",.35),
                ("成交额中位数",np.median(vol[-20:]*v.close.to_numpy()[-20:]),">=",25000000))]
        if not (marks[s]['price']>=5 and .35<=sd<=1.8 and last>ma>p[-50:].mean()
                and last/p[-21]>=1.08 and last>p[-61] and last>=.8*max(p[-20:])
                and last/p[-2]<=1.35 and np.median(vol[-20:]*v.close.to_numpy()[-20:])>=25000000):continue
        ratio=vol[-5:].mean()/vol[-20:].mean()
        score=(.50*math.log(last/p[-21])+.30*math.log(last/p[-61])+.20*math.log(last/p[-6])
               +.05*max(-1.,min(1.,math.log(max(1e-10,ratio)))))
        if trace is not None:
            trace[s].update(score=float(score),reason="未进入目标排名",result="排名落选",volumeRatio=float(ratio))
        if s in held and score>0:score*=1.1
        scores.append((float(score),s,f"{GROUPS[s]} · 20 日 {last/p[-21]-1:+.1%}"))
    scores.sort(key=lambda pair:(-pair[0],order[pair[1]]))
    if trace is not None:
        for rank,(sc,s,_) in enumerate(scores,1):
            trace[s].update(rank=rank,adjusted=sc)
    targets={};info={};used=set()
    for score,s,why in scores:
        if GROUPS[s] in used:
            if trace is not None:trace[s].update(result="同源互斥",reason=GROUPS[s]+" 已入选同主题证券")
            continue
        targets[s]=.6 if not targets else .35
        if trace is not None:trace[s].update(result="入选",reason=why)
        info[s]=why
        used.add(GROUPS[s])
        if len(targets)==2:break
    return targets,info,stopped,len(scores)


def funds(dm,df,marks,held,premiums,world,drawdown,*,risk_only=False,live_lines=None,trace=None):
    if world:
        from .desk import load_market,strategy_data
        try:panels,sessions,_,_=strategy_data(dm.cfg,load_market(dm.fingerprint(),dm))
        except (ValueError,KeyError):raise ValueError('请先同步跨市场日线和汇率（Web「更新数据」或微信「我的」）') from None
        if panels[1].empty or len(panels[1])<max(dm.cfg['strategy']['momentum_window'],50):
            raise ValueError('请先同步跨市场日线和汇率（Web「更新数据」或微信「我的」）')
        cfg=dm.cfg
        close,hi,lo=panels[1:]
        if live_lines is not None:
            # The intraday model may only use the last *completed* daily panel.
            cutoff=df.date.max()
            close,hi,lo=(p.loc[:cutoff] for p in (close,hi,lo))
            sessions=sessions.loc[:cutoff]
            if len(close)<max(dm.cfg['strategy']['momentum_window'],50):
                raise ValueError('已收盘的跨市场日线不足')
            if (cutoff-close.index[-1]).days>4:
                raise ValueError('跨市场日线已过期')
        latest=str(close.index[-1].date())
        name='跨市场'
    else:
        sub=df[df.symbol.isin(FUNDS)].copy()
        if sub.empty:raise ValueError('没有美股 ETF 行情')
        latest=str(sub.date.max().date())
        sub['h']=sub.high*sub.adj/sub.close
        sub['l']=sub.low*sub.adj/sub.close
        close,hi,lo=(sub.pivot(index='date',columns='symbol',values=k).sort_index() for k in ('adj','h','l'))
        sessions=close.notna()
        cfg={'strategy':dm.cfg['strategy'],'defensive_asset':{'symbol':CASH,'name':'美元现金'},
             'universe':[dict(symbol=s,name=n,exposure_group=g) for s,(n,g) in FUNDS.items()
                         if s in marks and marks[s]['day']==latest and s in close and pd.notna(close.iloc[-1][s])]}
        if len(cfg['universe'])<max(3,int(.9*len(FUNDS))):
            raise ValueError('同日 ETF 收盘数据不足，请更新模拟行情后再试')
        name='美股'
    engine=QuantEngine(cfg,sessions)
    pm={r['symbol']:premiums.get(r['symbol']) for r in cfg['universe'] if r.get('check_premium')}
    why={};stop={}
    diag,w=engine.evaluate_snapshot(close,hi,lo,pm,list(held),drawdown,
                                    risk_exits=stop if risk_only else None)
    if trace is not None:
        for i,row in enumerate(diag.to_dict("records"),1):
            num=lambda k:row[k] if math.isfinite(row[k]) else None
            sym=row["代码"]
            trace[sym]=dict(result=row["风控状态"],reason=row["诊断明细"],rank=i,group=row["分组"],
                score=num("动量得分"),adjusted=num("含缓冲得分"),vol=num("年化波动率"),
                stop=num("吊灯止损线"),premium=pm.get(sym),facts=[
                    dict(ruleId=k,observed=v,threshold=t) for k,v,t in (
                        ("溢价上限",pm.get(sym),dm.cfg["strategy"]["qdii_max_buy_premium"]),
                        ("动量得分",num("动量得分"),0),("吊灯止损",num("最新价(CNY)"),num("吊灯止损线")),
                        ("同源比较",row["分组"],"未评估" if "溢价" in row["风控状态"] else "同组最多一只"))])
    for row in diag.to_dict('records'):
        sym=row['代码']
        if live_lines is not None:
            line,base=row['吊灯止损线'],row['最新价(CNY)']
            if math.isfinite(line) and math.isfinite(base) and line>0 and base>0:
                live_lines[sym]=line/base
        if row['风控状态']=='入选目标仓位':
            why[sym]=f"动量 {row['动量得分']:.3f} · 年化波动 {row['年化波动率']:.1%}"
        elif sym in held and not risk_only:
            stop[sym]=row['风控状态']+' · '+row['诊断明细']
    if engine.defensive_sym in w:why[engine.defensive_sym]='防御仓位'
    return {s:q for s,q in w.items() if s!=CASH and q>0},why,stop,f"{name} ETF 信号日 {latest}"


def allocation(dm,mode,account,marks,df,nav,premiums,*,protection=None,live_lines=None,trace=None):
    if mode not in MODES:raise ValueError('请选择量化策略')
    w={};why={};stop={};messages=[];events=[]
    held=account['holdings']
    days=[pd.Timestamp(x).date().isoformat() for x in sorted(df.date.unique())]
    day=days[-1]
    for typ in (['stocks','etf'] if mode=='mixed' else [mode]):
        part=.5 if mode=='mixed' else 1.
        tier,msg,changed,drawdown=guard(account,days,nav,typ,dm.cfg['strategy'])
        if msg:messages.append(MODES[typ]+' · '+msg)
        if changed:events.append(dict(mode=typ,day=day,tier=tier))
        in_sleeve=[s for s in held if mode!='mixed' or
                   (marks[s]['kind']=='stock')==(typ=='stocks')]
        if tier==2:
            for s in in_sleeve:stop[s]=msg
            continue
        if typ=='stocks':
            coverage=df.loc[(df.date==pd.Timestamp(day)) & df.symbol.isin(GROUPS),'symbol'].nunique()
            if coverage<125:raise ValueError('128 只个股的同日收盘不足 125 只，请先更新模拟行情')
            wt,reasons,exits,n=stock_selection(df,marks,held,day,trace)
            messages.append(f'{day} · {n} 只通过个股筛选，最多两只不同主题')
        else:
            wt,reasons,exits,note=funds(dm,df,marks,held,premiums,typ=='global',drawdown,
                                        risk_only=protection is not None,live_lines=live_lines,trace=trace)
            messages.append(note)
            if tier==1 and protection is not None:
                defensive=dm.cfg['defensive_asset']['symbol'] if typ=='global' else CASH
                risky=[s for s in in_sleeve if s!=defensive and s not in exits]
                protection.append((risky,round(nav*part*.5)))
        for s,a in wt.items():w[s]=round(part*a,6)
        why.update(reasons);stop.update(exits)
    return w,why,stop,messages,events
