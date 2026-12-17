const net=require('../../utils/net'),u=require('../../utils/ui')
function decode(value){try{return decodeURIComponent(value||'')}catch(_){return ''}}
Page({
 data:{...u.flags(),busy:true,enabled:false,preview:false,local:false,message:'',error:'',quotes:[],number:'',
   phase:'login',scanning:false,display:'',ttl:0,endpoint:'',key:'',pair:false,debug:!net.fixed},
 onLoad(options){
   this.scene=decode(options.scene)
   if(this.scene)net.app().lastScene=this.scene
   this.next=options.page==='paper'?'paper':'watch'
   this.setData({scanning:!!this.scene,message:decode(options.reason),preview:!wx.login,endpoint:net.settings().url})
   this.init()
 },
 onShow(){this._hidden=false;this.setData(u.flags());if(this.until)this.countdown()},
 onHide(){this._hidden=true;clearInterval(this.timer)},
 onUnload(){this.disposed=true;clearInterval(this.timer)},
 async init(){
   this.setData({busy:true,error:''})
   try{
     const status=await net.request('authInfo')
     if(this.disposed)return
     const quotes=(status.quotes||[]).map(q=>({symbol:q.symbol,name:q.name,price:u.fmt(q.last),delta:u.pct(q.delta),
       side:u.side(q.delta),spark:u.spark(q.prices.slice(-24)),date:q.date}))
     const local=status.local===true&&net.canPreview()
     if(local){this.scene='';this.next='paper'}
     this.setData({local,enabled:status.ready,quotes,day:quotes[0]?.date||'',error:status.reason||''})
     if(net.profile()&&(status.ready||local)){
       let user
       try{user=(await net.request('authMe')).user}
       catch(e){net.clearAccount();this.setData({message:'请重新登录'})}
       if(user)await this.afterLogin(user)
     }
   }catch(e){this.setData({error:e.message})}
   finally{if(!this.disposed)this.setData({busy:false})}
 },
 async signIn(){
   if(this.data.busy)return
   if(!this.data.local&&(!this.data.enabled||!wx.login))return net.notice(!this.data.enabled?'请先完成微信登录配置':'请在微信小程序中使用一键登录')
   this.setData({busy:true,error:'',message:''})
   try{await this.afterLogin(this.data.local?await net.signInLocal():await net.signIn())}
   catch(e){if(!this.disposed)this.setData({error:e.message})}
   finally{if(!this.disposed)this.setData({busy:false})}
 },
 async afterLogin(user){
   if(this.disposed)return
   this.setData({number:user.number})
   net.monitor()
   if(!this.scene)return this.enter()
   try{
     const r=await net.request('authScan',{scene:this.scene})
     if(this.disposed)return
     this.until=Date.now()+r.ttl*1000
     this.setData({phase:'confirm',display:r.display})
     this.countdown()
   }catch(e){this.setData({phase:'failed',error:e.message})}
 },
 countdown(){
   clearInterval(this.timer)
   const tick=()=>{
     const ttl=Math.ceil((this.until-Date.now())/1000)
     if(ttl>0)this.setData({ttl})
     else{
       this.until=0;clearInterval(this.timer)
       this.setData({phase:'failed',error:'登录码已过期，请在电脑上刷新后重新扫码'})
     }
   }
   this.timer=setInterval(tick,1000);tick()
 },
 async confirm(e){
   if(this.data.busy||this.data.phase!=='confirm')return
   const approve=u.value(e)==='approve'
   clearInterval(this.timer);this.until=0
   this.setData({busy:true,error:''})
   try{
     await net.request('authConfirm',{scene:this.scene,approve})
     this.setData({phase:approve?'done':'cancel'})
   }catch(error){this.setData({phase:'failed',error:error.message})}
   finally{this.setData({busy:false})}
 },
 enter(){
   if(!net.profile())return net.loginPage()
   wx.reLaunch({url:this.next==='paper'?'/pages/paper/index':'/pages/watch/index'})
 },
 toggle(){this.setData({pair:!this.data.pair,key:''})},
 input(e){this.setData({[u.value(e)]:e.detail.value})},
 async connect(){
   if(this.data.busy)return
   this.setData({busy:true,error:''})
   try{
     await net.configure(this.data.endpoint,this.data.key)
     this.setData({pair:false,key:'',endpoint:net.settings().url,message:'已连接网关'})
     await this.init()
   }catch(e){this.setData({error:e.message})}
   finally{this.setData({busy:false})}
 }
})
