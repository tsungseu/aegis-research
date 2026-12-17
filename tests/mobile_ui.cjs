/* 对运行中的个人网关做只读检查。不写入持仓、自选、市场配置。 */
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const {chromium}=require('playwright')
const base=process.env.AEGIS_URL||'http://127.0.0.1:8765'
if(!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(base))throw Error('This test accepts a loopback URL only.')
const captures=process.env.AEGIS_SHOTS
const exe=process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
async function main(){
  const browser=await chromium.launch({headless:true,...(fs.existsSync(exe)?{executablePath:exe}:{})})
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'zh-CN',colorScheme:'dark'})
  const errors=[],writes=[],stars=[]
  let checks=0
  page.setDefaultTimeout(8000)
  page.on('pageerror',e=>errors.push(String(e.stack||e).slice(0,360)))
  await page.route('**/api',route=>{
    const {action,args}=route.request().postDataJSON()
    if(process.env.AEGIS_TEST_RESEARCH==='1'&&action==='favorite'){
      stars.push(args);return route.continue()
    }
    if(!['authInfo','authMe','workspaceVersion','status','home','preview','daily','history','study','analysis','discover','probe','log'].includes(action)){
      writes.push(action);return route.abort()
    }
    return route.continue()
  })
  const sel=s=>page.locator(s),scr=sel('#screen')
  const el=(s)=>scr.locator(s),text=(s)=>scr.getByText(s,{exact:true}).first()
  const tap=async t=>text(t).click()
  const has=async (s,t=8500)=>{await scr.getByText(s).first().waitFor({state:'visible',timeout:t});checks++}
  const click=async(s,n=0)=>el('[data-click="'+s+'"]').nth(n).click()
  const tab=async t=>page.locator('#nav button').filter({hasText:t}).click()
  const shot=async(name)=>{
    if(!captures)return
    await page.waitForTimeout(120)
    await page.screenshot({path:path.join(captures,name+'.png')})
  }
  const ready=async id=>{
    await page.waitForFunction(id=>{
      const c=document.getElementById(id)
      if(!c||!c.width||!c.height)return false
      const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data
      let sum=0;for(let i=3;i<data.length;i+=4)if(data[i])sum++
      return sum>500
    },id,{timeout:11000})
    checks++
  }
  const width=async id=>{
    const amount=await scr.evaluate(n=>n.scrollWidth-n.clientWidth)
    assert.ok(amount<=2,id+' overflow '+amount)
    checks++
  }
  try{
    if(process.env.AEGIS_TEST_RESEARCH==='1'){
      await page.addInitScript(({url,account})=>localStorage.setItem('aegis-wechat-v1',JSON.stringify({url,...account})),{url:base,account:JSON.parse(process.env.AEGIS_TEST_ACCOUNT)})
      await page.goto(base+'/?page=watch')
    }else{
      await page.goto(base)
      await has('微信一键登录');await has('公开行情');await width('guest')
      assert.equal(await el('.a-row').count(),7);assert.deepEqual(writes,[]);assert.deepEqual(errors,[])
      console.log('PASS mini guest page: no private requests or writes')
      return
    }
    await has('QQQ');await width('watch');await shot('watch')
    await tap('港股');await has('3033.HK');assert.equal(await el('.quotes-row').filter({hasText:'QQQ'}).count(),0);checks++
    await tap('全部');await click('unit');await has('人民币');await click('unit')
    await click('sort');await click('sort');await click('sort')
    await click('manage');await has('新建分组');await tap('新建分组');await has('组内标的')
    await el('input').first().fill('本地预览');await click('toggle');await has('已选 1');await tap('完成编辑');await has('本地预览')
    await tap('取消');await has('QQQ')
    console.log('PASS watch / sort / local draft groups')
    await el('.quotes-row').filter({hasText:'QQQ'}).first().click()
    await has('五档盘口');await ready('quotation');await width('quote')
    assert.equal(await el('.row-book').count(),5);checks++
    await shot('quote')
    const graph=sel('#quotation')
    await graph.tap({position:{x:120,y:88}});await el('.reading').waitFor();checks++
    await click('scale',1);await click('toggleMA');await click('toggleMA');await click('expand');await click('expand')
    await tap('止损');await has('止损 ');await tap('MACD');await tap('BOLL');await ready('quotation');await tap('VOL')
    await tap('MA');await tap('止损');await ready('quotation')
    await tap('周K');await has('本地复权');await tap('月K');await ready('quotation');await tap('日K')
    await tap('逐笔成交');await has('成交方向');await click('filter',1);await has('当地时间');await tap('策略信号');await has('目标仓位')
    await tap('五档盘口')
    if(process.env.AEGIS_HISTORY==='1'){
      await tap('分时');await has('Yahoo',29000);await ready('quotation');await shot('time')
      for(const t of ['1分','5分','15分']){
        await tap(t);await has('Yahoo',29000);await ready('quotation')
        if(t==='5分')await shot('minutes')
      }
      await click('more');await page.locator('#overlay button').filter({hasText:'60 分钟'}).click();await has('Yahoo',29000)
      console.log('PASS intraday history, minute intervals and source')
    }
    await tap('日K');await click('step',1);await has('本地复权');await click('step',0);await ready('quotation')
    await click('star');await has('已星标');await click('star');await text('星标').waitFor()
    assert.deepEqual(stars,[{symbol:'QQQ',selected:true},{symbol:'QQQ',selected:false}])
    await tap('分析');await has('蒙特卡洛');await ready('annual');await ready('fan');await width('analysis');await shot('analysis')
    await tap('21 日');await has('第 21 日');await ready('fan');await click('toggle');await click('back')
    await has('逐笔成交');await click('back')
    console.log('PASS quote / crosshair / periods / analysis')
    await tab('市场');await has('全球 ETF');await width('market');await shot('market')
    await click('list');await has('无后缀');await tap('东京');await has('东京 ETF')
    const search=el('.find input')
    await search.fill('VTI');await has('先锋美国全市场')
    if(process.env.AEGIS_HISTORY==='1'){
      await click('search');await has('搜索结果',29000);await el('.option').filter({hasText:'先锋美国全市场'}).first().click()
      await has('显示名称',30000);await has('每手份数');await tap('参与轮动');await click('cancel')
    }
    await click('clear');await has('全球 ETF');await width('after market')
    console.log('PASS market / search')
    await tab('组合');await has('总资产');await width('portfolio');await tap('目标配置');await has('现金')
    await click('edit');await has('新增持仓');await el('input').first().fill('120000');await tap('试算调仓')
    await has('试算草稿',14000);await has('预计余款');await width('draft')
    await tap('退出试算');await has('总资产');await tap('持仓')
    console.log('PASS portfolio / dry run')
    await tab('研究');await has('动量排名');await width('research');await shot('signals')
    await click('toggle');await has('年化波动');await tap('风控规则');await has('冷静期')
    await tap('策略回测');await has('累计收益',21000);await ready('returns');await width('study');await shot('backtest')
    await tap('月频');await has('累计收益',23000);await tap('近 3 年');await has('累计收益',23000);await tap('全部');await has('累计收益',23000);await ready('returns')
    console.log('PASS research / monthly and weekly backtests')
    await tab('我的');await has('行情网关');await has('本地数仓');await width('settings');await shot('settings')
    await tap('富途行情');await has('官方 OpenD');await tap('富途行情')
    await tap('红涨绿跌');assert.ok(await el('.root.red').count());checks++;await tap('绿涨红跌')
    await tap('行情网关');await has('配对密钥');await click('pair');await has('增量同步')
    await tab('自选');await has('QQQ');await page.setViewportSize({width:320,height:670});await page.waitForTimeout(250);await width('320')
    await el('.quotes-row').filter({hasText:'QQQ'}).first().click()
    await has('五档盘口');await ready('quotation');await width('320 quote')
    assert.deepEqual(writes,[]);assert.deepEqual(errors,[])
    console.log('PASS settings / small display, '+checks+' visible or state checks. Only disposable star + unstar, no page exceptions.')
  }catch(e){
    console.error('FAIL',errors,(await scr.innerText()).slice(0,350))
    await shot('failed');throw e
  }finally{await browser.close()}
}
main().catch(e=>{console.error(String(e.stack||e).slice(0,850));process.exitCode=1})
