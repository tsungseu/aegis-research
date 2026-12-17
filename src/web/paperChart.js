import {$,C,esc,side,fmt,amount,empty,spinner,segments,icon,act} from './kit.js';
import {rpc} from './bridge.js';

let serial=0,chart=null,loaded=null,period=63,shape='candle';
let observed=null,series=null,lines=[],legendUpdate=null;
function snapshot(q,d){
  const enabled=d?.auto?.enabled&&d.auto.execution==='live';
  const rule=enabled&&d.auto.live?.rows.find(r=>r.symbol===q.symbol);
  const avg=d?.account?.positions?.find(r=>r.symbol===q.symbol)?.avg;
  return {enabled,q,rule,avg};
}
function levels(){
  if(!observed?.enabled||!observed.q.live)return [];
  const {q,rule,avg}=observed;
  const rate=shape==='intraday'?1:q.rate;
  return [['止盈',rule?.take,C.up],['止损',rule?.stop,C.down],['成本',avg,'#a095cf'],
    ['实时',q.price,'#2962ff']].filter(x=>x[1]>0).map(([label,p,color])=>({title:label,price:p/rate,color}));
}
function overlay(){
  if(!series)return;
  const L=window.LightweightCharts;
  const next=levels();
  if(next.length!==lines.length){
    for(const l of lines)series.removePriceLine(l);
    lines=next.map(o=>series.createPriceLine({...o,lineWidth:1,axisLabelVisible:true,
       lineStyle:o.title==='实时'?L.LineStyle.Solid:L.LineStyle.Dashed}));
  }else next.forEach((o,i)=>lines[i].applyOptions(o));
}
function sample(row){
  // Use local clock components on a neutral axis, without browser time zone conversions.
  const [minute,open,high,low,close]=row;
  return {time:Date.parse(minute+':00Z')/1000,open,high,low,close,minute};
}
export function updateQuote(q,d){
  observed=snapshot(q,d);
  if(!loaded||loaded.symbol!==q.symbol)return;
  if(q.live&&q.sample){
    loaded.samples??=[];
    const tail=loaded.samples.at(-1);
    if(!tail||tail[0]<q.sample[0])loaded.samples.push(q.sample);
    else if(tail[0]===q.sample[0])loaded.samples[loaded.samples.length-1]=q.sample;
    if(shape==='intraday'&&(!tail||tail[0]<=q.sample[0])){
      if(!series)paint();
      else{const bar=sample(q.sample);series.update(bar);legendUpdate?.(bar);}
    }
  }
  overlay();
}
export function destroy(){
  serial++;loaded=null;series=null;lines=[];legendUpdate=null;observed=null;
  if(chart)chart.remove();
  chart=null;
}
function toolbar(){
  const el=$('#paper-interval');if(!el)return;
  const types=[['candle',icon('candles',15)+' 日 K'],['line',icon('curve',15)+' 走势']];
  if(observed?.enabled)types.unshift(['intraday','盘中']);
  el.innerHTML=segments('paper-shape',types,shape)+
    '<span class="spacer"></span>'+(shape==='intraday'?'<small title="仅含本次开启后收到的有效报价">1 分钟 · USD</small>':
    segments('paper-days',[[21,'1 月'],[63,'3 月'],[110,'全部']],period,'flat'))+
    act('paper-fit',icon('reset',15),'复位图表','','icon-button');
}
function fit(){
  if(chart&&shape==='intraday'){
    const n=loaded.samples?.length||0;
    chart.timeScale().setVisibleLogicalRange({from:n-61,to:n+6});
    return;
  }
  if(chart&&loaded?.bars.length)chart.timeScale().setVisibleLogicalRange({
    from:Math.max(0,loaded.bars.length-period)-.7,to:loaded.bars.length+1.5});
}
export function handleChart(action,value){
  if(action==='paper-days')period=Number(value);
  if(action==='paper-shape'){shape=value;if(loaded)paint();}
  toolbar();fit();
}
function paint(){
  const L=window.LightweightCharts,el=$('#paper-graph');
  if(chart){chart.remove();chart=null;}
  el.innerHTML='';series=null;lines=[];legendUpdate=null;
  const intraday=shape==='intraday',live=observed?.enabled&&observed.q.live;
  const bars=intraday?(loaded.samples||[]).map(sample):
    loaded.bars.map(([time,open,high,low,close,volume])=>({time,open,high,low,close,volume}));
  if(!bars.length){
    $('#paper-ohlc').textContent=intraday?'富途 OpenD · 仅记录开启后的有效报价':'';
    el.innerHTML=empty(intraday?'尚无盘中记录。请在交易时段连接行情并选择监控中的证券。':'这只证券暂无可用日线');return;
  }
  const last=bars.at(-1),precision=last.close<1?4:last.close<100?3:2;
  const priceFormat={type:'price',precision,minMove:10**-precision};
  chart=L.createChart(el,{autoSize:true,layout:{background:{type:L.ColorType.Solid,color:C.bg},
    textColor:'#96A3B9',fontSize:11,fontFamily:'"Segoe UI","Microsoft YaHei UI",sans-serif',attributionLogo:true},
    grid:{vertLines:{color:'#222836'},horzLines:{color:'#282E3B'}},
    rightPriceScale:{minimumWidth:64,borderColor:C.grid,scaleMargins:{top:.1,bottom:intraday ? .12 : .26}},
    timeScale:{borderColor:C.grid,barSpacing:8,minBarSpacing:.1,rightOffset:2,timeVisible:intraday,secondsVisible:false,
      tickMarkFormatter:t=>intraday?new Date(t*1000).toISOString().slice(11,16):String(t).slice(5)},
    localization:{locale:'zh-CN',dateFormat:'yyyy-MM-dd'},
    crosshair:{mode:L.CrosshairMode.Normal,vertLine:{color:'#66738A'},horzLine:{color:'#66738A'}}});
  const options={priceFormat,lastValueVisible:!live,priceLineVisible:!live,autoscaleInfoProvider:base=>{
    const info=base(),range=info?.priceRange;
    if(range)for(const {price} of levels()){
      range.minValue=Math.min(range.minValue,price);
      range.maxValue=Math.max(range.maxValue,price);
    }
    return info;
  }};
  if(shape==='line'){
    series=chart.addSeries(L.AreaSeries,{...options,lineWidth:2,lineColor:'#558BFF',topColor:'#2962FF5C',bottomColor:'#2962FF00'});
    series.setData(bars.map(b=>({time:b.time,value:b.close})));
  }else{
    series=chart.addSeries(L.CandlestickSeries,{...options,upColor:C.up,downColor:C.down,wickUpColor:C.up,wickDownColor:C.down,
      borderUpColor:C.up,borderDownColor:C.down,priceLineStyle:L.LineStyle.Dashed});
    series.setData(bars);
  }
  overlay();
  if(!intraday){
    const vol=chart.addSeries(L.HistogramSeries,{priceFormat:{type:'volume'},priceScaleId:'vol',lastValueVisible:false,priceLineVisible:false});
    vol.priceScale().applyOptions({scaleMargins:{top:.82,bottom:.02}});
    vol.setData(bars.map(b=>({time:b.time,value:b.volume,color:b.close>=b.open?'#089981B0':'#F23645AD'})));
  }
  const positions=new Map(bars.map(b=>[b.time,b]));
  const line=$('#paper-ohlc');
  function legend(b){
    line.innerHTML='<span>'+esc(intraday?b.minute.slice(5).replace('T',' '):b.time)+'</span>'+[['开','open'],['高','high'],['低','low'],['收','close']]
      .map(([name,k])=>'<span>'+name+' <b class="'+side(b.close-b.open)+'">'+fmt(b[k],precision)+'</b></span>').join('')+
      (intraday?'<span>订阅后采样 · 当地时间</span>':'<span>量 <b>'+amount(b.volume)+'</b></span>');
  }
  let current=last,hover=null;
  legendUpdate=b=>{current=b;positions.set(b.time,b);legend(positions.get(hover)||b);};
  legend(last);chart.subscribeCrosshairMove(p=>{hover=p.time;legend(positions.get(hover)||current);});fit();
}
export async function drawChart(q,d){
  destroy();
  observed=snapshot(q,d);
  if(!observed.enabled&&shape==='intraday')shape='candle';
  const current=serial,el=$('#paper-graph');
  if(!el||!q)return;
  toolbar();el.innerHTML=spinner('正在读取日线…');
  $('#paper-ohlc').textContent='';
  try{
    const {paper}=await rpc('paperBars',{symbol:q.symbol});
    if(current!==serial||!el.isConnected)return;
    loaded=paper;paint();
    if(observed?.q.live)updateQuote(observed.q,d);
  }catch(e){
    if(current===serial&&el.isConnected)el.innerHTML=empty(e.message,act('paper-retry','重新加载','','','btn tight'));
  }
}
