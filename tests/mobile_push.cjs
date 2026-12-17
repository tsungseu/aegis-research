// 由 python -m tests.verify_mobile_push 启动。只访问测试进程创建的隔离网关。
const assert=require('node:assert/strict'),fs=require('node:fs')
const {chromium}=require('playwright')
const {port,key,account}=JSON.parse(fs.readFileSync(0,'utf8'))
const url='http://127.0.0.1:'+Number(port)
const event=async cmd=>{
  const r=await fetch(url+'/api',{method:'POST',headers:{'content-type':'application/json','X-Aegis-Client':'mini-v1',Authorization:'Bearer '+account.token},
    body:JSON.stringify({action:'test',args:{cmd,key}})})
  assert.equal(r.status,200)
}
async function main(){
 const exe=process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
 const b=await chromium.launch({headless:true,...(fs.existsSync(exe)?{executablePath:exe}:{})})
 const page=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'zh-CN'})
 const errors=[],pkts=[]
 page.on('websocket',ws=>ws.on('framereceived',e=>pkts.push(JSON.parse(e.payload))))
 page.on('pageerror',e=>errors.push(String(e)))
 page.setDefaultTimeout(8000)
 const screen=page.locator('#screen')
 const has=t=>screen.getByText(t).first().waitFor({state:'visible'})
 const tap=t=>screen.getByText(t,{exact:true}).first().click()
 try{
   await page.addInitScript(({url,account})=>localStorage.setItem('aegis-wechat-v1',JSON.stringify({url,...account})),{url,account})
   await page.goto(url+'/?page=quote&symbol=QQQ')
   await has('富途报价');await has('1 档');await has('102.00')
   await tap('分时');await has('富途分时')
   await event('burst')
   await has('5 档');await has('102.10')
   assert.equal(await screen.locator('.row-book').count(),5)
   assert.ok((await screen.locator('.book').innerText()).includes('102.11'))
   assert.ok(pkts.some(f=>!f.full&&f.book&&f.ticks))
   await tap('逐笔成交');await has('最近 2 笔')
   assert.match(await screen.locator('.trades.num').first().innerText(),/164/)
   await tap('买入');await has('37')
   await tap('5分');await has('富途分钟')
   await tap('日K');await tap('五档盘口');await has('5 档')
   await event('offline');await has('行情未登录')
   assert.ok(!(await screen.locator('.book').innerText()).includes('102.11'))
   assert.ok(!(await screen.locator('.head').innerText()).includes('富途报价'))
   await tap('逐笔成交');await has('需要富途逐笔行情权限')
   assert.equal(await screen.locator('.trades.num').count(),0)
   await event('partial');await has('当前行情权限不足')
   await tap('五档盘口');await has('当前行情权限不足')
   await tap('分时');await has('富途分时')
   await screen.locator('[data-click="step"]').nth(1).click();await has('SPY');await has('当前行情权限不足')
   assert.ok(pkts.some(f=>f.symbol==='SPY'))
   assert.deepEqual(errors,[])
   console.log('PASS SDK decoders -> live WebSocket -> 5-level depth, tick filters, minute chart, logout, partial permissions, switching symbols (offline fixtures only).')
 }catch(e){
   console.error(errors,(await screen.innerText()).slice(0,520));throw e
 }finally{await b.close()}
}
main().catch(e=>{console.error(String(e.stack||e).slice(0,550));process.exitCode=1})
