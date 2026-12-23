const u=require('./ui')
const numbers=v=>Number(v).toFixed(3).replace(/\.?0+$/,'')
// The ledger stores integer microdollars. Round those integers before displaying cents.
function money(x,d=2){
 if(!u.finite(x))return '—'
 const scale=10**(6-d),n=Math.round(Math.abs(x)*1e6)
 return (x<0?'-':'')+'$'+u.fmt(Math.floor((n+scale/2)/scale)/10**d,d)
}
const change=(x,d=Math.abs(x)>0&&Math.abs(x)<.01?4:2)=>u.finite(x)?(x>0?'+':x<0?'-':'')+money(Math.abs(x),d):'—'
const amount=n=>money(n,n<.01&&n>0?4:2)
const quoted=n=>money(n,n>=1?2:4)
const denom=a=>a.kind==='stock'?'股票':'ETF'
function asset(a){
 if(!a)return {}
 return {...a,kindName:denom(a),ticker:a.market+' · '+denom(a),usd:quoted(a.price),delta:u.pct(a.move),
   tone:u.side(a.move),localPrice:u.price(a.local),unit:numbers(a.step/1000),limit:numbers(a.maxBuy||0),
   held:numbers(a.maxSell||0),spark:u.spark(a.trend),when:a.live?a.quoteAt.slice(11,19)+' 实时':a.day+(a.waiting?' 收盘参考':' 收盘')}
}
function matches(pool,query,kind,favorites=[]){
 const s=String(query||'').trim().toUpperCase()
 const rank=['AAPL','QQQ','NVDA','SPY','TSLA','VOO','MSFT','GLD','RBLX','VKTX','510300.SH','3033.HK']
 const weight=q=>q.symbol===s?-10:q.maxSell>0?-5:rank.includes(q.symbol)?rank.indexOf(q.symbol):100
 return pool.filter(a=>(!kind||kind==='all'||a.kind===kind||(kind==='held'&&a.maxSell>0)||(kind==='stars'&&favorites.includes(a.symbol)))
  &&(!s||(a.symbol+' '+a.name+' '+a.group).toUpperCase().includes(s))).sort((a,b)=>weight(a)-weight(b)||a.symbol.localeCompare(b.symbol))
}
function events(rows){
 return rows.map(t=>({...t,stamp:t.time.slice(5,16).replace('T',' '),quantity:t.qty?numbers(t.qty):'',
  priceText:t.price?money(t.price,4):'',when:t.quoteAt?'盘中 '+t.quoteAt.slice(5,19).replace('T',' '):t.day,cashText:money(t.cash),effect:change(t.delta),reason:t.why||t.source,
  tone:t.side==='buy'?'rise':t.side==='sell'?'fall':'amber',fees:amount(t.fee),caption:t.side==='gift'?'入账':t.day}))
}
function wallet(a){
 if(!a.active)return a
 return {...a,nav:money(a.equity),pnl:change(a.profit),pct:u.pct(a.ret),tone:u.side(a.profit),available:money(a.available??a.cash),
  held:money(a.marketValue),closed:change(a.realized),open:change(a.unrealized),feesText:amount(a.fees+a.slip),
  draw:u.pct(a.drawdown),history:events(a.history),positions:a.positions.map(p=>({...p,
    tone:u.side(p.pnl),quantity:numbers(p.qty),pnlText:change(p.pnl),pct:u.pct(p.ret),avgText:money(p.avg,4),
    mark:quoted(p.price),value:money(p.marketValue),weight:u.pct(p.marketValue/a.equity,1).replace('+','')}))}
}
function preview(q){
 return {...q,start:money(q.before),end:money(q.after),feesText:amount(q.fees),slipText:amount(q.slip),
  orders:q.orders.map(x=>({...x,tone:x.side==='buy'?'rise':'fall',quantity:numbers(x.qty),fill:money(x.price,4),
   referenceText:money(x.reference,4),when:x.quoteAt?'盘中 '+x.quoteAt.slice(5,19).replace('T',' '):x.day+' 收盘',cashText:change(x.delta),feeText:amount(x.fee)})),
  targets:q.targets.map(t=>({...t,pct:u.pct(t.weight,1).replace('+',''),value:money(t.budget)}))}
}
function part(q,side,p){
 const total=Math.round(1000*(side==='sell'?q.maxSell:q.maxBuy))
 return numbers(Math.floor(total*p/100/q.step)*q.step/1000)
}
function calc(q,n,side){
 if(q.staleHolding)return {price:'—',total:'—',fee:'—',error:q.note}
 if(q.waiting)return {price:'—',total:'—',fee:'—',error:'等待有效的富途实时报价，暂不可交易'}
 const buy=side==='buy',qty=Number(n),milli=Math.round(qty*1000)
 const bps=Math.round((q.slipRate??.0015)*1e4)
 const price=Math.floor((Math.round(q.price*1e6)*(10000+(buy?bps:-bps))+5000)/10000)
 const gross=Math.floor((price*milli+500)/1000)
 const fee=Math.floor((gross*Math.round((q.feeRate??.0008)*1e4)+5000)/10000)
 const cash=(gross+(buy?fee:-fee))/1e6
 return {price:money(price/1e6,4),total:amount(qty>0?cash:0),fee:amount(qty>0?fee/1e6:0),
  error:n===''?'':!(/^(?:0|[1-9]\d{0,8})(?:\.\d{1,3})?$/.test(n))||qty<=0?'请输入有效股数':
  milli%q.step?'最小交易单位为 '+numbers(q.step/1000)+' 股':buy&&q.note?q.note:
  qty>(buy?q.maxBuy:q.maxSell)?(buy?'可用虚拟资金不足':'可卖股数不足'):''}
}
module.exports={numbers,asset,matches,events,wallet,preview,part,calc,money,quoted}
