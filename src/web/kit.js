import {icon} from './icons.js';
export {icon};
export const $ = (q,root=document)=>root.querySelector(q);
export const $$ = (q,root=document)=>Array.from(root.querySelectorAll(q));
export function esc(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
export function read(key,fallback){
  try {
    const v=JSON.parse(localStorage.getItem('aegis.'+key));
    if(v==null)return fallback;
    if(Array.isArray(fallback))return Array.isArray(v)?v.filter(s=>typeof s==='string'):fallback;
    if(fallback===null)return Number.isFinite(v)?v:null;
    if(typeof fallback==='object'){
      return Object.fromEntries(Object.keys(fallback).map(k=>[k,typeof v[k]==='boolean'?v[k]:fallback[k]]));
    }
    return typeof v===typeof fallback?v:fallback;
  }catch{return fallback;}
}
// Device storage is limited to chart presentation. Personal selections stay in memory.
export function remember(key,value){
  if(['stars','watch','symbol'].includes(key))return;
  try{localStorage.setItem('aegis.'+key,JSON.stringify(value));}catch{}
}
export const S={
  market:null, model:null, feed:{quotes:{},jobs:{}}, log:null, assets:new Map(), diag:new Map(), tape:new Map(),
  page:'desk', symbol:'QQQ', watch:'all', watchSort:'config', inspector:'quote', favorites:new Set(),
  interval:'D', range:126, unit:read('unit','native'), chartKind:'price', gridRange:63, gridLine:false, horizon:63,
  layers:read('layers',{ma:true,long:true,stop:true,vol:true}), candle:'candle', tv:'NASDAQ:QQQ',
  collapsed:read('collapsed',{watch:false,risk:false}), zoom:'', tool:'', density:read('density','normal'),
  dock:'signals', sort:'rank', sortDir:1, filter:'all', dockHeight:read('dockHeight',null),
  portfolio:'hold', scope:'hold', btTab:'months', backtest:null, replay:null, researchKey:'',
  freq:'W-FRI', compare:false, begin:'', end:'', trial:null, modal:'', flyout:'', mobilePane:'',plots:null,
  working:false, queue:0, jobsDone:new Map(), pendingSync:false, lastModel:0, invalid:false
};
export const routes={desk:'自选行情',portfolio:'投资组合',research:'策略研究',paper:'模拟交易',lab:'量化工作台'};
export const C={blue:'#2962FF',blue2:'#5689FF',up:'#089981',down:'#F23645',warn:'#FF9800',ink:'#D1D4DC',mute:'#787B86',
  surface:'#1E222D',bg:'#131722',grid:'#2A2E39',aqua:'#23BDB0',violet:'#AB85FE'};
export const portfolioColors=['#3776FF','#22B8A4','#A482FF','#DFA651','#49ACEE','#9B789A'];
export const finite=n=>n!==null&&n!==''&&n!==undefined&&Number.isFinite(+n);
export const fmt=(n,dp=2)=>finite(n)?Number(n).toLocaleString('en-US',{minimumFractionDigits:dp,maximumFractionDigits:dp}):'—';
export const signed=(n,dp=2)=>finite(n)?(+n>0?'+':'')+fmt(n,dp):'—';
export const money=(n,d=2)=>finite(n)?(n<0?'−':'')+'¥'+fmt(Math.abs(n),d):'—';
export const pct=(n,dp=2,sign=false)=>finite(n)?(sign?signed(n*100,dp):fmt(n*100,dp))+'%':'—';
export const side=n=>n>0?'up':n<0?'down':'muted';
export const nPrice=(n)=>finite(n)?fmt(n,(+n<120&&+n>0)?3:2):'—';
export const shortName=a=>a?.name?.replace(/\s*[(（](美|港|A)[)）]$/,'').replace(/\s+ETF/,'ETF')||'—';
export const marketName=a=>S.market.venues?.[a?.market]?.name||a?.market||'';
export const displayedQuote=s=>{const q=S.market.quotes[s];return S.unit==='native'&&q?.native?{...q,...q.native}:q;};
export const displayCurrency=s=>S.unit==='native'&&S.market.quotes[s]?.native?S.assets.get(s)?.currency:'CNY';
// 仅用于本地搜索和候选排序。落盘代码、挂牌市场和币种由服务端再次确认。
export function tickerAlias(value){
  let code=String(value||'').trim().toUpperCase();
  const pref=code.match(/^(US|HK|SH|SZ|JP|SG)\.([A-Z0-9-]{1,18})$/);
  if(pref)code=pref[2]+({US:'',HK:'.HK',SH:'.SH',SZ:'.SZ',JP:'.T',SG:'.SI'}[pref[1]]);
  else if(/^0\d{4}$/.test(code))code+='.HK';
  else code=code.replace(/\.US$/,'');
  code=code.replace(/\.SS$/,'.SH');
  if(/^\d{1,5}\.HK$/.test(code))code=String(Number(code.split('.')[0])).padStart(4,'0')+'.HK';
  if(/^(?:5\d{5}|1[568]\d{4})$/.test(code))code+=code[0]==='5'?'.SH':'.SZ';
  return code;
}
export const fxPct=n=>finite(n)&&n!==0&&Math.abs(n)<.00005
  ?(Math.abs(n)<.0000005?(n>0?'+<0.0001%':'−<0.0001%'):pct(n,4,true)):pct(n,2,true);
export const valueStyle=v=>v===null?'muted':side(v);
export const posSign=v=>String(v).startsWith('+')?'up':String(v).startsWith('-')?'down':'';
export function amount(n){if(!finite(n))return '—';return n>=1e8?fmt(n/1e8,2)+'亿':n>=1e4?fmt(n/1e4,1)+'万':fmt(n,0)}
export function shieldTag(value){
  const texts={'入选目标仓位':'入选','趋势/止损过滤':'趋势过滤','高溢价强平':'强平','回撤清仓':'清仓','溢价待核验':'待核验','溢价拦截':'溢价拦截','同源互斥':'同源互斥'};
  const cls={'入选目标仓位':'green','买入':'green','卖出':'red','趋势/止损过滤':'red','高溢价强平':'red','回撤清仓':'red','溢价拦截':'amber','溢价待核验':'amber'}[value]||'neutral';
  return `<span class="badge ${cls}" title="${esc(value)}">${esc(texts[value]||value)}</span>`;
}
export function act(action,html,label='',value='',cls=''){
  return `<button class="${cls}" type="button" data-act="${esc(action)}" data-value="${esc(value)}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${html}</button>`;
}
export const ib=(action,ic,label,value='',cls='',size=16)=>act(action,icon(ic,size),label,value,'icon-button '+cls);
export function segments(action,items,current,cls=''){
  return `<div class="segments ${cls}">${items.map(([k,v])=>`<button type="button" data-act="${action}" data-value="${esc(k)}" aria-pressed="${String(k)===String(current)}" class="${String(k)===String(current)?'active':''}">${v}</button>`).join('')}</div>`;
}
export function tabbar(action,items,current,cls=''){
  return `<div role="tablist" class="tabbar ${cls}">${items.map(([k,v,n])=>`<button type="button" role="tab" data-act="${action}" data-value="${esc(k)}" aria-selected="${String(k)===String(current)}">${v}${n!=null?`<span class="count">${esc(n)}</span>`:''}</button>`).join('')}</div>`;
}
export const empty=(text,op='',ic='chart')=>`<div class="empty">${icon(ic,26)}<div>${esc(text)}</div>${op}</div>`;
export const spinner=(text='计算中…')=>`<div class="empty spinbox"><i class="spin"></i>${esc(text)}</div>`;
export const section=(name,right='',ic='')=>`<div class="section-title"><h3>${ic?icon(ic,16):''}${esc(name)}</h3><div class="inline">${right}</div></div>`;
export function spark(points,color,id){
  if(!points?.length || points.length<2) return '';
  const min=Math.min(...points),amp=Math.max(1e-9,Math.max(...points)-min);
  const line=points.map((p,i)=>((i/(points.length-1))*74).toFixed(1)+','+(25-(p-min)/amp*22).toFixed(1)).join(' ');
  return `<svg class="spark" viewBox="0 0 74 28" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sp-${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".28"/><stop offset="1" stop-color="${color}" stop-opacity=".01"/></linearGradient></defs><polygon points="0,28 ${line} 74,28" fill="url(#sp-${id})"/><polyline points="${line}" fill="none" stroke="${color}" stroke-linecap="round" stroke-width="1.45" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}
export function toast(text,type='good',duration=3500){
  if(!text)return;
  const el=document.createElement('div');el.className='toast '+type;
  el.innerHTML=icon(type==='bad'?'alert':type==='good'?'check':'info',17)+'<span>'+esc(text)+'</span>';
  $('#alerts').appendChild(el);setTimeout(()=>el.remove(),duration);el.onclick=()=>el.remove();
}
export function csv(records,name){
  if(!records?.length){toast('当前没有可导出的记录','info');return;}
  const columns=Object.keys(records[0]);
  function cell(v){
    let s=v==null?'':String(v);
    if(typeof v==='string' && /^\s*[=+\-@\t\r]/.test(s) && !/^[+-]?[\d,.]+%?$/.test(s)) s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  }
  const body=[columns.map(cell).join(','),...records.map(r=>columns.map(c=>cell(r[c])).join(','))].join('\r\n');
  const link=document.createElement('a');const url=URL.createObjectURL(new Blob(['\ufeff',body],{type:'text/csv;charset=utf-8'}));
  link.href=url;link.download='Aegis_'+name+'_'+(S.market.date||'data')+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),8000);
}
export function getInputs(form){
  const out={};for(const input of $$('input[name],select[name]',form)){
    if(input.type==='checkbox')out[input.name]=input.checked;
    else if(input.type==='number')out[input.name]=input.value===''?null:input.valueAsNumber;
    else out[input.name]=input.value.trim();
  }
  return out;
}
export function parameterInputs(keys,values){
  return keys.map(k=>{
    const [min,max,step,title,unit]=S.market.schema[k];
    const scale=unit==='%'?100:unit==='‱'?10000:1;
    const display=n=>+((n*scale).toFixed(5));
    return `<label class="field"><span>${title}</span><div class="with-unit"><input type="number" required name="${k}" value="${display(values[k])}" min="${display(min)}" max="${display(max)}" step="${display(step)}" data-scale="${scale}" aria-label="${title}"><em>${unit}</em></div></label>`;
  }).join('');
}
export function parsedParameters(form){
  if(!form.reportValidity())throw Error('请核对参数的取值范围。');
  return Object.fromEntries($$('input[data-scale]',form).map(i=>[i.name,Number((i.valueAsNumber/Number(i.dataset.scale)).toFixed(9))]));
}
export function command(action,value='',extra={}){
  document.dispatchEvent(new CustomEvent('aegis-act',{detail:{action,value,...extra}}));
}
export let plotlyReady;
export function plotly(){
  if(!plotlyReady){
    plotlyReady=new Promise((resolve,reject)=>{
      const js=document.createElement('script');js.src='./vendor/plotly.min.js';
      js.onload=()=>resolve(window.Plotly);js.onerror=()=>{plotlyReady=null;reject(Error('本地图表库无法加载，请核对安装目录。'));};
      document.head.appendChild(js);
    });
  }
  return plotlyReady;
}
const observer=new ResizeObserver(entries=>{for(const {target} of entries){
  if(target.isConnected && target.offsetWidth>0 && target._fullLayout)window.Plotly?.Plots.resize(target).catch(()=>{});
}});
export function purge(root){
  if(!root)return;
  $$('.js-plotly-plot',root).forEach(el=>{observer.unobserve(el);window.Plotly?.purge(el);});
}
export async function showPlot(element,figure,overrides={}){
  if(!element||!figure)return;
  const P=await plotly();
  if(!element.isConnected)return;
  const fig=structuredClone(figure);
  const layout={...fig.layout,autosize:true,font:{...fig.layout.font,size:12},paper_bgcolor:C.surface,
    plot_bgcolor:C.bg,showlegend:fig.layout.showlegend??true,...overrides};
  delete layout.height;delete layout.width;
  element.innerHTML='';
  await P.newPlot(element,fig.data,layout,{displaylogo:false,responsive:true,displayModeBar:false,scrollZoom:false,
    doubleClick:'reset',toImageButtonOptions:{format:'png',scale:2}});
  if(element.isConnected)observer.observe(element);
  return element;
}
