import {act,esc,icon,segments} from './kit.js';
import {price,shares} from './paperMath.js';

const inputs=[['takeBps','止盈','profit'],['stopBps','止损','loss'],['trailBps','移动止损','trailing']];
export const liveEnabled=d=>!!(d.auto?.enabled&&d.auto.execution==='live');
export function settings(a){
  return {execution:a.execution||'close',minutes:a.minutes||15,
    risk:Object.fromEntries(inputs.map(([k])=>[k,String(a.protection[k]/100)]))};
}
export function parseRisk(risk){
  const result={};
  for(const [k,label] of inputs){
    const value=String(risk[k]).trim();
    const amount=Math.round(Number(value)*100);
    const max=k==='takeBps'?500:95;
    if(!/^\d{1,3}(?:\.\d{1,2})?$/.test(value)||amount>max*100||amount<10&&!(k==='trailBps'&&amount===0)){
      throw Error(`${label}须为 0.1%–${max}%，最多两位小数${k==='trailBps'?'，填 0 关闭':''}`);
    }
    result[k]=amount;
  }
  return result;
}
export const liveName=a=>({ready:'连接中',offline:'未连接',waiting:'等待行情',live:'监控中',partial:'部分可用',standby:'空仓观察'})[a.phase]||'等待核验';
export function modeTabs(x){
  return segments('paper-execution',[['close','收盘调仓'],['live',icon('bolt',13)+' 盘中实时']],x.execution,'pp-scope pp-live-tabs blue');
}
export function probeText(obj){
  if(!obj)return '未检查';
  const venues={US:'美股',HK:'港股',CN:'A 股'};
  return obj.connected?(obj.markets.length?obj.markets.map(m=>venues[m]).join(' / '):'未核验到权限'):obj.message;
}
export function riskGrid(values,edit){
  return `<div class="pp-risk-grid">${inputs.map(([k,label,cls])=>`<label class="${cls}"><span>${label}</span>`+
    (edit?`<div><input type="text" inputmode="decimal" aria-label="${label}百分比" autocomplete="off" maxlength="6" data-risk="${k}" value="${esc(values[k])}"><i>%</i></div>`:
    `<b>${k==='trailBps'&&!values[k]?'关闭':(k==='takeBps'?'+':'−')+values[k]/100+'%'}</b>`)+`</label>`).join('')}</div>`;
}
export function liveSettings(x){
  const c=x.probe;
  return `<div class="pp-live-bridge"><span class="${c?.markets?.length?'healthy':''}"><i class="dot"></i>OpenD</span>
    <small title="${esc(probeText(c))}">${esc(probeText(c).replace('OpenD ',''))}</small><span class="spacer"></span>
    ${act('paper-probe',x.probing?'检查中…':'检查连接','检查本机富途 OpenD 和行情权限','','pp-switch')}</div>
    <div class="pp-live-line"><span>调仓间隔</span><small>止盈止损随报价检查</small></div>
    ${segments('paper-minute',[[5,'5 分钟'],[15,'15 分钟'],[30,'30 分钟']],x.minutes,'blue pp-scope')}
    ${riskGrid(x.risk,true)}
    <p class="pp-note">止盈止损按成本计算，移动止损跟踪高点，填 0 关闭。<span class="warn">含手动持仓。</span></p>`;
}
export function livePanel(a,offline){
  const l=a.live||{},ok=!offline&&a.phase==='live';
  const line=(k,v)=>`<div class="pp-pair"><span>${k}</span><b>${v}</b></div>`;
  return `<div class="pp-auto-live">
    <div class="spread"><b>${esc(a.title)}</b><small>${a.minutes} 分钟调仓</small></div>
    <div class="pp-live-bridge"><span class="${ok?'healthy':''}"><i class="dot"></i>富途 OpenD</span>
    <span class="spacer"></span><b>${offline?'同步中断':liveName(a)}</b></div>
    <p class="pp-note ${ok?'':'warn'}" role="status">${offline?'请恢复连接后核对后台开关。':esc(a.message)}</p>
    ${!l.connected?'<p class="pp-note">请在电脑上启动并登录富途 OpenD。恢复有效行情后会自动执行。</p>':''}</div>
    ${riskGrid(a.protection,false)}
    ${line('选股信号日',esc(l.signalDay||'—'))}${line('风险检查','每次有效报价')}
    ${line('开启来源',esc(a.operator))}<p class="pp-note">管理全账户。仅连续交易时段执行，行情过期暂停，关闭保留持仓。</p>`;
}
export function liveGrant(d,p){
  return `<div class="pp-auto-live"><div class="spread"><b>盘中实时</b><small>每 ${p.interval} 分钟检查调仓</small></div>
    ${riskGrid(p,false)}</div>
    <p class="pp-note">日线选股，按富途盘中最新成交价模拟。入选标的回到昨收及以上才增持。止盈止损随报价检查，触发退出后当日不自动买回。</p>
    <p class="pp-note warn">包含现有 ${d.account.positions.length} 只持仓和后续手动买入的证券。此授权持续有效，重启或断线重连后会继续自动交易。</p>
    <p class="pp-note">请保持电脑服务和已登录的 OpenD 运行。休市、权限不足、断线或价格过期时无法执行止损，实际模拟成交价可能偏离触发线。</p>`;
}
export function monitor(a){
  const rows=a.live?.rows||[];
  if(!rows.length)return `<div class="pp-watch-blank"><b>盘中监控</b> ${esc(a.message)} · 暂无可执行报价</div>`;
  return `<table class="pp-table pp-watch-live"><thead><tr>${['盘中监控','持仓股数','实时价 USD','止盈价','生效止损价','行情时间','状态'].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr><td>${act('paper-inspect',esc(r.symbol),'联动主图 '+r.symbol,r.symbol,'pp-switch')} <small>${esc(r.role)}</small></td>
      <td>${r.qty?shares(r.qty):'—'}</td><td>${r.eligible?price(r.price):'—'}</td>
      <td class="up">${r.take?price(r.take):'—'}</td><td class="down">${r.stop?'<small>'+esc(r.stopType)+'</small> '+price(r.stop):'—'}</td>
      <td title="${esc(r.quoteAt)}">${esc(r.quoteAt?.slice(11,19)||'—')}</td>
      <td class="${r.eligible?'':'warn'}">${esc(r.reason||(r.qty?'监控中':'等待调仓'))}</td></tr>`).join('')}</tbody></table>`;
}
