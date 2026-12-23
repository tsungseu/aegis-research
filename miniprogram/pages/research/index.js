const u=require('../../utils/ui'),net=require('../../utils/net'),chart=require('../../utils/chart')
const pct=v=>u.pct(v,1).replace('+','')
function signals(h){
  const map=Object.fromEntries(h.assets.map(a=>[a.symbol,a])),cfg=h.defaults
  const rows=h.diag.map((r,i)=>{
    const symbol=r['代码'],a=map[symbol]||{symbol},w=r['目标权重'],v=r['含缓冲得分'],status=r['风控状态']
    const style=w>0?'rise':status.includes('溢价')?'warn':status.includes('过滤')||status.includes('强')?'fall':'muted'
    return {id:i+1,symbol,region:u.region(a),name:u.name(a),market:a.market,status:status.replace('趋势/止损过滤','趋势过滤').replace('入选目标仓位','已入选'),
      reason:r['诊断明细'],score:u.signed(v,4),tone:u.side(v),style,weight:w>0?pct(w):'—',ma:r['MA20偏离'],
      stop:u.price(r['吊灯止损线']),vol:pct(r['年化波动率']),premium:r['QDII溢价']}
  })
  const picks=Object.entries(h.weights).filter(([,v])=>v>0).map(([k,v])=>({symbol:k,name:u.name(map[k]||{symbol:k}),weight:pct(v),def:k===h.defense}))
  const rules=[['动量窗口',cfg.momentum_window+' 日 · 前 '+cfg.top_n+' 名'],['趋势过滤','连续两日跌破 MA'+cfg.ma_window],
   ['吊灯止损','ATR'+cfg.atr_window+' × '+cfg.chandelier_k],['反波动率','单标的上限 '+pct(cfg.max_single_weight)],
   ['同源互斥','每组至多 1 只'],['换仓缓冲',pct(cfg.swap_buffer_ratio)],['QDII 暂停买入','溢价 > '+pct(cfg.qdii_max_buy_premium)],
   ['QDII 强制卖出','溢价 > '+pct(cfg.qdii_force_sell_premium)],['回撤减半 / 清仓',pct(cfg.dd_reduce_threshold)+' / '+pct(cfg.dd_clear_threshold)],
   ['冷静期',cfg.dd_cooldown_days+' 个交易日'],['换手费率',u.pct(cfg.fee_rate,3).replace('+','')]]
  return {rows,picks,day:h.strategyDate||'待同步',rules,ma:'MA'+cfg.ma_window,holding:h.ledger.length}
}
function periods(mat,red){
  return mat.slice().reverse().map(a=>({year:a[0],cells:a.slice(1).map((v,i)=>{
    const pos=red?v<0:v>0
    return {i,txt:!u.finite(v)?'—':(v*100).toFixed(1),bg:!u.finite(v)?'#1b202c':v===0?'#313745':
      'rgba('+(pos?'8,153,129':'220,58,79')+','+Math.min(.96,.22+Math.abs(v)*7).toFixed(2)+')',valid:u.finite(v)}
  })}))
}
Page({
 lab(e){const tab=e.currentTarget.dataset.tab||'editor';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
 practice(){wx.navigateTo({url:'/pages/paper/index?mode=global'})},
 data:{...u.flags(),mode:'signal',modes:[['signal','轮动信号'],['test','策略回测'],['rules','风控规则']],
   busy:true,error:'',calculating:false,testError:'',day:'',rows:[],picks:[],rules:[],active:'',readout:'',
   showParams:false,params:[],paramError:'',saving:false,
   years:1,freq:'W-FRI',choices:[[1,'近 1 年'],[3,'近 3 年'],[0,'全部']],monthHeaders:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月','全年'],
   metrics:[],months:[],events:[],showAll:false,range:''},
 onShow(){
   this._hidden=false;this.setData(u.flags())
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0;this.home=this.series=null
     this.setData({busy:true,mode:'signal',error:'',testError:'',day:'',rows:[],picks:[],rules:[],metrics:[],months:[],events:[]})
   }
   if(!this.data.showParams)this.load()
 },
 onHide(){this.token=(this.token||0)+1;net.stop(this)},onUnload(){this.onHide()},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 onPullDownRefresh(){this.load().finally(()=>wx.stopPullDownRefresh())},
 async load(){
   try{
     const h=await net.home(true)
     if(this._hidden)return
     this.home=h;this.setData({...signals(h),busy:false,error:''})
     if(this.data.mode==='test')this.run()
   }catch(e){u.message(this,e)}
 },
 mode(e){
   const mode=u.value(e)
   this.setData({mode,showParams:false})
   if(mode==='test')this.run()
 },
 params(e){
   if(!this.home||this.data.saving)return
   const op=u.value(e)
   if(op==='cancel')return this.setData({showParams:false,paramError:''})
   const data=op==='reset'?this.home.factory:this.home.defaults
   if(op!=='reset')this.editRevision=this.home.revision
   const params=Object.entries(this.home.schema).map(([key,[min,max,step,name,unit]])=>{
     const factor=unit==='%'?100:unit==='‱'?10000:1
     return {key,name,unit,factor,value:String(Number((data[key]*factor).toFixed(7))),
       min:Number((min*factor).toFixed(6)),max:Number((max*factor).toFixed(6))}
   })
   this.setData({showParams:true,params,paramError:''})
 },
 changeParam(e){this.setData({['params['+u.value(e)+'].value']:e.detail.value})},
 async saveParams(){
   if(this.data.saving)return
   const strategy={}
   for(const p of this.data.params){
     if(!/^\d+(\.\d+)?$/.test(p.value)||+p.value<p.min||+p.value>p.max)return net.notice(p.name+' 范围 '+p.min+' 至 '+p.max)
     strategy[p.key]=Number((+p.value/p.factor).toFixed(10))
   }
   this.setData({saving:true,paramError:''})
   try{
     await net.write('strategySettings',{revision:this.editRevision,strategy})
     this.setData({showParams:false});await this.load();net.notice('已同步轮动参数')
   }catch(e){this.setData({paramError:e.message})}
   finally{this.setData({saving:false})}
 },
 open(e){u.open(u.value(e))},settings(){u.tab('settings')},portfolio(){u.tab('portfolio')},
 toggle(e){const id=u.value(e);this.setData({active:this.data.active===id?'':id})},
 frequency(e){this.setData({freq:u.value(e)});this.run()},
 window(e){this.setData({years:+u.value(e)});this.run()},
 async run(){
   if(!this.home)return
   const token=this.token=(this.token||0)+1,{freq,years}=this.data
   this.setData({calculating:true,testError:'',readout:'',showAll:false})
   try{
     const r=await net.request('study',{years,freq})
     if(this._hidden||token!==this.token)return
     this.series=r.curve
     const m=r.metrics
     const metrics=[['累计收益',u.pct(r.result)],['年化收益',m['年化收益率 (CAGR)']],['最大回撤',m['最大回撤 (MaxDD)']],
       ['夏普比率',m['夏普比率 (Sharpe)']],['年均双边换手',m['年均双边换手']],['交易日',r.days+' 天']]
       .map(([name,x],i)=>({name,x,side:i<3?u.side(parseFloat(x)):''}))
     const events=r.events.slice().reverse().map(t=>({d:t[0],label:t[1],p:u.pct(t[2]),rest:t[3]}))
     this.setData({calculating:false,metrics,events,months:periods(r.months,this.data.red),range:r.curve[0][0]+' — '+r.curve[r.curve.length-1][0]},()=>this.draw())
   }catch(e){if(!this._hidden&&token===this.token)this.setData({calculating:false,testError:e.message})}
 },
 draw(x){
   if(!this.series||this.data.mode!=='test'||this.data.calculating||this.data.testError)return
   chart.canvas(this,'returns',(c,w,h)=>{
     const r=chart.curve(c,w,h,this.series,this.data.red,x)
     if(r)this.setData({readout:r[0]+'　净值 '+u.fmt(r[1],4)+'　回撤 '+u.pct(r[2])})
   })
 },
 cursor(e){if(e.touches?.length)this.draw(e.touches[0].x)},
 reset(){clearTimeout(this._timer);this._timer=setTimeout(()=>this.draw(),2400)},
 more(){this.setData({showAll:!this.data.showAll})}
})
