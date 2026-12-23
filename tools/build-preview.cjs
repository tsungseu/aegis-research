/* 以微信小程序编译器生成实际的 WXML 节点树。浏览器预览只在本机使用。 */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const compiler=require('miniprogram-compiler')
const src=path.join(__dirname,'../miniprogram'),dist=path.join(__dirname,'../mobile_preview')
const read=s=>fs.readFileSync(path.join(src,s),'utf8').replace(/^\uFEFF/,'')
const config=JSON.parse(read('app.json'))
const all=fs.readdirSync(src,{recursive:true}).filter(f=>fs.statSync(path.join(src,f)).isFile()).map(x=>x.replaceAll('\\','/'))
all.filter(f=>f.endsWith('.json')).forEach(f=>JSON.parse(read(f)))
for(const t of config.tabBar.list)for(const f of [t.iconPath,t.selectedIconPath]){
  if(!all.includes(f)||fs.statSync(path.join(src,f)).size>40000)throw Error('TabBar icon '+f)
}
for(const name of config.pages){
  for(const ext of ['.json','.js','.wxml','.wxss'])if(!all.includes(name+ext)&&!process.env.DRAFT)throw Error(name+ext)
}
const opts={maxBuffer:12*1024*1024}
const wxml=compiler.wxmlToJs(src,opts)
const wxss=compiler.wxssToJs(src,opts)
if(!wxss.includes('app.wxss'))throw Error('WXSS failed to compile')
const modules=all.filter(n=>n.endsWith('.js')).map(n=>{
  const content=read(n)
  new vm.Script(content,{filename:n})
  for(const [,q] of content.matchAll(/require\(['"](.+?)['"]\)/g)){
    const target=path.posix.normalize(path.posix.join(path.posix.dirname(n),q))+'.js'
    if(!all.includes(target))throw Error('Missing '+target)
  }
  return JSON.stringify(n.slice(0,-3))+':function(module,exports,require){\n'+content+'\n}'
}).join(',\n')
const css=Object.fromEntries(all.filter(n=>n.endsWith('.wxss')).map(n=>[n.slice(0,-5),read(n)]))
const packaged='window.AegisApp='+JSON.stringify(config)+';\nwindow.AegisCss='+JSON.stringify(css)+';\nwindow.AegisMods={'+modules+'};\nwindow.__wxAppCode__={};window.__WXML_GLOBAL__={};window.__wxConfig={};\nwindow.renderMini=(function(global){'+wxml+'})({});'
new vm.Script(packaged)
const core=read('utils/workbench.js').replace('module.exports={','export {')
fs.writeFileSync(path.join(__dirname,'../src/web/labCore.js'),'// Generated from miniprogram/utils/workbench.js by tools/build-preview.cjs\n'+core)
fs.writeFileSync(path.join(dist,'bundle.js'),packaged)
console.log('Compiled',all.filter(x=>x.endsWith('.wxml')).length,'WXML,',Object.keys(css).length,'WXSS,',all.filter(x=>x.endsWith('.js')).length,'scripts,',Buffer.byteLength(packaged),'bytes')
