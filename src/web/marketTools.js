/* 只在显式搜索或核验时访问供应商。过期响应不覆盖内容或用户的后续选择。 */
import {S,$,$$,act,ib,icon,esc,fmt,nPrice,pct,side,shortName,segments,empty,spark,marketName,spinner,toast,remember,tickerAlias} from './kit.js';
import {rpc} from './bridge.js';
import {flag,activeGroup,groupKey} from './quotes.js';

let shell,market,edit,groups;
const field=(name,control,cls='')=>`<label class="field ${cls}"><span>${name}</span>${control}</label>`;
const submit=(label)=>`<button type="submit" class="btn primary">${label}</button>`;
const opts=(list,selected)=>list.map(([value,name])=>`<option value="${esc(value)}" ${selected===value?'selected':''}>${esc(name)}</option>`).join('');
const groupOptions=()=>[['','仅加入全部自选'],...S.market.groups.map(g=>[g.name,g.name])];
const note=t=>`<div class="notice-line">${icon('info',14)}<span>${esc(t)}</span></div>`;
const normalized=t=>String(t||'').toUpperCase().replace(/\s+/g,'');
const validTicker=q=>/^[a-z0-9][a-z0-9-]{0,18}(?:\.[a-z]{1,3})?$/i.test(q);
const categories=[['ALL','全部'],['US','美股'],['HK','港股'],['CN','沪深'],['asia','亚太'],['eu','欧洲'],['rest','其他']];
const eu='UK DE FR NL IT CH ES SE DK FI NO PL'.split(' ');
const asia='JP SG TW KR AU IN NZ ID MY TH'.split(' ');
const groupOf=m=>['US','CN','HK'].includes(m)?m:eu.includes(m)?'eu':asia.includes(m)?'asia':'rest';

export function openMarketTool(name,v,openShell){
  shell=openShell;
  if(name==='configure'){
    const a=S.assets.get(v);if(!a||a.symbol===S.market.defense)throw Error('无法修改防御标的');
    edit={item:a,newItem:false,revision:S.market.configRevision};
    shell('轮动设置 · '+a.symbol,'sliders',settings(a,false),
      act('confirm-remove',icon('trash',14)+'移除标的','保留本地历史文件',v,'btn link')+'<span class="spacer"></span>'+act('close','取消','','','btn')+submit('保存设置'),
      'medium edit-listing','market-edit');
    bindOptions(false);return;
  }
  if(name==='groups')return openGroups(v);
  market={query:v||'',category:'ALL',focus:'',remote:null,serial:0,ticket:0,pending:false};
  const body=`<div class="discover-top"><div class="lookup-field inline">${icon('search',18)}
    <input id="lookup" autocomplete="off" aria-label="全球 ETF 代码或名称" maxlength="80" value="${esc(v)}" placeholder="ETF 代码、英文名称或中文关键词，如 1306.T、Vanguard、纳指">
    ${ib('market-clear','x','清空搜索','','mini clear-query')}</div>
    ${act('market-search','在线搜索','在线查找 ETF','','btn primary')}</div>
    <div class="discover-split">
      <section id="directory" class="stack">
        <div class="market-tabs">${segments('market-category',categories,'ALL','flat')}</div>
        <div class="result-head spread" id="result-head"></div>
        <div class="market-matches scroll" id="global-results"></div>
      </section>
      <section class="stack" id="etf-detail"></section>
    </div>`;
  shell('全球 ETF','globe',body,
    `<span class="caption lookup-caption">日线与汇率来自 Yahoo Finance　·　沪深与印度另核对基金名录</span><span class="spacer"></span>
    ${act('asset-add','手动录入','美港沪深离线录入','','btn link tight')}${act('assets','管理标的池','','','btn tight')}`,
    'discovery');
  const input=$('#lookup');
  if(innerWidth<600)input.placeholder='代码或名称，如 1306.T';
  input.oninput=()=>{
    market.query=input.value.trim();market.category='ALL';market.remote=null;
    market.serial++;market.pending=false;
    renderHits();showMarkets();
  };
  input.focus();renderHits();showMarkets();
  if(v)searchOnline();
}
function listMatches(){
  const q=tickerAlias(normalized(market.query));
  const all=new Map();
  const accept=a=>!q||normalized([a.symbol,a.name,a.keywords,a.market,marketName(a),a.tv_symbol,a.currency].join(' ')).includes(q);
  const insert=a=>{const s=a.symbol;if(!all.has(s))all.set(s,{...a,...S.assets.get(s)});};
  (market.remote?.hits||[]).forEach(insert);
  S.market.catalog.filter(accept).forEach(insert);
  S.market.assets.filter(accept).forEach(insert);
  const cat=market.category;
  const selected=[...all.values()].filter(a=>cat==='ALL'||a.market===cat||groupOf(a.market)===cat);
  return selected.sort((a,b)=>{
    const rank=x=>x.symbol===q?0:x.symbol.startsWith(q)&&q?1:q||!S.assets.has(x.symbol)?2:3;
    return rank(a)-rank(b);
  });
}
function showMarkets(){
  const box=$('#etf-detail');
  if(!box)return;
  market.ticket++;market.focus='';edit=null;
  $('.discovery').classList.remove('detail-mode');
  box.innerHTML=`<div class="market-guide scroll"><div class="spread"><h3>按市场查找</h3><small>代码后缀</small></div>
    <div class="venue-options">${Object.entries(S.market.venues).map(([key,v])=>{
      const suffix=v.suffix?v.suffix.split(' ').map(t=>'.'+t).join(' / '):'无后缀';
      return act('market-category',`<span class="inline">${flag({market:key,symbol:key==='CN'?'SH':''})}${esc(v.name)}</span><small>${esc(suffix)}</small>`,v.name+' · '+suffix,key,'venue-entry');
    }).join('')}</div>${note('中文索引收录常用基金。未收录时可输入完整代码核验，实际范围以行情源为准。')}</div>`;
}
function renderHits(){
  if(S.modal!=='global'||!$('#global-results'))return;
  const q=market.query,items=listMatches(),online=market.remote;
  const list=$('#global-results');
  const alias=tickerAlias(q);
  const direct=q&&validTicker(alias)&&(!items.length||q.includes('.')||q.length<=5)&&!items.some(a=>a.symbol===alias||a.symbol===online?.exact);
  $('.clear-query').hidden=!q;
  const search=$('[data-act=market-search]');search.disabled=market.pending;
  search.innerHTML=market.pending?'<i class="spin"></i> 搜索中':'在线搜索';
  const head=$('#result-head');
  const chosen=S.market.venues[market.category]?.name;
  head.innerHTML=`<span>${esc(chosen||(online?'在线与本地':q?'本地匹配':'常用 ETF'))}　${items.length}${online?.total>100?'+':''}</span>
    ${chosen||!categories.some(([k])=>k===market.category)?act('market-category','显示全部 '+icon('x',11),'取消市场筛选','ALL','back-all'):'<span>代码 / 名称　·　挂牌市场</span>'}`;
  $('.market-tabs').innerHTML=segments('market-category',categories,categories.some(([k])=>k===market.category)?market.category:groupOf(market.category),'flat');
  const results=items.map(a=>{
    const known=S.assets.has(a.symbol);
    return act(known?'select':'market-probe',`<span class="result-id">${flag(a)}<b class="truncate">${esc(a.symbol)}</b></span>
      <span class="result-name truncate">${esc(a.name)}</span><span class="result-market truncate">${esc(marketName(a))}</span>
      <span class="${known?'in-list':'check-it'}">${known?icon('check',13)+' 自选':icon('plus',15)}</span>`,
      (known?'查看行情 ':'核验 ')+a.symbol+' · '+a.name,a.symbol,'market-hit'+(a.symbol===market.focus?' selected':''));
  }).join('');
  list.innerHTML=(online?.warning?`<p class="search-warning">${esc(online.warning)}</p>`:'')+
    (direct?act('market-probe',icon('search',15)+'按完整代码核验 '+esc(alias)+icon('arrow',14),'',alias,'direct-code'):'')+
    (results||(market.pending?spinner('查找全球 ETF…'):empty(online?'未找到已核实的 ETF':'当前索引暂无匹配',
      q&&!online?act('market-search','联网查找「'+esc(q.slice(0,20))+'」','','','btn tight'):act('market-clear','清空条件','','','btn tight'),'search')));
  list.scrollTop=0;
  if(!categories.some(([k])=>k===market.category)&&!items.length){
    const venue=S.market.venues[market.category];
    list.innerHTML=empty(venue.name+'暂无索引条目',`<div class="venue-hint">请输入带 ${esc(venue.suffix.split(' ').map(t=>'.'+t).join(' 或 '))} 后缀的完整代码并在线搜索</div>`,'globe');
  }
}
async function searchOnline(){
  const current=market,query=current.query;
  if(!query){$('#lookup')?.focus();return;}
  if(current.pending)return;
  const id=++current.serial;
  current.pending=true;current.category='ALL';renderHits();
  try{
    const p=await rpc('discover',{query});
    if(S.modal!=='global'||market!==current||id!==current.serial)return;
    current.remote=p.discovery;
  }catch(e){if(market===current&&id===current.serial)current.remote={warning:e.message,hits:[]};}
  finally{if(S.modal==='global'&&market===current&&id===current.serial){current.pending=false;renderHits();}}
}
export function marketKey(e){
  if(e.target.id!=='lookup'||e.isComposing)return false;
  if(!['ArrowDown','ArrowUp','Enter'].includes(e.key))return false;
  e.preventDefault();
  const hits=$$('#global-results .market-hit,#global-results .direct-code');
  if(e.key==='Enter'){
    const chosen=$('#global-results .pointed');
    if(chosen)chosen.click();
    else if(!market.remote)searchOnline();
    else hits[0]?.click();
    return true;
  }
  if(hits.length){
    const pos=hits.findIndex(el=>el.classList.contains('pointed'));
    hits.forEach(el=>el.classList.remove('pointed'));
    const i=pos<0?(e.key==='ArrowDown'?0:hits.length-1):(pos+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length;
    hits[i].classList.add('pointed');hits[i].scrollIntoView({block:'nearest'});
  }
  return true;
}


function settings(a,isNew){
  const include=!isNew&&!a.watch_only,cn=a.market==='CN';
  const choices=[...new Set(S.market.assets.map(x=>x.exposure_group).filter(Boolean))];
  const input=(name,value,extra='')=>`<input name="${name}" value="${esc(value)}" ${extra}>`;
  const lot=cn?100:a.lot_size||1;
  return `<div class="listing-settings">
    <input type="hidden" name="symbol" value="${esc(a.symbol)}">
    ${field('自选简称',input('name',a.name,'required maxlength="50"'))}
    ${isNew?field('自选分组',`<select name="group" aria-label="加入分组">${opts(groupOptions(),activeGroup()?.name||'')}</select>`):''}
    <label class="pool-choice"><input type="checkbox" name="strategy" ${include?'checked':''}><span><b>纳入轮动池</b>
    <small id="pool-explain">${include?'参与信号排名、回测和调仓测算':'仅看行情，不影响当前策略'}</small></span></label>
    <div class="listing-config" ${include?'':'hidden'}>
      <div class="listing-grid">
        ${field('同源分组',input('exposure_group',a.exposure_group,'list="exposures" maxlength="32" required')+`<datalist id="exposures">${choices.map(x=>' <option value="'+esc(x)+'"></option>').join('')}</datalist>`)}
        ${field('交易单位（份）',input('lot_size',lot,'type="number" min="1" max="100000" required step="1" '+(cn?'readonly':'')))}
      </div>
      ${cn?`<label class="check-line"><input type="checkbox" name="check_premium" ${a.check_premium?'checked disabled':''}>场内 QDII 溢价监控</label>`:''}
      <p class="setting-note">相同指数请用同一组。${cn?'沪深按 100 份整手测算。':'请核对上市市场的实际交易单位。'}</p>
    </div>
    <details ${!isNew?'open':''}><summary>图表代码与计价</summary>
      <div class="listing-grid">${field('TradingView',input('tv_symbol',a.tv_symbol,'maxlength="66"'))}
      ${field('行情报价',`<input readonly value="${esc(a.quote_unit||a.currency)}${a.price_scale===.01?' × 0.01 → '+esc(a.currency):' · '+esc(marketName(a))}">`)}</div></details>
  </div>`;
}
function bindOptions(isNew){
  const toggle=$('[name=strategy]'),container=$('.listing-config'),submitBtn=$('.edit-listing [type=submit],.market-sheet [type=submit]');
  toggle.onchange=()=>{
    container.hidden=!toggle.checked;
    $('#pool-explain').textContent=toggle.checked?'参与信号排名、回测和调仓测算':'仅看行情，不影响当前策略';
    if(isNew)submitBtn.textContent=toggle.checked?'加入自选并纳入轮动':'加入自选';
  };
}
async function probe(symbol){
  const current=market,outer=$('#etf-detail'),ticket=++market.ticket;
  const known=S.assets.get(symbol);
  if(known)return;
  const revision=S.market.configRevision;
  market.focus=symbol;
  $$('.market-hit').forEach(el=>el.classList.toggle('selected',el.dataset.value===symbol));
  $('.discovery').classList.add('detail-mode');
  $('.dialog-error').hidden=true;
  const top=`<div class="sheet-top spread">${act('market-back',icon('prev',13)+'市场列表','','','back-all')}<strong>${esc(symbol)}</strong></div>`;
  outer.innerHTML=top+spinner('正在核验 ETF 和历史日线…');
  const stale=()=>S.modal!=='global'||!outer.isConnected||market!==current||market.ticket!==ticket;
  try{
    const {instrument:a}=await rpc('probe',{symbol});
    if(stale())return;
    if(S.assets.has(a.symbol)){
      outer.innerHTML=top+empty(a.symbol+' 已在自选中',act('select','查看行情','',a.symbol,'btn primary'));return;
    }
    edit={item:a,newItem:true,revision};
    const scale=a.quote_unit!==a.currency?esc(a.quote_unit)+' × 0.01 · ':'';
    outer.innerHTML=top+`<form class="stack market-sheet" data-form="market-edit"><div class="scroll sheet-scroll">
      <div class="sheet-info"><div class="spread"><div class="inline">${flag(a)}<b>${esc(a.symbol)}</b><span class="market-tag">ETF</span></div>
      <span class="verified">${icon('check',13)} 已核验</span></div>
      <p class="sheet-official" title="${esc(a.official)}">${esc(a.official)}</p>
      <div class="spread"><div class="sheet-price ${side(a.delta)}">${nPrice(a.last)} <small>${esc(a.currency)}</small> <em>${pct(a.delta,2,true)}</em></div>
      <span class="sheet-spark">${spark(a.spark,a.delta>=0?'#0DB494':'#FB5863','preview')}</span></div>
      <div class="sheet-meta">${esc(marketName(a))} · ${esc(a.exchange)} · ${scale}${a.date} 收盘</div>
      <div class="sheet-meta">${fmt(a.days,0)} 条日线 · ${esc(a.source)}</div></div>
      ${settings(a,true)}</div>
      <div class="sheet-controls">${submit('加入自选')}</div></form>`;
    bindOptions(true);
  }catch(e){
    if(!stale())outer.innerHTML=top+empty(e.message,act('market-probe','重新核验','',symbol,'btn tight'),'alert');
  }
}
export async function marketSubmit(action,values,api){
  if(action==='save-groups')return saveGroups(api);
  if(!edit||edit.item.symbol!==values.symbol)throw Error('请重新选择标的。');
  const isNew=edit.newItem,symbol=edit.item.symbol;
  const button=$('[data-form=market-edit] [type=submit]');
  const label=button.textContent;
  button.innerHTML='<i class="spin"></i>'+(isNew?'保存日线并对齐汇率…':'正在更新…');
  try{
    const p=await rpc(isNew?'enlist':'configure',{...values,revision:edit.revision});
    const same=button.isConnected;
    api.accept(p);
    if(same){
      api.closeLayer();
      S.symbol=symbol;S.page='desk';S.chartKind='price';S.inspector='quote';S.zoom='';S.mobilePane='';
      S.watch=values.group?'g:'+values.group:'all';remember('watch',S.watch);remember('symbol',symbol);
    }
    await api.updatePage();api.renderWatch(true);
    if(values.strategy&&values.check_premium)api.startTask('quotes').catch(e=>toast(e.message,'bad'));
  }finally{if(button.isConnected)button.textContent=label;}
}

function openGroups(v){
  const target=S.assets.has(v)?v:'',fromGroup=S.market.groups.findIndex(g=>groupKey(g)===(v.startsWith('g:')?v:S.watch));
  const records=structuredClone(S.market.groups);
  const active=Math.max(0,fromGroup);
  if(!records.length)records.push({name:'',symbols:target?[target]:[]});
  groups={target,records,active,revision:S.market.watchRevision,membership:!!target&&!!S.market.groups.length};
  shell(target?'自选分组 · '+target:'管理自选分组','folder',
    `<div class="groups-split"><div class="group-lists stack"><div class="group-heading spread"><b>我的分组</b>${ib('group-add','folderPlus','新建自选分组','','mini',16)}</div>
      <div class="group-enum scroll"></div>${act('group-add',icon('plus',14)+'新建分组','','','group-add')}</div>
      <section class="group-editor stack"></section></div>`,
    `<span class="caption">分组随微信账户同步，不改变轮动规则</span><span class="spacer"></span>${act('close','取消','','','btn')+submit('保存分组')}`,
    'groups-dialog','save-groups');
  drawGroups();
}
function drawGroups(){
  const g=groups,{records,active,target}=g,list=$('.group-enum'),editor=$('.group-editor');
  const a=records[active];
  $('.dialog-error').hidden=true;
  list.innerHTML=(target?act('group-membership',icon('folderPlus',15)+esc(target)+' 所属分组','','','member-mode'+(g.membership?' current':'')):'')+
    records.map((v,i)=>act('group-index',`${icon('grip',16)}<span class="truncate">${esc(v.name||'未命名分组')}</span><small>${v.symbols.length}</small>`,v.name||'未命名分组',i,'enum-entry'+(i===active&&!g.membership?' current':''))).join('');
  $$('.enum-entry',list).forEach((el,i)=>{
    el.draggable=true;
    el.ondragstart=e=>{e.dataTransfer.setData('text/plain',String(i));g.drag=i;};
    el.ondragover=e=>{e.preventDefault();el.classList.add('drop');};
    el.ondragleave=()=>el.classList.remove('drop');
    el.ondrop=e=>{e.preventDefault();el.classList.remove('drop');if(Number.isInteger(g.drag))moveGroup(g.drag,i);};
    el.ondragend=()=>{g.drag=null;};
  });
  if(g.membership&&records.length){
    editor.innerHTML=`<div class="group-heading spread"><b>将 ${esc(target)} 加入分组</b><small>可多选</small></div>
      <div class="scroll group-checks">${records.map((v,i)=>`<label><input type="checkbox" value="${i}" ${v.symbols.includes(target)?'checked':''}>${icon('folder',15)}<span class="truncate">${esc(v.name||'未命名分组')}</span><small>${v.symbols.length} 只</small></label>`).join('')}</div>`;
    $$('.group-checks input').forEach(el=>el.onchange=()=>{toggleMember(records[+el.value],target,el.checked);drawGroups();});return;
  }
  if(!a){
    editor.innerHTML=empty('暂无分组',act('group-add','新建分组','','','btn tight'),'folder');return;
  }
  editor.innerHTML=`<div class="group-heading spread">
    <input id="group-name" aria-label="分组名称" placeholder="分组名称，如 海外宽基" maxlength="18" value="${esc(a.name)}">
    <div class="inline group-buttons">${ib('group-up','arrowUp','分组上移','','mini')+ib('group-down','arrowDown','分组下移','','mini')+ib('group-remove','trash','移除分组，保留标的','','mini')}</div>
    </div><div class="group-filter spread"><input type="search" id="filter-group" aria-label="筛选自选标的" placeholder="按代码、名称或市场筛选">
    ${act('group-all','全选','','','back-all')+act('group-clear','清空','','','back-all')}</div>
    <div class="scroll group-checks">${S.market.assets.map(v=>`<label><input type="checkbox" value="${esc(v.symbol)}" ${a.symbols.includes(v.symbol)?'checked':''}>
      ${flag(v)}<b>${esc(v.symbol)}</b><span class="truncate">${esc(shortName(v))}</span></label>`).join('')}</div>`;
  $('[data-act=group-up]').disabled=active===0;$('[data-act=group-down]').disabled=active===records.length-1;
  const name=$('#group-name');
  name.oninput=()=>{a.name=name.value;$('.enum-entry.current .truncate').textContent=a.name||'未命名分组';};
  if(!a.name)name.focus();
  $$('.group-checks input').forEach(el=>el.onchange=()=>{
    toggleMember(a,el.value,el.checked);
    $('.enum-entry.current small').textContent=a.symbols.length;
  });
  $('#filter-group').oninput=e=>{
    const text=normalized(e.target.value);
    $$('.group-checks label').forEach(el=>{
      const v=S.assets.get($('input',el).value);
      el.hidden=!normalized([v.name,v.symbol,v.market,marketName(v)].join(' ')).includes(text);
    });
  };
}


function toggleMember(group,s,yes){
  if(yes&&!group.symbols.includes(s))group.symbols.push(s);
  if(!yes)group.symbols=group.symbols.filter(x=>x!==s);
}
function moveGroup(from,to){
  if(from===to||to<0||to>=groups.records.length)return;
  const g=groups.records.splice(from,1)[0];
  groups.records.splice(to,0,g);groups.active=to;groups.membership=false;groups.drag=null;drawGroups();
}
async function saveGroups(api){
  const g=groups;
  const hasBlank=g.records.findIndex(v=>!v.name.trim());
  if(hasBlank>=0){
    g.active=hasBlank;g.membership=false;drawGroups();$('#group-name').focus();throw Error('请填写分组名称。');
  }
  const p=await rpc('groups',{groups:g.records,revision:g.revision});
  Object.assign(S.market,p);
  if(S.modal==='groups'&&g===groups){
    api.closeLayer();
    const current=p.groups[g.active];
    if(!g.membership&&current){S.watch=groupKey(current);remember('watch',S.watch);}
    api.renderWatch(true);api.renderRisk();
    if(S.page==='desk'&&current?.symbols.length&&!g.membership&&!current.symbols.includes(S.symbol)){
      await api.selectSymbol(current.symbols[0]);
    }else if(S.page==='desk'&&S.chartKind==='grid')await api.renderChart();
  }
  toast('自选分组已保存。');
}
export async function marketAction(action,v,target,api){
  switch(action){
    case 'market-search':return searchOnline();
    case 'market-clear':$('#lookup').value='';$('#lookup').oninput();$('#lookup').focus();return;
    case 'market-category':
      market.category=v;market.focus='';
      if(!categories.some(([k])=>k===v)||target.closest('.market-guide')){
        $('#lookup').value='';market.query='';market.remote=null;market.pending=false;market.serial++;
      }
      renderHits();showMarkets();return;
    case 'market-probe':return probe(v);
    case 'market-back':market.focus='';showMarkets();$$('.market-hit.selected').forEach(el=>el.classList.remove('selected'));return;
    case 'group-add':
      if(groups.records.length>=80)throw Error('最多可创建 80 个分组。');
      groups.active=groups.records.push({name:'',symbols:groups.target?[groups.target]:[]})-1;
      groups.membership=false;drawGroups();$('.enum-entry.current')?.scrollIntoView({block:'nearest'});return;
    case 'group-index':groups.active=+v;groups.membership=false;drawGroups();return;
    case 'group-membership':groups.membership=true;drawGroups();return;
    case 'group-remove':groups.records.splice(groups.active,1);groups.active=Math.max(0,groups.active-1);drawGroups();return;
    case 'group-up':return moveGroup(groups.active,groups.active-1);
    case 'group-down':return moveGroup(groups.active,groups.active+1);
    case 'group-all':case 'group-clear':
      $$('.group-checks label:not([hidden]) input').forEach(el=>{el.checked=action==='group-all';el.onchange();});return;
  }
}
