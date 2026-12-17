import {S,$,act,ib,icon,esc,fmt,signed,finite,nPrice,pct,side,shortName,segments,tabbar,empty,spark,marketName,amount,displayedQuote,displayCurrency,remember,fxPct} from './kit.js';

const groups=()=>S.market.groups||[];
const region=a=>({US:'美',HK:'港',CN:a.symbol.endsWith('SH')?'沪':'深',JP:'日',UK:'英',CA:'加',DE:'德',SG:'新',FR:'法',AU:'澳',TW:'台',KR:'韩',IN:'印'})[a.market]||a.market;
export function flag(a){
  return `<em class="region ${a.market}" title="${esc(marketName(a))}">${esc(region(a))}</em>`;
}
export const groupKey=g=>'g:'+g.name;
export const activeGroup=()=>groups().find(g=>groupKey(g)===S.watch);
export function filtered(){
  const current=activeGroup(),ids=new Set(current?.symbols||[]);
  const held=new Set(S.model.book.map(a=>a.symbol));
  const matches=a=>S.watch==='all'||(S.watch==='stars'&&S.favorites.has(a.symbol))||
    (S.watch==='held'&&held.has(a.symbol))||(S.watch==='pool'&&!a.watch_only&&a.symbol!==S.market.defense)||
    (S.watch==='observe'&&a.watch_only)||a.market===S.watch||ids.has(a.symbol);
  const list=S.market.assets.filter(matches);
  const q=a=>displayedQuote(a.symbol)?.delta;
  if(S.watchSort!=='config')list.sort((a,b)=>finite(q(a))?finite(q(b))?(q(b)-q(a))*(S.watchSort==='asc'?-1:1):-1:finite(q(b))?1:0);
  return list;
}
function selectOptions(items){
  return items.map(([id,label])=>`<option value="${esc(id)}" ${S.watch===id?'selected':''}>${esc(label)}</option>`).join('');
}
export function renderWatch(focus=false){
  const el=$('#watch');if(!el)return;
  const scroll=$('.watch-scroll',el)?.scrollTop||0,fxScroll=$('.currency-rows',el)?.scrollTop||0;
  const markets=[...new Set(S.market.assets.map(a=>a.market))].map(id=>[id,marketName({market:id})]);
  const defaults=[['all','全部'],['stars','星标'],['held','持仓'],['pool','轮动'],['observe','观察']];
  const custom=groups().map(g=>[groupKey(g),g.name]);
  const filters=[...defaults,...custom,...markets];
  if(!filters.some(([v])=>v===S.watch)){S.watch='all';remember('watch','all');}
  const list=filtered();
  const current=filters.find(([v])=>v===S.watch);
  const rows=list.map((a,i)=>{
    const s=a.symbol,q=displayedQuote(s),on=S.symbol===s,star=S.favorites.has(s);
    return `<div class="watch-item ${on?'selected':''}" data-id="${esc(s)}">
      <button class="watch-line" type="button" data-act="select" data-value="${esc(s)}" aria-pressed="${on}" aria-label="查看 ${esc(s)} ${esc(a.name)}" title="${esc(a.name)} · ${esc(marketName(a))} · ${displayCurrency(s)} · ${esc(q?.date||'待更新')}">
        <span class="watch-label"><strong><span class="truncate">${esc(shortName(a))}</span>${star?icon('star',11,true):''}</strong>
          <span class="ticker-code">${flag(a)}<span class="truncate">${esc(s)}</span>${a.watch_only?icon('eye',12):''}</span></span>
        <span class="watch-spark">${spark(q?.spark,q?.delta>=0?'#0DB494':'#FB5863',i)}</span>
        <span class="watch-end"><strong class="${side(q?.delta)}">${nPrice(q?.last)}</strong><span class="quote-move ${side(q?.delta)}">${q?pct(q.delta,2,true):'待更新'}</span></span>
      </button></div>`;
  }).join('');
  const front=S.assets.get(S.symbol)?.currency;
  const fx=Object.entries(S.market.fx).sort(([a],[b])=>Number(b===front)-Number(a===front)).map(([ccy,r])=>`<div class="fx-line" title="${esc(r.date||'待同步')}">
    <span>${ccy}/CNY</span><b>${fmt(r.last,r.last<.1?6:4)}</b><span class="${side(r.delta)}">${esc(fxPct(r.delta))}</span></div>`).join('');
  const shown=[...defaults.slice(0,S.model.book.length?3:2),...custom.slice(0,1),...markets,...defaults.slice(2)].slice(0,5);
  if(!shown.some(([key])=>key===S.watch))shown[shown.length-1]=current;
  const selector=`<label class="group-picker">${icon('chevron',15)}<select id="watch-select" aria-label="切换自选分组">
    ${selectOptions(defaults)}${custom.length?' <optgroup label="我的分组">'+selectOptions(custom)+'</optgroup>':''}
    <optgroup label="市场">${selectOptions(markets)}</optgroup></select></label>`;
  el.innerHTML=`<div class="watch-title spread"><div class="inline gap4 group-title"><h3 class="truncate" title="${esc(current[1])}">${S.watch==='all'?'我的自选':esc(current[1])}</h3>
    <span class="count">${list.length}</span>${selector}</div>
    <div class="inline gap4">${ib('chart-kind','tiles','多股同列','grid','mini',16)+ib('groups','folder','管理自选分组','','mini',17)+ib('global','plus','添加全球 ETF','','mini append-etf',17)+ib('close-pane','x','关闭行情栏','','compact-trigger')}</div></div>
    <div class="watch-filters">${segments('watch',shown.map(([key,name])=>[key,esc(name)]),S.watch,'flat')}</div>
    <div class="watch-head"><span>名称 / 代码</span><span>36 日</span>
     ${act('watch-sort',(S.unit==='native'?'原币':'人民币')+' / 涨跌 '+(S.watchSort==='config'?icon('order',12):icon(S.watchSort==='desc'?'arrowDown':'arrowUp',11)),'按涨跌幅排序')}</div>
    <div class="watch-scroll scroll">${rows||empty(S.watch==='stars'?'点击图表旁的星标收藏':S.watch==='held'?'尚未录入持仓':'分组里还没有 ETF',
      S.watch==='held'?act('edit-book','录入持仓','','','btn tight'):activeGroup()?act('groups','编辑分组','',S.watch,'btn tight'):act('global','添加全球 ETF','','','btn tight'),'star')}
    ${rows?act('global',icon('plus',14)+'添加 ETF','向当前分组添加 ETF','','watch-add'):''}</div>
    <div class="watch-foot"><div class="spread">${act('assets','外汇牌价 <small>'+Object.keys(S.market.fx).length+'</small>'+icon('next',12),'全部汇率明细','fx','fx-more')}${act('toggle-unit',icon('order',13)+(S.unit==='native'?'原币显示':'人民币显示'),'切换行情计价单位','','unit-mini')}</div><div class="currency-rows scroll">${fx}</div></div>`;
  $('.watch-scroll',el).scrollTop=scroll;
  $('.currency-rows',el).scrollTop=focus?0:fxScroll;
  if(focus) $('.watch-item.selected',el)?.scrollIntoView({block:'nearest'});
}
export function moveSymbol(step){
  const list=filtered();if(!list.length)return null;
  const current=list.findIndex(a=>a.symbol===S.symbol);
  if(current<0)return list[step===1?0:list.length-1].symbol;
  return list[(current+step+list.length)%list.length].symbol;
}

export function sideHeader(){
  const tabs=[['quote','报价详情'],['strategy','策略监控']];
  return `<div class="toolbar risk-title">${tabbar('inspector',tabs,S.inspector)}<span class="spacer"></span>
    ${S.inspector==='quote'?ib('groups','folderPlus','将当前标的加入分组',S.symbol):ib('parameters','sliders','策略参数')}${ib('close-pane','x','关闭侧栏','','compact-trigger')}</div>`;
}
function quotePairs(q){
  const pair=(k,v,cls='')=>`<div><span>${k}</span><b class="${cls}">${v}</b></div>`;
  const rel=v=>finite(q.prev)?side(v-q.prev):'';
  return `<div class="quote-pairs">
    ${pair('开盘',nPrice(q.open),rel(q.open))+pair('昨收',nPrice(q.prev))}
    ${pair('最高',nPrice(q.high),rel(q.high))+pair('最低',nPrice(q.low),rel(q.low))}
    ${pair('成交量',amount(q.vol))+pair('振幅',pct(q.prev?(q.high-q.low)/q.prev:null))}
    ${pair('20日量比',finite(q.relvol)?fmt(q.relvol)+'×':'—')+pair('交易日',fmt(q.days,0))}
  </div>`;
}
function rangeBar(q){
  const span=q.high52-q.low52;
  const frac=span?Math.min(1,Math.max(0,(q.last-q.low52)/span)):.5;
  return `<div class="yr-range">
    <div class="spread"><span>52 周区间</span><span>距高点 <b class="${side(q.last/q.high52-1)}">${pct(q.last/q.high52-1,2,true)}</b></span></div>
    <div class="yr-track"><i style="left:${frac*100}%"></i></div>
    <div class="spread"><b>${nPrice(q.low52)}</b><b>${nPrice(q.high52)}</b></div></div>`;
}
function returns(q){
  const steps=['近 5 日','近 1 月','近 3 月','近半年','近 1 年'];
  const upper=Math.max(.001,...q.returns.map(n=>Math.abs(n||0)));
  const bars=q.returns.map((n,i)=>{
    const width=finite(n)?Math.abs(n)/upper*50:0;
    return `<div class="period-row"><span>${steps[i]}</span><div><i class="${n>=0?'positive':'negative'}" style="width:${width}%;left:${n>=0?50:50-width}%"></i></div>
      <b class="${side(n)}">${pct(n,2,true)}</b></div>`;
  }).join('');
  return `<section class="quote-section"><div class="spread"><h4>区间涨跌幅</h4><small title="按最近 5、21、63、126、252 个交易日计算">复权日线</small></div>${bars}</section>`;
}
export function renderQuote(el){
  const s=S.symbol,a=S.assets.get(s),q=displayedQuote(s),c=displayCurrency(s),base=S.market.quotes[s];
  const alt=c==='CNY'?base?.native?.last:base?.last,altUnit=c==='CNY'?a.currency:'CNY';
  const secondary=finite(alt)?act('toggle-unit',icon('order',13)+nPrice(alt)+' '+altUnit,'切换原币与人民币报价','','alt-unit'):'';
  const offset=q&&q.prev?q.last-q.prev:null;
  const protect=s===S.market.defense;
  const groupsFor=groups().filter(g=>g.symbols.includes(s)).map(g=>g.name);
  const summary=groupsFor.length?groupsFor.join(' · '):'加入分组';
  el.innerHTML=sideHeader()+`<div class="risk-scroll scroll" id="quote-panel" data-symbol="${esc(s)}">
    <section class="quote-section quote-summary">
      <div class="spread"><div class="inline quote-symbol">${flag(a)}<strong class="truncate" title="${esc(a.name)}">${esc(shortName(a))}</strong></div>
      ${act('star',icon('star',16,S.favorites.has(s)),S.favorites.has(s)?'取消星标':'添加星标',s,'icon-button mini star '+(S.favorites.has(s)?'starred':''))}</div>
      <div class="venue-label">${esc(s)} · ${esc(marketName(a))} · ${esc(a.currency)}${a.quote_unit&&a.quote_unit!==a.currency?'（'+esc(a.quote_unit)+' 换算）':''}</div>
      ${q?`<div class="spread"><div class="quote-last ${side(q.delta)}">${nPrice(q.last)} <small>${c}</small></div>${secondary}</div>
        <div class="spread"><span class="quote-change ${side(q.delta)}">${signed(offset,q.last<120?3:2)}　${pct(q.delta,2,true)}</span><small>${q.date} 收盘</small></div>`:
        empty('尚无本地收盘价',act('sync','更新数据','','','btn tight'))}
    </section>
    ${q?`<section class="quote-section">${quotePairs(q)+rangeBar(q)}</section>${returns(q)}`:''}
      <div class="quote-section">${act('paper-open',icon('order',15)+'模拟交易 '+esc(s),'用虚拟美元交易 '+s,s,'btn full')}</div>
      <section id="inspector" class="risk-block"></section>
    <button class="spread group-link" data-act="groups" data-value="${esc(s)}" title="管理 ${esc(s)} 的自选分组"><span class="inline">${icon('folder',15)}自选分组</span><span class="truncate">${esc(summary)}</span>${icon('next',13)}</button>
    </div>
    <div class="risk-footer quote-footer">${protect?act('inspector','查看目标配置','','strategy','btn full'):
      act('configure',icon(a.watch_only?'plus':'sliders',15)+(a.watch_only?'纳入轮动池':'轮动设置'),'编辑名称、分组、轮动与交易单位',s,a.watch_only?'btn primary':'btn')}
    ${protect?'':act('open-orders','调仓计划'+icon('arrow',14),'查看组合调仓计划','','btn '+(a.watch_only?'':'primary'))}</div>`;
}

