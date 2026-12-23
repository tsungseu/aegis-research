const u=require('../../utils/ui'),net=require('../../utils/net'),Q=require('../../utils/quote'),chart=require('../../utils/chart')
const frames=['1','3','5','15','30','60']
Page({
 lab(e){const tab=e.currentTarget.dataset.tab||'board';wx.navigateTo({url:'/pages/lab/index?tab='+tab+'&symbol='+encodeURIComponent(this.id)})},
 data:{...u.flags(),busy:true,error:'',title:'报价',quote:{},status:'OpenD 未连接',connected:false,
   cycle:'D',periods:[['rt','分时'],['D','日K'],['W','周K'],['M','月K'],['1','1分'],['5','5分'],['15','15分']],
   more:'更多',tab:'book',tabs:[['book','五档盘口'],['ticks','逐笔成交'],['signal','策略信号']],
   level:Q.depth(),ticks:[],dir:'',filters:[['','全部'],['BUY','买入'],['SELL','卖出']],
   issueBook:'',issueTape:'',star:false,chartNote:'',chartStatus:'',chartError:'',reading:'',legend:[],
   expanded:false,ma:true,boll:false,osc:false,stop:false,stopNow:'',src:'daily',stamp:'',days:'',zoom:'',isDefense:false,watchOnly:false},
 onLoad(o){this.id=String(o.symbol||'QQQ');this.cycle='D';this.zoom=74;this.offset=0;this.history={};this.daybars={};this.epoch=0;this.lastInterval=1},
 onShow(){this._hidden=false;this.setData(u.flags());this.reload()},
 onReady(){this.draw()},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 onHide(){net.stop(this);clearTimeout(this.hold);clearTimeout(this.dismiss);this.epoch++},
 onUnload(){this.onHide()},
 async reload(){
   try{
     const h=await net.home()
     if(this._hidden)return
     this.home=h
     const order=(net.app().order||[]).filter(s=>h.assets.some(a=>a.symbol===s))
     this.order=order.includes(this.id)&&order.length>1?order:h.assets.map(a=>a.symbol)
     this.jump(this.id)
   }catch(e){u.message(this,e)}
 },
 jump(id){
   const a=this.home.assets.find(x=>x.symbol===id)
   if(!a){this.setData({error:'标的已移出自选',busy:false});return}
   clearTimeout(this.hold);this.cross=null;this.frame={};this.model=null;this.offset=0;this.id=id;this.asset=a;this.epoch++;this.forceHistory=false
   net.app().focus=id
   this.setData({busy:false,error:'',quote:Q.headline(a),signal:Q.signal(this.home,a),days:this.home.strategyDate||'待同步',
     title:u.name(a),star:u.saved().includes(id),level:Q.depth(),ticks:[],issueBook:'',issueTape:'',stamp:'',zoom:'',
     status:a.futu?'OpenD 未连接':'当前市场未接入 OpenD',connected:false,watchOnly:!!a.watch_only,isDefense:id===this.home.defense,
     chartStatus:'正在加载…',chartError:'',legend:[],reading:'',dir:'',symbol:id})
   this.listen();this.plot()
 },
 listen(){
   const symbol=this.id,interval=frames.includes(this.cycle)?Number(this.cycle):this.lastInterval
   this.lastInterval=interval
   const receive=f=>{
     if(this._hidden||this.id!==symbol)return
     const old=this.frame
     this.frame=f
     const issues=f.issues||{}
     const live=f.connected&&f.quotes&&f.quotes[symbol]
     const changes={status:issues.QUOTE||f.detail,connected:f.connected,quote:Q.headline(this.asset,live),
       issueBook:issues.ORDER_BOOK||'',issueTape:issues.TICKER||''}
     if(!f.connected||old.book!==f.book)changes.level=Q.depth(f.connected&&f.book)
     if(!f.connected||old.ticks!==f.ticks)changes.ticks=Q.tape(f.connected?f.ticks||[]:[],this.data.dir)
     this.setData(changes)
     if(this.cycle==='rt'||frames.includes(this.cycle)){
       const part=this.cycle==='rt'?'points':'bars'
       if(old[part]!==f[part]||old.connected!==f.connected||old.issues!==f.issues)this.plot()
     }
   }
   const spec={symbol,interval}
   if(!this._live||!this._live.update(spec,receive))this._live=net.stream(spec,receive)
 },
 step(e){
   if(!this.order||!this.order.length)return
   this.jump(this.order[(this.order.indexOf(this.id)+Number(u.value(e))+this.order.length)%this.order.length])
 },
 async star(){
   const id=this.id
   try{const star=await u.star(id);if(id===this.id&&!this._hidden)this.setData({star})}
   catch(e){net.notice(e)}
 },
 back(){u.back()},settings(){u.tab('settings')},market(){u.tab('market')},
 cycleTap(e){this.setCycle(String(u.value(e)))},
 more(){
   wx.showActionSheet({itemList:frames.map(v=>v+' 分钟'),success:r=>this.setCycle(frames[r.tapIndex])})
 },
 setCycle(v){
   this.cross=null;this.offset=0;this.cycle=v;this.forceHistory=false
   const extra=['3','30','60'].includes(v)
   this.setData({cycle:v,more:extra?v+'分':'更多',moreActive:extra,chartStatus:'正在加载…',chartError:'',reading:'',legend:[]})
   if(frames.includes(v)&&this.lastInterval!==+v){
     this.frame={...this.frame,bars:[],interval:+v,issues:{}}
     this.listen()
   }
   this.plot()
 },
 async plot(){
   const epoch=++this.epoch,id=this.id,v=this.cycle,f=this.frame||{},rt=v==='rt',intraday=rt||frames.includes(v)
   const fresh=()=>!this._hidden&&this.id===id&&this.epoch===epoch
   let rows,source,label,prev,stamp
   try{
     if(!intraday){
       if(!this.daybars[id]||this.daybars[id].asOf!==this.asset.day){
         const asOf=this.asset.day
         this.daybars[id]={...await net.request('daily',{symbol:id}),asOf}
       }
       if(!fresh())return
       rows=chart.daily(this.daybars[id].bars,v)
       source='daily';label='本地复权 · '+this.asset.currency;stamp=rows[rows.length-1][0]
     }else{
       const current=rt?f.points:(f.interval===+v?f.bars:null),key=rt?'RT_DATA':'K_'+v+'M'
       if(f.connected&&current&&current.length){
         rows=current;prev=rt?(current[current.length-1][4]||this.data.quote.prev):null
         source='opend';label=rt?'富途分时 · 以行情权限为准':'富途分钟 K · 前复权'
         stamp=rows[rows.length-1][0].slice(0,16)
       }else{
         const size=rt?1:+v,cache=id+'/'+size
         const reason=f.issues&&f.issues[key]
         if(f.connected&&!reason&&!this.forceHistory){
           this.model=null;this.setData({chartStatus:'等待 OpenD 返回行情',chartError:'',src:'opend',chartNote:'富途 OpenD',stamp:'',legend:[],reading:''});return
         }
         if(!this.history[cache]){
           this.setData({chartStatus:'读取最近已收盘交易日…',chartNote:'历史回看',stamp:'',src:'history'})
           this.history[cache]=net.request('history',{symbol:id,interval:size}).catch(e=>{delete this.history[cache];throw e})
         }
         const data=await this.history[cache]
         if(!fresh())return
         rows=rt?data.points:data.bars;prev=data.prev;stamp=data.day
         source='history';label=(reason?reason+' · ':'')+'历史回看 · Yahoo'
       }
     }
     if(!fresh())return
     if(!rows||!rows.length)throw Error('此周期暂无价格')
     this.model={kind:rt?'rt':'k',market:this.asset.market,prev,rows,lines:rt?[]:chart.averages(rows),
       stops:v==='D'?this.daybars[id].stops||[]:[]}
     this.setData({src:source,chartNote:label,stamp,chartStatus:'',chartError:'',intraday,
       historyMean:source==='history'&&rt},()=>this.draw())
   }catch(e){
     if(fresh()){
       this.model=null;this.setData({chartError:e.message,chartStatus:'',chartNote:intraday?'历史回看':'本地日线',stamp:'',legend:[],reading:''})
     }
   }
 },
 draw(){
   if(!this.model||this._hidden||this.data.chartError||this.data.chartStatus)return
   const m=this.model,rt=m.kind==='rt'
   this.offset=u.cap(this.offset,0,Math.max(0,m.rows.length-this.zoom))
   const n=m.rows.length-this.offset,b=rt?0:Math.max(0,n-this.zoom)
   if(!rt&&this.data.boll&&!m.boll)m.boll=chart.boll(m.rows)
   if(!rt&&this.data.osc&&!m.osc)m.osc=chart.macd(m.rows)
   const bars=m.rows.slice(b,n),lines=(!rt&&this.data.boll?m.boll:m.lines).map(a=>a.slice(b,n))
   const stops=this.data.stop?m.stops.slice(b,n):[],osc=!rt&&this.data.osc?m.osc.slice(b,n):[]
   chart.canvas(this,'quotation',(c,w,h)=>{
     if(m!==this.model)return
     const hit=chart.draw(c,w,h,{kind:m.kind,market:m.market,red:this.data.red,prev:m.prev,showMA:this.data.ma||this.data.boll,
       points:m.rows,bars,maLines:lines,stops,osc,cross:this.cross})
     if(!hit)return
     this.chartWidth=w
     const row=hit.row,ma=hit.ma
     const legend=rt?[{color:'#649bff',text:'价格 '+u.price(row[1])},{color:'#ffb34d',text:(this.data.historyMean?'估算均价 ':'均价 ')+u.price(row[2])},
        {color:'#97a5bb',text:'量 '+u.qty(row[3])}]:this.data.ma||this.data.boll?
        ma.map((n,i)=>({text:(this.data.boll?['中','上','下'][i]:'MA'+[5,10,20][i])+' '+u.price(n),color:chart.maColors[i]})):[{text:'成交量 '+u.qty(row[5]),color:'#98a4ba'}]
     const stamp=row[0].length>10?row[0].slice(5,16):row[0]
     const reading=!u.finite(this.cross)?'':rt?stamp+'   '+u.price(row[1])+'   '+(m.prev?u.pct(row[1]/m.prev-1):'')+'   量 '+u.qty(row[3]):
       stamp+'  开 '+u.price(row[1])+'  高 '+u.price(row[2])+'  低 '+u.price(row[3])+'  收 '+u.price(row[4])
     this.setData({legend,reading,zoom:rt?'':bars.length+' 根',stopNow:stops.length?'止损 '+u.price(stops[hit.focus]):''})
   })
 },
 touchStart(e){
   const t=e.touches;if(!this.model||!t.length)return
   clearTimeout(this.hold)
   this.drag={x:t[0].x,offset:this.offset,zoom:this.zoom,span:t.length===2?Math.abs(t[0].x-t[1].x):0}
   if(t.length===1&&this.model.kind==='rt'){this.cross=t[0].x;this.draw()}
   else if(t.length===1)this.hold=setTimeout(()=>{if(this.drag){this.cross=this.drag.x;this.draw()}},260)
 },
 touchMove(e){
   if(!this.model||!this.drag)return
   const t=e.touches,d=this.drag
   if(t.length===2&&this.model.kind==='k'){
     clearTimeout(this.hold)
     const span=Math.abs(t[0].x-t[1].x)
     if(!d.span)d.span=span
     this.zoom=u.cap(Math.round(d.zoom*d.span/Math.max(5,span)),15,240);this.cross=null
   }else if(t.length===1){
     if(u.finite(this.cross)||this.model.kind==='rt')this.cross=t[0].x
     else if(Math.abs(t[0].x-d.x)>4){
       clearTimeout(this.hold);d.pan=true
       this.offset=d.offset+Math.round((t[0].x-d.x)*this.zoom/(this.chartWidth||370))
     }
   }
   this.draw()
 },
 touchEnd(){
   clearTimeout(this.hold)
   if(this.drag&&!this.drag.pan&&!this.drag.span&&this.model&&!u.finite(this.cross))this.cross=this.drag.x
   this.drag=null
   this.draw()
   clearTimeout(this.dismiss);this.dismiss=setTimeout(()=>{this.cross=null;this.draw()},2600)
 },
 scale(e){this.zoom=u.cap(Math.round(this.zoom*Number(u.value(e))),15,240);this.cross=null;this.draw()},
 toggleMA(){this.setData({ma:!this.data.ma,boll:false},()=>this.draw())},
 toggleBoll(){this.setData({boll:!this.data.boll,ma:false},()=>this.draw())},
 toggleStop(){this.setData({stop:!this.data.stop},()=>this.draw())},
 oscillator(e){this.setData({osc:u.value(e)==='MACD'},()=>this.draw())},
 expand(){this.setData({expanded:!this.data.expanded},()=>this.draw())},
 retry(){this.forceHistory=true;this.plot()},tab(e){this.setData({tab:u.value(e)})},
 filter(e){const dir=u.value(e);this.setData({dir,ticks:Q.tape(this.frame.ticks||[],dir)})},
 groups(){wx.navigateTo({url:'/pages/groups/index?symbol='+encodeURIComponent(this.id)})},
 practice(){wx.navigateTo({url:'/pages/paper/index?symbol='+encodeURIComponent(this.id)})},
 analysis(){wx.navigateTo({url:'/pages/analysis/index?symbol='+encodeURIComponent(this.id)})},
 configure(){net.app().edit=this.id;u.tab('market')}
})
