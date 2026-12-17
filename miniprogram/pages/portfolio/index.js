const u=require('../../utils/ui'),net=require('../../utils/net')
const colors=['#5082ff','#f7ae5f','#11b395','#8d7cec','#58aab9','#c486ab']
function summary(a,h){
  const title=id=>u.name(h.assets.find(x=>x.symbol===id)||{symbol:id})
  const positions=a.positions.map(r=>({symbol:r['代码'],name:title(r['代码']),price:u.price(r['最新价(CNY)']),
    cost:u.price(r['成本价(CNY)']),shares:r['持有份额'],weight:r['当前权重'],value:u.fmt(r['当前市值(CNY)']),
    pnl:u.signed(r['浮动盈亏(CNY)']),side:u.side(r['浮动盈亏(CNY)']),pct:r['收益率']}))
  const orders=a.orders.map((r,i)=>({id:i,symbol:r['代码'],name:title(r['代码']),type:r['操作'],pct:r['目标权重'],shares:r['建议股数/份数'],
    amount:u.fmt(Math.abs(r['预计成交额(CNY)'])),side:r['操作']==='卖出'?'fall':r['操作']==='买入'?'rise':'muted',why:r['说明']}))
  let cumulative=0
  const targets=Object.entries(a.weights).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([id,v],i)=>{
    cumulative+=v
    return {symbol:id,name:title(id),p:u.pct(v,1).replace('+',''),size:(100*v).toFixed(3),color:colors[i%colors.length],amt:u.fmt(v*a.equity)}
  })
  if(cumulative<.9999)targets.push({symbol:'',name:'现金',p:u.pct(1-cumulative,1).replace('+',''),size:(100*(1-cumulative)).toFixed(3),color:'#687187',amt:u.fmt(a.equity*(1-cumulative))})
  return {positions,orders,targets,equity:u.fmt(a.equity),cash:u.fmt(a.cash),amount:u.fmt(a.total),profit:u.signed(a.profit),
    side:u.side(a.profit),pct:a.basis?u.pct(a.profit/a.basis):'—',sells:u.fmt(a.sells),buys:u.fmt(a.buys),balance:u.fmt(a.available),
    threshold:u.fmt(a.threshold),blocked:a.blocked.join('、'),forced:a.forced.join('、'),missing:a.missing.join('、')}
}
const units=v=>/^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(String(v))&&Number.isFinite(+v)
Page({
 data:{...u.flags(),busy:true,error:'',tab:'positions',tabs:[['positions','持仓'],['orders','调仓清单'],['targets','目标配置']],
   edit:false,choosing:false,query:'',saving:false,demo:false,items:[],candidates:[],cash:'',a:{},date:'',issue:''},
 onShow(){
   this._hidden=false;this.setData(u.flags())
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0
     this.home=this.lastPreview=null
     this.setData({edit:false,choosing:false,demo:false,items:[],candidates:[],issue:'',a:{},cash:'',error:'',busy:true})
   }
   if(!this.data.edit)this.load()
 },
 onHide(){net.stop(this)},onUnload(){net.stop(this)},
 onPullDownRefresh(){(this.data.edit?Promise.resolve():this.load()).finally(()=>wx.stopPullDownRefresh())},
 async load(){
   try{
     const h=await net.home(true),cash=net.app().cash||0
     const a=cash?await net.request('preview',{rows:h.ledger,cash}):h.account
     if(this._hidden)return
     this.home=h
     this.setData({a:summary(a,h),busy:false,demo:false,error:'',date:h.strategyDate||'待同步',issue:h.ledgerError||''})
   }catch(e){u.message(this,e)}
 },
 tab(e){this.setData({tab:u.value(e)})},
 open(e){const id=u.value(e);if(id)u.open(id)},
 edit(){
   if(!this.home||this.data.issue)return
   const h=this.home,lookup=sym=>h.assets.find(a=>a.symbol===sym)
   if(!this.data.demo){
     this.setData({items:h.ledger.map(r=>({symbol:r.symbol,name:u.name(lookup(r.symbol)||r),shares:String(r.shares),cost:String(r.avg_cost_cny)})),
       cash:String(net.app().cash||'')})
   }
   this.setData({edit:true,choosing:false,query:'',error:''});wx.pageScrollTo({scrollTop:0,duration:0})
 },
 choose(){
   const existing=this.data.items.map(x=>x.symbol)
   this.pool=this.home.assets.filter(x=>!x.watch_only&&!existing.includes(x.symbol)).map(x=>({name:u.name(x),symbol:x.symbol,p:u.price(x.cny)}))
   this.setData({choosing:true,query:'',candidates:this.pool})
 },
 filter(e){const query=e.detail.value;this.setData({query,candidates:this.pool.filter(a=>(a.name+a.symbol).toUpperCase().includes(query.trim().toUpperCase()))})},
 add(e){
   const symbol=u.value(e),a=this.home.assets.find(x=>x.symbol===symbol)
   this.setData({items:[{symbol,name:u.name(a),shares:'',cost:''},...this.data.items],choosing:false})
 },
 remove(e){this.setData({items:this.data.items.filter(x=>x.symbol!==u.value(e))})},
 update(e){
   const k=u.value(e)
   this.setData({[k]:e.detail.value})
 },
 cancel(){
   if(this.data.saving)return
   if(this.data.choosing){this.setData({choosing:false});return}
   if(this.data.edit){this.setData({edit:false,error:''});if(this.data.demo&&this.lastPreview)this.setData(this.lastPreview);return}
   this.load()
 },
 async submit(e){
   if(this.data.saving||!this.home)return
   const demo=u.value(e)==='preview',items=this.data.items,cash=this.data.cash||'0'
   if(!units(cash)||+cash>1e15)return net.notice('请填写有效的可用现金')
   const invalid=items.find(r=>!units(r.shares)||+r.shares<=0||!units(r.cost))
   if(invalid)return net.notice(invalid.symbol+' 请填写正份额和非负成本，空仓请移除该行')
   const rows=items.map(r=>({symbol:r.symbol,shares:+r.shares,avg_cost_cny:+r.cost}))
   const empty=!rows.length&&this.home.ledger.length>0
   if(!demo&&!await net.confirm(empty?'清空持仓台账':'保存持仓台账',empty?'将清空本机的全部持仓记录。':'将 '+rows.length+' 行持仓写入电脑台账。现金仅用于本次试算。',empty?'清空':'保存'))return
   this.setData({saving:true,error:''})
   try{
     if(demo){
       const a=await net.request('preview',{rows,cash:+cash})
       this.lastPreview={cash:this.data.cash,items:items.map(r=>({...r}))}
       this.setData({demo:true,edit:false,a:summary(a,this.home),tab:'orders'})
     }else{
       await net.write('save',{rows,cash:+cash,revision:this.home.ledgerRevision,confirmEmpty:empty})
       net.app().cash=+cash
       this.setData({demo:false,edit:false,tab:'positions',busy:true})
       await this.load()
       net.notice('已保存至本机台账')
     }
     wx.pageScrollTo({scrollTop:0,duration:0})
   }catch(err){this.setData({error:err.message});net.notice(err)}
   finally{this.setData({saving:false})}
 },
 practice(){wx.navigateTo({url:'/pages/paper/index'})},
 settings(){u.tab('settings')},research(){u.tab('research')}
})
