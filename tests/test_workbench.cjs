const test=require('node:test')
const assert=require('node:assert/strict')
const {Workbench}=require('../miniprogram/utils/workbench')
const {render}=require('../miniprogram/pages/lab/views')

function delay(){
 let resolve
 const promise=new Promise(done=>{resolve=done})
 return {resolve,promise}
}
function desk(api,notify=()=>{}){
 const m=new Workbench(api,()=>{},notify)
 const securities=['QQQ','AAPL','SPY'].map(symbol=>({symbol,name:symbol,market:'US',currency:'USD',local:40,kind:symbol==='AAPL'?'stock':'etf'}))
 m.ingest({groups:[],favorites:[],account:{positions:[]},schema:{securities},marketRev:'A',auto:{epoch:1,enabled:true}})
 m.ready=true
 return m
}
test('行情｜迟到的报价、越线事件和其他周期的消息不更新当前证券',async()=>{
 const gate=delay(),seen=[]
 const m=desk(async()=>gate.promise,s=>seen.push(s))
 const old=m.watch(m.v)
 m.v++
 m.selected='AAPL'
 gate.resolve({symbol:'QQQ',interval:1,fired:[{symbol:'QQQ',direction:'above',threshold:20}]})
 await old
 m.api=async()=>({symbol:'AAPL',interval:15})
 await m.watch(m.v)
 assert.deepEqual(m.stream,{})
 assert.deepEqual(seen,[])
})
test('行情｜快速连续切股只展示最后一个目标的 K 线和报价，清空手数及预览',async()=>{
 const gate=delay(),observed=[]
 const m=desk(async(op,x)=>{
  if(op==='labBars'){
   const symbol=x.symbols[0]
   if(symbol==='AAPL')await gate.promise
   return {items:[{symbol}]}
  }
  assert.equal(op,'quoteSnapshot')
  observed.push(x.symbol)
  return {symbol:x.symbol,interval:x.interval}
 })
 m.order.qty='10';m.confirmation={symbol:'QQQ'}
 const first=m.run('select','AAPL')
 await m.run('select','SPY')
 await m.run('select','QQQ')
 gate.resolve()
 await first
 assert.equal(m.order.qty,'')
 assert.equal(m.confirmation,null)
 assert.deepEqual(observed,['QQQ'])
 assert.equal(m.selected,'QQQ')
 assert.equal(m.stream.symbol,m.selected)
 assert.equal(m.bars[0].symbol,m.selected)
 assert.equal(m.busy,false)
})
test('行情｜离线分时和分钟蜡烛使用交易所时间，保留原始时间戳',()=>{
 const m=desk(async()=>{})
 const stamp='2026-12-18 09:30:00'
 const utc='2026-12-18T14:30:00Z'
 m.bars=[{symbol:'QQQ',localTimes:[stamp],zone:'America/New_York',bars:[[utc,2,5,1,4,12]]}]
 m.period='line'
 assert.deepEqual(render(m).charts.price0.rows,[[stamp,4]])
 m.period='1'
 assert.deepEqual(render(m).charts.price0.rows,[[stamp,2,5,1,4,12]])
 assert.equal(m.bars[0].bars[0][0],utc)
})
test('授权｜停机回执缺失、仍启用及已确认后刷新失败三种状态分开',async()=>{
 for(const reply of [null,{acknowledged:true,auto:{enabled:true}},{acknowledged:false,auto:{enabled:false}}]){
  const m=desk(async()=>reply)
  await assert.rejects(m.stop(),/关闭未确认/)
  assert.equal(m.stopUnknown,true)
  assert.equal(m.auto.enabled,true)
 }
 const m=desk(async op=>{
  if(op==='autoStop')return {acknowledged:true,auto:{enabled:false,epoch:2}}
  throw Error('网络异常')
 })
 await assert.rejects(m.stop(),/网络异常/)
 assert.equal(m.stopUnknown,false)
 assert.equal(m.auto.enabled,false)
 assert.equal(m.auto.epoch,2)
})
test('行情｜仅市场版本变化时，轮询也要更新证券与历史线',async()=>{
 const seen=[]
 const m=desk(async(op,x)=>{
  seen.push(op)
  if(op==='quoteSnapshot')return {symbol:'QQQ',interval:1}
  if(op==='labBars')return {items:[{symbol:'QQQ',day:'2026-12-22'}]}
  if(op==='labBundle')assert.equal(x.marketRev,'A')
  return {auto:m.auto,marketRev:'B',favorites:[],schema:{securities:[{symbol:'QQQ',day:'2026-12-22'}]}}
 })
 await m.poll()
 await m.poll()
 assert.deepEqual(seen,['quoteSnapshot','labStatus','labBundle','labBars','quoteSnapshot','labStatus'])
 assert.equal(m.quote.day,m.bars[0].day)
 assert.equal(m.quote.day,'2026-12-22')
})
test('回测｜缺跨市场数据时提供可运行的美股组合，补全后包括全球 ETF 模板',()=>{
 const m=desk(async()=>{})
 m.schema.templates=['etf','stock','mixed','global'].map(template=>({rules:{template}}))
 m.d.ranges={start:'2026-10-08',end:'2026-12-16',missingDaily:['CNY=X']}
 m.testExample('daily')
 assert.equal(m.testParams().choices.length,3)
 m.d.ranges.missingDaily=[]
 m.testExample('daily')
 assert.equal(m.testParams().choices.length,4)
})
