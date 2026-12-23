"""Personal USD paper trading. Only this file can book the virtual account.
All amounts use integer micro-dollars and all quantities use integer millishares.
"""
from __future__ import annotations

from contextlib import contextmanager
from copy import deepcopy
from decimal import Decimal, ROUND_HALF_UP
import datetime as dt
import json, hashlib, re, threading
from functools import lru_cache
from zoneinfo import ZoneInfo

import pandas as pd
from .practice_quotes import PracticeQuotes, GROUPS
from .practice_strategy import MODES, STRATEGIES, allocation
from . import practice_sync as sync
from .lab_store import available as spendable, sellable, check_holds, reconcile

USD=1_000_000
GIFT=1_000*USD
FEE=8    # basis points per side
SLIP=15
SCALE=10_000
MAX_LINES=100
TZ=ZoneInfo('Asia/Shanghai')
D=Decimal
ROUND=ROUND_HALF_UP

def usd(value):return round(int(value)/USD,6)
def stamp():return dt.datetime.now(TZ).isoformat(timespec='seconds')
def dump(x):return json.dumps(x,sort_keys=True,ensure_ascii=False,allow_nan=False,separators=(',',':'))
def fingerprint(obj):return hashlib.sha256(dump(obj).encode()).hexdigest()
def convert(n):return int((D(str(n))*USD).quantize(D('1'),rounding=ROUND))
def portion(a,b,scale):return (a*b+scale//2)//scale
def assert_keys(obj,keys):
    if not isinstance(obj,dict) or set(obj)!=set(keys.split()):
        raise ValueError('请求参数无效，不能指定成交价或修改虚拟本金')


def units(value):
    if type(value) not in (int,str) or not re.fullmatch(r'(?:0|[1-9]\d{0,8})(?:\.\d{1,3})?',str(value),re.ASCII):
        raise ValueError('请输入正股数，最多三位小数')
    n=int(D(str(value))*1000)
    if n<=0:raise ValueError('请输入大于零的股数')
    return n


def price(q):
    value=convert(q['price'])
    if value<=0:raise ValueError('标的暂时没有可用行情')
    return value


def cost(q,n,side):
    px=price(q)
    fill=portion(px,SCALE+(SLIP if side=='buy' else -SLIP),SCALE)
    gross=portion(fill,n,1000)
    fee=portion(gross,FEE,SCALE)
    delta=-gross-fee if side=='buy' else gross-fee
    return fill,gross,fee,delta


def affordable(q,cash):
    if cash<=0:return 0
    step=q['step']
    low=0;high=min(cash*1000//price(q)//step+3,99_999_999_999//step+1)
    while low+1<high:
        mid=(low+high)//2
        if -cost(q,mid*step,'buy')[-1]<=cash:low=mid
        else:high=mid
    return low*step if low and -cost(q,low*step,'buy')[-1]>0 else 0


def fresh_account():
    return dict(opened=stamp(),cash=GIFT,peak=GIFT,holdings={},fees=0,slip=0,realized=0,
                risk={},revision=1,trades=0,distributions=0,selection=sync.selection(None))


@contextmanager
def transaction(dm):
    with sync.store(dm) as con:
        yield con,sync.account(con)


def set_selection(a,mode,scope,expected):
    if not a:raise ValueError('请先开通模拟账户')
    old=sync.selection(a)
    if (not isinstance(mode,str) or mode not in MODES or scope not in ('cash','all')
            or type(expected)!=int or expected<0):
        raise ValueError('策略或资金范围无效')
    if (old['mode'],old['scope'])==(mode,scope):return old
    if expected!=old['version']:raise ValueError('另一端已修改策略，请刷新后重新选择')
    a['selection']=dict(mode=mode,scope=scope,version=expected+1)
    return a['selection']


def save(con,a):
    reconcile(a)
    check_holds(con,a)
    if a['cash']<0 or any(p['units']<=0 or p['cost']<0 for p in a['holdings'].values()):
        raise ValueError('资金或持仓核对失败，未执行')
    # Realised P/L plus the original deposit reconciles exactly to cash and remaining bases.
    if a['cash']+sum(p['cost'] for p in a['holdings'].values())!=GIFT+a['realized']:
        raise ValueError('模拟账户成本核对失败，未执行')
    con.execute('INSERT OR REPLACE INTO profile VALUES (1,?)',(dump(a),))


def log(con,entry):
    con.execute('INSERT INTO events(record) VALUES(?)',(dump(entry),))


def actions(con,a,frame):
    """Process the splits and gross cash distributions present in the US daily feed once.
    Purchases at an ex-date close do not earn that day's entitlement.
    """
    for s,p in a['holdings'].items():
        if p['quote']['market']!='US':continue
        q=frame[(frame.symbol==s)&(frame.date>pd.Timestamp(p['through']))]
        if not len(q):continue
        for b in q[(q.split!=1)|(q.dividend>0)].itertuples():
            when=str(b.date.date())
            ratio=D(str(b.split))
            before=p['units']
            if ratio!=1:
                if a.get("holds"):
                    from .order_bookkeeping import release
                    release(con,a,"account","拆并股前撤销未成交余量",symbol=s)
                n=int((ratio*before).quantize(D(1),rounding=ROUND))
                if n<=0:raise ValueError(s+' 拆并股后不足最小单位，请核对公司行动')
                p['units']=n
                if 'liveHigh' in p:p['liveHigh']=round(p['liveHigh']/float(ratio))
                log(con,dict(time=stamp(),side='split',symbol=s,day=when,qty=n/1000,delta=0,
                    cash=usd(a['cash']),label='拆并股',source='公司行动',factor=float(ratio)))
                a['revision']+=1
            if b.dividend>0:
                # Vendor dividend levels reflect any subsequent splits.
                future=q.loc[q.date>b.date,'split'].prod()
                pay=portion(convert(b.dividend*future),p['units'],1000)
                a['cash']+=pay;a['realized']+=pay;a['distributions']+=pay
                log(con,dict(time=stamp(),side='dividend',symbol=s,day=when,qty=p['units']/1000,
                     delta=usd(pay),cash=usd(a['cash']),label='税前分红',source='公司行动'))
                a['revision']+=1
        p['through']=str(q.date.iloc[-1].date())


def valuation(a,marks):
    total=0;rows=[]
    for s,h in a['holdings'].items():
        quote=marks.get(s)
        frozen=not quote or quote['day']<h['quote']['day']
        q=h['quote'] if frozen else quote
        value=portion(price(q),h['units'],1000)
        total+=value
        rows.append(dict(**q,qty=h['units']/1000,avg=round(usd(h['cost'])*1000/h['units'],6),
                         marketValue=usd(value),basis=usd(h['cost']),pnl=usd(value-h['cost']),
                         ret=(value/h['cost']-1 if h['cost'] else 0),since=h['since'],frozen=frozen))
    nav=a['cash']+total
    return nav,sorted(rows,key=lambda r:-r['marketValue'])


def settle(con,a,marks,frame,*,live=False):
    """Apply new daily entitlements even when the old account page is closed."""
    if not a or not a["holdings"] or frame is None or frame.empty:
        return
    latest=str(frame.date.max().date())
    if not any(p["quote"]["market"]=="US" and p["through"]<latest for p in a["holdings"].values()):
        return
    before=a["revision"]
    actions(con,a,frame)
    for symbol,p in a["holdings"].items():
        q=marks.get(symbol)
        if q and (q["day"]>p["quote"]["day"] or
                  (not live and q["day"]==p["quote"]["day"] and not p["quote"].get("live"))):
            p["quote"]=q
    record_live(con,a)
    if before!=a["revision"]:
        from .lab_store import bump
        bump(con)


def observe(con,a,marks,df,options):
    if not a:return
    actions(con,a,df)
    for s,p in a['holdings'].items():
        if s in marks and marks[s]['day']>=p['quote']['day']:
            p['quote']=marks[s]
    nav,_=valuation(a,marks)
    a['peak']=max(nav,a['peak'])
    for g in a['risk'].values():
        if g.get('reset'):g['peak']=max(g['peak'],nav)
    # Selling manually to cash at a loss must not lock a strategy forever.
    # With no shares left there is no further liquidation for the user to confirm.
    if not a['holdings']:
        for key in ('stocks','etf','global'):
            g=a['risk'].get(key,{})
            peak=g.get('peak',a['peak'])
            stop=.28 if key=='stocks' else options['dd_clear_threshold']
            if not g.get('date') and 1-nav/max(nav,peak,1)>=stop-1.e-12:
                a['risk'][key]={'date':str(df.date.max().date())}
    day=stamp()[:10]
    con.execute("INSERT OR REPLACE INTO marks VALUES(?,?)",(day,nav))
    save(con,a)


def overview(con,a,marks):
    if not a:return dict(active=False,gift=1000,revision=0,positions=[],history=[],curve=[])
    nav,rows=valuation(a,marks)
    for row in rows:
        row['availableQty']=sellable(a,row['symbol'])/1000
        row['reservedQty']=round(row['qty']-row['availableQty'],3)
    history=[dict(id=i,**json.loads(v)) for i,v in con.execute('SELECT id,record FROM events ORDER BY id DESC LIMIT 150')]
    points=[[d,usd(n)] for d,n in con.execute('SELECT day,nav FROM marks ORDER BY day')]
    return dict(active=True,opened=a['opened'],gift=1000,revision=a['revision'],cash=usd(a['cash']),equity=usd(nav),
                marketValue=usd(nav-a['cash']),profit=usd(nav-GIFT),ret=nav/GIFT-1,drawdown=1-nav/max(nav,a['peak']),
                realized=usd(a['realized']),unrealized=usd(nav-GIFT-a['realized']),
                fees=usd(a['fees']),slip=usd(a['slip']),dividends=usd(a['distributions']),
                available=usd(spendable(a)),reserved=usd(a['cash']-spendable(a)),
                positions=rows,trades=a['trades'],history=history,curve=points[-120:])


def trade(a,q,n,side,why):
    s=q['symbol'];p=a['holdings'].get(s)
    if q["market"]=="HK" and q.get("verifiedLot") is False:
        raise ValueError(s+" 未确认每手交易单位，暂时仅可观察")
    if side not in ('buy','sell') or not isinstance(n,int) or n<=0 or n%q['step']:
        raise ValueError(f"交易数量须为 {q['step']/1000:g} 股的整数倍")
    if p and q['day']<p['quote']['day']:raise ValueError(s+' 报价日期倒退，请先更新')
    fill,gross,fee,delta=cost(q,n,side)
    if gross<=0 or not delta:raise ValueError('交易金额过小')
    if side=='buy' and spendable(a)+delta<0:raise ValueError('可用虚拟资金不足，不能融资或动用冻结金额')
    if side=='sell' and (not p or sellable(a,s)<n):raise ValueError('可卖股数不足，不能卖空或动用冻结份额')
    if side=='buy' and not p and len(a['holdings'])>=MAX_LINES:raise ValueError('账户最多持有 100 只证券')
    a['cash']+=delta
    slip=abs(portion(price(q),n,1000)-gross)
    a['fees']+=fee;a['slip']+=slip;a['trades']+=1
    realized=0
    if side=='buy':
        if not p:
            p=a['holdings'][s]=dict(units=0,cost=0,since=q['day'],through=q['day'],quote=q)
        p['units']+=n;p['cost']-=delta
        p['through']=max(p['through'],q['day'])
        p['quote']=q
    else:
        basis=portion(p['cost'],n,p['units'])
        p['cost']-=basis;p['units']-=n
        realized=delta-basis
        a['realized']+=realized
        if not p['units']:del a['holdings'][s]
    return dict(symbol=s,name=q['name'],kind=q['kind'],side=side,label='买入' if side=='buy' else '卖出',
                qty=n/1000,reference=q['price'],price=usd(fill),day=q['day'],currency=q['currency'],
                raw=q['local'],rate=q['rate'],gross=usd(gross),fee=usd(fee),slip=usd(slip),delta=usd(delta),
                realized=usd(realized),cash=usd(a['cash']),why=why)

def buy_rule(q,dm,premiums):
    if q["market"]=="HK" and q.get("verifiedLot") is False:return '港股每手交易单位待核验，仅可观察'
    if not q.get('premium'):return ''
    v=premiums.get(q['symbol'])
    if v is None:return 'QDII 溢价待核验，请刷新溢价'
    if v>dm.cfg['strategy']['qdii_max_buy_premium']+1.e-12:return 'QDII 溢价超限，暂停增持'
    return ''


def protective_orders(a,marks,exits,caps):
    """Between rotations, sell triggered positions only. Never spend released cash."""
    reduce_to={}
    if caps:
        nav,_=valuation(a,marks)
        # The ceiling is a percentage of *post-fill* equity. Include the drag of
        # simultaneous stops and round down to the actual trading lot.
        net=nav
        for _ in range(8):
            prev=reduce_to.copy()
            for symbols,limit in caps:
                value=sum(portion(price(marks[s]),a['holdings'][s]['units'],1000) for s in symbols)
                ceiling=max(0,limit*net//max(nav,1)-len(symbols))
                if value<=ceiling:continue
                for s in symbols:
                    step=marks[s]['step']
                    reduce_to[s]=a['holdings'][s]['units']*ceiling//value//step*step
            net=nav
            for s,p in a['holdings'].items():
                n=p['units']-(0 if s in exits else reduce_to.get(s,p['units']))
                if n:
                    net+=cost(marks[s],n,'sell')[-1]-portion(price(marks[s]),n,1000)
            if prev==reduce_to and not exits:break
    orders=[]
    for s,p in list(a['holdings'].items()):
        if s not in exits and s not in reduce_to:continue
        qty=p['units']-(0 if s in exits else reduce_to[s])
        if qty>0:
            orders.append(trade(a,marks[s],qty,'sell',exits.get(s,'回撤减仓 · 限制风险仓位')))
    return orders


def plan(dm,initial,marks,df,premiums,intent,*,risk_only=False):
    """Rebuild the entire batch on the server. Never accept a client-supplied price or basket."""
    if not isinstance(intent,dict):raise ValueError('未选择交易')
    mode=intent.get('mode')
    a=deepcopy(initial)
    nav,rows=valuation(a,marks)
    held=a['holdings'];items=[];notes=[];targets=[];control=[]
    if mode=='manual':
        assert_keys(intent,'mode symbol side quantity')
        symbol=intent['symbol']
        if not isinstance(symbol,str) or symbol not in marks:raise ValueError('未找到可用的证券报价')
        q=marks[symbol]
        if intent['side']=='buy':
            block=buy_rule(q,dm,premiums)
            if block:raise ValueError(block)
        n=units(intent['quantity'])
        order=trade(a,q,n,intent['side'],'手动模拟交易')
        if q.get('live'):
            order.update(quoteAt=q['quoteAt'],quoteSource='富途 OpenD',execution='live')
        items.append(order)
        source='手动交易'
    else:
        assert_keys(intent,'mode scope')
        if not isinstance(mode,str) or mode not in MODES:raise ValueError('量化策略无效')
        scope=intent['scope']
        if scope not in ('cash','all'):raise ValueError('资金范围无效')
        if any(r['frozen'] for r in rows):raise ValueError('部分持仓暂无可用报价，请补齐行情再试')
        caps=[] if risk_only else None
        trace={}
        w,reasons,exits,notes,control=allocation(dm,mode,initial,marks,df,nav,premiums,protection=caps,trace=trace)
        source=MODES[mode]
        full=scope=='all'
        if risk_only:
            if not full:raise ValueError('日常风控需要全账户授权')
            items=protective_orders(a,marks,exits,caps)
            w={}
        budget=nav if full else a['cash']
        if not full:control=[r for r in control if r['tier']==0]
        if not full and not budget:notes.append("当前无现金。可先手动卖出，或选择全账户调仓")
        desired={}
        for s,fraction in w.items():
            q=marks.get(s)
            if not q:
                raise ValueError(s+' 缺少可用价格或汇率，已暂停整批计划')
            now=held.get(s,{}).get('units',0)
            amount=portion(budget,round(fraction*USD),USD)
            dst=affordable(q,amount)
            if not full:
                # Cash-only plans may not add above the model's whole-account target.
                cap=affordable(q,portion(nav,round(fraction*USD),USD))
                dst=max(now,min(now+dst,cap))
            block=buy_rule(q,dm,premiums)
            if dst>now and block:
                notes.append(s+' · '+block);dst=now
            if not dst and not now and not block:notes.append(s+' 预算不足最小交易单位，保留现金')
            desired[s]=dst
            targets.append(dict(symbol=s,name=q['name'],weight=fraction,budget=usd(amount),qty=dst/1000,
                                day=q['day'],why=reasons.get(s,'策略目标')))
        if full and not risk_only:
            for s in list(held):
                q=marks[s];sell=held[s]['units']-desired.get(s,0)
                if sell>0:
                    why=exits.get(s,'下调目标仓位' if s in w else '移出本次组合')
                    items.append(trade(a,q,sell,'sell',why))
        for s,n in desired.items():
            buy=n-held.get(s,{}).get('units',0)
            if buy<=0:continue
            q=marks[s]
            clipped=min(buy,affordable(q,spendable(a)))
            if clipped<buy:notes.append(s+' 已按可用现金向下取整')
            if clipped and -cost(q,clipped,'buy')[-1]>=USD:
                items.append(trade(a,q,clipped,'buy',reasons.get(s,'策略增持')))
            elif clipped:notes.append(s+' 本次增持不足 $1，保留现金')
        if not items and not risk_only:
            notes.append('没有需要执行的交易，请核对当前仓位和资金范围')
    for event in control:
        a['risk'][event['mode']]=(dict(date=event['day']) if event['tier']==2 else dict(reset=True,peak=nav))
    info=dict(source=source,revision=initial['revision'],before=usd(initial['cash']),after=usd(a['cash']),
              nav=usd(nav),orders=items,notes=notes,targets=targets,
              fees=usd(a['fees']-initial['fees']),slip=usd(a['slip']-initial['slip']),
              buys=sum(i['side']=='buy' for i in items),sells=sum(i['side']=='sell' for i in items))
    checked=info
    if mode=='manual' and items[0].get('execution')=='live':
        info['live']=True
        # A newer print at the same price is fine. Rebuild all economic terms,
        # including timestamp-independent session, FX, size and fees on confirmation.
        checked={**info,'orders':[{k:v for k,v in items[0].items() if k!='quoteAt'}]}
        checked.pop('nav')
    choice_version=sync.selection(initial)['version'] if mode!='manual' else None
    info['ticket']=fingerprint(dict(owner=getattr(dm,'owner_id',None),started=initial['opened'],intent=intent,preview=checked,control=control,
                                    selection=choice_version,auto=initial.get('autoEpoch',0),risk=risk_only))
    if mode!='manual':
        from .decision_log import freeze_candidates
        day=str(df.date.max().date())
        info["audit"]=dict(day=day,riskBefore=initial["risk"],
            candidates=freeze_candidates(dm,mode,marks,df,initial["holdings"],w,trace,premiums,day,risk_only))
    return info,a


def record_live(c,a):
    """Live prices are never replaced by a prior close during a foreground refresh."""
    nav,_=valuation(a,{})
    a['peak']=max(a['peak'],nav)
    for g in a['risk'].values():
        if g.get('reset'):g['peak']=max(g['peak'],nav)
    c.execute("INSERT OR REPLACE INTO marks VALUES(?,?)",(stamp()[:10],nav))
    save(c,a)


def commit_batch(c,dm,marks,frame,quote,updated,intent,origin,*,automatic=None):
    """One account, one reconciliation and one receipt format across both clients and the worker."""
    now=stamp()
    before=updated['revision']
    updated['revision']+=1
    if not automatic and intent['mode']!='manual':
        set_selection(updated,intent['mode'],intent['scope'],sync.selection(updated)['version'])
    extra={'automatic':True,**automatic} if automatic else {}
    from .order_bookkeeping import book_legacy
    from .decision_log import persist_batch
    decision=persist_batch(c,dm,initial=updated,quote=quote,intent=intent,extra=extra,marks=marks,frame=frame)
    for item in quote['orders']:
        entry=dict(**item,time=now,source=quote['source'],batch=before,origin=origin,
                   mode=intent['mode'],scope=intent.get('scope',''),**extra)
        entry["decisionId"]=decision
        entry.setdefault("quoteSource",marks.get(item["symbol"],{}).get("source","原始收盘参考"))
        entry.setdefault("quoteAt",item["day"])
        book_legacy(c,entry)
        log(c,entry)
    if extra.get('execution')=='live' or quote.get('live'):
        record_live(c,updated)
    else:
        observe(c,updated,marks,frame,dm.cfg['strategy'])
    receipt=dict(ticket=quote['ticket'],count=len(quote['orders']),revision=updated['revision'],
                 time=now,cash=usd(updated['cash']),source=quote['source'],**extra)
    c.execute('INSERT INTO batches VALUES(?,?)',(quote['ticket'],dump(dict(**receipt,intentHash=fingerprint(intent)))))
    return dict(**receipt,replayed=False)


class PracticeService:
    """One personal account per gateway data directory. No link to a broker or the CNY ledger."""
    def __init__(self,quotes=None):
        self.quotes=quotes or PracticeQuotes()
        self.lock=threading.RLock()

    def request(self,dm,action,args,premiums=None,*,origin='本机'):
        from . import practice_auto as auto
        from .lab_api import OPS, request as lab
        if action in OPS:
            return lab(dm,self.quotes,action,args,origin)
        if action=='paperAuto':
            return auto.configure(dm,self.quotes,args,origin,premiums)
        if action=='paperWatch':
            from .practice_live import focus
            return focus(dm,self.quotes,args,origin)
        if action=='paperProbe':
            from .practice_live import probe
            assert_keys(args,'')
            return probe()
        if action=='paperVersion':
            assert_keys(args,'')
            with sync.store(dm,writing=False) as db:
                a=sync.account(db)
                pm=sync.premiums(db) if premiums is None else premiums
                return dict(version=sync.version(dm,a,pm,self.quotes.source(dm)),
                            refresh=sync.progress(db),revision=a['revision'] if a else 0,favorites=sync.read(db,'favorites',[]),
                            selection=sync.selection(a),auto=auto.status(db))
        if action=='paperStrategy':
            assert_keys(args,'mode scope version')
            with transaction(dm) as (db,a):
                if auto.enabled(db):raise ValueError('请先关闭自动交易，再调整策略或资金范围')
                pm=sync.premiums(db) if premiums is None else premiums
                prior=sync.version(dm,a,pm,self.quotes.source(dm))
                choice=set_selection(a,args['mode'],args['scope'],args['version'])
                save(db,a)
                return dict(selection=choice,previousVersion=prior,
                            version=sync.version(dm,a,pm,self.quotes.source(dm)))
        if action=='paperBars':
            assert_keys(args,'symbol')
            with sync.store(dm,writing=False) as db:
                sync.account(db)
                result=self.quotes.bars(dm,args['symbol'])
                if auto.is_live(auto._state(db)):
                    from .practice_tape import bars
                    result["samples"]=bars(db,args["symbol"])
                return result
        if action=='paperRefresh':
            assert_keys(args,'')
            return self.quotes.start(dm)
        if action=='paperProgress':
            assert_keys(args,'')
            return self.quotes.info(dm)
        if action=='paperFind':
            assert_keys(args,'symbol')
            return self.quotes.find(dm,args['symbol'])
        if action not in ('paperState','paperClaim','paperPlan','paperTrade','paperHistory'):
            raise ValueError('未提供此模拟操作')
        versioned='version' in args
        if action=='paperPlan':assert_keys(args,'intent revision version' if versioned else 'intent revision')
        elif action=='paperTrade':assert_keys(args,'intent revision ticket version' if versioned else 'intent revision ticket')
        elif action=='paperHistory':assert_keys(args,'before')
        else:assert_keys(args,'')
        with self.lock,transaction(dm) as (c,a):
            if premiums is None:premiums=sync.premiums(c)
            if action=='paperHistory':
                before=args['before']
                if type(before)!=int or before<1 or before>2**53:raise ValueError('请重新读取流水')
                return dict(history=[dict(id=k,**json.loads(v)) for k,v in c.execute(
                    "SELECT id,record FROM events WHERE id<? ORDER BY id DESC LIMIT 150",(before,))])
            if action=='paperTrade':
                t=args.get('ticket')
                if not isinstance(t,str) or not re.fullmatch('[0-9a-f]{64}',t):raise ValueError('请先生成本次交易预览')
                stored=c.execute('SELECT receipt FROM batches WHERE ticket=?',(t,)).fetchone()
                if stored:
                    previous=json.loads(stored[0])
                    if previous.pop('intentHash')!=fingerprint(args['intent']):raise ValueError('交易预览已更改')
                    return dict(**previous,replayed=True)
            if versioned and args['version']!=sync.version(dm,a,premiums,self.quotes.source(dm)):
                raise ValueError('账户、策略或行情已更新，请重新预览')
            market_key=dm.fingerprint()
            marks,frame,_=self.quotes.book(dm)
            created=False
            if action=='paperClaim' and not a:
                # A partial restore must not create a second opening credit.
                if sync.read(c,'granted') or c.execute('SELECT 1 FROM events LIMIT 1').fetchone():
                    raise ValueError('账本已有资金记录，请联系管理员恢复账户')
                a=fresh_account()
                c.execute('INSERT INTO profile VALUES (1,?)',(dump(a),))
                sync.put(c,'granted',True)
                log(c,dict(time=a['opened'],side='gift',label='开户赠金',delta=1000.,cash=1000.,origin=origin,
                           source='仅限模拟',symbol='',day=a['opened'][:10]))
                created=True
            live=auto.is_live(auto._state(c))
            live_prices={}
            if live:
                from .practice_live import current_quotes
                live_prices=current_quotes(c,marks)
                # A stale print is valuation-only. Do not replace it with a daily
                # close or allow a manual ticket to bypass the live price checks.
                marks={**marks,**live_prices}
            else:
                observe(c,a,marks,frame,dm.cfg['strategy'])
            if action in ('paperState','paperClaim'):
                available=[]
                for q in marks.values():
                    held=a and a['holdings'].get(q['symbol'])
                    block=buy_rule(q,dm,premiums)
                    unavailable=live and q['symbol'] not in live_prices
                    if unavailable:block='等待有效的 OpenD 实时报价'
                    older=bool(held and q['day']<held['quote']['day'])
                    if older and not live:block='等待最新收盘行情，现有报价早于持仓估值'
                    available.append(dict(**q,maxBuy=affordable(q,spendable(a) if a else GIFT)/1000 if not block else 0,
                                          maxSell=sellable(a,q['symbol'])/1000 if held else 0,note=block,waiting=unavailable,
                                          staleHolding=older and not live))
                version=sync.version(dm,a,premiums,self.quotes.source(dm))
                if dm.fingerprint()!=market_key:version='refresh'
                return dict(account=overview(c,a,live_prices if live else marks),quotes=available,created=created,
                            favorites=sync.read(c,'favorites',[]),
                            refresh=sync.progress(c),fee=FEE/SCALE,slip=SLIP/SCALE,
                            asof=str(frame.date.max().date()),choices=list(MODES),strategies=STRATEGIES,
                            selection=sync.selection(a),auto=auto.status(c),version=version,
                            workspace=getattr(dm,'account_number',None) or sync.workspace_id(dm.data_dir))
            if not a:raise ValueError('请先开通模拟账户，领取 1,000 虚拟美元')
            if auto.enabled(c) and isinstance(args['intent'],dict) and args['intent'].get('mode')!='manual':
                raise ValueError('自动交易已接管调仓，请先关闭再手动运行策略')
            if live and (not isinstance(args['intent'],dict) or not isinstance(args['intent'].get('symbol'),str)
                         or args['intent']['symbol'] not in live_prices):
                raise ValueError('盘中模式只允许按有效实时报价模拟交易')
            if type(args['revision'])!=int or args['revision']!=a['revision']:
                raise ValueError('模拟账户已变化，请刷新后重新预览')
            quote,updated=plan(dm,a,marks,frame,premiums,args['intent'])
            if dm.fingerprint()!=market_key:raise ValueError('行情正在更新，请重新预览')
            if action=='paperPlan':return quote
            if args['ticket']!=quote['ticket']:raise ValueError('报价或策略已变化，请重新预览')
            if not quote['orders']:raise ValueError('没有待执行的模拟交易')
            return commit_batch(c,dm,marks,frame,quote,updated,args['intent'],origin)


@lru_cache(maxsize=8)
def desktop_service(directory):
    """Keep the refresh worker alive across Streamlit reruns. State lives in SQLite."""
    return PracticeService()

