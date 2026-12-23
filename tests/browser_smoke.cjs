// 可选端到端检查。需要本地安装的 Playwright 与 Edge/Chromium。仅查看，不写入台账、配置或行情。
const {chromium} = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

async function main() {
  const executablePath = process.env.EDGE_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
  const browser = await chromium.launch({headless:true, ...(fs.existsSync(executablePath)?{executablePath}:{})});
  const context = await browser.newContext({locale:"zh-CN",colorScheme:"dark",viewport:{width:1440,height:900}});
  const page = await context.newPage();
  const frame = page.frameLocator('iframe[title*="aegis"]').first();
  const loc = selector => frame.locator(selector);
  const errors = [];
  page.on("pageerror",error=>errors.push(error.message));
  const wait = async selector => loc(selector).first().waitFor({state:"visible",timeout:45000});
  const click = async (action,value,root="") => {
    const sel = root+' [data-act="'+action+'"]'+(value==null?"":'[data-value="'+value+'"]');
    await loc(sel.trim()).filter({visible:true}).first().click();
  };
  const snap = async name => {
    if (!process.env.CAPTURE_DIR) return;
    const dir=path.resolve(process.env.CAPTURE_DIR);
    fs.mkdirSync(dir,{recursive:true});
    await page.mouse.move(1,1);
    await page.waitForTimeout(500);
    await page.screenshot({path:path.join(dir,name+".png"),animations:"disabled"});
  };
  try {
    const port = Number(process.env.PORT || 8501);
    assert(Number.isSafeInteger(port)&&port>0&&port<65536);
    const isolated=process.env.AEGIS_TEST_RESEARCH==='1';
    await page.goto('http://127.0.0.1:'+port,{waitUntil:"domcontentloaded"});
    if(isolated){
      const {installPhone,scan}=require('./identity_browser.cjs');
      const phone=await context.newPage();
      await installPhone(phone);await scan(page,phone,process.env.AEGIS_PAIR_MINI,{after:'watch'});
      await phone.close();
    }else{
      await wait('#sign-in:not([hidden])');
      assert.equal(await loc('#desk').isVisible(),false);
      assert.equal(await loc('.pub-row').count(),7);
      await loc('[data-quote="1"]').click();
      assert.match(await loc('#pub-chart').innerText(),/SPY/);
      assert.deepEqual(errors,[]);
      console.log('PASS guest view, public quotes and private workspace guard');
      return;
    }
    await wait("#desk:not([hidden])");
    assert.equal(await page.title(),"Aegis Research");
    assert.match(await loc(".brand").innerText(),/Aegis Research/);
    assert.deepEqual(await loc('#rail [data-act="page"]').evaluateAll(nodes=>nodes.map(n=>n.dataset.value)),
      ['desk','portfolio','research','paper','lab']);
    await wait("#chart-body");
    await click("search",null,"#appbar");await wait("#query");
    await loc("#query").fill("HK.03033");
    assert.equal(await loc("#hits .hit.highlighted").getAttribute("data-value"),"3033.HK");
    await page.keyboard.press("Escape");await loc("#layer").waitFor({state:"hidden"});
    await click("global",null,"#appbar");
    await wait("#global-results .market-hit");
    assert.equal(await loc('.venue-entry').count(),29);
    await snap("11_global");
    for (const [alias,code] of [["US.VOO","VOO"],["HK.02800","2800.HK"],["JP.1306","1306.T"],["SH.510300","510300.SH"]]) {
      await loc("#lookup").fill(alias);
      assert.ok(await loc('#global-results .market-hit[data-value="'+code+'"]').count(),alias);
      assert.equal(await loc("#global-results .direct-code").count(),0);
    }
    await loc("#lookup").fill("纳指");
    assert.ok(await loc('#global-results [data-value=QQQM]').count());
    await click("market-clear");
    await click("market-category","JP",".market-guide");
    assert.ok(await loc('#global-results [data-value="1306.T"]').count());
    await click("close");
    await click("groups",null,"#watch");
    await wait(".group-editor");
    if(await loc("#group-name").count()){
      await loc("#group-name").fill("跨市场宽基");
      for (const code of ["SPY","3033.HK","510300.SH"]) {
        const row=loc('.group-checks input[value="'+code+'"]');
        if(await row.count())await row.check();
      }
      await snap("12_groups");
    }
    await click("close");
    const hasHistory = (await loc(".asof").innerText()).includes("20");
    if (hasHistory) {
      await wait("#price-chart canvas");
      await wait("#leg-stop");
      await snap("01_desk");
      await click("inspector","strategy");
      await wait(".premium-row");
      await snap("13_strategy");
      await click("inspector","quote");
      await wait('#quote-panel[data-symbol="QQQ"]');
      const local=await loc(".quote-last").innerText();
      await click("toggle-unit",null,"#quote-head");
      await wait("#leg-stop");
      assert.notEqual(local,await loc(".quote-last").innerText());
      await click("toggle-unit",null,"#quote-head");
      await click("chart-kind","grid","#chart");
      await wait(".multi-tile .tile-graph svg");
      assert.equal(await loc(".multi-tile").count(),4);
      await loc(".tile-graph").first().hover({position:{x:90,y:44}});
      await wait(".tile-pointer:not([hidden])");
      const days=await loc('.tile-summary span:first-child').allInnerTexts();
      assert.equal(new Set(days).size,1);
      await snap("14_multi");
      await loc('.grid-foot [aria-label="下一组同列标的"]').click();
      await wait('.multi-tile[data-tile="3033.HK"]');
      await click("grid-style","line");
      await click("grid-range","126");
      await wait(".tile-graph");
      await click("grid-open","510300.SH");
      await wait('#quote-panel[data-symbol="510300.SH"]');
      await wait("#leg-stop");
      await click("select","QQQ","#watch");
      await wait('#quote-panel[data-symbol="QQQ"]');
      await loc('#watch-select').selectOption("HK");
      await wait('#quote-panel[data-symbol="3033.HK"]');
      await loc('#watch-select').selectOption("all");
      await click("search");
      await loc("#query").fill("TLT");
      await loc("#query").press("Enter");
      await wait('.watch-item.selected[data-id="TLT"]');
      assert.match(await loc("#inspector").innerText(),/TLT/);
      const stop = await loc("#leg-stop").innerText();
      for (const period of ["W","M","D"]) {
        await click("period",period);
        await wait("#leg-stop");
        assert.equal(await loc("#leg-stop").innerText(),stop);
      }
      await click("zoom","chart");
      await wait("#dealing.zoom-chart");
      await page.keyboard.press("Escape");
      await wait(".dock-body");
      await click("chart-kind","years");
      await wait("#analytical-plot .main-svg");
      await snap("02_years");
      await click("chart-kind","cone");
      await wait("#analytical-plot .main-svg");
      assert.equal(await loc(".cone-stats b").count(),4);
      await snap("03_cone");
      await click("chart-kind","price");
      await click("factors");await wait("#T_factors");await click("close");
      await click("page","portfolio","#rail");
      await wait("#portfolio");
      if (await loc(".book-start [data-act=trial]").count()) {
        await click("trial");await wait(".trial-band");await wait("#T_orders");
      }
      await snap("04_portfolio");
      await click("portfolio","analysis");
      await click("scope","all");
      await wait("#correlation .main-svg");
      await click("page","research","#rail");
      await wait("#bt-heat .main-svg");await wait("#bt-nav .main-svg");
      await snap("05_research");
      await click("bt-tab","trades");await wait(".history tbody tr");
      const day = await loc(".history tbody tr").first().getAttribute("data-value");
      await loc(".history tbody tr").first().click();
      assert.equal(await loc("#replay .date-step b").innerText(),day);
      await click("frequency","ME");await loc('[name="compare"]').check();
      await loc("#run-btn").click();await wait(".backtest-metrics small");
      await wait("#bt-nav .main-svg");
      assert.match(await loc(".backtest-metrics").innerText(),/周调仓/);
      await click("bt-tab","months");await wait("#bt-heat .main-svg");
      await snap("06_compare");
    } else {
      await wait("#chart-body .empty");
      assert.match(await loc("#chart-body").innerText(),/同步/);
      await snap("00_empty");
    }
    await click("assets",null,"#rail");await wait(".pool");
    await snap("07_data");
    await click("data-tab","fx");await wait(".fx-details");
    assert.ok(await loc(".fx-details tbody tr").count()>=2);
    await click("data-tab","preview");await wait(".data-content");
    await click("close");await click("page","desk","#rail");
    if (hasHistory) await wait("#price-chart canvas");
    await page.setViewportSize({width:390,height:844});
    await click("pane","watch");await wait("#watch");
    await click("global",null,"#appbar");await wait(".market-hit");await click("close");
    await click("close-pane");
    await click("pane","risk");await wait("#risk");await click("close-pane");
    await snap("08_mobile");
    assert.equal(await page.locator("[data-testid=stException]").count(),0);
    assert.deepEqual(errors,[]);
    console.log("浏览器验收通过 · "+(hasHistory?"自选、全球 ETF、四图联动、行情、持仓、研究、数据与窄屏布局":"空数仓首屏、全球 ETF、配置、数据与窄屏布局"));
  } finally {
    await context.close();
    await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
