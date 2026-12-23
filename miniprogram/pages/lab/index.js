const u=require('../../utils/ui'),net=require('../../utils/net'),chart=require('../../utils/chart')
const {Workbench,pages,getName,vmGet,num}=require('../../utils/workbench')
const {render}=require('./views')
const jump=(scrollTop=0)=>wx.pageScrollTo({scrollTop,duration:0})
const stamp=v=>typeof v==='number'?new Date(v*1000).toISOString().slice(0,19).replace('T',' '):String(v).replace('T',' ')
function trace(ctx,w,h,rows,cross){
 const {line,label,trace}=chart.tools(ctx)
 const values=rows.map(x=>x[1]),hi=Math.max(...values),lo=Math.min(...values),gap=hi-lo||1
 const x=i=>8+i*(w-16)/Math.max(rows.length-1,1),y=v=>hi===lo?h/2:18+(h-51)*(hi-v)/gap
 for(let j=0;j<4;j++){
  const value=hi-gap*j/3
  if(hi===lo&&j)continue
  line(8,y(value),w-8,y(value),'#30394a')
  label(num(value,3),8,y(value)-7,'#a8b1c1')
 }
 const dots=values.map((v,i)=>[x(i),y(v)])
 trace(dots,'#548dff',1.6,h-24)
 const i=u.finite(cross)?u.cap(Math.round((cross-8)/(w-16)*(rows.length-1)),0,rows.length-1):rows.length-1
 if(u.finite(cross))line(x(i),4,x(i),h-22,'#b7c7da',1,[3,3])
 ctx.fillStyle='#8ab4ff';ctx.beginPath();ctx.arc(x(i),y(values[i]),3,0,Math.PI*2);ctx.fill()
 label(stamp(rows[0][0]).slice(11),8,h-9,'#a8b1c1')
 label(stamp(rows[rows.length-1][0]).slice(11),w-8,h-9,'#a8b1c1','right')
 return rows[i]
}
function clear(){
 return {blocks:[],actions:[],tab:'',sheet:'',ready:false,error:'',online:true,picking:false,busy:false,caption:'量化工作台',indication:''}
}
Page({
 data:{...u.flags(),...clear(),tabs:pages},
 onLoad(opts){this.opts=opts||{};this.scroll=0;this.memo={}},
 onShow(){
  this._hidden=false
  const workspace=net.app().workspace||0
  if(this.space!==workspace||!this.m){
   this.m?.leave();this.space=workspace;this.picker=null;this.memo={}
   this.setData({...u.flags(),...clear()})
   const m=new Workbench((op,args)=>net.request(op,args),kind=>{if(this.m===m)this.paint(kind)},msg=>{if(!this._hidden)net.notice(msg)})
   this.m=m
   m.boot(this.opts.tab,this.opts.symbol)
  }else{
   this.m.activeTimers=true;this.m.timer()
   if(this.m.ready)this.m.poll().catch(e=>this.m.fail(e))
   this.paint('show')
  }
 },
 onHide(){if(this.m){this.m.activeTimers=false;this.m.release()}net.stop(this)},
 onUnload(){this.m?.leave();net.stop(this)},
 onPullDownRefresh(){this.m.run('sync').finally(()=>wx.stopPullDownRefresh())},
 onPageScroll(e){this.scroll=e.scrollTop},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 paint(kind){
  const m=this.m
  if(this._hidden||!m||m.gone||this.picker)return
  if(kind==='busy'){this.setData({busy:true});return}
  const view=render(m)
  this.view=view
  const caption=m.sheet?(view.blocks[0]?.title||'详情'):getName(pages,m.tab)
  if(m.sheet&&view.blocks.length&&view.blocks[0].title===caption&&caption.length<=8)view.blocks[0].title=''
  const key=m.tab+(m.sheet?'/'+m.sheet:m.tab==='editor'?'/'+m.editorStep:m.tab==='audit'&&m.selectedRound?'/decision':'')
  const change=this.last!==key
  if(change){
   if(this.last)this.memo[this.last]=this.scroll
   this.last=key
  }
  const data={blocks:view.blocks,actions:view.actions,picking:false,busy:m.busy,tab:m.tab,sheet:m.sheet,
   error:m.error||'',caption,ready:m.ready,online:m.online,local:!!net.profile()?.local}
  this.setData(data,()=>{
   if(change)jump(!m.sheet&&kind!=='section'?this.memo[key]||0:0)
   if(kind==='select')jump()
   this.draw()
  })
 },
 draw(id,cross){
  if(!this.view||this._hidden||this.picker)return
  const view=this.view
  for(const [key,s] of Object.entries(view.charts)){
   if(id&&key!==id&&!this.m.grid)continue
   chart.canvas(this,key,(ctx,w,h)=>{
    if(this.view!==view||this._hidden)return
    if(!s.rows.length){chart.tools(ctx).label('暂无对应周期行情',w/2,h/2,'#909bb0','center');return}
    let hit
    if(s.kind==='nav')hit=chart.curve(ctx,w,h,s.rows,this.data.red,cross)
    else if(s.kind==='line')hit=trace(ctx,w,h,s.rows,cross)
    else {
     const bars=s.rows.slice(-Math.max(24,Math.floor(w/4))).map(x=>[stamp(x[0]),...x.slice(1)])
     hit=chart.draw(ctx,w,h,{bars,red:this.data.red,market:s.market,kind:'candle',maLines:chart.averages(bars),cross})?.row
    }
    if(id===key&&hit&&u.finite(cross)){
     const text=stamp(hit[0])+(hit.length>4?' 开 '+num(hit[1],3)+' 高 '+num(hit[2],3)+' 低 '+num(hit[3],3)+' 收 '+num(hit[4],3):' · '+num(hit[1],4))
     this.setData({indication:text})
    }
   })
  }
 },
 cross(e){const x=e.touches?.[0]?.x??e.detail?.x;if(u.finite(x))this.draw(e.currentTarget.dataset.id,x)},
 release(){this.setData({indication:''});this.draw()},
 back(){
  if(this.picker){this.endPick();return}
  const m=this.m
  if(m.sheet)m.run(m.sheet==='candidate'?'priorSheet':'close')
  else if(m.selectedRound&&m.tab==='audit')m.run('auditBack')
  else u.back()
 },
 pick(e){
  const {i,j}=e.currentTarget.dataset
  const r=this.view.blocks[i].rows[j]
  this.picker=r;this.beforePick=this.scroll
  this.setData({picking:true,caption:r.title,options:r.options.map((x,index)=>({title:x[1],index,active:String(vmGet(this.m,r.key))===String(x[0])}))},()=>jump())
 },
 endPick(){
  this.picker=null;this.paint('choice');jump(this.beforePick||0)
 },
 entry(e){
  const {key,scale}=e.currentTarget.dataset
  let value=e.detail.value
  if(key.startsWith('r.')&&value!=='')value=Math.round(+value*+scale*1e6)/1e6
  this.m.set(key,value)
  if(['search','searchGroup','order.limit','order.qty'].includes(key))this.paint('entry')
 },
 async command(e){
  const m=this.m,{op,v,disabled}=e.currentTarget.dataset
  if(!op||disabled||!m)return
  if(op==='choose'){
   const r=this.picker
   if(!r)return
   m.set(r.key,r.options[+v][0])
   if(r.key==='boardGroup')m.search=''
   this.endPick()
   if(r.key==='boardGroup'&&m.grid)await m.charts().catch(e=>m.fail(e))
   return
  }
  if(op==='toggle'){m.set(v,!vmGet(m,v));this.paint('choice');return}
  if(op==='editorStep'){m.editorStep=v;this.paint('choice');return}
  if(op==='resolution'){m.test.period=v;if(v==='1d')m.test.sample=false;this.paint('choice');return}
  if(op==='template')m.sheet=''
  if(op==='applyFilter'||op==='clearFilter'){
   if(op==='clearFilter')m.eventFilter={day:'',symbol:'',source:'',orderId:''}
   m.sheet='';await m.run('orderHistory');return
  }
  if(op==='tab'&&v===m.tab&&!m.sheet)return jump()
  await m.run(op==='way'?v:op,v??'')
  if(m.error)jump()
 }
})
