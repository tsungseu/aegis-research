import {finite,fmt,tickerAlias} from './kit.js';

export const usd=(v,d=2)=>finite(v)?(v<0?'−':'')+'$'+fmt(Math.abs(v),d):'—';
export const delta=v=>(v>0?'+':'')+usd(v,Math.abs(v)>0&&Math.abs(v)<.01?4:2);
export const price=n=>usd(n,n<1?4:2);
export const smallUsd=n=>usd(n,n>0&&n<.01?4:2);
export const shares=v=>Number(v).toFixed(3).replace(/\.?0+$/,'');
export const scopeName=v=>v==='all'?'全账户调仓':'只用现金';
export const label=q=>q.kind==='stock'?'股票':'ETF';
export function partial(q,side,percent){
  const n=Math.round(1000*(side==='buy'?q.maxBuy:q.maxSell));
  return shares(Math.floor(n*percent/(100*q.step))*q.step/1000);
}
export function estimate(q,side,input,feeRate,slipRate){
  const buy=side==='buy',qty=Number(input),milli=Math.round(qty*1000);
  const round=(v,unit)=>Math.floor((v+unit/2)/unit);
  const px=round(Math.round(q.price*1e6)*(10000+(buy?1:-1)*Math.round(slipRate*1e4)),10000);
  const cap=buy?q.maxBuy:q.maxSell;
  const issue=q.waiting?'等待有效实时行情，暂不可交易':(q.staleHolding||buy)&&q.note?q.note:input===''?'':
    !/^(?:0|[1-9]\d{0,8})(?:\.\d{1,3})?$/.test(input)||qty<=0?'请输入正股数，最多三位小数':
    milli%q.step?'最小交易单位为 '+shares(q.step/1000)+' 股':
    qty>cap?(buy?'可用虚拟资金不足':'可卖股数不足'):'';
  const gross=!issue&&qty>0?round(px*milli,1000):0;
  const fee=round(gross*Math.round(feeRate*1e4),10000);
  return {price:px/1e6,cap,fee:fee/1e6,total:(gross+(buy?fee:-fee))/1e6,issue};
}
const hot=['AAPL','QQQ','NVDA','SPY','TSLA','VOO','MSFT','GLD','RBLX','VKTX','510300.SH','3033.HK'];
export function filterQuotes(rows,key,group,favorites=new Set()){
  const query=String(key||'').trim().toUpperCase(),alias=tickerAlias(query);
  const rank=q=>q.symbol===alias?-20:q.maxSell>0?-10:hot.includes(q.symbol)?hot.indexOf(q.symbol):100;
  return rows.filter(q=>(group==='all'||group===q.kind||(group==='held'&&q.maxSell>0)||(group==='stars'&&favorites.has(q.symbol)))&&
    (!query||q.symbol===alias||[q.symbol,q.name,q.group].join(' ').toUpperCase().includes(query)))
    .sort((a,b)=>rank(a)-rank(b)||a.symbol.localeCompare(b.symbol));
}
