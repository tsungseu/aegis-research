/* Runs under verify_020_pair.py only. Both accounts belong to a temporary local-mode installation. */
const {chromium}=require('playwright')
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {AEGIS_PAIR_DESK:D,AEGIS_PAIR_MINI:M,AEGIS_PAIR_SHOTS:out,AEGIS_020_PART:part='all'}=process.env
for(const url of [D,M])assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(url)&&Number(new URL(url).port)>10000)
const pause=n=>new Promise(resolve=>setTimeout(resolve,n))
async function start(){
 const exe=process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
 const browser=await chromium.launch({headless:true,...fs.existsSync(exe)?{executablePath:exe}:{}})
 const opts={locale:'zh-CN',colorScheme:'dark'}
 const p=await browser.newPage({...opts,viewport:{width:1440,height:900}})
 const phone=await browser.newPage({...opts,viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 for(const page of [p,phone]){
  page.setDefaultTimeout(12500)
  if(part==='cold')await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort())
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,500))})
 }
 const frame=p.frameLocator('iframe[title*="aegis"]').first()
 const w=s=>frame.locator(s),scr=phone.locator('#screen'),m=s=>scr.locator(s)
 const attr=(name,v)=>v===undefined?'':'[data-'+name+'="'+v+'"]'
 const web=(op,v)=>w('#lx '+attr('do',op)+attr('v',v)+':not([inert] *)').first()
 const mini=(op,v)=>m('.lab '+attr('op',op)+attr('v',v)).first()
 const webReady=()=>w('#lx[aria-busy=false]').waitFor({timeout:45000})
 const miniReady=()=>phone.waitForFunction(()=>!document.querySelector('.labtop .flag')?.textContent.includes('同步中'),null,{timeout:45000})
 const wc=async(op,v)=>{await web(op,v).click();await webReady()}
 const mc=async(op,v)=>{await mini(op,v).click();await miniReady()}
 const tap=t=>scr.getByText(t,{exact:true}).first().click()
 const wf=k=>w('#lx [data-field="'+k+'"]:not([inert] *)').first()
 const mf=k=>m('[data-key="'+k+'"]').first()
 const pick=async(k,t)=>{await mf(k).click();await tap(t);await miniReady()}
 const waitW=t=>w('#lx').getByText(t,{exact:false}).first().waitFor()
 const waitM=t=>m('.lab').getByText(t,{exact:false}).first().waitFor()
 async function check(){
  for(const el of [w('#lx'),m('.lab')]){
   const text=await el.innerText()
   assert.doesNotMatch(text,/\bNaN\b|undefined|Infinity|\[object Object\]/)
   const error=await el.locator('.lx-error,.warning').allTextContents()
   assert.equal(error.join(''),'')
  }
  assert.deepEqual(errors,[])
 }
 async function shot(name,clean=true){
  if(clean){
   await w('#alerts .toast').first().waitFor({state:'hidden',timeout:8000})
   await phone.locator('#feedback').waitFor({state:'hidden',timeout:6500})
  }
  await pause(150)
  for(const [prefix,page] of [['web',p],['mini',phone]]){
   await page.screenshot({path:path.join(out,prefix+'-'+name+'.png'),animations:'disabled'})
  }
 }
 const api=async(action,args={})=>{
  const auth=await phone.evaluate(()=>wx.getStorageSync('aegis-wechat-v1').token)
  const res=await phone.request.post(M+'/api',{headers:{'X-Aegis-Client':'mini-v1',Origin:M,Authorization:'Bearer '+auth},data:{action,args}})
  const r=await res.json()
  assert.equal(res.status(),200,JSON.stringify(r).slice(0,240))
  return r.result
 }
 const ctx={p,phone,w,m,wc,mc,web,mini,webReady,miniReady,waitM,waitW,wf,mf,pick,tap,check,shot,api,out,pause}
 try{
  await Promise.all([p.goto(D),phone.goto(M+'/?page=paper')])
  await Promise.all([w('#local-login').click({timeout:45000}),tap('本地测试登录')])
  await Promise.all([w('[data-act=paper-claim]').waitFor(),m('[data-click=claim]').waitFor()])
  assert.equal((await api('paperState')).account.active,false)
  await Promise.all([w('[data-act=paper-claim]').click(),m('[data-click=claim]').click()])
  await Promise.all([w('#pp-equity').waitFor(),m('.balance').first().waitFor()])
  const balance=(await api('paperState')).account
  assert.equal(balance.cash,1000);assert.equal(balance.history.length,1)
  await Promise.all([w('[data-act=page][data-value=lab]').click(),tap('限价交易')])
  await Promise.all([w('.lx-svg svg').first().waitFor(),m('.lab canvas').first().waitFor()])
  await check()
  console.log('PASS V01 two login sessions, concurrent claim, one event',browser.version())
  if(part==='cold'){
   await require('./ui_020_trading.cjs')(ctx)
   console.log('PASS offline: native seed, shared ledger, limit, partial, cancel, protect, replay')
   await Promise.all([wc('tab','test'),mc('tab','test')])
   await Promise.all([waitM('美股三模板'),waitW('尚缺')])
   assert.equal((await api('sampleInfo')).ready,false)
   assert.equal(await wf('test.scope').inputValue(),'us')
   await shot('cold')
   await wc('researchStart')
   await w('.lx-report .lx-equity svg').waitFor({timeout:65000})
   assert.equal(await w('.lx-report [data-do=reportIndex]').count(),3)
   await mc('dailySetup')
   await waitM('补齐历史数据')
   assert.match(await mf('syncSpec.symbols').inputValue(),/HKDCNY=X/)
   assert.match(await mf('syncSpec.symbols').inputValue(),/3033.HK/)
   await shot('cold-daily')
   console.log('PASS offline: three US strategies, explicit missing cross-market setup')
  }
  for(const name of ['sync','trading','editor','research','quotes']){
   if(!['all',name].includes(part))continue
   console.log('RUN',name)
   if(name==='sync')await sync(ctx)
   else await require('./ui_020_'+name+'.cjs')(ctx)
   await check()
   console.log('PASS',name)
  }
 }catch(e){
  await shot('failure',false).catch(()=>{})
  for(const root of [w('body'),scr])console.log((await root.innerText({timeout:1500}).catch(()=>'' )).slice(-360))
  throw e
 }finally{await browser.close()}
}
async function sync({wc,mc,web,mini,out,check}){
 await Promise.all([wc('tab','replay'),mc('tab','replay')])
 await wc('start','builtin')
 await mini('speed',1).waitFor()
 const visible=[]
 for(let i=0;i<100;i++){
  const speed=[5,20,60,1][i%4],start=Date.now()
  const source=i%2?'mini':'web'
  if(source==='web')await wc('speed',speed)
  else await mc('speed',speed)
  const target=source==='web'?mini('speed',speed):web('speed',speed)
  // The entire control may be replaced while the other client repaints.
  // Re-resolve the selected speed on each frame, including the paint check.
  const event=await target.evaluate((_,{id,mobile})=>new Promise((resolve,reject)=>{
   const selector=(mobile?'.lab [data-op="speed"]':'#lx [data-do="speed"]')+
    '[data-v="'+id+'"].'+(mobile?'selected':'is-on')
   let frames=0
   const seek=()=>{
    const r=document.querySelector(selector)?.getBoundingClientRect()
    frames=r&&r.width&&r.height&&r.top>=0&&r.top<innerHeight?frames+1:0
    if(frames>=3)return resolve({visibleMs:Date.now(),painted:true})
    if(performance.now()-start>7500)return reject(Error('speed '+id+' did not synchronize'))
    requestAnimationFrame(seek)
   }
   const start=performance.now();seek()
  }),{id:speed,mobile:source==='web'})
  assert(event.painted,'synchronization target must be visible')
  visible.push({source,speed,start,...event})
  if((i+1)%20===0){await check();console.log('VISIBLE',i+1,'of 100')}
 }
 fs.writeFileSync(path.join(out,'sync-visible.json'),JSON.stringify(visible))
}
start().catch(e=>{console.error(e.stack.slice(0,1550));process.exitCode=1})
