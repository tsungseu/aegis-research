const {quoted,numbers}=require('./practice')
const fields=[['takeBps','止盈'],['stopBps','止损'],['trailBps','移动止损']]
const phases={ready:'连接中',offline:'未连接',waiting:'等待行情',live:'监控中',partial:'部分可用',standby:'空仓观察'}
const daily={ready:'等待收盘',checking:'检查中',waiting:'暂缓执行',done:'已检查',off:'已关闭'}
function defaults(auto){
 const p=auto.protection||{takeBps:800,stopBps:300,trailBps:0}
 const risk={}
 fields.forEach(([key])=>{risk[key]=String(p[key]/100)})
 return {execution:auto.execution||'close',minutes:auto.minutes||15,risk,interval:auto.interval||5}
}
function params(data){
 const result={execution:'live',interval:data.minutes}
 for(const [k,label] of fields){
  const text=String(data.risk[k]).trim(),n=Math.round(100*Number(text)),max=k==='takeBps'?500:95
  if(!/^\d{1,3}(?:\.\d{1,2})?$/.test(text)||n>max*100||n<10&&!(k==='trailBps'&&n===0)){
   throw Error(label+'为 0.1%–'+max+'%，最多两位小数'+(k==='trailBps'?'，填 0 关闭':''))
  }
  result[k]=n
 }
 return result
}
function describe(a){
 const active=a.enabled&&a.execution==='live'
 const stream=a.live||{}
 const rows=(stream.rows||[]).map(r=>({...r,quantity:numbers(r.qty),
    mark:r.eligible?quoted(r.price):'—',target:r.take?quoted(r.take):'—',
    floor:r.stop?quoted(r.stop):'—',time:r.quoteAt?r.quoteAt.slice(11,19):'—',
    state:r.reason||(r.qty?'监控中':'等待调仓')}))
 return {intraday:active,phaseText:active?phases[a.phase]||'等待核验':daily[a.phase],
  pending:active?a.phase!=='live':a.phase==='waiting',rows}
}
function report(p){
 if(!p.connected)return p.message
 const venues={US:'美股',HK:'港股',CN:'A 股'}
 return p.markets.length?'已连接 · '+p.markets.map(k=>venues[k]).join(' / '):'未核验到实时行情权限'
}
function grant(title,p){
 return `${title} · 每 ${p.interval} 分钟调仓，按有效报价检查止盈 ${p.takeBps/100}%、止损 ${p.stopBps/100}%、移动止损${p.trailBps?p.trailBps/100+'%':'关闭'}。管理全部模拟持仓，含手动买入，后续无需逐笔确认。请保持电脑与 OpenD 在线，断线时无法执行止损，重连后自动继续。`
}
module.exports={fields,defaults,params,describe,report,grant}
