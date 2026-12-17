// Real browsers. Only the missing WeChat SDK and upstream provider are simulated.
// The scene comes from the disposable server's filesystem, never a product API.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
async function installPhone(page,subject='alice'){
  await page.addInitScript(name=>{
    let api
    Object.defineProperty(window,'wx',{get:()=>api,set(value){
      api=value
      api.login=options=>options.success({code:(sessionStorage.getItem('subject')||name)+'_'+crypto.randomUUID().replaceAll('-','')})
    }})
  },subject)
}
async function authToken(page){
  return page.evaluate(()=>JSON.parse(localStorage.getItem('aegis-wechat-v1')).token)
}
async function sceneFor(desktop){
  const frame=desktop.frameLocator('iframe[title*="aegis"]').first()
  await frame.locator('#wx-qr').waitFor({state:'visible',timeout:29000})
  return fs.readFileSync(path.join(process.env.AEGIS_REPLAY_ROOT,'wx-scene'),'utf8')
}
async function scan(desktop,phone,base,{approve=true,after='paper',beforeConfirm=null}={}){
  const frame=desktop.frameLocator('iframe[title*="aegis"]').first()
  const scene=await sceneFor(desktop)
  await phone.goto(base+'/?page='+after+'&scene='+scene)
  const screen=phone.locator('#screen')
  if(!await phone.evaluate(()=>!!localStorage.getItem('aegis-wechat-v1'))){
    await screen.getByText('微信一键登录',{exact:true}).click()
  }
  const display=screen.locator('.a-code')
  await display.waitFor({state:'visible',timeout:13000})
  assert.equal(await display.innerText(),await frame.locator('.qr-detail strong').innerText())
  await frame.locator('.qr-wrap.scanned').waitFor({state:'visible'})
  if(beforeConfirm)await beforeConfirm()
  await screen.getByText(approve?'确认登录':'取消登录',{exact:true}).click()
  if(!approve){
    await screen.getByText('已取消登录',{exact:true}).waitFor()
    await frame.getByText('已取消登录',{exact:true}).waitFor()
    return
  }
  await screen.getByText('已确认登录',{exact:true}).waitFor()
  await screen.getByText('进入小程序',{exact:true}).click()
  await frame.locator('#desk:not([hidden])').waitFor({state:'visible',timeout:28000})
  const number=await phone.evaluate(()=>JSON.parse(localStorage.getItem('aegis-wechat-v1')).user.number)
  assert.ok((await frame.locator('.account-entry').getAttribute('title')).includes(number))
}
module.exports={installPhone,authToken,sceneFor,scan}
