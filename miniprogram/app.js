// 单进程小程序状态。持仓和配对密钥从不发送到行情供应商。
App({
  globalData: {home:null, group:'all', focus:'', cash:0, snapshots:{}, screen:null, live:null},
  onHide(){ if(this.globalData.live) this.globalData.live.stop() },
  onError(msg){console.error('Aegis Research',String(msg).slice(0,140))}
})
