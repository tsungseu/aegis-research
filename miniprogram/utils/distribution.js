const chart=require('./chart'),u=require('./ui')
const shades=['#568aff','#ffb24f','#c58bff','#32c3af','#ec7386','#57c1ef','#c8db72','#b2a18e']
function grid(c,w,h,values,last,anchor){
  const {line,label,trace}=chart.tools(c),C=chart.color(false)
  const mi=Math.min(anchor,...values),ma=Math.max(anchor,...values),eps=Math.max(1e-6,(ma-mi)*.08,anchor*.0001)
  const low=mi-eps,high=ma+eps
  const x=i=>48+i*(w-66)/Math.max(last,1),y=v=>10+(high-v)*(h-40)/(high-low)
  for(let i=0;i<=4;i++){
    const v=low+(high-low)*i/4
    line(47,y(v),w-11,y(v),C.grid);label(u.fmt(v,v<2?3:1),44,y(v),C.text,'right')
    const t=Math.round(last*i/4)
    line(x(t),9,x(t),h-28,C.grid);label(String(t),x(t),h-13,C.text,'center')
  }
  line(46,y(anchor),w-12,y(anchor),'#8b94a2',.7,[3,3])
  return {x,y,line,label,trace}
}
function compare(c,w,h,years,cursor){
  const enabled=years.filter(a=>a.enabled)
  if(!enabled.length)return
  const n=Math.max(...enabled.map(a=>a.values.length))
  const {x,y,line,trace}=grid(c,w,h,enabled.reduce((out,a)=>out.concat(a.values),[]),n,1)
  const i=u.finite(cursor)?u.cap(Math.round((cursor-48)/(w-66)*n),1,n):null
  for(const a of enabled.slice().reverse()){
    trace(a.values.map((v,k)=>[x(k+1),y(v)]),a.color,a===enabled[0]?1.8:1.1)
  }
  if(i)line(x(i),9,x(i),h-27,'#ced2dd',1,[4,4])
  return i
}
function cone(c,w,h,data,cursor){
  const rows=[Array(5).fill(data.start),...data.fan],n=rows.length-1
  const {x,y,line,trace}=grid(c,w,h,rows.reduce((out,a)=>out.concat(a),[]),n,data.start)
  const path=k=>rows.map((r,i)=>[x(i),y(r[k])])
  function shade(low,high,fill){
    const band=path(low).concat(path(high).reverse())
    c.beginPath();c.fillStyle=fill;c.moveTo(...band[0]);band.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.fill()
  }
  shade(0,4,'rgba(52,111,235,.19)');shade(1,3,'rgba(62,126,247,.32)')
  trace(path(4),'#598deb',1);trace(path(0),'#598deb',1);trace(path(2),'#ffb14c',1.7)
  const i=u.finite(cursor)?u.cap(Math.round((cursor-48)/(w-66)*n),0,n):n
  if(i!==n)line(x(i),9,x(i),h-27,'#ced2dd',1,[4,4])
  return {i,row:rows[i]}
}
module.exports={shades,compare,cone}
