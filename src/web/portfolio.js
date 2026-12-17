import {S,$,act,ib,icon,esc,fmt,money,pct,signed,side,finite,shortName,empty,spinner,segments,tabbar,toast,showPlot,purge,csv,shieldTag} from './kit.js';
import {holdTable,allocation} from './desk.js';
import {rpc} from './bridge.js';

let version=0;
function stats(account){
  const ac=account,noPrice=ac.missing.length,hasCost=ac.positions.some(r=>r['成本价(CNY)']>0);
  const parts=[
    ['账户总资产',money(ac.equity),'','账户市值与可用现金之和'],
    ['持仓市值',money(ac.total),'','已取得行情的持仓'],
    ['可用现金',money(ac.cash),'','已保存的人民币现金余额','edit-book'],
    ['持仓浮盈',hasCost?(ac.profit>0?'+':'')+money(ac.profit):'—',hasCost?side(ac.profit):'','仅计入已填写成本的持仓'],
    ['持仓占比',ac.equity?pct(ac.total/ac.equity):'—','','持仓市值 / 账户总资产']
  ];
  return `<div class="metrics portfolio-metrics panel">${parts.map(([k,v,c,t,a])=>
    `<div class="metric" title="${esc(t)}"><span>${k}${noPrice&&['账户总资产','持仓市值'].includes(k)?' · 部分':''}${a?ib(a,'edit','修改现金','','mini',13):''}</span><strong class="${c}">${v}</strong></div>`).join('')}</div>`;
}
function comparison(ac){
  const has=ac.equity>0;
  const weights=ac.weights;
  const held=Object.fromEntries(ac.positions.map(r=>[r['代码'],r['当前市值(CNY)']/ac.equity]));
  const list=[...new Set([...Object.keys(weights),...Object.keys(held)])];
  const line=(s,i)=>{
    const a=held[s]||0,b=weights[s]||0,d=b-a;
    return `<button class="comp-line" data-act="select" data-value="${esc(s)}" title="${esc(S.assets.get(s)?.name)}">
      <span class="comp-ticker"><b>${esc(s)}</b><small>${esc(shortName(S.assets.get(s)))}</small></span>
      <span class="bar-compare">${has?`<i style="width:${a*100}%;background:#75829A"></i>`:''}<i style="width:${b*100}%;background:#477EFB"></i></span>
      <span>${has?pct(a,1):'—'}</span><b>${pct(b,1)}</b><span class="${has?side(d):'muted'}">${has?signed(d*100,1):'—'}</span>
    </button>`;
  };
  return `<div class="section-title"><h3>配置偏离</h3><div class="inline caption"><i class="dot muted"></i>当前<i class="dot highlight"></i>目标</div></div>
    <div class="comp-table scroll">
      <div class="comp-line comp-heading"><span>标的</span><span>权重对比</span><span>当前</span><span>目标</span><span>偏离修正 / 百分点</span></div>
      ${S.market.date?list.map(line).join(''):empty('同步行情后显示目标配置',act('sync','更新数据','','','btn tight'))}
    </div>`;
}
function ledger(ac){
  if(ac.positions.length||S.model.ledgerError)return `<div class="scroll book-grid">${holdTable(ac)}</div>`;
  return `<div class="book-start"><div class="empty">${icon('wallet',27)}
    <h3>还没有持仓记录</h3><p>录入实际份额和人民币成本，即可查看浮动盈亏与调仓差额。</p>
    <div class="inline">${act('edit-book',icon('plus',14)+'录入持仓','','','btn primary')+act('trial','按参考资金试算','','','btn')}</div>
  </div></div>`;
}
function phoneOrders(ac){
  return `<div class="phone-orders scroll">${ac.orders.map(r=>{
    const sell=r['操作']==='卖出',amount=r['预计成交额(CNY)'];
    return `<details><summary>${shieldTag(r['操作'])}<b>${esc(r['代码'])}</b><span class="${side(amount)}">${signed((sell?-1:1)*r['建议股数/份数'],0)} 份</span>${icon('chevron',14)}</summary>
      ${[['名称',esc(r['名称'])],['目标权重',esc(r['目标权重'])],['当前市值',money(r['当前市值(CNY)'])],['目标市值',money(r['目标市值(CNY)'])],['差额金额',money(r['差额金额(CNY)'])],['预计成交额',money(amount)],['说明',esc(r['说明']||'—')]].map(([k,v])=>`<div class="spread"><span>${k}</span><b>${v}</b></div>`).join('')}
    </details>`;
  }).join('')}</div>`;
}
function orderTable(ac){
  if(S.model.ledgerError||ac.missing.length)return empty(S.model.ledgerError||'缺少行情，暂缓生成调仓计划 · '+ac.missing.join('、'),act('assets','检查数仓','','','btn tight'),'alert');
  if(!ac.equity)return `<div class="book-start">${empty('尚未录入资金。可使用 '+money(S.model.options.capital,0)+' 参考资金做空仓试算。',`<div class="inline">${act('trial','按参考资金试算','','','btn primary')+act('edit-book','录入持仓与现金','','','btn')}</div>`,'order')}</div>`;
  const numbers=[['卖出回款',ac.sells,'down'],['买入支出',ac.buys,'up'],['调仓后现金',ac.available,'']];
  return `<div class="order-summary">${numbers.map(([k,v,c])=>`<div><span>${k}</span><b class="${c}">${money(v)}</b></div>`).join('')}
    <span class="spacer"></span><span class="caption">按先卖后买排序</span></div>
    <div class="scroll pandas order-styled">${ac.table||empty('暂无需要调整的仓位')}</div>${phoneOrders(ac)}
    <div class="note-row">${icon('info',14)}<span>差额小于 ${money(ac.threshold,0)} 时免调，强制退出除外。测算未扣交易费用与滑点，负份数表示卖出。</span></div>`;
}
function exposure(scope){
  const ac=S.model.account;
  const scopes=[...(ac.positions.length?[['hold','持仓']]:[]),['target','目标'],['all','全池']];
  return `<div class="exposure-layout">
    <div class="stack correlation"><div class="section-title"><h3>60 日收益相关性</h3>${segments('scope',scopes,scope,'flat')}</div>
     <div class="plot" id="correlation">${spinner()}</div></div>
    <div class="stack exposure"><div class="section-title"><h3>持仓分组敞口</h3><span class="caption">含现金</span></div>
     <div class="plot" id="exposure">${spinner()}</div></div>
   </div>`;
}
async function showExposure(v){
  const plots=S.plots?.[S.scope]||(await rpc('portfolio',{mode:S.scope})).plots;
  if(v!==version||S.page!=='portfolio')return;
  S.plots??={};S.plots[S.scope]=plots;
  const {exposure,correlation}=plots;
  const exp=$('#exposure'),corr=$('#correlation');
  if(!exposure)exp.innerHTML=empty('录入持仓后显示各分组实际敞口。',act('edit-book','录入持仓','','','btn tight'),'pie');
  if(!correlation)corr.innerHTML=empty('至少需要两只有行情的标的。',act('scope','查看全池','','all','btn tight'));
  await Promise.all([exposure&&showPlot(exp,exposure,{margin:{l:15,r:16,t:8,b:8}}),correlation&&showPlot(corr,correlation,{margin:{l:54,t:53,b:48,r:20}})]);
}
function right(ac){
  const p=S.model.options.strategy,t=S.model.tier;
  const capital=ac.equity||S.model.options.capital;
  const pending=Object.entries(S.model.premium).filter(([s,val])=>!finite(val)).map(([s])=>s);
  const important=ac.forced.length?`<p class="warn text-note">优先核对强制退出 · ${ac.forced.map(esc).join('、')}</p>`:'';
  const text=ac.equity?'测算基数':'参考资金';
  const row=(k,v,c='')=>`<div class="spread insight-row"><span>${k}</span><b class="${c}">${v}</b></div>`;
  return `<aside class="panel scroll account-aside">
    <div class="toolbar"><h3>目标组合</h3><span class="spacer"></span>${ib('parameters','sliders','策略参数')}</div>
    <section>${row(text,money(capital,0))}${S.market.date?allocation(ac.weights,capital):'<p class="hint">等待行情</p>'}
      <p class="hint">${S.trial?'按参考资金试算，未写入台账。':ac.equity?'按持仓市值与现金计算。':'按参考资金估算，未写入台账。'}</p></section>
    <section><div class="spread"><h4>风控检查</h4>${act('risk-input',icon('edit',14)+'核对','回撤与持仓','','btn link tight')}</div>
      ${important}${row('输入回撤',pct(S.model.options.drawdown))}
      ${row('风险仓位',['正常','减半','清仓'][t],['up','warn','down'][t])}
      ${row('单标的上限',pct(p.max_single_weight,0))}
      ${row('换仓缓冲',pct(p.swap_buffer_ratio,0))}
      ${row('拦截加仓',ac.blocked.length+' 只',ac.blocked.length?'warn':'')}
      ${pending.length?`<p class="text-note warn">${pending.length} 只 QDII 缺少有效溢价，暂停加仓。</p>`:''}
      ${act('premium','核对 QDII 溢价 '+icon('next',13),'','','btn full tight')}
    </section>
    <section><h4>份额规则</h4>${row('沪深及场内 QDII','100 份')+row('境外默认','1 份')+
    S.market.assets.filter(a=>!a.watch_only&&a.market!=='CN'&&a.lot_size>1).map(a=>row(esc(a.symbol),fmt(a.lot_size,0)+' 份')).join('')+row('免调门槛',money(ac.threshold,0))}
    <p class="hint">可在标的的轮动设置中修改境外交易单位。请核对实际每手份额、零股和费用。</p></section>
  </aside>`;
}
export async function render(api){
  const v=++version,portfolio=S.portfolio,m=S.model;
  const ac=S.trial||m.account,trial=!!S.trial;
  if(!m.account.positions.length&&S.scope==='hold')S.scope='target';
  const tabs=[['hold','持仓明细',m.book.length],['plan','调仓计划',ac.orders.length],['analysis','敞口分析']];
  const trialBanner=trial?`<div class="trial-band">${icon('info',15)}<b>空仓试算</b><span>使用参考资金 ${money(S.trial.cash,0)}，没有改写账户。</span><span class="spacer"></span>${act('end-trial','退出试算','','','btn tight')}</div>`:'';
  const missing=m.account.missing;
  purge($('#surface'));api.header();
  const mixed=m.options.held!==null?`<div class="trial-band">${icon('info',15)}信号使用临时持仓，组合按实际台账计算。${act('risk-input','核对','','','btn link tight')}</div>`:'';
  $('#surface').innerHTML=`<div id="portfolio" class="stack scroll">
    <div class="module-head panel toolbar">
      <h2>${icon('wallet',18)} 本地账户</h2><span class="chip">CNY</span><span class="caption date-head">${esc(S.market.date||'待同步')}</span>
      <span class="spacer"></span>${act('page',icon('order',15)+'模拟交易','打开美元模拟账户','paper','btn tight')+ib('ledger-read','refresh','重新读取台账')+act('edit-book',icon('edit',14)+'编辑台账','','','btn primary')}
    </div>${stats(m.account)}${trialBanner+mixed}
    ${missing.length?`<p class="trial-band warn">${icon('alert',15)}${esc(m.ledgerError||'以下标的缺少有效价格，暂缓调仓 · '+missing.join('、'))}</p>`:''}
    <div class="portfolio-grid">
      <div class="portfolio-main">
        <section class="panel stack portfolio-blotter">
         <div class="toolbar">${tabbar('portfolio',tabs,portfolio)}<span class="spacer"></span>
          ${portfolio==='analysis'?'':ib('export-book','download','导出当前表格')}</div>
         ${portfolio==='hold'?ledger(ac):portfolio==='plan'?orderTable(ac):exposure(S.scope)}
        </section>
        <section class="panel stack deviations">${comparison(ac)}</section>
      </div>${right(ac)}
    </div></div>`;
  if(portfolio==='analysis')await showExposure(v);
}
export async function handle(action,v,target,api){
  switch(action){
    case 'portfolio':
      S.portfolio=v;if(v!=='plan')S.trial=null;
      return render(api);
    case 'ledger-read':return api.apply('reload',{},'已重新读取本地台账');
    case 'scope':S.scope=v;return render(api);
    case 'trial':{
      if(!S.market.date){toast('请先同步行情。','info');return;}
      target.disabled=true;
      try{
        const {preview}=await rpc('preview',{rows:[],cash:S.model.options.capital});
        if(S.page!=='portfolio')return;
        S.trial=preview;S.portfolio='plan';return render(api);
      }finally{target.disabled=false;}
    }
    case 'end-trial':S.trial=null;return render(api);
    case 'export-book':{
      const ac=S.trial||S.model.account;
      csv(S.portfolio==='hold'?ac.positions:ac.orders,S.portfolio==='hold'?'持仓':S.trial?'空仓试算':'调仓计划');break;
    }
  }
}
