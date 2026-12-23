// 浏览器仅适配 wx API 和触摸事件。业务状态、图表与视图由原生页面和 wcc 生成。
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=tag=>document.createElement(tag)
const screen=$('#screen'),nav=$('#nav'),device=$('#device'),menu=$('#capsule'),overlay=$('#overlay')
const config=window.AegisApp,app={},stack=[],mods={}
const local=document.documentElement.dataset.localPreview==='1'
const storeKey=k=>local?'aegis-local-preview:'+k:k
let current,register,pending=0,toastKey,handleLong=false,startY=0
const now=()=>$('#time').textContent=new Date().toTimeString().slice(0,5)
now();setInterval(now,10000)
window.App=x=>Object.assign(app,x)
window.Page=x=>{register=x}
window.getApp=()=>app
window.getCurrentPages=()=>stack
const mod=id=>{
  if(mods[id])return mods[id]
  const m={exports:{}}
  AegisMods[id](m,m.exports,req=>mod(new URL(req,'https://aegis.local/'+id).pathname.slice(1)))
  mods[id]=m.exports
  return m.exports
}
const windowInfo=()=>({windowWidth:device.clientWidth,windowHeight:device.clientHeight,pixelRatio:window.devicePixelRatio||1,statusBarHeight:22})
function modal(o,sheet){
  overlay.hidden=false
  const box=el('section'),body=el('p'),title=el('h3'),ft=el('footer')
  if(o.title){title.textContent=o.title;box.append(title)}
  if(o.content){body.textContent=o.content;box.append(body)}
  function choice(root,txt,res){
    const b=el('button');b.textContent=txt;if(res.cancel)b.className='cancel'
    b.onclick=()=>{overlay.hidden=true;overlay.replaceChildren();if(sheet&&res.cancel)o.fail?.(res);else o.success?.(res);o.complete?.(res)}
    root.append(b)
  }
  if(sheet){o.itemList.forEach((t,i)=>choice(box,t,{tapIndex:i}));choice(box,'取消',{cancel:true})}
  else{box.append(ft);if(o.showCancel!==false)choice(ft,o.cancelText||'取消',{confirm:false,cancel:true});choice(ft,o.confirmText||'确定',{confirm:true})}
  overlay.replaceChildren(box)
}
const wx=window.wx={
  previewOrigin:local?window.location.origin:'',
  getWindowInfo:windowInfo,getSystemInfoSync:windowInfo,
  getMenuButtonBoundingClientRect:()=>({top:28,height:32,width:87,left:device.clientWidth-97,bottom:60}),
  getStorageSync:k=>{
    if(local&&k==='aegis-endpoint')return window.location.origin
    if(local&&k==='aegis-key')return ''
    try{return JSON.parse(localStorage.getItem(storeKey(k)))}catch(_){return ''}
  },
  setStorageSync:(k,v)=>localStorage.setItem(storeKey(k),JSON.stringify(v)),
  removeStorageSync:k=>localStorage.removeItem(storeKey(k)),
  stopPullDownRefresh:()=>{},nextTick:fn=>requestAnimationFrame(fn),
  showModal:o=>modal(o,false),showActionSheet:o=>modal(o,true),
  showToast:o=>{const n=$('#feedback');n.textContent=o.title;n.hidden=false;clearTimeout(toastKey);toastKey=setTimeout(()=>n.hidden=true,o.duration||1800)},
  showLoading:o=>wx.showToast({title:o.title,duration:30000}),hideLoading:()=>$('#feedback').hidden=true,
  setClipboardData:o=>navigator.clipboard.writeText(o.data).then(()=>{wx.showToast({title:'已复制'});o.success?.({})}).catch(e=>o.fail?.(e)),
  async request(o){
    try{
      const r=await fetch(o.url,{method:o.method,headers:o.header,body:JSON.stringify(o.data),signal:AbortSignal.timeout(o.timeout||27000)})
      const data=await r.json()
      o.success({statusCode:r.status,data})
    }catch(e){o.fail?.(e)}
    o.complete?.()
  },
  connectSocket(o){
    const ws=new WebSocket(o.url)
    return {onOpen:f=>ws.onopen=f,onMessage:f=>ws.onmessage=f,onClose:f=>ws.onclose=f,onError:f=>ws.onerror=f,
      send:r=>{if(ws.readyState===1)ws.send(r.data)},close:r=>ws.close(r?.code||1000)}
  },
  createSelectorQuery(){
    const tasks=[]
    let node
    const q={in:()=>q,select:s=>{node=screen.querySelector(s);return q},fields:(p,cb)=>{tasks.push({node,cb});return q},
      boundingClientRect:cb=>q.fields({},cb),exec:cb=>{
        const data=tasks.map(({node:n,cb:f})=>{
          if(!n)return null
          const rect=n.getBoundingClientRect(),r={node:n,width:rect.width,height:rect.height,left:rect.left,top:rect.top}
          f?.(r);return r
        });cb?.(data)
      }}
    return q
  },
  pageScrollTo:o=>screen.scrollTop=o.scrollTop||0,
  navigateTo:o=>route(o.url,'push'),redirectTo:o=>route(o.url,'replace'),
  reLaunch:o=>{route(o.url,'tab');o.complete?.()},switchTab:o=>route(o.url,'tab'),navigateBack:()=>back()
}
function put(root,path,val){
  const fields=path.replace(/\[(\d+)\]/g,'.$1').split('.')
  for(let i=0;i<fields.length-1;i++)root=root[fields[i]]
  root[fields[fields.length-1]]=val
}
const css=s=>s.replace(/\bpage\s*\{/g,'wx-page{').replace(/\bimage\b(?=[,{])/g,'img')
  .replace(/(^|[\s>,+}])(view|text|scroll-view)(?=[,:.{\s>+])/gm,(_,p,t)=>p+'wx-'+t)
  .replace(/(\d*\.?\d+)rpx/g,(_,v)=>Math.max(Number(v)*device.clientWidth/750,+v===1?.75:0)+'px')
const tags={'wx-image':'img','wx-canvas':'canvas','wx-input':'input','wx-textarea':'textarea','wx-switch':'input','wx-button':'button'}
function eventObject(n,e){
  const t=n.getBoundingClientRect(),toTouch=o=>({x:o.clientX-t.left,y:o.clientY-t.top,clientX:o.clientX,clientY:o.clientY})
  const touches=e.touches?Array.from(e.touches).map(toTouch):[toTouch(e)]
  return {currentTarget:{dataset:n._dataset},target:{dataset:n._dataset},touches,changedTouches:touches,
    detail:{value:n.type==='checkbox'?n.checked:n.value,x:touches[0]?.x,y:touches[0]?.y}}
}
function bind(n){
  const doEvent=(type,e)=>{
    const fn=n._attrs?.['bind'+type]||n._attrs?.['catch'+type]
    if(!fn||!current[fn])return
    if(n._attrs['catch'+type]||type==='tap')e.stopPropagation()
    current[fn](eventObject(n,e))
  }
  n.onclick=e=>{if(handleLong){handleLong=false;e.stopPropagation();return}doEvent('tap',e)}
  n.oninput=e=>doEvent('input',e)
  n.onchange=e=>doEvent('change',e)
  n.onkeydown=e=>{if(e.key==='Enter')doEvent(n.nodeName==='INPUT'?'confirm':'tap',e)}
  n.oncontextmenu=e=>{if(n._attrs.bindlongpress){e.preventDefault();doEvent('longpress',e)}}
  let hold
  n.onpointerdown=e=>{
    if(n._attrs.bindlongpress)hold=setTimeout(()=>{doEvent('longpress',e);handleLong=true},610)
    if(n.nodeName==='CANVAS'&&e.pointerType==='mouse'){n.setPointerCapture(e.pointerId);doEvent('touchstart',e)}
  }
  n.onpointermove=e=>{if(n.nodeName==='CANVAS'&&e.buttons&&e.pointerType==='mouse')doEvent('touchmove',e)}
  n.onpointerup=e=>{clearTimeout(hold);if(n.nodeName==='CANVAS'&&e.pointerType==='mouse')doEvent('touchend',e)}
  n.onpointercancel=n.onpointerleave=()=>clearTimeout(hold)
  for(const type of ['touchstart','touchmove','touchend','touchcancel'])n.addEventListener(type,e=>doEvent(type,e),{passive:true})
}
function update(root,v,i){
  let n=root.childNodes[i]
  if(typeof v!=='object'){
    if(n?.nodeType===3){if(n.data!==String(v))n.data=String(v)}
    else{const text=document.createTextNode(v);n?n.replaceWith(text):root.append(text)}
    return
  }
  if(!v)return
  const tag=tags[v.tag]||v.tag||'wx-block'
  if(!n||n._tag!==v.tag){
    const next=el(tag);next._tag=v.tag
    if(n)n.replaceWith(next);else root.append(next)
    n=next;bind(n)
  }
  const a=v.attr||{},old=n._attrs||{}
  n._attrs=a;n._dataset={}
  for(const [key,val] of Object.entries(a)){
    if(/^data[A-Z-]/.test(key)){const k=key.slice(4).replace(/^-/,'');n._dataset[k[0].toLowerCase()+k.slice(1)]=val}
  }
  if(a.class!==old.class)n.className=a.class||''
  if(a.style!==old.style)n.style.cssText=css(a.style||'')
  if(a.id!==old.id)n.id=a.id||''
  if(a.hidden!==old.hidden)n.hidden=!!a.hidden
  if(a.src!==old.src)n.src=a.src
  if(a.ariaLabel)n.setAttribute('aria-label',a.ariaLabel)
  for(const key of ['op','key','v']){
    if(n._dataset[key]!==undefined&&n._dataset[key]!==null)n.dataset[key]=String(n._dataset[key])
    else delete n.dataset[key]
  }
  if(a.bindtap||a.catchtap){n.setAttribute('data-click',a.bindtap||a.catchtap);n.tabIndex=0}
  else if(old.bindtap||old.catchtap){n.removeAttribute('data-click');n.removeAttribute('tabindex')}
  if(v.tag==='wx-input'||v.tag==='wx-textarea'){
    if(n.nodeName==='INPUT'){
      n.type=a.password?'password':'text'
      n.inputMode=a.type==='digit'?'decimal':a.type==='number'?'numeric':'text'
    }
    n.placeholder=a.placeholder||'';n.disabled=!!a.disabled
    if(a.maxlength)n.maxLength=Number(a.maxlength)
    if(a.value!==undefined&&String(a.value)!==n.value)n.value=String(a.value)
    if(a.focus&&!old.focus)requestAnimationFrame(()=>n.focus())
  }else if(v.tag==='wx-switch'){n.type='checkbox';n.checked=!!a.checked}
  if(v.tag==='wx-button')n.disabled=!!a.disabled
  if(v.tag!=='wx-canvas'){
    const children=v.children||[]
    children.forEach((c,k)=>update(n,c,k))
    while(n.childNodes.length>children.length)n.removeChild(n.lastChild)
  }
}
function render(){
  if(!current)return
  const doc=current._wxml(current.data)
  update(screen,doc,0)
}
function view(page,newPage){
  current=page
  screen.replaceChildren()
  const tab=config.tabBar.list.some(t=>t.pagePath===page.route)
  nav.hidden=!tab
  nav.replaceChildren()
  if(tab)config.tabBar.list.forEach(t=>{
    const b=el('button'),ic=el('img'),on=page.route===t.pagePath
    b.className=on?'active':'';b.dataset.page=t.pagePath
    ic.src='/'+(on?t.selectedIconPath:t.iconPath)
    b.append(ic,document.createTextNode(t.text));b.onclick=()=>{if(!on)route('/'+t.pagePath,'tab')}
    nav.append(b)
  })
  $('#native').textContent=css(AegisCss.app+'\n'+AegisCss[page.route])
  if(newPage)page.onLoad?.(page.options)
  render();page.onShow?.();render()
  screen.scrollTop=page._scroll||0
  if(newPage)requestAnimationFrame(()=>{if(current===page)page.onReady?.()})
}
function leave(){
  if(!current)return
  current._scroll=screen.scrollTop
  current.onHide?.()
}
function back(){
  if(stack.length<=1)return route('/pages/watch/index','tab')
  leave();stack.pop().onUnload?.();view(stack[stack.length-1],false)
}
function route(url,mode){
  const [p,q]=url.replace(/^\//,'').split('?')
  if(!config.pages.includes(p))throw Error('未知页面 '+p)
  leave()
  if(mode==='replace')stack.pop()?.onUnload?.()
  if(mode==='tab')while(stack.length)stack.pop().onUnload?.()
  register=null;delete mods[p];mod(p)
  const page={...register,data:structuredClone(register.data||{}),route:p,options:Object.fromEntries(new URLSearchParams(q)),_wxml:renderMini(p+'.wxml')}
  page.setData=function(changes,done){
    Object.entries(changes).forEach(([k,v])=>put(page.data,k,v))
    if(current===page)render()
    if(done)queueMicrotask(()=>{if(page===current)done()})
  }
  stack.push(page)
  view(page,true)
}
screen.addEventListener('scroll',()=>{
  current?.onPageScroll?.({scrollTop:screen.scrollTop})
  if(screen.scrollTop+screen.clientHeight>=screen.scrollHeight-35)current?.onReachBottom?.()
})
screen.addEventListener('touchstart',e=>{startY=screen.scrollTop<1?e.touches[0].clientY:0},{passive:true})
screen.addEventListener('touchend',e=>{if(startY&&e.changedTouches[0].clientY-startY>92)current.onPullDownRefresh?.()},{passive:true})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stack.length>1)back()})
document.addEventListener('visibilitychange',()=>{if(document.hidden){current.onHide?.();app.onHide?.()}else current.onShow?.()})
window.addEventListener('resize',()=>{clearTimeout(pending);pending=setTimeout(()=>{
 $('#native').textContent=css(AegisCss.app+'\n'+AegisCss[current.route]);current.onResize?.(windowInfo())
},100)})
mod('app')
if(!wx.getStorageSync('aegis-endpoint'))wx.setStorageSync('aegis-endpoint',window.location.origin)
app.onLaunch?.()
const query=new URLSearchParams(location.search)
const initial=query.get('page')
const safe=wx.getStorageSync('aegis-wechat-v1')&&!query.has('scene')?
  config.pages.find(p=>p==='pages/'+initial+'/index')||config.pages[0]:config.pages[0]
route(safe+'?'+query,'tab')
app.onShow?.()
})()
