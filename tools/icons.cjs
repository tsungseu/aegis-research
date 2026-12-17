// 用工程自有图标路径生成原生 TabBar 所需的 PNG，运行时不依赖浏览器。
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path')
const root=path.join(__dirname,'..'),dist=path.join(root,'miniprogram/assets')
const icons={
  watch:'M12 2.8 15 9l6.6.8-4.9 4.7 1.3 6.6-6-3.3-6 3.3 1.3-6.6-4.9-4.7L9 9z',
  portfolio:'M3 7.5h15c1.9 0 3 1 3 3V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6c0-1 .8-2 2-2h12v3.5M21 12h-5a2 2 0 0 0 0 4h5m-4-2h.3',
  market:'M21.8 12a9.8 9.8 0 1 1-19.6 0 9.8 9.8 0 1 1 19.6 0M2.2 12h19.6M12 2.2C6.8 6.4 6.8 17.6 12 21.8M12 2.2C17.2 6.4 17.2 17.6 12 21.8',
  research:'M3 5v15h18M6 15l5-6 3 3 6.5-8M16 4h4.5v4.5',
  settings:'M16.4 7a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 1 1 8.8 0M3.5 21c.4-5 3.8-7.3 8.5-7.3s8.1 2.3 8.5 7.3z',
  add:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12h10m-5-5v10',
  search:'M17.5 10.5a7.1 7.1 0 1 1-14.2 0 7.1 7.1 0 1 1 14.2 0M16 16l5 5',
  edit:'M3 6h10M3 12h7M3 18h5M11 21l1-4L20 9l3 3-8 8zM18 11l3 3',
  back:'M15 4l-8 8 8 8',forward:'M9 4l8 8-8 8',down:'M4 8l8 8 8-8',close:'M5 5l14 14M5 19L19 5',
  signal:'M4 20v-4M9 20v-9M14 20V8M19 20V4',gear:'M4 7h8m3 0h5M4 17h3m4 0h9M12 5h4v4h-4zM7 15h4v4H7z',
  chart:'M3 18l3-7 4 4 5-10 3 5 3-3M3 21h18',refresh:'M20 9a8 8 0 1 0 0 6M20 4v5h-5',
  folder:'M3 5h6l2 3h10v12H3zM3 11h18',plus:'M4 12h16M12 4v16',
  database:'M4 6c0 4.5 16 4.5 16 0S4 1.5 4 6zm0 0v12c0 4.5 16 4.5 16 0V6M4 12c0 4.5 16 4.5 16 0',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  check:'M3 12l6 6L21 5', swap:'M3 8h17l-4-4M21 16H4l4 4',
  link:'M11 7l2-2a5 5 0 1 1 7 7l-3 3M13 17l-2 2a5 5 0 1 1-7-7l3-3M8 16l8-8'
}
;(async()=>{
  fs.mkdirSync(dist,{recursive:true})
  fs.copyFileSync(path.join(root,'src/web/mark.png'),path.join(dist,'mark.png'))
  const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true})
  try{
    const page=await browser.newPage()
    for(const [id,d] of Object.entries(icons)){
      const tab=['watch','market','portfolio','research','settings'].includes(id)
      for(const on of tab?[false,true]:[false]){
        const value=await page.evaluate(([d,on,tab,id])=>{
          const cvs=document.createElement('canvas');cvs.width=72;cvs.height=72
          const c=cvs.getContext('2d');c.scale(3,3)
          c.strokeStyle=on?'#FF963B':tab?'#929AAA':'#C6CCD8';c.lineWidth=on?2:1.75;c.lineJoin='round';c.lineCap='round'
          const shape=new Path2D(d)
          if(on){c.fillStyle=id==='watch'?'#FF963B':'#FF963B21';c.fill(shape)}
          c.stroke(shape);return cvs.toDataURL().split(',')[1]
        },[d,on,tab,id])
        fs.writeFileSync(path.join(dist,id+(on?'-on':'')+'.png'),Buffer.from(value,'base64'))
      }
    }
    console.log('Generated',fs.readdirSync(dist).length,'local icons')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
