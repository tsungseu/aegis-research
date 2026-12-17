// Only genuine sessions enter daily indicators. Week/month bars retain the last
// daily indicators, so changing the display period never changes a stop price.
export function deriveBars(rows, p, interval='D', native=false) {
  const bars=[], tr=[], closes=[], highs=[];
  let maSum=0, longSum=0, trSum=0, lastKey=null;
  const ma=p.ma_window, a=p.atr_window, long=ma===60?120:60;
  for (let i=0;i<rows.length;i++){
    const [time,o,h,l,c,volume,rate]=rows[i];
    const fx=native?rate:1;
    if(!(fx>0))throw Error('缺少可用汇率，无法还原原币行情。');
    const close=c/fx,open=o/fx,high=h/fx,low=l/fx;
    const yesterday=i?closes[i-1]:close;
    tr.push(Math.max(high-low,Math.abs(high-yesterday),Math.abs(low-yesterday)));
    closes.push(close);highs.push(high);
    maSum+=close-(closes[i-ma]||0);
    longSum+=close-(closes[i-long]||0);
    trSum+=tr[i]-(tr[i-a]||0);
    const key=interval==='M'?time.slice(0,7):interval==='W'?Math.floor((Date.parse(time)/86400000+3)/7):time;
    if(key!==lastKey){
      bars.push({time,open,high,low,close,volume:0,start:i,key});
      lastKey=key;
    }
    const b=bars.at(-1);
    b.time=time;b.high=Math.max(b.high,high);b.low=Math.min(b.low,low);b.close=close;b.volume+=volume||0;b.end=i;
    b.ma=i>=ma-1?maSum/ma:null;b.long=i>=long-1?longSum/long:null;
    b.stop=i>=Math.max(20,a)-1?Math.max(...highs.slice(-20))-p.chandelier_k*trSum/a:null;
    b.delta=bars.length>1?close/bars.at(-2).close-1:null;
  }
  return bars;
}
export function rangeIndices(bars, length){
  const last=bars.length-1;
  const count=length?bars.findIndex(b=>b.end>bars[last].end-length):0;
  const first=length?Math.max(0,count):0;
  return {from:first-.6,to:last+Math.max(2,Math.min(13,(last-first)*.045))};
}
