import {S,$,$$,C,act,ib,icon,esc,nPrice,finite,fmt,signed,pct,side,shortName,amount,marketName,tabbar,segments,empty,spinner,command,showPlot,purge,toast,remember} from './kit.js';
import {rpc} from './bridge.js';
import {deriveBars,rangeIndices} from './bars.js';

const library=window.LightweightCharts;
const colors={ma:'#F0B750',long:'#618EFF',stop:'#F85569',vol:'#97A6BD'};
const periods=[['D','日'],['W','周'],['M','月']];
const spans=[[21,'1月'],[63,'3月'],[126,'6月'],[252,'1年'],[756,'3年'],[0,'全部']];
const kinds=[['price','K 线'],['grid','多股同列'],['years','历年对比'],['cone','概率锥'],['tv','TradingView']];
let chart,series,bars,tapeId='',chartId=0,measurement=null,ndx=null;
const analysisCache=new Map();
const keyOf=(symbol,horizon)=>[S.market.signature,symbol,horizon].join('|');

export function teardown(){
  chartId++;dropMeasure();
  if(chart){chart.remove();chart=null;series=null;}
  bars=null;purge($('#chart'));
}
export function resetTape(){
  S.tape.clear();analysisCache.clear();ndx=null;
}
export function quoteTitle(){
  const el=$('#quote-head');if(!el)return;
  const sym=S.symbol,q=S.market.quotes[sym],a=S.assets.get(sym),fav=S.favorites.has(sym);
  const local=['price','grid'].includes(S.chartKind);
  const native=S.unit==='native'&&a.currency!=='CNY'&&local&&q?.native;
  let last=q?.last,delta=q?.delta;
  if(native){
    last=q.native.last;delta=q.native.delta;
  }
  const tv=S.chartKind==='tv',idx=tv&&S.tv!==a.tv_symbol;
  const unit=native?a.currency:'CNY';
  const diff=finite(delta)?last-last/(1+delta):null;
  const star=act('star',icon('star',17,fav),fav?'取消星标':'添加星标',sym,'icon-button star '+(fav?'starred':''));
  const name=`<button class="instrument ${sym.length>10?'long-code':''}" data-act="search" title="${esc(sym)} · 切换标的"><strong class="truncate">${esc(sym)}</strong><span class="sname truncate">${esc(shortName(a))}</span>${icon('chevron',14)}</button>`;
  const price=last?`<b class="last-price ${side(delta)}">${nPrice(last)}</b><span class="change ${side(delta)}"><span class="cash-change">${signed(diff,last<120?3:2)}</span> ${pct(delta,2,true)}</span>`:'<span class="muted">等待行情</span>';
  const unitSwitch=a.currency!=='CNY'&&local?act('toggle-unit',unit+icon('chevron',11),'切换自选、报价和 K 线的计价货币','','unit-switch'):`<span class="chip">${unit}</span>`;
  const status=`<div class="inline head-price">${price}${unitSwitch}</div>`;
  const tvTitle=`<span class="tv-logo">TradingView</span><span class="tv-name truncate">${esc(S.tv)}</span>${idx?'<span class="chip">独立观察</span>':''}`;
  el.innerHTML=`<div class="inline shrink title-core">${ib('pane','list','显示行情列表','watch','only-mobile')}${tv?tvTitle:
    star+name+`<span class="market-tag ${a.market}">${esc(a.market)}</span>`+status}</div>
    <div class="inline head-actions">${!tv&&q?`<small class="asof-text">${q.date}</small>`:''}
    ${!tv&&S.chartKind!=='grid'?ib('camera','camera','保存图表图片'):''}${ib('zoom',S.zoom==='chart'?'shrink':'expand',S.zoom==='chart'?'恢复布局':'最大化图表','chart')}
    ${ib('pane','paneRight','显示报价详情与策略监控','risk','compact-trigger')}</div>`;
}
export function layerLabels(){
  const n=S.model.options.strategy.ma_window;
  return [['ma','MA'+n],['long','MA'+(n===60?120:60)],['stop','吊灯止损'],['vol','成交量']];
}
function toolbar(isNdx=false){
  const price=S.chartKind==='price'||isNdx;
  return `<div class="toolbar chart-bar">${tabbar('chart-kind',kinds,S.chartKind)}
    <span class="spacer"></span>
    ${price?`<div class="inline price-tools">
      ${segments('period',periods,S.interval,'flat')}<i class="separator"></i>
      ${ib('candle',S.candle==='line'?'curve':'candles',S.candle==='line'?'切换为蜡烛图':'切换为收盘线','','mini chart-type',17)}
      ${act('fly',icon('layers',15)+'<span>指标</span>'+icon('chevron',12),'显示或隐藏指标','layers','indicator-btn')}
      ${ib('measure','ruler','区间测量，依次点击两个价位','','mini measure-tool')}
    </div>`:S.chartKind==='cone'?segments('horizon',[[21,'21 日'],[63,'63 日'],[126,'126 日']],S.horizon,'flat'):
    S.chartKind==='grid'?segments('grid-style',[['candle','日 K'],['line','收盘线']],S.gridLine?'line':'candle','flat grid-style'):
    S.chartKind==='years'?'<span class="caption years-note">每年首个交易日 = 1</span>':''}
  </div>`;
}
function tvControls(){
  const items=new Map(S.market.watch.map(a=>[a.tv_symbol,a.label]));
  for(const a of S.market.assets)if(a.tv_symbol&&!items.has(a.tv_symbol))items.set(a.tv_symbol,a.name);
  if(!items.has(S.tv))items.set(S.tv,S.tv);
  return `<form id="tv-controls" class="toolbar" data-form="tv">
    <select id="tv-select" aria-label="TradingView 自选">${[...items].map(([key,label])=>`<option value="${esc(key)}" ${key===S.tv?'selected':''}>${esc(label)}</option>`).join('')}</select>
    <input name="ticker" required maxlength="54" placeholder="NASDAQ:QQQ" aria-label="TradingView 代码" value="${esc(S.tv)}"><button class="btn tight">切换</button>
    <span class="spacer"></span>
    <a target="_blank" rel="noopener noreferrer" title="打开完整图表" class="inline" href="https://www.tradingview.com/chart/?symbol=${encodeURIComponent(S.tv)}">${icon('upRight',15)}<span>在新窗口打开</span></a>
  </form>`;
}
function getTape(symbol){
  if(S.tape.has(symbol))return S.tape.get(symbol);
  const src=S.market.tapes[symbol];
  if(src){const tape=JSON.parse(src);S.tape.set(symbol,tape);return tape;}
}
function localLayout(index=false){
  return `<div class="market-canvas" id="market-canvas"><div id="price-chart"></div>
    <div id="overlay"><div id="ohlc" class="inline"></div><div id="legends"></div></div>
    <div id="measure-card" hidden></div></div>
    <div class="chart-foot">${segments('range',spans,S.range,'flat')}<span class="spacer"></span>
    <span class="chart-context">${index?'NDX · 指数点位':'复权日线'}</span>
    ${ib('reset-chart','reset','复位图表','','mini',14)}</div>`;
}
export async function renderChart(preserve=false){
  const el=$('#chart');if(!el)return;
  const prior=preserve&&chart?chart.timeScale().getVisibleLogicalRange():null;
  teardown();const id=chartId;
  const kind=S.chartKind,sym=S.symbol,q=S.market.quotes[sym],tv=kind==='tv',index=tv&&S.tv==='NASDAQ:NDX';
  el.innerHTML=`<div class="quote-head spread" id="quote-head"></div>${toolbar(index)}${tv?tvControls():''}<div id="chart-body" class="stack">${spinner('正在读取图表…')}</div>`;
  const body=$('#chart-body');quoteTitle();
  if(!q&&!tv&&kind!=='grid'){
    body.innerHTML=empty((S.market.coverage||S.market).date?'当前标的尚无本地日线':'先同步行情，建立本地数仓',
      act('sync',icon('refresh',15)+'同步数据','','','btn primary')+act('assets','核对标的池','','','btn link'));
    return;
  }
  try{
    if(kind==='price'||index){
      const a=S.assets.get(sym);
      let source=index?ndx:getTape(sym);
      if(!source){
        const result=await rpc(index?'ndx':'tape',{symbol:sym});if(id!==chartId)return;
        source=JSON.parse(result.tape);
        if(index)ndx=source;else S.tape.set(sym,source);
      }
      if(index&&!S.feed.jobs.index)command('ndx-sync');
      if(!source.length){
        body.innerHTML=index?empty('NDX 暂无本地数据，可重新同步或在 TradingView 查看。',act('ndx-sync','同步指数','','force','btn tight'),'chart'):empty('暂无价格数据');
        return;
      }
      quoteTitle();
      let native=!index&&a.currency!=='CNY'&&S.unit==='native';
      if(native&&source.some(row=>!row[6])){
        native=false;S.unit='CNY';remember('unit','CNY');quoteTitle();
        toast('缺少历史汇率，图表保留人民币价格。','info');
      }
      const p=S.model.options.strategy;
      bars=deriveBars(source,p,S.interval,native);
      const tapeKey=[index?'^NDX':sym,S.interval,S.unit].join('|');
      body.innerHTML=(index?`<div class="ndx-note inline">${icon('info',14)}<span>NDX · 指数组件受限，显示本地 ^NDX 日线 · ${source.at(-1)[0]}</span><span class="spacer"></span>${ib('ndx-sync','refresh','同步指数行情','force','mini',13)}</div>`:'')+localLayout(index);
      drawPriceChart(tapeKey===tapeId?prior:null);
      tapeId=tapeKey;
    }else if(kind==='grid'){
      const {renderGrid}=await import('./multi.js');if(id!==chartId)return;
      await renderGrid(body,getTape,()=>id!==chartId);
    }else if(tv){
      const {widget}=await rpc('tv',{symbol:S.tv});if(id!==chartId)return;
      body.innerHTML='<iframe title="TradingView 深色行情" id="tv-frame" allow="fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      $('#tv-frame').srcdoc=widget;
    }else{
      const key=keyOf(sym,S.horizon);
      if(!analysisCache.has(key)){
        const {analysis}=await rpc('analysis',{symbol:sym,horizon:S.horizon});
        if(id!==chartId)return;analysisCache.set(key,analysis);
        if(analysisCache.size>12)analysisCache.delete(analysisCache.keys().next().value);
      }
      const analysis=analysisCache.get(key),cone=kind==='cone',fig=analysis[kind];
      if(!fig){body.innerHTML=empty('可用历史不足。');return;}
      body.innerHTML=(cone?`<div class="cone-stats">${Object.entries(analysis.stats).map(([k,v])=>`<div><span>${esc(k)}</span><b class="${k.includes('概率')?'bright':side(parseFloat(v))}">${esc(v)}</b></div>`).join('')}</div>`:'')+
        '<div class="plot" id="analytical-plot"></div>'+(cone?'<div class="sim-note">基于历史收益分布的情景推演，P10–P90 区间不代表收益保证。</div>':'');
      await showPlot($('#analytical-plot'),fig,{margin:{t:38,b:38,l:54,r:24}});
    }
  }catch(error){if(id===chartId)body.innerHTML=empty(error.message,act('retry-chart','重试','','','btn tight'),'alert');}
}
export function indexChanged(){
  ndx=null;
  if(S.chartKind==='tv'&&S.tv==='NASDAQ:NDX'&&S.page==='desk')renderChart();
}

function formatDay(t){
  if(typeof t==='string')return t;
  if(typeof t==='number')return new Date(t*1000).toISOString().slice(0,10);
  return [t.year,String(t.month).padStart(2,'0'),String(t.day).padStart(2,'0')].join('-');
}
function drawPriceChart(prior){
  if(!library)throw Error('未找到本地 Lightweight Charts 图表库。');
  const L=library,last=bars.at(-1),precision=last.close<120?3:2;
  const format={type:'price',precision,minMove:10**-precision};
  const panel=$('#price-chart');
  const bx=L.LineStyle.Dashed;
  const dims={color:'#465169',labelBackgroundColor:'#424F66',style:bx};
  chart=L.createChart(panel,{
    autoSize:true,layout:{background:{type:L.ColorType.Solid,color:C.bg},textColor:'#9CA6BA',fontSize:11,
      fontFamily:'"Segoe UI","Microsoft YaHei UI",sans-serif',attributionLogo:true},
    grid:{vertLines:{color:'#242936'},horzLines:{color:'#272C38'}},
    rightPriceScale:{borderColor:'#303745',minimumWidth:67,scaleMargins:{top:.18,bottom:S.layers.vol ? .235 : .08}},
    timeScale:{borderColor:'#303745',timeVisible:false,rightOffset:4,minBarSpacing:.1,fixLeftEdge:false,
      tickMarkFormatter:(t,typ)=>{const d=formatDay(t);return typ===0?d.slice(0,4):typ===1?(+d.slice(5,7))+'月':d.slice(5);}},
    localization:{locale:'zh-CN',timeFormatter:formatDay},
    crosshair:{mode:L.CrosshairMode.Normal,vertLine:dims,horzLine:dims},handleScroll:{vertTouchDrag:false},
  });
  const {up,down}=C;
  if(S.candle==='line'){
    series=chart.addSeries(L.AreaSeries,{priceFormat:format,lineColor:'#4C8CFF',lineWidth:2,topColor:'#2962FF4D',bottomColor:'#2962FF00',priceLineColor:'#478AFF'});
    series.setData(bars.map(b=>({time:b.time,value:b.close})));
  }else{
    series=chart.addSeries(L.CandlestickSeries,{priceFormat:format,upColor:up,downColor:down,wickUpColor:up,wickDownColor:down,
      borderUpColor:up,borderDownColor:down,priceLineStyle:L.LineStyle.Dashed});
    series.setData(bars.map(({time,open,high,low,close})=>({time,open,high,low,close})));
  }
  for(const key of ['ma','long','stop']){
    if(!S.layers[key]||!bars.some(b=>finite(b[key])))continue;
    const ma=chart.addSeries(L.LineSeries,{priceFormat:format,color:colors[key],lineWidth:1.5,
      lineStyle:key==='stop'?bx:L.LineStyle.Solid,lastValueVisible:false,priceLineVisible:false,crosshairMarkerVisible:false});
    ma.setData(bars.filter(b=>finite(b[key])).map(b=>({time:b.time,value:b[key]})));
  }
  if(S.layers.vol){
    const v=chart.addSeries(L.HistogramSeries,{priceFormat:{type:'volume'},priceScaleId:'volume',lastValueVisible:false,priceLineVisible:false});
    v.priceScale().applyOptions({scaleMargins:{top:.822,bottom:.015}});
    v.setData(bars.map(b=>({time:b.time,value:b.volume,color:b.close>=b.open?'#089981A6':'#F23645A6'})));
  }
  const map=new Map(bars.map(b=>[b.time,b])),legend=$('#legends');
  legend.innerHTML=layerLabels().filter(([key])=>S.layers[key]).map(([k,t])=>`<span style="color:${colors[k]}" class="legend-${k}"><i></i>${t}<b id="leg-${k}"></b></span>`).join('');
  const ohlc=$('#ohlc');
  let current;
  const show=b=>{
    if(!b||b===current)return;current=b;
    const m=b.close>=b.open?'up':'down';
    ohlc.innerHTML=`<span class="day-label">${b.time}</span>${[['开','open'],['高','high'],['低','low'],['收','close']].map(([k,v])=>`<span>${k} <b class="${m}">${fmt(b[v],precision)}</b></span>`).join('')}<b class="daily-percent ${side(b.delta)}">${pct(b.delta,2,true)}</b>`;
    for(const key of ['ma','long','stop','vol']){
      const label=$('#leg-'+key);
      if(label)label.textContent=key==='vol'?amount(b.volume):fmt(b[key],precision);
    }
  };
  show(last);
  chart.subscribeCrosshairMove(e=>{
    show((e.time&&map.get(formatDay(e.time)))||last);
    if(measurement?.start&&!measurement.end&&e.sourceEvent&&e.point&&e.time)updateMeasure(e,false);
  });
  chart.subscribeClick(e=>{if(measurement&&e.point&&e.time)updateMeasure(e,true);});
  chart.timeScale().setVisibleLogicalRange(prior||rangeIndices(bars,S.range));
  chart.timeScale().subscribeVisibleLogicalRangeChange(()=>{
    if(measurement?.end)placeMeasureLabel();
  });
}
export function rangeTo(range){
  if(!chart||!bars?.length)return;
  S.range=Number(range);
  chart.priceScale('right').applyOptions({autoScale:true});
  chart.timeScale().setVisibleLogicalRange(rangeIndices(bars,S.range));
  $$('[data-act=range]').forEach(b=>{b.classList.toggle('active',+b.dataset.value===S.range);b.setAttribute('aria-pressed',+b.dataset.value===S.range);});
}
function dropMeasure(){
  if(!measurement)return;
  const line=measurement.line;measurement=null;
  if(line&&chart)chart.removeSeries(line);
  $('.measure-tool')?.classList.remove('on');
  const label=$('#measure-card');if(label)label.hidden=true;
}
export function toggleMeasure(){
  if(!chart)return;
  if(measurement){dropMeasure();return;}
  measurement={};$('.measure-tool').classList.add('on');
  toast('在图中依次点击起点和终点。按 Esc 结束测量。','info');
}
export function clearMeasure(){
  if(measurement){dropMeasure();return true;}return false;
}
function updateMeasure(e,confirm){
  if(measurement?.updating)return;
  const value=series.coordinateToPrice(e.point.y);
  if(!finite(value)||value<=0)return;
  const t=formatDay(e.time),index=bars.findIndex(b=>b.time===t);
  if(index<0)return;
  const pt={time:t,value,index};
  if(!measurement.start||measurement.end){
    if(!confirm)return;
    if(measurement.line)chart.removeSeries(measurement.line);
    measurement={start:pt,line:chart.addSeries(library.LineSeries,{color:'#87AEFF',lineWidth:2,pointMarkersVisible:true,
      pointMarkersRadius:4,lastValueVisible:false,priceLineVisible:false,crosshairMarkerVisible:false,autoscaleInfoProvider:()=>null})};
    measurement.line.setData([{time:t,value}]);
    $('#measure-card').hidden=true;return;
  }
  const start=measurement.start;
  if(start.time===t)return;
  const data=[start,pt].sort((a,b)=>a.index-b.index).map(({time,value})=>({time,value}));
  // setData may synchronously emit a crosshair change. Ignore that synthetic move.
  measurement.cursor=pt;measurement.updating=true;
  try{measurement.line.setData(data);}finally{measurement.updating=false;}
  if(confirm)measurement.end=pt;
  const box=$('#measure-card');box.hidden=false;
  box.innerHTML=`<b>${pct(value/start.value-1,2,true)}</b> · ${signed(value-start.value,3)} · ${Math.abs(pt.index-start.index)} 根 K 线`;
  placeMeasureLabel();
}
function placeMeasureLabel(){
  if(!measurement?.cursor||!chart)return;
  const pt=measurement.cursor,box=$('#measure-card'),pane=$('#market-canvas');
  box.style.left=Math.min(pane.clientWidth-box.clientWidth-8,Math.max(6,(chart.timeScale().timeToCoordinate(pt.time)||0)-box.offsetWidth/2))+'px';
  box.style.top=Math.max(6,Math.min(pane.clientHeight-42,series.priceToCoordinate(pt.value)-41))+'px';
}
export async function saveChart(){
  const name='Aegis_'+S.symbol+'_'+S.chartKind+'_'+S.market.quotes[S.symbol]?.date;
  if(chart){
    const base=chart.takeScreenshot(),out=document.createElement('canvas'),ctx=out.getContext('2d');
    const scale=base.width/Math.max(1,$('#price-chart').clientWidth);
    out.width=base.width;out.height=base.height+Math.ceil(45*scale);
    ctx.fillStyle=C.bg;ctx.fillRect(0,0,out.width,out.height);
    ctx.drawImage(base,0,out.height-base.height);
    ctx.scale(scale,scale);ctx.fillStyle='#D1D4DC';ctx.font='600 14px "Segoe UI", "Microsoft YaHei UI", sans-serif';
    ctx.fillText('Aegis Research    /    '+S.symbol+'   ·   '+(S.unit==='native'?S.assets.get(S.symbol).currency:'CNY')+'   ·   '+S.interval+'   ·   '+bars.at(-1).time,14,26);
    const link=document.createElement('a');link.href=out.toDataURL();link.download=name+'.png';link.click();
  }else if($('#analytical-plot')?._fullLayout)await window.Plotly.downloadImage($('#analytical-plot'),{format:'png',filename:name,scale:2});
  else toast('暂无可导出的图表','info');
}
