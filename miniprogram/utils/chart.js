// 原生 Canvas 2D。横轴用交易所当地时间，午间休市不占分钟栏位。
const u=require('./ui')
const sessions={US:[[570,960]],HK:[[570,720],[780,960]],CN:[[570,690],[780,900]],JP:[[540,690],[750,930]]}
const maColors=['#ffbf54','#64a6ff','#c28afa']
const periods=[5,10,20]
const color=red=>({up:red?'#f44957':'#0db793',down:red?'#0db793':'#f44957',grid:'#2b313e',text:'#95a0b5',blue:'#4487ff',mean:'#ffad41'})
function daily(bars,cycle){
  if(cycle==='D')return bars
  let key='',row
  const result=[]
  for(const b of bars){
    const t=new Date(b[0].slice(0,10)+'T00:00:00Z')
    t.setUTCDate(t.getUTCDate()+(5-(t.getUTCDay()||7)))
    const id=cycle==='W'?t.toISOString().slice(0,10):b[0].slice(0,7)
    if(key!==id){row=b.slice();result.push(row);key=id}
    else{row[0]=b[0];row[2]=Math.max(row[2],b[2]);row[3]=Math.min(row[3],b[3]);row[4]=b[4];row[5]+=b[5]}
  }
  return result
}
function ma(bars,n){
  let sum=0
  return bars.map((b,i)=>{sum+=b[4];if(i>=n)sum-=bars[i-n][4];return i>=n-1?sum/n:null})
}
function averages(bars){return periods.map(n=>ma(bars,n))}
// BOLL(20,2) 用总体标准差。MACD(12,26,9) 以首笔收盘价初始化。
function boll(bars,n=20){
  const mid=ma(bars,n),upper=[],lower=[]
  let sum=0
  bars.forEach((b,i)=>{
    sum+=b[4]*b[4]
    if(i>=n)sum-=bars[i-n][4]*bars[i-n][4]
    const s=2*Math.sqrt(Math.max(0,sum/n-mid[i]*mid[i]))
    upper.push(i>=n-1?mid[i]+s:null)
    lower.push(i>=n-1?mid[i]-s:null)
  })
  return [mid,upper,lower]
}
function macd(bars){
  let fast=0,slow=0,signal=0
  return bars.map((b,i)=>{
    fast=i?fast+(b[4]-fast)*2/13:b[4]
    slow=i?slow+(b[4]-slow)*2/27:b[4]
    const diff=fast-slow
    signal+=(diff-signal)*.2
    return [diff,signal,2*(diff-signal)]
  })
}
function timeLayout(market,points){
  const spans=sessions[market]
  if(!spans)return {slots:points.map((v,i)=>i),max:Math.max(1,points.length-1),labels:[]}
  let offset=0
  const show=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2)
  const labels=[[0,show(spans[0][0])]]
  spans.forEach(([start,end],i)=>{
    offset+=end-start
    if(i<spans.length-1)labels.push([offset,show(end)+'/'+show(spans[i+1][0])])
    else labels.push([offset,show(end)])
  })
  if(spans.length===1)labels.splice(1,0,[offset/2,show(spans[0][0]+offset/2)])
  const slots=points.map(b=>{
    const m=+b[0].slice(11,13)*60+Number(b[0].slice(14,16))
    let left=0
    for(const [a,z] of spans){
      if(m>=a&&m<=z)return left+m-a
      left+=z-a
    }
    return -1
  })
  return {slots,labels,max:offset}
}
function canvas(page,id,cb){
  wx.createSelectorQuery().in(page).select('#'+id).fields({node:true,size:true}).exec(r=>{
    const info=r&&r[0]
    if(!info||!info.node||!info.width||!info.height||page._hidden)return
    const c=info.node,ctx=c.getContext('2d'),dpr=Math.min(3,(wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()).pixelRatio||2)
    if(c.width!==Math.round(info.width*dpr)||c.height!==Math.round(info.height*dpr)){
      c.width=Math.round(info.width*dpr);c.height=Math.round(info.height*dpr)
    }
    if(ctx.setTransform)ctx.setTransform(dpr,0,0,dpr,0,0)
    else{c.width=c.width;ctx.scale(dpr,dpr)}
    ctx.clearRect(0,0,info.width,info.height)
    cb(ctx,info.width,info.height)
  })
}
function tools(c){
  const line=(x1,y1,x2,y2,col,width=1,dash=[])=>{
    c.save();c.lineWidth=width;c.strokeStyle=col;c.setLineDash(dash)
    c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()
  }
  const label=(s,x,y,col,align='left',size=10)=>{
    c.fillStyle=col;c.font=size+'px Arial, sans-serif';c.textBaseline='middle';c.textAlign=align;c.fillText(String(s),x,y)
  }
  const trace=(pts,col,width=1.4,base=null)=>{
    if(!pts.length)return
    c.save()
    c.beginPath();c.strokeStyle=col;c.lineWidth=width;c.lineJoin='round'
    let start=true
    pts.forEach(p=>{if(!p){start=true;return}if(start)c.moveTo(...p);else c.lineTo(...p);start=false})
    c.stroke()
    if(base!==null&&pts[0]&&pts[pts.length-1]){
      c.lineTo(pts[pts.length-1][0],base);c.lineTo(pts[0][0],base);c.closePath()
      const fill=c.createLinearGradient(0,0,0,base)
      fill.addColorStop(0,col+'45');fill.addColorStop(1,col+'04');c.fillStyle=fill;c.fill()
    }
    c.restore()
  }
  return {line,label,trace}
}
function draw(c,w,h,model){
  const {points=[],bars=[],market,red,prev,kind,maLines=[],showMA=true,osc=[],stops=[]}=model
  const rt=kind==='rt',rows=rt?points:bars
  if(!rows.length)return null
  const colors=color(red),{line,label,trace}=tools(c)
  const compact=w<225&&!rt
  const top=compact?17:10,bottom=Math.round(h*.685),volTop=bottom+(compact?3:12),volBase=h-21
  const right=w-9,left=9,ph=bottom-top,pw=right-left
  const n=rows.length,tm=rt?timeLayout(market,rows):null
  const step=pw/n
  const xx=i=>rt?left+u.cap(tm.slots[i]/tm.max,0,1)*pw:left+(i+.5)*step
  let high=rt?Math.max(...rows.map(b=>Math.max(b[1],b[2]||0))):Math.max(...rows.map(b=>b[2]))
  let low=rt?Math.min(...rows.map(b=>Math.min(b[1],b[2]||b[1]))):Math.min(...rows.map(b=>b[3]))
  let center=prev>0?prev:(high+low)/2
  if(rt){
    const d=Math.max(center*.001,high-center,center-low)*1.09
    low=center-d;high=center+d
  }else{
    if(showMA)maLines.forEach(arr=>arr.forEach(v=>{if(v){high=Math.max(high,v);low=Math.min(low,v)}}))
    stops.forEach(v=>{if(u.finite(v)){high=Math.max(high,v);low=Math.min(low,v)}})
    const d=Math.max((high-low)*.115,high*.0008);low-=d;high+=d
  }
  const yy=p=>top+(high-p)/(high-low)*ph
  const vv=i=>Math.max(0,Number(rows[i][rt?3:5])||0)
  const maxv=Math.max(1,...rows.map((_,i)=>vv(i)))
  const fmt=x=>x.toFixed(x<100?3:2)
  for(let i=0;i<=4;i++){
    const value=high-i*(high-low)/4,Y=top+i*ph/4
    line(left,Y,right,Y,rt&&i===2?'#6d788d':colors.grid,1,rt&&i===2?[4,3]:[])
    if(i%2===0||!rt)line(left+i*pw/4,top,left+i*pw/4,volBase,colors.grid,.7)
    if(compact||(!rt&&i===0))continue
    const y=Y+(i===0?8:-6)
    label(fmt(value),left+1,y,rt&&i!==2?(i<2?colors.up:colors.down):colors.text)
    if(rt&&prev>0)label(u.pct(value/prev-1),right-1,y,i===2?colors.text:i<2?colors.up:colors.down,'right')
  }
  line(left,volBase,right,volBase,colors.grid)
  const cw=rt?Math.max(.65,pw/tm.max*.8):u.cap(step*.69,1,14)
  for(let i=0;i<n;i++){
    const b=rows[i],x=xx(i)
    if(rt&&tm.slots[i]===-1)continue
    const up=rt?b[1]>=(i?rows[i-1][1]:center):b[4]>=b[1]
    c.fillStyle=up?colors.up:colors.down
    const vh=(volBase-volTop)*vv(i)/maxv
    if(!osc.length){c.globalAlpha=.74;c.fillRect(x-cw/2,volBase-vh,cw,vh);c.globalAlpha=1}
    if(!rt){
      line(x,yy(b[2]),x,yy(b[3]),c.fillStyle,Math.max(.8,Math.min(1.3,step/4)))
      const body=Math.max(1,Math.abs(yy(b[1])-yy(b[4])))
      c.fillRect(x-cw/2,yy(Math.max(b[1],b[4])),cw,body)
    }
  }
  if(rt){
    function rtLine(k,col,fill){
      let batch=[]
      const paint=()=>{trace(batch,col,k===1?1.45:1.1,fill?bottom:null);batch=[]}
      rows.forEach((b,i)=>{
        if(i&&tm.slots[i]-tm.slots[i-1]>1)paint()
        if(b[k]&&tm.slots[i]>=0)batch.push([xx(i),yy(b[k])]);else paint()
      });paint()
    }
    rtLine(1,colors.blue,true);rtLine(2,colors.mean,false)
    if(tm.slots[n-1]>=0){c.beginPath();c.arc(xx(n-1),yy(rows[n-1][1]),2.8,0,Math.PI*2);c.fillStyle='#58a4ff';c.fill()}
  }else{
    if(showMA)maLines.forEach((arr,j)=>trace(arr.map((v,i)=>v?[xx(i),yy(v)]:null),maColors[j],1.1))
    if(stops.length){
      c.save();c.setLineDash([3,2])
      trace(stops.map((v,i)=>u.finite(v)?[xx(i),yy(v)]:null),'#ff8642',1.4)
      c.restore()
    }
    const pivots=[Math.max(...rows.map(b=>b[2])),Math.min(...rows.map(b=>b[3]))]
    if(compact){
      label(fmt(rows[n-1][4]),right,8,rows[n-1][4]>=rows[n-1][1]?colors.up:colors.down,'right',11)
      label('收',left,8,colors.text,'left',10)
    }else pivots.forEach((p,i)=>{
      const index=rows.findIndex(b=>b[2+i]===p),x=xx(index),y=yy(p)+(i?6:-6)
      const direction=x>right-80?-1:1
      line(x,y,x+direction*11,y,'#99a4b7',.8)
      label(fmt(p),x+direction*13,y,'#d9deef',direction===1?'left':'right',10)
    })
  }
  if(osc.length){
    const radius=Math.max(.0000001,...osc.map(t=>Math.max(...t.map(Math.abs))))
    const yMacd=p=>volTop+7+(volBase-volTop-8)*(.5-p/(2*radius))
    line(left,yMacd(0),right,yMacd(0),'#474f60',.7)
    osc.forEach((r,i)=>{
      c.fillStyle=r[2]>=0?colors.up:colors.down
      c.fillRect(xx(i)-cw/2,yMacd(0),cw,yMacd(r[2])-yMacd(0))
    })
    for(let j=0;j<2;j++)trace(osc.map((r,i)=>[xx(i),yMacd(r[j])]),maColors[j],1)
    const tail=osc[n-1]
    label('MACD '+u.signed(tail[2],3),left,volTop+1,colors.text)
    label('DIF '+u.signed(tail[0],3),w*.42,volTop+1,maColors[0])
    label('DEA '+u.signed(tail[1],3),right,volTop+1,maColors[1],'right')
  }else if(!compact)label('VOL '+u.qty(maxv),left+1,volTop+3,colors.text)
  if(rt&&tm.labels.length)tm.labels.forEach(([slot,s],i)=>label(s,left+pw*slot/tm.max,h-8,colors.text,i===0?'left':i===tm.labels.length-1?'right':'center'))
  else [0,Math.floor(n/2),n-1].forEach((v,i)=>{
    if((n<3||compact)&&i===1)return
    const t=rows[v][0]
    const date=compact?(t.length>10&&rows[0][0].slice(0,10)===rows[n-1][0].slice(0,10)?t.slice(11,16):t.slice(5,10)):(t.length>10?t.slice(5,16):t.slice(2,10))
    label(date,left+i*pw/2,h-8,colors.text,['left','center','right'][i])
  })
  let focus=n-1
  if(u.finite(model.cross)){
    const position=u.cap(model.cross,left,right)
    focus=rows.reduce((best,_,i)=>Math.abs(xx(i)-position)<Math.abs(xx(best)-position)?i:best,0)
    const x=xx(focus),price=rows[focus][rt?1:4],y=yy(price)
    line(x,top,x,volBase,'#c4cde4',.9,[3,2]);line(left,y,right,y,'#c4cde4',.9,[3,2])
    const stamp=rows[focus][0],t=stamp.length>10?stamp.slice(5,16):stamp
    const tx=u.cap(x-37,0,w-74),px=x>w/2?left:right-54
    c.fillStyle='#445777';c.fillRect(tx,h-17,74,17);c.fillRect(px,y-8,54,16)
    label(t,tx+37,h-8,'#ffffff','center');label(fmt(price),px+27,y,'#ffffff','center')
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,2.6,0,Math.PI*2);c.fill()
  }
  return {focus,row:rows[focus],ma:maLines.map(a=>a[focus])}
}
function curve(c,w,h,rows,red,cross){
  if(!rows.length)return
  const {line,label,trace}=tools(c),C=color(red)
  const max=Math.max(1.00001,...rows.map(b=>b[1])),min=Math.min(.99999,...rows.map(b=>b[1]))
  const dd=Math.max(.001,...rows.map(b=>-b[2])),end=h*.62
  const x=i=>8+(w-16)*i/(rows.length-1||1),y=p=>10+(end-20)*(max-p)/(max-min),z=d=>end+12+(-d/dd)*(h-end-37)
  ;[max,(max+min)/2,min].forEach(val=>{line(8,y(val),w-8,y(val),C.grid);label(u.fmt(val,3),8,y(val)-3,C.text)})
  line(8,y(1),w-8,y(1),'#536078',.7,[4,3])
  trace(rows.map((b,i)=>[x(i),y(b[1])]),'#588cff',1.5,end)
  line(8,end+12,w-8,end+12,C.grid);label('回撤',8,end+19,C.text)
  trace(rows.map((b,i)=>[x(i),z(b[2])]),C.down,1.1)
  label(u.pct(-dd),8,z(-dd)-2,C.text)
  label(rows[0][0],8,h-8,C.text);label(rows[rows.length-1][0],w-8,h-8,C.text,'right')
  const i=u.finite(cross)?u.cap(Math.round((cross-8)/(w-16)*(rows.length-1)),0,rows.length-1):rows.length-1
  if(u.finite(cross))line(x(i),5,x(i),h-22,'#e1e8f7',.8,[3,2])
  return rows[i]
}
module.exports={draw,canvas,timeLayout,daily,ma,averages,boll,macd,maColors,curve,tools,color}
