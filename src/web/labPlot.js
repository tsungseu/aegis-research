/* Synchronized, DPI-independent market and research plots. Candles retain native OHLC. */
import {esc as h} from './kit.js'
import {num,percent} from './labCore.js'
const green='#089981',red='#F23645',blue='#548EFF',amber='#FFB34F',grid='#303544',text='#99A5BB'
const t=(x,y,s,fill=text,anchor='start',size=10)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}">${h(s)}</text>`
const line=(x,y,x2,y2,c=grid,w=1,d='')=>`<path d="M${x} ${y}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" ${d?'stroke-dasharray="'+d+'"':''} fill="none"/>`
const path=(points,c,w=1.4)=>`<polyline points="${points}" fill="none" stroke="${c}" stroke-linejoin="round" stroke-width="${w}"/>`
const svg=(w,ht,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${w} ${ht}" preserveAspectRatio="none" role="img" aria-label="历史价格与成交量">${body}</svg>`
const zones={}
const stamp=(v,zone)=>{
 if(typeof v!=='number')return String(v).replace('T',' ')
 const tz=zone||'UTC'
 zones[tz]??=new Intl.DateTimeFormat('sv-SE',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
 return zones[tz].format(new Date(v*1000))
}
function series(m){
 if(m.inReplay){
  const x=m.replay
  return [{symbol:m.replaySymbol,source:x.source==='builtin'?'内置事件 · 模拟':'真实历史 · 分钟',currency:m.quote.currency,
    zone:'UTC',line:true,bars:(x.trails[m.replaySymbol]||[]).map(([ts,px])=>[ts,px,px,px,px,0])}]
 }
 if(!m.bars.length)return [{symbol:m.selected,source:'检查行情…',bars:[]}]
 return m.bars.map(item=>{
  const s=m.stream
  if(!m.grid&&s.symbol===item.symbol&&s.connected&&m.period!=='1d'){
   const live=m.period==='line'?s.points?.map(([d,p,avg,v])=>[d,p,p,p,p,v]):s.bars
   if(live?.length)return {...item,bars:live,line:m.period==='line',source:'富途 OpenD · '+String(live.at(-1)[0]).slice(11,19)}
  }
  return {...item,line:m.period==='line'}
 })
}
function drawBars(el,row,m){
 const w=Math.max(120,Math.floor(el.clientWidth)),ht=Math.max(75,Math.floor(el.clientHeight))
 if(!row.bars.length){
  const issue=m.stream.issues?.[m.period==='line'?'RT_DATA':'K_'+m.period+'M']
  el.innerHTML=`<div class="lx-blank"><b>${h(row.source)}</b><p>${h(issue||'订阅 OpenD 或补齐该标的历史记录')}</p>
     <button class="lx-btn link" data-do="tab" data-v="data">查看行情数据</button></div>`
  return null
 }
 const isLine=row.line,small=w<360,anchor=small?45:62,edge=w-anchor,left=5
 const n=isLine?row.bars.length:Math.min(Math.floor(edge/4.9),row.bars.length)
 const rows=row.bars.slice(-n),dx=(edge-left)/Math.max(rows.length,isLine?1:16)
 const x=i=>left+dx*(i+.5),body=Math.min(11,Math.max(1,dx*.68))
 const maximum=Math.max(...rows.map(b=>+b[2])),minimum=Math.min(...rows.map(b=>+b[3]))
 const range=(maximum-minimum)||Math.max(.1,maximum*.02)
 const top=12,bottom=Math.floor(ht*(m.inReplay ? .87 : .72))-5,H=bottom-top,low=minimum-range*.065,high=maximum+range*.065
 const y=p=>top+H*(high-p)/(high-low)
 const vol=Math.max(...rows.map(b=>+b[5]||0),1)
 const ticks=Math.max(2,Math.min(6,Math.floor(H/42))),prec=maximum<20||maximum-minimum<.25?3:2
 let plot='',label='',extras=''
 const vtop=bottom+7,vlow=ht-17
 for(let j=0;j<=ticks;j++){
  const yy=top+H*j/ticks
  plot+=line(left,yy,edge,yy)
  label+=t(w-3,yy+3,num(high-(high-low)*j/ticks,prec),text,'end')
 }
 const count=Math.max(2,Math.floor(edge/120))
 const labels=rows.map(b=>stamp(b[0],row.zone))
 for(let j=0;j<count&&j<rows.length;j++){
  const i=Math.floor(j*rows.length/count)
  plot+=line(x(i),top,x(i),vlow)
  label+=t(x(i),ht-3,m.period==='1d'&&!m.inReplay?labels[i].slice(5,10):labels[i].slice(11,m.inReplay?19:16))
 }
 if(!m.inReplay)plot+=line(0,vtop,w,vtop)
 let values=''
 rows.forEach(([d,o,hi,lo,c,v],i)=>{
  const color=c>o?green:c<o?red:(rows[i-1]?.[4]??c)<=c?green:red,mid=x(i)
  if(!isLine)plot+=line(mid,y(hi),mid,y(lo),color)+`<rect x="${mid-body/2}" y="${Math.min(y(o),y(c))}" width="${body}" height="${Math.max(1,Math.abs(y(c)-y(o)))}" fill="${color}"/>`
  if(!m.inReplay&&v>0){
   const height=(vlow-vtop-3)*v/vol
   if(height>0)plot+=`<rect x="${mid-body/2}" y="${vlow-height}" width="${body}" height="${height}" fill="${color}" opacity=".58"/>`
  }
  values+=mid+','+y(c)+' '
 })
 if(isLine){
  const id='lx-area-'+row.symbol.replace(/\W/g,'')
  plot+=`<defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="${blue}" stop-opacity=".32"/><stop offset="100%" stop-color="${blue}" stop-opacity=".012"/></linearGradient></defs>
  <polygon points="${x(0)},${bottom} ${values} ${x(rows.length-1)},${bottom}" fill="url(#${id})"/>`+path(values,blue,1.7)
  const dot=rows.at(-1)
  plot+=`<circle cx="${x(rows.length-1)}" cy="${y(dot[4])}" r="3" fill="${blue}"/>`
 }else{
  for(const [k,color] of [[5,amber],[20,'#9B87FC']]){
   const pts=[]
   for(let i=k-1;i<rows.length;i++){
    const ma=rows.slice(i-k+1,i+1).reduce((s,b)=>s+b[4],0)/k
    pts.push(x(i)+','+y(ma))
   }
   plot+=path(pts.join(' '),color,1.15)
  }
 }
 const end=rows.at(-1),tip=y(end[4]),tone=end[4]>=(rows.at(-2)?.[4]??end[1])?green:red
 extras+=line(left,tip,edge,tip,tone,1,'3 3')+
  `<rect x="${edge}" y="${tip-9}" width="${anchor}" height="18" rx="2" fill="${tone}"/>`+t(w-4,tip+3,num(end[4],prec),'white','end',11)
 el.innerHTML=svg(w,ht,plot+label+extras)+'<div class="lx-guide-x" hidden></div><div class="lx-float" hidden></div>'
 const bar=el.querySelector('.lx-guide-x'),floating=el.querySelector('.lx-float')
 return {el,labels,clear(){bar.hidden=floating.hidden=true},at:px=>Math.max(0,Math.min(rows.length-1,Math.floor((px-left)/dx))),
  inspect(i){
   if(i<0){bar.hidden=floating.hidden=true;return}
   const [d,o,hi,lo,c,v]=rows[i]
   bar.hidden=floating.hidden=false;bar.style.left=x(i)+'px'
   floating.style.left=x(i)>w/2?'6px':'auto';floating.style.right=x(i)>w/2?'auto':'6px'
   floating.innerHTML=`<b>${h(labels[i])}</b><br>开 ${num(o,prec)}　高 ${num(hi,prec)}<br>低 ${num(lo,prec)}　收 ${num(c,prec)}<br>量 ${num(v,0)}`
  }}
}
function nav(el,r,period,benchmark){
 const w=Math.max(el.clientWidth,350),ht=Math.max(el.clientHeight,185),left=68,edge=w-16
 const series=period==='1m'&&r.intraday?.length?r.intraday:r.curve
 if(!series.length)return
 const x=i=>left+(edge-left)*i/Math.max(1,series.length-1)
 const top=24,H=ht*.6-23
 const vs=series.flatMap(k=>[k.nav,k.benchmark]).filter(Number.isFinite),max=Math.max(...vs),min=Math.min(...vs)
 const y=v=>top+H*(max-v)/(max-min||1)
 const level=ht*.68,dMax=Math.max(.01,...series.map(x=>x.drawdown))
 let s=t(left,12,'组合净值 · USD',blue)+t(left+115,12,series[0].benchmark?'基准 '+benchmark:'盘中',amber)
 for(let j=0;j<=4;j++){
  const yy=top+j*H/4
  s+=line(left,yy,edge,yy)+t(left-8,yy+4,num(max-j*(max-min)/4,2),text,'end')
 }
 s+=path(series.map((p,i)=>x(i)+','+y(p.nav)).join(' '),blue,2.2)
 if(series[0].benchmark)s+=path(series.map((p,i)=>x(i)+','+y(p.benchmark)).join(' '),amber,1.2)
 const area=series.map((p,i)=>x(i)+','+(level+(ht-20-level)*p.drawdown/dMax)).join(' ')
 s+=line(left,level,edge,level)+t(left-8,level+3,'回撤',red,'end')+t(left-8,ht-22,percent(-dMax),red,'end')
 s+=`<polygon points="${left},${level} ${area} ${edge},${level}" fill="${red}" opacity=".2"/>`+path(area,red)
 for(let j=0;j<5&&j<series.length;j++){
  const i=Math.floor(series.length*j/5)
  s+=t(x(i),ht-3,series[i].day)
 }
 el.innerHTML=svg(w,ht,s)+'<div class="lx-float" hidden></div>'
 el.onpointermove=e=>{
  const i=Math.max(0,Math.min(series.length-1,Math.round((e.offsetX-left)/(edge-left)*(series.length-1))))
  const k=series[i],tip=el.lastElementChild
  tip.hidden=false;tip.style.right='6px';tip.innerHTML=h(k.day)+' · '+num(k.nav,4)+' USD · 回撤 '+percent(-k.drawdown)
 }
 el.onpointerleave=()=>{el.lastElementChild.hidden=true}
}
export function draw(el,m){
 if(!el||!m.ready)return
 const plot=el.dataset.plot
 if(plot==='nav')return nav(el,m.report.results[m.reportIndex],m.report.period,m.report.benchmark)
 const data=series(m)
 el.innerHTML=data.map(row=>`<section class="lx-plot"><div class="lx-legend">
  <b>${h(row.symbol)}</b><span>${h(row.source)}</span><span>${h(row.day||'')}</span>
  ${row.line?'':'<span class="amber">MA5</span><span class="violet">MA20</span>'}
 </div><div class="lx-svg"></div></section>`).join('')
 const charts=Array.from(el.querySelectorAll('.lx-svg')).map((box,i)=>drawBars(box,data[i],m)).filter(Boolean)
 for(const chart of charts){
  chart.el.onpointermove=e=>{
   const label=chart.labels[chart.at(e.clientX-chart.el.getBoundingClientRect().left)]
   for(const c of charts)c.inspect(c.labels.indexOf(label))
  }
  chart.el.onpointerleave=()=>charts.forEach(c=>c.clear())
 }
}
