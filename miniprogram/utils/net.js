const cfg=require('../config')
const app=()=>getApp().globalData
const storage='aegis-wechat-v1'
const settings=()=>cfg.fixed?{url:cfg.endpoint,key:''}:{url:wx.getStorageSync('aegis-endpoint')||cfg.endpoint,key:wx.getStorageSync('aegis-key')||''}
const session=()=>{
  const auth=wx.getStorageSync(storage)
  return auth&&auth.url===settings().url&&auth.token&&auth.user?auth:null
}
const profile=()=>session()?.user||null
const canPreview=()=>!!wx.previewOrigin&&!wx.login&&!cfg.fixed&&settings().url===wx.previewOrigin&&
  /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(wx.previewOrigin)
let loginEpoch=0,monitorTimer=null,checking=false,redirecting=false
function clearAccount(){
  loginEpoch++;clearInterval(monitorTimer);monitorTimer=null
  if(wx.removeStorageSync)wx.removeStorageSync(storage)
  resetWorkspace()
}
function loginPage(reason=''){
  if(redirecting)return
  redirecting=true;clearAccount()
  wx.reLaunch({url:'/pages/auth/index'+(reason?'?reason='+encodeURIComponent(reason):''),
    complete(){redirecting=false}})
  setTimeout(()=>{redirecting=false},900)
}
function secure(url){return /^https:\/\//.test(url)||/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url)}
function address(value){
  const url=String(value||'').trim().replace(/\/+$/,'')
  const match=url.match(/^(https?):\/\/([a-z0-9.-]+)(?::(\d{1,5}))?$/i)
  if(!match || (match[3]&&(+match[3]<1||+match[3]>65535)))throw Error('请输入网关根地址，不含路径')
  const host=match[2].toLowerCase()
  if(/^[\d.]+$/.test(host)){
    const ip=host.split('.')
    if(ip.length!==4||ip.some(x=>!/^(0|[1-9]\d{0,2})$/.test(x)||Number(x)>255))throw Error('请核对电脑的 IPv4 地址')
  }else if(host.length>253||host.split('.').some(x=>!x||x.length>63||x.startsWith('-')||x.endsWith('-')))throw Error('无效的网关域名')
  if(match[1].toLowerCase()!=='https' && !/^(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+)$/.test(host)){
    throw Error('远程网关须使用 HTTPS')
  }
  return url.toLowerCase()
}
function request(action,args={},at=settings()){
  return new Promise((resolve,reject)=>{
    const url=address(at.url),epoch=loginEpoch
    if(action==='authLocal'&&(!canPreview()||url!==wx.previewOrigin))return reject(Error('仅本机浏览器预览可用'))
    const auth=session(),guest=action==='authInfo'||action==='authWechat'||action==='authLocal'
    const bearer=auth&&auth.url===url&&secure(url)?auth.token:''
    if(!guest&&!bearer){
      if(action!=='authMe')loginPage()
      return reject(Error('请先使用微信登录'))
    }
    if(action==='authWechat'&&!secure(url))return reject(Error('登录需要 HTTPS 网关'))
    const header={'content-type':'application/json','X-Aegis-Client':'mini-v1','X-Aegis-Key':at.key}
    if(bearer&&action!=='authInfo')header.Authorization='Bearer '+bearer
    wx.request({url:url+'/api',method:'POST',data:{action,args},
      timeout:27000,header,
      success(res){
        if(epoch!==loginEpoch)return reject(Error('账户已切换'))
        const body=res.data||{}
        if(res.statusCode===401&&action!=='authMe'&&action!=='authLogout')loginPage('登录已失效，请重新登录')
        if(res.statusCode!==200||body.error||body.result===undefined)reject(Error(body.error||'网关响应异常，请核对地址'))
        else resolve(body.result)
      },fail(){reject(Error('未连接到电脑网关，请检查服务和网络'))}})
  })
}
async function signIn(){
  if(!wx.login)throw Error('请在微信小程序中登录，网页预览不提供微信身份')
  if(!secure(settings().url))throw Error('请使用 HTTPS 网关登录')
  const epoch=loginEpoch
  const code=await new Promise((resolve,reject)=>wx.login({timeout:10000,
    success:r=>r.code?resolve(r.code):reject(Error('未取得微信登录凭证，请重试')),
    fail:()=>reject(Error('微信登录未完成，请重试'))}))
  if(epoch!==loginEpoch)throw Error('账户已切换')
  const auth=await request('authWechat',{code})
  return useAccount(auth)
}
async function signInLocal(){
  if(!canPreview())throw Error('请通过本机预览登录')
  const auth=await request('authLocal')
  if(!auth.user?.local)throw Error('本地登录未生效，请检查启动模式')
  return useAccount(auth)
}
function useAccount(auth){
  if(!auth.token||!auth.user?.number)throw Error('登录结果无效')
  clearAccount()
  wx.setStorageSync(storage,{url:settings().url,token:auth.token,user:auth.user})
  monitor()
  return auth.user
}
async function logout(everywhere=false){
  try{await request('authLogout',{everywhere})}
  catch(e){loginPage('已清除本机登录，请在联网后核对其他设备');return}
  loginPage('已安全退出')
}
async function favorite(symbol,selected){
  const data=await request('favorite',{symbol,selected})
  if(app().home)app().home.favorites=data.favorites
  app().favorites=data.favorites
  return data.favorites.includes(symbol)
}
async function checkAccount(){
  if(checking||!session())return
  if(profile().expires*1000<=Date.now()){loginPage('登录已过期，请重新登录');return}
  checking=true
  try{
    const version=await request('workspaceVersion')
    const h=app().home
    if(!h)return
    const page=getCurrentPages().slice(-1)[0]
    if(h.revision!==version.revision||h.ledgerRevision!==version.ledgerRevision){
      invalidate()
      if(page&&!page._hidden&&!page.data.edit&&!page.data.editing&&!page.data.saving&&!page.data.demo){
        if(['pages/watch/index','pages/quote/index'].includes(page.route))await page.reload(true)
        if(['pages/research/index','pages/portfolio/index'].includes(page.route)&&!page.data.showParams)await page.load()
      }
    }else if(JSON.stringify(h.favorites)!==JSON.stringify(version.favorites)){
      h.favorites=app().favorites=version.favorites
      if(page?.route==='pages/watch/index'&&page.home)page.select()
      if(page?.route==='pages/quote/index')page.setData({star:version.favorites.includes(page.id)})
    }
  }catch(_){/* A dropped connection must not erase drafts. HTTP 401 is handled above. */}
  finally{checking=false}
}
function monitor(){
  clearInterval(monitorTimer)
  if(session())monitorTimer=setInterval(checkAccount,5000)
}
function pause(){clearInterval(monitorTimer);monitorTimer=null}
let loading=null,generation=0
function invalidate(){
  generation++
  loading=null
  app().home=null
  app().snapshots={}
}
function home(force=false){
  if(loading)return loading
  if(!force&&app().home)return Promise.resolve(app().home)
  const epoch=generation
  const job=request('home').then(data=>{
    if(epoch!==generation)throw Error('网关已切换')
    app().home=data
    app().favorites=data.favorites||[]
    return data
  })
  loading=job
  const done=()=>{if(loading===job)loading=null}
  job.then(done,done)
  return job
}
async function write(action,args){
  const data=await request(action,args)
  invalidate()
  return data
}
function stream(spec,handle){
  if(app().live)app().live.stop()
  let current=null,dead=false,timer=null,guard=null,attempts=0,frame={},choose=null
  const stop=()=>{
    dead=true
    clearTimeout(timer);clearTimeout(guard)
    choose=null
    if(current)current.close({code:1000})
    if(app().live===control)app().live=null
  }
  const control={stop,update(next,callback){
    if(dead||!choose)return false
    spec=next;handle=callback;frame={}
    choose()
    return true
  }}
  app().live=control
  function start(){
    if(dead)return
    const at=settings(),token=session()?.token
    if(!token||!secure(at.url)){stop();return}
    const ws=wx.connectSocket({url:address(at.url).replace(/^http/,'ws')+'/stream',timeout:8000,complete(){}})
    current=ws
    const valid=()=>!dead&&ws===current
    const arm=()=>{clearTimeout(guard);guard=setTimeout(()=>{if(valid())ws.close({code:4001})},27000)}
    const retry=e=>{
      if(!valid())return
      if(e?.code===4401){stop();loginPage('登录已失效，请重新登录');return}
      current=null;choose=null;clearTimeout(guard);frame={}
      const denied=e&&[4403,4400].includes(e.code)
      handle({state:'gateway',connected:false,quotes:{},symbol:spec.symbol||'',
        detail:denied?'请重新配对或刷新自选':'网关连接中断，正在重连'})
      if(!denied)timer=setTimeout(start,Math.min(16000,1000*Math.pow(2,attempts++)))
    }
    ws.onOpen(()=>{
      if(!valid()){try{ws.close({code:1000})}catch(_){};return}
      choose=()=>{if(valid()){ws.send({data:JSON.stringify({op:'watch',...spec,key:at.key,session:token})});arm()}}
      choose()
    })
    ws.onMessage(res=>{
      if(!valid())return
      arm()
      let p
      try{p=JSON.parse(res.data)}catch(_){return}
      if(p.ping)return
      if((p.symbol||'')!==(spec.symbol||'') || (spec.interval&&spec.interval!==p.interval))return
      if(!p.full&&!frame.state)return
      attempts=0
      frame=p.full?p:{...frame,...p}
      handle(frame)
    })
    ws.onClose(retry)
    ws.onError(()=>{if(valid()){retry();try{ws.close({code:4002})}catch(_){}}})
  }
  start()
  return control
}
function stop(page){
  page._hidden=true
  if(page._live){page._live.stop();page._live=null}
  if(page._timer){clearTimeout(page._timer);page._timer=null}
}
function notice(msg){wx.showToast({title:String(msg.message||msg).slice(0,70),icon:'none',duration:2800})}
function confirm(title,content,confirmText='确认'){
  return new Promise(resolve=>wx.showModal({title,content,confirmText,confirmColor:'#2962FF',success:r=>resolve(!!r.confirm),fail:()=>resolve(false)}))
}
async function configure(url,key){
  if(cfg.fixed)throw Error('正式版使用已绑定的网关')
  const at={url:address(url),key:String(key||'').trim()}
  const prev=settings()
  const r=await request('authInfo',{},at)
  if(!r||typeof r.ready!=='boolean')throw Error('网关返回的版本不兼容')
  if(prev.url!==at.url||prev.key!==at.key){
    if(session())try{await request('authLogout',{everywhere:false})}catch(_){}
    clearAccount()
  }else invalidate()
  wx.setStorageSync('aegis-endpoint',at.url)
  wx.setStorageSync('aegis-key',at.key)
  return r
}
function resetWorkspace(){
  if(app().live)app().live.stop()
  invalidate()
  Object.assign(app(),{group:'all',focus:'',cash:0,edit:'',order:[],favorites:[],screen:null,workspace:(app().workspace||0)+1})
}
module.exports={request,home,write,settings,configure,invalidate,resetWorkspace,stream,stop,notice,confirm,app,address,
  profile,signIn,signInLocal,canPreview,logout,loginPage,clearAccount,monitor,pause,checkAccount,favorite,fixed:!!cfg.fixed}
