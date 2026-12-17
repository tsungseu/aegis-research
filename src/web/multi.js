/* 多股同列。共用最近 N 个交易日的并集，各交易所没有行情的日期保留为空。 */
import {S,$,$$,act,ib,esc,pct,nPrice,amount,side,finite,shortName,segments,empty,displayCurrency,C} from './kit.js';
import {filtered,flag} from './quotes.js';
import {rpc} from './bridge.js';
import {deriveBars} from './bars.js';

const spans=[[21,'1月'],[63,'3月'],[126,'6月'],[252,'1年']];
const viewW=440,viewH=160;
const fix=n=>n.toFixed(2);
const rgb=(up)=>up?C.up:C.down;

function seriesFor(asset,source){
  const rows=deriveBars(source,S.model.options.strategy,'D',displayCurrency(asset.symbol)!=='CNY');
  const map=new Map();
  rows.forEach((b,i)=>map.set(b.time,{...b,delta:i?b.close/rows[i-1].close-1:null}));
  return {asset,rows,map};
}
function draw(item,days){
  const {map}=item,values=days.map(d=>map.get(d)),visible=values.filter(Boolean);
  if(!visible.length)return '<div class="no-tile">区间内暂无日线</div>';
  const highest=Math.max(...visible.map(b=>b.high)),lowest=Math.min(...visible.map(b=>b.low));
  const volumeMax=Math.max(1,...visible.map(b=>b.volume));
  const bw=viewW/values.length,x=i=>bw*(i+.5),w=Math.max(.7,bw*.66);
  const y=px=>8+(highest-px)/(highest-lowest||1)*115;
  let candles='',volume='',ma='',line='',started=false;
  values.forEach((b,i)=>{
    if(!b)return;
    const color=rgb(b.close>=b.open),center=fix(x(i)),left=fix(x(i)-w/2);
    const height=30*b.volume/volumeMax;
    volume+=`<rect fill="${color}" opacity=".56" x="${left}" y="${fix(159-height)}" width="${fix(w)}" height="${fix(height)}"/>`;
    if(S.gridLine){
      line+=(line?'L':'M')+center+' '+fix(y(b.close));
    }else{
      candles+=`<path stroke="${color}" vector-effect="non-scaling-stroke" d="M${center} ${fix(y(b.high))}V${fix(y(b.low))}"/>
      <rect fill="${color}" x="${left}" y="${fix(y(Math.max(b.open,b.close)))}" width="${fix(w)}" height="${fix(Math.max(1,Math.abs(y(b.close)-y(b.open))))}"/>`;
    }
    if(finite(b.ma)&&b.ma<=highest&&b.ma>=lowest){ma+=(started?'L':'M')+center+' '+fix(y(b.ma));started=true;}
    else started=false;
  });
  const trace=(d,col)=>d?`<path d="${d}" stroke="${col}" stroke-width="1.25" fill="none" vector-effect="non-scaling-stroke"/>`:'';
  return `<div class="tile-graph"><svg viewBox="0 0 ${viewW} ${viewH}" preserveAspectRatio="none" aria-hidden="true">
    <path stroke="#262e3e" stroke-width="1" vector-effect="non-scaling-stroke" d="M0 7H440M0 65H440M0 124H440M110 0V160M220 0V160M330 0V160"/>
    ${volume}${candles}${trace(line,'#4f91ff')}${trace(ma,'#eeb256')}</svg>
    <i class="tile-pointer" hidden></i></div><div class="tile-prices"><span>${nPrice(highest)}</span><span>${nPrice(lowest)}</span></div>`;
}
function tile(item,days){
  const {asset:a}=item,s=a.symbol;
  return `<section class="multi-tile stack ${S.symbol===s?'current':''}" data-tile="${esc(s)}">
    <header>${act('select',flag(a)+'<b>'+esc(s)+'</b><span class="truncate">'+esc(shortName(a))+'</span>','联动报价 '+s,s,'tile-link')}
    <span class="tile-ccy">${displayCurrency(s)}</span>${ib('grid-open','expand','打开 '+s+' K 线',s,'mini',13)}</header>
    <div class="tile-summary"></div><div class="tile-plot" data-act="select" data-value="${esc(s)}">${draw(item,days)}</div>
    </section>`;
}
function point(items,nodes,days,i){
  nodes.forEach((node,index)=>{
    const item=items[index],s=item.asset.symbol;
    const bar=i===null?item.map.get(item.rows.at(-1)?.time):item.map.get(days[i]);
    const cursor=$('.tile-pointer',node);
    if(cursor){
      cursor.hidden=i===null;
      cursor.style.left=(i+.5)/days.length*100+'%';
    }
    $('.tile-summary',node).innerHTML=bar?`<span>${bar.time}</span><b class="${side(bar.delta)}">${nPrice(bar.close)}　${pct(bar.delta,2,true)}</b>
      <span class="tile-volume">量 ${amount(bar.volume)}</span>`:
      `<span>${esc(days[i]||s)}</span> <span>当日无交易记录</span>`;
  });
}
export async function renderGrid(body,getTape,stale){
  const all=filtered().filter(a=>S.market.quotes[a.symbol]);
  if(!all.length){
    body.innerHTML=empty('当前分组没有可以对照的行情。',act('watch','查看全部','','all','btn tight'),'tiles');return;
  }
  const first=Math.max(0,all.findIndex(a=>a.symbol===S.symbol));
  const start=4*Math.floor(first/4),shown=all.slice(start,start+4);
  const missing=shown.filter(a=>!getTape(a.symbol)).map(a=>a.symbol);
  if(missing.length){
    const {tapes}=await rpc('tapes',{symbols:missing});
    if(stale())return;
    for(const [s,tape] of Object.entries(tapes))S.tape.set(s,JSON.parse(tape));
  }
  const items=shown.map(a=>seriesFor(a,getTape(a.symbol)));
  const days=[...new Set(items.flatMap(item=>item.rows.map(b=>b.time)))].sort().slice(-S.gridRange);
  const prev=all[(start?start-4:4*Math.floor((all.length-1)/4))].symbol,next=all[start+4]?.symbol||all[0].symbol;
  const pages=Math.ceil(all.length/4);
  body.innerHTML=`<div class="multi-charts scroll count-${items.length}">${items.map(item=>tile(item,days)).join('')}</div>
    <div class="chart-foot grid-foot">${segments('grid-range',spans,S.gridRange,'flat')}<span class="spacer"></span>
     <small class="range-dates">${esc(days[0])} 至 ${esc(days.at(-1))}</small>
     <small class="ma-caption">MA${S.model.options.strategy.ma_window}</small><span class="spacer"></span>
     ${pages>1?ib('select','prev','上一组同列标的',prev,'mini',14):''}<small class="grid-page">${start/4+1} / ${pages}</small>${pages>1?ib('select','next','下一组同列标的',next,'mini',14):''}</div>`;
  const nodes=$$('.multi-tile',body);
  let active=-1;
  point(items,nodes,days,null);
  for(const el of $$('.tile-graph',body)){
    el.onpointermove=e=>{
      const r=el.getBoundingClientRect();
      const i=Math.max(0,Math.min(days.length-1,Math.floor((e.clientX-r.left)/r.width*days.length)));
      if(active!==i){active=i;point(items,nodes,days,i);}
    };
    el.onpointerleave=()=>{active=-1;point(items,nodes,days,null);};
  }
}
