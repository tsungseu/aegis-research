import {rpc} from './bridge.js'
import {$,S,toast} from './kit.js'
import {Workbench,pages} from './labCore.js'
import {view,errorBar} from './labUi.js'
import {draw} from './labPlot.js'

let model,root,observer,frame,priorFocus
const request=async(op,args={})=>{
 const d=await rpc(op,args)
 if(d.guest)throw Error('请重新登录。')
 if(op==='favorite'){
  S.favorites=new Set(d.favorites)
  return d
 }
 return d.paper
}
function focusKey(el){
 if(!el||!root?.contains(el))return null
 return el.dataset.field?{field:el.dataset.field,from:el.selectionStart,to:el.selectionEnd}:
  el.dataset.do?{action:el.dataset.do,value:el.dataset.v}:null
}
function restore(key){
 if(!key)return
 const match=key.field?Array.from(root.querySelectorAll('[data-field]')).find(el=>el.dataset.field===key.field):
  Array.from(root.querySelectorAll('[data-do]')).find(el=>el.dataset.do===key.action&&el.dataset.v===key.value)
 if(!match)return
 match.focus({preventScroll:true})
 if(key.from!=null&&match.setSelectionRange)match.setSelectionRange(key.from,key.to)
}
function paint(kind){
 if(!root||!model||model.gone||!root.isConnected)return
 if(kind==='busy'){
  root.setAttribute('aria-busy','true')
  return
 }
 root.setAttribute('aria-busy',String(model.busy))
 const before=root.dataset.sheet||'',next=model.sheet||''
 const focus=focusKey(document.activeElement)
 const old=new Map(Array.from(root.querySelectorAll('[data-scroll]')).map(el=>[el.dataset.scroll,[el.scrollTop,el.scrollLeft]]))
 if(!before&&next)priorFocus=focus
 if(kind==='error'&&before===next&&model.ready){
  root.querySelector('.lx-error')?.remove()
  root.insertAdjacentHTML('beforeend',errorBar(model))
  return
 }
 const act=root.querySelector('.lx-top .active'),topScroll=act?.parentElement.scrollLeft||0
 observer?.disconnect()
 root.dataset.sheet=next
 root.innerHTML=view(model)
 root.querySelectorAll('[data-scroll]').forEach(el=>{
  const pos=old.get(el.dataset.scroll)
  if(pos&&kind!=='section'&&!(next!==before&&el.dataset.scroll==='dialog')){el.scrollTop=pos[0];el.scrollLeft=pos[1]}
 })
 const nav=root.querySelector('.lx-top nav')
 if(nav){nav.scrollLeft=topScroll;if(kind==='section')nav.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'})}
 if(next){
  root.querySelector('.lx-main').inert=true
  root.querySelector('.lx-top').inert=true
  if(before!==next)root.querySelector('.lx-dialog input,.lx-dialog select,.lx-dialog .lx-actions button,.lx-dialog button')?.focus({preventScroll:true})
  else restore(focus)
 }else if(before){restore(priorFocus);priorFocus=null}
 else if(kind!=='section')restore(focus)
 const plot=root.querySelector('[data-plot]')
 if(plot){
  observer.observe(plot)
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(plot.isConnected&&model)draw(plot,model)})
 }
}
async function click(e){
 const el=e.target.closest('[data-do]')
 if(!el||el.disabled){
  if(e.target.classList.contains('lx-mask'))await model.run('close')
  return
 }
 let a=el.dataset.do,v=el.dataset.v||''
 if(['changeSide','changeType'].includes(a))a=v
 if(a==='resolution'){
  model.test.period=v
  if(v==='1d')model.test.sample=false
  paint('change');return
 }
 if(a==='tab'&&v===model.tab)return
 await model.run(a,v)
}
function put(el){
 const path=el.dataset.field
 if(!path||!model)return
 let val=el.type==='checkbox'?el.checked:el.value
 if(el.dataset.scale&&val!=='')val=Math.round(Number(val)*+el.dataset.scale*1e6)/1e6
 model.set(path,val)
}
function input(e){
 const el=e.target,k=el.dataset.field
 if(!k||el.matches('select,[type=checkbox]')||e.isComposing)return
 put(el)
 if(['search','searchGroup','order.limit','order.qty'].includes(k))paint('input')
}
function change(e){
 const el=e.target,k=el.dataset.field
 if(el.id==='lx-file'&&el.files[0]){
  const file=el.files[0]
  const reader=(start,end)=>new Promise((resolve,reject)=>{
   const f=new FileReader();f.onload=()=>resolve(f.result.split(',')[1]);f.onerror=()=>reject(Error('文件读取失败。'))
   f.readAsDataURL(file.slice(start,end))
  })
  model.run('upload',file,reader);return
 }
 if(!k)return
 put(el)
 if(k==='boardGroup'){
  model.search=''
  if(model.grid)model.charts().catch(e=>model.fail(e))
 }
 if(k==='binding'){model.changed=true;model.trial=null}
 if(el.matches('select,[type=checkbox]'))paint('choice')
}
export function shortcut(e){
 if(!root||!model)return false
 if(e.key==='Escape'&&model.sheet){e.preventDefault();model.run('close');return true}
 if(e.key==='Tab'&&model.sheet){
  const buttons=Array.from(root.querySelectorAll('.lx-dialog button:not(:disabled),.lx-dialog input,.lx-dialog select,.lx-dialog textarea'))
  if(buttons.length&&(e.shiftKey&&buttons[0]===e.target||!e.shiftKey&&buttons.at(-1)===e.target)){
   e.preventDefault();buttons[e.shiftKey?buttons.length-1:0].focus()
  }
  return true
 }
 if(e.target.dataset?.field==='search'&&e.key==='Enter'){e.preventDefault();model.run('find');return true}
 if(e.target.matches?.('input,select,textarea'))return false
 if(e.key==='/'||(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  if(model.tab==='board'){e.preventDefault();root.querySelector('[data-field=search]')?.focus();return true}
 }
 if(!model.sheet&&model.tab==='board'&&['ArrowDown','ArrowUp'].includes(e.key)){
  const rows=model.shown(),i=rows.findIndex(s=>s.symbol===model.selected)+(e.key==='ArrowDown'?1:-1)
  if(rows[i]){e.preventDefault();model.run('select',rows[i].symbol).then(()=>root?.querySelector('.lx-ticker.selected')?.scrollIntoView({block:'nearest'}))}
  return true
 }
 if(model.sheet&&e.altKey)return true
 return false
}
export function leave(){
 model?.leave();model=null;root=null;observer?.disconnect();observer=null;cancelAnimationFrame(frame)
}
export async function render(section,symbol){
 leave()
 $('#surface').innerHTML='<section id="lx" aria-label="量化工作台" aria-busy="true"></section>'
 root=$('#lx')
 const page=new Workbench(request,paint,msg=>toast(msg))
 model=page
 root.addEventListener('click',click);root.addEventListener('input',input);root.addEventListener('change',change)
 observer=new ResizeObserver(entries=>{
  for(const entry of entries)if(entry.target.isConnected&&model===page)draw(entry.target,page)
 })
 paint('start')
 await page.boot(section,symbol)
}
