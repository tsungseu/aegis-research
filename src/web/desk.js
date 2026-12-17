import {S,$,$$,act,ib,icon,esc,money,fmt,signed,finite,nPrice,pct,side,shortName,shieldTag,section,segments,tabbar,empty,spark,C,portfolioColors,marketName,amount} from './kit.js';

export function buildDesk(){
  $('#surface').innerHTML=`<div id="dealing">
    <aside class="panel stack" id="watch" aria-label="自选行情"></aside>
    <div id="middle"><section id="chart" aria-label="行情图表" class="panel stack"></section>
      <div id="grip" role="separator" aria-valuemin="128" aria-valuemax="700" aria-orientation="horizontal" aria-label="拖动调整信号表高度" tabindex="0"><i></i></div>
      <section id="dock" class="panel stack" aria-label="信号与组合"></section></div>
    <aside id="risk" class="panel stack" aria-label="策略监控"></aside>
  </div>`;
  applyLayout();renderWatch();renderRisk();renderDock();bindGrip();
}
export function applyLayout(){
  const box=$('#dealing');if(!box)return;
  box.className=[S.collapsed.watch?'hide-watch':'',S.collapsed.risk?'hide-risk':'',S.zoom?'zoom-'+S.zoom:'',S.mobilePane?'show-'+S.mobilePane:''].join(' ');
  if(S.dockHeight)box.style.setProperty('--plot-h',Math.round(Math.min(innerHeight*0.61,Math.max(140,S.dockHeight)))+'px');
  else box.style.removeProperty('--plot-h');
}
function bindGrip(){
  const grip=$('#grip');
  const adjust=(value)=>{S.dockHeight=Math.round(Math.max(138,Math.min(value,Math.max(138,$('#middle').clientHeight-253))));applyLayout();grip.setAttribute('aria-valuenow',S.dockHeight);};
  grip.onpointerdown=e=>{
    e.preventDefault();grip.setPointerCapture(e.pointerId);grip.classList.add('dragging');document.body.classList.add('resizing');
    grip.onpointermove=ev=>adjust($('#middle').getBoundingClientRect().bottom-ev.clientY);
    grip.onlostpointercapture=()=>{grip.onpointermove=null;grip.classList.remove('dragging');document.body.classList.remove('resizing');save();};
  };
  const save=()=>{try{localStorage.setItem('aegis.dockHeight',JSON.stringify(S.dockHeight));}catch{}};
  grip.ondblclick=()=>{S.dockHeight=null;applyLayout();save();};
  grip.onkeydown=e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();adjust($('#dock').clientHeight+(e.key==='ArrowUp'?25:-25));save();};
}
export {renderWatch,moveSymbol} from './quotes.js';
import {renderWatch,renderQuote,sideHeader} from './quotes.js';

export function allocation(weights,capital,mode='targets'){
  const entries=Object.entries(weights).filter(([,w])=>w>0);
  const color=(s,i)=>s===S.market.defense?'#7685A3':portfolioColors[i%portfolioColors.length];
  const strips=entries.map(([s,w],i)=>`<i title="${esc(s)} ${pct(w,2)}" style="flex:${w};background:${color(s,i)}"></i>`).join('');
  const parts=entries.map(([s,w],i)=>`<button class="target-row ${s===S.symbol?'chosen':''}" data-act="select" data-value="${esc(s)}" title="查看 ${esc(s)} · ${esc(S.assets.get(s)?.name)}">
    <i style="background:${color(s,i)}"></i><span class="target-code">${esc(s)}<em>${s===S.market.defense?'防御':''}</em></span>
    <span class="target-money">${money(w*capital,0)}</span><strong>${pct(w,1)}</strong></button>`).join('');
  return `<div class="alloc ${mode}"><div class="alloc-strip">${strips}</div>${parts}</div>`;
}
function premiumRows(){
  const {premium,options,held}=S.model, p=options.strategy;
  return Object.entries(premium).map(([s,v])=>{
    const hot=finite(v)&&v>p.qdii_force_sell_premium+1e-12;
    const block=finite(v)&&v>p.qdii_max_buy_premium+1e-12;
    const mood=!finite(v)?'warn':hot?'down':block?'warn':'up';
    const status=!finite(v)?'待核验':hot&&held.includes(s)?'强平':block?'拦截':'正常';
    const text=shortName(S.assets.get(s)).replace('QDII','').trim();
    const manual=s in options.manual;
    return `<button data-act="premium" data-value="${esc(s)}" class="premium-row" title="${esc(s)} · ${manual?'手动校对':'行情源 IOPV'} · 点击核对">
      <span class="truncate">${esc(text)} <small>${esc(s.slice(0,6))}</small></span><b class="${mood}">${finite(v)?pct(v,3,true):'—'}</b>
      <span class="${mood}">${manual?'手动 · ':''}${status}</span>${icon('edit',12)}</button>`;
  }).join('');
}
export function renderRisk(){
  const el=$('#risk');if(!el)return;
  const top=el.dataset.tab===S.inspector&&el.dataset.symbol===S.symbol?$('.risk-scroll',el)?.scrollTop||0:0;
  el.dataset.tab=S.inspector;el.dataset.symbol=S.symbol;
  if(S.inspector==='quote'){
    renderQuote(el);renderInspector();$('.risk-scroll',el).scrollTop=top;return;
  }
  const {weights,options,tier,account,diag}=S.model;
  const p=options.strategy, quote=S.feed.jobs.quotes;
  const dd=options.drawdown, cutoff=p.dd_clear_threshold, half=p.dd_reduce_threshold;
  const max=Math.max(cutoff*1.25,dd);
  const tierLabel=['正常','减半','清仓'][tier];
  const active=Object.entries(weights).filter(([s,w])=>s!==S.market.defense&&w>0);
  const count=diag.filter(r=>r['风控状态']==='入选目标仓位').length;
  const premCount=Object.keys(S.model.premium).length;
  const warn=quote?.error||'点击单行可手动输入或清空溢价';
  const cap=options.capital;
  el.innerHTML=sideHeader()+`
   <div class="risk-scroll scroll">
    <section class="risk-block targets-wrap">
     <div class="spread"><h4>目标配置</h4><span class="small">${count} / ${p.top_n} 入选</span></div>
     <div class="spread capital"><span class="muted">参考资金</span>${act('risk-input',money(cap,0)+icon('edit',13),'参考资金与回撤')}</div>
     ${S.market.date?allocation(weights,cap):'<p class="hint">同步后生成目标配置</p>'}
    </section>
    <section id="inspector" class="risk-block"></section>
    <section class="risk-block"><div class="spread"><h4>组合回撤</h4>
      ${act('risk-input',`<span class="badge ${['green','amber','red'][tier]}">${tierLabel}</span> <b>${pct(dd,2)}</b> ${icon('edit',13)}`,'设置账户回撤与持仓')}</div>
      <div class="dd-track" title="减半 ${pct(half,1)} / 清仓 ${pct(cutoff,1)}">
        <i style="width:${half/max*100}%;background:#089981"></i><i style="width:${(cutoff-half)/max*100}%;background:#D18D32"></i>
        <i style="flex:1;background:#D54152"></i><strong style="left:${Math.min(99,dd/max*100)}%"></strong></div>
      <div class="spread dd-labs"><span>0%</span><span>${pct(half,Number.isInteger(half*100)?0:1)} 减半</span><span>${pct(cutoff,Number.isInteger(cutoff*100)?0:1)} 清仓</span></div>
      ${tier===2?' <p class="hint warn">请核对 '+p.dd_cooldown_days+' 个交易日冷静期。</p>':''}
    </section>
    <section class="risk-block quotes">
      <div class="spread"><h4>QDII 溢价</h4><div class="inline gap4"><small>${quote?.busy?'更新中':quote?.time.slice(11,19)||''}</small>${ib('refresh-premium','refresh','刷新 IOPV','','mini',14)}</div></div>
      ${premCount?premiumRows():'<p class="hint">未启用溢价监控</p>'}
      ${premCount?`<div class="limit-note" title="${esc(warn)}">${icon(quote?.error?'alert':'info',13)}<span>超过 ${pct(p.qdii_max_buy_premium,1)} 拦截，超过 ${pct(p.qdii_force_sell_premium,1)} 强平</span></div>`:''}
    </section>
   </div>
   <div class="risk-footer">${act('open-orders','查看调仓计划 '+icon('arrow',15),'','','btn primary full')}</div>`;
  renderInspector();$('.risk-scroll',el).scrollTop=top;
}
export function renderInspector(){
  const el=$('#inspector');if(!el)return;
  const sym=S.symbol,d=S.diag.get(sym),p=S.model.options.strategy;
  if(!d){el.innerHTML=`<div class="spread"><h4>${esc(sym)}</h4><span class="badge neutral">${sym===S.market.defense?'防御资产':'观察标的'}</span></div><p class="hint">${sym===S.market.defense?'接收未分配的风险仓位。':'不参与当前轮动排名。'}</p>`;return;}
  const bias=d['MA'+p.ma_window+'偏离'], stop=d['吊灯止损线'], close=d['最新价(CNY)'];
  const gap=stop>0&&close>0?(close/stop-1):null;
  const rank=S.model.diag.indexOf(d)+1;
  el.innerHTML=`<div class="spread"><h4>${esc(sym)} <span class="dim">/</span> 信号</h4>${shieldTag(d['风控状态'])}</div>
    <div class="factor-grid">
      <div><span>策略排名</span><b>${finite(d['动量得分'])?rank+' / '+S.model.diag.length:'—'}</b></div>
      <div><span>动量得分</span><b class="${side(d['动量得分'])}">${signed(d['动量得分'],4)}</b></div>
      <div><span>年化波动</span><b>${pct(d['年化波动率'])}</b></div>
      <div><span>距止损线</span><b class="${side(gap)}">${pct(gap,2,true)}</b></div>
    </div>
    <button type="button" class="diagnosis" data-act="detail" data-value="${esc(sym)}"><span>${esc(d['诊断明细'])}</span>${icon('next',12)}</button>`;
}
export function markLinked(){
  $$('[data-sym]').forEach(row=>row.classList.toggle('selected',row.dataset.sym===S.symbol));
  $$('.target-row').forEach(row=>row.classList.toggle('chosen',row.dataset.value===S.symbol));
}


function sortedDiag(){
  const p=S.model.options.strategy;
  const all=S.model.diag.map((r,i)=>({
    row:r,id:r['代码'],rank:i+1,name:r['名称'],score:r['动量得分'],close:r['最新价(CNY)'],
    bias:parseFloat(r['MA'+p.ma_window+'偏离']),vol:r['年化波动率'],delta:S.market.quotes[r['代码']]?.delta,
    target:parseFloat(r['目标权重']),stop:r['吊灯止损线'],text:r['风控状态']
  }));
  return all.filter(r=>S.filter==='all'||S.filter==='chosen'&&r.text==='入选目标仓位'||
    S.filter==='risk'&&r.text!=='入选目标仓位'||S.filter==='held'&&S.model.held.includes(r.id)).sort((a,b)=>{
    const x=a[S.sort],y=b[S.sort];
    if(x==null||Number.isNaN(x))return y==null?0:1;
    if(y==null||Number.isNaN(y))return -1;
    return (typeof x==='number'?x-y:x.localeCompare(y,'zh-CN'))*S.sortDir;
  });
}
export function dockData(){
  const ac=S.model.account;
  return S.dock==='hold'?ac.positions:S.dock==='plan'?ac.orders:sortedDiag().map(r=>r.row);
}
function sortHeader(key,text,cls='',title){
  const on=S.sort===key;
  return `<th class="${cls}" aria-sort="${on?(S.sortDir>0?'ascending':'descending'):'none'}">${act('tab-sort',text+(on?icon(S.sortDir>0?'arrowUp':'arrowDown',11):''),title||('按'+text+'排序'),key)}</th>`;
}
function rowAttr(s){
  return `class="selectable ${S.symbol===s?'selected':''}" tabindex="0" data-sym="${esc(s)}" data-act="select" data-value="${esc(s)}"`;
}
function signalGrid(){
  const rows=sortedDiag(),ma='MA'+S.model.options.strategy.ma_window;
  if(!rows.length)return empty('当前条件下没有信号',act('filter','显示全部','','all','btn tight'));
  const peak=Math.max(0.000001,...rows.map(r=>Math.abs(r.score||0)));
  return `<table class="grid signals" aria-label="轮动信号">
    <thead><tr>${sortHeader('rank','#','rank')+sortHeader('id','标的','left')+sortHeader('close','收盘 ¥','last')+
    sortHeader('delta','涨跌幅','delta')+sortHeader('score','动量','score','年化对数回归斜率 × R²')+sortHeader('bias',ma+' 偏离','bias')+
    sortHeader('vol','年化波动','vol')+sortHeader('stop','止损线','stop')+sortHeader('target','目标权重','weight')+sortHeader('text','风控状态','state')}</tr></thead>
    <tbody>${rows.map(r=>{
      const {row,id,rank,text}=r,weight=S.model.weights[id]||0;
      return `<tr ${rowAttr(id)} title="${esc(row['诊断明细'])}">
       <td class="rank">${rank}</td><td class="left ident"><b>${esc(id)}</b><span class="long-name">${esc(shortName(S.assets.get(id)))}</span>${S.model.held.includes(id)?'<i class="held-dot" title="当前持有"></i>':''}</td>
       <td class="last">${nPrice(r.close)}</td><td class="delta ${side(r.delta)}">${pct(r.delta,2,true)}</td>
       <td class="score ${side(r.score)}"><span class="score-bar"><i style="width:${Math.abs(r.score||0)/peak*100}%"></i></span>${signed(r.score,4)}</td>
       <td class="bias ${side(r.bias)}">${esc(row[ma+'偏离']||'—')}</td>
       <td class="vol">${pct(r.vol)}</td><td class="stop">${nPrice(r.stop)}</td>
       <td class="weight ${weight?'bright':'dim'}">${weight?pct(weight,1):'—'}</td>
       <td class="state">${act('detail',shieldTag(text),'查看 '+id+' 诊断明细',id,'detail-btn')}</td></tr>`;
    }).join('')}</tbody></table>`;
}
export function holdTable(ac){
  if(S.model.ledgerError)return empty(S.model.ledgerError,'','alert');
  if(!ac.positions.length)return empty('尚未录入持仓',act('edit-book',icon('plus',14)+'录入持仓','','','btn tight'),'wallet');
  return `<table class="grid holds" aria-label="持仓明细"><thead><tr>
    <th class="left">标的</th><th>持有份额</th><th>均价</th><th>现价</th><th>当前市值</th><th>浮动盈亏</th><th>收益率</th><th>当前权重</th><th>目标权重</th></tr></thead>
    <tbody>${ac.positions.map(p=>{
      const s=p['代码'],profit=p['浮动盈亏(CNY)'];
      return `<tr ${rowAttr(s)}><td class="left ident"><b>${esc(s)}</b><span class="long-name">${esc(shortName(S.assets.get(s)))}</span></td>
        <td>${fmt(p['持有份额'],Number.isInteger(p['持有份额'])?0:3)}</td>
        <td>${nPrice(p['成本价(CNY)'])}</td><td>${nPrice(p['最新价(CNY)'])}</td>
        <td>${fmt(p['当前市值(CNY)'])}</td><td class="${side(profit)}">${signed(profit)}</td><td class="${side(profit)}">${esc(p['收益率'])}</td>
        <td>${esc(p['当前权重'])}</td><td>${pct(ac.weights[s]||0,1)}</td></tr>`;
    }).join('')}</tbody></table>`;
}
function orderGrid(ac){
  if(ac.missing.length)return empty('暂缓调仓 · 缺少有效数据 '+ac.missing.join('、'),act('assets','查看数据','','','btn tight'),'alert');
  if(!ac.equity)return empty('录入持仓与现金，或试算目标份额',act('open-orders','进入调仓计划 '+icon('arrow',13),'','','btn tight'),'order');
  return `<table class="grid orders" aria-label="调仓计划"><thead><tr><th class="left">标的</th><th>方向</th><th>现价</th><th>目标权重</th><th>差额金额</th><th>股数 / 份数</th><th>预计成交额</th></tr></thead><tbody>
    ${ac.orders.map(r=>{
      const s=r['代码'],op=r['操作'],cls=op==='买入'?'up':op==='卖出'?'down':'dim';
      return `<tr ${rowAttr(s)} title="${esc(r['说明'])}"><td class="left ident"><b>${esc(s)}</b></td><td>${shieldTag(op)}</td><td>${nPrice(S.market.quotes[s]?.last)}</td>
       <td>${esc(r['目标权重'])}</td><td>${signed(r['差额金额(CNY)'])}</td><td class="${cls}">${signed(r['建议股数/份数']*(op==='卖出'?-1:1),0)}</td><td>${signed(r['预计成交额(CNY)'])}</td></tr>`;
    }).join('')}</tbody></table>`;
}
export function renderDock(keep=false){
  const el=$('#dock');if(!el)return;
  const scroll=keep?$('.dock-body',el)?.scrollTop||0:0;
  const ac=S.model.account,signals=S.dock==='signals',expanded=S.zoom==='dock';
  const filters=[['all','全部'],['chosen','入选'],['risk','未入选'],['held','持有']];
  el.innerHTML=`<div class="toolbar dock-bar">
    ${tabbar('dock',[['signals','轮动信号',S.model.diag.length],['hold','当前持仓',ac.positions.length],['plan','调仓计划',ac.orders.filter(r=>r['操作']==='买入'||r['操作']==='卖出').length]],S.dock)}
    <span class="spacer"></span>
    <div class="row-actions">${signals?
    `<button class="filter-btn ${S.filter!=='all'?'highlight':''}" data-act="fly" data-value="filter" title="筛选信号">${icon('funnel',14)}<span>${filters.find(f=>f[0]===S.filter)[1]}</span>${icon('chevron',12)}</button><i class="separator"></i>${ib('factors','table','完整因子表')}`:
    ib('edit-book','edit','编辑台账')+ib('page','upRight','在组合管理中打开','portfolio')}
    ${ib('dock-download','download','导出 CSV')+ib('zoom',expanded?'shrink':'expand',expanded?'恢复布局':'最大化表格','dock')}</div>
   </div><div class="dock-body scroll">${signals?signalGrid():S.dock==='hold'?holdTable(ac):orderGrid(ac)}</div>`;
  $('.dock-body',el).scrollTop=scroll;
}
