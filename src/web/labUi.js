import {esc as h,icon} from './kit.js';
import {num,money,percent,sign,allInputs,vmGet,comparisons,methods,cadences,pages,periods,policies,active,jobNames,jobStates,sections,getName,previewList,fieldTitle,shapeDiff} from './labCore.js';
const b=(a,label,val='',cls='',disabled=false)=>`<button type="button" data-do="${h(a)}" data-v="${h(val)}" class="lx-btn ${cls}" ${disabled?'disabled':''}>${label}</button>`;
const mini=(a,ic,name,v='')=>`<button class="lx-ico" type="button" data-do="${a}" data-v="${h(v)}" aria-label="${h(name)}" title="${h(name)}">${icon(ic,15)}</button>`;
const label=(name,field,extra='')=>`<label class="lx-label"><span>${name}</span>${field}${extra}</label>`;
const input=(k,val='',placeholder='',type='text',attr='')=>`<input data-field="${h(k)}" aria-label="${h(placeholder||k)}" type="${type}" autocomplete="off" value="${h(val)}" placeholder="${h(placeholder)}" ${attr}>`;
const area=(k,val,placeholder)=>`<textarea data-field="${h(k)}" rows="3" aria-label="${h(placeholder)}" placeholder="${h(placeholder)}">${h(val)}</textarea>`;
const select=(k,val,opts,attr='')=>`<select data-field="${h(k)}" aria-label="${h(k)}" ${attr}>${opts.map(([key,text])=>`<option value="${h(key)}" ${String(key)===String(val)?'selected':''}>${h(text)}</option>`).join('')}</select>`;
const check=(k,val,title)=>`<label class="lx-check"><input type="checkbox" data-field="${k}" ${val?'checked':''}><span>${title}</span></label>`;
const choose=(a,opts,on,cls='')=>`<div class="lx-seg ${cls}">${opts.map(([v,name])=>b(a,h(name),v,String(on)===String(v)?'is-on':'')).join('')}</div>`;
const stat=(label,value,cls='')=>`<div class="lx-stat"><small>${label}</small><strong class="${cls}">${value}</strong></div>`;
const pill=(text,cls='')=>`<span class="lx-tag ${cls}">${h(text)}</span>`;
const pair=(k,v,cls='')=>`<div class="lx-pair"><span>${k}</span><b class="${cls}">${v}</b></div>`;
const section=(name,right='')=>`<div class="lx-head"><h3>${name}</h3><span class="spacer"></span>${right}</div>`;
const blank=(title,msg='',action='')=>`<div class="lx-blank"><b>${title}</b>${msg?'<p>'+msg+'</p>':''}${action}</div>`;
const lines=(head,rows,empty='',cls='')=>`<div class="lx-tablebox"><table class="lx-table ${cls}"><thead><tr>${head.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>${rows.length?'':blank(empty||'暂无记录')}</div>`;
const tr=(values,cls='')=>`<tr class="${cls}">${values.map(x=>'<td>'+x+'</td>').join('')}</tr>`;
const note=(text,cls='')=>`<p class="lx-note ${cls}">${text}</p>`;
const up=v=>`<b class="${sign(v)}">${percent(v)}</b>`;
const arrow=v=>`<b class="${sign(v)}">${v>0?'▲ ':v<0?'▼ ':''}${num(v,3)}</b>`;
const tag=s=>pill(s.market||'—',s.market==='US'?'sky':s.market==='CN'?'warm':'violet');
const time=v=>h(String(v||'—').replace('T',' ').slice(0,19));
const compact=x=>x==null?'—':Math.abs(x)>1e8?num(x/1e8,2)+'亿':Math.abs(x)>1e4?num(x/1e4,1)+'万':num(x,0);
const tabs=[['orders','委托'],['fills','成交'],['positions','持仓'],['pnl','收益归因']];
const quoteOf=(m,s)=>m.stream.quotes?.[s]||{};
const direction=s=>s==='buy'?pill('买入','bull'):pill('卖出','bear');
const policyName=x=>getName(policies,x);
const short=x=>h(x?x.slice(0,8).toUpperCase():'—');
const smallCode=x=>`<code title="${h(x)}">${short(x)}</code>`;
const next=(key,value='',text='加载更多')=>b(key,text,value,'link full');
const fmtFacts=v=>typeof v==='number'?Number(v.toFixed(6)).toString():h(v??'依据不足');

function top(m){
 const a=m.auto;
 return `<header class="lx-top"><nav aria-label="量化工作台">${pages.map(([id,name,ic])=>
    b('tab',icon(ic,15)+name,id,id===m.tab?'active':'')).join('')}</nav>
   <span class="spacer"></span>${m.inReplay?pill('独立模拟资金','warm'):b('autoSettings',icon('bolt',14)+(m.stopUnknown?' 关闭未确认':a.enabled?' 自动 · '+h(a.title):' 自动交易'),a.strategyId||'etf','auto '+(a.enabled?'on':''))}
   ${!m.inReplay&&a.enabled?b('stop','关闭','','stop'):''}
   ${mini('sync','refresh','同步两端数据')}</header>`;
}
function funds(m){
 const r=m.replay,a=m.d.account;
 if(m.inReplay&&r.active)return `<div class="lx-funds">${stat('演练净值 USD',money(r.nav))}${stat('可用资金',money(r.availableUsdMicros/1e6,6))}
  ${stat('冻结',money(r.reservedUsdMicros/1e6,6))}${stat('已实现',money(r.realized,4),sign(r.realized))}${stat('费用',money(r.fees,6))}
  <span class="spacer"></span>${pill('独立账户 · '+short(r.sessionId),'warm')}</div>`;
 if(!a.active)return `<div class="lx-funds"><b>美元模拟账户</b><span>一次领取，双端共用</span><span class="spacer"></span>${b('claim','领取 $1,000','','primary')}</div>`;
 return `<div class="lx-funds">${stat('模拟净值 USD',money(a.equity))}${stat('可用资金',money(a.available,4))}${stat('委托冻结',money(a.reserved,4),a.reserved?'amber':'')}
  ${stat('持仓市值',money(a.marketValue))}${stat('累计盈亏',money(a.profit),sign(a.profit))}${stat('收益率',percent(a.ret),sign(a.ret))}
  <span class="spacer"></span><span class="lx-linked ${m.online?'':'amber'}"><i></i>${m.online?'双端同步':'等待重连'}</span></div>`;
}
function watch(m){
 const options=[['all','全部证券'],['fav','我的星标'],['held','我的持仓'],['stock','美股个股'],['etf','ETF'],...m.d.groups.map(g=>[g.groupId,g.name])]
 const rows=m.shown(),custom=m.d.groups.find(g=>g.groupId===m.boardGroup);
 return `<aside class="lx-box lx-watch">
   <div class="lx-head">${select('boardGroup',m.boardGroup,options)}
   ${custom?mini('editGroup','edit','编辑当前分组',custom.groupId):''}${mini('editGroup','folderPlus','新建混合自选分组')}</div>
   <div class="lx-search">${icon('search',14)}${input('search',m.search,'代码、名称或市场','search')}${m.search?mini('find','plus','验证并添加美股或 ETF'):''}</div>
   <div class="lx-wtitle"><span>证券 / ${rows.length}</span><span>原币价</span><span>涨跌幅</span></div>
   <div class="lx-scroll" data-scroll="symbols">${rows.map(s=>{
    const live=quoteOf(m,s.symbol),move=live.delta??s.move;
    return `<button class="lx-ticker ${s.symbol===m.selected?'selected':''}" type="button" data-do="select" data-v="${h(s.symbol)}">
     <span><strong>${tag(s)} ${h(s.symbol)}</strong><small>${h(s.name)}</small></span>
     <b class="${sign(move)}">${num(live.last??s.local,s.market==='US'?2:3)}</b><em class="${sign(move)}">${percent(move)}</em></button>`
   }).join('')||blank('暂无匹配证券','输入美股代码并按回车验证，或新建自选分组。',b('editGroup','新建分组','','link'))}</div>
   <div class="lx-foot">${m.stream.connected?'焦点优先 · '+(m.stream.unsubscribed||[]).length+' 只未订阅':'收盘参考 · 原币'}<span class="spacer"></span>${b('editGroup','管理分组',custom?.groupId||'','link')}</div></aside>`
}
function stock(m){
 const q=m.quote,s=m.stream,live=s.quotes?.[q.symbol],fresh=s.valid?.[q.symbol]?.fresh
 const value=live?.last??q.local,move=live?.delta??q.move
 return `<section class="lx-box lx-stock">
  <div class="lx-title"><div class="lx-name"><div>${tag(q)} <b>${h(q.symbol)}</b>${b('star',icon('star',15,m.d.favorites.includes(q.symbol)),q.symbol,m.d.favorites.includes(q.symbol)?'amber icon':'icon')}<span>${h(q.name)}</span></div>
   <small>${h(q.currency)}　${live?(fresh?'OpenD 实时':'OpenD 参考')+' · '+time(live.time):h(q.source)+' · '+h(q.day||'待同步')}　${h(q.market)} 当地</small></div>
   <div class="lx-price ${sign(move)}">${num(value,q.market==='US'?2:3)} <small>${percent(move)}</small></div></div>
  <div class="lx-set">${choose('period',periods,m.period,'period')}<span class="spacer"></span>
  ${b('grid',icon('grid',15)+(m.grid?' 单图':' 四图'),'',m.grid?'is-on':'')}${b('sheet',icon('clock',14)+' 提醒','alerts','quiet')}</div>
  <div class="lx-charts ${m.grid?'four':''}" data-plot="market"></div>
  <div class="lx-foot"><span>${h(s.connected?s.valid?.[q.symbol]?.reason||'富途 OpenD · 已连接':s.detail||'正在检查 OpenD')}</span>
   <span class="spacer"></span>${b('tab','数据覆盖','data','link')}</div>
 </section>`
}
function depth(m){
 const s=m.stream,book=s.book||{},ticks=s.ticks||[],issues=s.issues||{};
 const ladder=(rows,side)=>rows.map((x,i)=>({p:x[0],n:x[1],side,i:i+1}))
 const asks=ladder((book.asks||[]).slice(0,5),'卖').reverse(),bids=ladder((book.bids||[]).slice(0,5),'买')
 const all=asks.concat(bids),max=Math.max(1,...all.map(x=>x.n||0))
 return `<aside class="lx-box lx-depth">${section('五档盘口',pill(s.connected?'OpenD':'未连接',s.connected?'sky':''))}
   <div class="lx-ladder">${all.length?all.map(x=>`<div class="lx-level ${x.side==='卖'?'neg':'pos'}"><span>${x.side}${x.i}</span><b>${num(x.p,3)}</b><em style="--q:${Math.round(100*x.n/max)}%">${compact(x.n)}</em></div>`).join(''):
    blank('暂无深度',h(issues.ORDER_BOOK||'登录 OpenD 并开通对应市场深度权限'))}</div>
   <small class="lx-small">${time(book.askAt||book.bidAt)} · 富途</small>
   ${section('逐笔成交',pill(ticks.length?ticks.length+' 笔':'待推送'))}
   <div class="lx-scroll" data-scroll="ticks">${ticks.length?ticks.slice(0,50).map(x=>`<div class="lx-print"><time>${h(x[0].slice(11,19))}</time><b class="${x[3]==='BUY'?'pos':x[3]==='SELL'?'neg':''}">${num(x[1],3)}</b><span>${compact(x[2])}</span></div>`).join(''):
     blank('暂无逐笔',h(issues.TICKER||'等待有权限的实时成交推送'))}</div></aside>`
}
export function ticket(m){
 const a=m.d.account,r=m.replay,q=m.quote,o=m.order,buy=o.side==='buy',p=m.position;
 const available=m.inReplay?r.availableUsdMicros/1e6:a.available;
 const holds=m.inReplay?r.orders:m.d.orders;
 const sellable=m.inReplay?Math.max(0,(p.qty||0)-(holds||[]).filter(x=>x.symbol===q.symbol).reduce((v,x)=>v+(x.frozenQty||0),0)):p.availableQty||0;
 const px=o.type==='limit'?+o.limit:+q.local,qty=+o.qty,usd=px*qty*q.rate*(o.type==='market'?(buy?1.0015:.9985):1)
 const ready=m.inReplay?r.active&&!r.readonly&&r.connected:a.active
 return `<section class="lx-box lx-ticket">${section(m.inReplay?'演练委托':'模拟下单',pill(m.inReplay?'演练':'模拟 · USD',m.inReplay?'warm':'sky'))}
   <div class="lx-pad lx-scroll" data-scroll="order">
   <div class="lx-line"><b>${h(q.symbol)}</b>${tag(q)}<span class="spacer"></span><small>${h(q.currency)}</small></div>
   ${choose('changeSide',[['buy','买入'],['sell','卖出']],o.side,'side '+o.side)}
   ${choose('changeType',[['limit','限价 DAY'],['market','市价']],o.type)}
   ${pair(buy?'可用资金':'可卖份额',buy?money(available,m.inReplay?6:4):num(sellable,3))}
   ${!m.inReplay?pair('账户参考 · '+h(q.day),num(q.local,q.market==='US'?2:3)):''}
   ${o.type==='limit'?label('限价 · '+h(q.currency),input('order.limit',o.limit,'输入原币限价','text','inputmode="decimal"')):pair('参考价',num(q.local,4))}
   ${label('数量 · 股 / 份',input('order.qty',o.qty,'最小 '+(q.step||1)/1000,'text','inputmode="decimal"'))}
   ${pair('预估费用',money(usd>0?usd*.0008:null,4))}
   ${pair(buy?'预计占用':'预计到账',money(usd>0?usd*(buy?1.0008:.9992):null,4))}
   ${note(m.inReplay?'按后续有效事件模拟成交。':o.type==='limit'?'当日有效，需有效 OpenD 新报价。':m.auto.enabled&&m.auto.execution==='live'?'仅使用有效盘中报价。':'按标注日期的收盘价模拟。')}
   </div><div class="lx-fixed">${!m.inReplay&&!a.active?b('claim','领取 $1,000','','primary full'):b('previewOrder','预览'+(buy?'买入':'卖出'),'',(buy?'buy':'sell')+' full',!ready||!m.online||!q.price||m.busy)}</div></section>`
}

function ordersTable(m,rows,shortMode=false){
 const head=['证券','方向','委托类型','数量','成交 / 剩余','冻结 USD / 股','状态','操作']
 if(!shortMode)head.splice(0,0,'订单号','交易日')
 return lines(head,rows.map(o=>{
  const x=[b('orderDetail',h(o.symbol),o.orderId,'link'),direction(o.side),o.type==='limit'?h(o.limit)+' '+h(o.currency):'市价',
   num(o.qty,3),num(o.filledQty,3)+' / '+num(o.remaining/1000,3),
   o.side==='buy'?money(o.frozenMicros/1e6,4):num(o.frozenQty,3),
   pill(o.status,['open','partial'].includes(o.state)?'warm':''),
   (['open','partial'].includes(o.state)?b('cancel','撤余量',o.orderId,'danger small'):b('orderDetail','详情',o.orderId,'link'))]
  if(!shortMode)x.unshift(smallCode(o.orderId),h(o.day))
  return tr(x)
 }),'暂无委托 · 确认下单后在这里查看或撤销未成交部分')
}
function fillsTable(m,rows){
 return lines(['时间 / 市场','证券','方向','股数','原币参考','美元成交价','费用','滑点','实现盈亏','来源 / 版本','订单'],
 rows.map(f=>tr([time(f.quoteAt||f.day),h(f.symbol),direction(f.side),num(f.qty,3),num(f.raw,4)+' '+h(f.currency),
 money(f.price,4),money(f.fee,6),money(f.slip,6),money(f.realized,4),
 h(f.automatic?(f.source||'量化')+' · v'+(f.strategyVersion||0):f.origin),b('orderDetail',short(f.orderId),f.orderId,'link')])),
 '暂无模拟成交')
}
function ledger(m,small=false){
 const a=m.d.account,tab=m.historySection,f=m.eventFilter
 let html=''
 if(tab==='positions')html=lines(['证券','持有','可卖','冻结','美元成本','市值','持仓盈亏','收益率','操作'],
  a.positions.map(s=>tr([h(s.symbol),num(s.qty,3),num(s.availableQty,3),num(s.reservedQty,3),money(s.avg,4),money(s.marketValue),
   money(s.pnl,4),up(s.ret),b('trade','交易',s.symbol,'link')])),'暂无持仓')
 if(tab==='pnl'){
  const p=m.d.pnl
  html=`<div class="lx-strip">${stat('已实现',money(a.realized,4),sign(a.realized))}${stat('持仓浮盈',money(a.unrealized,4),sign(a.unrealized))}
   ${stat('累计分红',money(a.dividends,4))}${stat('累计费用',money(a.fees,4))}${stat('累计滑点',money(a.slip,4))}${stat('账本差额',h(p.differenceMicros??'—')+' 微美元')}</div>`+
   lines(['执行来源','成交次数','已实现 USD','其中汇兑 USD','费用 USD','滑点 USD'],(p.items||[]).map(t=>tr([h(t.name),t.trades,money(t.realized,6),t.fxMissing?'依据不足':money(t.fx,6),money(t.fees,6),money(t.slip,6)])))+
   note('按卖出执行来源归因。汇兑按卖出时汇率重估原币买入金额，已计入盈亏。买入费用记入平均成本，成交价已含滑点。')+
   lines(['账务日','账户净值 USD'],(a.curve||[]).slice(-30).reverse().map(t=>tr([h(t[0]),money(t[1],6)])))
 }
 if(['orders','fills'].includes(tab)){
  html=(small?'':`<div class="lx-filter">${input('eventFilter.symbol',f.symbol,'证券代码')}${input('eventFilter.day',f.day,'交易日','date')}
   ${select('eventFilter.source',f.source,[['','全部来源'],['manual','手动'],['auto','量化']])}
   ${input('eventFilter.orderId',f.orderId,'订单号')}${b('orderHistory','查询','','primary')}</div>`)+
   (tab==='orders'?ordersTable(m,m.orderRows,small):fillsTable(m,m.orderRows))+
   (!small&&(m.hasMore||!m.hasFilter&&m.orderRows.length>=(tab==='orders'?40:30))?next('orderHistory',m.hasFilter?'more':'','继续查看'):'')
 }
 return `<section class="lx-box lx-ledger">${section(choose('orderSection',tabs,tab,'flat'),small?b('tab','全部记录 ›','orders','link'):b('tab','打开交易台','board','link'))}
  <div class="lx-scroll" data-scroll="book">${html}</div></section>`
}
function account(m){
 const a=m.d.account,auto=m.auto
 return `<div class="lx-account">${funds(m)}
 <main class="lx-accountmain">${ledger(m)}<aside class="lx-box lx-scroll" data-scroll="account">
 ${section('自动交易',pill(m.stopUnknown?'未确认':auto.enabled?'已授权':'已关闭',auto.enabled?'bull':''))}
 <div class="lx-pad">${pair('运行版本',h(auto.title||'未选择')+(auto.version?' · v'+auto.version:''))}
 ${pair('接管模式',auto.enabled?policyName(auto.policy):'待授权')}${pair('授权代次',auto.epoch||0)}
 ${pair('调仓间隔',auto.execution==='live'?auto.minutes+' 分钟':auto.interval+' 交易日')}
 ${pair('上次检查',time(auto.updated))}${pair('下次检查',auto.enabled?(auto.retryAt?time(auto.retryAt):auto.execution==='live'?'下一有效报价':'下一有效收盘'):'已关闭')}
 ${note(h(auto.message||'授权关闭')+(auto.enabled&&auto.execution==='live'?' · 需保持 OpenD 登录':''))}
 ${b('autoSettings',auto.enabled?'切换版本与接管方式':'授权设置',auto.strategyId||'etf','full primary')}
 ${auto.enabled?b('stop','关闭自动交易','','full danger'):''}</div>
 ${section('资金流水',pill('USD'))}<div class="lx-pad">${a.history.map(x=>`<div class="lx-event"><div>${h(x.symbol||x.label)} · ${h(x.label)}<b class="${sign(x.delta)}">${money(x.delta,4)}</b></div><small>${time(x.time)}　${h(x.origin)}</small></div>`).join('')||blank('暂无资金流水')}</div>
 </aside></main></div>`
}
function candidateTable(list,which,compact=false){
 const heads=compact?['证券','结果','目标权重']:['证券','排名','得分 / 缓冲后','结果','权重','执行情况','原因']
 return lines(heads,list.map((x,i)=>{
  let result=pill(x.result,x.weight?'bull':/退出|拦截|止损|超限/.test(x.result)?'bear':'')
  const sym=b('candidate',h(x.symbol),which+':'+i,'link')
  return tr(compact?[sym,result,x.weight?percent(x.weight):'—']:
   [sym,x.rank||'—',num(x.score,3)+' / '+num(x.adjusted,3),result,x.weight?percent(x.weight):'—',
    h(x.execution||'未下单'),`<span class="lx-reason" title="${h(x.reason)}">${h(x.reason)}</span>`])
 }),'本轮没有候选记录')
}
function editor(m){
 const r=m.r,d=m.edited,fields=Object.entries(m.schema.fields).map(([k,v])=>[k,v[0]])
 const groups=m.d.groups.map(g=>[g.groupId,g.name+' · '+g.members.length+' 只'])
 const trial=m.trial,chosen=m.binding!=='fixed'
 const conditions=m.conditions.map((c,i)=>{
  const k='conditions.'+i+'.',unit=m.schema.fields[c.field][1]
  const refs=fields.filter(x=>m.schema.fields[x[0]][1]===unit)
  return `<div class="lx-condition"><em>${i+1}</em>${select(k+'field',c.field,fields)}
   ${select(k+'op',c.op,comparisons)}${select(k+'kind',c.kind,[['number','数值'],['ref','指标']])}
   ${c.kind==='ref'?select(k+'ref',c.ref,[['','选择指标'],...refs]):input(k+'value',c.value,unit,'number','step="any"')}
   <small>${h(unit)}</small><span>${b('ruleUp','↑',i,'icon',i===0)}${b('ruleDown','↓',i,'icon',i===m.conditions.length-1)}${mini('dropRule','trash','删除条件',i)}</span></div>`
 }).join('')
 const limits=allInputs.filter(([k])=>k!=='allocate.stocksBp'||r.template==='mixed').map(([k,labelName,unit,scale])=>{
   const v=vmGet(r,k)
   return label(labelName+' · '+unit,input('r.'+k,v===''?'':Number(v)/scale,labelName,'number','step="any" data-scale="'+scale+'"'))
 }).join('')
 return `<div class="lx-editor">
  <aside class="lx-box lx-scroll" data-scroll="recipes">${section('策略模板',pill('4'))}
   ${m.schema.templates.map((x,i)=>b('template',`<i>0${i+1}</i><span>${h(x.name)}<small>${x.rules.pool.members.length} 只 · ${h(x.rules.currency)} 信号</small></span>`,x.rules.template,
    'recipe '+(!d.strategyId&&x.rules.template===r.template?'chosen':''))).join('')}
   ${section('我的策略',pill(m.d.strategies.length))}
   ${m.d.strategies.map(x=>b('edit',icon('layers',16)+`<span>${h(x.name)}<small>修订 ${x.revision} · ${x.latest?'v'+x.latest:'草稿'}</small></span>`,x.strategyId,'recipe '+(d.strategyId===x.strategyId?'chosen':''))).join('')||blank('尚无个人策略','选择模板，修改条件后保存草稿。')}
  </aside>
  <section class="lx-box lx-builder">
   <div class="lx-head">${input('name',m.name,'策略名称','text','maxlength="40"')}${pill(m.changed?'未保存':d.strategyId?'修订 '+d.revision:'新草稿',m.changed?'warm':'')}
   <span class="spacer"></span>${b('copy','另存')+b('save','保存草稿','','outline')+b('publish','发布版本','','primary')}</div>
   <div class="lx-scroll" data-scroll="builder">
    <section class="lx-block">${section('01　候选名单',b('editGroup','管理分组','','link'))}
    <div class="lx-row">${select('binding',m.binding,[['fixed','固定名单'],...groups.map(([k,n])=>[k,'跟随 · '+n])])}
    ${chosen?b('freeze','锁定为固定名单',m.binding,'outline'):pill('默认固定 · '+r.currency+' 信号','sky')}</div>
    ${chosen?note('下一轮读取分组版本。删除分组后只保留持仓保护。'):area('fixed',m.fixed,'证券代码，逗号或空格分隔')}</section>
    <section class="lx-block">${section('02　买入条件',b('addRule',icon('plus',14)+' 添加条件','','link',m.advanced))}
    <div class="lx-row">${check('r.baseFilter',r.baseFilter,'保留模板基础筛选')}<span class="spacer"></span>
    ${select('logic',m.logic,[['all','全部满足'],['any','任一满足']])}</div>
    ${m.advanced?note('此版本含多层条件组，原有条件组将完整保留。','amber'):conditions||note('当前没有附加条件。可比较指标、数值或百分比。')}
    </section>
    <section class="lx-block">${section('03　排序与配仓',pill('同源互斥 · 持仓缓冲 10%'))}
    <div class="lx-form three">${label('排序指标',select('r.rank.field',r.rank.field,fields.filter(x=>m.schema.rank.includes(x[0]))))}
     ${label('方向',select('r.rank.order',r.rank.order,[['desc','从高到低'],['asc','从低到高']]))}
     ${label('配仓方式',select('r.allocate.method',r.allocate.method,methods))}</div></section>
    <section class="lx-block">${section('04　参数与保护',pill('禁止融资 · 禁止卖空'))}<div class="lx-form three">${limits}</div></section>
    <section class="lx-block">${section('05　调仓时钟')}
     <div class="lx-form three">${label('执行方式',select('r.schedule.execution',r.schedule.execution,[['close','收盘'],['live','盘中 OpenD']]))}
     ${label('收盘周期',select('r.schedule.interval',r.schedule.interval,[1,5,20].map(x=>[x,x+' 交易日'])))}
     ${label('盘中周期',select('r.schedule.minutes',r.schedule.minutes,[5,15,30].map(x=>[x,x+' 分钟'])))}</div></section>
   </div>
   <div class="lx-fixed lx-row">${b('testDraft','以当前条件回测','','outline')}<span class="spacer"></span>${b('preview',icon('play',13)+' 试算候选','','primary')}</div>
  </section>
  <aside class="lx-box lx-side lx-scroll" data-scroll="preview">${section('试算结果',pill('不写入账户','sky'))}
  ${trial?`<div class="lx-pad">${pair('候选 / 入选',trial.candidates.length+' / '+trial.targets.length)}
    ${pair('现金权重',percent(trial.cashWeight))}${pair('预估费用 / 滑点',money(trial.fees,4)+' / '+money(trial.slip,4))}
    ${note(h(trial.notes.join(' · ')))}</div><div class="lx-candidates">${candidateTable(trial.candidates,'trial',true)}</div>`:
    blank('等待试算','按当前条件检查完整名单，点击候选可查看各项实测值。',b('preview','试算候选','','outline'))}
  ${section('版本与授权',pill(d.latest?'v'+d.latest:'未发布'))}
  <div class="lx-pad">${d.latest?`<div class="lx-row">${select('compareBase',m.compareBase,Array.from({length:d.latest},(_,i)=>[d.latest-i,'v'+(d.latest-i)]))}${b('compare','与当前比较','','outline')}</div>
    ${b('historyVersion','以所选版本另建草稿',m.compareBase,'link')}`:''}
    ${note('草稿和发布均不改变当前授权。只有确认启用才会自动交易。')}
    ${b('autoSettings',d.latest?'授权已发布版本 v'+d.latest:'管理自动交易',d.latest?d.strategyId:m.auto.strategyId||r.template,'full primary')}
    ${m.auto.enabled?note(h(m.auto.title)+' · '+policyName(m.auto.policy)+' · '+h(m.auto.message)):''}</div>
  </aside></div>`
}

function progress(j){
 if(!j)return ''
 const ready=active(j)
 return `<div class="lx-job"><div class="lx-line"><b>${jobNames[j.type]}</b>${pill(jobStates[j.status],j.status==='failed'?'bear':'sky')}
  <span class="spacer"></span>${ready?b('jobCancel','取消',j.jobId,'danger small'):j.status==='failed'||j.status==='cancelled'?b('jobRetry','重试',j.jobId,'link'):''}
  </div><progress value="${j.progress}" max="100"></progress>
  <small>${h(j.message)}${j.count?' · '+j.count.toLocaleString()+' 条':''}</small>
  ${j.coverage?note(j.coverage.count.toLocaleString()+' 条 · '+h(j.coverage.start)+' 至 '+h(j.coverage.end)):''}</div>`
}
function jobs(m){
 return section('近期任务',pill(m.jobs.length))+
 m.jobs.slice(0,15).map(j=>b('job',`<span>${jobNames[j.type]} · ${h(j.period||'数据')}<small>${new Date(j.created*1000).toLocaleString('zh-CN',{hour12:false})}</small></span>
   ${pill(jobStates[j.status],j.status==='done'?'bull':j.status==='failed'?'bear':'')}`,j.jobId,'recipe')).join('')
}
function report(m){
 const x=m.report
 if(!x)return blank('选择可比较的研究区间','日线支持四个模板同场比较。分钟研究按各交易所时钟连续推进，预热与缺口会在执行前核对。',
    b('testExample','填入日线共同区间','daily','outline')+(m.d.sample.ready?b('testExample','填入真实分钟样本','minute','primary'):''))
 const r=x.results[m.reportIndex],v=r.metrics,sec=m.reportSection
 let table=''
 if(sec==='trades')table=lines(['成交时间','证券','方向','股数','成交 USD','费用','滑点','原因',''],m.lines.map(t=>tr([
   time(t.time),h(t.symbol),direction(t.side),num(t.qty,3),num(t.price,5),num(t.fee,6),num(t.slip,6),h(t.why),x.period==='1m'?b('playHistory','回放',t.day,'link'):''])))
 if(sec==='orders')table=lines(['委托','证券','方向','信号日','最早交易日','委托 / 成交','状态'],m.lines.map(o=>tr([o.orderId,h(o.symbol),direction(o.side),h(o.signalDay),h(o.day),num(o.qty,3)+' / '+num(o.filled,3),h(o.state)])))
 if(sec==='decisions')table=lines(['轮次','日期','动作','名单编号','候选','净值','依据'],m.lines.map(t=>tr([t.id,h(t.day),t.kind==='rotation'?'调仓':'保护',smallCode(t.poolId),t.count,money(t.nav),t.count?b('reportDetails','查看候选',t.id,'link'):'无持仓'])))
 if(sec==='risks')table=lines(['日期','标的 / 组合','风险事件','保护线',''],m.lines.map(t=>tr([h(t.day),h(t.symbol),h(t.reason),num(t.stop,4),x.period==='1m'?b('playHistory','回放',t.day,'link'):''])))
 if(sec==='curve'||sec==='intraday')table=lines(['时间 · UTC','净值','回撤','可用','持仓数','基准'],m.lines.map(t=>tr([new Date(t.ts*1000).toISOString().slice(0,19).replace('T',' '),money(t.nav,6),percent(-t.drawdown),money(t.cash),t.positions??'—',money(t.benchmark)])))
 return `<div class="lx-report">${section(h(x.start)+' — '+h(x.end),pill(x.count.toLocaleString()+' 根 · '+(x.period==='1m'?'连续分钟':'日线')+' · USD','sky')+b('sheet','数据版本','manifest','link'))}
 ${lines(['策略 / 版本','累计收益','年化','最大回撤','换手','成交','费用','期末 USD'],x.results.map((z,i)=>tr([
  b('reportIndex',h(z.name)+(z.version?' · v'+z.version:''),i,'link')+(!z.comparable?pill('受限','warm'):''),up(z.metrics.totalReturn),
  up(z.metrics.annual),percent(-z.metrics.maxDrawdown),percent(z.metrics.turnover,1),z.metrics.trades,money(z.metrics.fees,3),money(z.metrics.final,4)],i===m.reportIndex?'selected':'')))}
 <div class="lx-pad">${note('当前名单回看历史。年化按 365.25 日复利，短区间外推波动大。换手采用成交总额除以平均净值。')}
 <div class="lx-line"><b>${h(r.name)}</b>${pill('基准 '+h(x.benchmark)+' '+percent(v.benchmark))}<span class="spacer"></span>
  ${pill('滑点 '+money(v.slip,4)+' · 风控 '+v.riskEvents+' 次')}${x.period==='1m'?b('playHistory','回放本段','','primary'):''}</div>
 <div class="lx-equity" data-plot="nav"></div>
 <div class="lx-months">${v.monthly.map(x=>`<div style="background:rgba(${x.change>=0?'8,153,129':'242,54,69'},${.14+Math.min(.62,Math.abs(x.change)*6)})">${h(x.month)} <b>${percent(x.change)}</b></div>`).join('')}</div>
 ${x.limitations.map(t=>note(h(t),t.includes('QDII')?'amber':'')).join('')}</div>
 ${section(choose('reportSection',sections.filter(x=>x[0]!=='intraday'||m.report.period==='1m'),sec,'flat'))}
 ${table}${m.reportNext?next('reportMore'):''}</div>`
}
function research(m){
 const p=m.test,minute=p.period==='1m'
 const scopes=[['all','四个模板比较'],['us','美股三模板比较'],['current','工坊当前条件'],['simple','示例 · 两组等权'],...m.historyChoices,...m.choices]
 return `<div class="lx-research">
 <aside class="lx-box lx-scroll" data-scroll="research">${section('研究条件',pill('独立资金'))}
  <div class="lx-pad">${choose('resolution',[['1d','日线全面回测'],['1m','连续分钟']],p.period)}
   <div class="lx-row">${b('testExample','日线共同区间','daily','link')}${b('testExample','真实分钟样本','minute','link')}</div>
   ${label('选择策略',select('test.scope',p.scope,scopes))}
   ${!minute&&m.d.ranges.missingDaily?.length?note('跨市场模板尚缺 '+m.d.ranges.missingDaily.length+' 项日线或汇率。可先运行美股三模板。','amber')+b('dailySetup','填入待补日线与汇率清单','','link'):''}
   ${p.scope==='simple'?note('仅试算股基与全球 ETF 等权，不启用模板趋势筛选，保留账户风控。','amber'):''}
   ${label('指定名单'+(minute?' · 必填':' · 留空使用完整名单'),area('test.symbols',p.symbols,'AAPL, QQQ, 510300.SH'))}
   ${minute?check('test.sample',p.sample,'使用已核实的公共样本'):choose('testRange',[[1,'近 1 年'],[3,'近 3 年'],[5,'近 5 年']],'')}
   ${label('开始日',input('test.start',p.start,'开始日','date'))}${label('结束日',input('test.end',p.end,'结束日','date'))}
   <div class="lx-form">${label('本金 USD',input('test.capital',p.capital,'美元本金','number'))}${label('基准',input('test.benchmark',p.benchmark,'SPY'))}
    ${label(minute?'检查间隔':'调仓周期',minute?select('test.minutes',p.minutes,[5,15,30].map(x=>[x,x+' 分钟'])):select('test.cadence',p.cadence,cadences))}
    ${label('最大参与率 %',input('test.participation',p.participation,'1','number'))}</div>
   ${note('费用 0.08% · 单边滑点 0.15% · 信号后的下一有效开盘价')}
   <div class="lx-row">${b('researchCheck','检查覆盖','','outline')}${b('researchStart','运行回测','','primary full')}</div>
   ${progress(m.job)}
   ${m.job?.status==='failed'?b('tab','前往行情数据补齐 ›','data','link'):''}</div>
   ${jobs(m)}
 </aside>
 <section class="lx-box lx-scroll" data-scroll="report">${report(m)}</section></div>`
}
function audit(m){
 const f=m.auditFilter,sel=m.selectedRound,r=sel?.decision
 if(sel)return `<section class="lx-box lx-scroll" data-scroll="round">${section(b('auditBack','‹ 返回复盘','','link')+'　'+h(r.day)+'　'+h(r.trigger||r.kind),smallCode(r.id))}
  <div class="lx-strip">${stat('策略',h(r.source||r.strategy))}${stat('版本',r.version?'v'+r.version:'模板')}${stat('名单',smallCode(r.pool?.poolId))}
  ${stat('候选 / 入选',r.count+' / '+r.selected)}${stat('委托',sel.orders.length)}${stat('交易前现金',money(r.cashBefore))}${stat('交易后现金',money(r.cashAfter))}</div>
  <div class="lx-pad">${note((r.notes||[]).map(h).join(' · ')||'单击证券代码查看当时行情和逐项条件。')}</div>
  ${candidateTable(m.roundRows,'audit')}${m.roundNext?next('roundMore'):''}${section('关联委托')}${ordersTable(m,sel.orders)}
  </section>`
 const filters=`<div class="lx-filter">${input('auditFilter.day',f.day,'日期','date')}${input('auditFilter.symbol',f.symbol,'标的代码')}
  ${select('auditFilter.strategyId',f.strategyId,[['','所有策略'],...m.choices])}${input('auditFilter.version',f.version,'版本','number','min="0"')}
  ${input('auditFilter.result',f.result,'结果，如入选')+input('auditFilter.decisionId',f.decisionId,'轮次编号')+b('audit','查询','','primary')}</div>`
 const rows=m.auditCandidate?lines(['证券','行情日','结果','权重','执行','原因','轮次'],m.auditRows.map(x=>tr([
    h(x.symbol),h(x.day),h(x.result),percent(x.weight),h(x.execution||'当时未记录'),h(x.reason),b('round',short(x.decisionId),x.decisionId,'link')]))):
  lines(['检查日','策略','版本','动作','名单编号','候选','入选','执行时间','轮次'],m.auditRows.map(x=>tr([h(x.day),h(x.source||x.strategy),
   x.version?'v'+x.version:'模板',h(x.trigger||x.kind),smallCode(x.pool?.poolId),x.count,x.selected,time(x.time),b('round',short(x.id),x.id,'link')])),
  '还没有决策记录 · 执行模拟调仓后可查看每轮完整候选')
 return `<section class="lx-box lx-scroll" data-scroll="audit">${section('决策中心',pill('完整名单 · 含未成交')+b('tab','查看委托','orders','link'))}
 ${filters}${rows}${m.auditNext?next('audit','more'):''}</section>`
}

function dataPage(m){
 const s=m.syncSpec,f=m.importSpec,x=m.d.sample
 return `<div class="lx-data">
 <aside class="lx-box lx-scroll" data-scroll="providers">
 ${section('增量更新',pill('优先免费来源','sky'))}
 <div class="lx-pad">${label('证券与汇率',area('syncSpec.symbols',s.symbols,'代码或货币对'))}
 ${label('来源',select('syncSpec.source',s.source,[['free','免费 · 自动选择'],['yahoo','Yahoo Finance'],['sina','新浪财经'],['opend','富途 OpenD · 需权限']]))}
 ${label('周期',select('syncSpec.period',s.period,[['both','日线 + 分钟'],['1d','日线'],['1m','分钟']]))}
 ${label('起始日',input('syncSpec.start',s.start,'起始日','date'))}${label('结束日',input('syncSpec.end',s.end,'结束日','date'))}
 ${check('syncSpec.replace',s.replace,'允许切换来源并保留旧版本')+b('marketSync','补齐历史数据','','primary full')}
 ${progress(m.job)}${m.job?.errors?.map(e=>note(h(e.symbol)+' · '+h(e.message),'amber')).join('')||''}</div>${jobs(m)}</aside>
 <section class="lx-box lx-scroll" data-scroll="coverage">
 ${section('行情覆盖',b('sync','刷新','','link'))}
 <div class="lx-sample"><div><b>真实历史样本</b> ${pill(x.ready?'已校验':'待准备',x.ready?'bull':'warm')}
  <p>${x.ready?h(x.start)+' 至 '+h(x.end)+'　'+h(x.symbols.join(' / '))+'　'+h(x.sources.join(' · ')):h(x.message)}</p></div>
  <span class="spacer"></span>${x.ready?b('tab','进入演练','replay','primary'):b('samplePrepare','准备真实样本','','primary')}</div>
 ${lines(['证券','周期','来源','起始','截止','记录','缺口','时区','版本'],m.archives.map(x=>tr([h(x.symbol),h(x.period),h(x.provider),h(x.start),h(x.end),x.rows,
   pill(x.gaps||'完整',x.gaps?'warm':'bull'),h(x.zone),smallCode(x.id)])),'还没有个人历史归档。可从左侧增量更新，或在下方导入。')}
 ${section('导入本地文件',pill('CSV / Parquet · 32 MB'))}
 <div class="lx-pad">${note('提供 timestamp（或 date）、open、high、low、close、volume。可选 adj、split、dividend、premium、suspended。溢价用小数表示。')}
  <div class="lx-form three">${label('证券代码',input('importSpec.symbol',f.symbol,'QQQ'))+label('周期',select('importSpec.period',f.period,[['1m','分钟'],['1d','日线']]))}
   ${label('文件时区',select('importSpec.zone',f.zone,['America/New_York','Asia/Shanghai','Asia/Hong_Kong','UTC'].map(x=>[x,x])))}
   ${label('时间标签',select('importSpec.label',f.label,[['start','区间开始'],['end','区间结束']]))}
   ${label('价格口径',select('importSpec.adjust',f.adjust,[['raw','原始价格'],['adjusted','已复权']]))}
   ${label('文件',`<input id="lx-file" type="file" accept=".csv,.parquet" aria-label="选择本地文件">`)}</div>
   <div class="lx-line">${m.uploadId?pill('上传 '+m.uploadPercent+'%')+h(m.uploadName||'')+b('verifyFile','再次校验','','outline'):''}</div>
   ${note('时间冲突、未完成行情或市场不匹配时保留已有版本。导入只用于研究和回放。')}</div>
 </section></div>`
}
function scenes(m){
 const r=m.replay,s=m.d.sample
 if(m.replayInputs?.report){
  const p=m.replayInputs
  return pair('策略',h(p.name))+pair('历史区间',h(p.start)+' 至 '+h(p.end))+note(h(p.symbols.join(' / ')))+
   note('沿用报告的策略、名单、行情版本和成交参与率。演练使用独立示例资金，自动交易默认关闭。')+
   b('start','从历史开盘开始','history','primary full')
 }
 return `<div class="lx-pad">${label('演练策略',select('replayChoice',m.replayChoice,m.choices))}
 ${label('内置场景',select('scenario',m.scenario,[['touch','触价分笔 · 断线与止损'],['drawdown','组合回撤 · 急跌清仓']]))}
 ${b('start',r.active?'重开内置场景':'启动离线演练','builtin','primary full')}
 ${note('示例现金 $1,000。挂 4 股 QQQ，限价 50 美元，单步推进后核对分笔成交。')}
 <div class="lx-divider"></div><b>真实历史回放</b>
 ${note(m.replayInputs?h(m.replayInputs.start)+' 至 '+h(m.replayInputs.end):s.ready?h(s.start)+' 至 '+h(s.end)+' · '+h(s.symbols.join(' / ')):'尚无可用的历史样本')}
 ${s.ready||m.replayInputs?b('start','从历史开盘开始','history','outline full'):b('tab','准备样本','data','outline full')}
 ${note('仅显示已经发生的事件。休市间隔压缩为一分钟。重开会把上一场景归档为只读。')}
 </div>`
}
function replayPage(m){
 const r=m.replay
 if(!r.active)return `<div class="lx-before"><section class="lx-box">${section('新建演练',pill('独立账户','warm'))}${scenes(m)}</section>
 <section class="lx-box lx-guide">${icon('play',38)}<h2>先用一笔限价单练习</h2><p>体验部分成交、撤单和盘中风控。两个终端共用演练进度，日常账户保持不变。</p>
 <ol><li><b>01</b>启动离线演练，打开限价单预览</li><li><b>02</b>单步推进，核对剩余冻结并撤单</li><li><b>03</b>开启持仓保护，观察首次触发和反弹</li></ol></section></div>`
 const ro=r.readonly
 return `<div class="lx-replay">
  <section class="lx-clock"><span>${pill(r.source==='builtin'?'内置模拟':'真实历史','warm')} <b>${new Date(r.clock*1000).toISOString().slice(0,19).replace('T',' ')} UTC</b>
   <small>${r.cursor+1} / ${r.length}</small></span>
   ${ro?pill(r.status==='ended'?'已结束':'已归档'):(b(r.status==='playing'?'pause':'play',r.status==='playing'?'暂停':icon('play',12)+' 继续','','primary')+
    b('step','下一个事件','1','outline')+b('step','+20','20')+choose('speed',[1,5,20,60].map(x=>[x,x+'×']),r.speed))}
   <span class="spacer"></span>${m.past?b('current','回到当前场景','','link'):''}${b('sessions','历史')+b('sheet','重开','scenes','outline')}
  </section>${funds(m)}
  <div class="lx-rbody">
   <div class="lx-box lx-rchart"><div class="lx-head">${choose('select',r.symbols.map(s=>[s,s]),m.symbol,'flat')}<span class="spacer"></span>
    <b>${num(m.quote.local,4)} ${h(m.quote.currency)}</b></div>
    <div class="lx-charts" data-plot="replay"></div>
    <div class="lx-foot">${pill(!r.connected?'断线':r.status==='playing'?'播放中':'已暂停',!r.connected?'bear':'warm')} ${h(r.message)}</div></div>
   <aside class="lx-box lx-scroll" data-scroll="events">${section('演练风控',pill(r.auto==='off'?'已关闭':r.auto==='protect'?'仅保护':'自动调仓',r.auto==='off'?'':'bull'))}
    <div class="lx-pad">${pair('策略',h(r.name))}
     ${select('replayPolicy',m.replayPolicy||r.policy,policies)}
     ${note('风控优先可撤冲突余单。手动优先仅使用可用份额。量化接管可撤冲突挂单。')}
     ${ro?'':r.auto==='off'?b('replayAuto','开启持仓保护','protect','full outline')+b('replayAuto','开启自动调仓','strategy','full primary'):b('replayAuto','关闭演练自动交易','off','danger full')}</div>
    ${section('事件记录',pill('UTC'))}<div class="lx-pad">${r.logs.map(x=>`<div class="lx-event"><small>${new Date(x.ts*1000).toISOString().slice(11,23)}　${h(x.symbol)}</small><div>${h(x.reason)}</div></div>`).join('')||note('下单或单步推进后记录事件。')}</div>
   </aside>${ticket(m)}
   <section class="lx-box lx-scroll lx-rbook" data-scroll="rbook">${section('演练委托',pill(r.positions.length+' 只持仓')+b('sheet','成交与持仓','replayFills','link'))}
    ${ordersTable(m,r.orders,true)}</section>
  </div></div>`
}
function groupSheet(m){
 const g=m.group
 const row=(s,i,add)=>`<div class="lx-member">${tag(s)}<b>${h(s.symbol)}</b><span>${h(s.name)}</span>
  <small>${s.kind==='stock'?'股票':'ETF'} · ${h(s.currency)}</small>
  ${add?mini('groupAdd','plus','添加 '+s.symbol,s.symbol):b('groupUp','↑',i,'icon',i===0)+b('groupDown','↓',i,'icon',i===g.members.length-1)+mini('groupRemove','x','移除 '+s.symbol,i)}</div>`
 return input('group.name',g.name,'分组名称','text','maxlength="40"')+`<div class="lx-group"><section>
 ${section('待选证券')}${input('searchGroup',m.searchGroup,'代码或名称','search')}
 <div class="lx-scroll" data-scroll="choices">${m.members().map((s,i)=>row(s,i,true)).join('')}</div></section>
 <section>${section('组内证券',pill(g.members.length))}
 <div class="lx-scroll" data-scroll="members">${g.members.map((s,i)=>row(m.instruments[s]||{symbol:s},i,false)).join('')||blank('分组为空','从左侧选入股票或 ETF。')}</div></section></div>`
}

export function sheet(m){
 let title='',body='',actions='',wide=false
 const close=b('close','返回','','outline')
 const confirm=(key,caption='确认',cls='primary')=>close+b(key,caption,'',cls,m.busy)
 switch(m.sheet){
 case 'trade':title='交易';body=ticket(m);break
 case 'group':title='混合自选分组';body=groupSheet(m);wide=true
  actions=(m.group.groupId?b('sheet','删除分组','deleteGroup','danger'):'')+'<span class="spacer"></span>'+confirm('saveGroup','保存分组');break
 case 'deleteGroup':title='删除分组';body=note('删除 '+h(m.group.name)+' 后，跟随此分组的策略暂停常规调仓，现有持仓继续接受保护。');actions=confirm('deleteGroup','确认删除','danger');break
 case 'alerts':title='价格提醒 · '+h(m.symbol)
  body=`<div class="lx-row">${select('alert.direction',m.alert.direction,[['above','向上突破'],['below','向下跌破']])}
   ${input('alert.price',m.alert.price,'原币价格','number','step="any"')+b('alertSave','添加','','primary')}</div>`+
   note('看盘期间按有效的 OpenD 实时价格提醒。同向持续越线只提醒一次，过期价不触发。')+
   m.d.alerts.map(a=>`<div class="lx-line">${h(a.symbol)} · ${a.direction==='above'?'上穿':'下穿'} ${a.price}<span class="spacer"></span>
   ${a.count} 次 ${time(a.last)} ${mini('alertDelete','trash','删除提醒',a.id)}</div>`).join('');break
 case 'order':{
  const p=m.confirmation;if(!p)return ''
  title=m.inReplay?'确认演练委托':'确认模拟委托'
  body=`<div class="lx-place">${direction(p.side)} <strong>${h(p.symbol)}</strong> ${h(p.name)}<span class="spacer"></span>${pill(p.type==='limit'?'限价 · DAY':'市价')}</div>`+
   pair('委托数量',num(p.qty,3)+' 股 / 份')+pair('原币参考价',num(p.reference,6)+' '+h(p.currency))+
   pair('委托价格',p.limit?h(p.limit)+' '+h(p.currency):'市价')+pair('折算率',num(p.rate,7)+' USD')+pair('美元参考价',money(p.usd,6))+
   pair('预计费用',money(p.estimateFee,6))+pair(p.side==='buy'?'预计占用':'预计冻结份额',p.side==='buy'?money(p.expectedHold,6):num(p.expectedUnits,3),'amber')+
   (p.type==='limit'?pair('有效交易日',h(p.day)+' · '+h(p.market)+' 当地收市前'):'')+
   pair('行情与时间',h(p.source)+' · '+time(p.quoteTime))+note(h(p.warning)+(m.inReplay?' 仅在下一有效事件撮合。':'')+(m.auto.enabled&&!m.inReplay?' 当前自动交易已授权，'+policyName(m.auto.policy)+'。':''),'amber')
  actions=confirm('submitOrder','确认'+(m.inReplay?'演练':'模拟')+(p.side==='buy'?'买入':'卖出'),p.side);break
 }
 case 'orderDetail':{
  const o=m.orderDetail
  title='委托详情 · '+h(o.symbol)
  body=pair('订单号',h(o.orderId))+pair('状态',pill(o.status))+pair('操作端',h(o.origin))+pair('数量 / 已成交',num(o.qty,3)+' / '+num(o.filledQty,3))+
   pair('说明',h(o.reason))+pair('决策编号',smallCode(o.decisionId))+
   lines(['时间','进度','成交份额','冻结 USD'],(o.events||[]).map(t=>tr([time(t.time),h(t.reason),num(t.filled,3),money((t.reserved||0)/1e6,4)])))
  for(const f of o.fills||[])body+=pair('成交时间',time(f.time))+
   pair('成交来源',h(f.automatic?'自动交易':'手动交易')+' · '+h(f.origin||'当时未记录')+(f.strategyVersion?' · v'+h(f.strategyVersion):''))+
   pair('行情依据',h(f.quoteSource||'当时未记录')+' · '+time(f.quoteAt||f.day))+
   pair('原币参考价 / 折算率',num(f.raw,6)+' '+h(f.currency)+' × '+num(f.rate,9))+
   pair('美元参考价 / 含滑点成交价',money(f.reference,6)+' / '+money(f.price,6))+
   pair('份额 / 费用',num(f.qty,3)+' / '+money(f.fee,6))+pair('现金变动 / 余额',money(f.delta,6)+' / '+money(f.cash,6))+
   (f.side==='sell'?pair('建仓来源',h((f.entrySources||[]).join('、')||'当时未记录'))+
      pair('结转成本 / 已实现盈亏',money(f.basis,6)+' / '+money(f.realized,6))+pair('其中汇兑',f.fx==null?'依据不足':money(f.fx,6)):'')
  if(o.decisionId)actions=b(m.inReplay?'round':'openRound','回到决策',o.decisionId,'primary')
  break
 }
 case 'autoSettings':{
  title='日常账户 · 自动交易'
  body=pair('当前授权',m.auto.enabled?h(m.auto.title)+' · '+policyName(m.auto.policy):'已关闭')+
   label('模板或已发布版本',select('grantId',m.grantId,m.choices))+
   label('冲突处理',select('policy',m.policy,policies))+
   note('风控优先在强退时可撤冲突余单。手动优先保留手动挂单，可能无法全部退出。量化完全接管可撤销冲突余量。')+
   note('范围包括全部现金与手动持仓。版本与调仓频率在策略工坊设置。启用后无需逐笔确认。','amber')
  actions=confirm('previewGrant','预览授权影响');break
 }
 case 'grant':{
  const p=m.grant,s=p.schedule;title='确认自动交易授权'
  body=pair('策略',h(p.name)+' · '+(p.version?'v'+p.version:'模板'))+pair('范围','全部现金与 '+p.positions+' 只持仓')+
   pair(p.pool.type==='fixed'?'固定名单':'跟随 · '+h(p.pool.name),p.valid+' / '+p.pool.members.length+' 只适用')+
   pair('接管方式',h(p.policyName))+pair('检查频率',s.execution==='live'?'OpenD · '+s.minutes+' 分钟':'收盘 · '+s.interval+' 交易日')+
   pair('可用资金',money(p.funds.availableUsdMicros/1e6,4))+pair('可能释放',money(p.potentialReleaseMicros/1e6,4))+
   (p.conflicts.length?lines(['可能冲突','方向','剩余','冻结'],p.conflicts.map(o=>tr([h(o.symbol),direction(o.side),o.remaining,money(o.reservedUsdMicros/1e6,4)]))):'')+
   note(h(p.warning)+' 启用后自动模拟下单，切换本身不触发额外调仓。','amber')+
   note(s.execution==='live'?'需有效 OpenD 权限与报价。断线暂停对应证券。':'收盘后检查，请保持本地服务运行。')
  actions=confirm('applyGrant','确认启用自动交易');break
 }
 case 'conflict':title='另一端已保存新版'
  body=pair('本端编辑起点','修订 '+m.edited.revision)+pair('服务端草稿',h(m.conflict.name)+' · 修订 '+m.conflict.revision)+
    Object.keys(m.r).filter(k=>JSON.stringify(m.ruleSet()[k])!==JSON.stringify(m.conflict.rules[k])).map(k=>note(h(fieldTitle(k))+' · 另一端的值 '+h(shapeDiff(m.conflict.rules[k])))).join('')+
    note('本端修改仍然保留。重新载入会用服务端草稿覆盖当前编辑。','amber')
  actions=close+b('reloadDraft','重新载入','','outline')+b('copy','另存本端草稿','','primary');break
 case 'diff':title='与 v'+m.compareBase+' 比较';wide=true
  body=lines(['字段','已发布','当前编辑'],m.diffs.map(x=>tr([h(fieldTitle(x.field)),h(shapeDiff(x.before)),h(shapeDiff(x.after))])),'当前编辑与所选版本一致','wrap');break
 case 'scenes':case 'startHistory':title='选择演练输入';body=scenes(m);break
 case 'sessions':title='演练历史';body=m.sessions.map(r=>b('past',h(time(r.created))+'　'+(r.source==='builtin'?'内置':'历史')+'　'+(r.cursor+1)+' / '+r.length+'　'+short(r.sessionId),r.sessionId,'full outline')).join('');break
 case 'replayFills':title='演练持仓与成交';wide=true
  body=lines(['证券','份额','成本','市值','盈亏'],m.replay.positions.map(p=>tr([h(p.symbol),p.qty,money(p.basis,4),money(p.marketValue,4),money(p.pnl,4)])))+fillsTable(m,m.replay.fills);break
 case 'manifest':title='数据版本与假设';wide=true
  body=pair('版本校验',smallCode(m.report.versions))+pair('成交参与率',percent(m.report.cost.participationBp/10000))+
   lines(['证券','周期','来源','开始','结束','行数','摘要'],m.report.manifest.map(d=>tr([h(d.symbol),h(d.period),h(d.provider),h(d.start),h(d.end),d.rows,smallCode(d.digest)])));break
 case 'file':{
  const p=m.importPreview;title='核对导入预览'
  body=pair('文件',h(m.uploadName))+pair('证券与币种',h(p.symbol)+' · '+h(p.currency))+pair('时间与口径',h(p.zone)+' · '+(p.adjust==='raw'?'原始':'已复权'))+
   pair('有效区间',h(p.start)+' — '+h(p.end))+pair('有效 / 重复',p.rows+' / '+p.duplicates)+pair('冲突 / 缺口',p.changed+' / '+p.gaps)+
   note(h((p.examples||[]).join(' · ')),'amber')+
   (p.differentSource||p.changed?check('importSpec.replace',m.importSpec.replace,'确认采用新的来源或修订值，保留旧版本'):'')
  actions=confirm('commitFile','确认导入');break
 }
 case 'round':title='演练决策';body=candidateTable(m.roundRows,'audit');wide=true;break
 case 'reportCandidates':title='当轮全部候选';wide=true;body=candidateTable(m.reportCandidates,'report')+(m.reportCandidateNext?next('candidateMore'):'');break
 case 'candidate':{
  const x=m.detail;title=h(x.symbol)+' · '+h(x.result)
  body=pair('原因',h(x.reason))+pair('记录日期',h(x.day||'当时未记录'))+pair('来源',h(x.source||'当时未记录'))+pair('价格',num(x.price,5)+' '+h(x.currency))+
   pair('原始 / 调整后排名',(x.rawRank||'未评估')+' / '+(x.rank||'未评估'))+pair('同源比较',h(x.groupCheck||'当时未记录'))+
   pair('原始 / 调整后得分',num(x.score,5)+' / '+num(x.adjusted,5))+
   (x.signalClose!=null?pair('信号收盘价',num(x.signalClose,6)+' '+h(x.signalCurrency)):'')+
   (x.livePrice!=null?pair('盘中实测',money(x.livePrice,6)+' · '+time(x.liveAt)):'')+
   (x.available!=null?pair('可用现金 / 原持仓',money(x.available,6)+' / '+num(x.heldQty,3)):'')+
   (x.execution?pair('执行结果',h(x.execution)):'')+
   (x.orders||[]).map(o=>pair(h(o.status)+' · '+num(o.filled,3)+' 股',b('orderDetail',short(o.orderId),o.orderId,'link'))).join('')+
   lines(['规则','实测','比较','阈值','结果'],(x.facts||[]).map(f=>tr([h(f.label||f.ruleId),fmtFacts(f.observed),h(getName(comparisons,f.op)),fmtFacts(f.threshold),h(f.status||'—')])),'没有更多条件记录')
  actions=b('priorSheet','返回','','outline');break
 }
 default:return ''
 }
 return `<div class="lx-mask"><div role="dialog" aria-modal="true" aria-label="${title}" class="lx-dialog ${wide?'wide':''}">
    ${section(title,mini('close','x','关闭对话框'))}
    <div class="lx-pad lx-scroll" data-scroll="dialog">${body}</div>
    ${actions?'<div class="lx-actions">'+actions+'</div>':''}</div></div>`
}
export function contents(m){
 switch(m.tab){
  case 'board':return `<div class="lx-terminal">${watch(m)}${stock(m)}${depth(m)}${ticket(m)}${ledger(m,true)}</div>`
  case 'orders':return account(m)
  case 'editor':return editor(m)
  case 'test':return research(m)
  case 'data':return dataPage(m)
  case 'audit':return audit(m)
  case 'replay':return replayPage(m)
 }
}
export function errorBar(m){
 return m.error?`<div role="alert" class="lx-error">${icon('alert',16)} <span>${h(m.error)}</span>${m.online?'':b('sync','重连','','outline')}${mini('dismiss','x','关闭提示')}</div>`:''
}
export function view(m){
 if(!m.ready)return blank(m.error?h(m.error):'正在读取交易工作台…','',m.error?b('sync','重试','','primary'):'')
 return top(m)+'<div class="lx-main">'+contents(m)+'</div>'+sheet(m)+errorBar(m)
}
