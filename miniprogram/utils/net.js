const cfg=require('../config')
const app=()=>getApp().globalData
const settings=()=>({url:wx.getStorageSync('aegis-endpoint')||cfg.endpoint,key:wx.getStorageSync('aegis-key')||''})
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
    wx.request({url:address(at.url)+'/api',method:'POST',data:{action,args},
      timeout:27000,header:{'content-type':'application/json','X-Aegis-Client':'mini-v1','X-Aegis-Key':at.key},
      success(res){
        const body=res.data||{}
        if(res.statusCode!==200||body.error||body.result===undefined)reject(Error(body.error||'网关响应异常，请核对地址'))
        else resolve(body.result)
      },fail(){reject(Error('未连接到电脑网关，请在「我的」检查地址和配对状态'))}})
  })
}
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
    const at=settings(),ws=wx.connectSocket({url:address(at.url).replace(/^http/,'ws')+'/stream',timeout:8000,complete(){}})
    current=ws
    const valid=()=>!dead&&ws===current
    const arm=()=>{clearTimeout(guard);guard=setTimeout(()=>{if(valid())ws.close({code:4001})},27000)}
    const retry=e=>{
      if(!valid())return
      current=null;choose=null;clearTimeout(guard);frame={}
      const denied=e&&[4403,4400].includes(e.code)
      handle({state:'gateway',connected:false,quotes:{},symbol:spec.symbol||'',
        detail:denied?'请重新配对或刷新自选':'网关连接中断，正在重连'})
      if(!denied)timer=setTimeout(start,Math.min(16000,1000*Math.pow(2,attempts++)))
    }
    ws.onOpen(()=>{
      if(!valid()){try{ws.close({code:1000})}catch(_){};return}
      choose=()=>{if(valid()){ws.send({data:JSON.stringify({op:'watch',key:at.key,...spec})});arm()}}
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
  const at={url:address(url),key:String(key||'').trim()}
  const prev=settings()
  const r=await request('status',{},at)
  if(!r||!r.opend||typeof r.opend.connected!=='boolean'||!r.jobs)throw Error('网关返回的版本不兼容')
  wx.setStorageSync('aegis-endpoint',at.url)
  wx.setStorageSync('aegis-key',at.key)
  if(prev.url!==at.url||prev.key!==at.key)resetWorkspace()
  else invalidate()
  return r
}
function resetWorkspace(){
  if(app().live)app().live.stop()
  invalidate()
  Object.assign(app(),{group:'all',focus:'',cash:0,edit:'',order:[],workspace:(app().workspace||0)+1})
}
module.exports={request,home,write,settings,configure,invalidate,resetWorkspace,stream,stop,notice,confirm,app,address}
