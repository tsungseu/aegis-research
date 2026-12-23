const u=require('../../utils/ui'),net=require('../../utils/net'),f=require('../../utils/practice')
const rt=require('../../utils/intraday')
const title={home:'模拟交易',choose:'选择证券',trade:'模拟下单',strategy:'量化策略',review:'确认模拟交易',auto:'自动交易'}
const formatAuto=auto=>({...auto,retry:auto.retryAt?auto.retryAt.slice(5,16).replace('T',' '):'',
 ...rt.describe(auto),
 history:(auto.history||[]).map((e,i)=>({...e,key:i+'-'+e.time,stamp:e.time.slice(5,16).replace('T',' ')}))})
const start=()=>({place:'home',title:title.home,busy:true,sending:false,error:'',a:{active:false},job:{},asof:'',
  hot:[],sections:[['positions','持仓'],['trades','成交'],['history','资金流水']],section:'positions',trades:[],
  filters:[['all','全部'],['stars','星标'],['stock','股票'],['etf','ETF'],['held','持仓']],filter:'all',query:'',choices:[],
  count:0,more:false,side:'buy',amount:'',calc:{},q:{},percent:0,options:[],strategy:{},offline:false,
  auto:{enabled:false,history:[]},autoStrategy:{},interval:5,periods:[[1,'每日'],[5,'5 交易日'],[20,'20 交易日']],
  ...rt.defaults({}),probed:'',probing:false,linkOK:false,minutesList:[5,15,30],riskFields:rt.fields,
  scope:'cash',review:{},last:'',showRules:false,total:0,target:'',canFind:false,remaining:false})
Page({
 lab(e){const tab=e.currentTarget.dataset.tab||'orders';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
 data:{...u.flags(),...start()},
 onLoad(o){this.startSymbol=String(o.symbol||'');this.startMode=String(o.mode||'');this.epoch=0;this.pool=[];this.openAt=null},
 onShow(){
  this._hidden=false
  if(this.space!==(net.app().workspace||0)){
   this.space=net.app().workspace||0;this.pool=[];this.intent=null;this.selection=null;this.synced=null
   this.setData(start())
  }
  this.setData({...u.flags(),local:!!net.profile()?.local});this.load()
 },
 onHide(){this.epoch++;this.choiceTask=null;this.setData({sending:false});net.stop(this)},
 onUnload(){this.onHide()},
 onPullDownRefresh(){this.load().finally(()=>wx.stopPullDownRefresh())},
 settings(){u.tab('settings')},
 go(place,extra={}){
  this.setData({place,title:title[place],error:'',...extra})
  wx.pageScrollTo({scrollTop:0,duration:0})
 },
 back(){
  if(this.data.sending&&this.backgroundRead!==this.epoch)return
  const p=this.data.place
  if(p==='home'){u.back();return}
  if(p==='review'){this.go(this.intent.mode==='manual'?'trade':'strategy');return}
  if(p==='choose'&&this.previous==='trade'){this.go('trade');return}
  this.go('home')
 },
 async load(claim=false,background=false){
  if(this.data.sending)return
  const id=++this.epoch
  this.backgroundRead=background?id:0
  clearTimeout(this._timer)
  this.setData({error:'',busy:!this.pool.length,sending:true})
  try{
   const d=await net.request(claim===true?'paperClaim':'paperState')
   if(this._hidden||id!==this.epoch)return
   if(!d.selection||!d.strategies||!d.version||!d.auto)throw Error('请更新电脑端的 Aegis 网关后重试')
   const changed=this.synced&&this.synced!==d.version
   const newChoice=this.selection&&this.selection.version!==d.selection.version
   const options=d.strategies,strategy=options.find(i=>i.key===d.selection.mode)
   const toggled=this.data.auto.enabled!==d.auto.enabled
   if(toggled||!d.auto.enabled)this.watched=null
   const keep=this.data.place==='auto'&&!newChoice&&!toggled&&!d.auto.enabled&&this.data.autoStrategy.key
   const autoStrategy=keep?this.data.autoStrategy:strategy
   this.autoSnapshot=JSON.stringify(d.auto)
   this.synced=d.version;this.selection=d.selection
   this.setStars(d.favorites||[])
   this.pool=d.quotes.map(q=>({...q,feeRate:d.fee,slipRate:d.slip}))
   const a=f.wallet(d.account),chosen=this.pool.find(r=>r.symbol===this.startSymbol)
   const previous=this.data.a
   let last=this.data.last
   if(toggled&&previous.active)last=d.auto.enabled?'另一端已开启自动交易':'另一端已关闭自动交易'
   else if(changed&&a.active&&previous.active&&previous.revision!==a.revision)last=d.auto.enabled&&a.history[0]&&a.history[0].automatic?'已同步自动交易结果':'已同步另一端的账户变动'
   else if(newChoice)last='已同步另一端的量化设置'
   if(background&&a.active&&previous.active&&a.history.length===150){
    const old=previous.history||[]
    const overlap=old.findIndex(t=>t.id===a.history[a.history.length-1].id)
    if(overlap>=0)a.history=a.history.concat(old.slice(overlap+1))
   }
   const hot=['AAPL','QQQ','NVDA'].map(s=>this.pool.find(r=>r.symbol===s)).filter(Boolean).map(f.asset)
   this.setData({a,asof:d.asof,hot,workspace:d.workspace,job:d.refresh||{},total:this.pool.length,target:chosen?chosen.symbol:'',options,strategy,
    auto:formatAuto(d.auto),autoStrategy,...(keep?{}:rt.defaults(d.auto)),
    scope:d.selection.scope,last,offline:false,busy:false,error:'',remaining:a.history.length>=150&&a.history[a.history.length-1].id>1,
    trades:a.history.filter(t=>t.side==='buy'||t.side==='sell')})
   if(d.created)net.notice('已到账 1,000 虚拟美元')
   if(!a.active){if(this.data.place!=='home')this.go('home');return}
   if(this.startSymbol||this.startMode){
    const route=this.startMode;this.startSymbol='';this.startMode=''
    if(chosen)this.openTrade(chosen,'buy')
    else if(route&&d.auto.enabled)this.go('auto')
    else if(route)this.go('strategy',{strategy:options.find(i=>i.key===route)||strategy})
    else{this.go('home');net.notice('暂无该标的的有效行情')}
   }else if(this.data.place==='review'){
    if(changed){
     const item=this.pool.find(x=>x.symbol===this.data.q.symbol)
     if(this.intent&&this.intent.mode==='manual'&&item)this.resumeTrade(item)
     else this.go(d.auto.enabled?'auto':'strategy')
     this.intent=null
     this.setData({review:{},error:'账户、策略或行情已更新，请重新预览。'})
     net.notice('内容有变化，请核对后重新预览')
    }
   }else if(this.data.place==='trade'){
    const q=this.pool.find(x=>x.symbol===this.data.q.symbol)
    if(q&&background&&!changed){
     const item=f.asset(q)
     this.setData({q:item,calc:f.calc(item,this.data.amount,this.data.side)})
    }else if(q)this.resumeTrade(q)
    else this.go('home')
   }else if(this.data.place==='choose')this.filterRows()
   else if(this.data.place==='strategy'&&d.auto.enabled)this.go('auto')
   else if(this.data.place==='strategy'&&newChoice)net.notice('已同步另一端的策略和资金范围')
  }catch(e){if(id===this.epoch){this.setData({offline:true});u.message(this,e)}}
  finally{if(id===this.epoch){this.backgroundRead=0;this.setData({sending:false,busy:false});this.watch()}}
 },
 resumeTrade(item){
  const q=f.asset(item),{amount,side}=this.data
  this.go('trade',{q,amount,side,calc:f.calc(q,amount,side),percent:0})
  this.subscribe()
 },
 claim(){if(!this.data.a.active)this.load(true)},reload(){this.load()},
 async refresh(){
  if(this.data.job.active||this.data.sending)return
  this.setData({sending:true,error:''})
  try{
   const job=await net.request('paperRefresh')
   if(this._hidden)return
   this.setData({job});this.watch()
  }catch(e){u.message(this,e)}
  finally{this.setData({sending:false})}
 },
 watch(){
  if(this._hidden)return
  clearTimeout(this._timer)
  this._timer=setTimeout(async()=>{
   if(this._hidden)return
   if(this.data.sending||this.choiceTask){this.watch();return}
   const id=this.epoch
   try{
    const d=await net.request('paperVersion')
    if(this._hidden||id!==this.epoch||this.data.sending||this.choiceTask)return
    if(JSON.stringify(this.stars)!==JSON.stringify(d.favorites))this.setStars(d.favorites||[])
    if(this.data.job.active&&!d.refresh.active)net.notice(d.refresh.message)
    this.subscribe()
    const l=d.auto&&d.auto.live,prev=this.data.auto.live
    const requote=l&&(!prev||prev.serial!==l.serial||prev.connected!==l.connected||
     l.rows.some((r,i)=>!prev.rows[i]||r.eligible!==prev.rows[i].eligible))
    if(this.data.offline||d.version!==this.synced||requote){await this.load(false,true);return}
    if(d.auto&&JSON.stringify(d.auto)!==this.autoSnapshot){
     this.autoSnapshot=JSON.stringify(d.auto)
     this.setData({auto:formatAuto(d.auto)})
    }
    if(JSON.stringify(d.refresh)!==JSON.stringify(this.data.job))this.setData({job:d.refresh})
   }catch(e){if(!this._hidden&&id===this.epoch&&!this.data.offline)this.setData({offline:true})}
   finally{if(id===this.epoch)this.watch()}
  },this.data.offline?3000:1050)
 },
 subscribe(){
  const {place,auto,q}=this.data
  if(this._hidden||place!=='trade'||!auto.intraday||!q.symbol)return
  if(this.watched===q.symbol&&Date.now()-this.watchAt<60000)return
  this.watched=q.symbol;this.watchAt=Date.now()
  net.request('paperWatch',{symbol:q.symbol}).catch(e=>{if(!this._hidden&&this.data.auto.intraday)net.notice(e)})
 },
 section(e){this.setData({section:u.value(e)})},
 async older(){
  if(this.data.sending||!this.data.remaining)return
  const old=this.data.a.history
  this.setData({sending:true})
  try{
    const d=await net.request('paperHistory',{before:old[old.length-1].id})
    if(this._hidden)return
    const history=old.concat(f.events(d.history))
    this.setData({'a.history':history,trades:history.filter(t=>['buy','sell'].includes(t.side)),remaining:d.history.length===150})
  }catch(e){net.notice(e)}finally{this.setData({sending:false})}
 },
 choose(e){
  this.previous=this.data.place
  const side=u.value(e)||this.data.side
  this.go('choose',{side,filter:side==='sell'?'held':'all',query:''})
  this.filterRows()
 },
 filterRows(showMore=false){
  const {query,filter}=this.data,rows=f.matches(this.pool,query,filter,this.stars)
  this.limit=showMore?(this.limit||18)+30:18
  const canFind=/^[A-Z][A-Z0-9]{0,7}(-[A-Z]{1,2})?$/.test(query.trim().toUpperCase())&&!this.pool.some(r=>r.symbol===query.trim().toUpperCase())
  this.setData({choices:rows.slice(0,this.limit).map(v=>({...f.asset({...v,trend:[]})})),canFind,count:rows.length,more:rows.length>this.limit})
 },
 showMore(){this.filterRows(true)},
 query(e){this.setData({query:e.detail.value,error:''});this.filterRows()},
 reset(){this.setData({query:'',error:''});this.filterRows()},
 filter(e){this.setData({filter:u.value(e)});this.filterRows()},
 async find(){
  if(this.data.sending)return
  const symbol=this.data.query.trim().toUpperCase()
  this.setData({sending:true,error:''})
  try{
   const q=await net.request('paperFind',{symbol})
   if(this._hidden||this.data.place!=='choose')return
   this.startSymbol=q.symbol
   this.setData({sending:false});await this.load()
  }catch(e){u.message(this,e)}finally{this.setData({sending:false})}
 },
 select(e){
  const q=this.pool.find(x=>x.symbol===u.value(e));if(!q)return
  if(!this.data.a.active){this.startSymbol=q.symbol;this.setData({target:q.symbol});net.notice('开户后可交易 '+q.symbol);return}
  this.openTrade(q,this.data.place==='home'?'sell':this.data.side)
 },
 openTrade(o,side){
  const q=f.asset(o)
  this.go('trade',{q,side,amount:'',calc:f.calc(q,'',side),percent:0,starred:this.stars.includes(o.symbol)})
  this.subscribe()
 },
 setStars(stars){
  this.stars=net.app().favorites=stars
  if(net.app().home)net.app().home.favorites=stars
  if(this.data.place==='trade')this.setData({starred:stars.includes(this.data.q.symbol)})
  if(this.data.place==='choose')this.filterRows()
 },
 async favorite(){
  const symbol=this.data.q.symbol
  try{
   await net.favorite(symbol,!this.stars.includes(symbol))
   if(!this._hidden)this.setStars(net.app().favorites)
  }catch(e){net.notice(e)}
 },
 direction(e){this.openTrade(this.data.q,u.value(e))},
 change(amount,percent=0){this.setData({amount,percent,calc:f.calc(this.data.q,amount,this.data.side),error:''})},
 type(e){this.change(String(e.detail.value).trim())},
 adjust(e){
  const n=Math.round(1000*Number(this.data.amount||0))
  this.change(f.numbers(Math.max(0,(Number.isFinite(n)?n:0)+this.data.q.step*Number(u.value(e)))/1000))
 },
 portion(e){
  const percent=Number(u.value(e))
  this.change(f.part(this.data.q,this.data.side,percent),percent)
 },
 strategy(){if(this.data.auto.enabled)this.automation();else this.go('strategy')},
 async automation(){
  if(this.choiceTask&&!(await this.choiceTask))return
  if(!this.data.a.active||this._hidden)return
  this.go('auto',{autoStrategy:this.data.strategy,...rt.defaults(this.data.auto),probed:'',linkOK:false})
 },
 autoPick(e){
  if(this.data.sending||this.data.auto.enabled)return
  const autoStrategy=this.data.options.find(i=>i.key===u.value(e))
  if(autoStrategy)this.setData({autoStrategy})
 },
 frequency(e){
  if(!this.data.sending&&!this.data.auto.enabled)this.setData({interval:Number(u.value(e))})
 },
 executionPick(e){
  if(!this.data.auto.enabled&&!this.data.sending)this.setData({execution:u.value(e),error:''})
 },
 minutePick(e){
  if(!this.data.auto.enabled&&!this.data.sending)this.setData({minutes:Number(u.value(e))})
 },
 riskInput(e){
  if(!this.data.auto.enabled)this.setData({['risk.'+u.value(e)]:String(e.detail.value),error:''})
 },
 async probe(){
  if(this.data.probing||this.data.auto.enabled)return
  const space=this.space
  this.setData({probing:true,linkOK:false,probed:'正在检查…'})
  try{
   const p=await net.request('paperProbe')
   if(this.space===space)this.setData({probed:rt.report(p),linkOK:p.connected&&p.markets.length>0})
  }catch(e){if(this.space===space)this.setData({probed:e.message})}
  finally{if(this.space===space)this.setData({probing:false})}
 },
 async autoStart(){
  if(this.data.auto.enabled||this.data.sending||this.granting||this._hidden)return
  if(this.data.offline){await this.load();return}
  const {autoStrategy,interval}=this.data,version=this.synced
  let parameters
  if(this.data.execution==='live'){
   try{parameters=rt.params(this.data)}
   catch(e){this.setData({error:e.message});net.notice(e.message);return}
  }
  this.granting=true
  try{
   const ok=await net.confirm('开启自动交易',parameters?rt.grant(autoStrategy.title,parameters):
    autoStrategy.title+' · 每 '+interval+' 个交易日调仓，每日收盘检查止损。首次按最新可用收盘执行。授权管理全部模拟持仓，含手动买入，后续无需逐笔确认。电脑端服务需保持运行。','确认开启')
   if(!ok||this._hidden||this.data.place!=='auto')return
   if(this.synced!==version){net.notice('账户已更新，请重新确认');return}
   await this.setAuto({enabled:true,mode:autoStrategy.key,scope:'all',interval,version,...parameters})
  }finally{this.granting=false}
 },
 async autoStop(){
  if(this.data.sending&&this.backgroundRead===this.epoch){
   // An inflight quote refresh must not swallow a tap on the stop control.
   this.epoch++;this.setData({sending:false})
  }
  if(this.data.auto.enabled)await this.setAuto({enabled:false})
 },
 async setAuto(payload){
  if(this.data.sending||this._hidden)return
  const id=++this.epoch
  clearTimeout(this._timer)
  this.setData({sending:true,error:''})
  try{
   const r=await net.request('paperAuto',payload)
   if(this._hidden||id!==this.epoch)return
   this.autoSnapshot=JSON.stringify(r.auto)
   this.watched=null
   this.setData({auto:formatAuto(r.auto),...rt.defaults(r.auto),probed:'',linkOK:false,last:''})
   net.notice(r.auto.enabled?'自动交易已开启':'已关闭，保留持仓')
  }catch(e){if(!this._hidden)net.notice(e)}
  finally{
   if(id===this.epoch&&!this._hidden){
    this.setData({sending:false})
    await this.load(false,true)
   }
  }
 },
 strategyPick(e){this.pick(u.value(e),this.data.scope)},
 scope(e){this.pick(this.data.strategy.key,u.value(e))},
 pick(mode,scope){
  if(this.data.sending||this._hidden||this.data.auto.enabled)return
  const strategy=this.data.options.find(x=>x.key===mode)
  if(!strategy)return
  this.setData({strategy,scope,error:''})
  if(this.choiceTask)return this.choiceTask
  if(mode===this.selection.mode&&scope===this.selection.scope)return
  const id=this.epoch
  const task=(async()=>{
   try{
    while(this.selection.mode!==this.data.strategy.key||this.selection.scope!==this.data.scope){
     const r=await net.request('paperStrategy',{mode:this.data.strategy.key,scope:this.data.scope,version:this.selection.version})
     if(id!==this.epoch||this._hidden)return false
     this.selection=r.selection
     if(this.synced===r.previousVersion)this.synced=r.version
     else{await this.load(false,true);net.notice('账户已更新，请重新核对');return false}
    }
    return true
   }catch(e){
    if(id===this.epoch&&!this._hidden){await this.load(false,true);net.notice(e)}
    return false
   }
  })()
  this.choiceTask=task
  task.then(()=>{if(this.choiceTask===task)this.choiceTask=null})
  return task
 },
 rules(){this.setData({showRules:!this.data.showRules})},
 async preview(){
  if(this.choiceTask&&!(await this.choiceTask))return
  const {a,place,sending,calc,q,side,amount,strategy,scope}=this.data
  if(sending||!a.active||this._hidden||!['trade','strategy'].includes(place))return
  if(this.data.offline){await this.load();return}
  if(place==='strategy'&&(strategy.key!==this.selection.mode||scope!==this.selection.scope)){
   if(!(await this.pick(strategy.key,scope)))return
  }
  if(place==='trade'&&(!amount||calc.error)){net.notice(calc.error||'请输入股数');return}
  const intent=place==='trade'?{mode:'manual',symbol:q.symbol,side,quantity:amount}:{mode:strategy.key,scope}
  this.setData({sending:true,error:''})
  try{
   const d=await net.request('paperPlan',{intent,revision:a.revision,version:this.synced})
   if(this._hidden)return
   this.intent=intent
   this.go('review',{review:f.preview(d)})
  }catch(e){this.setData({error:e.message});net.notice(e)}
  finally{this.setData({sending:false})}
 },
 async confirm(){
  const r=this.data.review
  if(this.data.offline){await this.load();return}
  if(this.data.sending||!r.orders.length||!this.intent)return
  this.setData({sending:true,error:''})
  const payload={ticket:r.ticket,intent:this.intent,revision:r.revision,version:this.synced}
  try{
   const d=await net.request('paperTrade',payload)
   if(this._hidden)return
   this.intent=null
   const last=(d.replayed?'已核对原成交':'模拟成交 '+d.count+' 笔')+' · '+d.source
   // The receipt precedes the new snapshot. Do not momentarily display the old positions.
   this.pool=[]
   this.go('home',{section:'positions',busy:true,sending:false,last,review:{},a:{active:false},trades:[]})
   await this.load()
  }catch(e){this.setData({error:e.message});net.notice(e)}
  finally{this.setData({sending:false})}
 }
})
