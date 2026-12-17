import {S,$,$$,icon,ib,act,esc,fmt,nPrice,signed,money,pct,side,shortName,marketName,finite,segments,tabbar,shieldTag,empty,toast,parameterInputs,parsedParameters,getInputs,csv,command,spark,tickerAlias,fxPct,displayedQuote,displayCurrency} from './kit.js';
import {rpc} from './bridge.js';
import {openMarketTool,marketAction,marketSubmit,marketKey} from './marketTools.js';

let dataTab='pool',searchIndex=0,bookRevision,submitting=false;
const submitBtn=(label,cls='primary')=>`<button type="submit" class="btn ${cls}">${label}</button>`;
const cancel=()=>act('close','取消','','','btn');
const applyFooter=(first,label)=>`${first||''}<span class="spacer"></span>${cancel()+submitBtn(label)}`;
const pane=(name,content)=>`<section class="form-block"><h4>${name}</h4>${content}</section>`;
const warning=t=>`<div class="dialog-note">${icon('info',15)}<span>${esc(t)}</span></div>`;
const field=(label,control)=>`<label class="field"><span>${label}</span>${control}</label>`;
const input=(key,value='',attrs='')=>`<input name="${esc(key)}" value="${esc(value)}" ${attrs}>`;
const unit=(key,value,tag,attrs)=>`<div class="with-unit">${input(key,value,'type="number" '+attrs)}<em>${tag}</em></div>`;
function shell(title,ic,body,footer='',type='',form=''){
  const layer=$('#layer');
  layer.hidden=false;layer.className=type.includes('drawer')?'drawer-bg':type.includes('command')?'command-bg':'';
  const root=form?'form':'div';
  layer.innerHTML=`<section role="dialog" aria-modal="true" aria-labelledby="dialog-title" class="dialog stack ${type}">
    <div class="dialog-title"><h2 id="dialog-title">${icon(ic,18)}${esc(title)}</h2><span class="spacer"></span>${ib('close','x','关闭')}</div>
    <${root} class="dialog-inner stack" ${form?'data-form="'+form+'"':''}>
      <div class="dialog-body scroll">${body}</div>
      <div class="dialog-error" role="alert" hidden></div>
      ${footer?`<div class="dialog-footer">${footer}</div>`:''}
    </${root}></section>`;
  $('.dialog-title button')?.focus({preventScroll:true});
}
export function showError(text){
  const el=$('.dialog-error');
  if(!el)return false;
  el.textContent=text;el.hidden=false;return true;
}
function search(){
  shell('搜索标的','search',`<div class="command-input inline">${icon('search',18)}
    <input id="query" autocomplete="off" maxlength="80" aria-label="搜索代码、名称或市场" placeholder="输入自选代码或名称，未找到时回车搜全球">
    <kbd>Esc</kbd></div><div id="hits" class="scroll"></div>`,
    `<span class="inline"><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span class="inline"><kbd>Enter</kbd> 确认</span><span class="spacer"></span>${act('global',icon('globe',14)+'搜索全球 ETF','','','btn link tight')}`,'command');
  const query=$('#query');
  const run=()=>{
    const text=query.value.trim().split(/\s+/).map(tickerAlias);
    const list=S.market.assets.filter(a=>text.every(t=>[a.symbol,a.name,a.market,marketName(a),a.exposure_group,a.currency,a.tv_symbol].join(' ').toUpperCase().includes(t)));
    searchIndex=0;
    $('#hits').innerHTML=list.map((a,i)=>{
      const q=displayedQuote(a.symbol);
      return act('select',`<span class="market-tag ${a.market}">${a.market}</span><b class="truncate">${esc(a.symbol)}</b><span class="truncate">${esc(a.name)}</span><small class="truncate">${esc(a.exposure_group||'防御')}</small><span class="hit-value ${side(q?.delta)}">${nPrice(q?.last)}<em>${q?esc(displayCurrency(a.symbol)):'待同步'}</em></span>`,
        a.symbol+' · '+a.name,a.symbol,'hit '+(i?'':'highlighted'));
    }).join('')+act('global',icon('globe',16)+'<span class="truncate">搜索全球 ETF　'+esc(query.value.trim())+'</span>'+icon('arrow',15),'',query.value.trim(),'hit global-hit '+(list.length?'':'highlighted'));
    $('.dialog-footer [data-act=global]').dataset.value=query.value.trim();
    $('#hits').scrollTop=0;
  };
  query.oninput=run;run();query.focus();
}
export function key(e){
  if(e.isComposing)return;
  if(S.modal==='global'&&marketKey(e))return;
  if(e.key==='Tab'){
    const list=$$('#layer :is(button,a,input,select,textarea,[tabindex])').filter(el=>!el.disabled&&el.offsetWidth>0&&el.tabIndex>=0);
    if(!list.length)return;
    if(document.activeElement===list.at(-1)&&!e.shiftKey){e.preventDefault();list[0].focus();}
    else if(document.activeElement===list[0]&&e.shiftKey){e.preventDefault();list.at(-1).focus();}
  }
  if(S.modal!=='search'||e.target.id!=='query')return;
  const hits=$$('#hits .hit');if(!hits.length)return;
  if(e.key==='Enter'){e.preventDefault();hits[searchIndex]?.click();return;}
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();searchIndex=(searchIndex+(e.key==='ArrowUp'?-1:1)+hits.length)%hits.length;
  hits.forEach((el,i)=>el.classList.toggle('highlighted',i===searchIndex));
  hits[searchIndex].scrollIntoView({block:'nearest'});
}
export function parameterGroups(strategy,keys=Object.keys(S.market.schema)){
  const sections=[['轮动选基',['momentum_window','ma_window','top_n','vol_window']],
    ['仓位与止损',['max_single_weight','swap_buffer_ratio','atr_window','chandelier_k']],
    ['QDII 溢价',['qdii_max_buy_premium','qdii_force_sell_premium']],
    ['组合风控与费用',['dd_reduce_threshold','dd_clear_threshold','dd_cooldown_days','fee_rate']]];
  return sections.map(([t,all])=>{
    const params=all.filter(k=>keys.includes(k));
    return params.length?pane(t,`<div class="field-grid">${parameterInputs(params,strategy)}</div>`):'';
  }).join('');
}
function parameters(values=S.model.options.strategy){
  shell('策略参数','sliders',parameterGroups(values)+warning('应用后，信号、组合与回测使用同一组参数。改动仅在本次会话生效。'),
    applyFooter(act('reset-params',icon('reset',14)+'恢复默认','','','btn link'),'应用参数'),'drawer settings','parameters');
}
function riskInput(){
  const {options,book}=S.model;
  const symbols=options.held??book.map(r=>r.symbol);
  const all=S.market.assets.filter(a=>a.symbol!==S.market.defense&&!a.watch_only);
  const picks=all.map(a=>`<label class="pick"><input type="checkbox" value="${esc(a.symbol)}" ${symbols.includes(a.symbol)?'checked':''}><span>${esc(a.symbol)}</span><small class="truncate">${esc(shortName(a))}</small></label>`).join('');
  shell('资金与持仓状态','shield',
    pane('信号测算',`<div class="field-grid">
      ${field('参考资金',unit('capital',options.capital,'CNY','required min="1" max="1000000000000000" step="0.01"'))}
      ${field('当前组合回撤',unit('drawdown',+(options.drawdown*100).toFixed(6),'%','required min="0" max="100" step="0.01"'))}
      </div><p class="hint">回撤按正数输入，资金只用于目标配置与空仓试算。</p>`)+
    pane('持仓来源',`<label class="check-line"><input id="manual-held" type="checkbox" name="override" ${options.held!==null?'checked':''}> 临时指定已持仓标的</label>
      <p class="hint">默认读取本地台账。临时持仓用于换仓缓冲与溢价判定，组合管理仍按真实台账计算。</p>
      <div id="held-list" class="pick-list" ${options.held!==null?'':'hidden'}>${picks}</div>`),
    applyFooter(act('edit-book','编辑台账','','','btn link'),'重新计算'),'medium','risk-input');
  $('#manual-held').onchange=e=>{$('#held-list').hidden=!e.target.checked;};
}
function premium(focus){
  const manual=S.model.options.manual,p=S.model.options.strategy,list=Object.keys(S.model.premium);
  const rows=list.map(s=>`<div class="premium-input"><div class="stack"><b>${esc(s)}</b><small>${esc(S.assets.get(s).name)}</small></div>
    <span class="feed-value" data-quote="${esc(s)}"></span>
    ${unit(s,finite(manual[s])?+(manual[s]*100).toFixed(6):'','%',`step="any" min="-100" max="1000" aria-label="${esc(s)} 手动溢价" placeholder="自动"`)}
    ${ib('clear-premium','reset','恢复自动',s,'mini',14)}</div>`).join('');
  shell('QDII 溢价复核','shield',list.length?
    `<div class="feed-top spread"><span class="caption" id="premium-time"></span>${act('refresh-premium',icon('refresh',14)+'刷新 IOPV','','','btn tight')}</div>
     <div class="premium-input prem-label"><span>标的</span><span>行情源</span><span>手动覆盖</span><span></span></div>${rows}
     <p class="hint feed-msg"></p>${warning('超过 '+pct(p.qdii_max_buy_premium,1)+' 暂停买入，超过 '+pct(p.qdii_force_sell_premium,1)+' 强制退出。手动值仅本次会话有效，留空恢复行情源。')}`:
    empty('暂未配置需要监控的场内基金。',act('asset-add','添加标的','','','btn tight')),
    list.length?applyFooter(act('clear-premium','全部恢复自动','','','btn link'),'应用并重算'):'','medium','premium');
  updatePremium();
  if(focus)$$('.premium-input input').find(e=>e.name===focus)?.focus();
}
export function updatePremium(){
  if(S.modal!=='premium'||!$('#premium-time'))return;
  const j=S.feed.jobs.quotes;
  $('#premium-time').textContent=j?.busy?'正在获取最新 IOPV…':j?.time?'上次请求 '+j.time.slice(0,19).replace('T',' '):'尚未更新';
  $('.feed-msg').textContent=j?.error||'行情源缺失时，不允许增加该标的仓位。';
  $$('.feed-value').forEach(e=>{
    const val=S.feed.quotes[e.dataset.quote];e.textContent=finite(val)?pct(val,3,true):'待核验';
    e.className='feed-value '+(finite(val)?'bright':'warn');
  });
}
function detail(symbol){
  const d=S.diag.get(symbol||S.symbol);if(!d)return;
  const p=S.model.options.strategy,a=S.assets.get(d['代码']),q=S.market.quotes[a.symbol];
  const entries=[
    ['分组',a.exposure_group],['最新日线',q?.date||'—'],['现价 / CNY',nPrice(q?.last)],['目标权重',pct(d['目标权重'],2)],
    ['动量得分',signed(d['动量得分'],4)],['含缓冲得分',signed(d['含缓冲得分'],4)],['MA'+p.ma_window+' 偏离',d['MA'+p.ma_window+'偏离']],
    ['吊灯止损线',nPrice(d['吊灯止损线'])],['年化波动',pct(d['年化波动率'])],['QDII 溢价',d['QDII溢价']],
    ['近 252 日高点',nPrice(q?.high52)],['近 252 日低点',nPrice(q?.low52)]];
  shell('信号诊断','signal',`<div class="spread detail-heading"><h2>${esc(a.symbol)} <small>${esc(a.name)}</small></h2>${shieldTag(d['风控状态'])}</div>
    <p class="reason">${esc(d['诊断明细'])}</p><div class="detail-grid">${entries.map(([k,v])=>`<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('')}</div>`,
    act('factors','完整因子表','','','btn link')+'<span class="spacer"></span>'+(a.check_premium?act('premium','核对溢价','',a.symbol,'btn'):'')+act('select','查看图表','',''+a.symbol,'btn primary'),'medium');
}
function factors(){
  shell('完整因子表','table',`<div class="pandas all-factors">${S.model.factorTable||empty('没有可显示的候选标的')}</div>`,
    `<span class="caption">${esc(S.market.date||'待更新')} · CNY</span><span class="spacer"></span>${act('export-factors',icon('download',14)+'导出 CSV','','','btn')}${act('close','完成','','','btn primary')}`,'wide borderless');
}

function editRow(r={}){
  const options=S.market.assets.filter(a=>!a.watch_only).map(a=>`<option value="${esc(a.symbol)}" ${a.symbol===r.symbol?'selected':''}>${esc(a.symbol)} · ${esc(shortName(a))}</option>`).join('');
  return `<div class="edit-row">
    <select aria-label="证券代码" name="sym"><option value="">选择标的</option>${options}</select>
    <label class="edit-number"><span>持有份额</span>${input('shares',r.shares??'','aria-label="持有份额" type="number" step="any" min="0" max="1000000000000" placeholder="0"')}</label>
    <label class="edit-number"><span>成本价 / CNY</span>${input('cost',r.avg_cost_cny==null?'':+r.avg_cost_cny.toFixed(8),'aria-label="人民币成本" type="number" step="any" min="0" max="1000000000000" placeholder="0.000"')}</label>
    <span class="edit-mv">—</span>${ib('drop-row','trash','删除本行','','mini',15)}</div>`;
}
function editBook(){
  const {book,options,ledgerError}=S.model;
  bookRevision=S.model.revision;
  if(ledgerError){shell('台账保护','alert',warning(ledgerError),act('close','关闭','','','btn'));return;}
  shell('编辑持仓台账','wallet',
    `<div class="edit-scroll scroll"><div class="edit-row edit-label"><span>证券代码</span><span>持有份额</span><span>成本价 / CNY</span><span>当前市值</span><span></span></div>
    <div id="edit-rows">${(book.length?book:[{}]).map(editRow).join('')}</div></div>
    <div class="spread edit-controls">${act('add-row',icon('plus',14)+'新增持仓','','','btn link')}
      <label class="inline"><span>可用现金</span>${unit('cash',options.cash,'CNY','required step="0.01" min="0" max="1000000000000000"')}</label></div>
    <div id="draft-summary" class="spread"></div><div id="preview-orders" hidden></div>
    ${warning('持仓份额和成本保存到本机，可用现金仅本次会话有效。重复代码按加权均价合并，零份额行不保存。')}
    <label class="check-line clear-confirm" hidden><input type="checkbox" id="confirm-empty">确认清空当前持仓记录</label>`,
    applyFooter(act('preview-book',icon('eye',15)+'预览调仓','','','btn'),'保存台账'),'book-dialog','edit-book');
  const form=$('[data-form=edit-book]');
  form.oninput=updateDraft;form.onchange=updateDraft;updateDraft();
}
function draftValues(){
  const rows=$$('#edit-rows .edit-row').map(el=>({
    symbol:$('select',el).value,shares:$('input[name=shares]',el).valueAsNumber||0,avg_cost_cny:$('input[name=cost]',el).valueAsNumber||0
  }));
  return {rows,cash:$('[name=cash]').valueAsNumber||0,revision:bookRevision};
}
function updateDraft(){
  const {rows,cash}=draftValues();let value=0,count=0,missing=0;
  rows.forEach((r,i)=>{
    const q=S.market.quotes[r.symbol],row=$$('#edit-rows .edit-row')[i];
    const mv=r.shares>0&&q?q.last*r.shares:0;
    if(r.symbol&&r.shares>0){count++;value+=mv;if(!q)missing++;}
    $('.edit-mv',row).textContent=mv?fmt(mv):'—';
    $('select',row).required=!!r.shares;
  });
  $('#draft-summary').innerHTML=`<span>${count} 行持仓 ${missing?'· '+missing+' 行缺行情':''}</span><span>预计总资产 <b>${money(value+cash)}</b></span>`;
  $('#preview-orders').hidden=true;$('.dialog-error').hidden=true;
  const clear=!!S.model.book.length&&!count;
  $('.clear-confirm').hidden=!clear;$('#confirm-empty').required=clear;if(!clear)$('#confirm-empty').checked=false;
}
async function previewBook(btn){
  const form=$('[data-form=edit-book]');
  if(!form.reportValidity())return;
  const args=draftValues(),snapshot=JSON.stringify(args);btn.disabled=true;
  try{
    const {preview}=await rpc('preview',args);
    if(!form.isConnected||snapshot!==JSON.stringify(draftValues()))return;
    const box=$('#preview-orders');box.hidden=false;
    box.innerHTML=`<div class="spread"><h4>调仓预览</h4><small>未写入台账</small></div>
      <p class="hint">卖出回款 ${money(preview.sells)} · 买入支出 ${money(preview.buys)} · 剩余现金 ${money(preview.available)}</p>
      <div class="scroll pandas order-styled">${preview.table||warning(preview.missing.length?'以下标的暂无行情 · '+preview.missing.join('、'):'当前测算未生成调仓单。')}</div>`;
    box.scrollIntoView({block:'nearest'});
  }finally{btn.disabled=false;}
}
function dataContent(){
  const m=S.market,j=S.feed.jobs.sync;
  if(dataTab==='pool'){
    return `<div class="only-scroll scroll"><table class="grid pool"><thead><tr><th class="left">标的</th><th class="left">名称</th><th>市场</th><th>币种</th><th>同源分组</th><th>溢价监控</th><th>日线数</th><th>最新交易日</th><th>操作</th></tr></thead>
      <tbody>${m.assets.map(a=>{
        const s=a.symbol,q=m.quotes[s],def=s===m.defense;
        return `<tr><td class="left">${act('select',esc(s),'查看图表',s,'highlight')}</td><td class="left">${esc(a.name)}</td>
          <td><span class="market-tag ${a.market}">${a.market}</span></td><td>${a.currency}</td>
          <td>${a.watch_only?'<span class="muted">仅观察</span>':esc(a.exposure_group||'防御')}</td><td>${a.check_premium&&!a.watch_only?'<span class="warn">QDII</span>':'—'}</td>
          <td>${fmt(q?.days,0)}</td><td>${esc(q?.date||'等待同步')}</td>
          <td>${def?'<span class="muted">保留</span>':ib('configure','edit','编辑 '+s,s,'mini',15)+ib('confirm-remove','trash','移除 '+s,s,'mini',15)}</td></tr>`;
      }).join('')}</tbody></table></div>`;
  }
  if(dataTab==='fx'){
    return `<div class="only-scroll scroll"><table class="grid fx-details"><thead><tr><th class="left">汇率</th><th>最近 36 日</th><th>折合人民币</th><th>日涨跌幅</th><th>起始日期</th><th>更新日期</th><th>日线数</th><th class="left">关联 ETF</th></tr></thead>
      <tbody>${Object.entries(m.fx).map(([ccy,r],i)=>{
        const symbols=m.assets.filter(a=>a.currency===ccy).map(a=>a.symbol);
        return `<tr><td class="left"><b>${esc(ccy)} / CNY</b></td>
          <td><div class="fx-spark">${spark(r.spark,r.delta>=0?'#0DB494':'#FB5863','fx'+i)}</div></td>
        <td>${finite(r.last)?fmt(r.last,r.last<.01?8:6):'待同步'}</td><td class="${side(r.delta)}">${esc(fxPct(r.delta))}</td>
          <td>${esc(r.first||'—')}</td><td>${esc(r.date||'—')}</td><td>${fmt(r.days,0)}</td>
          <td class="left"><div class="fx-related">${symbols.map(s=>act('select',esc(s),'查看 '+s,s,'highlight')).join('')||'—'}</div></td></tr>`;
      }).join('')}</tbody></table></div><p class="hint data-hint">每 1 单位原币折合人民币。按历史可得汇率逐日估值，报价日期以各行记录为准。</p>`;
  }
  if(dataTab==='preview'){
    const rows=m.preview,cols=rows.length?Object.keys(rows[0]):[];
    return rows.length?`<div class="only-scroll scroll"><table class="grid preview"><thead><tr>${cols.map(c=>`<th>${c==='date'?'交易日':esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c==='date'?esc(r[c]):fmt(r[c],4)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="hint data-hint">最近 10 个跨市场交易日，按历史汇率折算人民币。休市标的沿用上个有效收盘价。</p>`:
      empty('数仓暂无可预览的收盘价。',act('sync','更新数据','','','btn tight'));
  }
  const lines=[...m.warnings,...(S.log?.logs||[])];
  return `<div class="data-log scroll"><div class="spread"><h4>增量同步记录</h4><small>${esc(S.log?.updated||'尚无记录')}</small></div>
    ${lines.map(line=>`<p><span class="${line.startsWith('✓')?'up':'warn'}">${icon(line.startsWith('✓')?'check':'alert',14)}</span>${esc(line.replace(/^✓\s*/,''))}</p>`).join('')||empty('同步后显示数据源与更新结果。')}
    ${j?.error?warning(j.error):''}</div>`;
}
export function progress(){
  const j=S.feed.jobs.sync,el=$('#data-progress');if(!el)return;
  const button=$('#layer [data-act=sync]');
  if(button)button.disabled=!!j?.busy;
  el.innerHTML=j?.busy?`<div class="spread"><span class="truncate">${esc(j.line||'准备同步…')}</span><b>${j.done} / ${j.total}</b></div>
    <progress value="${j.done}" max="${j.total}"></progress>`:'';
}
export function refreshData(){
  const m=S.market,history=m.coverage||m;
  const focus=S.assets.get(S.symbol)?.currency;
  const fx=Object.entries(m.fx).sort(([a],[b])=>Number(b===focus)-Number(a===focus)).slice(0,2).map(([k,v])=>`<div><span>${k} / CNY <small>${esc(v.date||'')}</small></span><strong>${fmt(v.last,v.last<.1?6:4)}</strong> <span class="${side(v.delta)}">${esc(fxPct(v.delta))}</span></div>`).join('');
  const body=`<div class="warehouse-stats">
    <div><span>行情覆盖</span><strong>${Object.keys(m.quotes).length} / ${m.assets.length}</strong></div>
    <div><span>交易日并集</span><strong>${fmt(history.days,0)}</strong></div><div><span>最新日线</span><strong>${esc(history.date||'待同步')}</strong></div>
    ${fx}</div><div id="data-progress"></div>
    <div class="toolbar data-tabs">${tabbar('data-tab',[['pool','标的池',m.assets.length],['fx','汇率',Object.keys(m.fx).length],['preview','收盘价预览'],['log','同步日志']],dataTab)}
      <span class="spacer"></span>${dataTab==='pool'?act('asset-add','手动录入','离线录入美股、港股、沪深','','btn tight')+act('global',icon('globe',14)+'全球 ETF','','','btn tight primary'):dataTab==='preview'?ib('export-preview','download','导出行情预览'):''}
    </div><div class="data-content">${dataContent()}</div>`;
  shell('数据中心','database',body,
    `<span class="caption">${esc(history.first||'—')} 至 ${esc(history.date||'—')}　·　轮动截至 ${esc(m.date||'待同步')}　·　DuckDB / Parquet</span><span class="spacer"></span>
    ${ib('read-data','reset','重新读取本地文件')+act('sync',icon('refresh',14)+'增量同步','','','btn primary')}`,'data-dialog borderless');
  progress();
}
function addAsset(){
  const groups=[...new Set(S.market.assets.map(a=>a.exposure_group).filter(Boolean))];
  const body=`<div class="field-grid">
    ${field('市场','<select name="market"><option value="US">美股 · USD</option><option value="HK">港股 · HKD</option><option value="CN">A 股 · CNY</option></select>')}
    ${field('证券代码',input('symbol','','required maxlength="28" placeholder="QQQ"'))}
    ${field('名称',input('name','','required maxlength="50" placeholder="基金简称"'))}
    ${field('同源分组',input('exposure_group','','list="groups" required maxlength="32" placeholder="如 US_TECH"')+`<datalist id="groups">${groups.map(g=>`<option value="${esc(g)}"></option>`).join('')}</datalist>`)}
    </div>${field('TradingView 代码（可选）',input('tv_symbol','','maxlength="66" placeholder="NASDAQ:QQQ"'))}
    <label class="check-line" id="check-premium-row" hidden><input type="checkbox" name="check_premium"> 启用场内 QDII 溢价监控</label>
    ${warning('跟踪同一指数的基金应使用相同分组。保存后需同步行情，才能进入策略排名。')}`;
  shell('添加标的','plus',body,act('assets','返回标的池','','','btn link')+'<span class="spacer"></span>'+submitBtn('保存标的'),'medium asset-form','add-asset');
  $('[name=market]').onchange=e=>{
    const k=e.target.value;
    $('#check-premium-row').hidden=k!=='CN';$('[name=check_premium]').checked=false;
    $('[name=symbol]').placeholder={US:'QQQ',HK:'3033.HK',CN:'513100.SH'}[k];
    $('[name=tv_symbol]').placeholder={US:'NASDAQ:QQQ',HK:'HKEX:3033',CN:'SSE:513100'}[k];
  };
}
function removeAsset(s){
  const a=S.assets.get(s);
  shell('移出标的池','trash',`<p class="confirm-text">从策略配置中移除 <b>${esc(a.symbol)} · ${esc(a.name)}</b>？</p>
    <p class="hint">本地历史行情将保留。台账中仍持有的标的无法移除。</p>`,
    `<span class="spacer"></span>${act('assets','取消','','','btn')+act('remove-asset','确认移除','',s,'btn danger')}`,'small-dialog');
}

function help(){
  const shortcuts=[['搜索标的','Ctrl K','/'],['切换标的','↑','↓'],['工作区切换','Alt 1','Alt 2','Alt 3','Alt 4'],['结束测量、退出放大或关闭窗口','Esc'],['使用说明','?']];
  shell('Aegis Research','help',
    pane('工作区',`<div class="help-copy">
      <p><b>自选</b>　选择行情或信号行，联动本地价格、动量与风险诊断。点击文件夹管理分组，同一标的可加入多组。拖动图表下沿调整信号区高度，双击复位。</p>
      <p><b>多股同列</b>　每页最多四只，按当前自选分组及排序显示。悬停查看同一天的报价，点右上角展开单只 K 线。缺失日期不补价。</p>
      <p><b>市场</b>　用全球 ETF 查代码、英文名或常用中文简称。核验挂牌和历史行情后加入自选，勾选纳入轮动方可参与排名。查找时只提交检索词与行情代码。</p>
      <p><b>组合</b>　录入真实份额和人民币成本。调仓计划按先卖后买计算，现金仅在当前会话有效。台账保存在本机 data/portfolio_holdings.json。</p>
      <p><b>模拟</b>　Web 与微信共用同一工作区的 1,000 美元模拟账户。点击证券手动买卖，或选择量化策略预览调仓。策略选择和资金范围双端同步，研究页试算参数仅用于研究。</p>
      <p><b>研究</b>　选择区间和调仓周期，检查净值、回撤与每个交易日的仓位变化。历史回测没有使用今日 IOPV。</p>
      <p><b>数据</b>　维护标的、更新日线与汇率，检查行情覆盖和同步日志。日线和列表为本地快照，TradingView 行情由外部服务提供。</p>
    </div>`)+pane('快捷键',shortcuts.map(([label,...keys])=>`<div class="key-row spread"><span>${label}</span><div class="inline">${keys.map(k=>`<kbd>${k}</kbd>`).join('')}</div></div>`).join(''))+
    pane('计价与指标',`<div class="help-copy"><p>策略信号、持仓、回测、历年与概率锥按人民币计算。切换原币会同步自选、报价条、详情和本地 K 线，图中指标使用原币重算。周线和月线保留期末日频均线和止损值。区间涨跌幅分别使用 5、21、63、126、252 个交易日。</p>
      <p>蒙特卡洛使用 1,000 条路径，P10、P50、P90 为模拟结果的分位数。市场时钟显示当地时间，不代表开市状态。</p>
      <p>图表使用 <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts™</a> 和 Plotly。外部组件可能因地区、网络或授权受限。</p></div>`)+
    warning('仅用于个人研究与风险评估。未连接券商，不会自动发单。历史表现与模拟情景不构成投资建议或收益承诺。'),
    '<span class="spacer"></span>'+act('close','关闭','','','btn primary'),'drawer');
}
export function open(name,v){
  switch(name){
    case 'global':case 'groups':case 'configure':return openMarketTool(name,v,shell);
    case 'search':return search();
    case 'parameters':return parameters();
    case 'risk-input':return riskInput();
    case 'premium':return premium(v);
    case 'detail':return detail(v);
    case 'factors':return factors();
    case 'edit-book':return editBook();
    case 'help':return help();
    case 'assets':dataTab=['log','fx','preview'].includes(v)?v:'pool';return refreshData();
    case 'asset-add':return addAsset();
    case 'confirm-remove':return removeAsset(v);
    default:throw Error('未找到该工具。');
  }
}
export async function handle(action,v,target,api){
  if(['global','groups','configure'].includes(S.modal))return marketAction(action,v,target,api);
  switch(action){
    case 'reset-params':parameters(S.market.defaults);return;
    case 'export-factors':return csv(S.model.diag,'完整因子');
    case 'clear-premium':
      $$('.premium-input input').forEach(el=>{if(!v||el.name===v)el.value='';});return;
    case 'add-row':
      $('#edit-rows').insertAdjacentHTML('beforeend',editRow());
      $('#edit-rows .edit-row:last-child select').focus();updateDraft();return;
    case 'drop-row':target.closest('.edit-row').remove();updateDraft();return;
    case 'preview-book':return previewBook(target);
    case 'data-tab':dataTab=v;return refreshData();
    case 'export-preview':return csv(S.market.preview,'人民币收盘价');
    case 'read-data':await api.apply('reload',{},'已读取本地数据',false);if(S.modal==='assets')refreshData();return;
    case 'remove-asset':
      target.disabled=true;
      try{await api.apply('remove',{symbol:v},'',false);if(S.modal==='confirm-remove')await api.openLayer('assets');}
      finally{target.disabled=false;}
      return;
  }
}
export async function submit(form,api){
  if(submitting||!form.reportValidity())return;
  const values=getInputs(form),submit=$('[type=submit]',form),action=form.dataset.form;
  submitting=true;submit.disabled=true;$('.dialog-error').hidden=true;
  try{
    switch(action){
      case 'market-edit':case 'save-groups':return await marketSubmit(action,values,api);
      case 'parameters':
        return await api.apply('apply',{strategy:parsedParameters(form)},'参数已应用到当前会话。');
      case 'premium':
        return await api.apply('apply',{manual:Object.fromEntries(Object.entries(values).map(([s,v])=>[s,v===null?null:v/100]))},'已按最新溢价重算。');
      case 'risk-input':{
        const held=values.override?$$('#held-list input:checked',form).map(el=>el.value):null;
        return await api.apply('apply',{held,capital:values.capital,drawdown:values.drawdown/100},'已更新资金与回撤。');
      }
      case 'edit-book':return await api.apply('save',draftValues());
      case 'add-asset':
        await api.apply('add',values,'',false);if(S.modal==='asset-add')await api.openLayer('assets');return;
    }
  }finally{submitting=false;submit.disabled=false;}
}
