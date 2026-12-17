/* Only run with a disposable gateway started by tests/verify_practice_ui.py. */
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const base=process.env.AEGIS_DEMO_URL
const exe=process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
if(!/^http:\/\/127\.0\.0\.1:\d+$/.test(base)||[8765,8766,8767].includes(+new URL(base).port))throw Error('Use the test harness with a private disposable database')
const out=process.env.AEGIS_DEMO_SHOTS
async function main(){
 const browser=await chromium.launch({headless:true,...(fs.existsSync(exe)?{executablePath:exe}:{})})
 const errors=[],calls=[]
 try{
 const width=Number(process.env.AEGIS_WIDTH||390)
 const page=await browser.newPage({viewport:{width,height:width<=350?680:844},isMobile:true,hasTouch:true,locale:'zh-CN',colorScheme:'dark'})
 page.setDefaultTimeout(9000)
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',r=>{if(r.url().endsWith('/api'))calls.push(r.postDataJSON()?.action)})
 const scr=page.locator('#screen'),el=s=>scr.locator(s)
 const has=async t=>scr.getByText(t).first().waitFor({state:'visible'})
 const click=async (s,i=0)=>el('[data-click="'+s+'"]').nth(i).click()
 const tap=async t=>scr.getByText(t,{exact:true}).first().click()
 async function check(name){
  await page.waitForTimeout(110)
  if(out)await page.locator('#feedback').waitFor({state:'hidden',timeout:4200})
  const fail=await scr.evaluate(root=>[root,...root.querySelectorAll('.root,.row,.between,.act,.sticky-actions,.stepper,.tabs,.balance,.welcome,.panel,.num:not(.clip),.ticker:not(.clip),.metric,.label,.action,.scopeNote,.badge,.seg')].filter(e=>e.clientWidth&&e.scrollWidth-e.clientWidth>3).map(e=>[e.className,e.scrollWidth-e.clientWidth,e.textContent.slice(0,24)]))
  if(out){fs.mkdirSync(out,{recursive:true});await page.screenshot({path:path.join(out,name+width+'.png')})}
  if(fail.length)errors.push([name,fail.slice(0,5)])
  assert.ok(!/NaN|undefined|Infinity|\[object Object\]/.test(await scr.innerText()),name)
  console.log('checked',name)
 }
 try{
  await page.addInitScript(({url,account})=>localStorage.setItem('aegis-wechat-v1',JSON.stringify({url,...account})),
    {url:base,account:JSON.parse(process.env.AEGIS_TEST_ACCOUNT)})
  await page.goto(base+'/?page=paper')
  await has('领取 $1,000');await check('claim')
  assert.equal(calls.filter(v=>v==='paperClaim').length,0)
  await click('claim');await has('还没有模拟持仓');await check('wallet')
  await click('choose');await has('AAPL');await check('choose')
  await el('input').fill('苹果');await has('AAPL');await click('select')
  await has('交易股数');await click('portion',2);await check('manual')
  await el('input').fill('99999');await has('可用虚拟资金不足')
  await el('input').fill('0.250');await click('preview');await has('确认模拟成交');await check('review')
  assert.equal(calls.filter(v=>v==='paperTrade').length,0)
  await click('back');await has('交易股数');await click('preview');await has('确认模拟成交')
  await click('confirm');await has('0.25 股');await check('held')
  await click('strategy');await has('股基各半');await check('strategy')
  for(const k of ['强势个股','美股 ETF 轮动']){
   await tap(k);await click('preview');await has('策略目标');await click('back');await has('生成调仓清单')
  }
  await tap('股基各半');await click('preview');await has('策略目标');await check('mixed')
  await click('confirm');await has('持仓市值');await has('RBLX');await has('AAPL');await check('positions')
  await tap('资金流水');await has('开户赠金');await check('ledger')
  await tap('成交');await has('0.25 股');await check('fills')
  await page.reload();await has('RBLX');await has('AAPL')
  await click('choose',1);await has('AAPL');await el('input').fill('AAPL');await click('select')
  await has('预览模拟卖出');await tap('全部');await click('preview');await has('确认模拟成交');await click('confirm')
  await has('模拟成交 1 笔');await has('RBLX')
  await scr.getByText('AAPL',{exact:true}).waitFor({state:'hidden'})
  assert.equal(await scr.getByText('AAPL',{exact:true}).count(),0)
  await click('strategy');await tap('全账户调仓');await tap('美股 ETF 轮动');await click('preview')
  await has('先卖后买');await check('rebalance')
  const label=await el('.pRow .bold').first().innerText();assert.equal(label,'卖出')
  await click('confirm');await has('持仓市值');await has('TLT')
  await click('choose');await el('input').fill('QQQ');await click('select')
  await has('交易股数');await el('input').fill('0.001');await click('preview')
  await has('确认模拟成交');await click('confirm');await has('QQQ')
  await click('rules');await has('已实现盈亏')
  await page.goto(base+'/?page=paper&symbol=QQQ')
  await has('交易股数');await has('QQQ')
  await page.goto(base+'/?page=paper&mode=global');await has('跨市场 ETF 轮动')
  assert.equal(calls.filter(x=>x==='paperClaim').length,1)
  assert.equal(calls.filter(x=>x==='paperTrade').length,5)
  assert.deepEqual(errors,[])
  console.log('PASS paper lifecycle',width,calls.length)
 }catch(e){
  console.log('FAIL',JSON.stringify(errors).slice(0,1100),(await scr.innerText()).slice(0,400))
  if(out)await page.screenshot({path:path.join(out,'failed'+width+'.png')})
  throw e
 }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e.stack.slice(0,950));process.exitCode=1})
