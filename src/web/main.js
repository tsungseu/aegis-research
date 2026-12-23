import {connect,rpc} from './bridge.js';
import {openLogin,closeLogin} from './auth.js';
import {S,$,$$,icon,act,ib,esc,toast,remember,csv,routes,command,purge,displayedQuote,displayCurrency,nPrice,side,pct,shortName} from './kit.js';
import {buildDesk,applyLayout,moveSymbol,renderWatch,markLinked,renderDock,renderRisk,dockData} from './desk.js';
import {filtered} from './quotes.js';
import {teardown,resetTape,renderChart,quoteTitle,rangeTo,layerLabels,clearMeasure,toggleMeasure,indexChanged,saveChart} from './chart.js';

const info={desk:'市场行情与信号',portfolio:'账户与调仓',research:'策略回测与复盘',paper:'虚拟美元账户'};
const nav=[['desk','自选','star'],['portfolio','组合','wallet'],['research','研究','research'],['paper','模拟','order'],['lab','量化','bolt']];
let labApi;
const names={hold:'持仓明细',plan:'调仓计划',analysis:'敞口分析'};
const modals=new Set(['search','parameters','risk-input','premium','assets','detail','factors','help','edit-book','asset-add','confirm-remove','global','configure','groups']);
const api={apply,accept,updatePage,openLayer,closeLayer,startTask,header,hideFly,selectSymbol,renderWatch,renderRisk,renderChart,footer,navigate};
let pollTimer=0,booted=false,modalApi,portfolioApi,researchApi,paperApi,priorFocus,pollErrors=0;
const dates=[
  ['上海','Asia/Shanghai'],['香港','Asia/Hong_Kong'],['纽约','America/New_York']
].map(([label,timeZone])=>({label,format:new Intl.DateTimeFormat('zh-CN',{timeZone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})}));

function frame(){
  document.body.classList.toggle('dense',S.density==='dense');
  $('#rail').innerHTML=nav.map(([id,name,ic],i)=>
    act('page',icon(ic,21)+'<span>'+name+'</span>',routes[id]+' · Alt+'+(i+1),id,S.page===id?'current':'' )+
    (!i?act('global',icon('globe',21)+'<span>市场</span>','全球 ETF 市场'):'')).join('')+
    '<div class="line"></div>'+act('assets',icon('database',20)+'<span>数据</span>','数据中心')+
    '<span class="spacer"></span>'+act('parameters',icon('sliders',20)+'<span>参数</span>','策略参数')+
    act('help',icon('help',19)+'<span>帮助</span>','快捷键与使用说明','','help-trigger');
  $('#rail .current')?.setAttribute('aria-current','page');
  header();footer();
}
function header(){
  const m=S.market,active=S.page;
  const shown=(m.coverage||m).date,partial=Object.keys(m.quotes).length<m.assets.length;
  const warn=!!m.warnings?.length||!shown||partial;
  const note=m.warnings?.[0]||(!shown?'尚未同步':partial?'部分行情尚未同步':'最近行情日期');
  const page=routes[active];
  $('#appbar').innerHTML=`<button class="brand" data-act="page" data-value="desk" title="Aegis Research · 自选行情"><img src="mark.svg" width="30" height="33" alt=""><span>Aegis <span class="wordmark">Research</span></span></button>
    <span class="separator brand-separator"></span>
    <div class="crumb"><b>${page}</b>${icon('next',12)}${active==='lab'?'<span class="lx-beta">0.2.0 β</span>':active==='paper'?act('lab-open','量化工作台','打开量化工作台','board','lx-jump'):`<button data-act="${active==='portfolio'?'edit-book':'parameters'}" class="muted" title="${esc(info[active])}">${active==='portfolio'?names[S.portfolio]:'ETF 轮动'}${active!=='portfolio'?icon('chevron',12):''}</button>`}</div>
    <span class="spacer"></span>
    <div class="quick-add inline">${active==='paper'?act('paper-search',icon('search',16)+'<span>搜索股票或 ETF</span><kbd>Ctrl K</kbd>','搜索模拟证券 · Ctrl K','','find'):act('search',icon('search',16)+'<span>搜索代码、名称或市场</span><kbd>Ctrl K</kbd>','搜索自选与全球 ETF · Ctrl K','','find')}
    ${act('global',icon('plus',16)+'<span>全球 ETF</span>','搜索并添加全球 ETF','','btn primary global-btn')}</div>
    <span class="spacer"></span>
    <button class="asof" data-act="assets" data-value="${warn&&!partial?'log':'pool'}" title="${esc(note)} · 查看数据覆盖"><i class="dot ${warn?'warn':''}"></i><span>${shown?(partial?'部分同步 ':warn?'待核对 ':'日线 ')+shown:'尚未同步'}</span></button>
    <button id="sync" class="btn" data-act="sync" aria-label="更新数据" title="增量同步行情与汇率"></button>
    <div class="header-tools inline">${ib('fly','grid','布局设置','layout','',18)}${ib('fullscreen',document.fullscreenElement?'shrink':'expand','切换全屏','','fullscreen',17)}</div>
    <button class="account-entry ${S.user?.local?'preview-account':''}" data-act="fly" data-value="identity" aria-label="我的账户" title="${S.user?.local?'本地测试账号':'微信账户'} ${esc(S.user?.number)}">${S.user?.local?'测试':icon('person',18)}</button>`;
  syncLabel();
}
function syncLabel(){
  const b=$('#sync'),j=S.feed.jobs.sync;if(!b)return;
  const busy=j?.busy;
  b.disabled=!!busy;
  b.innerHTML=icon('refresh',15)+`<span>${busy?j.done+'/'+j.total:'更新数据'}</span>`+(busy?`<i class="sync-meter" style="width:${100*j.done/j.total}%"></i>`:'');
  if(busy)b.title=j.line||'同步中';
  const line=$('#job-line');if(line)line.textContent=busy?'同步 '+j.done+'/'+j.total+' · '+(j.line||'准备中'):'';
  modalApi?.progress?.();
}
function footer(){
  const m=S.market,sep='<i class="separator"></i>';
  const status=`<button data-act="assets" class="status-group" title="行情覆盖 · 打开数据中心">${icon('database',13)}<span>本地数仓</span><b>${Object.keys(m.quotes).length} / ${m.assets.length}</b></button>`;
  const tape=[...new Set([S.symbol,...S.favorites,'SPY','3033.HK','510300.SH','GLD','TLT',...S.assets.keys()])]
    .filter(s=>S.assets.has(s)&&m.quotes[s]).slice(0,7).map(s=>{
      const a=S.assets.get(s),q=displayedQuote(s);
      return act('select',`<b>${esc(s)}</b><span class="${side(q.delta)}">${nPrice(q.last)}　${pct(q.delta,2,true)}</span>`,shortName(a)+' · '+displayCurrency(s)+' · '+q.date,s,'tape-item');
    }).join('');
  $('#status').innerHTML=status+sep+
    `<div class="ticker-strip">${tape||act('global','添加全球 ETF','搜索并添加')}</div>
    <button class="status-group status-job truncate go" data-act="assets" id="job-line"></button>
    <span class="spacer"></span><button class="status-group mode-info" title="不会向券商发送订单" data-act="help">${icon('shield',14)}${S.page==='paper'?'模拟模式':'研究模式'}</button>${sep}
    ${dates.map(({label},i)=>`<span class="venue">${label}<b data-clock="${i}"></b></span>`).join('')}`;
  clocks();syncLabel();fitTape();
}
function fitTape(){
  const strip=$('.ticker-strip');if(!strip||!strip.clientWidth)return;
  let used=0;
  for(const el of $$('.tape-item',strip)){
    el.hidden=false;
    used+=el.offsetWidth+(used?22:0);
    el.hidden=used>strip.clientWidth;
  }
}
window.addEventListener('resize',fitTape);
function clocks(){
  if(document.hidden)return;
  const now=new Date();
  $$('[data-clock]').forEach(e=>{e.textContent=dates[Number(e.dataset.clock)].format.format(now);});
}
function accept(packet){
  const prevKey=S.market?.signature,prevStrategy=JSON.stringify(S.model?.options.strategy);
  if(packet.market){
    S.market=packet.market;S.log=packet.log;
    S.favorites=new Set(packet.favorites||[]);
    S.assets=new Map(S.market.assets.map(a=>[a.symbol,a]));
    if(!S.assets.has(S.symbol)){S.symbol=S.market.assets[0].symbol;S.tv=S.assets.get(S.symbol).tv_symbol;}
    if(prevKey&&prevKey!==S.market.signature&&S.end===S.lastDate)S.end=S.market.date;
    S.lastDate=S.market.date;
    if(prevKey!==S.market.signature)resetTape();
  }
  if(packet.model){
    S.model=packet.model;S.diag=new Map(S.model.diag.map(d=>[d['代码'],d]));
    S.trial=null;S.plots=null;
  }
  if(packet.feed)S.feed=packet.feed;
  if(prevKey!==S.market.signature||JSON.stringify(S.model.options.strategy)!==prevStrategy){
    S.backtest=null;S.replay=null;S.researchKey='';
  }
  if(packet.notice)toast(packet.notice);
}
function patchModel(rechart=false){
  if(S.page==='desk'){
    renderRisk();renderDock(true);
    if(rechart&&['price','grid'].includes(S.chartKind))renderChart(true);
  }else if(S.page==='portfolio')portfolioApi?.render(api).catch(failed);
  else if(S.page==='research'&&!S.backtest&&!S.working)researchApi?.refresh(api).catch(failed);
  header();footer();
}
async function apply(action,params={},message='',close=true){
  const response=await rpc(action,params);
  const same=S.model.revision===response.model?.revision&&S.market.signature===response.market?.signature;
  accept(response);
  if(close)closeLayer();
  if(response.market){await updatePage();if(!same&&Object.keys(S.model.premium).length)startTask('quotes').catch(failed);}
  else patchModel(action==='restore'||!!params.strategy);
  if(message&&!response.notice)toast(message);
  return response;
}
async function updatePage(){
  if(S.page==='paper'&&$('#paper')){frame();return paperApi?.sync();}
  paperApi?.leave();
  labApi?.leave();
  teardown();purge($('#surface'));hideFly();
  frame();
  if(S.page==='desk'){
    buildDesk();await renderChart();
  }else if(S.page==='portfolio'){
    portfolioApi??=await import('./portfolio.js');
    if(S.page==='portfolio')await portfolioApi.render(api);
  }else if(S.page==='paper'){
    paperApi??=await import('./paper.js');
    if(S.page==='paper')await paperApi.render(api);
  }else if(S.page==='lab'){
    labApi??=await import('./lab.js');
    if(S.page==='lab')await labApi.render(S.labTab||'board',S.labSymbol||'');
    S.labSymbol='';S.labTab='';
  }else{
    researchApi??=await import('./research.js');
    if(S.page==='research')await researchApi.render(api);
  }
}
async function navigate(id){
  if(!Object.hasOwn(routes,id))return;
  if(S.modal)closeLayer();S.mobilePane='';S.zoom='';S.page=id;
  await updatePage();
}
async function selectSymbol(id,fromSearch=false){
  if(!S.assets.has(id))return;
  S.symbol=id;remember('symbol',id);S.mobilePane='';
  if(fromSearch||!filtered().some(a=>a.symbol===id)){S.watch='all';remember('watch',S.watch);}
  if(fromSearch)S.chartKind='price';
  if(S.zoom==='dock')S.zoom='';
  if(S.chartKind==='tv')S.tv=S.assets.get(id).tv_symbol||'NASDAQ:QQQ';
  if(S.modal)closeLayer();
  if(S.page!=='desk'){S.chartKind='price';await navigate('desk');}
  else{
    applyLayout();renderWatch(true);markLinked();renderRisk();footer();
    await renderChart();
  }
}
async function startTask(kind,force=false){
  const response=await rpc(kind,{force});
  await handleJobs(response.feed);
}
async function handleJobs(feed){
  S.feed=feed;syncLabel();
  const next=Object.entries(feed.jobs);
  if(feed.jobs.quotes?.busy){if(S.page==='desk')renderRisk();modalApi?.updatePremium();}
  for(const [key,job] of next){
    if(job.busy||S.jobsDone.get(key)===job.id)continue;
    S.jobsDone.set(key,job.id);
    try{
      if(key==='sync'){
        const packet=await rpc('reload');accept(packet);await updatePage();
        if(S.modal==='assets')modalApi?.refreshData();
        toast(job.error||'行情与汇率已同步',job.error?'info':'good',4800);
        if(Object.keys(S.model.premium).length)startTask('quotes',true).catch(failed);
      }else if(key==='quotes'){
        const trial=S.trial,p=await rpc('model');
        const unchanged=JSON.stringify(S.model.premium)===JSON.stringify(p.model.premium)&&S.model.revision===p.model.revision;
        if(unchanged){S.feed=p.feed;renderRisk();}
        else {
          accept(p);
          if(trial&&S.page==='portfolio'&&S.portfolio==='plan'&&!p.model.account.equity){
            const result=await rpc('preview',{rows:[],cash:trial.cash});
            if(S.page==='portfolio'&&S.portfolio==='plan')S.trial=result.preview;
          }
          patchModel();
        }
        modalApi?.updatePremium();
      }else if(key==='index')indexChanged();
    }catch(error){S.jobsDone.delete(key);throw error;}
  }
  clearTimeout(pollTimer);
  if(Object.values(S.feed.jobs).some(j=>j.busy))pollTimer=setTimeout(poll,1250);
}
async function poll(){
  try{const {feed}=await rpc('status');await handleJobs(feed);pollErrors=0;}
  catch(e){if(++pollErrors>2)failed(e);else pollTimer=setTimeout(poll,2200);}
}
function failed(e){
  console.error(e);toast(e?.message||'操作未完成，请重试。','bad',5500);
}
async function openLayer(name,value=''){
  hideFly();if(!S.modal)priorFocus=document.activeElement;
  modalApi??=await import('./modal.js');
  S.modal=name;$('#desk').inert=true;
  try{await modalApi.open(name,value,api);}catch(error){closeLayer();throw error;}
}
function closeLayer(){
  const layer=$('#layer');purge(layer);layer.innerHTML='';layer.hidden=true;S.modal='';
  $('#desk').inert=false;
  if(priorFocus?.isConnected)priorFocus.focus({preventScroll:true});
}
function hideFly(){
  const fly=$('#flyout');fly.hidden=true;fly.innerHTML='';S.flyout='';
}
function showFly(id,anchor){
  if(S.flyout===id){hideFly();return;}
  const fly=$('#flyout');
  const items=id==='filter'?[['all','全部信号'],['chosen','已入选'],['risk','未入选'],['held','持仓标的']]:
    id==='layers'?layerLabels():[...(S.page==='desk'?[['watch','行情栏'],['risk','策略栏']]:[]),['dense','紧凑行距'],['reset','恢复默认布局']];
  const on=k=>id==='filter'?S.filter===k:id==='layers'?S.layers[k]:k==='dense'?S.density==='dense':k!=='reset'&&!S.collapsed[k];
  S.flyout=id;fly.hidden=false;
  fly.innerHTML=id==='identity'?`<div class="login-identity"><b>${S.user.local?'本地测试账号':'微信账户'} ${esc(S.user.number)}</b>
    <span>本次登录至 ${esc(new Date(S.user.expires*1000).toLocaleString('zh-CN',{hour12:false}))}</span>
    <span>退出后，已开启的自动交易仍会运行。</span></div>
    ${act('logout','退出登录','退出当前网页','current')}${act('logout','退出所有设备','退出网页和小程序','all')}`:
    items.map(([k,v])=>act(id,`<span>${v}</span>${on(k)?icon('check',15):''}`,'',k,on(k)?'checked':'')).join('');
  const b=anchor.getBoundingClientRect(),w=fly.offsetWidth,h=fly.offsetHeight;
  fly.style.left=Math.max(6,Math.min(innerWidth-w-6,b.right-w))+'px';
  fly.style.top=(b.bottom+6+h<innerHeight?b.bottom+5:Math.max(6,b.top-h-6))+'px';
}

async function dispatch(action,v='',target=null){
  if(action!=='fly')hideFly();
  if(modals.has(action))return openLayer(action,v);
  switch(action){
    case 'close':return closeLayer();
    case 'lab-open':{
      const [section,symbol]=v.split('|');S.labTab=section;S.labSymbol=symbol||'';
      return navigate('lab');
    }
    case 'fly':return showFly(v,target);
    case 'logout':
      if(v==='all'&&!window.confirm('退出当前账户在所有设备上的登录？已开启的自动交易会继续运行。'))return;
      return rpc('authLogout',{everywhere:v==='all'});
    case 'page':
      if(v==='portfolio'&&target?.closest('#dock'))S.portfolio=S.dock;
      return navigate(v);
    case 'open-orders':S.portfolio='plan';return navigate('portfolio');
    case 'paper-open':S.paperSymbol=v;return navigate('paper');
    case 'fullscreen':
      if(document.fullscreenElement)return document.exitFullscreen();
      if(document.fullscreenEnabled)return document.documentElement.requestFullscreen();
      toast('浏览器未开放嵌入全屏，请按 F11。','info');break;
    case 'sync':return startTask('sync',true);
    case 'refresh-premium':return startTask('quotes',true);
    case 'ndx-sync':return startTask('index',v==='force');
    case 'pane':S.mobilePane=S.mobilePane===v?'':v;S.zoom='';applyLayout();break;
    case 'close-pane':S.mobilePane='';applyLayout();break;
    case 'layout':
      if(v==='reset'){
        S.collapsed={risk:false,watch:false};S.dockHeight=null;S.density='normal';S.zoom='';S.mobilePane='';
        remember('dockHeight',null);
      }else if(v==='dense')S.density=S.density==='dense'?'normal':'dense';
      else if((v==='risk'&&innerWidth<=1190)||(v==='watch'&&innerWidth<=900)){
        S.mobilePane=S.mobilePane===v?'':v;S.zoom='';
      }else{S.collapsed[v]=!S.collapsed[v];S.zoom='';}
      remember('collapsed',S.collapsed);remember('density',S.density);
      document.body.classList.toggle('dense',S.density==='dense');applyLayout();break;
    case 'zoom':S.zoom=S.zoom===v?'':v;S.mobilePane='';applyLayout();quoteTitle();renderDock(true);break;
    case 'select':return selectSymbol(v,['search','global','assets'].includes(S.modal)||!!target?.closest('.ticker-strip'));
    case 'star':
      S.favorites=new Set((await rpc('favorite',{symbol:v,selected:!S.favorites.has(v)})).favorites);
      renderWatch();quoteTitle();renderRisk();footer();
      if(S.chartKind==='grid'&&S.watch==='stars')return renderChart();
      break;
    case 'watch':{
      S.watch=v;remember('watch',v);renderWatch();
      const first=$('.watch-item')?.dataset.id;
      if(first&&!$('.watch-item.selected')){
        const pane=S.mobilePane;
        await selectSymbol(first);S.mobilePane=pane;applyLayout();
      }else if(S.chartKind==='grid')return renderChart();
      break;
    }
    case 'inspector':S.inspector=v;renderRisk();break;
    case 'watch-sort':S.watchSort={config:'desc',desc:'asc',asc:'config'}[S.watchSort];renderWatch();if(S.chartKind==='grid')return renderChart();break;
    case 'dock':S.dock=v;renderDock();break;
    case 'dock-download':return csv(dockData(),S.dock);
    case 'tab-sort':S.sortDir=S.sort===v?-S.sortDir:(['rank','id','text'].includes(v)?1:-1);S.sort=v;renderDock();break;
    case 'filter':S.filter=v;renderDock();break;
    case 'chart-kind':
      if(S.mobilePane){S.mobilePane='';applyLayout();}
      if(v==='tv'&&S.chartKind!==v)S.tv=S.assets.get(S.symbol).tv_symbol||'NASDAQ:QQQ';
      S.chartKind=v;return renderChart();
    case 'grid-open':S.chartKind='price';return selectSymbol(v);
    case 'grid-style':S.gridLine=v==='line';return renderChart();
    case 'grid-range':S.gridRange=+v;return renderChart();
    case 'tv':{
      if(!/^[a-z0-9_!/^.+-]{1,25}(:[a-z0-9_!/^.+-]{1,40})?$/i.test(v))throw Error('请填写完整代码，例如 NASDAQ:QQQ。');
      S.tv=v.toUpperCase();
      const linked=S.market.assets.find(a=>a.tv_symbol===S.tv);
      if(linked)return selectSymbol(linked.symbol);
      return renderChart();
    }
    case 'period':S.interval=v;return renderChart();
    case 'range':return rangeTo(v);
    case 'reset-chart':return rangeTo(S.range);
    case 'retry-chart':return renderChart();
    case 'measure':return toggleMeasure();
    case 'candle':S.candle=S.candle==='line'?'candle':'line';return renderChart(true);
    case 'layers':S.layers[v]=!S.layers[v];remember('layers',S.layers);return renderChart(true);
    case 'toggle-unit':S.unit=S.unit==='native'?'CNY':'native';remember('unit',S.unit);renderWatch();renderRisk();footer();return renderChart(true);
    case 'horizon':S.horizon=+v;return renderChart();
    case 'camera':return saveChart();
    default:
      if(S.modal&&modalApi)return modalApi.handle(action,v,target,api);
      if(S.page==='paper')return paperApi?.handle(action,v,target);
      if(S.page==='portfolio')return portfolioApi.handle(action,v,target,api);
      if(S.page==='research')return researchApi.handle(action,v,target,api);
  }
}
function execute(a,v,target){dispatch(a,v,target).catch(e=>{if(S.modal&&modalApi?.showError(e.message))return;failed(e);});}
document.addEventListener('click',e=>{
  if(!booted)return;
  const target=e.target.closest('[data-act]');
  if(S.mobilePane&&!e.target.closest('#watch,#risk,[data-act=pane],#layer,#flyout,#appbar,#rail')){
    S.mobilePane='';applyLayout();return;
  }
  if(e.target===$('#layer')){if(S.modal!=='edit-book')closeLayer();return;}
  if(!target){hideFly();return;}
  if(target.disabled||e.target.closest('a'))return;
  execute(target.dataset.act,target.dataset.value||'',target);
});
document.addEventListener('aegis-act',e=>execute(e.detail.action,e.detail.value));
document.addEventListener('submit',async e=>{
  e.preventDefault();const form=e.target;
  try{
    if(form.dataset.form==='tv')return await dispatch('tv',form.elements.ticker.value.trim());
    if(S.modal)return await modalApi.submit(form,api);
    if(S.page==='research')await researchApi.submit(form,api);
  }catch(e){if(!modalApi?.showError(e.message))toast(e.message,'bad',5400);}
});
document.addEventListener('change',e=>{
  if(e.target.id==='tv-select')execute('tv',e.target.value);
  if(e.target.id==='watch-select')execute('watch',e.target.value);
});
function shortcuts(e){
  if(!booted)return;
  if(S.page==='lab'&&!S.modal&&labApi?.shortcut(e))return;
  if(e.key==='Escape'){
    if(S.flyout)hideFly();
    else if(S.modal)closeLayer();
    else if(S.page==='paper'&&paperApi?.escape())return;
    else if(S.mobilePane)execute('close-pane');
    else if(clearMeasure())return;
    else if(S.zoom)execute('zoom',S.zoom);
    else if(S.page==='research'&&S.btZoom)execute('bt-zoom',S.btZoom,$('#bt-results [data-act=bt-zoom][data-value="'+S.btZoom+'"]'));
    return;
  }
  if(S.modal){modalApi?.key(e);return;}
  if(S.page==='paper'&&!$('#pp-review')?.hidden)return;
  if(e.target.matches('input,select,textarea,[contenteditable=true]'))return;
  if(e.key==='/'||(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();execute(S.page==='paper'?'paper-search':'search');return;}
  if(e.altKey&&['1','2','3','4','5'].includes(e.key)){e.preventDefault();execute('page',nav[+e.key-1][0]);return;}
  if(e.key==='?'&&!e.ctrlKey){execute('help');return;}
  if(e.target.matches('tr[data-act]')&&['Enter',' '].includes(e.key)){e.preventDefault();execute(e.target.dataset.act,e.target.dataset.value);return;}
  if(S.page==='desk'&&['ArrowUp','ArrowDown'].includes(e.key)&&e.target.id!=='grip'&&!e.defaultPrevented){
    e.preventDefault();const id=moveSymbol(e.key==='ArrowUp'?-1:1);if(id)execute('select',id);
  }
}
document.addEventListener('keydown',shortcuts);
document.addEventListener('fullscreenchange',()=>{if(booted)header();});
window.addEventListener('resize',()=>{if(booted){hideFly();applyLayout();}});
document.addEventListener('visibilitychange',clocks);
let checking=false;
async function syncAccount(){
  if(!booted||document.hidden||checking)return;
  checking=true;
  try{
    const snapshot=await rpc('workspaceVersion');
    if(!booted||snapshot.guest||S.modal||S.working)return;
    if(snapshot.revision!==S.market.configRevision||snapshot.ledgerRevision!==S.model.revision){
      const packet=await rpc('reload');
      if(!booted||S.modal||packet.guest)return;
      accept(packet);await updatePage();
    }else if(JSON.stringify([...S.favorites])!==JSON.stringify(snapshot.favorites)){
      S.favorites=new Set(snapshot.favorites);
      if(S.page==='desk'){renderWatch();quoteTitle();renderRisk();if(S.chartKind==='grid'&&S.watch==='stars')await renderChart();}
      footer();
    }
  }catch(e){if(booted)toast(e.message,'info');}
  finally{checking=false;}
}
function lockScreen(){
  // Hide synchronously, then destroy the whole frame on reload. A background
  // render already in progress must never find a half-removed DOM.
  booted=false;clearTimeout(pollTimer);
  document.body.hidden=true;
  paperApi?.leave();
  labApi?.leave();
  location.reload();
}
document.addEventListener('visibilitychange',syncAccount);
async function bootstrap(packet){
  if(packet.guest){
    if(booted)return lockScreen();
    return openLogin(packet,bootstrap);
  }
  if(packet.error)throw Error(packet.error);
  if(!packet.user||!packet.binding)throw Error('请重新登录');
  if(booted&&S.user?.number!==packet.user.number)return lockScreen();
  closeLogin();S.user=packet.user;
  if(!booted&&(packet.startPage==='paper'||S.user.local))S.page='paper';
  accept(packet);
  for(const [key,j] of Object.entries(S.feed.jobs))if(!j.busy)S.jobsDone.set(key,j.id);
  $('#loading').hidden=true;$('#desk').hidden=false;
  if(!booted){
    setInterval(clocks,1000);setInterval(syncAccount,5000);
    setTimeout(lockScreen,Math.max(1000,S.user.expires*1000-Date.now()+500));
    booted=true;
  }
  await updatePage();await handleJobs(S.feed);
  if(S.model.ledgerError)toast(S.model.ledgerError,'bad',12000);
  if(S.market.date&&Object.keys(S.model.premium).length)await startTask('quotes');
}
connect(p=>bootstrap(p).catch(e=>{
  if(booted){failed(e);return;}
  $('#loading').innerHTML=`<img width="42" alt="" src="mark.svg"><strong>Aegis Research</strong><span>${esc(e.message)}</span><button class="btn" id="retry-boot">重新加载</button>`;
  $('#retry-boot').onclick=()=>location.reload();
}));
