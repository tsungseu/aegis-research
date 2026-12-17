// 单进程小程序状态。持仓和配对密钥从不发送到行情供应商。
const net=require('./utils/net')
App({
  globalData: {home:null, group:'all', focus:'', cash:0, snapshots:{}, screen:null, live:null},
  onShow(options={}){
    net.monitor()
    const pages=getCurrentPages(),page=pages[pages.length-1]
    if(options.path==='pages/auth/index'&&options.query?.scene&&page&&options.query.scene!==this.globalData.lastScene){
      const scene=options.query.scene
      setTimeout(()=>{
        const top=getCurrentPages().slice(-1)[0]
        if(top?.route==='pages/auth/index'&&top.scene===scene)return
        wx.reLaunch({url:'/pages/auth/index?scene='+encodeURIComponent(scene)})
      },200)
    }else if(page&&page.route!=='pages/auth/index')net.checkAccount()
  },
  onHide(){net.pause();if(this.globalData.live)this.globalData.live.stop()},
  onError(msg){console.error('Aegis Research',String(msg).slice(0,140))}
})
