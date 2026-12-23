import {S,act,icon,ib,esc,fmt,side,pct,spark,segments,empty,C} from './kit.js';
import {usd,price,smallUsd,delta,shares,scopeName,label} from './paperMath.js';
import {liveEnabled,liveName,modeTabs,liveSettings,livePanel,liveGrant,monitor} from './paperRealtime.js';

const mark=q=>`<span class="market-tag ${esc(q.market)}">${esc(q.market)}</span>`;
const sign=(n,html)=>`<b class="${side(n)}">${html}</b>`;
const kindTag=s=>`<span class="pp-tag ${esc(s.tone)}">${esc(s.label)}</span>`;
const sr=(label,value,id='')=>`<div class="pp-pair"><span>${label}</span><b ${id?'id="'+id+'"':''}>${value}</b></div>`;
const action=(key,html,style='',disabled=false)=>`<button type="button" class="pp-submit ${style}" data-act="paper-${key}" ${disabled?'disabled':''}>${html}</button>`;
export function layout(){
  return `<div id="paper">
    <aside class="panel stack pp-universe">
      <div class="toolbar"><h3>模拟行情</h3><span id="pp-count" class="chip"></span><span class="spacer"></span>
        ${ib('paper-update','refresh','更新美股行情')}${ib('paper-collapse','x','收起证券列表','','pp-mobile')}</div>
      <div class="pp-search"><div>${icon('search',15)}<input id="pp-query" type="search" placeholder="股票、ETF 代码或名称" aria-label="搜索股票或 ETF" maxlength="44" autocomplete="off" spellcheck="false"></div></div>
      <div id="pp-filters"></div>
      <div class="pp-line pp-titles"><span>名称 / 代码</span><span>报价 $</span><span>涨跌幅</span></div>
      <div id="pp-symbols" class="scroll"></div>
      <div id="pp-job" class="pp-source"></div>
    </aside>
    <div id="pp-account" class="panel"></div>
    <section class="panel stack pp-market">
      <div id="pp-symbol"></div><div id="paper-interval" class="toolbar"></div>
      <div id="paper-ohlc"></div><div id="paper-graph"></div>
    </section>
    <section id="pp-order" class="panel stack"></section>
    <section class="panel stack pp-bottom"><div id="pp-tabs" class="toolbar"></div><div id="pp-records" class="scroll"></div></section>
    <div id="pp-review" hidden></div>
  </div>`;
}
export function account(d,offline){
  const a=d.account;
  const status=`<div class="pp-linked ${offline?'warn':''}" title="同一账户的 Web 和小程序共用资金、持仓、成交和策略">
    <i class="dot"></i>${offline?'等待重新连接':S.user?.local?'本地测试 · 双端共用':'Web 与微信共用'}</div>`;
  const live=liveEnabled(d),paused=live?d.auto.phase!=='live':d.auto?.phase==='waiting';
  const auto=d.auto?.enabled&&!offline?act('paper-tool',icon('bolt',13)+(live?' 盘中 · '+liveName(d.auto):' 自动交易 · '+(paused?'暂缓':'已开')),
    '查看自动交易状态','auto','pp-running '+(paused?'warn':'')):'';
  const actions=`<div class="pp-sync">${auto||status}${act('paper-refresh',icon('refresh',13)+' 刷新账户','重新读取共享账本','','pp-reload')}</div>`;
  if(!a.active)return `<div class="pp-welcome">
    <div class="pp-gift">${icon('wallet',25)}<div><h2>美元模拟账户</h2><span>一次领取，双端共用</span></div></div>
    <div class="pp-promise"><b>用虚拟资金买卖股票和 ETF</b><span>支持美股碎股和量化调仓，交易前可预览费用与持仓变化。</span></div>
    ${action('claim','领取 $1,000 并开通','claim',offline)}${actions}</div>`;
  const metric=(name,value,id,cls='')=>`<div class="pp-metric ${cls}"><span>${name}</span><strong id="pp-${id}">${value}</strong></div>`;
  return `<div class="pp-assets">
    ${metric('模拟总资产 <i>USD</i>',usd(a.equity),'equity','pp-nav')}
    ${metric('可用现金',usd(a.available??a.cash),'cash')}${metric('持仓市值',usd(a.marketValue),'value')}
    ${metric('累计盈亏',sign(a.profit,delta(a.profit)),'profit')}
    ${metric('收益率',sign(a.ret,pct(a.ret,2,true)),'return')}
    ${metric('持仓盈亏',sign(a.unrealized,delta(a.unrealized)),'open','pp-wide')}${actions}
    </div>`;
}
export function symbolRow(q,selected,i){
  return `<button class="pp-line pp-sym ${q.symbol===selected?'chosen':''}" data-act="paper-select" data-value="${esc(q.symbol)}"
      aria-pressed="${q.symbol===selected}" title="${esc(q.name)} · ${label(q)} · ${esc(q.day)}">
      <span class="pp-code"><span>${mark(q)}<b>${esc(q.symbol)}</b>${q.maxSell>0?'<em>持</em>':''}</span><small class="truncate">${esc(q.name)}</small></span>
      <span class="${q.live?'pp-fresh':''}" title="${esc(q.live?q.quoteAt:'收盘参考')}">${fmt(q.price,q.price<1?4:2)}${spark(q.trend,q.move>=0?C.up:C.down,'pp'+i)}</span>
      <span class="${side(q.move)}">${pct(q.move,2,true)}</span>
    </button>`;
}
export function symbolHead(q,star=false){
  return `<div class="pp-quote"><div class="pp-symtitle">
    <button data-act="paper-search" title="搜索其他证券">${mark(q)}<strong>${esc(q.symbol)}</strong>${icon('chevron',14)}</button>
    ${act('paper-star',icon('star',16,star),star?'取消星标':'添加星标',q.symbol,'icon-button mini star '+(star?'starred':''))}
    <span class="truncate" title="${esc(q.name)}">${esc(q.name)}</span>
    <span class="badge neutral">${label(q)}</span></div>
    <div class="pp-last">${sign(q.move,price(q.price))}${sign(q.move,pct(q.move,2,true))}</div></div>
    <div class="pp-details"><span class="${q.live?'pp-fresh':''}">${q.live?esc(q.quoteAt.slice(11,19))+' 实时 · 当地':esc(q.day)+(q.waiting?' 收盘参考':' 收盘')}</span>
    <span>${q.currency!=='USD'?'日线按 '+esc(q.currency)+' 显示 · 1 '+esc(q.currency)+' = '+fmt(q.rate,6)+' USD':'美元计价'}</span>
    <span>${esc(q.source)}</span>${act('lab-open','分时 · 盘口 · 限价','行情交易工作台','board|'+q.symbol,'pp-switch lx-jump')}</div>`;
}
export function manual(d,q,x){
  const buy=x.side==='buy',a=d.account;
  return `<div class="pp-form scroll">
    <div class="pp-trading"><span class="inline">${mark(q)}<strong>${esc(q.symbol)}</strong></span>
      <small class="truncate">${esc(q.name)}</small><span class="spacer"></span>${act('paper-search','切换','切换证券','','pp-switch')}</div>
    ${segments('paper-side',[['buy','买入'],['sell','卖出']],x.side,'pp-side')}
    ${sr(buy?(a.active?'可用现金':'开户后可用'):'可卖持仓',buy?usd(a.active?(a.available??a.cash):a.gift):shares(q.maxSell)+' 股')}
    ${sr('模拟成交价 <small>含滑点</small>','','pp-est-price')}
    <div class="pp-pair"><label for="pp-size">股数</label>${act('paper-part',(buy?'最多可买 ':'可卖 ')+shares(buy?q.maxBuy:q.maxSell)+' 股','','100','pp-switch')}</div>
    <div class="pp-step">${act('paper-step','−','减少一个交易单位','-1')}
      <input id="pp-size" aria-label="交易股数" autocomplete="off" inputmode="decimal" maxlength="13" value="${esc(x.amount)}" placeholder="最小 ${shares(q.step/1000)} 股">
      ${act('paper-step','＋','增加一个交易单位','1')}</div>
    <div class="pp-ratios">${[25,50,75,100].map(n=>act('paper-part',n===100?'全部':n+'%','',n,x.percent===n?'on':'')).join('')}</div>
    <div id="pp-issue" class="pp-issue" role="status"></div>
    ${sr('预估费用','','pp-est-fee')}${sr(buy?'预计扣款':'预计到账','','pp-total')}
    <p class="pp-note">${d.auto?.enabled?'手动持仓也由自动策略管理。':''}${liveEnabled(d)?'富途盘中价':'收盘价'}模拟 · 滑点 ${pct(d.slip)} · 费用 ${pct(d.fee)}</p>
    </div><div class="pp-actions">${action('plan',a.active?(buy?'预览模拟买入':'预览模拟卖出'):'请先领取虚拟资金',buy?'buy':'sell',true)}</div>`;
}
export function strategy(d,s){
  const a=d.account,options=d.strategies,full=s.scope==='all',chosen=options.find(i=>i.key===s.mode);
  if(d.auto?.enabled)return `<div class="pp-form pp-algo scroll">
    <div class="pp-auto-head live"><i class="dot"></i>自动交易已开启</div>
    ${sr('执行策略',esc(d.auto.title))}${sr('管理范围','全账户 · '+usd(a.equity))}
    <p class="pp-note">${esc(chosen.detail)}</p>
    <p class="pp-note">关闭自动交易后，可以切换策略、修改周期或手动生成调仓单。</p></div>
    <div class="pp-actions">${act('paper-tool','管理自动交易','','auto','pp-submit')}</div>`;
  return `<div class="pp-form pp-algo scroll">
    ${sr('资金范围',usd(a.active?(full?a.equity:a.cash):a.gift))}
    ${segments('paper-scope',[['cash','只用现金'],['all','全账户调仓']],s.scope,'blue pp-scope')}
    <p class="pp-note ${full?'warn':''}">${full?'按总资产重配，可能卖出手动持仓。':'只用可用现金增持，保留现有持仓。'}</p>
    <div class="pp-modes">${options.map(i=>`<button data-act="paper-strategy" data-value="${i.key}" aria-pressed="${i.key===s.mode}">
      ${kindTag(i)}<b>${esc(i.title)}</b><span class="spacer"></span><i>${i.key===s.mode?icon('check',13):''}</i></button>`).join('')}</div>
    <p class="pp-note">${esc(chosen.detail)}</p>
    ${s.mode==='global'?act('refresh-premium',icon('refresh',13)+'刷新 QDII 溢价','','','pp-switch'):''}
    </div>
    <div class="pp-actions">${action('plan',a.active?'生成调仓清单':'请先领取虚拟资金','',!a.active)}</div>`;
}
function table(head,rows,extra=''){
  return `<table class="pp-table ${extra}"><thead><tr>${head.map(n=>`<th>${n}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
}
const tag=v=>`<span class="badge ${v.side==='buy'?'green':v.side==='sell'?'red':'amber'}">${esc(v.label)}</span>`;
const point=v=>`<span title="${esc(v.time)}">${esc(v.time.slice(0,19).replace('T',' '))}</span>`;
function positions(a){
  if(!a.positions.length)return empty('还没有模拟持仓。选择证券买入，或先预览量化调仓。',act('paper-tool','选择量化策略','','strategy','btn tight'),'wallet');
  return table(['证券','持仓股数','估值价','平均成本','持仓市值','浮动盈亏','收益率','仓位','操作'],a.positions.map(p=>
    `<tr data-symbol="${esc(p.symbol)}"><td>${act('paper-select',mark(p)+' <b>'+esc(p.symbol)+'</b>',p.name,p.symbol,'pp-name')}${p.frozen?'<span class="warn"> 估值冻结</span>':''}</td>
    <td>${shares(p.qty)}</td><td title="${esc(p.day)}">${price(p.price)}</td><td>${usd(p.avg,4)}</td><td>${usd(p.marketValue)}</td>
    <td>${sign(p.pnl,delta(p.pnl))}</td><td>${sign(p.ret,pct(p.ret,2,true))}</td><td>${pct(p.marketValue/a.equity,1)}</td>
    <td>${p.frozen?'—':act('paper-buy','买入','买入 '+p.symbol,p.symbol,'up')+act('paper-sell','卖出','卖出 '+p.symbol,p.symbol,'down')}</td></tr>`));
}
export function ledgerTab(d,section,events,more,sel){
  const a=d.account;
  if(section==='positions')return positions(a);
  if(section==='library')return `<div class="pp-library">${d.strategies.map(s=>
    `<button data-act="paper-library" data-value="${s.key}" title="${esc(s.detail)}">${kindTag(s)}<b>${esc(s.title)}</b>
    <span>${esc(s.caption)}</span><em>${sel.mode===s.key&&a.active?'当前选择':'查看策略'} ${icon('next',14)}</em></button>`).join('')}</div>`;
  if(section==='rules')return `<div class="pp-rules">
    ${a.active?`<div class="pp-totals">${sr('已实现盈亏',delta(a.realized))}${sr('回撤',pct(a.drawdown))}${sr('累计费用',usd(a.fees,4))}
      ${sr('累计滑点',usd(a.slip,4))}${sr('累计分红',usd(a.dividends,4))}</div>`:''}
    <p>${S.user?.local?'本地测试账号':'微信账户'} <b class="bright">${esc(d.workspace)}</b>。可以在小程序的「我的」或账户明细中核对编号。</p>
    <p>每个账户可领取一次 $1,000 虚拟美元。不可充值、提现、融资或卖空。模拟资金与人民币台账分开记录。</p>
    <p>单边滑点 ${pct(d.slip)}，模拟费用 ${pct(d.fee)}。美股允许 0.001 股，其他市场按交易单位取整。非美元标的按对应汇率折算为美元。</p>
    <p>手动运行策略时可选资金范围。自动交易默认关闭，开启后管理全账户，包含手动持仓。请保持电脑和本地服务运行。两端都可关闭，持仓保留。</p>
    <p>收盘模式按标注日期的收盘价模拟，美股交易日收盘后检查止损。盘中模式按富途 OpenD 实时价模拟，日线选股，交易时段每次有效推送检查止盈止损，按所选分钟周期调仓。绿点标记实时报价，其余仅供参考。</p>
    <p>盘中模式需要登录 OpenD 和对应市场实时行情权限。断线、休市、停牌或报价过期时停止相应交易，止损可能无法及时执行。图表展示历史行情。研究页临时参数不改变模拟策略。</p>
    <p>美股行情在模拟行情栏更新。跨市场 ETF 与汇率请用顶部「更新数据」，QDII 溢价需要单独核验。流水使用北京时间。</p></div>`;
  if(section==='runs')return autoHistory(d.auto);
  const fills=section==='trades';
  const rows=fills?events.filter(v=>['buy','sell'].includes(v.side)):events;
  const content=rows.length?table(fills?['成交时间','证券','方向','股数','成交价','费用','现金变动','交易方式','操作端']:
    ['记账时间','类型','证券','现金变动','现金余额','来源','操作端'],rows.map(v=>
      `<tr data-event="${v.id}"><td>${point(v)}</td>${fills?`<td>${esc(v.symbol)}</td><td>${tag(v)}</td>
      <td>${shares(v.qty)}</td><td title="${esc(v.quoteAt||v.day+' 收盘')}">${v.execution==='live'?'<i class="pp-live-dot"></i>':''}${usd(v.price,4)}</td><td>${smallUsd(v.fee)}</td>
      <td>${sign(v.delta,delta(v.delta))}</td>`:`<td>${tag(v)}</td><td>${esc(v.symbol||'—')}</td>
      <td>${sign(v.delta,delta(v.delta))}</td><td>${usd(v.cash)}</td>`}
      <td title="${esc(v.why||v.source)}">${esc(v.source)}${v.automatic?' · '+esc(v.trigger):v.scope?' · '+scopeName(v.scope):''}</td><td>${esc(v.origin||'—')}</td></tr>`)):
    empty(fills?'暂无模拟成交':'暂无资金记录','','list');
  return content+(more?act('paper-older','查看更多记录','','','btn link full'):'');
}
const period=n=>n===1?'每个交易日':`每 ${n} 个交易日`;
const clock=s=>s?s.slice(5,16).replace('T',' '):'—';
const autoLabels={ready:'等待收盘',checking:'检查中',done:'已检查',waiting:'暂缓执行',off:'未开启'};
function autoHistory(a){
  const quotes=a.enabled&&a.execution==='live'?monitor(a):'';
  if(!a.history.length)return quotes||empty('开启后，调仓、风控与暂停原因会显示在这里。',act('paper-tool','设置自动交易','','auto','btn tight'),'bolt');
  return quotes+`<div class="pp-auto-log">${a.history.map(e=>`<article>
    <div><time title="${esc(e.time)}">${clock(e.time)}</time><span class="badge ${e.label==='暂缓执行'?'amber':e.buys+e.sells?'green':''}">${esc(e.label)}</span>
    <b>${esc(e.title)}</b><span>${esc(e.message)}</span><small>${esc(e.origin)}${e.day?(e.label==='盘中调仓'||e.label==='盘中风控'?' · 成交日 ':' · 信号日 ')+esc(e.day):''}</small></div>
    ${e.notes.length?`<div class="pp-log-notes">${e.notes.map(n=>`<span>${esc(n)}</span>`).join('')}</div>`:''}</article>`).join('')}</div>`;
}
export function automation(d,mode,interval,offline,x){
  const a=d.auto,on=a.enabled,live=liveEnabled(d),wait=live?a.phase!=='live':a.phase==='waiting';
  const chosen=d.strategies.find(s=>s.key===mode)||d.strategies[0];
  const badge=`<span class="pp-auto-head ${offline||wait?'pending':on?'live':''}"><i class="dot"></i>${offline?'连接中断':on?'已开启 · '+(live?liveName(a):autoLabels[a.phase]):'已关闭'}</span>`;
  const history=d.account.active?act('paper-tab',(live?'逐只监控':'运行记录')+icon('next',13),'查看监控及交易记录','runs','pp-switch'):'';
  const title=`<div class="spread">${badge}${history}</div>`;
  const body=live?livePanel(a,offline):on?`
    <div class="pp-auto-live"><div class="spread"><b>${esc(a.title)}</b><small>${period(a.interval)}</small></div>
    <p role="status" class="pp-note ${wait?'warn':''}">${offline?'无法核对后台状态，请恢复连接后确认开关。':esc(a.message)}</p></div>
    ${sr('上次成功检查',esc(a.lastDay||'待首次执行'))}
    ${a.retryAt?sr('下次重试 · 北京时间',clock(a.retryAt)):''}
    ${sr('上次调仓',esc(a.rebalanceDay||'—'))}
    ${sr('下次调仓',a.remaining?`${a.remaining} 个交易日后`:'下个可用收盘')}
    ${sr('风控检查','美东 16:20 后')}${sr('开启来源',esc(a.operator))}
    <p class="pp-note">全账户 · 含手动持仓。关闭后持仓不变，切换策略或周期需重新开启。</p>`:`
    ${modeTabs(x)}
    <div class="pp-auto-modes">${d.strategies.map(s=>`<button data-act="paper-auto-mode" data-value="${s.key}" aria-pressed="${chosen.key===s.key}" title="${esc(s.caption)}">${esc(s.title)}${chosen.key===s.key?icon('check',13):''}</button>`).join('')}</div>
    ${x.execution==='live'?liveSettings(x):`<p class="pp-note">${esc(chosen.caption)}</p>
    ${sr('调仓周期','每日检查止损')}
    ${segments('paper-frequency',[[1,'每日'],[5,'5 交易日'],[20,'20 交易日']],interval,'blue pp-scope')}
    <p class="pp-note">按收盘日线自动买卖，电脑端服务需运行。<br><span class="warn">管理全账户，含手动持仓。</span></p>
    <p class="pp-note">美股收盘数据截至 ${esc(d.asof)}。美东 16:20 后检查新日线。</p>`}`;
  return `<div class="pp-form pp-auto scroll">${title}${body}</div>
    <div class="pp-actions">${action(on?'auto-stop':'auto-open',on?'关闭自动交易':d.account.active?'开启自动交易':'请先领取虚拟资金',on?'sell':'',!d.account.active||offline)}</div>`;
}
export function grant(d,mode,interval,live){
  const selected=d.strategies.find(s=>s.key===mode);
  return `<section role="dialog" aria-modal="true" aria-label="开启自动交易" class="pp-dialog pp-grant stack">
    <div class="toolbar"><h2>开启自动交易</h2><span class="badge amber">仅模拟</span><span class="spacer"></span>${ib('paper-cancel','x','取消')}</div>
    <div class="pp-review-body scroll">
      <div class="pp-auto-live"><div class="spread"><b>${esc(selected.title)}</b><small>${live?'日线选股':period(interval)+'调仓'}</small></div>
      <p class="pp-note">${esc(selected.detail)}</p></div>
      ${sr('模拟总资产',usd(d.account.equity))}${sr('管理范围','全部现金与 '+d.account.positions.length+' 只持仓')}
      <p class="pp-note warn">授权后可自动卖出手动持仓。系统先卖后买，无需逐笔确认。手动策略的“只用现金”限制不适用于自动交易。</p>
      ${live?liveGrant(d,live):`<p class="pp-note">首次按最新可用收盘计算，之后每个美股交易日 16:20（美东）起检查收盘日线与止损。同一收盘日不会重复交易。价格过期或数据不足会暂缓。</p>`}
      <p class="pp-note">开关在两端同步。电脑和服务需保持运行，重启后按原设置继续。任一端都可关闭，不会自动清仓。</p>
    </div>
    <div class="pp-review-buttons">${act('paper-cancel','取消','','','btn')}${action('confirm','确认开启')}</div>
  </section>`;
}
export function review(r,intent){
  const manual=intent.mode==='manual',all=intent.scope==='all';
  return `<section role="dialog" aria-modal="true" aria-label="确认模拟交易" class="pp-dialog stack">
    <div class="toolbar"><h2>确认模拟交易</h2><span class="badge amber">虚拟资金</span><span class="spacer"></span>${ib('paper-cancel','x','返回修改')}</div>
    <div class="pp-review-body scroll">
      <div class="spread"><h3>${esc(r.source)}</h3><span class="${all?'warn':'muted'}">${manual?'USD':all?'全账户调仓 · 含手动持仓':'只用现金'}</span></div>
      <div class="pp-cashflow"><div><small>交易前现金</small><b>${usd(r.before)}</b></div>${icon('arrow',18)}<div><small>交易后现金</small><b>${usd(r.after)}</b></div>
      <span class="spacer"></span><div><small>费用</small><b>${smallUsd(r.fees)}</b></div><div><small>已计滑点</small><b>${smallUsd(r.slip)}</b></div></div>
      <div class="spread"><b>卖出 ${r.sells} 笔　买入 ${r.buys} 笔</b><small>先卖后买 · USD</small></div>
      ${r.orders.map(o=>`<div class="pp-leg">
        <div>${tag(o)}<b>${esc(o.symbol)}</b><span>${shares(o.qty)} 股 × ${usd(o.price,4)}</span><em>${sign(o.delta,delta(o.delta))}</em></div>
        <small>${esc(o.quoteAt||o.day+' 收盘')} ${usd(o.reference,4)}　费用 ${smallUsd(o.fee)}　${esc(o.why)}</small></div>`).join('')}
      ${r.targets.length?`<div class="pp-targets"><b>策略目标</b>${r.targets.map(t=>sr(esc(t.symbol),pct(t.weight,1)+'　'+usd(t.budget))).join('')}</div>`:''}
      ${r.notes.map(note=>`<p class="pp-note">${esc(note)}</p>`).join('')}
      <p class="pp-note">成交将同步到小程序端，仅变更模拟账户。${r.live?'按富途实时价模拟，价格变化需重新预览。':'价格采用标注日期的收盘价。'}已计入模拟费用和滑点。</p>
    </div>
    <div class="pp-review-buttons">${act('paper-cancel','返回修改','','','btn')}
    ${r.orders.length?action('confirm','确认模拟成交'):''}</div></section>`;
}
