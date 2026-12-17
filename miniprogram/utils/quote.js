const u=require('./ui')
function headline(asset,live){
  const q=live||asset.quote||{},p=q.last,prev=q.prev,change=u.finite(p)&&u.finite(prev)?p-prev:null
  const fields=[['最高',q.high],['今开',q.open],['成交量',q.vol],['最低',q.low],['昨收',prev],['成交额',q.turnover]]
  return {
    name:u.name(asset),symbol:asset.symbol,venue:u.venue(asset),market:asset.market,region:u.region(asset),
    unit:asset.currency,prev:u.finite(prev)?prev:null,side:u.side(change),last:u.price(p),diff:u.signed(change,p<100?3:2),percent:u.pct(q.delta),
    time:live?(q.time||'报价时间待确认'):asset.day||'尚无收盘价',
    source:live?(q.suspended?'停牌':'富途报价'):'复权收盘',isLive:!!live,
    values:fields.map(([label,n],idx)=>({label,side:[0,1,3].includes(idx)&&u.finite(n)&&prev?u.side(n-prev):'',
      value:idx===2||idx===5?u.qty(n):u.price(n)}))
  }
}
function depth(book){
  const bids=book&&book.bids||[],asks=book&&book.asks||[]
  const buy=bids.reduce((s,r)=>s+r[1],0),sell=asks.reduce((s,r)=>s+r[1],0)
  const max=Math.max(1,...bids.concat(asks).map(r=>r[1]))
  const sum=buy+sell,ratio=sum?buy/sum:0
  const format=a=>a?{p:u.price(a[0]),v:u.qty(a[1]),n:u.qty(a[2]),width:(a[1]/max*100).toFixed(2)}:{p:'—',v:'—',n:'—',width:0}
  return {ready:!!sum,ratio:(ratio*100).toFixed(2),pct:sum?u.pct(ratio,1).replace('+',''):'—',
    inverse:sum?u.pct(1-ratio,1).replace('+',''):'—',buy:u.qty(buy),sell:u.qty(sell),
    time:[book&&book.askAt||'',book&&book.bidAt||''].sort()[1],
    count:Math.max(bids.length,asks.length),
    rows:[0,1,2,3,4].map(i=>({id:i+1,b:format(bids[i]),a:format(asks[i])}))}
}
function tape(raw,direction){
  return raw.filter(x=>!direction||x[3]===direction).slice(0,100).map(row=>{
    const [time,p,v,d,seq,type]=row
    return {seq,day:time.slice(0,10),time:time.slice(11,23),price:u.price(p),volume:u.qty(v),
      side:d==='BUY'?'rise':d==='SELL'?'fall':'flat',label:d==='BUY'?'↑ 买入':d==='SELL'?'↓ 卖出':'– 中性',type}
  })
}
function signal(h,a){
  const j=h.diag.findIndex(r=>r['代码']===a.symbol),x=h.diag[j]
  if(!x)return {rank:'—',status:a.watch_only?'仅自选观察':'防御资产',lines:[],reason:a.watch_only?'加入轮动池后参与选股及回测':'用于配置策略的剩余资金'}
  return {status:x['风控状态'],reason:x['诊断明细'],rank:(j+1)+' / '+h.diag.length,
    lines:[['目标仓位',u.pct(x['目标权重'],1).replace('+','')],['动量得分',u.signed(x['动量得分'],4)],['均线偏离',x['MA20偏离']],
      ['吊灯止损 ¥',u.price(x['吊灯止损线'])],['年化波动',u.pct(x['年化波动率']).replace('+','')],['QDII 溢价',x['QDII溢价']]]
      .map(b=>({k:b[0],v:b[1]}))}
}
module.exports={headline,depth,tape,signal}
