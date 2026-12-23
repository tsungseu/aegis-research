// Generated from miniprogram/utils/workbench.js by tools/build-preview.cjs
/* Shared, UI-independent state machine for the two Aegis clients. */
const pages=[['board','行情交易','candles'],['orders','委托成交','order'],['editor','策略工坊','sliders'],
 ['test','历史回测','research'],['audit','决策复盘','list'],['replay','行情演练','play'],['data','行情数据','database']]
const periods=[['line','分时'],['1','1分'],['3','3分'],['5','5分'],['15','15分'],['30','30分'],['60','60分'],['1d','日K']]
const comparisons=[['gt','大于'],['gte','不低于'],['lt','小于'],['lte','不高于'],['eq','等于']]
const policies=[['risk_first','风控优先'],['manual_first','手动优先'],['auto_manage','量化完全接管']]
const methods=[['template','模板分配'],['inverse_vol','反波动率'],['equal','等权']]
const cadences=[['weekly','每周末'],['monthly','每月末'],['daily','每日'],['schedule','按策略周期']]
const jobNames={researchCheck:'检查区间',researchStart:'历史回测',marketSync:'同步行情',samplePrepare:'准备样本'}
const jobStates={queued:'已排队',running:'运行中',done:'已完成',failed:'未完成',cancelled:'已取消',cancelling:'正在取消'}
const sections=[['trades','逐笔成交'],['orders','历史委托'],['risks','风控事件'],['decisions','筛选记录'],['curve','净值明细'],['intraday','盘中净值']]
const active=x=>x&&['queued','running','cancelling'].includes(x.status)
const copy=x=>JSON.parse(JSON.stringify(x))
const num=(n,p=2)=>n===null||n===undefined||n===''||!Number.isFinite(+n)?'—':(+n).toLocaleString('en-US',{minimumFractionDigits:p,maximumFractionDigits:p})
const money=(n,p=2)=>n==null?'—':'$'+num(n,p)
const percent=(n,p=2)=>n==null?'—':(n>0?'+':'')+num(n*100,p)+'%'
const sign=n=>n>0?'pos':n<0?'neg':''
const symList=s=>[...new Set(String(s||'').toUpperCase().trim().split(/[,，、\s]+/).filter(Boolean))]
const rowKey=x=>x.strategyId||x.groupId||x.id
const vmGet=(obj,path)=>path.split('.').reduce((o,k)=>o==null?undefined:o[k],obj)
const newId=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)+'-'+Math.random().toString(36).slice(2,9)
const getName=(list,key)=>(list.find(x=>String(x[0])===String(key))||[])[1]||String(key||'')
const plain=o=>Object.keys(o).reduce((r,k)=>{if(o[k]!==''&&o[k]!=null)r[k]=o[k];return r},{})
const allInputs=[
 ['rank.window','动量窗口','日',1],['allocate.top','入选上限','只 / 组',1],['allocate.capBp','单只上限','%',100],
 ['allocate.stocksBp','个股预算','%',100],['exit.atrDays','ATR 窗口','日',1],['exit.atrFactor','吊灯倍数','倍',1],
 ['exit.maBreakDays','连续破均线','日',1],['exit.stopBps','盘中止损','%',100],['exit.takeBps','盘中止盈','%',100],
 ['exit.trailBps','移动止损','% · 0 关闭',100]]
const sampleChoices=['mixed','global'].map(template=>({rules:{template,schema:2,baseFilter:false,allocate:{method:'equal'}}}))
const initialOrder=()=>({side:'buy',type:'limit',qty:'',limit:''})
const trialLabel=x=>x.version?'v'+x.version:'模板'
const ruleName={pool:'名单',where:'条件',rank:'排序',allocate:'仓位',exit:'风控',schedule:'周期',
 template:'模板',currency:'币种',baseFilter:'基础筛选',all:'全部',any:'任一',field:'指标',window:'窗口',order:'方向',
 method:'方法',top:'入选数',capBp:'仓位上限 / bp',stocksBp:'个股预算 / bp',stopBps:'止损 / bp',
 takeBps:'止盈 / bp',trailBps:'移动止损 / bp',atrDays:'ATR 周期',atrFactor:'吊灯倍数',maBreakDays:'破均天数',
 interval:'交易日',minutes:'分钟',execution:'检查方式',members:'证券',type:'类型',groupId:'分组'}
const fieldTitle=path=>String(path).split('.').map(k=>ruleName[k]||k).join(' / ')
const shapeDiff=x=>typeof x==='object'?JSON.stringify(x):String(x??'—')
const previewList=x=>x.slice().sort((a,b)=>(b.weight||0)-(a.weight||0)||(a.rank||9999)-(b.rank||9999))
function definedAmount(v){
 if(String(v).trim()===''||!Number.isFinite(+v))throw Error('请核对数值，不能留空。')
 return +v
}
class Workbench {
 constructor(api,paint,notify){
  this.api=api;this.paint=paint;this.notify=notify;this.client=newId();this.v=0;this.gone=false
  this.tab='board';this.ready=false;this.busy=false;this.online=true;this.error='';this.selected='QQQ'
  this.boardGroup='all';this.period='1d';this.grid=false;this.search='';this.order=initialOrder()
  this.alert={price:'',direction:'above'};this.sheet='';this.group={name:'',members:[],revision:0};this.searchGroup=''
  this.historySection='orders';this.events=[];this.eventFilter={symbol:'',day:'',source:'',orderId:''};this.hasMore=false
  this.editorStep='filters';this.policy='risk_first';this.conditions=[];this.logic='all';this.fixed=''
  this.auditFilter={day:'',symbol:'',strategyId:'',version:'',result:'',decisionId:''};this.auditRows=[]
  this.reportIndex=0;this.reportSection='trades';this.lines=[];this.job=null;this.jobs=[]
  this.replay={active:false};this.replayChoice='etf';this.scenario='touch';this.replaySymbol='QQQ'
  this.test={period:'1d',start:'',end:'',symbols:'',scope:'all',cadence:'weekly',capital:'1000',minutes:'15',benchmark:'SPY',participation:'1',sample:false}
  this.importSpec={symbol:'QQQ',period:'1m',zone:'America/New_York',label:'start',adjust:'raw',replace:false}
  this.syncSpec={symbols:'AAPL, QQQ, 510300.SH, SPY, CNY=X',source:'free',period:'both',start:'',end:'',replace:false}
  this.archives=[];this.bars=[];this.stream={};this.activeTimers=true;this.selectedRound=null;this.loaded=false;this.groupId=''
 }
 async boot(tab='board',symbol=''){
  this.gone=false;this.tab=pages.some(x=>x[0]===tab)?tab:'board'
  if(symbol)this.selected=symbol
  try{
   const d=await this.api('labBundle',{initial:true})
   if(this.gone)return
   this.ingest(d)
   this.test.start=d.ranges.start||'';this.test.end=d.ranges.end||''
   if(d.ranges.missingDaily?.length)this.test.scope='us'
   this.syncSpec.start=d.sample.start||this.test.start;this.syncSpec.end=d.sample.end||this.test.end
   this.template('etf')
   this.ready=true;this.paint('init')
   await this.visit(this.tab)
  }catch(e){this.fail(e)}
  this.timer()
 }
 ingest(d){
  this.d={...this.d,...d};this.auto=d.auto;this.online=true;this.lastSync=Date.now()
  if(d.schema){
   this.schema=d.schema;this.securities=d.schema.securities;this.instruments={}
   for(const s of this.securities)this.instruments[s.symbol]=s
   if(!this.instruments[this.selected])this.selected=this.securities[0].symbol
  }
  this.stopUnknown=false
  if(!this.policyChanged)this.policy=d.auto.policy&&d.auto.enabled?d.auto.policy:'risk_first'
 }
 async refresh(initial=false){
  const prev=this.d?.marketRev,v=this.v
  const d=await this.api('labBundle',{initial,marketRev:prev||''})
  if(!this.gone&&v===this.v){
   this.ingest(d)
   if(this.tab==='board'&&prev!==d.marketRev)await this.charts()
  }
 }
 fail(e){
  if(this.gone)return
  this.error=e.message||String(e)
  if(/响应|未连接到|连接中断|离线|断开|无法连接|网络异常|Network|超时|无法访问|断线|未确认/.test(this.error))this.online=false
  this.paint('error')
 }
 timer(){
  clearTimeout(this.t)
  if(this.gone)return
  this.t=setTimeout(async()=>{
   if(!this.gone&&this.activeTimers&&!this.busy&&this.ready){
    try{await this.poll()}catch(e){this.fail(e)}
   }
   this.timer()
  },this.tab==='replay'&&this.replay.status==='playing'?480:1050)
 }
 async poll(){
  const v=this.v
  if(this.tab==='replay'){
   const r=await this.api('replayState',this.past?{sessionId:this.replay.sessionId}:{})
   if(this.gone||this.busy||v!==this.v)return
   if(r.sessionId!==this.replay.sessionId||r.status!==this.replay.status||r.revision!==this.replay.revision||
      r.cursor!==this.replay.cursor||r.accountRev!==this.replay.accountRev||!this.online){
    if(!this.online)this.error=''
    this.online=true;this.setReplay(r);this.paint('replay')
   }
   return
  }
  if((this.tab==='test'||this.tab==='data')&&active(this.job)){
   const status=await this.api('jobStatus',{jobId:this.job.jobId})
   if(this.gone||this.busy||v!==this.v)return
   this.job=status
   if(!active(status))await this.jobDone(status)
   this.paint('job')
  }
  if(this.tab==='board'&&!this.sheet)await this.watch(v)
  const d=await this.api('labStatus')
  if(this.gone||this.busy||v!==this.v)return
  if(!this.online){this.error='';this.online=true;this.stopUnknown=false;this.paint('reconnect')}
  if(d.marketRev!==this.d.marketRev||d.revision!==this.d.revision||d.accountRev!==this.d.accountRev||d.auto.epoch!==this.auto.epoch||
     d.auto.phase!==this.auto.phase||d.auto.updated!==this.auto.updated||String(d.favorites)!==String(this.d.favorites)){
   await this.refresh()
   if(this.tab==='audit'&&!this.selectedRound&&!this.auditOffset)await this.audit()
   if(this.tab==='orders'&&this.hasFilter)await this.orderHistory()
   if(this.tab==='test'||this.tab==='data'){
    const prior=this.job
    await this.listJobs()
    if(this.job&&active(prior)&&!active(this.job)&&prior.jobId===this.job.jobId)await this.jobDone(this.job)
    this.d.sample=await this.api('sampleInfo')
    if(this.tab==='data')await this.inventory()
   }
   if(!this.gone&&v===this.v)this.paint('update')
  }
  this.lastSync=Date.now()
 }
 leave(){this.gone=true;this.v++;clearTimeout(this.t);this.release()}
 release(){
  if(this.watching){this.api('quoteRelease',{client:this.client}).catch(()=>{});this.watching=false}
 }
 async visit(tab){
  const v=++this.v
  if(this.tab==='board'&&tab!=='board')this.release()
  if(tab==='replay'&&this.tab!==tab||this.tab==='replay'&&tab!==this.tab){
   this.order=initialOrder();this.selectedRound=null;this.roundRows=[];this.roundNext=null
  }
  this.tab=tab;this.sheet='';this.error='';this.confirmation=null
  this.paint('section')
  if(tab==='board'){
   this.stream={};await this.refresh()
   if(this.gone||v!==this.v)return
   await this.charts()
   if(!this.gone&&v===this.v)await this.watch(v)
  }
  if(tab==='orders'){this.hasFilter=false;this.eventFilter={symbol:'',day:'',source:'',orderId:''};await this.refresh()}
  if(tab==='test'||tab==='data'){
   await this.listJobs()
   this.d.sample=await this.api('sampleInfo')
   if(tab==='data')await this.inventory()
  }
  if(tab==='audit'&&!this.selectedRound)await this.audit()
  if(tab==='replay'){this.past=false;this.setReplay(await this.api('replayState'))}
  this.paint('loaded')
 }
 set(key,value){
  const keys=key.split('.'),k=keys.pop()
  const o=keys.reduce((a,b)=>a[b],this)
  o[k]=value
  if(/^(r\.|conditions\.|logic|name|fixed|binding)/.test(key)){this.changed=true;this.trial=null}
  if(key==='policy')this.policyChanged=true
  if(key.startsWith('order.'))this.confirmation=null
 }
 get inReplay(){return this.tab==='replay'}
 get symbol(){return this.inReplay?this.replaySymbol:this.selected}
 get quote(){return this.inReplay?(this.replay.marks||[]).find(x=>x.symbol===this.symbol)||{}:this.instruments[this.selected]||{}}
 get choices(){return this.schema.templates.map(x=>[x.rules.template,x.name]).concat(
  this.d.strategies.filter(d=>d.latest).map(d=>[d.strategyId,d.name+' · v'+d.latest]))}
 get position(){
  const rows=this.inReplay?this.replay.positions:this.d.account.positions
  return (rows||[]).find(x=>x.symbol===this.symbol)||{}
 }
 shown(){
  const g=this.boardGroup,search=this.search.toUpperCase().trim(),group=this.d.groups.find(x=>x.groupId===g)
  let symbols=group?group.members:g==='fav'?this.d.favorites:g==='held'?this.d.account.positions.map(x=>x.symbol):
   [...new Set(['QQQ','AAPL','SPY','NVDA','GLD','510300.SH','MSFT','3033.HK',...this.securities.map(s=>s.symbol)])]
  return symbols.map(s=>this.instruments[s]).filter(s=>s&&(!['stock','etf'].includes(g)||s.kind===g)&&
   (!search||(s.symbol+' '+s.name+' '+s.market).toUpperCase().includes(search)))
 }
 async watch(v){
  const names=this.shown().map(q=>q.symbol),symbol=this.selected,interval=Number(this.period)||1
  this.watching=true
  const snap=await this.api('quoteSnapshot',{client:this.client,symbol,interval,symbols:names})
  if(v!==this.v||this.gone||this.tab!=='board'||snap.symbol!==this.selected||snap.interval!==interval)return
  for(const f of snap.fired||[])this.notify(f.symbol+' '+(f.direction==='above'?'上穿 ':'下穿 ')+f.threshold)
  if(JSON.stringify(snap)!==JSON.stringify(this.stream)){this.stream=snap;this.paint('quote')}
 }
 async charts(){
  const v=this.v
  const names=[...new Set([this.selected,...this.shown().map(q=>q.symbol)])].slice(0,this.grid?4:1)
  const reply=await this.api('labBars',{symbols:names,period:this.period,sample:true})
  if(!this.gone&&v===this.v){this.bars=reply.items;this.paint('chart')}
 }
 async select(symbol){
  const v=++this.v
  this.order=initialOrder();this.confirmation=null;this.sheet='';this.alert.price=''
  if(this.inReplay){this.replaySymbol=symbol;return}
  this.selected=symbol;this.bars=[];this.stream={}
  this.paint('select')
  await this.charts()
  if(!this.gone&&v===this.v)await this.watch(v)
 }
 template(mode){
  const t=this.schema.templates.find(x=>x.rules.template===mode)||this.schema.templates[0]
  this.openRules({name:t.name,rules:copy(t.rules),latest:0,revision:0})
 }
 openRules(s){
  this.edited=s;this.r=copy(s.rules);this.name=s.name;this.conditions=[]
  this.logic=Object.keys(this.r.where)[0]
  const sets=this.r.where[this.logic]
  this.conditions=sets.map(x=>{
   const field=x.field||'close',base=this.schema.fields[field]
   return {field,op:x.op||'gt',ref:x.ref||'',kind:x.ref?'ref':'number',
    value:String(x.valueBp!=null?x.valueBp/100:(x.value||0)*(base[1]==='%'?100:1))}
  })
  this.advanced=sets.some(x=>x.any||x.all)
  this.fixed=(this.r.pool.members||[]).join(', ')
  this.binding=this.r.pool.groupId||'fixed';this.trial=null;this.diffs=[];this.changed=false
  this.grantId=s.latest?s.strategyId:this.r.template
  this.compareBase=Math.max(1,(s.latest||1)-1)
 }
 ruleSet(){
  const r=copy(this.r)
  r.pool=this.binding==='fixed'?{type:'fixed',members:symList(this.fixed)}:{type:'follow',groupId:this.binding}
  if(!this.advanced){
   r.where={[this.logic]:this.conditions.map(c=>{
    const e={field:c.field,op:c.op}
    if(c.kind==='ref')e.ref=c.ref
    else if(this.schema.fields[c.field][1]==='%')e.valueBp=Math.round(definedAmount(c.value)*1e8)/1e6
    else e.value=definedAmount(c.value)
    return e
   })}
  }
  for(const [key,label,unit,scale] of allInputs){
   const [part,k]=key.split('.')
   const v=definedAmount(r[part][k])
   r[part][k]=k==='atrFactor'?String(v):v
  }
  r.schedule.minutes=Number(r.schedule.minutes);r.schedule.interval=Number(r.schedule.interval)
  return r
 }
 changeRule(action,i){
  if(action==='addRule')this.conditions.push({field:'return_20d',op:'gt',value:'0',kind:'number',ref:''})
  else if(action==='dropRule')this.conditions.splice(i,1)
  else{
   const j=i+(action==='ruleUp'?-1:1)
   if(j>=0&&j<this.conditions.length)this.conditions.splice(j,0,this.conditions.splice(i,1)[0])
  }
  this.changed=true;this.trial=null
 }
 choice(id){
  const item=this.d.strategies.find(x=>x.strategyId===id)
  if(item&&item.latest)return {strategyId:id,version:item.latest}
  if(!this.schema.templates.some(x=>x.rules.template===id))throw Error('请先发布策略版本。')
  return {template:id}
 }
 async edit(id,version){
  const s=await this.api('strategyGet',plain({strategyId:id,version}))
  this.openRules(s);this.sheet=''
 }
 async saveDraft(asNew=false){
  const data={name:this.name.trim(),rules:this.ruleSet(),baseRev:asNew?0:this.edited.revision}
  if(!asNew&&this.edited.strategyId)data.strategyId=this.edited.strategyId
  try{
   const s=await this.write('strategyDraftSave',data)
   this.openRules(s);await this.refresh();this.notify(asNew?'已另存草稿':'草稿已保存')
  }catch(e){
   if(data.strategyId&&/另一端|变化/.test(e.message)){
    this.conflict=await this.api('strategyGet',{strategyId:data.strategyId})
    this.sheet='conflict'
   }
   throw e
  }
 }
 async publish(){
  if(!this.edited.strategyId||this.changed)await this.saveDraft()
  const s=await this.write('strategyPublish',{strategyId:this.edited.strategyId,baseRev:this.edited.revision})
  await this.edit(s.strategyId);await this.refresh();this.notify('已发布 v'+s.latest+' · 未改变运行授权')
 }
 async compare(){
  if(!this.edited.latest)throw Error('请先发布第一个版本。')
  const data=await this.api('strategyDiff',{strategyId:this.edited.strategyId,left:+this.compareBase,rules:this.ruleSet()})
  this.diffs=data.changes
  if(!this.diffs.length)this.notify('与所选版本参数一致')
  this.sheet='diff'
 }
 async groupEdit(id){
  this.searchGroup='';this.group=id?copy(this.d.groups.find(x=>x.groupId===id)):{name:'',members:[],revision:0}
  this.sheet='group'
 }
 members(){
  const search=this.searchGroup.trim().toUpperCase(),filtered=this.securities.filter(s=>
   !this.group.members.includes(s.symbol)&&(!search||(s.symbol+' '+s.name).toUpperCase().includes(search)))
  return filtered.slice(0,40)
 }
 async groupSave(del){
  const g=this.group
  const args=plain({groupId:g.groupId,baseRev:g.revision})
  if(!del)Object.assign(args,{members:g.members,name:g.name})
  const next=await this.write(del?'watchGroupDelete':'watchGroupSave',args)
  this.boardGroup=del?'all':next.groupId
  await this.refresh();this.sheet='';this.notify(del?'已删除分组，持仓不变':'分组已同步')
 }

 async write(op,args={},id){return this.api(op,{...args,requestId:id||newId()})}
 scope(){return this.inReplay&&this.replay.active?{sessionId:this.replay.sessionId}:{}}
 async previewOrder(){
  if(!this.online)throw Error('服务已断开，请恢复后重新核对。')
  if(this.inReplay&&!this.replay.active)throw Error('请先启动演练。')
  const args={...this.scope(),symbol:this.symbol,type:this.order.type,side:this.order.side,qty:String(this.order.qty).trim()}
  if(this.order.type==='limit')args.limit=String(this.order.limit).trim()
  this.confirmation=await this.api('orderPreview',args)
  this.confirmId=newId();this.sheet='order'
 }
 async submitOrder(){
  const p=this.confirmation
  if(!p||p.symbol!==this.symbol)throw Error('预览无效，请重新核对。')
  const result=await this.write('orderSubmit',{...this.scope(),previewId:p.previewId,accountRev:p.accountRev},this.confirmId)
  this.order=initialOrder();this.confirmation=null;this.sheet=''
  await this.afterOrder()
  this.notify(result.status+' · '+result.symbol)
 }
 async afterOrder(){
  if(this.inReplay)this.setReplay(await this.api('replayState',this.scope()))
  else{await this.refresh();if(this.tab==='orders'&&this.hasFilter)await this.orderHistory()}
 }
 async orderHistory(more=false){
  if(!['orders','fills'].includes(this.historySection))return
  const filters=plain({...this.eventFilter,symbol:this.eventFilter.symbol.toUpperCase().trim()})
  const page=await this.api(this.historySection==='orders'?'orderList':'fillList',{...filters,...(more?{before:this.hasMore}:{})})
  this.events=more?this.events.concat(page.items):page.items;this.hasFilter=true;this.hasMore=page.before
 }
 get orderRows(){
  if(this.inReplay)return this.replay.orders||[]
  if(this.tab==='orders'&&this.hasFilter)return this.events
  return this.d[this.historySection]||[]
 }
 async cancel(id){
  const o=[...this.orderRows,...(this.d.orders||[])].find(x=>x.orderId===id)
  if(!o)throw Error('委托已更新，请刷新。')
  const result=await this.write('orderCancel',{...this.scope(),orderId:o.orderId,orderRev:o.orderRev})
  this.sheet='';await this.afterOrder();this.notify('已撤未成交部分 · '+result.symbol)
 }
 async previewGrant(){
  this.grant=await this.api('autoPreview',{choice:this.choice(this.grantId),policy:this.policy})
  this.confirmId=newId();this.sheet='grant'
 }
 async applyGrant(){
  const result=await this.write('autoApply',{previewId:this.grant.previewId},this.confirmId)
  this.sheet='';this.policyChanged=false;this.auto=result.auto
  await this.refresh();this.notify('已确认授权 · '+getName(policies,result.auto.policy))
 }
 async stop(){
  let info
  try{
   info=await this.write('autoStop')
   if(!info?.acknowledged||info.auto?.enabled!==false)throw Error('未获停机回执')
  }catch(e){this.stopUnknown=true;throw Error('关闭未确认，重连后请核对授权状态。')}
  this.auto=info.auto;this.stopUnknown=false;this.sheet='';this.notify('已关闭自动交易，手动委托和持仓保留')
  await this.refresh()
 }
 async audit(more=false){
  const filters=plain({...this.auditFilter})
  if(filters.version)filters.version=Number(filters.version)
  if(filters.symbol)filters.symbol=filters.symbol.trim().toUpperCase()
  this.auditCandidate=Boolean(filters.symbol||filters.result)
  const r=await this.api(this.auditCandidate?'candidateList':'decisionList',
   {...filters,...(more?{cursor:this.auditNext}:{}),limit:40})
  this.auditRows=more?this.auditRows.concat(r.items):r.items;this.auditNext=r.cursor;this.auditOffset=more?this.auditRows.length:0
  this.selectedRound=null
 }
 async round(id,more=false){
  const base=this.inReplay?this.scope():{}
  if(!more)this.selectedRound=await this.api('decisionGet',{...base,decisionId:id})
  const page=await this.api('candidateList',{...base,decisionId:id,limit:50,...(more?{cursor:this.roundNext}:{})})
  this.roundRows=more?this.roundRows.concat(page.items):page.items
  this.roundNext=page.cursor
  if(this.inReplay)this.sheet='round'
 }
 async inventory(){
  const out=await this.api('marketInventory',{})
  this.archives=out.items
 }
 async listJobs(){
  const rows=await this.api('jobList')
  this.jobs=rows.items
  this.job=this.jobs.find(j=>active(j))||this.jobs.find(j=>j.jobId===this.job?.jobId)||this.jobs[0]||null
 }
 async startJob(op,args){
  this.job=await this.write(op,args)
  this.jobs=[this.job,...this.jobs.filter(x=>x.jobId!==this.job.jobId)]
  this.paint('job')
 }
 async jobDone(j){
  this.jobs=this.jobs.map(k=>k.jobId===j.jobId?j:k)
  if(j.status==='done'&&j.type==='researchStart')await this.reportOpen(j.jobId)
  if(j.status==='done'&&j.type==='samplePrepare'){
   this.d.sample=await this.api('sampleInfo');this.notify('已核验两个完整交易日')
  }
  if(j.type==='marketSync'){
   await this.inventory()
   this.d.ranges=await this.api('researchRanges')
  }
 }
 get historyChoices(){return this.archivedChoices?[['archived','报告原策略与名单']]:[]}
 async reportOpen(id,restoreInputs=false){
  this.report=await this.api('researchReport',{jobId:id})
  this.reportId=id;this.reportIndex=0;this.reportSection='trades'
  if(restoreInputs){
   const r=this.report
   this.archivedChoices=r.results.map(z=>({rules:{...z.definition.rules,pool:{type:'fixed',members:z.definition.pool.members}}}))
   Object.assign(this.test,{period:r.period,capital:String(r.capital||r.results[0].metrics.capital),
    start:r.start,end:r.end,cadence:r.cadence,scope:'archived',symbols:(r.requestedSymbols||[]).join(', '),
    sample:r.sample,minutes:String(r.minutes||15),benchmark:r.benchmark,participation:String(r.cost.participationBp/100)})
  }
  await this.reportRead()
 }
 async reportRead(offset=0,section=this.reportSection,decision){
  const r=await this.api('researchReport',plain({jobId:this.reportId,index:+this.reportIndex,section,offset,decision,limit:50}))
  if(section==='candidates'){
   this.reportCandidates=offset?(this.reportCandidates||[]).concat(r.items):r.items
   this.reportCandidateNext=r.next;this.reportDecision=decision;this.sheet='reportCandidates'
  }else{
   this.lines=offset?this.lines.concat(r.items):r.items
   this.reportNext=r.next;this.reportSection=section
  }
 }
 testExample(mode){
  if(mode==='daily'){
   Object.assign(this.test,{period:'1d',sample:false,scope:this.d.ranges.missingDaily?.length?'us':'all',symbols:'',start:this.d.ranges.start||'',end:this.d.ranges.end||''})
  }else{
   const s=this.d.sample
   if(!s.ready)throw Error('请在行情数据页先准备真实样本。')
   Object.assign(this.test,{period:'1m',start:s.start,end:s.end,scope:'simple',symbols:s.symbols.join(', '),sample:true})
  }
 }
 testParams(){
  const p=this.test
  let choices
  if(p.scope==='all'||p.scope==='us')choices=this.schema.templates.filter(t=>p.scope==='all'||t.rules.template!=='global').map(t=>({template:t.rules.template}))
  else if(p.scope==='current')choices=[{rules:this.ruleSet()}]
  else if(p.scope==='simple')choices=sampleChoices
  else if(p.scope==='archived'&&this.archivedChoices)choices=this.archivedChoices
  else choices=[this.choice(p.scope)]
  return {period:p.period,start:p.start,end:p.end,choices,symbols:symList(p.symbols),cadence:p.cadence,
    capital:definedAmount(p.capital),minutes:+p.minutes,benchmark:p.benchmark.trim().toUpperCase(),
    participationBp:Math.round(definedAmount(p.participation)*100),sample:p.sample===true,
    ...(p.sample?{sampleId:this.d.sample.sampleId}:{})}
 }
 async upload(file,read){
  const u=await this.api('importStart',{name:file.name,size:file.size})
  this.uploadId=u.uploadId;this.uploadPercent=0;this.importPreview=null
  for(let i=0;i<file.size;){
   const value=await read(i,Math.min(i+u.chunkBytes,file.size))
   if(this.gone)return
   const r=await this.api('importChunk',{uploadId:this.uploadId,offset:i,data:value})
   i=r.offset;this.uploadPercent=Math.round(i/file.size*100);this.paint('progress')
  }
  this.uploadName=file.name;await this.verifyFile()
 }
 async verifyFile(){
  const {replace,...params}=this.importSpec
  this.importPreview=await this.api('importPreview',{...params,uploadId:this.uploadId})
  this.sheet='file'
 }
 async commitFile(){
  await this.api('importCommit',{uploadId:this.uploadId,previewId:this.importPreview.previewId,replace:this.importSpec.replace===true})
  this.sheet='';this.importPreview=null;this.uploadId='';this.uploadName='';this.notify('已发布行情版本')
  await this.inventory()
 }
 setReplay(r){
  if(this.replay.sessionId!==r.sessionId){this.order=initialOrder();this.sheet='';this.past=false;this.replaySymbol='QQQ'}
  this.replay=r
  if(r.active&&!r.symbols.includes(this.replaySymbol))this.replaySymbol=r.symbols[0]
 }
 async openReplay(source){
  const options={source,scenario:this.scenario,choice:this.choice(this.replayChoice)}
  if(source==='history'&&this.replayInputs?.report){
   delete options.choice
   options.report=this.replayInputs.report
  }else if(source==='history'){
   const p=this.replayInputs||this.d.sample
   if(!p.ready&&!this.replayInputs)throw Error('请先准备历史分钟样本，或从分钟回测选择回放。')
   Object.assign(options,{symbols:p.symbols,sample:p.sample!==false,start:p.start,end:p.end})
   if(options.sample)options.sampleId=this.d.sample.sampleId
  }
  if(this.replay.active){
   const current=this.past?await this.api('replayState'):this.replay
   options.previousId=current.sessionId;options.baseRev=current.revision
  }
  this.setReplay(await this.write('replayStart',options))
  this.replayInputs=null;this.order={...initialOrder(),...source==='builtin'?{qty:'4',limit:'50'}:{}}
 }
 async control(action,extra={}){
  const {sessionId,revision}=this.replay
  this.setReplay(await this.write('replayControl',{sessionId,baseRev:revision,action,...extra}))
 }
 async playHistory(day){
  const r=this.report
  if(r.period!=='1m')throw Error('请选择分钟报告。')
  this.replayInputs={start:day||r.start,end:day||r.end,symbols:r.symbols,sample:r.sample,
   name:r.results[this.reportIndex].name,report:{jobId:this.reportId,index:this.reportIndex,day:day||''}}
  this.replayChoice=r.results[this.reportIndex].definition.rules.template
  await this.visit('replay');this.sheet='startHistory'
 }
 async run(action,value='',extra){
  const navigate=['select','period','tab']
  const pending=this.busy
  if(pending&&navigate.includes(action)&&navigate.includes(this.running)){
   this.queued=[action,value,extra]
   this.v++
   this.bars=[];this.stream={};this.order=initialOrder();this.confirmation=null
   this.paint('select')
   return
  }
  if(pending&&action!=='dismiss'&&action!=='stop'&&action!=='close')return
  if(!pending)this.running=action
  this.error='';this.busy=true
  this.paint('busy')
  try{await this.dispatch(action,value,extra)}
  catch(e){this.fail(e)}
  finally{
   if(!pending){
    this.busy=false;this.running=''
    const next=this.queued;this.queued=null
    if(!this.gone&&next)await this.run(...next)
   }
   if(!this.gone)this.paint('done')
  }
 }

 async dispatch(action,value,extra){
  const i=Number(value),order=this.order
  switch(action){
   case 'tab':return this.visit(value)
   case 'sync':
    if(!this.ready)return this.boot(this.tab)
    await this.refresh(true);return this.visit(this.tab)
   case 'dismiss':this.error='';return
   case 'close':if(this.sheet==='startHistory')this.replayInputs=null;this.sheet='';this.confirmation=null;return
   case 'sheet':this.sheet=value;return
   case 'select':return this.select(value)
   case 'change':this.set(value,extra);return
   case 'groupFilter':this.boardGroup=value;this.search='';return
   case 'period':{
    const v=++this.v;this.period=value;this.stream={};this.bars=[];this.paint('chart')
    await this.charts()
    if(!this.gone&&v===this.v)await this.watch(v)
    return
   }
   case 'grid':this.grid=!this.grid;return this.charts()
   case 'star':{
    const s=value||this.selected
    const reply=await this.api('favorite',{symbol:s,selected:!this.d.favorites.includes(s)})
    this.d.favorites=reply.favorites;return
   }
   case 'find':{
    const s=this.search.toUpperCase().trim()
    if(!this.instruments[s]){await this.api('paperFind',{symbol:s});await this.refresh(true)}
    this.boardGroup='all';this.search='';return this.select(s)
   }
   case 'editGroup':return this.groupEdit(value)
   case 'saveGroup':return this.groupSave(false)
   case 'deleteGroup':return this.groupSave(true)
   case 'groupAdd':if(!this.group.members.includes(value))this.group.members.push(value);return
   case 'groupRemove':this.group.members.splice(i,1);return
   case 'groupUp':case 'groupDown':{
    const j=i+(action==='groupUp'?-1:1),a=this.group.members
    if(j>=0&&j<a.length)a.splice(j,0,a.splice(i,1)[0]);return
   }
   case 'alertSave':case 'alertDelete':{
    const resp=await this.write(action,action==='alertSave'?{symbol:this.selected,...this.alert}:{id:value})
    this.d.alerts=resp.items;this.alert.price='';return
   }
   case 'claim':await this.api('paperClaim');return this.refresh()
   case 'buy':case 'sell':order.side=action;return
   case 'limit':case 'market':order.type=action;return
   case 'previewOrder':return this.previewOrder()
   case 'submitOrder':return this.submitOrder()
   case 'cancel':return this.cancel(value)
   case 'orderSection':this.historySection=value;this.hasFilter=false;this.events=[];this.hasMore=false;return
   case 'orderHistory':return this.orderHistory(value==='more')
   case 'orderDetail':this.orderDetail=(await this.api('orderList',{...this.scope(),orderId:value})).items[0];this.sheet='orderDetail';return
   case 'trade':await this.visit('board');if(value)await this.select(value);this.sheet='trade';return
   case 'template':return this.template(value)
   case 'edit':return this.edit(value)
   case 'historyVersion':{
    const s=await this.api('strategyGet',{strategyId:this.edited.strategyId,version:i})
    this.openRules({...s,strategyId:'',revision:0,latest:0,name:s.name+' · v'+i+' 副本'});this.changed=true;return
   }
   case 'bind':this.binding=value;this.changed=true;this.trial=null;return
   case 'freeze':{
    const g=this.d.groups.find(x=>x.groupId===value)
    if(!g)throw Error('请选择有效分组。')
    this.fixed=g.members.join(', ');this.binding='fixed';this.changed=true;this.trial=null;return
   }
   case 'addRule':case 'dropRule':case 'ruleUp':case 'ruleDown':return this.changeRule(action,i)
   case 'preview':this.trial=await this.api('strategyPreview',{rules:this.ruleSet()});this.editorStep='results';return
   case 'save':return this.saveDraft()
   case 'copy':this.sheet='';return this.saveDraft(true)
   case 'publish':return this.publish()
   case 'compare':return this.compare()
   case 'reloadDraft':return this.edit(this.edited.strategyId)
   case 'autoSettings':
    this.grantId=value||this.auto.strategyId||this.grantId||'etf'
    this.sheet='autoSettings';return
   case 'previewGrant':return this.previewGrant()
   case 'applyGrant':return this.applyGrant()
   case 'stop':return this.stop()
   case 'audit':return this.audit(value==='more')
   case 'round':return this.round(value)
   case 'openRound':await this.visit('audit');return this.round(value)
   case 'roundMore':return this.round(this.selectedRound.decision.id,true)
   case 'auditBack':this.selectedRound=null;return
   case 'candidate':{
    const rows=({audit:this.roundRows,trial:this.trial?.candidates,report:this.reportCandidates})[value.split(':')[0]]
    this.priorSheet=this.sheet;this.detail=rows[Number(value.split(':')[1])];this.sheet='candidate';return
   }
   case 'priorSheet':this.sheet=this.priorSheet||'';return
   case 'testExample':return this.testExample(value)
   case 'testDraft':this.test.scope='current';return this.visit('test')
   case 'testRange':{
    const d=new Date(this.test.end+'T00:00:00Z')
    if(!Number.isFinite(d.getTime()))throw Error('请先设置结束日。')
    d.setUTCFullYear(d.getUTCFullYear()-i);this.test.start=d.toISOString().slice(0,10);return
   }
   case 'researchStart':case 'researchCheck':return this.startJob(action,this.testParams())
   case 'samplePrepare':return this.startJob(action,{})
   case 'dailySetup':{
    const d=this.d.ranges,start=new Date(d.start+'T00:00:00Z')
    start.setUTCDate(start.getUTCDate()-170)
    Object.assign(this.syncSpec,{symbols:(d.missingDaily||[]).join(', '),period:'1d',source:'free',replace:false,
       start:start.toISOString().slice(0,10),end:d.end})
    return this.visit('data')
   }
   case 'marketSync':{
    const {symbols,period,...params}=this.syncSpec
    return this.startJob(action,{...params,symbols:symList(symbols),periods:period==='both'?['1d','1m']:[period]})
   }
   case 'jobCancel':this.job=await this.write('jobCancel',{jobId:value||this.job.jobId});return
   case 'jobRetry':return this.startJob('jobRetry',{jobId:value||this.job.jobId})
   case 'job':{
    this.job=await this.api('jobStatus',{jobId:value})
    this.jobs=this.jobs.map(j=>j.jobId===value?this.job:j)
    if(this.job.status==='done'&&this.job.type==='researchStart'){
     if(this.tab!=='test')await this.visit('test')
     return this.reportOpen(value,true)
    }
    return
   }
   case 'reportIndex':this.reportIndex=i;return this.reportRead()
   case 'reportSection':return this.reportRead(0,value)
   case 'reportMore':return this.reportRead(this.reportNext)
   case 'reportDetails':return this.reportRead(0,'candidates',i)
   case 'candidateMore':return this.reportRead(this.reportCandidateNext,'candidates',this.reportDecision)
   case 'upload':return this.upload(value,extra)
   case 'verifyFile':return this.verifyFile()
   case 'commitFile':return this.commitFile()
   case 'playHistory':return this.playHistory(value)
   case 'start':this.sheet='';return this.openReplay(value)
   case 'play':case 'pause':return this.control(action)
   case 'speed':return this.control('speed',{speed:i})
   case 'step':return this.control('step',{count:i||1})
   case 'replayAuto':this.sheet='';return this.control('auto',{mode:value,policy:this.replayPolicy||this.replay.policy})
   case 'sessions':this.sessions=(await this.api('replayList')).items;this.sheet='sessions';return
   case 'past':this.setReplay(await this.api('replayState',{sessionId:value}));this.past=true;this.sheet='';return
   case 'current':this.past=false;this.setReplay(await this.api('replayState'));return
   default:throw Error('当前操作不可用，请刷新。')
  }
 }
}
export {Workbench,pages,periods,policies,methods,cadences,comparisons,allInputs,jobNames,jobStates,sections,active,
 num,money,percent,sign,symList,vmGet,getName,fieldTitle,shapeDiff,previewList,trialLabel}
