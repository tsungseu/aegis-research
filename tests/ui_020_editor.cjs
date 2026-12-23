const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
module.exports=async({p,phone,w,m,wc,mc,web,mini,waitM,waitW,wf,mf,pick,tap,api,check,shot,out,pause})=>{
 const tabs=name=>Promise.all([wc('tab',name),mc('tab',name)])
 const evidence=[]
 await tabs('board')
 await wc('editGroup')
 await wf('group.name').fill('跨市场成长与防御长期观察组')
 for(const code of ['QQQ','SPY']){
  await wf('searchGroup').fill(code);await wc('groupAdd',code)
 }
 await wc('saveGroup')
 const g=(await api('watchGroupList')).items[0]
 assert.deepEqual(g.members,['QQQ','SPY'])
 await pause(1800)
 await mf('boardGroup').click()
 await tap(g.name)
 await mc('editGroup',g.groupId)
 for(const s of ['GLD','AAPL']){
  await mf('searchGroup').fill(s);await mc('groupAdd',s)
 }
 await mc('groupUp',3);await mc('groupDown',2);await mc('saveGroup')
 await w('.lx-watch [data-v=GLD]').waitFor()
 await shot('watchgroup')
 await tabs('editor')
 for(const t of ['mixed','stocks','etf','global']){
  await wc('template',t)
  await mc('editorStep','filters')
  await mc('sheet','recipes');await mc('template',t)
  for(const f of [wc,mc]){
   await f('addRule');await f('addRule')
   await f('ruleUp',1);await f('ruleDown',0);await f('dropRule',1)
  }
  const name='跨市场成长与防御长期观察组 · '+t
  await wf('name').fill(name);await mf('name').fill(name)
  await Promise.all([wc('preview'),mc('preview')])
  await check()
  const rows=await w('.lx-candidates [data-do=candidate]').allTextContents()
  const rowsM=await m('[data-op=candidate]').allTextContents()
  assert(rows.length>0,t)
  assert.equal(rows.length,rowsM.length)
  rows.forEach((s,i)=>assert(rowsM[i].includes(s),t+' '+s))
  evidence.push({template:t,candidates:rows.length})
  if(t==='etf')await shot('editor-trial')
  if(t==='global'){
   await wc('save')
   const key=(await api('strategyList')).items.find(l=>l.name===name).strategyId
   await pause(1800)
   await mc('editorStep','filters')
   await mc('sheet','recipes')
   await mini('edit',key).waitFor()
   await mc('edit',key)
   await mf('name').fill('移动端先保存的跨市场草稿')
   await mf('conditions.0.value').fill('2.01')
   await mc('save')
   await wf('name').fill('桌面端保留中的草稿')
   await wc('save')
   await waitW('另一端已保存新版')
   await shot('conflict',false)
   await wc('copy')
   assert.equal((await api('strategyList')).items.length,2)
   await mc('editorStep','versions');await mc('publish')
   await w('[data-do=edit][data-v="'+key+'"]').getByText(/v1/).waitFor()
   await wc('edit',key)
   assert.equal(await wf('conditions.0.value').inputValue(),'2.01')
   await wf('r.allocate.capBp').fill('50.01')
   await wc('preview');await waitW('单只上限');await wc('dismiss')
   await wf('r.allocate.capBp').fill('42')
   await wc('compare');await waitW('4200');await shot('diff')
   await wc('close');await wc('publish')
   assert.equal((await api('autoStatus')).auto.enabled,false)
   await mc('editorStep','filters');await mc('sheet','recipes')
   await mc('edit',key);await mc('editorStep','settings')
   assert.equal(await mf('r.allocate.capBp').inputValue(),'42')
   await mf('r.allocate.capBp').fill('44')
   await mc('editorStep','versions');await mc('compare')
   await waitM('4400');await mc('close')
   const v2=await api('strategyGet',{strategyId:key,version:2})
   assert.equal(v2.rules.allocate.capBp,4200)
   assert.equal(v2.rules.where.all[0].valueBp,201)
   evidence.push({diff:await api('strategyDiff',{strategyId:key,left:1,rules:v2.rules})})
  }
 }
 await tabs('orders')
 const epochs=[]
 for(const [i,mode] of ['risk_first','manual_first','auto_manage'].entries()){
  if(i===1){
   await mc('autoSettings');await pick('policy','手动优先')
   await mc('previewGrant');await shot('grant-phone')
   await mc('applyGrant');await waitW('手动优先')
  }else{
   await wc('autoSettings')
   await wf('policy').selectOption(mode)
   if(!i){
    const strategy=(await api('strategyList')).items.find(v=>v.latest===2)
    await wf('grantId').selectOption(strategy.strategyId)
   }
   await wc('previewGrant');await shot('grant-'+mode)
   await wc('applyGrant')
   await waitM(i?'量化完全接管':'风控优先')
  }
  await check()
  const state=(await api('autoStatus')).auto
  assert(state.enabled&&state.policy===mode);assert.equal(state.version,2)
  epochs.push(state.epoch)
 }
 assert(epochs[0]<epochs[1]&&epochs[1]<epochs[2])
 await mc('stop');await waitW('已关闭')
 assert.equal((await api('autoStatus')).auto.enabled,false)
 await wc('autoSettings');await wc('previewGrant');await wc('applyGrant')
 await mini('stop').waitFor()
 await wc('stop')
 await waitM('已关闭')
 evidence.push({epochs,stopped:!(await api('autoStatus')).auto.enabled})
 fs.writeFileSync(path.join(out,'versions.json'),JSON.stringify(evidence,null,2))
}
