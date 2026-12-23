const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
module.exports=async({p,phone,w,m,wc,mc,web,mini,waitM,waitW,wf,mf,api,check,shot,out,pause})=>{
 const tabs=name=>Promise.all([wc('tab',name),mc('tab',name)])
 await tabs('board')
 const layout=[]
 const viewport=async(wd,hd,wm,hm)=>{
  await p.setViewportSize({width:wd,height:hd})
  await phone.setViewportSize({width:wm,height:hm})
  await pause(450)
 }
 const capture=async name=>{
  await shot(name)
  const bounds=async e=>{
   const rect=e.getBoundingClientRect()
   return {x:rect.x,y:rect.y,width:rect.width,height:rect.height,sw:e.scrollWidth,cw:e.clientWidth,view:[innerWidth,innerHeight]}
  }
  const stats={name,web:await w('#lx').evaluate(bounds),mini:await m('.lab').evaluate(bounds)}
  for(const el of [stats.web,stats.mini])assert(el.sw<=el.cw+2,JSON.stringify(stats))
  for(const el of [m('.labfoot .cmd').last(),web('previewOrder')]){
   const b=await el.evaluate(bounds)
   assert(b.width>20&&b.y>=0&&b.x>=-1&&b.y+b.height<=b.view[1]+2&&b.x+b.width<=b.view[0]+2,JSON.stringify([name,b]))
  }
  layout.push(stats)
 }
 await Promise.all([wc('select','QQQ'),mc('select','QQQ')])
 const form=wf('order.qty')
 await form.fill('1')
 await mc('sheet','trade');await mf('order.qty').fill('1');await mc('close')
 await wc('select','AAPL');await mc('select','AAPL')
 assert.equal(await form.inputValue(),'')
 await mc('sheet','trade')
 assert.equal(await mf('order.qty').inputValue(),'')
 await mc('close')
 for(const period of ['line','1','3','5','15','30','60','1d']){
  await Promise.all([wc('period',period),mc('period',period)])
  await w('.lx-svg svg').first().waitFor()
  assert.match(await w('.lx-legend').first().innerText(),/AAPL/)
  assert.match(await m('.legend').first().innerText(),/AAPL/)
  if(period==='line'||period==='5')await shot('cycle-'+period)
 }
 await Promise.all([wc('grid'),mc('grid')])
 await w('.lx-plot').nth(3).waitFor()
 assert.equal(await m('.grid canvas').count(),4)
 for(const [dw,dh,mw,mh] of [[1280,720,320,690],[1440,900,390,844],[1920,1080,430,932]]){
  await viewport(dw,dh,mw,mh);await capture('quotes-'+dw+'-'+mw)
 }
 await w('#lx').evaluate(e=>{e.style.fontSize='18px'})
 await m('.lab').evaluate(e=>{e.style.fontSize='19px'})
 await capture('large-font')
 await Promise.all([mc('sheet','book'),wc('sheet','alerts')])
 await waitM('暂无深度')
 await wf('alert.price').fill('120');await wc('alertSave')
 await shot('permissions')
 await p.keyboard.press('Escape')
 await w('.lx-mask').waitFor({state:'hidden'})
 assert.equal(await w('#lx [data-v=alerts]').evaluate(el=>document.activeElement===el),true)
 await mc('close')
 await mc('sheet','alerts')
 await waitM('上穿 120')
 await mc('alertDelete')
 await mc('close')
 await wc('star')
 await m('.star.warm').waitFor()
 await mc('star')
 await w('#lx [data-do=star].amber').waitFor({state:'hidden'})
 await check()
 await tabs('orders')
 await mc('autoSettings')
 await mc('previewGrant');await mc('applyGrant');await web('stop').waitFor()
 await phone.context().setOffline(true)
 try{
  await mc('stop')
  await waitM('关闭未确认')
  assert(await web('stop').isVisible())
  await shot('stop-unconfirmed',false)
 }finally{await phone.context().setOffline(false)}
 await m('.lab .warning').waitFor({state:'hidden',timeout:24000})
 await mini('stop').waitFor()
 await mc('stop');await web('stop').waitFor({state:'hidden'})
 await check()
 fs.writeFileSync(path.join(out,'layout.json'),JSON.stringify(layout,null,2))
}
