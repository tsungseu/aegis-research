const u=require('../../utils/ui'),net=require('../../utils/net')
const watchJobs=jobs=>['sync','quotes'].some(k=>jobs[k]?.busy)
const pending=jobs=>Object.entries(jobs).filter(([k])=>k==='quotes'||k==='sync').map(([k,r])=>({
  id:k,name:k==='sync'?'增量同步':'溢价刷新',busy:r.busy,line:r.line,error:r.error,
  progress:r.busy?r.done+' / '+r.total:r.error?'未全部完成':'完成',time:(r.time||'').slice(0,19).replace('T',' ')
}))
Page({
 lab(e){const tab=e.currentTarget.dataset.tab||'data';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
 practice(){wx.navigateTo({url:'/pages/paper/index'})},
 data:{...u.flags(),opend:{detail:'OpenD 未连接',port:11111},stats:[],fx:[],warnings:[],work:[],syncing:false,logging:false,
   log:[],connected:false,busy:false,url:'',key:'',paired:false,pairing:false,expanded:false,help:false,error:'',storage:false},
 onShow(){
   this._hidden=false
   const s=net.settings()
   const profile=net.profile()
   if(!profile)return net.loginPage()
   this.setData({...u.flags(),number:profile.number,local:!!profile.local,fixed:net.fixed||!!profile.local,url:s.url,paired:!!s.key,key:'',error:''})
   this.load()
 },
 async logout(e){
   const all=u.value(e)==='all'
   if(await net.confirm(all?'退出所有设备':'退出登录',all?'所有网页和手机都将退出。已开启的自动交易会继续运行。':'当前手机将退出。已开启的自动交易会继续运行。','退出'))await net.logout(all)
 },
 onHide(){net.stop(this);this.setData({key:''})},onUnload(){net.stop(this)},
 async load(){
   const epoch=this.epoch=(this.epoch||0)+1
   try{
     const status=await net.request('status')
     if(this._hidden||epoch!==this.epoch)return
     this.setData({connected:true,opend:status.opend,error:''})
     if(!this._live){
       this._live=net.stream({statusOnly:true},f=>{
         if(this._hidden)return
         this.setData({opend:{detail:f.detail,connected:f.connected,port:f.port||status.opend.port},connected:f.state!=='gateway'})
       })
     }
     this.track(status.jobs)
     const h=await net.home(true)
     if(this._hidden||epoch!==this.epoch)return
     const fx=Object.entries(h.fx).map(([k,v])=>({id:k,name:k+' / CNY',rate:u.fmt(v.last,5),day:v.date||'待同步'}))
     this.setData({stats:[[h.assets.length,'自选标的'],[h.coverage.days,'行情日数'],[fx.length,'汇率序列']],
       today:h.coverage.date||'待同步',fx,warnings:h.warnings||[],storage:true})
   }catch(e){
     if(this._hidden||epoch!==this.epoch)return
     this.setData({connected:false,error:e.message,opend:{detail:'网关未连接',port:'—'},expanded:true,storage:false,work:[]})
   }
 },
 track(jobs){
   clearTimeout(this._timer)
   const running=watchJobs(jobs)
   this.setData({work:pending(jobs),syncing:!!jobs.sync?.busy,pricing:!!jobs.quotes?.busy})
   if(!running)return
   this._timer=setTimeout(async()=>{
     try{
       const r=await net.request('status')
       if(this._hidden)return
       this.setData({opend:r.opend})
       if(watchJobs(r.jobs))this.track(r.jobs)
       else{net.invalidate();this.setData({logging:false});this.load()}
     }catch(e){u.message(this,e)}
   },1400)
 },
 async job(e){
   const action=u.value(e)
   if(!this.data.connected||this.data.syncing||this.data.pricing)return
   this.setData({[action==='sync'?'syncing':'pricing']:true,error:''})
   try{
     await net.request(action)
     net.invalidate();await this.load()
   }catch(e){this.setData({syncing:false,pricing:false});u.message(this,e)}
 },
 async logs(){
   if(this.data.logging){this.setData({logging:false});return}
   try{
     const r=await net.request('log')
     this.setData({logging:true,log:r.logs||[],update:r.updated||'暂无同步记录'})
   }catch(e){net.notice(e)}
 },
 expand(){this.setData({expanded:!this.data.expanded,key:'',error:''})},
 input(e){this.setData({[u.value(e)]:e.detail.value})},
 async pair(){
   if(this.data.pairing)return
   const prev=net.settings(),url=this.data.url.trim()
   const key=this.data.key.trim()||(prev.url===url?prev.key:'')
   this.setData({pairing:true,error:''})
   try{
     await net.configure(url,key)
     if(!net.profile())return net.loginPage('网关已切换，请重新登录')
     if(this._live)this._live.stop()
     this._live=null
     this.setData({expanded:false,paired:!!key,key:'',url:net.settings().url,logging:false,log:[],work:[],storage:false,stats:[],fx:[]})
     net.notice('已连接电脑网关');await this.load()
   }catch(e){this.setData({error:e.message});net.notice(e)}
   finally{this.setData({pairing:false})}
 },
 async forget(){
   if(!await net.confirm('解除配对','清除本机保存的网关地址和配对密钥，恢复默认地址。','解除'))return
   try{await net.request('authLogout',{everywhere:false})}catch(_){}
   wx.removeStorageSync('aegis-endpoint');wx.removeStorageSync('aegis-key')
   net.loginPage('已解除配对')
 },
 theme(e){const red=u.value(e)==='red';wx.setStorageSync('aegis-red',red);this.setData({red})},
 guide(){this.setData({help:!this.data.help})},
 docs(){wx.setClipboardData({data:'https://openapi.futunn.com/futu-api-doc/quick/opend-base.html',fail:()=>net.notice('请在电脑打开富途 OpenD 官方文档')})},
 refresh(){if(!this.data.pairing)this.load()}
})
