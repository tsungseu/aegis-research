// Run only via verify_paired_ui.py, using a disposable account.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {AEGIS_PAIR_DESK:D,AEGIS_PAIR_MINI:M,AEGIS_PAIR_SHOTS:out}=process.env;
const {installPhone,authToken,scan}=require('./identity_browser.cjs');
const local=process.env.AEGIS_TEST_LOCAL==='1';
for(const url of [D,M]){
  if(!/^http:\/\/127\.0\.0\.1:\d+$/.test(url)||Number(new URL(url).port)<10000)throw Error('Disposable test ports required');
}
const exe=process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const money=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function main(){
  const browser=await chromium.launch({headless:true,...(fs.existsSync(exe)?{executablePath:exe}:{})});
  const errors=[],logs=[];
  const desktop=await browser.newPage({viewport:{width:1440,height:900},locale:'zh-CN',colorScheme:'dark'});
  const phone=await browser.newPage({viewport:{width:390,height:844},locale:'zh-CN',isMobile:true,hasTouch:true,colorScheme:'dark'});
  for(const p of [desktop,phone]){
    p.setDefaultTimeout(10000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error')logs.push(m.text().slice(0,170));});
  }
  const frame=desktop.frameLocator('iframe[title*="aegis"]').first(),w=s=>frame.locator(s);
  const scr=phone.locator('#screen'),m=s=>scr.locator(s);
  const wc=(act,value)=>w(`[data-act="paper-${act}"]`+(value?'[data-value="'+value+'"]':'')).first().click();
  const mc=(key,n=0)=>m('[data-click="'+key+'"]').nth(n).click();
  const tap=text=>scr.getByText(text,{exact:true}).first().click();
  const see=text=>scr.getByText(text,{exact:false}).first().waitFor({state:'visible'});
  const shown=async(sel)=>w(sel).first().waitFor({state:'visible'});
  async function signIn(){
    if(!local)return scan(desktop,phone,M);
    await phone.goto(M+'/?page=paper');
    await w('#local-login').waitFor({timeout:30000});
    const saved=await phone.evaluate(()=>!!wx.getStorageSync('aegis-wechat-v1'));
    await Promise.all([w('#local-login').click(),saved?Promise.resolve():tap('本地测试登录')]);
    await w('.preview-account').waitFor({timeout:30000});
    const user=await phone.evaluate(()=>wx.getStorageSync('aegis-wechat-v1').user);
    assert.equal(user.local,true);
    const previous=await phone.evaluate(()=>[JSON.parse(localStorage.getItem('aegis-endpoint')),
      JSON.parse(localStorage.getItem('aegis-wechat-v1')).user.number]);
    assert.deepEqual(previous,['https://previous.example','other']);
    assert.equal(await w('.preview-account').getAttribute('title'),'本地测试账号 '+user.number);
    await see('本地测试');
  }
  const row=s=>w(`#pp-records [data-symbol="${s}"]`);
  const api=async()=>{
    const res=await phone.request.post(M+'/api',{headers:{'X-Aegis-Client':'mini-v1',Origin:M,Authorization:'Bearer '+await authToken(phone)},data:{action:'paperState',args:{}}});
    assert.equal(res.status(),200);
    return (await res.json()).result;
  };
  const waitUntil=async(fn,detail,limit=10500)=>{
    const t=Date.now();while(Date.now()-t<limit){
      if(await fn())return Date.now()-t;
      await sleep(110);
    }
    throw Error('Timeout '+detail);
  };
  async function parity(label){
    const {account:a}=await api();
    const elapsed=await waitUntil(async()=>{
      const wb=await w('#pp-account').innerText();
      const mb=await m('.balance').count()?(await m('.balance').innerText()):'';
      return [money(a.cash),money(a.equity),money(a.marketValue)].every(v=>wb.includes(v)&&mb.includes(v))
        &&await w('#pp-records tr[data-symbol]').count()===a.positions.length&&await m('.pRow[data-click="select"]').count()===a.positions.length;
    },label);
    for(const p of a.positions){
      assert.equal((await row(p.symbol).locator('td').nth(1).innerText()).trim(),String(p.qty));
      const r=m('.pRow[data-click="select"]').filter({hasText:p.symbol}).first();
      assert.ok((await r.innerText()).includes(String(p.qty)+' 股'));
    }
    assert.ok(a.cash>=0&&a.history.filter(t=>t.side==='gift').length===1);
    assert.ok(Math.abs(a.history.reduce((sum,t)=>sum+t.delta,0)-a.cash)<1e-5);
    console.log('PARITY',label,a.trades,money(a.cash),a.positions.map(p=>p.symbol).join(' '),elapsed+'ms');
    return a;
  }
  async function check(name){
    await desktop.mouse.move(1,1);
    if(out){
      if(!['failed','ticket'].includes(name)){
        await w('#alerts .toast').first().waitFor({state:'hidden',timeout:7000});
        await phone.locator('#feedback').waitFor({state:'hidden',timeout:5500});
      }
      fs.mkdirSync(out,{recursive:true});await sleep(220);
      await desktop.screenshot({path:path.join(out,'web-'+name+'.png'),animations:'disabled'});
      await phone.screenshot({path:path.join(out,'mini-'+name+'.png'),animations:'disabled'});
    }
    for(const text of [await w('#paper').innerText(),await scr.innerText()])assert.doesNotMatch(text,/NaN|undefined|\[object Object\]|Infinity/);
  }
  async function webOrder(s,qty,side='buy',submit=true){
    await w('#pp-query').fill(s);await wc('select',s);
    if(side==='sell')await wc('side','sell');
    await w('#pp-size').fill(qty);
    await wc('plan');await shown('#pp-review .pp-leg');
    if(submit){
      await wc('confirm');await w('#pp-review').waitFor({state:'hidden'});
      await shown('#paper[aria-busy="false"]');
    }
  }
  async function mobileOrder(s,qty,side='buy',submit=true){
    await mc('choose',side==='buy'?0:1);
    await m('input').fill(s);
    await m('[data-click="select"]').filter({hasText:s}).first().click();
    await see('交易股数');await m('input').fill(qty);
    await mc('preview');await see('确认模拟成交');
    if(submit){await mc('confirm');await see('持仓市值');}
  }
  try{
    if(!local)await installPhone(phone);
    else await phone.addInitScript(()=>{
      localStorage.setItem('aegis-endpoint',JSON.stringify('https://previous.example'));
      localStorage.setItem('aegis-wechat-v1',JSON.stringify({user:{number:'other'}}));
    });
    await desktop.goto(D+'/?page=paper');
    await signIn();
    await w('[data-act=paper-claim]').waitFor({state:'visible',timeout:36000});
    await see('领取 $1,000');await shown('#paper-graph canvas');
    assert.equal((await api()).account.active,false);
    await check('welcome');
    const viaPhone=process.env.AEGIS_CLAIM_MINI==='1';
    if(viaPhone)await mc('claim');else await wc('claim');
    await shown('#pp-equity');await see('还没有模拟持仓');
    assert.equal((await parity('one grant on '+(viaPhone?'mini':'web'))).cash,1000);
    if(process.env.AEGIS_TEST_LIVE){
      const replay=process.env.AEGIS_TEST_LIVE==='replay';
      const root=process.env.AEGIS_REPLAY_ROOT;
      assert.match(path.basename(root),/^aegis-pair-/);
      await wc('tool','auto');await mc('automation');await see('盘中实时');
      await wc('execution','live');await tap('盘中实时');
      await wc('probe');await mc('probe');
      await waitUntil(async()=>!/(检查中|未检查)/.test(await w('.pp-live-bridge').innerText())&&
        !(await m('.liveProbe').innerText()).includes('正在检查'),'OpenD probe');
      assert.equal(await w('.pp-live-bridge .healthy').count(),0);
      await wc('minute','5');await wc('auto-mode','mixed');
      await w('[data-risk=takeBps]').fill('7.25');
      await w('[data-risk=stopBps]').fill('2.5');
      await w('[data-risk=trailBps]').fill('4');
      await tap('5 分钟');
      for(const [i,n] of ['7.25','2.5','4'].entries())await m('.riskBox input').nth(i).fill(n);
      for(const [dw,dh,mw] of [[1100,780,320],[1366,768,430],[1440,900,390]]){
        await desktop.setViewportSize({width:dw,height:dh});await phone.setViewportSize({width:mw,height:844});
        await sleep(200);
        assert.ok(await w('#pp-order .pp-form').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'web form '+dw);
        assert.ok(await m('.root.paper').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'phone '+mw);
        await check('settings-'+mw);
      }
      await wc('auto-open');await mc('autoStart');
      await shown('.pp-grant');await phone.locator('#overlay button.cancel').waitFor();
      for(const text of [await w('#pp-review').innerText(),await phone.locator('#overlay').innerText()]){
        assert.match(text,/7\.25%/);assert.match(text,/2\.5%/);assert.match(text,/OpenD/);
      }
      await check('grant');
      await phone.locator('#overlay button.cancel').click();await wc('confirm');
      await shown('[data-act=paper-auto-stop]');await see('关闭自动交易');
      const state=await api();
      assert.deepEqual(state.auto.protection,{takeBps:725,stopBps:250,trailBps:400});
      assert.equal(state.auto.minutes,5);assert.equal(state.auto.execution,'live');
      if(replay){
        await waitUntil(async()=>{const d=await api();return d.account.trades>=2&&d.auto.phase==='live';},'live fills',22000);
        await shown('.pp-watch-live tbody tr');await see('监控中');
        const init=await api();
        assert.ok(init.account.positions.every(p=>p.live&&!p.frozen));
        assert.ok(init.auto.live.rows.every(r=>r.eligible&&r.quoteAt&&r.qty&&r.take&&r.stop));
        await wc('inspect',init.account.positions[0].symbol);
        await shown('#pp-symbol .pp-fresh');await shown('[data-act=paper-auto-stop]');
        await wc('shape','intraday');await shown('#paper-graph canvas');
        await waitUntil(async()=>(await w('#paper-ohlc').innerText()).includes('订阅后采样'),'live chart');
        await check('minute');
        await wc('shape','candle');await shown('#paper-graph canvas');
        await check('monitor');
        const control=data=>{
          const tmp=path.join(root,'replay-trigger.tmp');
          fs.writeFileSync(tmp,data);fs.renameSync(tmp,path.join(root,'replay-trigger'));
        };
        control('disconnect');
        await see('未连接');
        await waitUntil(async()=>/未连接/.test(await w('#pp-order').innerText()),'desktop lost feed');
        const held=await api();
        assert.ok(!held.auto.live.connected&&held.account.positions.every(p=>p.frozen));
        assert.equal(held.account.cash,init.account.cash);
        await check('disconnect');
        control('');
        await waitUntil(async()=>/监控中/.test(await w('#pp-order').innerText()),'desktop resumed feed');
        await see('监控中');
        assert.equal((await api()).account.trades,init.account.trades);
        await wc('tab','positions');await mc('back');await parity('intraday buys after reconnect');
        const a=init.account.positions.find(p=>p.kind==='stock'),b=init.account.positions.find(p=>p.kind==='etf');
        await wc('select',a.symbol);await shown('#pp-symbol .pp-fresh');
        await w('#pp-size').fill('0.001');await wc('plan');await shown('.pp-leg');
        assert.match(await w('#pp-review').innerText(),/富途实时价/);
        await sleep(1600);await wc('confirm');await w('#pp-review').waitFor({state:'hidden'});
        await shown('#paper[aria-busy=false]');await parity('fresh manual ticket during live mode');
        assert.equal((await api()).account.trades,init.account.trades+1);
        await wc('tool','auto');await wc('tab','runs');await mc('automation');
        control(a.symbol+' 0.968\n'+b.symbol+' 1.10\n');
        await see('固定止盈');await see('固定止损');
        await waitUntil(async()=>/固定止盈/.test(await w('#pp-records').innerText())&&/固定止损/.test(await w('#pp-records').innerText()),'risk logs');
        assert.equal((await api()).account.trades,init.account.trades+3);
        await w('.pp-log-notes').first().scrollIntoViewIfNeeded();
        await m('.autoLog').filter({hasText:'盘中风控'}).first().scrollIntoViewIfNeeded();
        await check('exit');
        await wc('tab','positions');await mc('back');await parity('intraday stops');
        await wc('tab','runs');await mc('automation');
      }else{
        await waitUntil(async()=>(await api()).auto.phase==='offline','offline feed');
        await see('未连接');await check('offline');
        await wc('tool','manual');await w('#pp-size').fill('1');
        assert.ok(await w('[data-act=paper-plan]').isDisabled());
        assert.match(await w('#pp-issue').innerText(),/实时/);
        await wc('tool','auto');
      }
      await mc('autoStop');await shown('[data-act=paper-auto-open]');await see('自动交易已关闭');
      const after=await api();
      assert.ok(!after.auto.enabled);
      await tap('30 分钟');await m('.riskBox input').nth(2).fill('0');
      await mc('autoStart');await phone.locator('#overlay button:not(.cancel)').click();
      await shown('[data-act=paper-auto-stop]');await see('关闭自动交易');
      await waitUntil(async()=>['offline','live'].includes((await api()).auto.phase),'restart');
      await check('resumed');
      const resumed=await api();
      assert.equal(resumed.auto.minutes,30);assert.equal(resumed.auto.protection.trailBps,0);
      for(const e of after.account.history.filter(t=>t.side==='sell'))assert.ok(!resumed.account.positions.some(p=>p.symbol===e.symbol));
      await wc('auto-stop');await see('自动交易已关闭');await shown('[data-act=paper-auto-open]');
      await check('stopped');assert.ok(!(await api()).auto.enabled);
      assert.deepEqual(errors,[]);assert.deepEqual(logs.filter(s=>/ReferenceError|TypeError|SyntaxError|RangeError/.test(s)),[]);
      console.log('PASS intraday grant, percentages, both ON/OFF directions, risk, three screens,',replay?'replay':'disconnected');
      return;
    }
    if(process.env.AEGIS_TEST_AUTO==='1'){
      assert.equal((await api()).auto.enabled,false);
      await wc('tool','auto');await mc('automation');
      await see('开启自动交易');await shown('[data-act=paper-auto-open]');
      await wc('auto-mode','mixed');await wc('frequency','5');
      for(const [dw,dh,mw] of [[1100,780,320],[1366,768,430],[1440,900,390]]){
        await desktop.setViewportSize({width:dw,height:dh});await phone.setViewportSize({width:mw,height:844});
        await sleep(260);
        assert.ok(await w('#pp-order .toolbar').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'order tabs '+dw);
        assert.ok(await m('.root.paper').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'phone layout '+mw);
        await check('setup-'+mw);
      }
      await wc('auto-open');await shown('#pp-review .pp-grant');
      await mc('autoStart');await phone.locator('#overlay button.cancel').waitFor();
      assert.match(await w('#pp-review').innerText(),/手动持仓/);
      assert.match(await phone.locator('#overlay').innerText(),/手动买入/);
      await check('permission');
      await wc('cancel');await phone.locator('#overlay button.cancel').click();
      assert.equal((await api()).auto.enabled,false);
      await wc('auto-open');await wc('confirm');
      await shown('[data-act=paper-auto-stop]');await see('关闭自动交易');
      await waitUntil(async()=>{const s=await api();return s.auto.phase==='done'&&s.account.trades>0;},'worker did not run',18000);
      await see('策略调仓');await shown('#pp-records .pp-log-notes');
      await waitUntil(async()=>(await w('#pp-records').innerText()).includes('策略调仓'),'web logs');
      await check('active');
      const initial=await api();
      assert.equal(initial.auto.interval,5);
      assert.equal(initial.auto.mode,'mixed');
      assert.ok(initial.account.history.filter(e=>e.automatic).length===initial.account.trades);
      assert.ok(initial.account.positions.some(p=>p.kind==='stock')&&initial.account.positions.some(p=>p.kind==='etf'));
      await wc('tab','positions');await mc('back');await parity('server fills visible on both');
      await check('shared');
      await wc('tab','trades');await tap('成交');await see('策略调仓');
      assert.match(await w('#pp-records').innerText(),/自动交易/);
      await desktop.reload();await signIn();
      await shown('[data-act=paper-auto-stop]');await see('已开启');
      await mc('automation');await see('关闭自动交易');await mc('autoStop');
      await shown('[data-act=paper-auto-open]');await see('开启自动交易');
      assert.equal((await api()).auto.enabled,false);
      assert.deepEqual((await api()).account,initial.account);
      await tap('强势个股');await tap('20 交易日');
      await mc('autoStart');await phone.locator('#overlay button:not(.cancel)').click();
      await shown('[data-act=paper-auto-stop]');await see('关闭自动交易');
      const updated=await api();
      assert.equal(updated.auto.mode,'stocks');assert.equal(updated.auto.interval,20);
      assert.equal(updated.selection.scope,'cash');
      assert.deepEqual(updated.account,initial.account);
      await wc('tab','runs');await check('reenabled');
      await wc('auto-stop');await shown('[data-act=paper-auto-open]');await see('自动交易已关闭');
      await check('disabled');
      const last=await api();
      assert.equal(last.auto.enabled,false);assert.deepEqual(last.account,initial.account);
      assert.deepEqual(errors,[]);
      assert.deepEqual(logs.filter(s=>/ReferenceError|TypeError|SyntaxError|RangeError/.test(s)),[]);
      console.log('PASS grant cancellation, both directions ON/OFF, daily stock and ETF fills, status and history, 3 sizes, reload');
      return;
    }
    await wc('tab','rules');await mc('rules');
    const id=(await api()).workspace;
    assert.match(id,/^[0-9A-F]{12}$/);
    assert.equal(id,await phone.evaluate(()=>wx.getStorageSync('aegis-wechat-v1').user.number));
    assert.ok((await w('#pp-records').innerText()).includes(id));await see(id);
    await wc('tab','positions');await mc('rules');
    await w('#pp-size').fill('99999');await shown('#pp-issue');
    assert.equal(await w('[data-act=paper-plan]').isDisabled(),true);
    await webOrder('AAPL','0.25','buy',false);
    assert.equal((await api()).account.trades,0);
    await check('ticket');await wc('cancel');
    await wc('plan');
    const offline=route=>route.abort('failed');
    await phone.route('**/api',offline);
    await see('同步中断');
    await wc('confirm');await row('AAPL').waitFor();
    await phone.unroute('**/api',offline);
    await parity('web bought stock');
    await mobileOrder('QQQ','0.15');await parity('mini bought ETF');
    await check('holdings');
    await mobileOrder('AAPL','0.1','sell');await parity('mini sold stock');
    await webOrder('QQQ','0.05','sell');await parity('web sold ETF');
    await mobileOrder('MSFT','0.02','buy',false);await webOrder('GLD','0.08');
    await see('请重新预览');await see('交易股数');
    assert.equal(await m('[data-click="confirm"]').count(),0);
    assert.equal(await m('input').inputValue(),'0.02');
    await mc('back');await parity('stale mini preview invalidated');
    await webOrder('NVDA','0.01','buy',false);await mobileOrder('MSFT','0.05');
    await w('#pp-review').waitFor({state:'hidden'});
    assert.equal(await w('#pp-size').inputValue(),'0.01');
    const initial=await parity('stale desktop preview invalidated');
    assert.equal(initial.trades,6);
    await webOrder('AAPL','0.01','sell');await parity('web sold stock');
    await mobileOrder('QQQ','0.01','sell');await parity('mini sold ETF');
    await wc('tool','strategy');await mc('strategy');
    await wc('strategy','stocks');
    await waitUntil(async()=>await m('.strategyItem').filter({hasText:'强势个股'}).locator('.checked').count()===1,'stocks on phone');
    await tap('美股 ETF 轮动');await tap('全账户调仓');
    await shown('[data-act=paper-strategy][data-value=etf][aria-pressed=true]');
    await shown('[data-act=paper-scope][data-value=all][aria-pressed=true]');
    await wc('scope','cash');await shown('#paper[aria-busy=false]');await wc('strategy','mixed');
    await waitUntil(async()=>await m('.strategyItem').filter({hasText:'股基各半'}).locator('.checked').count()===1&&
      (await m('.chooseSeg .sel').innerText())==='只用现金','mixed on phone');
    await check('selection');
    await wc('plan');await shown('#pp-review .pp-leg');
    await mc('preview');await see('确认模拟成交');
    const legs=await w('#pp-review .pp-leg').allInnerTexts();
    const miniLegs=await m('.pRow').allInnerTexts();
    assert.ok(legs.length>0&&legs.length===miniLegs.length);
    const instruments=await w('#pp-review .pp-leg>div>b').allInnerTexts();
    instruments.forEach((symbol,i)=>assert.ok(miniLegs[i].includes(symbol)));
    await check('strategy');
    await wc('confirm');await w('#pp-review').waitFor({state:'hidden'});
    await see('请重新预览');await mc('back');await parity('web strategy execution');
    await mc('strategy');await tap('全账户调仓');await tap('美股 ETF 轮动');
    await mc('preview');await see('先卖后买');
    assert.equal(await m('.pRow .bold').first().innerText(),'卖出');
    await mc('confirm');await see('持仓市值');
    const updated=await parity('mini strategy execution');
    assert.ok(updated.positions.every(p=>p.kind==='etf'));
    await wc('tab','trades');await tap('成交');
    assert.equal(await w('#pp-records [data-event]').count(),updated.trades);
    for(const s of ['Web 端','微信端','手动交易','股基各半','美股 ETF 轮动']){
      assert.ok((await w('#pp-records').innerText()).includes(s));await see(s);
    }
    await check('fills');
    await wc('tab','history');await tap('资金流水');await see('开户赠金');
    assert.equal(await w('#pp-records [data-event]').count(),updated.trades+1);
    await check('ledger');
    await desktop.reload();await signIn();
    await shown('#pp-equity');await see('持仓市值');
    assert.equal((await parity('reopened both')).revision,updated.revision);
    await wc('tool','strategy');await shown('[data-act=paper-strategy][data-value=etf][aria-pressed=true]');
    if(process.env.AEGIS_PUBLIC_BARS==='1'){
      await wc('strategy','global');await shown('#paper[aria-busy=false]');await wc('plan');
      await shown('#pp-review .pp-dialog');assert.match(await w('#pp-review').innerText(),/跨市场 ETF 信号日/);
      await wc('cancel');
    }
    await w('#rail [data-value="portfolio"]').click();await shown('#portfolio');
    await w('#portfolio [data-value="paper"]').click();await shown('#pp-equity');
    await parity('portfolio navigation');
    assert.deepEqual(errors,[]);
    assert.deepEqual(logs.filter(s=>/ReferenceError|TypeError|SyntaxError|RangeError/.test(s)),[]);
    console.log('PASS independent desktop and gateway, automatic refresh, stock/ETF, preferences, two-way execution, history, reload');
  }catch(e){
    console.log('FAIL',e.message.slice(0,550),errors.slice(0,4),logs.slice(-3));
    try{await check('failed');}catch{}
    try{console.log('web', (await w('#pp-order').innerText({timeout:1800})).slice(-400),await w('#alerts').innerText({timeout:900}));}catch{}
    try{console.log('mini', (await scr.innerText({timeout:1000})).slice(0,510));}catch{}
    throw e;
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e.stack.slice(0,1000));process.exitCode=1;});
