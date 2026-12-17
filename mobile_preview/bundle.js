window.AegisApp={"pages":["pages/auth/index","pages/watch/index","pages/market/index","pages/portfolio/index","pages/research/index","pages/settings/index","pages/quote/index","pages/groups/index","pages/analysis/index","pages/paper/index"],"window":{"navigationBarTitleText":"Aegis Research","navigationStyle":"custom","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#131722","backgroundColor":"#131722","backgroundTextStyle":"dark"},"tabBar":{"color":"#929AAA","selectedColor":"#FF963B","backgroundColor":"#1B1F2A","borderStyle":"black","list":[{"pagePath":"pages/watch/index","text":"自选","iconPath":"assets/watch.png","selectedIconPath":"assets/watch-on.png"},{"pagePath":"pages/market/index","text":"市场","iconPath":"assets/market.png","selectedIconPath":"assets/market-on.png"},{"pagePath":"pages/portfolio/index","text":"组合","iconPath":"assets/portfolio.png","selectedIconPath":"assets/portfolio-on.png"},{"pagePath":"pages/research/index","text":"研究","iconPath":"assets/research.png","selectedIconPath":"assets/research-on.png"},{"pagePath":"pages/settings/index","text":"我的","iconPath":"assets/settings.png","selectedIconPath":"assets/settings-on.png"}]},"sitemapLocation":"sitemap.json","networkTimeout":{"request":28000,"connectSocket":8000},"style":"v2"};
window.AegisCss={"app":"page{background:#131722;color:#d1d4dc;font:28rpx/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;font-variant-numeric:tabular-nums}\nview,text,image,input,scroll-view,canvas,button,picker{box-sizing:border-box}\n.root{min-height:100vh;background:#131722;--up:#12b99a;--down:#ff5965;--ubg:#089981;--dbg:#f23645;--upfill:rgba(8,153,129,.16);--dnfill:rgba(242,54,69,.16)}\n.root.red{--up:#ff5965;--down:#12b99a;--ubg:#f23645;--dbg:#089981;--upfill:rgba(242,54,69,.16);--dnfill:rgba(8,153,129,.16)}\n.rise{color:var(--up)}.fall{color:var(--down)}.flat{color:#a5adbb}.warn{color:#ffac50}.link{color:#749cff}.amber{color:#ff963b}.ink{color:#eff3fb}\n.row,.between,.center,.tool,.top,.pill,.bubble,.ticker,.toggle,.act,.ghost,.chead,.chip,.bar,.option,.tabs{display:flex;align-items:center}\n.between,.chead,.option{justify-content:space-between}.center,.tool,.act,.ghost,.bubble,.chip,.pill{justify-content:center}\n.grow{flex:1;min-width:0}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.right{text-align:right}.bold{font-weight:600}.small{font-size:24rpx}.muted{color:#929bad}.tiny{font-size:21rpx}.num{font-family:\"DIN Alternate\",\"Segoe UI\",Arial,sans-serif;font-variant-numeric:tabular-nums;font-weight:550}\n.top{position:sticky;top:0;z-index:18;width:100%;background:#1e222d;padding:0 28rpx 10px;align-items:flex-start}\n.bar{flex:1;min-width:0}.h1{font-weight:650;line-height:1.12;font-size:41rpx;color:#f5f6fc}\n.tool{width:68rpx;height:64rpx;flex-shrink:0;border-radius:8rpx}.icon{width:42rpx;height:42rpx;flex:none}.smicon{width:31rpx;height:31rpx;flex:none}\n.tap:active,.tool:active,.option:active,.ghost:active{background:#2b3242}.chip{height:39rpx;padding:0 12rpx;font-size:21rpx;border-radius:5rpx;background:#303747;color:#bbc4d6;white-space:nowrap}\n.panel{background:#1e222d}.band{height:14rpx;background:#131722}.hair{border-bottom:1rpx solid #2a2e39}.pad{padding:25rpx 29rpx}.gap{gap:12rpx}.gap2{gap:22rpx}.section{margin-top:14rpx;background:#1e222d}\n.chead{padding:26rpx 28rpx 20rpx;color:#eff2f9;font-size:32rpx;font-weight:600}.chead .small{font-weight:400}\n.tabs{white-space:nowrap;height:80rpx;gap:38rpx;padding:0 28rpx;font-size:27rpx;background:#1e222d;color:#a2aabd}\n.tabs .tab{position:relative;height:100%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;white-space:nowrap}\n.tab.sel{font-weight:600;color:#f7f8fb}.tab.sel:after{position:absolute;bottom:0;left:calc(50% - 17rpx);width:34rpx;height:6rpx;border-radius:4rpx;background:#ff963b;content:\"\"}\n.scrollbar{white-space:nowrap;overflow:hidden;width:100%;background:#1e222d}.scrollbar .tabs{display:inline-flex;min-width:100%}\n.seg{padding:4rpx;display:flex;align-items:center;border-radius:10rpx;background:#151924;color:#99a3b7;font-size:24rpx}\n.seg .part{flex:1;text-align:center;padding:10rpx 19rpx;border-radius:7rpx;white-space:nowrap}.seg .sel{background:#323a49;color:#f4f5f8;font-weight:550}\n.act,.ghost{height:80rpx;border-radius:10rpx;padding:0 30rpx;font-size:28rpx;font-weight:550;white-space:nowrap}\n.act{background:#2962ff;color:#fff}.act:active{background:#204dcc}.ghost{border:1rpx solid #414b60;background:#242936;color:#dbe0ec}\n.compact{height:56rpx;padding:0 20rpx;font-size:24rpx;border-radius:8rpx}.disabled{opacity:.48}.dot{width:12rpx;height:12rpx;border-radius:50%;background:#e39e4b;display:inline-block;flex:none}\n.dot.ok{background:#0cb292}.dot.off{background:#7e8799}\n.pill{height:38rpx;background:#292f3e;border:1rpx solid #353c4c;border-radius:7rpx;padding:0 12rpx;gap:9rpx;font-size:21rpx;color:#b2bccc;white-space:nowrap}\n.ticker{gap:7rpx;font-size:22rpx;color:#8790a5;line-height:1.15;white-space:nowrap;margin-top:7rpx}.flag{display:inline-flex;align-items:center;justify-content:center;font-size:18rpx;line-height:24rpx;min-width:25rpx;padding:0 3rpx;background:#424e68;color:#e8edf7;border-radius:4rpx}\n.flag.US{color:#c5d7ff;background:#354f7a}.flag.HK{color:#ffca87;background:#704326}.flag.CN{color:#ffc4c9;background:#76323c}.flag.JP,.flag.KR{color:#e1d0fd;background:#574081}\n.spark{width:118rpx;height:45rpx;position:relative;flex:none;overflow:hidden}.spark .line{position:absolute;display:block;height:2.2rpx;background:currentColor;transform-origin:0 50%}\n.spark .base{position:absolute;top:50%;width:100%;border-top:1rpx dashed #394052}\n.option{padding:24rpx 28rpx;min-height:94rpx;border-bottom:1rpx solid #2a2e39;gap:14rpx}\n.label{font-size:24rpx;color:#9ba5b7}.field{min-height:78rpx;color:#e6eaf4;padding:10rpx 18rpx;border:1rpx solid #343d4e;background:#161b26;border-radius:9rpx;font-size:27rpx;width:100%}\n.placeholder{color:#727f96}.hint{font-size:23rpx;line-height:1.65;color:#929daf}.empty{text-align:center;padding:54rpx 32rpx;font-size:26rpx;color:#9da8bb;line-height:1.6}.empty .act,.empty .ghost{display:inline-flex;margin-top:22rpx}.empty .strong{font-size:31rpx;color:#d5dbe8;font-weight:550;margin-bottom:10rpx}\n.footspace{height:44rpx;height:calc(44rpx + env(safe-area-inset-bottom))}.sticky-actions{display:flex;align-items:center;gap:17rpx;position:fixed;bottom:0;left:0;right:0;padding:16rpx 26rpx calc(16rpx + env(safe-area-inset-bottom));background:#1d222d;border-top:1rpx solid #323949;z-index:15}\n.caption{font-size:22rpx;color:#8a96aa;line-height:1.6;padding:20rpx 28rpx}.check{width:36rpx;height:36rpx;border-radius:50%;border:2rpx solid #556077;display:flex;align-items:center;justify-content:center;flex:none}.checked{border-color:#2962ff;background:#2962ff}\n.closebtn{margin-left:-17rpx}.end{padding-bottom:calc(140rpx + env(safe-area-inset-bottom))}\n.numlarge{font-size:52rpx;letter-spacing:-1rpx;line-height:1.16}.loud{font-size:31rpx;font-weight:550}.h2{font-size:30rpx;color:#eef1f8;font-weight:550}\n.warning{font-size:24rpx;color:#f3b275;background:#382d29;border-bottom:1rpx solid #534037;line-height:1.55;padding:15rpx 28rpx}\n","pages/analysis/index":".graph{display:block;width:100%;height:395rpx;background:#181d28}.keys{padding:14rpx 25rpx 0;flex-wrap:wrap}.key{width:33.33%;padding:15rpx 2rpx;gap:7rpx;font-size:22rpx}.key .num{font-weight:400;font-size:21rpx}.key.disabled{text-decoration:line-through}.bands{padding:18rpx 16rpx;text-align:center}.bandcell{font-size:22rpx;line-height:1.9}.bandcell .num{font-size:23rpx;word-wrap:break-word}.chead .part{font-size:22rpx;padding:10rpx 15rpx}.hint.caption{padding-top:0}\n","pages/auth/index":".a-shield{width:48rpx;height:52rpx;margin-right:14rpx}\n.a-brand{font-size:34rpx;font-weight:650;color:#f4f6fc}\n.a-pad{padding:46rpx 38rpx 34rpx;border-top:1rpx solid #2a2e39}\n.a-title{font-size:40rpx;font-weight:650;color:#f6f8fc;line-height:1.3}\n.a-hint{font-size:26rpx;line-height:1.8;color:#aab4c6;margin:20rpx 0 32rpx}\n.wx-entry{font-size:30rpx;height:88rpx;background:#078d5b}\n.a-wallet{background:#171c29;padding:28rpx 32rpx;color:#a8b6cf;font-size:25rpx;border:1rpx solid #343e54;border-radius:12rpx;margin-bottom:30rpx}\n.a-wallet .between{display:flex;justify-content:space-between}\n.a-unit{color:#8db4ff;letter-spacing:1px;font-size:22rpx}\n.a-usd{font-size:64rpx;color:#f4f7ff;font-weight:600;margin-top:10rpx;line-height:1.25}\n.a-usd text{font-size:42rpx;color:#b1c2df}\n.a-enter{background:#2962ff;height:88rpx;font-size:30rpx;font-weight:600}\n.a-note,.a-link{font-size:24rpx;text-align:center;margin-top:18rpx;line-height:1.6}\n.a-note:not(.rise):not(.warn){color:#9aa5b8}\n.a-link{min-height:44rpx}\n.a-pad .field{margin:20rpx 0}\n.a-verify{padding:100rpx 48rpx 60rpx;min-height:90vh;text-align:center}\n.a-verify .act{margin-top:44rpx;height:88rpx}\n.a-verify .ghost{margin-top:24rpx}\n.a-large{width:98rpx;height:108rpx;margin-bottom:34rpx}\n.a-code{font-size:76rpx;letter-spacing:9rpx;color:#edf3ff;padding:40rpx 0 12rpx}\n.a-row{min-height:104rpx;padding:12rpx 30rpx}\n.a-spark{width:118rpx;height:44rpx;position:relative;flex-shrink:0}\n.a-spark view{position:absolute;transform-origin:left center;background:currentColor;height:2rpx}\n.a-last{width:164rpx}.a-change{width:130rpx}\n","pages/groups/index":".group{min-height:115rpx;gap:6rpx}.group .tool{font-size:32rpx;color:#acb7c9}.group .check{margin-right:14rpx}.group .tiny{margin-top:6rpx}\n","pages/market/index":".finder{padding:12rpx 30rpx 11rpx}.find{background:#141925;border-radius:38rpx;border:1rpx solid #303748;height:68rpx;padding:0 22rpx;font-size:26rpx}.find input{min-width:0}.exchanges{display:flex;flex-wrap:wrap;padding:10rpx 20rpx}.exchange{width:23%;margin:1%;padding:10rpx;border-radius:8rpx;background:#292e3b;font-size:25rpx;text-align:center}\n.picked{color:#ffb878;background:#49372c}.rank{padding:0 26rpx 28rpx;gap:12rpx}.tile{background:#191e29;border:1rpx solid #2f3542;text-align:center;padding:15rpx 6rpx;border-radius:9rpx}.tile .num{margin:8rpx 0 3rpx}.tile .spark{margin:16rpx auto 10rpx;transform:scaleX(1.42)}.choose{width:59rpx;display:flex;align-items:center;justify-content:center;height:56rpx;border-radius:10rpx;background:#282f3e}.official{margin:8rpx 0 22rpx}.stamp{margin-top:16rpx}.option .label{width:162rpx}.option .field{min-height:64rpx}.groupbox{flex-wrap:wrap;margin-top:17rpx}.groupbox .chip{height:54rpx;font-size:25rpx}\n","pages/paper/index":".paper .badge{display:flex;align-items:center;padding:4rpx 12rpx;border-radius:6rpx;font-size:21rpx;font-weight:550;color:#ffaf66;background:#473329;white-space:nowrap}\n.paper .center{text-align:center;justify-content:center}\n.paper .sharedMode{margin-top:18rpx;padding-top:16rpx;border-top:1rpx solid #333a49;color:#9ea9bc;font-size:24rpx}\n.paper .autoEntry{margin-top:18rpx;padding:19rpx 0 1rpx;border-top:1rpx solid #333a49;font-size:25rpx}\n.paper .autoEntry:active{opacity:.78}\n.paper .autoLight{width:14rpx;height:14rpx;background:#787b86;border-radius:50%;flex-shrink:0}\n.paper .autoLight.active{background:#089981;box-shadow:0 0 0 6rpx rgba(8,153,129,.13)}\n.paper .autoLight.pending{background:#ff9800;box-shadow:none}\n.paper .autoGreen{color:#2bc4a6}\n.paper .autoTitle{font-weight:600;font-size:39rpx;margin-top:24rpx}\n.paper .autoAmount{margin-top:19rpx;font-size:26rpx}\n.paper .autoFacts{border-top:1rpx solid #333a49;margin-top:23rpx;padding-top:10rpx;font-size:26rpx;color:#9ea9bc}\n.paper .autoFacts .between{padding-top:14rpx}\n.paper .autoLog{padding:22rpx 28rpx;line-height:1.72;overflow-wrap:anywhere}\n.paper .autoLog .small{margin:5rpx 0}\n.paper .hint.warn{color:#ffb65c;margin-top:14rpx}\n.paper .autoSummary .hint{margin-top:12rpx}\n.paper .sticky-actions .act.autoStop{background:#ca3544;color:#fff}\n.paper .premium{color:#ffb46f}\n.paper .executionSeg{margin-top:24rpx;font-size:26rpx}\n.paper .executionSeg .part{padding-block:16rpx}\n.paper .executionSeg .sel{background:#2962ff;color:#fff}\n.paper .liveProbe{padding-top:21rpx;font-size:25rpx}\n.paper .liveProbe .hint{margin-top:6rpx;overflow-wrap:anywhere}\n.paper .riskGrid{gap:20rpx;margin:24rpx 0 12rpx;color:#a0acbf;font-size:23rpx}\n.paper .riskGrid .num{font-size:30rpx;line-height:1.7}\n.paper .riskBox{background:#131722;border-radius:9rpx;border:1rpx solid #3b475e;padding:5rpx 14rpx;margin:9rpx 0 3rpx}\n.paper .riskBox .num{color:#f2f5ff;min-height:59rpx;width:0}\n.paper .lossText{color:#ff6572}\n.paper .liveRow{padding:16rpx 28rpx 21rpx}\n.paper .liveRow .between{gap:10rpx;line-height:1.7}\n.paper .liveRow .riskGrid{margin:12rpx 0 0;gap:12rpx}\n.paper .liveRow .riskGrid .num{font-size:26rpx}\n.welcome{padding:34rpx 32rpx 28rpx;background:linear-gradient(122deg,#202837 0%,#1e2430 60%,#29272e 100%);border-top:1rpx solid #2c3443}\n.welcomeLabel{margin:45rpx 0 6rpx}\n.amount{font-size:86rpx;letter-spacing:-2.5rpx;line-height:1.12;color:#f5f6fa;font-weight:650}\n.amount .fraction{font-size:56rpx;letter-spacing:-1rpx}\n.benefit{margin-top:24rpx;gap:19rpx;font-size:24rpx;color:#b2bdce}.benefit view{background:#455065;width:2rpx;height:22rpx}\n.welcome .primary{margin-top:38rpx;color:#261a0f;background:#ff9d44;height:90rpx;font-size:31rpx;font-weight:650;border-radius:11rpx}\n.welcome .primary:active{background:#ed8831}\n.welcome .hint{margin-top:16rpx}\n.paper .chead{display:flex;align-items:center;justify-content:space-between}\n.help{color:#c7d0e0;line-height:1.68;margin:13rpx 0;font-size:26rpx}\n.paper .quoteLine,.paper .pRow{padding:19rpx 28rpx;gap:12rpx;line-height:1.55}\n.qPrice{width:158rpx}.qMove{width:126rpx}.paper .quoteLine .ticker{display:block;font-size:21rpx}\n.paper .quoteLine .spark{margin:0 8rpx}\n.balance{padding:23rpx 29rpx 21rpx}\n.netLabel{margin:32rpx 0 6rpx}.netGain{margin-top:7rpx}\n.paper .numlarge{font-size:61rpx}\n.pairRow{margin-top:32rpx;padding-top:20rpx;border-top:1rpx solid #313846}.metric .num{font-size:30rpx;margin-top:6rpx;overflow-wrap:anywhere}\n.paper .actions{gap:15rpx;margin:29rpx 0 20rpx}\n.action,.sidepick{display:flex;align-items:center;justify-content:center;height:78rpx;font-weight:600;color:#f7faff;letter-spacing:.2rpx;border-radius:10rpx;font-size:28rpx}\n.action:active,.sidepick:active,.per:active{opacity:.8}\n.action.algo{width:249rpx;background:#303c55;color:#bcd3ff;gap:10rpx}\n.paper .buy{background:var(--ubg);color:#fff}.paper .sell{background:var(--dbg);color:#fff}\n.paper .asof{font-size:22rpx}.paper .asof .dot{width:9rpx;height:9rpx;background:#919cb2}\n.done{font-size:24rpx;padding:16rpx 27rpx;color:#a5c4ff;background:#192745}\n.slim{padding:20rpx 28rpx}.valueCol{width:251rpx}.priceCol{width:170rpx}\n.pRow .ticker{font-size:21rpx;gap:13rpx;line-height:1.45}.pRow .small{font-size:24rpx}\n.pRow .subline{margin-top:6rpx;color:#b2bccd}.pRow .hint{font-size:22rpx;margin-top:5rpx}\n.info{padding-top:0}.info .between{padding:9rpx 0}.info .hint{margin-top:15rpx}\n.paper .chooseSeg{margin-top:22rpx}.paper .chooseSeg .part{padding-left:4rpx;padding-right:4rpx}.quoted{font-size:43rpx;line-height:1.46;margin-top:10rpx}\n.actionbar{background:#151924;padding:5rpx;border-radius:12rpx}.sidepick{height:69rpx;color:#a7b0c3}\n.facts{margin-top:25rpx}\n.stepper{background:#151923;border:1rpx solid #394255;border-radius:10rpx;margin:15rpx 0}\n.adjust{display:flex;align-items:center;justify-content:center;width:94rpx;height:87rpx;font-size:39rpx;color:#b0c8fa}\n.amountInput{width:0;text-align:center;min-height:75rpx;font-size:32rpx;font-variant-numeric:tabular-nums;color:#f4f6fd}\n.percs{gap:15rpx;margin:20rpx 0}.per{text-align:center;font-size:25rpx;color:#a9b5c8;border:1rpx solid #394251;border-radius:9rpx;padding:12rpx 3rpx}\n.per.selected{background:#23345a;border-color:#5b8aff;color:#c0d7ff}\n.scopeNote{font-size:23rpx;margin-top:15rpx;line-height:1.54}\n.strategyItem{padding:22rpx 28rpx;gap:21rpx}.strategyItem .small{font-size:23rpx;line-height:1.56;margin-top:6rpx}\n.strategyItem:active{background:#242b39}\n.strategyTag{flex:none;width:73rpx;height:73rpx;display:flex;align-items:center;justify-content:center;font-size:23rpx;font-weight:600;border-radius:14rpx}\n.gold{color:#ffb366;background:#463529}.pink{color:#ff97a2;background:#412934}.blue{color:#99bbff;background:#273959}.teal{color:#62d6bc;background:#193c3a}\n.checkMark{width:18rpx;height:10rpx;border-left:4rpx solid #fff;border-bottom:4rpx solid #fff;transform:rotate(-45deg) translateY(-2rpx)}\n.description{margin:11rpx 0}\n.beforeAfter{margin:27rpx 0}.beforeAfter .num{font-size:40rpx;letter-spacing:-1rpx;line-height:1.6}.arrow{font-size:39rpx;color:#8291ac}\n.paper .sticky-actions .act{height:84rpx}\n.paper .counter{margin-left:9rpx;font-size:23rpx;color:#b8c2d4}\r\n","pages/portfolio/index":".overview{padding:23rpx 30rpx 32rpx}.overview .numlarge{margin:11rpx 0 15rpx;word-break:break-all}.amounts{margin-top:35rpx;gap:10rpx}.amounts .num,.totals .num{margin-top:6rpx;word-break:break-all}.porthead{padding:16rpx 24rpx;font-size:22rpx}.portrow{font-size:24rpx;padding:22rpx 24rpx}.cashcol{width:23%;min-width:0;padding-left:5rpx;word-wrap:break-word}.cashcol .num{font-size:25rpx}.cashcol .small{font-size:21rpx;margin-top:6rpx}.empty-icon{width:76rpx;height:76rpx;margin-bottom:14rpx}.strip{margin:30rpx 28rpx 13rpx;height:19rpx;overflow:hidden;border-radius:8rpx}.piece{height:100%;border-right:2rpx solid #1e222d}.target{width:225rpx}.note{margin-top:13rpx}.orderflag{display:flex;width:40rpx;justify-content:center;padding:7rpx 5rpx;border-radius:6rpx;font-size:22rpx;background:#2a303d;line-height:1.15;word-break:break-all}.orderflag.rise{background:var(--upfill)}.orderflag.fall{background:var(--dnfill)}\n.lineup{padding:20rpx 26rpx}.lineup .field{min-height:65rpx;padding:8rpx 12rpx;font-size:26rpx}.qty{width:165rpx}.cost{width:202rpx}.delete{width:50rpx;height:54rpx}.lineup.label{padding-top:4rpx;padding-bottom:4rpx}.totals{font-size:27rpx}\n.orderflag{width:60rpx;white-space:nowrap;font-size:21rpx}\n.practice-door{padding:21rpx 28rpx;background:#212631;border-top:1rpx solid #303745;border-bottom:1rpx solid #303745;margin-bottom:13rpx}.pd-unit{display:flex;align-items:center;justify-content:center;width:64rpx;height:64rpx;font-size:40rpx;border-radius:18rpx;flex:none;background:#48352a;color:#ffad61}.practice-door .tiny{font-size:22rpx;line-height:1.7}.practice-door .smicon{margin-left:5rpx}\r\n","pages/quote/index":".arrowbtn{width:48rpx}.head{padding:14rpx 25rpx 15rpx}.headline{line-height:1.17;flex-shrink:0;min-width:277rpx}\n.q-price{font-size:56rpx;letter-spacing:-1.2rpx;font-weight:640}.q-ccy{font-size:20rpx;margin-left:6rpx;align-self:flex-end;margin-bottom:9rpx}\n.q-move{gap:17rpx;font-size:26rpx;margin-top:4rpx}.fast{display:flex;flex-wrap:wrap;gap:5rpx 18rpx;flex:1;min-width:0;justify-content:space-between}\n.fast .between{width:calc(50% - 9rpx);white-space:nowrap;font-size:23rpx;gap:4rpx}.fast .muted{font-size:22rpx}\n.q-asof{font-size:21rpx;color:#94a0b5;margin-top:15rpx}.q-asof .row{white-space:nowrap}\n.candles{background:#171c27;border-top:1rpx solid #2a2e39}\n.cycle{padding:0 22rpx;height:74rpx;gap:0;justify-content:space-between;font-size:26rpx;background:#1b202b}\n.cycle .sel{color:#ffac5c}.cycle .sel:after{width:28rpx;left:calc(50% - 14rpx);height:4rpx}\n.legend{height:53rpx;padding:0 10rpx 0 21rpx;color:#b8c2d4;font-size:21rpx;white-space:nowrap}.reading{font-size:19rpx;white-space:normal;line-height:1.12}.expand{width:54rpx;height:50rpx}\n.chart-wrap{position:relative;height:492rpx}.chart-wrap.tall{height:740rpx}.chart{display:block;width:100%;height:100%}\n.chart-wait{position:absolute;inset:0;background:#171c27;flex-direction:column;gap:20rpx;padding:20rpx;text-align:center;font-size:25rpx;color:#9ba6bc}\n.chart-control{height:58rpx;padding:0 17rpx 0 23rpx;font-size:21rpx;border-top:1rpx solid #252b37}.source{gap:14rpx}.stamp{white-space:nowrap}\n.indicator,.ratio{height:57rpx;display:flex;align-items:center;justify-content:center;min-width:58rpx}.indicator{font-size:23rpx;padding:0 9rpx}.ratio{font-size:32rpx;color:#b9c2d3}.separator{width:1rpx;height:24rpx;background:#384155}.indicators{height:63rpx;background:#1b202b;padding:0 12rpx}.tune{margin-left:12rpx}\n.subtabs{height:80rpx;gap:34rpx;font-size:27rpx;padding:0 24rpx}.depth-top{padding:18rpx 27rpx 11rpx}.compare{background:var(--dbg);height:8rpx;width:100%;border-radius:3rpx;margin-top:10rpx;overflow:hidden}\n.compare view{height:100%;background:var(--ubg);border-right:5rpx solid #1e222d}.depth-state{font-size:23rpx;padding:19rpx 27rpx 9rpx;color:#97a2b7}\n.book{padding:4rpx 22rpx 0}.row-book{gap:21rpx;height:54rpx}.row-book .row{flex:1;position:relative;padding:0 6rpx;height:47rpx;font-size:25rpx;isolation:isolate}\n.shade{position:absolute;top:0;bottom:0;z-index:-1}.bid .shade{right:0;background:var(--upfill)}.ask .shade{left:0;background:var(--dnfill)}.tier{font-size:22rpx;color:#91a0b9;width:63rpx}\n.tick-head{padding:17rpx 27rpx}.tick-head .part{padding:5rpx 18rpx}.trades{display:flex;font-size:24rpx;padding:9rpx 27rpx;white-space:nowrap}.trades text{width:25%;text-align:right}.trades text:first-child{width:29%;text-align:left}.trades text:last-child{width:21%}\n.signal-reason{margin:10rpx 0 27rpx}.signal-grid{display:flex;flex-wrap:wrap}.signal-grid>view{width:33.33%;margin:0 0 26rpx}\n.signal-grid .num{margin-top:4rpx;font-size:30rpx}.bottom-options{padding:11rpx 29rpx calc(12rpx + env(safe-area-inset-bottom));gap:20rpx}\n.option-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4rpx;font-size:20rpx;color:#b4bdce;width:92rpx;height:75rpx}.option-link .icon{width:38rpx;height:38rpx}\n.bottom-options .act,.bottom-options .ghost{height:74rpx;font-size:28rpx;margin-left:26rpx}\n.bottom-options{gap:12rpx;padding-left:22rpx;padding-right:22rpx}.bottom-options .option-link{width:95rpx;flex:none;white-space:nowrap}.bottom-options .act,.bottom-options .ghost{margin-left:6rpx;padding:0 12rpx;min-width:0}\r\n","pages/research/index":".targets{padding:0 26rpx;gap:11rpx;flex-wrap:wrap}.target{padding:19rpx 10rpx;min-width:29%;background:#191e29;border:1rpx solid #303747;border-radius:10rpx;text-align:center}.target .num{font-size:37rpx;margin:8rpx 0}.rankline{padding:12rpx 24rpx;font-size:22rpx}.linebody{padding:22rpx 24rpx;font-size:25rpx}.val{width:133rpx;text-align:right;font-size:24rpx}.id{width:40rpx;font-size:23rpx}.status{width:151rpx}.labelstat{display:inline-block;font-size:22rpx;padding:6rpx 10rpx;line-height:1.35;border-radius:6rpx;background:#2d3341}.labelstat.rise{background:var(--upfill)}.labelstat.fall{background:var(--dnfill)}.labelstat.warn{background:#45352c}\n.explain{padding:22rpx 28rpx;font-size:24rpx;background:#171b26}.explain .link{white-space:nowrap;margin-left:12rpx}.details{margin-top:22rpx}.details .tiny{margin-bottom:7rpx}\n.filters{padding:24rpx 26rpx 20rpx}.frame{font-size:24rpx;padding:14rpx 19rpx}.stats{padding:9rpx 30rpx;flex-wrap:wrap}.metric{width:33%;padding-bottom:26rpx}.metric .num{font-size:34rpx;margin-top:5rpx}.titleline{padding:16rpx 28rpx}.readout{padding:16rpx 28rpx 6rpx;font-weight:400;color:#a9b9d1;min-height:60rpx}.navcanvas{display:block;width:100%;height:498rpx;background:#181d28}.heat{width:100%;white-space:nowrap}.matrix{width:1430rpx;padding:2rpx 22rpx;font-size:22rpx;gap:4rpx}.year{width:92rpx;flex:none}.cell{padding:15rpx 0;width:94rpx;flex:none;text-align:center;border-radius:5rpx}.toggle{padding:21rpx;font-size:26rpx}\n","pages/settings/index":".logo{width:99rpx;height:99rpx;border-radius:23rpx}.brand{font-size:41rpx;font-weight:650;color:#eff3fb;letter-spacing:-1rpx;margin-bottom:4rpx}.field{margin:10rpx 0 20rpx;font-size:25rpx}.pair{margin-top:19rpx}.desc{background:#191e29;font-size:24rpx;line-height:1.65;word-break:break-all}.desc view+view{margin-top:13rpx}.counts{padding:10rpx 28rpx 32rpx}.count{text-align:center;border-right:1rpx solid #333a46}.count:last-child{border:none}.count .num{font-size:39rpx}.task{padding:8rpx 28rpx 16rpx}\n","pages/watch/index":".leaders{display:flex;align-items:center;padding:21rpx 12rpx 23rpx}\n.leader{padding:0 18rpx;flex:1;min-width:0;text-align:center;line-height:1.25}.leader+.leader{border-left:1rpx solid #333946}\n.leader-name{color:#c7ccda;font-size:24rpx}.main-price{font-size:36rpx;line-height:1.22;margin:7rpx 0 2rpx;font-weight:620}\n.feedline{height:54rpx;padding:0 27rpx;background:#151a25;color:#95a0b3;font-size:22rpx}.arrow{opacity:.6;width:22rpx;height:22rpx}\n.quotes-row,.cols{padding:0 26rpx}.cols{height:64rpx;color:#969fb2;font-size:23rpx}\n.quotes-row{height:116rpx;position:relative}.quotes-row:after{content:\"\";position:absolute;bottom:0;left:26rpx;right:26rpx;height:1rpx;background:#2c313e}\n.colname{flex:1;min-width:0;padding-right:12rpx}\n.coltrend{width:124rpx;text-align:center;flex:none}\n.colprice{width:165rpx;min-width:0;text-align:right;white-space:nowrap;flex:none}\n.colmove{width:162rpx;text-align:right;flex:none}\n.quotes-row .colprice{font-size:31rpx;font-weight:580}.quotes-row .ticker{font-size:22rpx}.stock{font-size:29rpx;font-weight:550;color:#ecf0f9}.star{width:21rpx;height:21rpx}\n.bubble{height:56rpx;width:142rpx;margin-left:auto;font-size:29rpx;font-weight:600;background:#394253;border-radius:7rpx;color:#f5f7fe}\n.bubble.rise{background:var(--ubg)}.bubble.fall{background:var(--dbg)}.bubble.flat{font-size:24rpx;color:#c1c9d8}\n.watch-add{height:100rpx;color:#a9b9d5;font-size:26rpx}\n"};
window.AegisMods={"app":function(module,exports,require){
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

},
"config":function(module,exports,require){
// 开发者工具可直接访问本机。正式部署前在此设置已配置为合法域名的 HTTPS 网关。
module.exports={ endpoint:'http://127.0.0.1:8765' }

},
"utils/chart":function(module,exports,require){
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
  const top=10,bottom=Math.round(h*.685),volTop=bottom+12,volBase=h-21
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
    if(!rt&&i===0)continue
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
    pivots.forEach((p,i)=>{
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
  }else label('VOL '+u.qty(maxv),left+1,volTop+3,colors.text)
  if(rt&&tm.labels.length)tm.labels.forEach(([slot,s],i)=>label(s,left+pw*slot/tm.max,h-8,colors.text,i===0?'left':i===tm.labels.length-1?'right':'center'))
  else [0,Math.floor(n/2),n-1].forEach((v,i)=>{
    if(n<3&&i===1)return
    const t=rows[v][0];label(t.length>10?t.slice(5,16):t.slice(2,10),left+i*pw/2,h-8,colors.text,['left','center','right'][i])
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

},
"utils/distribution":function(module,exports,require){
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

},
"utils/intraday":function(module,exports,require){
const {quoted,numbers}=require('./practice')
const fields=[['takeBps','止盈'],['stopBps','止损'],['trailBps','移动止损']]
const phases={ready:'连接中',offline:'未连接',waiting:'等待行情',live:'监控中',partial:'部分可用',standby:'空仓观察'}
const daily={ready:'等待收盘',checking:'检查中',waiting:'暂缓执行',done:'已检查',off:'已关闭'}
function defaults(auto){
 const p=auto.protection||{takeBps:800,stopBps:300,trailBps:0}
 const risk={}
 fields.forEach(([key])=>{risk[key]=String(p[key]/100)})
 return {execution:auto.execution||'close',minutes:auto.minutes||15,risk,interval:auto.interval||5}
}
function params(data){
 const result={execution:'live',interval:data.minutes}
 for(const [k,label] of fields){
  const text=String(data.risk[k]).trim(),n=Math.round(100*Number(text)),max=k==='takeBps'?500:95
  if(!/^\d{1,3}(?:\.\d{1,2})?$/.test(text)||n>max*100||n<10&&!(k==='trailBps'&&n===0)){
   throw Error(label+'为 0.1%–'+max+'%，最多两位小数'+(k==='trailBps'?'，填 0 关闭':''))
  }
  result[k]=n
 }
 return result
}
function describe(a){
 const active=a.enabled&&a.execution==='live'
 const stream=a.live||{}
 const rows=(stream.rows||[]).map(r=>({...r,quantity:numbers(r.qty),
    mark:r.eligible?quoted(r.price):'—',target:r.take?quoted(r.take):'—',
    floor:r.stop?quoted(r.stop):'—',time:r.quoteAt?r.quoteAt.slice(11,19):'—',
    state:r.reason||(r.qty?'监控中':'等待调仓')}))
 return {intraday:active,phaseText:active?phases[a.phase]||'等待核验':daily[a.phase],
  pending:active?a.phase!=='live':a.phase==='waiting',rows}
}
function report(p){
 if(!p.connected)return p.message
 const venues={US:'美股',HK:'港股',CN:'A 股'}
 return p.markets.length?'已连接 · '+p.markets.map(k=>venues[k]).join(' / '):'未核验到实时行情权限'
}
function grant(title,p){
 return `${title} · 每 ${p.interval} 分钟调仓，按有效报价检查止盈 ${p.takeBps/100}%、止损 ${p.stopBps/100}%、移动止损${p.trailBps?p.trailBps/100+'%':'关闭'}。管理全部模拟持仓，含手动买入，后续无需逐笔确认。请保持电脑与 OpenD 在线，断线时无法执行止损，重连后自动继续。`
}
module.exports={fields,defaults,params,describe,report,grant}

},
"utils/net":function(module,exports,require){
const cfg=require('../config')
const app=()=>getApp().globalData
const storage='aegis-wechat-v1'
const settings=()=>cfg.fixed?{url:cfg.endpoint,key:''}:{url:wx.getStorageSync('aegis-endpoint')||cfg.endpoint,key:wx.getStorageSync('aegis-key')||''}
const session=()=>{
  const auth=wx.getStorageSync(storage)
  return auth&&auth.url===settings().url&&auth.token&&auth.user?auth:null
}
const profile=()=>session()?.user||null
const canPreview=()=>!!wx.previewOrigin&&!wx.login&&!cfg.fixed&&settings().url===wx.previewOrigin&&
  /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(wx.previewOrigin)
let loginEpoch=0,monitorTimer=null,checking=false,redirecting=false
function clearAccount(){
  loginEpoch++;clearInterval(monitorTimer);monitorTimer=null
  if(wx.removeStorageSync)wx.removeStorageSync(storage)
  resetWorkspace()
}
function loginPage(reason=''){
  if(redirecting)return
  redirecting=true;clearAccount()
  wx.reLaunch({url:'/pages/auth/index'+(reason?'?reason='+encodeURIComponent(reason):''),
    complete(){redirecting=false}})
  setTimeout(()=>{redirecting=false},900)
}
function secure(url){return /^https:\/\//.test(url)||/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url)}
function address(value){
  const url=String(value||'').trim().replace(/\/+$/,'')
  const match=url.match(/^(https?):\/\/([a-z0-9.-]+)(?::(\d{1,5}))?$/i)
  if(!match || (match[3]&&(+match[3]<1||+match[3]>65535)))throw Error('请输入网关根地址，不含路径')
  const host=match[2].toLowerCase()
  if(/^[\d.]+$/.test(host)){
    const ip=host.split('.')
    if(ip.length!==4||ip.some(x=>!/^(0|[1-9]\d{0,2})$/.test(x)||Number(x)>255))throw Error('请核对电脑的 IPv4 地址')
  }else if(host.length>253||host.split('.').some(x=>!x||x.length>63||x.startsWith('-')||x.endsWith('-')))throw Error('无效的网关域名')
  if(match[1].toLowerCase()!=='https' && !/^(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+)$/.test(host)){
    throw Error('远程网关须使用 HTTPS')
  }
  return url.toLowerCase()
}
function request(action,args={},at=settings()){
  return new Promise((resolve,reject)=>{
    const url=address(at.url),epoch=loginEpoch
    if(action==='authLocal'&&(!canPreview()||url!==wx.previewOrigin))return reject(Error('仅本机浏览器预览可用'))
    const auth=session(),guest=action==='authInfo'||action==='authWechat'||action==='authLocal'
    const bearer=auth&&auth.url===url&&secure(url)?auth.token:''
    if(!guest&&!bearer){
      if(action!=='authMe')loginPage()
      return reject(Error('请先使用微信登录'))
    }
    if(action==='authWechat'&&!secure(url))return reject(Error('登录需要 HTTPS 网关'))
    const header={'content-type':'application/json','X-Aegis-Client':'mini-v1','X-Aegis-Key':at.key}
    if(bearer&&action!=='authInfo')header.Authorization='Bearer '+bearer
    wx.request({url:url+'/api',method:'POST',data:{action,args},
      timeout:27000,header,
      success(res){
        if(epoch!==loginEpoch)return reject(Error('账户已切换'))
        const body=res.data||{}
        if(res.statusCode===401&&action!=='authMe'&&action!=='authLogout')loginPage('登录已失效，请重新登录')
        if(res.statusCode!==200||body.error||body.result===undefined)reject(Error(body.error||'网关响应异常，请核对地址'))
        else resolve(body.result)
      },fail(){reject(Error('未连接到电脑网关，请检查服务和网络'))}})
  })
}
async function signIn(){
  if(!wx.login)throw Error('请在微信小程序中登录，网页预览不提供微信身份')
  if(!secure(settings().url))throw Error('请使用 HTTPS 网关登录')
  const epoch=loginEpoch
  const code=await new Promise((resolve,reject)=>wx.login({timeout:10000,
    success:r=>r.code?resolve(r.code):reject(Error('未取得微信登录凭证，请重试')),
    fail:()=>reject(Error('微信登录未完成，请重试'))}))
  if(epoch!==loginEpoch)throw Error('账户已切换')
  const auth=await request('authWechat',{code})
  return useAccount(auth)
}
async function signInLocal(){
  if(!canPreview())throw Error('请通过本机预览登录')
  const auth=await request('authLocal')
  if(!auth.user?.local)throw Error('本地登录未生效，请检查启动模式')
  return useAccount(auth)
}
function useAccount(auth){
  if(!auth.token||!auth.user?.number)throw Error('登录结果无效')
  clearAccount()
  wx.setStorageSync(storage,{url:settings().url,token:auth.token,user:auth.user})
  monitor()
  return auth.user
}
async function logout(everywhere=false){
  try{await request('authLogout',{everywhere})}
  catch(e){loginPage('已清除本机登录，请在联网后核对其他设备');return}
  loginPage('已安全退出')
}
async function favorite(symbol,selected){
  const data=await request('favorite',{symbol,selected})
  if(app().home)app().home.favorites=data.favorites
  app().favorites=data.favorites
  return data.favorites.includes(symbol)
}
async function checkAccount(){
  if(checking||!session())return
  if(profile().expires*1000<=Date.now()){loginPage('登录已过期，请重新登录');return}
  checking=true
  try{
    const version=await request('workspaceVersion')
    const h=app().home
    if(!h)return
    const page=getCurrentPages().slice(-1)[0]
    if(h.revision!==version.revision||h.ledgerRevision!==version.ledgerRevision){
      invalidate()
      if(page&&!page._hidden&&!page.data.edit&&!page.data.editing&&!page.data.saving&&!page.data.demo){
        if(['pages/watch/index','pages/quote/index'].includes(page.route))await page.reload(true)
        if(['pages/research/index','pages/portfolio/index'].includes(page.route)&&!page.data.showParams)await page.load()
      }
    }else if(JSON.stringify(h.favorites)!==JSON.stringify(version.favorites)){
      h.favorites=app().favorites=version.favorites
      if(page?.route==='pages/watch/index'&&page.home)page.select()
      if(page?.route==='pages/quote/index')page.setData({star:version.favorites.includes(page.id)})
    }
  }catch(_){/* A dropped connection must not erase drafts. HTTP 401 is handled above. */}
  finally{checking=false}
}
function monitor(){
  clearInterval(monitorTimer)
  if(session())monitorTimer=setInterval(checkAccount,5000)
}
function pause(){clearInterval(monitorTimer);monitorTimer=null}
let loading=null,generation=0
function invalidate(){
  generation++
  loading=null
  app().home=null
  app().snapshots={}
}
function home(force=false){
  if(loading)return loading
  if(!force&&app().home)return Promise.resolve(app().home)
  const epoch=generation
  const job=request('home').then(data=>{
    if(epoch!==generation)throw Error('网关已切换')
    app().home=data
    app().favorites=data.favorites||[]
    return data
  })
  loading=job
  const done=()=>{if(loading===job)loading=null}
  job.then(done,done)
  return job
}
async function write(action,args){
  const data=await request(action,args)
  invalidate()
  return data
}
function stream(spec,handle){
  if(app().live)app().live.stop()
  let current=null,dead=false,timer=null,guard=null,attempts=0,frame={},choose=null
  const stop=()=>{
    dead=true
    clearTimeout(timer);clearTimeout(guard)
    choose=null
    if(current)current.close({code:1000})
    if(app().live===control)app().live=null
  }
  const control={stop,update(next,callback){
    if(dead||!choose)return false
    spec=next;handle=callback;frame={}
    choose()
    return true
  }}
  app().live=control
  function start(){
    if(dead)return
    const at=settings(),token=session()?.token
    if(!token||!secure(at.url)){stop();return}
    const ws=wx.connectSocket({url:address(at.url).replace(/^http/,'ws')+'/stream',timeout:8000,complete(){}})
    current=ws
    const valid=()=>!dead&&ws===current
    const arm=()=>{clearTimeout(guard);guard=setTimeout(()=>{if(valid())ws.close({code:4001})},27000)}
    const retry=e=>{
      if(!valid())return
      if(e?.code===4401){stop();loginPage('登录已失效，请重新登录');return}
      current=null;choose=null;clearTimeout(guard);frame={}
      const denied=e&&[4403,4400].includes(e.code)
      handle({state:'gateway',connected:false,quotes:{},symbol:spec.symbol||'',
        detail:denied?'请重新配对或刷新自选':'网关连接中断，正在重连'})
      if(!denied)timer=setTimeout(start,Math.min(16000,1000*Math.pow(2,attempts++)))
    }
    ws.onOpen(()=>{
      if(!valid()){try{ws.close({code:1000})}catch(_){};return}
      choose=()=>{if(valid()){ws.send({data:JSON.stringify({op:'watch',...spec,key:at.key,session:token})});arm()}}
      choose()
    })
    ws.onMessage(res=>{
      if(!valid())return
      arm()
      let p
      try{p=JSON.parse(res.data)}catch(_){return}
      if(p.ping)return
      if((p.symbol||'')!==(spec.symbol||'') || (spec.interval&&spec.interval!==p.interval))return
      if(!p.full&&!frame.state)return
      attempts=0
      frame=p.full?p:{...frame,...p}
      handle(frame)
    })
    ws.onClose(retry)
    ws.onError(()=>{if(valid()){retry();try{ws.close({code:4002})}catch(_){}}})
  }
  start()
  return control
}
function stop(page){
  page._hidden=true
  if(page._live){page._live.stop();page._live=null}
  if(page._timer){clearTimeout(page._timer);page._timer=null}
}
function notice(msg){wx.showToast({title:String(msg.message||msg).slice(0,70),icon:'none',duration:2800})}
function confirm(title,content,confirmText='确认'){
  return new Promise(resolve=>wx.showModal({title,content,confirmText,confirmColor:'#2962FF',success:r=>resolve(!!r.confirm),fail:()=>resolve(false)}))
}
async function configure(url,key){
  if(cfg.fixed)throw Error('正式版使用已绑定的网关')
  const at={url:address(url),key:String(key||'').trim()}
  const prev=settings()
  const r=await request('authInfo',{},at)
  if(!r||typeof r.ready!=='boolean')throw Error('网关返回的版本不兼容')
  if(prev.url!==at.url||prev.key!==at.key){
    if(session())try{await request('authLogout',{everywhere:false})}catch(_){}
    clearAccount()
  }else invalidate()
  wx.setStorageSync('aegis-endpoint',at.url)
  wx.setStorageSync('aegis-key',at.key)
  return r
}
function resetWorkspace(){
  if(app().live)app().live.stop()
  invalidate()
  Object.assign(app(),{group:'all',focus:'',cash:0,edit:'',order:[],favorites:[],screen:null,workspace:(app().workspace||0)+1})
}
module.exports={request,home,write,settings,configure,invalidate,resetWorkspace,stream,stop,notice,confirm,app,address,
  profile,signIn,signInLocal,canPreview,logout,loginPage,clearAccount,monitor,pause,checkAccount,favorite,fixed:!!cfg.fixed}

},
"utils/practice":function(module,exports,require){
const u=require('./ui')
const numbers=v=>Number(v).toFixed(3).replace(/\.?0+$/,'')
// The ledger stores integer microdollars. Round those integers before displaying cents.
function money(x,d=2){
 if(!u.finite(x))return '—'
 const scale=10**(6-d),n=Math.round(Math.abs(x)*1e6)
 return (x<0?'-':'')+'$'+u.fmt(Math.floor((n+scale/2)/scale)/10**d,d)
}
const change=(x,d=Math.abs(x)>0&&Math.abs(x)<.01?4:2)=>u.finite(x)?(x>0?'+':x<0?'-':'')+money(Math.abs(x),d):'—'
const amount=n=>money(n,n<.01&&n>0?4:2)
const quoted=n=>money(n,n>=1?2:4)
const denom=a=>a.kind==='stock'?'股票':'ETF'
function asset(a){
 if(!a)return {}
 return {...a,kindName:denom(a),ticker:a.market+' · '+denom(a),usd:quoted(a.price),delta:u.pct(a.move),
   tone:u.side(a.move),localPrice:u.price(a.local),unit:numbers(a.step/1000),limit:numbers(a.maxBuy||0),
   held:numbers(a.maxSell||0),spark:u.spark(a.trend),when:a.live?a.quoteAt.slice(11,19)+' 实时':a.day+(a.waiting?' 收盘参考':' 收盘')}
}
function matches(pool,query,kind,favorites=[]){
 const s=String(query||'').trim().toUpperCase()
 const rank=['AAPL','QQQ','NVDA','SPY','TSLA','VOO','MSFT','GLD','RBLX','VKTX','510300.SH','3033.HK']
 const weight=q=>q.symbol===s?-10:q.maxSell>0?-5:rank.includes(q.symbol)?rank.indexOf(q.symbol):100
 return pool.filter(a=>(!kind||kind==='all'||a.kind===kind||(kind==='held'&&a.maxSell>0)||(kind==='stars'&&favorites.includes(a.symbol)))
  &&(!s||(a.symbol+' '+a.name+' '+a.group).toUpperCase().includes(s))).sort((a,b)=>weight(a)-weight(b)||a.symbol.localeCompare(b.symbol))
}
function events(rows){
 return rows.map(t=>({...t,stamp:t.time.slice(5,16).replace('T',' '),quantity:t.qty?numbers(t.qty):'',
  priceText:t.price?money(t.price,4):'',when:t.quoteAt?'盘中 '+t.quoteAt.slice(5,19).replace('T',' '):t.day,cashText:money(t.cash),effect:change(t.delta),reason:t.why||t.source,
  tone:t.side==='buy'?'rise':t.side==='sell'?'fall':'amber',fees:amount(t.fee),caption:t.side==='gift'?'入账':t.day}))
}
function wallet(a){
 if(!a.active)return a
 return {...a,nav:money(a.equity),pnl:change(a.profit),pct:u.pct(a.ret),tone:u.side(a.profit),available:money(a.cash),
  held:money(a.marketValue),closed:change(a.realized),open:change(a.unrealized),feesText:amount(a.fees+a.slip),
  draw:u.pct(a.drawdown),history:events(a.history),positions:a.positions.map(p=>({...p,
    tone:u.side(p.pnl),quantity:numbers(p.qty),pnlText:change(p.pnl),pct:u.pct(p.ret),avgText:money(p.avg,4),
    mark:quoted(p.price),value:money(p.marketValue),weight:u.pct(p.marketValue/a.equity,1).replace('+','')}))}
}
function preview(q){
 return {...q,start:money(q.before),end:money(q.after),feesText:amount(q.fees),slipText:amount(q.slip),
  orders:q.orders.map(x=>({...x,tone:x.side==='buy'?'rise':'fall',quantity:numbers(x.qty),fill:money(x.price,4),
   referenceText:money(x.reference,4),when:x.quoteAt?'盘中 '+x.quoteAt.slice(5,19).replace('T',' '):x.day+' 收盘',cashText:change(x.delta),feeText:amount(x.fee)})),
  targets:q.targets.map(t=>({...t,pct:u.pct(t.weight,1).replace('+',''),value:money(t.budget)}))}
}
function part(q,side,p){
 const total=Math.round(1000*(side==='sell'?q.maxSell:q.maxBuy))
 return numbers(Math.floor(total*p/100/q.step)*q.step/1000)
}
function calc(q,n,side){
 if(q.staleHolding)return {price:'—',total:'—',fee:'—',error:q.note}
 if(q.waiting)return {price:'—',total:'—',fee:'—',error:'等待有效的富途实时报价，暂不可交易'}
 const buy=side==='buy',qty=Number(n),milli=Math.round(qty*1000)
 const bps=Math.round((q.slipRate??.0015)*1e4)
 const price=Math.floor((Math.round(q.price*1e6)*(10000+(buy?bps:-bps))+5000)/10000)
 const gross=Math.floor((price*milli+500)/1000)
 const fee=Math.floor((gross*Math.round((q.feeRate??.0008)*1e4)+5000)/10000)
 const cash=(gross+(buy?fee:-fee))/1e6
 return {price:money(price/1e6,4),total:amount(qty>0?cash:0),fee:amount(qty>0?fee/1e6:0),
  error:n===''?'':!(/^(?:0|[1-9]\d{0,8})(?:\.\d{1,3})?$/.test(n))||qty<=0?'请输入有效股数':
  milli%q.step?'最小交易单位为 '+numbers(q.step/1000)+' 股':buy&&q.note?q.note:
  qty>(buy?q.maxBuy:q.maxSell)?(buy?'可用虚拟资金不足':'可卖股数不足'):''}
}
module.exports={numbers,asset,matches,events,wallet,preview,part,calc,money,quoted}

},
"utils/quote":function(module,exports,require){
const u=require('./ui')
function headline(asset,live){
  const q=live||asset.quote||{},p=q.last,prev=q.prev,change=u.finite(p)&&u.finite(prev)?p-prev:null
  const fields=[['最高',q.high],['今开',q.open],['成交量',q.vol],['最低',q.low],['昨收',prev],['成交额',q.turnover]]
  return {
    name:u.name(asset),symbol:asset.symbol,venue:u.venue(asset),market:asset.market,region:u.region(asset),
    unit:asset.currency,prev:u.finite(prev)?prev:null,side:u.side(change),last:u.price(p),diff:u.signed(change,p<100?3:2),percent:u.pct(q.delta),
    time:live?(q.time||'报价时间待确认'):asset.day||'尚无收盘价',
    source:live?(q.suspended?'停牌':'富途报价'):'复权收盘',isLive:!!live,
    values:fields.map(([label,n],idx)=>({label,side:[0,1,3].includes(idx)&&u.finite(n)&&prev?u.side(n-prev):'',
      value:idx===2||idx===5?u.qty(n):u.price(n)}))
  }
}
function depth(book){
  const bids=book&&book.bids||[],asks=book&&book.asks||[]
  const buy=bids.reduce((s,r)=>s+r[1],0),sell=asks.reduce((s,r)=>s+r[1],0)
  const max=Math.max(1,...bids.concat(asks).map(r=>r[1]))
  const sum=buy+sell,ratio=sum?buy/sum:0
  const format=a=>a?{p:u.price(a[0]),v:u.qty(a[1]),n:u.qty(a[2]),width:(a[1]/max*100).toFixed(2)}:{p:'—',v:'—',n:'—',width:0}
  return {ready:!!sum,ratio:(ratio*100).toFixed(2),pct:sum?u.pct(ratio,1).replace('+',''):'—',
    inverse:sum?u.pct(1-ratio,1).replace('+',''):'—',buy:u.qty(buy),sell:u.qty(sell),
    time:[book&&book.askAt||'',book&&book.bidAt||''].sort()[1],
    count:Math.max(bids.length,asks.length),
    rows:[0,1,2,3,4].map(i=>({id:i+1,b:format(bids[i]),a:format(asks[i])}))}
}
function tape(raw,direction){
  return raw.filter(x=>!direction||x[3]===direction).slice(0,100).map(row=>{
    const [time,p,v,d,seq,type]=row
    return {seq,day:time.slice(0,10),time:time.slice(11,23),price:u.price(p),volume:u.qty(v),
      side:d==='BUY'?'rise':d==='SELL'?'fall':'flat',label:d==='BUY'?'↑ 买入':d==='SELL'?'↓ 卖出':'– 中性',type}
  })
}
function signal(h,a){
  const j=h.diag.findIndex(r=>r['代码']===a.symbol),x=h.diag[j]
  if(!x)return {rank:'—',status:a.watch_only?'仅自选观察':'防御资产',lines:[],reason:a.watch_only?'加入轮动池后参与选股及回测':'用于配置策略的剩余资金'}
  return {status:x['风控状态'],reason:x['诊断明细'],rank:(j+1)+' / '+h.diag.length,
    lines:[['目标仓位',u.pct(x['目标权重'],1).replace('+','')],['动量得分',u.signed(x['动量得分'],4)],['均线偏离',x['MA20偏离']],
      ['吊灯止损 ¥',u.price(x['吊灯止损线'])],['年化波动',u.pct(x['年化波动率']).replace('+','')],['QDII 溢价',x['QDII溢价']]]
      .map(b=>({k:b[0],v:b[1]}))}
}
module.exports={headline,depth,tape,signal}

},
"utils/ui":function(module,exports,require){
const finite=n=>n!==null&&n!==undefined&&n!==''&&Number.isFinite(+n)
const fmt=(n,d=2)=>finite(n)?Number(n).toFixed(d).replace(/\B(?=(\d{3})+(?!\d))(?=[^.]*\.)/g,','):'—'
const price=n=>finite(n)?fmt(n,Math.abs(n)<100?3:2):'—'
const pct=(v,d=2)=>finite(v)?(v>0?'+':'')+(v*100).toFixed(d)+'%':'—'
const signed=(n,d=2)=>finite(n)?(n>0?'+':'')+fmt(n,d):'—'
const qty=n=>!finite(n)?'—':Math.abs(n)>=1e8?fmt(n/1e8,2)+'亿':Math.abs(n)>=1e4?fmt(n/1e4,2)+'万':String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',')
const side=n=>n>0?'rise':n<0?'fall':'flat'
const region=a=>({US:'美',CN:String(a.symbol).endsWith('SH')?'沪':'深',HK:'港',JP:'日',CA:'加',DE:'德',KR:'韩',TW:'台',AU:'澳',UK:'英',SG:'新',FR:'法',IN:'印'})[a.market]||a.market
const name=a=>String(a.name||a.symbol).replace(/\s*[(（](美|港|A)[)）]$/,'').replace(/\s+ETF/,'ETF')
const venue=a=>({US:'美股',HK:'港股',CN:'沪深',JP:'东京',CA:'多伦多',UK:'伦敦'})[a.market]||a.market
const nav=()=>{
  const w=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()
  const b=wx.getMenuButtonBoundingClientRect()
  const top=b&&b.top>0?b.top:Math.max(8,w.statusBarHeight+5)
  const gap=b&&b.left>0?w.windowWidth-b.left+10:104
  return {top,navHeight:b&&b.height||32,gap,navFull:top+(b&&b.height||32)+10,width:w.windowWidth}
}
const saved=()=>getApp().globalData.favorites||[]
const star=id=>require('./net').favorite(id,!saved().includes(id))
const open=id=>wx.navigateTo({url:'/pages/quote/index?symbol='+encodeURIComponent(id)})
const tab=id=>wx.switchTab({url:'/pages/'+id+'/index'})
const back=()=>getCurrentPages().length>1?wx.navigateBack():tab('watch')
const value=e=>e.currentTarget.dataset.v
const cap=(v,min,max)=>Math.max(min,Math.min(max,v))
const groupLabel=g=>g==='all'?'全部':g==='fav'?'星标':g==='portfolio'?'持仓':g==='rotate'?'轮动池':g==='watch'?'观察':g.startsWith('group:')?g.slice(6):venue({market:g})
function filter(h,key){
  const g=(h.groups||[]).find(x=>'group:'+x.name===key),f=saved()
  return h.assets.filter(a=>key==='all'||key==='fav'&&f.includes(a.symbol)||key==='rotate'&&!a.watch_only&&a.symbol!==h.defense
    ||key==='portfolio'&&h.ledger.some(x=>x.symbol===a.symbol)||key==='watch'&&a.watch_only||a.market===key||(g&&g.symbols.includes(a.symbol)))
}
function groups(h){
  return ['all','fav',...h.groups.map(x=>'group:'+x.name),'US','HK','CN','rotate','portfolio','watch',
    ...Array.from(new Set(h.assets.map(a=>a.market))).filter(k=>!['CN','US','HK'].includes(k))]
    .map(id=>({id,label:groupLabel(id)}))
}
function spark(points){
  if(!points||points.length<2)return []
  const low=Math.min(...points),range=Math.max(.000001,Math.max(...points)-low)
  const out=[],count=points.length
  for(let i=0;i<count-1;i++){
    const x=i*116/(count-1),y=42-38*(points[i]-low)/range
    const dx=116/(count-1),dy=38*(points[i]-points[i+1])/range
    out.push('left:'+x.toFixed(2)+'rpx;top:'+y.toFixed(2)+'rpx;width:'+(Math.hypot(dx,dy)+.9).toFixed(2)+'rpx;transform:rotate('+Math.atan2(dy,dx).toFixed(3)+'rad)')
  }
  return out
}
const message=(p,e)=>{if(!p._hidden)p.setData({busy:false,error:e.message||String(e)})}
const flags=()=>({red:!!wx.getStorageSync('aegis-red'),...nav()})
module.exports={finite,fmt,price,pct,signed,qty,side,region,name,venue,nav,saved,star,open,tab,back,value,cap,groups,filter,spark,message,flags}

},
"pages/analysis/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),chart=require('../../utils/chart'),dist=require('../../utils/distribution')
Page({
 data:{...u.flags(),symbol:'',name:'',busy:true,error:'',horizon:63,choices:[21,63,126],years:[],date:'',count:0,
   prob:'',point:63,yearsAt:'',price:'',bands:[]},
 onLoad(o){this.symbol=o.symbol;this.setData({symbol:this.symbol});this.load()},
 onUnload(){net.stop(this);this.serial++},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 async load(){
   const id=this.serial=(this.serial||0)+1
   this.setData({busy:true,error:''})
   try{
     const h=await net.home()
     const a=h.assets.find(x=>x.symbol===this.symbol)
     if(!a)throw Error('请从自选列表打开有效标的')
     const data=await net.request('analysis',{symbol:this.symbol,horizon:this.data.horizon})
     if(this._hidden||id!==this.serial)return
     this.res=data
     const flags=this.years||[]
     this.years=data.years.slice().reverse().map((r,i)=>({...r,color:dist.shades[i],enabled:flags[i]?flags[i].enabled:true}))
     this.setData({busy:false,date:data.date,price:u.price(data.start),count:data.count,name:u.name(a),prob:data.stats['正收益概率']},()=>this.draw())
   }catch(e){if(id===this.serial)u.message(this,e)}
 },
 set(e){this.setData({horizon:+u.value(e)});this.load()},
 draw(){if(this.res&&!this.data.busy){this.compare();this.cone()}},
 compare(x){
   if(!this.years.length)return
   chart.canvas(this,'annual',(c,w,h)=>{
     const i=dist.compare(c,w,h,this.years,x)
     this.setData({yearsAt:i?'第 '+i+' 个交易日':'每年最后一个样本',
       years:this.years.map(a=>{
         const v=a.values[i?i-1:a.values.length-1]
         return {year:a.year,enabled:a.enabled,color:a.color,change:u.finite(v)?u.pct(v-1):'—'}
       })})
   })
 },
 cone(x){
   chart.canvas(this,'fan',(c,w,h)=>{
     const p=dist.cone(c,w,h,this.res,x)
     this.setData({point:p.i,bands:p.row.map((v,i)=>({k:['P10','P25','P50','P75','P90'][i],value:u.price(v),
       tone:u.side(v-this.res.start),delta:u.pct(v/this.res.start-1)}))})
   })
 },
 toggle(e){
   const year=this.years.find(x=>x.year===String(u.value(e)))
   if(!year)return
   if(year.enabled&&this.years.filter(a=>a.enabled).length===1){net.notice('至少保留一个年份');return}
   year.enabled=!year.enabled;this.compare()
 },
 move(e){
   if(!e.touches||!e.touches.length)return
   const x=e.touches[0].x
   if(u.value(e)==='annual')this.compare(x)
   else this.cone(x)
 },
 reset(){clearTimeout(this._timer);this._timer=setTimeout(()=>this.draw(),2800)},
 back(){u.back()}
})

},
"pages/auth/index":function(module,exports,require){
const net=require('../../utils/net'),u=require('../../utils/ui')
function decode(value){try{return decodeURIComponent(value||'')}catch(_){return ''}}
Page({
 data:{...u.flags(),busy:true,enabled:false,preview:false,local:false,message:'',error:'',quotes:[],number:'',
   phase:'login',scanning:false,display:'',ttl:0,endpoint:'',key:'',pair:false,debug:!net.fixed},
 onLoad(options){
   this.scene=decode(options.scene)
   if(this.scene)net.app().lastScene=this.scene
   this.next=options.page==='paper'?'paper':'watch'
   this.setData({scanning:!!this.scene,message:decode(options.reason),preview:!wx.login,endpoint:net.settings().url})
   this.init()
 },
 onShow(){this._hidden=false;this.setData(u.flags());if(this.until)this.countdown()},
 onHide(){this._hidden=true;clearInterval(this.timer)},
 onUnload(){this.disposed=true;clearInterval(this.timer)},
 async init(){
   this.setData({busy:true,error:''})
   try{
     const status=await net.request('authInfo')
     if(this.disposed)return
     const quotes=(status.quotes||[]).map(q=>({symbol:q.symbol,name:q.name,price:u.fmt(q.last),delta:u.pct(q.delta),
       side:u.side(q.delta),spark:u.spark(q.prices.slice(-24)),date:q.date}))
     const local=status.local===true&&net.canPreview()
     if(local){this.scene='';this.next='paper'}
     this.setData({local,enabled:status.ready,quotes,day:quotes[0]?.date||'',error:status.reason||''})
     if(net.profile()&&(status.ready||local)){
       let user
       try{user=(await net.request('authMe')).user}
       catch(e){net.clearAccount();this.setData({message:'请重新登录'})}
       if(user)await this.afterLogin(user)
     }
   }catch(e){this.setData({error:e.message})}
   finally{if(!this.disposed)this.setData({busy:false})}
 },
 async signIn(){
   if(this.data.busy)return
   if(!this.data.local&&(!this.data.enabled||!wx.login))return net.notice(!this.data.enabled?'请先完成微信登录配置':'请在微信小程序中使用一键登录')
   this.setData({busy:true,error:'',message:''})
   try{await this.afterLogin(this.data.local?await net.signInLocal():await net.signIn())}
   catch(e){if(!this.disposed)this.setData({error:e.message})}
   finally{if(!this.disposed)this.setData({busy:false})}
 },
 async afterLogin(user){
   if(this.disposed)return
   this.setData({number:user.number})
   net.monitor()
   if(!this.scene)return this.enter()
   try{
     const r=await net.request('authScan',{scene:this.scene})
     if(this.disposed)return
     this.until=Date.now()+r.ttl*1000
     this.setData({phase:'confirm',display:r.display})
     this.countdown()
   }catch(e){this.setData({phase:'failed',error:e.message})}
 },
 countdown(){
   clearInterval(this.timer)
   const tick=()=>{
     const ttl=Math.ceil((this.until-Date.now())/1000)
     if(ttl>0)this.setData({ttl})
     else{
       this.until=0;clearInterval(this.timer)
       this.setData({phase:'failed',error:'登录码已过期，请在电脑上刷新后重新扫码'})
     }
   }
   this.timer=setInterval(tick,1000);tick()
 },
 async confirm(e){
   if(this.data.busy||this.data.phase!=='confirm')return
   const approve=u.value(e)==='approve'
   clearInterval(this.timer);this.until=0
   this.setData({busy:true,error:''})
   try{
     await net.request('authConfirm',{scene:this.scene,approve})
     this.setData({phase:approve?'done':'cancel'})
   }catch(error){this.setData({phase:'failed',error:error.message})}
   finally{this.setData({busy:false})}
 },
 enter(){
   if(!net.profile())return net.loginPage()
   wx.reLaunch({url:this.next==='paper'?'/pages/paper/index':'/pages/watch/index'})
 },
 toggle(){this.setData({pair:!this.data.pair,key:''})},
 input(e){this.setData({[u.value(e)]:e.detail.value})},
 async connect(){
   if(this.data.busy)return
   this.setData({busy:true,error:''})
   try{
     await net.configure(this.data.endpoint,this.data.key)
     this.setData({pair:false,key:'',endpoint:net.settings().url,message:'已连接网关'})
     await this.init()
   }catch(e){this.setData({error:e.message})}
   finally{this.setData({busy:false})}
 }
})

},
"pages/groups/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net')
Page({
 data:{...u.flags(),busy:true,error:'',symbol:'',saving:false,editing:false,groups:[],title:'自选分组',name:'',rows:[],selected:0},
 onLoad(o){this.id=o.symbol||'';this.load()},
 onUnload(){net.stop(this)},
 async load(){
   try{
     const h=await net.home(true)
     if(this._hidden)return
     this.home=h;this.groups=h.groups.map(g=>({name:g.name,symbols:g.symbols.slice()}))
     if(!h.assets.some(a=>a.symbol===this.id))this.id=''
     this.setData({symbol:this.id,busy:false,error:'',editing:false});this.paint()
   }catch(e){u.message(this,e)}
 },
 paint(){
   this.setData({groups:this.groups.map(g=>({name:g.name,count:g.symbols.length,active:g.symbols.includes(this.id)})),
     title:this.id?'添加到分组':'自选分组',editing:false,error:''})
 },
 choose(e){
   if(this.data.saving)return
   const i=Number(u.value(e))
   if(!this.id){this.edit(e);return}
   const g=this.groups[i]
   g.symbols=g.symbols.includes(this.id)?g.symbols.filter(s=>s!==this.id):g.symbols.concat(this.id)
   this.paint()
 },
 edit(e){
   if(this.data.saving)return
   this.i=Number(u.value(e))
   const group=this.groups[this.i]||{name:'',symbols:this.id?[this.id]:[]}
   this.setData({editing:true,name:group.name,title:this.i<0?'新建分组':'编辑分组',error:'',selected:group.symbols.length,
     rows:this.home.assets.map(a=>({symbol:a.symbol,name:u.name(a),market:a.market,region:u.region(a),on:group.symbols.includes(a.symbol)}))})
   wx.pageScrollTo({scrollTop:0,duration:0})
 },
 name(e){this.setData({name:e.detail.value})},
 toggle(e){
   const i=Number(u.value(e)),on=!this.data.rows[i].on
   this.setData({['rows['+i+'].on']:on,selected:this.data.selected+(on?1:-1)})
 },
 async remove(e){
   const i=Number(u.value(e))
   if(!this.data.saving&&await net.confirm('删除分组','删除「'+this.groups[i].name+'」后，组内标的仍在自选。','删除')){
     this.groups.splice(i,1);this.paint()
   }
 },
 move(e){
   if(this.data.saving)return
   const [i,d]=String(u.value(e)).split('/').map(Number)
   if(!this.groups[i+d])return
   this.groups.splice(i+d,0,this.groups.splice(i,1)[0])
   this.paint()
 },
 apply(){
   const n=this.data.name.trim(),symbols=this.data.rows.filter(r=>r.on).map(r=>r.symbol)
   if(!n||this.groups.some((g,i)=>i!==this.i&&g.name.toLowerCase()===n.toLowerCase())||u.groups({...this.home,groups:[]}).some(g=>g.label===n)||n==='轮动'){
     net.notice('请填写不重复的分组名称');return
   }
   const group={name:n,symbols}
   if(this.i===-1)this.groups.push(group)
   else this.groups[this.i]=group
   this.paint();wx.pageScrollTo({scrollTop:0,duration:0})
 },
 async save(){
   if(this.data.editing){this.apply();return}
   if(!this.home||this.data.saving)return
   this.setData({saving:true})
   try{
     await net.write('groups',{groups:this.groups,revision:this.home.watchRevision})
     if(this.groups.length&&this.id){
       const first=this.groups.find(g=>g.symbols.includes(this.id));if(first)net.app().group='group:'+first.name
     }
     net.notice('分组已同步');u.back()
   }catch(e){this.setData({error:e.message,saving:false});net.notice(e)}
 },
 back(){if(this.data.editing)this.paint();else u.back()}
})

},
"pages/market/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net')
const top=()=>wx.pageScrollTo({scrollTop:0,duration:0})
const tidy=v=>String(v||'').toUpperCase().replace(/\s/g,'')
Page({
 data:{...u.flags(),mode:'search',query:'',busy:true,error:'',hint:'',market:'ALL',all:false,online:false,
   tags:[],venues:[],rows:[],leaders:[],title:'全球 ETF',exact:'',candidate:null,form:{},saving:false,groups:[],suffix:''},
 onShow(){
   this._hidden=false
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0
     this.online=this.lookup=this.home=null
     this.setData({mode:'search',query:'',market:'ALL',rows:[],leaders:[],candidate:null,form:{},busy:true,
       error:'',online:false,checking:'',all:false,groups:[],tags:[],venues:[],exact:'',hint:''})
   }
   const edit=net.app().edit
   if(edit){net.app().edit='';this.setData({mode:'search'})}
   this.setData(u.flags());if(this.data.mode==='search')this.init(edit)
 },
 onHide(){net.stop(this);this.serial=(this.serial||0)+1},
 onPullDownRefresh(){(this.data.mode==='search'?this.init('',true):Promise.resolve()).finally(()=>wx.stopPullDownRefresh())},
 async init(edit,force=false){
   try{
     const h=await net.home(force)
     if(this._hidden)return
     this.home=h;this.lookup={}
     h.assets.forEach(a=>{this.lookup[a.symbol]=a})
     const venues=Object.entries(h.venues).map(([id,x])=>({id,name:x.name,suffix:x.suffix?'.'+x.suffix.replace(' ',' / .'):'无后缀'}))
     const tags=[{id:'ALL',name:'全球'},...venues]
     this.setData({venues,tags,busy:false,error:'',saving:false,groups:h.groups.map(x=>x.name),mode:'search'})
     if(edit&&this.lookup[edit])this.begin(this.lookup[edit],true)
     else this.populate()
   }catch(e){u.message(this,e)}
 },
 populate(){
   if(!this.home)return
   const h=this.home,m=this.data.market,q=tidy(this.data.query)
   const venue=this.data.tags.find(v=>v.id===m)
   const items=this.online?this.online.hits:[...h.catalog,...h.assets]
   const seen=new Set(),rows=[]
   for(const row of items){
     const a=this.lookup[row.symbol]||row
     if(seen.has(a.symbol)||m!=='ALL'&&a.market!==m)continue
     if(q&&!this.online&&!tidy([a.symbol,a.name,row.name,row.keywords,a.market,h.venues[a.market]?.name].join(' ')).includes(q))continue
     seen.add(a.symbol)
     const added=!!this.lookup[a.symbol],defense=a.symbol===h.defense
     rows.push({symbol:a.symbol,name:u.name(a),region:u.region(a),market:a.market,venue:h.venues[a.market]?.name||a.market,
       added,defense,desc:added?(defense?'防御':a.watch_only?'已自选':'轮动池'):(row.origin||'核验添加'),qdii:!!a.check_premium})
   }
   const covered=h.assets.filter(a=>(m==='ALL'||m===a.market)&&u.finite(a.quote?.delta))
   const leaders=covered.sort((x,y)=>y.quote.delta-x.quote.delta).slice(0,3).map(a=>({symbol:a.symbol,name:u.name(a),
     p:u.price(a.quote.last),side:u.side(a.quote.delta),delta:u.pct(a.quote.delta),spark:u.spark(a.quote.spark),day:a.day}))
   const exact=this.online?.exact
   this.setData({rows,leaders,suffix:venue?.suffix||'',title:venue.name+' ETF',online:!!this.online,
     exact:exact&&!seen.has(exact)&&(m==='ALL'||this.lookup[exact]?.market===m)?exact:'',hint:this.online?.warning||''})
 },
 select(e){this.setData({market:u.value(e),all:false});this.populate()},
 list(){this.setData({all:!this.data.all})},
 typing(e){
   this.serial=(this.serial||0)+1;this.online=null
   this.setData({query:e.detail.value,error:'',busy:false,market:'ALL',all:false});this.populate()
 },
 clear(){this.typing({detail:{value:''}})},
 async search(){
   const query=this.data.query.trim()
   if(!this.home){this.init();return}
   if(!query){this.clear();return}
   const id=this.serial=(this.serial||0)+1
   this.setData({busy:true,error:'',hint:'',all:false,market:'ALL'})
   try{
     const r=await net.request('discover',{query})
     if(id!==this.serial||this._hidden)return
     this.online=r.discovery;this.setData({busy:false});this.populate()
   }catch(e){if(id===this.serial)u.message(this,e)}
 },
 open(e){const id=u.value(e);if(this.lookup[id])u.open(id);else this.inspect(e)},
 async inspect(e){
   if(this.data.busy)return
   const symbol=u.value(e)
   if(this.lookup[symbol]){
     if(this.home.defense===symbol)u.open(symbol)
     else this.begin(this.lookup[symbol],true)
     return
   }
   const id=this.serial=(this.serial||0)+1
   this.setData({busy:true,error:'',checking:symbol});top()
   try{
     const r=await net.request('probe',{symbol})
     if(this._hidden||id!==this.serial)return
     this.begin(r.instrument,false)
   }catch(e){if(id===this.serial)u.message(this,e)}
   finally{if(!this._hidden)this.setData({checking:''})}
 },
 begin(a,edit){
   const d=edit?a.quote||{}:a
   this.setData({mode:'details',error:'',busy:false,edit,lotFixed:a.market==='CN',premiumFixed:!!a.check_premium,
     candidate:{symbol:a.symbol,name:a.official||a.name,region:u.region(a),market:a.market,venue:a.exchange||this.home.venues[a.market].name,
       currency:a.currency,date:a.date||a.day||'待同步',days:a.days,last:u.price(d.last),pct:u.pct(d.delta),side:u.side(d.delta),
       spark:u.spark(d.spark),source:a.source||'本地日线'},
     form:{symbol:a.symbol,name:a.name,strategy:edit&&!a.watch_only,check_premium:!!a.check_premium,
       lot_size:String(a.lot_size||(a.market==='CN'?100:1)),tv_symbol:a.tv_symbol||'',exposure_group:a.exposure_group,group:''}})
   top()
 },
 change(e){this.setData({['form.'+u.value(e)]:e.detail.value})},
 strategy(e){this.setData({'form.strategy':u.value(e)==='yes'})},
 premium(){if(!this.data.premiumFixed)this.setData({'form.check_premium':!this.data.form.check_premium})},
 group(e){const id=u.value(e);this.setData({'form.group':id===this.data.form.group?'':id})},
 cancel(){if(!this.data.saving){this.setData({mode:'search',error:''});this.populate();top()}},
 async commit(e){
   if(this.data.saving)return
   const remove=u.value(e)==='remove',a=this.data.form
   if(!remove&&(!a.name.trim()||!a.exposure_group.trim()||!/^[1-9]\d*$/.test(a.lot_size)||Number(a.lot_size)>100000))return net.notice('请填写名称、同源组与 1 至 100000 的整数交易单位')
   if(remove&&!await net.confirm('移出自选',a.symbol+' 会同时退出轮动和自选分组。本地历史仍保留。','移除'))return
   if(!remove&&a.strategy&&!await net.confirm('更新轮动池','保存后 '+a.symbol+' 参与信号、配仓和回测计算。','保存'))return
   this.setData({saving:true,error:''})
   try{
     const result=await net.write(remove?'remove':this.data.edit?'configure':'enlist',{...a,name:a.name.trim(),
       exposure_group:a.exposure_group.trim(),lot_size:Number(a.lot_size),revision:this.home.revision})
     net.app().group=!remove&&a.group?'group:'+a.group:'all'
     this.online=null
     this.setData({query:'',market:'ALL',mode:'search',saving:false,busy:true,rows:[],leaders:[]})
     net.notice(result.notice)
     if(remove)this.init('',true)
     else u.tab('watch')
   }catch(err){this.setData({error:err.message,saving:false});net.notice(err)}
 },
 settings(){u.tab('settings')},retry(){this.init('',true)}
})

},
"pages/paper/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),f=require('../../utils/practice')
const rt=require('../../utils/intraday')
const title={home:'模拟交易',choose:'选择证券',trade:'模拟下单',strategy:'量化策略',review:'确认模拟交易',auto:'自动交易'}
const formatAuto=auto=>({...auto,retry:auto.retryAt?auto.retryAt.slice(5,16).replace('T',' '):'',
 ...rt.describe(auto),
 history:(auto.history||[]).map((e,i)=>({...e,key:i+'-'+e.time,stamp:e.time.slice(5,16).replace('T',' ')}))})
const start=()=>({place:'home',title:title.home,busy:true,sending:false,error:'',a:{active:false},job:{},asof:'',
  hot:[],sections:[['positions','持仓'],['trades','成交'],['history','资金流水']],section:'positions',trades:[],
  filters:[['all','全部'],['stars','星标'],['stock','股票'],['etf','ETF'],['held','持仓']],filter:'all',query:'',choices:[],
  count:0,more:false,side:'buy',amount:'',calc:{},q:{},percent:0,options:[],strategy:{},offline:false,
  auto:{enabled:false,history:[]},autoStrategy:{},interval:5,periods:[[1,'每日'],[5,'5 交易日'],[20,'20 交易日']],
  ...rt.defaults({}),probed:'',probing:false,linkOK:false,minutesList:[5,15,30],riskFields:rt.fields,
  scope:'cash',review:{},last:'',showRules:false,total:0,target:'',canFind:false,remaining:false})
Page({
 data:{...u.flags(),...start()},
 onLoad(o){this.startSymbol=String(o.symbol||'');this.startMode=String(o.mode||'');this.epoch=0;this.pool=[];this.openAt=null},
 onShow(){
  this._hidden=false
  if(this.space!==(net.app().workspace||0)){
   this.space=net.app().workspace||0;this.pool=[];this.intent=null;this.selection=null;this.synced=null
   this.setData(start())
  }
  this.setData({...u.flags(),local:!!net.profile()?.local});this.load()
 },
 onHide(){this.epoch++;this.choiceTask=null;this.setData({sending:false});net.stop(this)},
 onUnload(){this.onHide()},
 onPullDownRefresh(){this.load().finally(()=>wx.stopPullDownRefresh())},
 settings(){u.tab('settings')},
 go(place,extra={}){
  this.setData({place,title:title[place],error:'',...extra})
  wx.pageScrollTo({scrollTop:0,duration:0})
 },
 back(){
  if(this.data.sending&&this.backgroundRead!==this.epoch)return
  const p=this.data.place
  if(p==='home'){u.back();return}
  if(p==='review'){this.go(this.intent.mode==='manual'?'trade':'strategy');return}
  if(p==='choose'&&this.previous==='trade'){this.go('trade');return}
  this.go('home')
 },
 async load(claim=false,background=false){
  if(this.data.sending)return
  const id=++this.epoch
  this.backgroundRead=background?id:0
  clearTimeout(this._timer)
  this.setData({error:'',busy:!this.pool.length,sending:true})
  try{
   const d=await net.request(claim===true?'paperClaim':'paperState')
   if(this._hidden||id!==this.epoch)return
   if(!d.selection||!d.strategies||!d.version||!d.auto)throw Error('请更新电脑端的 Aegis 网关后重试')
   const changed=this.synced&&this.synced!==d.version
   const newChoice=this.selection&&this.selection.version!==d.selection.version
   const options=d.strategies,strategy=options.find(i=>i.key===d.selection.mode)
   const toggled=this.data.auto.enabled!==d.auto.enabled
   if(toggled||!d.auto.enabled)this.watched=null
   const keep=this.data.place==='auto'&&!newChoice&&!toggled&&!d.auto.enabled&&this.data.autoStrategy.key
   const autoStrategy=keep?this.data.autoStrategy:strategy
   this.autoSnapshot=JSON.stringify(d.auto)
   this.synced=d.version;this.selection=d.selection
   this.setStars(d.favorites||[])
   this.pool=d.quotes.map(q=>({...q,feeRate:d.fee,slipRate:d.slip}))
   const a=f.wallet(d.account),chosen=this.pool.find(r=>r.symbol===this.startSymbol)
   const previous=this.data.a
   let last=this.data.last
   if(toggled&&previous.active)last=d.auto.enabled?'另一端已开启自动交易':'另一端已关闭自动交易'
   else if(changed&&a.active&&previous.active&&previous.revision!==a.revision)last=d.auto.enabled&&a.history[0]&&a.history[0].automatic?'已同步自动交易结果':'已同步另一端的账户变动'
   else if(newChoice)last='已同步另一端的量化设置'
   if(background&&a.active&&previous.active&&a.history.length===150){
    const old=previous.history||[]
    const overlap=old.findIndex(t=>t.id===a.history[a.history.length-1].id)
    if(overlap>=0)a.history=a.history.concat(old.slice(overlap+1))
   }
   const hot=['AAPL','QQQ','NVDA'].map(s=>this.pool.find(r=>r.symbol===s)).filter(Boolean).map(f.asset)
   this.setData({a,asof:d.asof,hot,workspace:d.workspace,job:d.refresh||{},total:this.pool.length,target:chosen?chosen.symbol:'',options,strategy,
    auto:formatAuto(d.auto),autoStrategy,...(keep?{}:rt.defaults(d.auto)),
    scope:d.selection.scope,last,offline:false,busy:false,error:'',remaining:a.history.length>=150&&a.history[a.history.length-1].id>1,
    trades:a.history.filter(t=>t.side==='buy'||t.side==='sell')})
   if(d.created)net.notice('已到账 1,000 虚拟美元')
   if(!a.active){if(this.data.place!=='home')this.go('home');return}
   if(this.startSymbol||this.startMode){
    const route=this.startMode;this.startSymbol='';this.startMode=''
    if(chosen)this.openTrade(chosen,'buy')
    else if(route&&d.auto.enabled)this.go('auto')
    else if(route)this.go('strategy',{strategy:options.find(i=>i.key===route)||strategy})
    else{this.go('home');net.notice('暂无该标的的有效行情')}
   }else if(this.data.place==='review'){
    if(changed){
     const item=this.pool.find(x=>x.symbol===this.data.q.symbol)
     if(this.intent&&this.intent.mode==='manual'&&item)this.resumeTrade(item)
     else this.go(d.auto.enabled?'auto':'strategy')
     this.intent=null
     this.setData({review:{},error:'账户、策略或行情已更新，请重新预览。'})
     net.notice('内容有变化，请核对后重新预览')
    }
   }else if(this.data.place==='trade'){
    const q=this.pool.find(x=>x.symbol===this.data.q.symbol)
    if(q&&background&&!changed){
     const item=f.asset(q)
     this.setData({q:item,calc:f.calc(item,this.data.amount,this.data.side)})
    }else if(q)this.resumeTrade(q)
    else this.go('home')
   }else if(this.data.place==='choose')this.filterRows()
   else if(this.data.place==='strategy'&&d.auto.enabled)this.go('auto')
   else if(this.data.place==='strategy'&&newChoice)net.notice('已同步另一端的策略和资金范围')
  }catch(e){if(id===this.epoch){this.setData({offline:true});u.message(this,e)}}
  finally{if(id===this.epoch){this.backgroundRead=0;this.setData({sending:false,busy:false});this.watch()}}
 },
 resumeTrade(item){
  const q=f.asset(item),{amount,side}=this.data
  this.go('trade',{q,amount,side,calc:f.calc(q,amount,side),percent:0})
  this.subscribe()
 },
 claim(){if(!this.data.a.active)this.load(true)},reload(){this.load()},
 async refresh(){
  if(this.data.job.active||this.data.sending)return
  this.setData({sending:true,error:''})
  try{
   const job=await net.request('paperRefresh')
   if(this._hidden)return
   this.setData({job});this.watch()
  }catch(e){u.message(this,e)}
  finally{this.setData({sending:false})}
 },
 watch(){
  if(this._hidden)return
  clearTimeout(this._timer)
  this._timer=setTimeout(async()=>{
   if(this._hidden)return
   if(this.data.sending||this.choiceTask){this.watch();return}
   const id=this.epoch
   try{
    const d=await net.request('paperVersion')
    if(this._hidden||id!==this.epoch||this.data.sending||this.choiceTask)return
    if(JSON.stringify(this.stars)!==JSON.stringify(d.favorites))this.setStars(d.favorites||[])
    if(this.data.job.active&&!d.refresh.active)net.notice(d.refresh.message)
    this.subscribe()
    const l=d.auto&&d.auto.live,prev=this.data.auto.live
    const requote=l&&(!prev||prev.serial!==l.serial||prev.connected!==l.connected||
     l.rows.some((r,i)=>!prev.rows[i]||r.eligible!==prev.rows[i].eligible))
    if(this.data.offline||d.version!==this.synced||requote){await this.load(false,true);return}
    if(d.auto&&JSON.stringify(d.auto)!==this.autoSnapshot){
     this.autoSnapshot=JSON.stringify(d.auto)
     this.setData({auto:formatAuto(d.auto)})
    }
    if(JSON.stringify(d.refresh)!==JSON.stringify(this.data.job))this.setData({job:d.refresh})
   }catch(e){if(!this._hidden&&id===this.epoch&&!this.data.offline)this.setData({offline:true})}
   finally{if(id===this.epoch)this.watch()}
  },this.data.offline?4500:this.data.auto.intraday?1250:2200)
 },
 subscribe(){
  const {place,auto,q}=this.data
  if(this._hidden||place!=='trade'||!auto.intraday||!q.symbol)return
  if(this.watched===q.symbol&&Date.now()-this.watchAt<60000)return
  this.watched=q.symbol;this.watchAt=Date.now()
  net.request('paperWatch',{symbol:q.symbol}).catch(e=>{if(!this._hidden&&this.data.auto.intraday)net.notice(e)})
 },
 section(e){this.setData({section:u.value(e)})},
 async older(){
  if(this.data.sending||!this.data.remaining)return
  const old=this.data.a.history
  this.setData({sending:true})
  try{
    const d=await net.request('paperHistory',{before:old[old.length-1].id})
    if(this._hidden)return
    const history=old.concat(f.events(d.history))
    this.setData({'a.history':history,trades:history.filter(t=>['buy','sell'].includes(t.side)),remaining:d.history.length===150})
  }catch(e){net.notice(e)}finally{this.setData({sending:false})}
 },
 choose(e){
  this.previous=this.data.place
  const side=u.value(e)||this.data.side
  this.go('choose',{side,filter:side==='sell'?'held':'all',query:''})
  this.filterRows()
 },
 filterRows(showMore=false){
  const {query,filter}=this.data,rows=f.matches(this.pool,query,filter,this.stars)
  this.limit=showMore?(this.limit||18)+30:18
  const canFind=/^[A-Z][A-Z0-9]{0,7}(-[A-Z]{1,2})?$/.test(query.trim().toUpperCase())&&!this.pool.some(r=>r.symbol===query.trim().toUpperCase())
  this.setData({choices:rows.slice(0,this.limit).map(v=>({...f.asset({...v,trend:[]})})),canFind,count:rows.length,more:rows.length>this.limit})
 },
 showMore(){this.filterRows(true)},
 query(e){this.setData({query:e.detail.value,error:''});this.filterRows()},
 reset(){this.setData({query:'',error:''});this.filterRows()},
 filter(e){this.setData({filter:u.value(e)});this.filterRows()},
 async find(){
  if(this.data.sending)return
  const symbol=this.data.query.trim().toUpperCase()
  this.setData({sending:true,error:''})
  try{
   const q=await net.request('paperFind',{symbol})
   if(this._hidden||this.data.place!=='choose')return
   this.startSymbol=q.symbol
   this.setData({sending:false});await this.load()
  }catch(e){u.message(this,e)}finally{this.setData({sending:false})}
 },
 select(e){
  const q=this.pool.find(x=>x.symbol===u.value(e));if(!q)return
  if(!this.data.a.active){this.startSymbol=q.symbol;this.setData({target:q.symbol});net.notice('开户后可交易 '+q.symbol);return}
  this.openTrade(q,this.data.place==='home'?'sell':this.data.side)
 },
 openTrade(o,side){
  const q=f.asset(o)
  this.go('trade',{q,side,amount:'',calc:f.calc(q,'',side),percent:0,starred:this.stars.includes(o.symbol)})
  this.subscribe()
 },
 setStars(stars){
  this.stars=net.app().favorites=stars
  if(net.app().home)net.app().home.favorites=stars
  if(this.data.place==='trade')this.setData({starred:stars.includes(this.data.q.symbol)})
  if(this.data.place==='choose')this.filterRows()
 },
 async favorite(){
  const symbol=this.data.q.symbol
  try{
   await net.favorite(symbol,!this.stars.includes(symbol))
   if(!this._hidden)this.setStars(net.app().favorites)
  }catch(e){net.notice(e)}
 },
 direction(e){this.openTrade(this.data.q,u.value(e))},
 change(amount,percent=0){this.setData({amount,percent,calc:f.calc(this.data.q,amount,this.data.side),error:''})},
 type(e){this.change(String(e.detail.value).trim())},
 adjust(e){
  const n=Math.round(1000*Number(this.data.amount||0))
  this.change(f.numbers(Math.max(0,(Number.isFinite(n)?n:0)+this.data.q.step*Number(u.value(e)))/1000))
 },
 portion(e){
  const percent=Number(u.value(e))
  this.change(f.part(this.data.q,this.data.side,percent),percent)
 },
 strategy(){if(this.data.auto.enabled)this.automation();else this.go('strategy')},
 async automation(){
  if(this.choiceTask&&!(await this.choiceTask))return
  if(!this.data.a.active||this._hidden)return
  this.go('auto',{autoStrategy:this.data.strategy,...rt.defaults(this.data.auto),probed:'',linkOK:false})
 },
 autoPick(e){
  if(this.data.sending||this.data.auto.enabled)return
  const autoStrategy=this.data.options.find(i=>i.key===u.value(e))
  if(autoStrategy)this.setData({autoStrategy})
 },
 frequency(e){
  if(!this.data.sending&&!this.data.auto.enabled)this.setData({interval:Number(u.value(e))})
 },
 executionPick(e){
  if(!this.data.auto.enabled&&!this.data.sending)this.setData({execution:u.value(e),error:''})
 },
 minutePick(e){
  if(!this.data.auto.enabled&&!this.data.sending)this.setData({minutes:Number(u.value(e))})
 },
 riskInput(e){
  if(!this.data.auto.enabled)this.setData({['risk.'+u.value(e)]:String(e.detail.value),error:''})
 },
 async probe(){
  if(this.data.probing||this.data.auto.enabled)return
  const space=this.space
  this.setData({probing:true,linkOK:false,probed:'正在检查…'})
  try{
   const p=await net.request('paperProbe')
   if(this.space===space)this.setData({probed:rt.report(p),linkOK:p.connected&&p.markets.length>0})
  }catch(e){if(this.space===space)this.setData({probed:e.message})}
  finally{if(this.space===space)this.setData({probing:false})}
 },
 async autoStart(){
  if(this.data.auto.enabled||this.data.sending||this.granting||this._hidden)return
  if(this.data.offline){await this.load();return}
  const {autoStrategy,interval}=this.data,version=this.synced
  let parameters
  if(this.data.execution==='live'){
   try{parameters=rt.params(this.data)}
   catch(e){this.setData({error:e.message});net.notice(e.message);return}
  }
  this.granting=true
  try{
   const ok=await net.confirm('开启自动交易',parameters?rt.grant(autoStrategy.title,parameters):
    autoStrategy.title+' · 每 '+interval+' 个交易日调仓，每日收盘检查止损。首次按最新可用收盘执行。授权管理全部模拟持仓，含手动买入，后续无需逐笔确认。电脑端服务需保持运行。','确认开启')
   if(!ok||this._hidden||this.data.place!=='auto')return
   if(this.synced!==version){net.notice('账户已更新，请重新确认');return}
   await this.setAuto({enabled:true,mode:autoStrategy.key,scope:'all',interval,version,...parameters})
  }finally{this.granting=false}
 },
 async autoStop(){
  if(this.data.sending&&this.backgroundRead===this.epoch){
   // An inflight quote refresh must not swallow a tap on the stop control.
   this.epoch++;this.setData({sending:false})
  }
  if(this.data.auto.enabled)await this.setAuto({enabled:false})
 },
 async setAuto(payload){
  if(this.data.sending||this._hidden)return
  const id=++this.epoch
  clearTimeout(this._timer)
  this.setData({sending:true,error:''})
  try{
   const r=await net.request('paperAuto',payload)
   if(this._hidden||id!==this.epoch)return
   this.autoSnapshot=JSON.stringify(r.auto)
   this.watched=null
   this.setData({auto:formatAuto(r.auto),...rt.defaults(r.auto),probed:'',linkOK:false,last:''})
   net.notice(r.auto.enabled?'自动交易已开启':'已关闭，保留持仓')
  }catch(e){if(!this._hidden)net.notice(e)}
  finally{
   if(id===this.epoch&&!this._hidden){
    this.setData({sending:false})
    await this.load(false,true)
   }
  }
 },
 strategyPick(e){this.pick(u.value(e),this.data.scope)},
 scope(e){this.pick(this.data.strategy.key,u.value(e))},
 pick(mode,scope){
  if(this.data.sending||this._hidden||this.data.auto.enabled)return
  const strategy=this.data.options.find(x=>x.key===mode)
  if(!strategy)return
  this.setData({strategy,scope,error:''})
  if(this.choiceTask)return this.choiceTask
  if(mode===this.selection.mode&&scope===this.selection.scope)return
  const id=this.epoch
  const task=(async()=>{
   try{
    while(this.selection.mode!==this.data.strategy.key||this.selection.scope!==this.data.scope){
     const r=await net.request('paperStrategy',{mode:this.data.strategy.key,scope:this.data.scope,version:this.selection.version})
     if(id!==this.epoch||this._hidden)return false
     this.selection=r.selection
     if(this.synced===r.previousVersion)this.synced=r.version
     else{await this.load(false,true);net.notice('账户已更新，请重新核对');return false}
    }
    return true
   }catch(e){
    if(id===this.epoch&&!this._hidden){await this.load(false,true);net.notice(e)}
    return false
   }
  })()
  this.choiceTask=task
  task.then(()=>{if(this.choiceTask===task)this.choiceTask=null})
  return task
 },
 rules(){this.setData({showRules:!this.data.showRules})},
 async preview(){
  if(this.choiceTask&&!(await this.choiceTask))return
  const {a,place,sending,calc,q,side,amount,strategy,scope}=this.data
  if(sending||!a.active||this._hidden||!['trade','strategy'].includes(place))return
  if(this.data.offline){await this.load();return}
  if(place==='strategy'&&(strategy.key!==this.selection.mode||scope!==this.selection.scope)){
   if(!(await this.pick(strategy.key,scope)))return
  }
  if(place==='trade'&&(!amount||calc.error)){net.notice(calc.error||'请输入股数');return}
  const intent=place==='trade'?{mode:'manual',symbol:q.symbol,side,quantity:amount}:{mode:strategy.key,scope}
  this.setData({sending:true,error:''})
  try{
   const d=await net.request('paperPlan',{intent,revision:a.revision,version:this.synced})
   if(this._hidden)return
   this.intent=intent
   this.go('review',{review:f.preview(d)})
  }catch(e){this.setData({error:e.message});net.notice(e)}
  finally{this.setData({sending:false})}
 },
 async confirm(){
  const r=this.data.review
  if(this.data.offline){await this.load();return}
  if(this.data.sending||!r.orders.length||!this.intent)return
  this.setData({sending:true,error:''})
  const payload={ticket:r.ticket,intent:this.intent,revision:r.revision,version:this.synced}
  try{
   const d=await net.request('paperTrade',payload)
   if(this._hidden)return
   this.intent=null
   const last=(d.replayed?'已核对原成交':'模拟成交 '+d.count+' 笔')+' · '+d.source
   // The receipt precedes the new snapshot. Do not momentarily display the old positions.
   this.pool=[]
   this.go('home',{section:'positions',busy:true,sending:false,last,review:{},a:{active:false},trades:[]})
   await this.load()
  }catch(e){this.setData({error:e.message});net.notice(e)}
  finally{this.setData({sending:false})}
 }
})

},
"pages/portfolio/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net')
const colors=['#5082ff','#f7ae5f','#11b395','#8d7cec','#58aab9','#c486ab']
function summary(a,h){
  const title=id=>u.name(h.assets.find(x=>x.symbol===id)||{symbol:id})
  const positions=a.positions.map(r=>({symbol:r['代码'],name:title(r['代码']),price:u.price(r['最新价(CNY)']),
    cost:u.price(r['成本价(CNY)']),shares:r['持有份额'],weight:r['当前权重'],value:u.fmt(r['当前市值(CNY)']),
    pnl:u.signed(r['浮动盈亏(CNY)']),side:u.side(r['浮动盈亏(CNY)']),pct:r['收益率']}))
  const orders=a.orders.map((r,i)=>({id:i,symbol:r['代码'],name:title(r['代码']),type:r['操作'],pct:r['目标权重'],shares:r['建议股数/份数'],
    amount:u.fmt(Math.abs(r['预计成交额(CNY)'])),side:r['操作']==='卖出'?'fall':r['操作']==='买入'?'rise':'muted',why:r['说明']}))
  let cumulative=0
  const targets=Object.entries(a.weights).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([id,v],i)=>{
    cumulative+=v
    return {symbol:id,name:title(id),p:u.pct(v,1).replace('+',''),size:(100*v).toFixed(3),color:colors[i%colors.length],amt:u.fmt(v*a.equity)}
  })
  if(cumulative<.9999)targets.push({symbol:'',name:'现金',p:u.pct(1-cumulative,1).replace('+',''),size:(100*(1-cumulative)).toFixed(3),color:'#687187',amt:u.fmt(a.equity*(1-cumulative))})
  return {positions,orders,targets,equity:u.fmt(a.equity),cash:u.fmt(a.cash),amount:u.fmt(a.total),profit:u.signed(a.profit),
    side:u.side(a.profit),pct:a.basis?u.pct(a.profit/a.basis):'—',sells:u.fmt(a.sells),buys:u.fmt(a.buys),balance:u.fmt(a.available),
    threshold:u.fmt(a.threshold),blocked:a.blocked.join('、'),forced:a.forced.join('、'),missing:a.missing.join('、')}
}
const units=v=>/^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(String(v))&&Number.isFinite(+v)
Page({
 data:{...u.flags(),busy:true,error:'',tab:'positions',tabs:[['positions','持仓'],['orders','调仓清单'],['targets','目标配置']],
   edit:false,choosing:false,query:'',saving:false,demo:false,items:[],candidates:[],cash:'',a:{},date:'',issue:''},
 onShow(){
   this._hidden=false;this.setData(u.flags())
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0
     this.home=this.lastPreview=null
     this.setData({edit:false,choosing:false,demo:false,items:[],candidates:[],issue:'',a:{},cash:'',error:'',busy:true})
   }
   if(!this.data.edit)this.load()
 },
 onHide(){net.stop(this)},onUnload(){net.stop(this)},
 onPullDownRefresh(){(this.data.edit?Promise.resolve():this.load()).finally(()=>wx.stopPullDownRefresh())},
 async load(){
   try{
     const h=await net.home(true),a=h.account
     if(this._hidden)return
     this.home=h
     this.setData({a:summary(a,h),busy:false,demo:false,error:'',date:h.strategyDate||'待同步',issue:h.ledgerError||''})
   }catch(e){u.message(this,e)}
 },
 tab(e){this.setData({tab:u.value(e)})},
 open(e){const id=u.value(e);if(id)u.open(id)},
 edit(){
   if(!this.home||this.data.issue)return
   const h=this.home,lookup=sym=>h.assets.find(a=>a.symbol===sym)
   if(!this.data.demo){
     this.setData({items:h.ledger.map(r=>({symbol:r.symbol,name:u.name(lookup(r.symbol)||r),shares:String(r.shares),cost:String(r.avg_cost_cny)})),
       cash:String(h.account.cash||'')})
   }
   this.setData({edit:true,choosing:false,query:'',error:''});wx.pageScrollTo({scrollTop:0,duration:0})
 },
 choose(){
   const existing=this.data.items.map(x=>x.symbol)
   this.pool=this.home.assets.filter(x=>!x.watch_only&&!existing.includes(x.symbol)).map(x=>({name:u.name(x),symbol:x.symbol,p:u.price(x.cny)}))
   this.setData({choosing:true,query:'',candidates:this.pool})
 },
 filter(e){const query=e.detail.value;this.setData({query,candidates:this.pool.filter(a=>(a.name+a.symbol).toUpperCase().includes(query.trim().toUpperCase()))})},
 add(e){
   const symbol=u.value(e),a=this.home.assets.find(x=>x.symbol===symbol)
   this.setData({items:[{symbol,name:u.name(a),shares:'',cost:''},...this.data.items],choosing:false})
 },
 remove(e){this.setData({items:this.data.items.filter(x=>x.symbol!==u.value(e))})},
 update(e){
   const k=u.value(e)
   this.setData({[k]:e.detail.value})
 },
 cancel(){
   if(this.data.saving)return
   if(this.data.choosing){this.setData({choosing:false});return}
   if(this.data.edit){this.setData({edit:false,error:''});if(this.data.demo&&this.lastPreview)this.setData(this.lastPreview);return}
   this.load()
 },
 async submit(e){
   if(this.data.saving||!this.home)return
   const demo=u.value(e)==='preview',items=this.data.items,cash=this.data.cash||'0'
   if(!units(cash)||+cash>1e15)return net.notice('请填写有效的可用现金')
   const invalid=items.find(r=>!units(r.shares)||+r.shares<=0||!units(r.cost))
   if(invalid)return net.notice(invalid.symbol+' 请填写正份额和非负成本，空仓请移除该行')
   const rows=items.map(r=>({symbol:r.symbol,shares:+r.shares,avg_cost_cny:+r.cost}))
   const empty=!rows.length&&this.home.ledger.length>0
   if(!demo&&!await net.confirm(empty?'清空持仓台账':'保存持仓台账',empty?'将清空本机的全部持仓记录。':'将 '+rows.length+' 行持仓写入电脑台账。现金仅用于本次试算。',empty?'清空':'保存'))return
   this.setData({saving:true,error:''})
   try{
     if(demo){
       const a=await net.request('preview',{rows,cash:+cash})
       this.lastPreview={cash:this.data.cash,items:items.map(r=>({...r}))}
       this.setData({demo:true,edit:false,a:summary(a,this.home),tab:'orders'})
     }else{
       await net.write('save',{rows,cash:+cash,revision:this.home.ledgerRevision,confirmEmpty:empty})
       net.app().cash=+cash
       this.setData({demo:false,edit:false,tab:'positions',busy:true})
       await this.load()
       net.notice('已保存至本机台账')
     }
     wx.pageScrollTo({scrollTop:0,duration:0})
   }catch(err){this.setData({error:err.message});net.notice(err)}
   finally{this.setData({saving:false})}
 },
 practice(){wx.navigateTo({url:'/pages/paper/index'})},
 settings(){u.tab('settings')},research(){u.tab('research')}
})

},
"pages/quote/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),Q=require('../../utils/quote'),chart=require('../../utils/chart')
const frames=['1','3','5','15','30','60']
Page({
 data:{...u.flags(),busy:true,error:'',title:'报价',quote:{},status:'OpenD 未连接',connected:false,
   cycle:'D',periods:[['rt','分时'],['D','日K'],['W','周K'],['M','月K'],['1','1分'],['5','5分'],['15','15分']],
   more:'更多',tab:'book',tabs:[['book','五档盘口'],['ticks','逐笔成交'],['signal','策略信号']],
   level:Q.depth(),ticks:[],dir:'',filters:[['','全部'],['BUY','买入'],['SELL','卖出']],
   issueBook:'',issueTape:'',star:false,chartNote:'',chartStatus:'',chartError:'',reading:'',legend:[],
   expanded:false,ma:true,boll:false,osc:false,stop:false,stopNow:'',src:'daily',stamp:'',days:'',zoom:'',isDefense:false,watchOnly:false},
 onLoad(o){this.id=String(o.symbol||'QQQ');this.cycle='D';this.zoom=74;this.offset=0;this.history={};this.daybars={};this.epoch=0;this.lastInterval=1},
 onShow(){this._hidden=false;this.setData(u.flags());this.reload()},
 onReady(){this.draw()},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 onHide(){net.stop(this);clearTimeout(this.hold);clearTimeout(this.dismiss);this.epoch++},
 onUnload(){this.onHide()},
 async reload(){
   try{
     const h=await net.home()
     if(this._hidden)return
     this.home=h
     const order=(net.app().order||[]).filter(s=>h.assets.some(a=>a.symbol===s))
     this.order=order.includes(this.id)&&order.length>1?order:h.assets.map(a=>a.symbol)
     this.jump(this.id)
   }catch(e){u.message(this,e)}
 },
 jump(id){
   const a=this.home.assets.find(x=>x.symbol===id)
   if(!a){this.setData({error:'标的已移出自选',busy:false});return}
   clearTimeout(this.hold);this.cross=null;this.frame={};this.model=null;this.offset=0;this.id=id;this.asset=a;this.epoch++;this.forceHistory=false
   net.app().focus=id
   this.setData({busy:false,error:'',quote:Q.headline(a),signal:Q.signal(this.home,a),days:this.home.strategyDate||'待同步',
     title:u.name(a),star:u.saved().includes(id),level:Q.depth(),ticks:[],issueBook:'',issueTape:'',stamp:'',zoom:'',
     status:a.futu?'OpenD 未连接':'当前市场未接入 OpenD',connected:false,watchOnly:!!a.watch_only,isDefense:id===this.home.defense,
     chartStatus:'正在加载…',chartError:'',legend:[],reading:'',dir:'',symbol:id})
   this.listen();this.plot()
 },
 listen(){
   const symbol=this.id,interval=frames.includes(this.cycle)?Number(this.cycle):this.lastInterval
   this.lastInterval=interval
   const receive=f=>{
     if(this._hidden||this.id!==symbol)return
     const old=this.frame
     this.frame=f
     const issues=f.issues||{}
     const live=f.connected&&f.quotes&&f.quotes[symbol]
     const changes={status:issues.QUOTE||f.detail,connected:f.connected,quote:Q.headline(this.asset,live),
       issueBook:issues.ORDER_BOOK||'',issueTape:issues.TICKER||''}
     if(!f.connected||old.book!==f.book)changes.level=Q.depth(f.connected&&f.book)
     if(!f.connected||old.ticks!==f.ticks)changes.ticks=Q.tape(f.connected?f.ticks||[]:[],this.data.dir)
     this.setData(changes)
     if(this.cycle==='rt'||frames.includes(this.cycle)){
       const part=this.cycle==='rt'?'points':'bars'
       if(old[part]!==f[part]||old.connected!==f.connected||old.issues!==f.issues)this.plot()
     }
   }
   const spec={symbol,interval}
   if(!this._live||!this._live.update(spec,receive))this._live=net.stream(spec,receive)
 },
 step(e){
   if(!this.order||!this.order.length)return
   this.jump(this.order[(this.order.indexOf(this.id)+Number(u.value(e))+this.order.length)%this.order.length])
 },
 async star(){
   const id=this.id
   try{const star=await u.star(id);if(id===this.id&&!this._hidden)this.setData({star})}
   catch(e){net.notice(e)}
 },
 back(){u.back()},settings(){u.tab('settings')},market(){u.tab('market')},
 cycleTap(e){this.setCycle(String(u.value(e)))},
 more(){
   wx.showActionSheet({itemList:frames.map(v=>v+' 分钟'),success:r=>this.setCycle(frames[r.tapIndex])})
 },
 setCycle(v){
   this.cross=null;this.offset=0;this.cycle=v;this.forceHistory=false
   const extra=['3','30','60'].includes(v)
   this.setData({cycle:v,more:extra?v+'分':'更多',moreActive:extra,chartStatus:'正在加载…',chartError:'',reading:'',legend:[]})
   if(frames.includes(v)&&this.lastInterval!==+v){
     this.frame={...this.frame,bars:[],interval:+v,issues:{}}
     this.listen()
   }
   this.plot()
 },
 async plot(){
   const epoch=++this.epoch,id=this.id,v=this.cycle,f=this.frame||{},rt=v==='rt',intraday=rt||frames.includes(v)
   const fresh=()=>!this._hidden&&this.id===id&&this.epoch===epoch
   let rows,source,label,prev,stamp
   try{
     if(!intraday){
       if(!this.daybars[id]||this.daybars[id].asOf!==this.asset.day){
         const asOf=this.asset.day
         this.daybars[id]={...await net.request('daily',{symbol:id}),asOf}
       }
       if(!fresh())return
       rows=chart.daily(this.daybars[id].bars,v)
       source='daily';label='本地复权 · '+this.asset.currency;stamp=rows[rows.length-1][0]
     }else{
       const current=rt?f.points:(f.interval===+v?f.bars:null),key=rt?'RT_DATA':'K_'+v+'M'
       if(f.connected&&current&&current.length){
         rows=current;prev=rt?(current[current.length-1][4]||this.data.quote.prev):null
         source='opend';label=rt?'富途分时 · 以行情权限为准':'富途分钟 K · 前复权'
         stamp=rows[rows.length-1][0].slice(0,16)
       }else{
         const size=rt?1:+v,cache=id+'/'+size
         const reason=f.issues&&f.issues[key]
         if(f.connected&&!reason&&!this.forceHistory){
           this.model=null;this.setData({chartStatus:'等待 OpenD 返回行情',chartError:'',src:'opend',chartNote:'富途 OpenD',stamp:'',legend:[],reading:''});return
         }
         if(!this.history[cache]){
           this.setData({chartStatus:'读取最近已收盘交易日…',chartNote:'历史回看',stamp:'',src:'history'})
           this.history[cache]=net.request('history',{symbol:id,interval:size}).catch(e=>{delete this.history[cache];throw e})
         }
         const data=await this.history[cache]
         if(!fresh())return
         rows=rt?data.points:data.bars;prev=data.prev;stamp=data.day
         source='history';label=(reason?reason+' · ':'')+'历史回看 · Yahoo'
       }
     }
     if(!fresh())return
     if(!rows||!rows.length)throw Error('此周期暂无价格')
     this.model={kind:rt?'rt':'k',market:this.asset.market,prev,rows,lines:rt?[]:chart.averages(rows),
       stops:v==='D'?this.daybars[id].stops||[]:[]}
     this.setData({src:source,chartNote:label,stamp,chartStatus:'',chartError:'',intraday,
       historyMean:source==='history'&&rt},()=>this.draw())
   }catch(e){
     if(fresh()){
       this.model=null;this.setData({chartError:e.message,chartStatus:'',chartNote:intraday?'历史回看':'本地日线',stamp:'',legend:[],reading:''})
     }
   }
 },
 draw(){
   if(!this.model||this._hidden||this.data.chartError||this.data.chartStatus)return
   const m=this.model,rt=m.kind==='rt'
   this.offset=u.cap(this.offset,0,Math.max(0,m.rows.length-this.zoom))
   const n=m.rows.length-this.offset,b=rt?0:Math.max(0,n-this.zoom)
   if(!rt&&this.data.boll&&!m.boll)m.boll=chart.boll(m.rows)
   if(!rt&&this.data.osc&&!m.osc)m.osc=chart.macd(m.rows)
   const bars=m.rows.slice(b,n),lines=(!rt&&this.data.boll?m.boll:m.lines).map(a=>a.slice(b,n))
   const stops=this.data.stop?m.stops.slice(b,n):[],osc=!rt&&this.data.osc?m.osc.slice(b,n):[]
   chart.canvas(this,'quotation',(c,w,h)=>{
     if(m!==this.model)return
     const hit=chart.draw(c,w,h,{kind:m.kind,market:m.market,red:this.data.red,prev:m.prev,showMA:this.data.ma||this.data.boll,
       points:m.rows,bars,maLines:lines,stops,osc,cross:this.cross})
     if(!hit)return
     this.chartWidth=w
     const row=hit.row,ma=hit.ma
     const legend=rt?[{color:'#649bff',text:'价格 '+u.price(row[1])},{color:'#ffb34d',text:(this.data.historyMean?'估算均价 ':'均价 ')+u.price(row[2])},
        {color:'#97a5bb',text:'量 '+u.qty(row[3])}]:this.data.ma||this.data.boll?
        ma.map((n,i)=>({text:(this.data.boll?['中','上','下'][i]:'MA'+[5,10,20][i])+' '+u.price(n),color:chart.maColors[i]})):[{text:'成交量 '+u.qty(row[5]),color:'#98a4ba'}]
     const stamp=row[0].length>10?row[0].slice(5,16):row[0]
     const reading=!u.finite(this.cross)?'':rt?stamp+'   '+u.price(row[1])+'   '+(m.prev?u.pct(row[1]/m.prev-1):'')+'   量 '+u.qty(row[3]):
       stamp+'  开 '+u.price(row[1])+'  高 '+u.price(row[2])+'  低 '+u.price(row[3])+'  收 '+u.price(row[4])
     this.setData({legend,reading,zoom:rt?'':bars.length+' 根',stopNow:stops.length?'止损 '+u.price(stops[hit.focus]):''})
   })
 },
 touchStart(e){
   const t=e.touches;if(!this.model||!t.length)return
   clearTimeout(this.hold)
   this.drag={x:t[0].x,offset:this.offset,zoom:this.zoom,span:t.length===2?Math.abs(t[0].x-t[1].x):0}
   if(t.length===1&&this.model.kind==='rt'){this.cross=t[0].x;this.draw()}
   else if(t.length===1)this.hold=setTimeout(()=>{if(this.drag){this.cross=this.drag.x;this.draw()}},260)
 },
 touchMove(e){
   if(!this.model||!this.drag)return
   const t=e.touches,d=this.drag
   if(t.length===2&&this.model.kind==='k'){
     clearTimeout(this.hold)
     const span=Math.abs(t[0].x-t[1].x)
     if(!d.span)d.span=span
     this.zoom=u.cap(Math.round(d.zoom*d.span/Math.max(5,span)),15,240);this.cross=null
   }else if(t.length===1){
     if(u.finite(this.cross)||this.model.kind==='rt')this.cross=t[0].x
     else if(Math.abs(t[0].x-d.x)>4){
       clearTimeout(this.hold);d.pan=true
       this.offset=d.offset+Math.round((t[0].x-d.x)*this.zoom/(this.chartWidth||370))
     }
   }
   this.draw()
 },
 touchEnd(){
   clearTimeout(this.hold)
   if(this.drag&&!this.drag.pan&&!this.drag.span&&this.model&&!u.finite(this.cross))this.cross=this.drag.x
   this.drag=null
   this.draw()
   clearTimeout(this.dismiss);this.dismiss=setTimeout(()=>{this.cross=null;this.draw()},2600)
 },
 scale(e){this.zoom=u.cap(Math.round(this.zoom*Number(u.value(e))),15,240);this.cross=null;this.draw()},
 toggleMA(){this.setData({ma:!this.data.ma,boll:false},()=>this.draw())},
 toggleBoll(){this.setData({boll:!this.data.boll,ma:false},()=>this.draw())},
 toggleStop(){this.setData({stop:!this.data.stop},()=>this.draw())},
 oscillator(e){this.setData({osc:u.value(e)==='MACD'},()=>this.draw())},
 expand(){this.setData({expanded:!this.data.expanded},()=>this.draw())},
 retry(){this.forceHistory=true;this.plot()},tab(e){this.setData({tab:u.value(e)})},
 filter(e){const dir=u.value(e);this.setData({dir,ticks:Q.tape(this.frame.ticks||[],dir)})},
 groups(){wx.navigateTo({url:'/pages/groups/index?symbol='+encodeURIComponent(this.id)})},
 practice(){wx.navigateTo({url:'/pages/paper/index?symbol='+encodeURIComponent(this.id)})},
 analysis(){wx.navigateTo({url:'/pages/analysis/index?symbol='+encodeURIComponent(this.id)})},
 configure(){net.app().edit=this.id;u.tab('market')}
})

},
"pages/research/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),chart=require('../../utils/chart')
const pct=v=>u.pct(v,1).replace('+','')
function signals(h){
  const map=Object.fromEntries(h.assets.map(a=>[a.symbol,a])),cfg=h.defaults
  const rows=h.diag.map((r,i)=>{
    const symbol=r['代码'],a=map[symbol]||{symbol},w=r['目标权重'],v=r['含缓冲得分'],status=r['风控状态']
    const style=w>0?'rise':status.includes('溢价')?'warn':status.includes('过滤')||status.includes('强')?'fall':'muted'
    return {id:i+1,symbol,region:u.region(a),name:u.name(a),market:a.market,status:status.replace('趋势/止损过滤','趋势过滤').replace('入选目标仓位','已入选'),
      reason:r['诊断明细'],score:u.signed(v,4),tone:u.side(v),style,weight:w>0?pct(w):'—',ma:r['MA20偏离'],
      stop:u.price(r['吊灯止损线']),vol:pct(r['年化波动率']),premium:r['QDII溢价']}
  })
  const picks=Object.entries(h.weights).filter(([,v])=>v>0).map(([k,v])=>({symbol:k,name:u.name(map[k]||{symbol:k}),weight:pct(v),def:k===h.defense}))
  const rules=[['动量窗口',cfg.momentum_window+' 日 · 前 '+cfg.top_n+' 名'],['趋势过滤','连续两日跌破 MA'+cfg.ma_window],
   ['吊灯止损','ATR'+cfg.atr_window+' × '+cfg.chandelier_k],['反波动率','单标的上限 '+pct(cfg.max_single_weight)],
   ['同源互斥','每组至多 1 只'],['换仓缓冲',pct(cfg.swap_buffer_ratio)],['QDII 暂停买入','溢价 > '+pct(cfg.qdii_max_buy_premium)],
   ['QDII 强制卖出','溢价 > '+pct(cfg.qdii_force_sell_premium)],['回撤减半 / 清仓',pct(cfg.dd_reduce_threshold)+' / '+pct(cfg.dd_clear_threshold)],
   ['冷静期',cfg.dd_cooldown_days+' 个交易日'],['换手费率',u.pct(cfg.fee_rate,3).replace('+','')]]
  return {rows,picks,day:h.strategyDate||'待同步',rules,ma:'MA'+cfg.ma_window,holding:h.ledger.length}
}
function periods(mat,red){
  return mat.slice().reverse().map(a=>({year:a[0],cells:a.slice(1).map((v,i)=>{
    const pos=red?v<0:v>0
    return {i,txt:!u.finite(v)?'—':(v*100).toFixed(1),bg:!u.finite(v)?'#1b202c':v===0?'#313745':
      'rgba('+(pos?'8,153,129':'220,58,79')+','+Math.min(.96,.22+Math.abs(v)*7).toFixed(2)+')',valid:u.finite(v)}
  })}))
}
Page({
 practice(){wx.navigateTo({url:'/pages/paper/index?mode=global'})},
 data:{...u.flags(),mode:'signal',modes:[['signal','轮动信号'],['test','策略回测'],['rules','风控规则']],
   busy:true,error:'',calculating:false,testError:'',day:'',rows:[],picks:[],rules:[],active:'',readout:'',
   showParams:false,params:[],paramError:'',saving:false,
   years:1,freq:'W-FRI',choices:[[1,'近 1 年'],[3,'近 3 年'],[0,'全部']],monthHeaders:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月','全年'],
   metrics:[],months:[],events:[],showAll:false,range:''},
 onShow(){
   this._hidden=false;this.setData(u.flags())
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0;this.home=this.series=null
     this.setData({busy:true,mode:'signal',error:'',testError:'',day:'',rows:[],picks:[],rules:[],metrics:[],months:[],events:[]})
   }
   if(!this.data.showParams)this.load()
 },
 onHide(){this.token=(this.token||0)+1;net.stop(this)},onUnload(){this.onHide()},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 onPullDownRefresh(){this.load().finally(()=>wx.stopPullDownRefresh())},
 async load(){
   try{
     const h=await net.home(true)
     if(this._hidden)return
     this.home=h;this.setData({...signals(h),busy:false,error:''})
     if(this.data.mode==='test')this.run()
   }catch(e){u.message(this,e)}
 },
 mode(e){
   const mode=u.value(e)
   this.setData({mode,showParams:false})
   if(mode==='test')this.run()
 },
 params(e){
   if(!this.home||this.data.saving)return
   const op=u.value(e)
   if(op==='cancel')return this.setData({showParams:false,paramError:''})
   const data=op==='reset'?this.home.factory:this.home.defaults
   if(op!=='reset')this.editRevision=this.home.revision
   const params=Object.entries(this.home.schema).map(([key,[min,max,step,name,unit]])=>{
     const factor=unit==='%'?100:unit==='‱'?10000:1
     return {key,name,unit,factor,value:String(Number((data[key]*factor).toFixed(7))),
       min:Number((min*factor).toFixed(6)),max:Number((max*factor).toFixed(6))}
   })
   this.setData({showParams:true,params,paramError:''})
 },
 changeParam(e){this.setData({['params['+u.value(e)+'].value']:e.detail.value})},
 async saveParams(){
   if(this.data.saving)return
   const strategy={}
   for(const p of this.data.params){
     if(!/^\d+(\.\d+)?$/.test(p.value)||+p.value<p.min||+p.value>p.max)return net.notice(p.name+' 范围 '+p.min+' 至 '+p.max)
     strategy[p.key]=Number((+p.value/p.factor).toFixed(10))
   }
   this.setData({saving:true,paramError:''})
   try{
     await net.write('strategySettings',{revision:this.editRevision,strategy})
     this.setData({showParams:false});await this.load();net.notice('已同步轮动参数')
   }catch(e){this.setData({paramError:e.message})}
   finally{this.setData({saving:false})}
 },
 open(e){u.open(u.value(e))},settings(){u.tab('settings')},portfolio(){u.tab('portfolio')},
 toggle(e){const id=u.value(e);this.setData({active:this.data.active===id?'':id})},
 frequency(e){this.setData({freq:u.value(e)});this.run()},
 window(e){this.setData({years:+u.value(e)});this.run()},
 async run(){
   if(!this.home)return
   const token=this.token=(this.token||0)+1,{freq,years}=this.data
   this.setData({calculating:true,testError:'',readout:'',showAll:false})
   try{
     const r=await net.request('study',{years,freq})
     if(this._hidden||token!==this.token)return
     this.series=r.curve
     const m=r.metrics
     const metrics=[['累计收益',u.pct(r.result)],['年化收益',m['年化收益率 (CAGR)']],['最大回撤',m['最大回撤 (MaxDD)']],
       ['夏普比率',m['夏普比率 (Sharpe)']],['年均双边换手',m['年均双边换手']],['交易日',r.days+' 天']]
       .map(([name,x],i)=>({name,x,side:i<3?u.side(parseFloat(x)):''}))
     const events=r.events.slice().reverse().map(t=>({d:t[0],label:t[1],p:u.pct(t[2]),rest:t[3]}))
     this.setData({calculating:false,metrics,events,months:periods(r.months,this.data.red),range:r.curve[0][0]+' — '+r.curve[r.curve.length-1][0]},()=>this.draw())
   }catch(e){if(!this._hidden&&token===this.token)this.setData({calculating:false,testError:e.message})}
 },
 draw(x){
   if(!this.series||this.data.mode!=='test'||this.data.calculating||this.data.testError)return
   chart.canvas(this,'returns',(c,w,h)=>{
     const r=chart.curve(c,w,h,this.series,this.data.red,x)
     if(r)this.setData({readout:r[0]+'　净值 '+u.fmt(r[1],4)+'　回撤 '+u.pct(r[2])})
   })
 },
 cursor(e){if(e.touches?.length)this.draw(e.touches[0].x)},
 reset(){clearTimeout(this._timer);this._timer=setTimeout(()=>this.draw(),2400)},
 more(){this.setData({showAll:!this.data.showAll})}
})

},
"pages/settings/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net')
const watchJobs=jobs=>['sync','quotes'].some(k=>jobs[k]?.busy)
const pending=jobs=>Object.entries(jobs).filter(([k])=>k==='quotes'||k==='sync').map(([k,r])=>({
  id:k,name:k==='sync'?'增量同步':'溢价刷新',busy:r.busy,line:r.line,error:r.error,
  progress:r.busy?r.done+' / '+r.total:r.error?'未全部完成':'完成',time:(r.time||'').slice(0,19).replace('T',' ')
}))
Page({
 practice(){wx.navigateTo({url:'/pages/paper/index'})},
 data:{...u.flags(),opend:{detail:'OpenD 未连接',port:11111},stats:[],fx:[],warnings:[],work:[],syncing:false,logging:false,
   log:[],connected:false,busy:false,url:'',key:'',paired:false,pairing:false,expanded:false,help:false,error:'',storage:false},
 onShow(){
   this._hidden=false
   const s=net.settings()
   const profile=net.profile()
   if(!profile)return net.loginPage()
   this.setData({...u.flags(),number:profile.number,local:!!profile.local,fixed:net.fixed||!!profile.local,url:s.url,paired:!!s.key,key:'',error:''})
   this.load()
 },
 async logout(e){
   const all=u.value(e)==='all'
   if(await net.confirm(all?'退出所有设备':'退出登录',all?'所有网页和手机都将退出。已开启的自动交易会继续运行。':'当前手机将退出。已开启的自动交易会继续运行。','退出'))await net.logout(all)
 },
 onHide(){net.stop(this);this.setData({key:''})},onUnload(){net.stop(this)},
 async load(){
   const epoch=this.epoch=(this.epoch||0)+1
   try{
     const status=await net.request('status')
     if(this._hidden||epoch!==this.epoch)return
     this.setData({connected:true,opend:status.opend,error:''})
     if(!this._live){
       this._live=net.stream({statusOnly:true},f=>{
         if(this._hidden)return
         this.setData({opend:{detail:f.detail,connected:f.connected,port:f.port||status.opend.port},connected:f.state!=='gateway'})
       })
     }
     this.track(status.jobs)
     const h=await net.home(true)
     if(this._hidden||epoch!==this.epoch)return
     const fx=Object.entries(h.fx).map(([k,v])=>({id:k,name:k+' / CNY',rate:u.fmt(v.last,5),day:v.date||'待同步'}))
     this.setData({stats:[[h.assets.length,'自选标的'],[h.coverage.days,'行情日数'],[fx.length,'汇率序列']],
       today:h.coverage.date||'待同步',fx,warnings:h.warnings||[],storage:true})
   }catch(e){
     if(this._hidden||epoch!==this.epoch)return
     this.setData({connected:false,error:e.message,opend:{detail:'网关未连接',port:'—'},expanded:true,storage:false,work:[]})
   }
 },
 track(jobs){
   clearTimeout(this._timer)
   const running=watchJobs(jobs)
   this.setData({work:pending(jobs),syncing:!!jobs.sync?.busy,pricing:!!jobs.quotes?.busy})
   if(!running)return
   this._timer=setTimeout(async()=>{
     try{
       const r=await net.request('status')
       if(this._hidden)return
       this.setData({opend:r.opend})
       if(watchJobs(r.jobs))this.track(r.jobs)
       else{net.invalidate();this.setData({logging:false});this.load()}
     }catch(e){u.message(this,e)}
   },1400)
 },
 async job(e){
   const action=u.value(e)
   if(!this.data.connected||this.data.syncing||this.data.pricing)return
   this.setData({[action==='sync'?'syncing':'pricing']:true,error:''})
   try{
     await net.request(action)
     net.invalidate();await this.load()
   }catch(e){this.setData({syncing:false,pricing:false});u.message(this,e)}
 },
 async logs(){
   if(this.data.logging){this.setData({logging:false});return}
   try{
     const r=await net.request('log')
     this.setData({logging:true,log:r.logs||[],update:r.updated||'暂无同步记录'})
   }catch(e){net.notice(e)}
 },
 expand(){this.setData({expanded:!this.data.expanded,key:'',error:''})},
 input(e){this.setData({[u.value(e)]:e.detail.value})},
 async pair(){
   if(this.data.pairing)return
   const prev=net.settings(),url=this.data.url.trim()
   const key=this.data.key.trim()||(prev.url===url?prev.key:'')
   this.setData({pairing:true,error:''})
   try{
     await net.configure(url,key)
     if(!net.profile())return net.loginPage('网关已切换，请重新登录')
     if(this._live)this._live.stop()
     this._live=null
     this.setData({expanded:false,paired:!!key,key:'',url:net.settings().url,logging:false,log:[],work:[],storage:false,stats:[],fx:[]})
     net.notice('已连接电脑网关');await this.load()
   }catch(e){this.setData({error:e.message});net.notice(e)}
   finally{this.setData({pairing:false})}
 },
 async forget(){
   if(!await net.confirm('解除配对','清除本机保存的网关地址和配对密钥，恢复默认地址。','解除'))return
   try{await net.request('authLogout',{everywhere:false})}catch(_){}
   wx.removeStorageSync('aegis-endpoint');wx.removeStorageSync('aegis-key')
   net.loginPage('已解除配对')
 },
 theme(e){const red=u.value(e)==='red';wx.setStorageSync('aegis-red',red);this.setData({red})},
 guide(){this.setData({help:!this.data.help})},
 docs(){wx.setClipboardData({data:'https://openapi.futunn.com/futu-api-doc/quick/opend-base.html',fail:()=>net.notice('请在电脑打开富途 OpenD 官方文档')})},
 refresh(){if(!this.data.pairing)this.load()}
})

},
"pages/watch/index":function(module,exports,require){
const net=require('../../utils/net'),u=require('../../utils/ui')
Page({
  data:{...u.flags(),group:'all',order:0,rows:[],header:[],groups:[],count:0,mode:'native',busy:true,
    error:'',date:'',live:'OpenD 未连接',connected:false},
  onLoad(){this.cache={}},
  onShow(){
    this._hidden=false
    if(this.workspace!==(net.app().workspace||0)){
      this.workspace=net.app().workspace||0;this.list=this.home=this.orderKeys=null;this.snap={}
      this.setData({busy:true,rows:[],groups:[],header:[],count:0,date:'',connected:false,live:'OpenD 未连接'})
    }
    this.setData({...u.flags(),mode:wx.getStorageSync('aegis-unit')||'native'});this.reload(true)
  },
  onHide(){net.stop(this)},onUnload(){net.stop(this)},
  onPullDownRefresh(){this.reload(true).finally(()=>wx.stopPullDownRefresh())},
  async reload(force){
    const index=this.req=(this.req||0)+1
    try{
      const h=await net.home(force);if(this._hidden||index!==this.req)return
      this.home=h;this.cache={};this.snap={}
      const groups=u.groups(h),current=groups.some(g=>g.id===net.app().group)?net.app().group:'all'
      this.setData({busy:false,error:'',date:h.coverage.date||'待更新',emptyStore:!h.coverage.days,groups,group:current})
      this.select()
    }catch(e){u.message(this,e)}
  },
  select(){
    this.list=u.filter(this.home,this.data.group);this.limit=40;this.orderKeys=null
    net.app().group=this.data.group
    this.snap={};this.paint()
    const symbols=this.list.filter(a=>a.futu).slice(0,24).map(a=>a.symbol)
    if(!symbols.length){
      if(this._live){this._live.stop();this._live=null}
      this.setData({live:'本地日线',connected:false});return
    }
    const receive=f=>{
      if(this._hidden)return
      this.snap=f.connected?f.quotes||{}:{}
      this.setData({live:f.detail,connected:f.connected})
      this.paint()
    }
    if(!this._live||!this._live.update({symbols},receive))this._live=net.stream({symbols},receive)
  },
  item(a){
    const l=this.data.mode==='native'&&this.snap[a.symbol]
    const q=l||a.quote||{}
    const cny=this.data.mode==='cny',p=cny?a.cny:q.last
    if(!this.cache[a.symbol])this.cache[a.symbol]=u.spark(a.quote&&a.quote.spark)
    const move=cny?a.cnyDelta:q.delta
    return {symbol:a.symbol,title:u.name(a),region:u.region(a),market:a.market,price:u.price(p),side:u.side(move),
      percent:u.finite(move)?u.pct(move):'待更新',move:u.finite(move)?move:null,live:!!l,star:this.starred.has(a.symbol),
      spark:this.cache[a.symbol],sparkSide:u.side(a.quote&&a.quote.delta)}
  },
  paint(){
    this.starred=new Set(u.saved())
    const indices=['QQQ','3033.HK','510300.SH']
    const header=indices.map(s=>this.home.assets.find(a=>a.symbol===s)).filter(Boolean).map(a=>this.item(a))
    const sorted=this.data.order
    const rows=this.list.map(a=>this.item(a))
    if(sorted)rows.sort((a,b)=>a.move===null?1:b.move===null?-1:sorted*(b.move-a.move))
    net.app().order=rows.map(a=>a.symbol)
    const out=rows.slice(0,this.limit)
    // 保持长列表与走势图不动，报价推送只更新变化的字段。
    const patch={header:header.map(x=>({...x,spark:[]})),count:rows.length}
    const old=this.data.rows
    if(this.orderKeys&&old.length===out.length&&out.every((a,i)=>a.symbol===this.orderKeys[i])){
      out.forEach((a,i)=>{for(const k of ['price','percent','side','move','live','star'])if(a[k]!==old[i][k])patch['rows['+i+'].'+k]=a[k]})
    }else{patch.rows=out;this.orderKeys=out.map(x=>x.symbol)}
    this.setData(patch)
  },
  onReachBottom(){if(this.list&&this.limit<this.list.length){this.limit+=40;this.paint()}},
  switchGroup(e){this.setData({group:u.value(e)});this.select()},
  sort(){this.setData({order:this.data.order===0?1:this.data.order===1?-1:0});if(this.home)this.paint()},
  unit(){const mode=this.data.mode==='native'?'cny':'native';wx.setStorageSync('aegis-unit',mode);this.setData({mode});if(this.home)this.paint()},
  open(e){u.open(u.value(e))},
  async favorite(e){
    try{const on=await u.star(u.value(e));net.notice(on?'已加入星标':'已取消星标');if(!this._hidden)this.select()}
    catch(error){net.notice(error)}
  },
  settings(){u.tab('settings')},market(){u.tab('market')},
  manage(){wx.navigateTo({url:'/pages/groups/index'})},
  retry(){this.setData({error:'',busy:true});this.reload(true)}
})

}};
window.__wxAppCode__={};window.__WXML_GLOBAL__={};window.__wxConfig={};
window.renderMini=(function(global){
      /*v0.5vv_20200413_syb_scopedata*/window.__wcc_version__='v0.5vv_20200413_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(o.constructor===String||o.constructor===Boolean||o.constructor===Number) return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(o.hasOwnProperty(k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&o.constructor===Function){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _gv( )
{if( typeof( window.__webview_engine_version__) == 'undefined' ) return 0.0;
return window.__webview_engine_version__;}
function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
var cs
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx || [];
function gz$gwx_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_1)return __WXML_GLOBAL__.ops_cached.$gwx_1
__WXML_GLOBAL__.ops_cached.$gwx_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2 grow clip'])
Z([a,[[7],[3,'symbol']],[3,'　分析']])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'正在计算历史表现与概率区间…'])
Z([[7],[3,'error']])
Z(z[12])
Z([a,[[7],[3,'error']]])
Z([3,'load'])
Z([3,'ghost compact'])
Z([3,'重试'])
Z([3,'panel'])
Z([3,'between pad hair small'])
Z([3,'grow ink bold clip'])
Z([a,[[7],[3,'name']]])
Z([3,'num'])
Z([a,[3,'¥ '],[[7],[3,'price']],[3,'　']])
Z([3,'muted'])
Z([a,[[7],[3,'date']]])
Z([3,'chead'])
Z([3,'历年同起点'])
Z([3,'label'])
Z([a,[[7],[3,'yearsAt']]])
Z([3,'reset'])
Z([3,'move'])
Z(z[33])
Z([3,'graph'])
Z([3,'annual'])
Z([1,true])
Z(z[36])
Z([3,'2d'])
Z([3,'keys row'])
Z([[7],[3,'years']])
Z([3,'year'])
Z([3,'toggle'])
Z([a,[3,'key row '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'enabled']],[1,''],[1,'disabled']]])
Z([[6],[[7],[3,'item']],[3,'year']])
Z([3,'dot'])
Z([a,[3,'background:'],[[6],[[7],[3,'item']],[3,'color']]])
Z([a,[[6],[[7],[3,'item']],[3,'year']]])
Z(z[24])
Z([a,[[6],[[7],[3,'item']],[3,'change']]])
Z([3,'caption'])
Z([a,[[2,'?:'],[[6],[[7],[3,'years']],[3,'length']],[1,'以每年首个样本为 1，横轴为年内交易日。点年份筛选，滑动查价。'],[1,'单年满 10 个样本即可比较。']]])
Z([3,'section'])
Z(z[28])
Z([3,'蒙特卡洛推演'])
Z([3,'seg'])
Z([[7],[3,'choices']])
Z([3,'*this'])
Z([3,'set'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'item']],[[7],[3,'horizon']]],[1,'sel'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[[7],[3,'item']],[3,' 日']])
Z([3,'between hint caption'])
Z([a,[3,'第 '],[[7],[3,'point']],[3,' 日　·　CNY']])
Z([a,[[7],[3,'horizon']],[3,' 日后正收益模拟占比 '],[[7],[3,'prob']]])
Z(z[32])
Z(z[33])
Z(z[33])
Z(z[35])
Z([3,'fan'])
Z(z[37])
Z(z[70])
Z(z[39])
Z([3,'row bands hair'])
Z([[7],[3,'bands']])
Z([3,'k'])
Z([3,'bandcell grow'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,2]],[1,'amber'],[1,'muted']])
Z([a,[[6],[[7],[3,'item']],[3,'k']]])
Z(z[24])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([[6],[[7],[3,'item']],[3,'tone']])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z(z[51])
Z([a,[3,'取最近 '],[[7],[3,'count']],[3,' 个有效收盘价拟合对数收益，模拟 1,000 条路径。蓝色深浅区域分别为 P25–P75 与 P10–P90，橙线为中位数。仅用于情景分析，不代表实际回报。']])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_1);return __WXML_GLOBAL__.ops_cached.$gwx_1
}
function gz$gwx_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_2)return __WXML_GLOBAL__.ops_cached.$gwx_2
__WXML_GLOBAL__.ops_cached.$gwx_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'a-shield'])
Z([3,'/assets/mark.png'])
Z([3,'a-brand'])
Z([3,'Aegis Research'])
Z([[2,'==='],[[7],[3,'phase']],[1,'login']])
Z([3,'panel a-pad'])
Z([[7],[3,'local']])
Z([3,'a-title'])
Z([3,'本地测试账号'])
Z([3,'a-hint'])
Z([3,'与 Web 共用测试账号，可买卖股票和 ETF、查看持仓并开启量化自动交易。'])
Z([3,'a-wallet'])
Z([3,'between'])
Z([3,'一次性模拟本金'])
Z([3,'a-unit'])
Z([3,'USD'])
Z([3,'a-usd num'])
Z([3,'$1,000'])
Z([3,'.00'])
Z([3,'signIn'])
Z([a,[3,'act a-enter '],[[2,'?:'],[[7],[3,'busy']],[1,'disabled'],[1,'']]])
Z([3,'button'])
Z([a,[[2,'?:'],[[7],[3,'busy']],[1,'正在打开账户…'],[1,'本地测试登录']]])
Z([3,'a-note'])
Z([3,'仅限本机共享测试，数据与微信账户分开保存。'])
Z(z[12])
Z([a,[[2,'?:'],[[7],[3,'scanning']],[1,'登录后确认电脑端访问'],[1,'微信登录']]])
Z(z[14])
Z([3,'登录后，自选、持仓、交易记录和量化策略会与 Web 端同步。每位用户可领取一次 '])
Z([3,'ink bold'])
Z([3,'1,000 美元'])
Z([3,'模拟资金。'])
Z(z[24])
Z([a,[3,'act wx-entry '],[[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'busy']],[[2,'!'],[[7],[3,'enabled']]]],[[7],[3,'preview']]],[1,'disabled'],[1,'']]])
Z(z[26])
Z([a,[[2,'?:'],[[7],[3,'busy']],[1,'正在连接…'],[1,'微信一键登录']]])
Z(z[28])
Z([a,[[2,'?:'],[[7],[3,'preview']],[1,'当前为网页预览，请在微信小程序中登录。'],[1,'仅用于识别账户，无需提供手机号或头像。']]])
Z([[7],[3,'message']])
Z([3,'a-note rise'])
Z([a,[[7],[3,'message']]])
Z([[7],[3,'error']])
Z([3,'a-note warn'])
Z([a,[[7],[3,'error']],[3,' ']])
Z([3,'init'])
Z([3,'link'])
Z([3,'重新检测'])
Z([[2,'&&'],[[7],[3,'debug']],[[2,'!'],[[7],[3,'local']]]])
Z([3,'toggle'])
Z([3,'a-link link'])
Z([a,[[2,'?:'],[[7],[3,'pair']],[1,'收起设置'],[1,'网关设置']]])
Z([[7],[3,'pair']])
Z([3,'input'])
Z([3,'field'])
Z([3,'endpoint'])
Z([3,'HTTPS 网关地址'])
Z([[7],[3,'endpoint']])
Z(z[57])
Z(z[58])
Z([3,'key'])
Z([1,true])
Z([3,'调试配对密钥（选填）'])
Z([[7],[3,'key']])
Z([3,'connect'])
Z([3,'ghost'])
Z([3,'测试连接并保存'])
Z([3,'panel a-verify'])
Z([3,'a-large'])
Z(z[6])
Z(z[12])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'confirm']],[1,'确认登录 Web 端'],[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'done']],[1,'已确认登录'],[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'cancel']],[1,'已取消登录'],[1,'无法完成登录']]]]])
Z(z[28])
Z([a,[3,'微信账户 '],[[7],[3,'number']]])
Z([[2,'==='],[[7],[3,'phase']],[1,'confirm']])
Z([3,'a-code num'])
Z([a,[[7],[3,'display']]])
Z(z[14])
Z([3,'请核对电脑屏幕上的六位数字。确认后，电脑可查看你的持仓和记录，并可操作模拟交易。'])
Z(z[47])
Z([a,[3,'仅确认本人发起的登录，'],[[7],[3,'ttl']],[3,' 秒后失效。']])
Z([3,'confirm'])
Z([3,'act'])
Z([3,'approve'])
Z([a,[[2,'?:'],[[7],[3,'busy']],[1,'处理中…'],[1,'确认登录']]])
Z(z[85])
Z(z[69])
Z([3,'cancel'])
Z([3,'取消登录'])
Z(z[14])
Z([a,[[2,'||'],[[7],[3,'error']],[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'done']],[1,'请回到电脑继续使用。'],[1,'电脑端未获得访问权限。']]]])
Z([3,'enter'])
Z(z[86])
Z([3,'进入小程序'])
Z([[2,'&&'],[[6],[[7],[3,'quotes']],[3,'length']],[[2,'==='],[[7],[3,'phase']],[1,'login']]])
Z([3,'section'])
Z([3,'chead hair'])
Z([3,'公开行情'])
Z([3,'small muted'])
Z([a,[[7],[3,'day']],[3,' 收盘 · 美元']])
Z([[7],[3,'quotes']])
Z([3,'symbol'])
Z([3,'a-row row hair'])
Z([3,'grow'])
Z([3,'num ink'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'small muted clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[3,'a-spark '],[[6],[[7],[3,'item']],[3,'side']]])
Z([3,'line'])
Z([[6],[[7],[3,'item']],[3,'spark']])
Z([3,'index'])
Z([[7],[3,'line']])
Z([3,'a-last num right'])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([a,[3,'a-change num right '],z[112][2]])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z([3,'caption'])
Z([3,'历史行情仅供研究，模拟交易不涉及真实资金。'])
})(__WXML_GLOBAL__.ops_cached.$gwx_2);return __WXML_GLOBAL__.ops_cached.$gwx_2
}
function gz$gwx_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_3)return __WXML_GLOBAL__.ops_cached.$gwx_3
__WXML_GLOBAL__.ops_cached.$gwx_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root end '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2 grow clip'])
Z([a,[[7],[3,'title']]])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']],[3,'　']])
Z([3,'load'])
Z([3,'link'])
Z([3,'重新加载'])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([3,'正在读取分组…'])
Z([[7],[3,'editing']])
Z([3,'panel pad'])
Z([3,'name'])
Z([3,'field'])
Z([3,'done'])
Z([1,true])
Z([3,'18'])
Z([3,'分组名，最多 18 字'])
Z([3,'placeholder'])
Z([[7],[3,'name']])
Z([3,'section'])
Z([3,'chead hair'])
Z([3,'组内标的'])
Z([3,'label'])
Z([a,[3,'已选 '],[[7],[3,'selected']],[3,' / '],[[6],[[7],[3,'rows']],[3,'length']]])
Z([[7],[3,'rows']])
Z([3,'symbol'])
Z([3,'toggle'])
Z([3,'option'])
Z([[7],[3,'index']])
Z([a,[3,'check '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'on']],[1,'checked'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'on']])
Z([3,'smicon'])
Z([3,'/assets/check.png'])
Z([3,'grow clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z(z[18])
Z([a,[[2,'?:'],[[7],[3,'symbol']],[[2,'+'],[[2,'+'],[1,'勾选 '],[[7],[3,'symbol']]],[1,' 所属分组，可多选。']],[1,'可将同一只 ETF 放进多个分组。分组不会改变轮动策略。']]])
Z([3,'panel'])
Z([3,'edit'])
Z([3,'option link'])
Z([3,'-1'])
Z(z[7])
Z([3,'/assets/plus.png'])
Z([3,'grow'])
Z([3,'新建分组'])
Z([3,'›'])
Z([[7],[3,'groups']])
Z(z[22])
Z([3,'choose'])
Z([3,'option group'])
Z(z[39])
Z([[7],[3,'symbol']])
Z([a,z[40][1],[[2,'?:'],[[6],[[7],[3,'item']],[3,'active']],[1,'checked'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'active']])
Z(z[42])
Z(z[43])
Z(z[58])
Z([3,'clip bold'])
Z([a,z[45][1]])
Z([3,'tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'count']],[3,' 只']])
Z([[2,'!'],[[7],[3,'symbol']]])
Z([3,'move'])
Z([a,[3,'tool '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'disabled'],[1,'']]])
Z([a,z[39],[3,'/-1']])
Z([3,'↑'])
Z(z[77])
Z([a,z[78][1],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'groups']],[3,'length']],[1,1]]],[1,'disabled'],[1,'']]])
Z([a,z[39],[3,'/1']])
Z([3,'↓'])
Z(z[53])
Z([3,'tool'])
Z(z[39])
Z(z[42])
Z([3,'/assets/edit.png'])
Z(z[76])
Z([3,'remove'])
Z(z[86])
Z(z[39])
Z(z[42])
Z([3,'/assets/close.png'])
Z([[2,'!'],[[6],[[7],[3,'groups']],[3,'length']]])
Z([3,'empty'])
Z([3,'strong'])
Z([3,'还没有自定义分组'])
Z([3,'点「新建分组」选择想一起跟踪的 ETF'])
Z([[2,'!'],[[7],[3,'busy']]])
Z([3,'sticky-actions'])
Z(z[5])
Z([3,'ghost'])
Z([3,'取消'])
Z([3,'save'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'editing']],[1,'完成编辑'],[[2,'?:'],[[7],[3,'saving']],[1,'正在同步…'],[1,'保存全部分组']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_3);return __WXML_GLOBAL__.ops_cached.$gwx_3
}
function gz$gwx_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_4)return __WXML_GLOBAL__.ops_cached.$gwx_4
__WXML_GLOBAL__.ops_cached.$gwx_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'details']],[1,'end'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([[2,'==='],[[7],[3,'mode']],[1,'search']])
Z([3,'h1'])
Z([3,'市场'])
Z([3,'grow'])
Z([3,'list'])
Z([3,'row link small'])
Z([a,[3,'交易所 '],[[6],[[7],[3,'venues']],[3,'length']],[3,' ']])
Z([3,'smicon'])
Z([3,'/assets/down.png'])
Z([3,'cancel'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2'])
Z([a,[[2,'?:'],[[7],[3,'edit']],[1,'自选设置'],[1,'核验 ETF']]])
Z(z[5])
Z([3,'row finder panel gap2'])
Z([3,'row find grow gap'])
Z(z[12])
Z([3,'/assets/search.png'])
Z([3,'search'])
Z([3,'typing'])
Z(z[8])
Z(z[25])
Z([3,'80'])
Z([3,'搜代码 / 名称，如 VOO、1306.T'])
Z([3,'placeholder'])
Z([[7],[3,'query']])
Z(z[32])
Z([3,'clear'])
Z(z[12])
Z([3,'/assets/close.png'])
Z(z[25])
Z([3,'link bold'])
Z([3,'搜索'])
Z([[7],[3,'all']])
Z([3,'panel exchanges'])
Z([[7],[3,'tags']])
Z([3,'id'])
Z([3,'select'])
Z([a,[3,'exchange '],[[2,'?:'],[[2,'==='],[[7],[3,'market']],[[6],[[7],[3,'item']],[3,'id']]],[1,'picked'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'tiny muted'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'suffix']],[1,'全部市场']]])
Z([3,'scrollbar hair'])
Z([1,true])
Z([1,false])
Z([3,'tabs'])
Z(z[42])
Z(z[43])
Z(z[44])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'market']],[[6],[[7],[3,'item']],[3,'id']]],[1,'sel'],[1,'']]])
Z(z[46])
Z([a,z[48][1]])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([a,[[2,'?:'],[[7],[3,'checking']],[[2,'+'],[[2,'+'],[1,'正在核验 '],[[7],[3,'checking']]],[1,' 的基金类型与历史报价…']],[[2,'?:'],[[7],[3,'query']],[1,'正在检索全球挂牌基金…'],[1,'正在读取交易所…']]]])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']],[3,'　']])
Z([3,'retry'])
Z([3,'link'])
Z([3,'刷新'])
Z(z[66][2])
Z([3,'settings'])
Z(z[68])
Z([3,'检查连接'])
Z([[7],[3,'hint']])
Z(z[65])
Z([a,[[7],[3,'hint']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'query']]],[[6],[[7],[3,'leaders']],[3,'length']]])
Z([3,'panel'])
Z([3,'chead'])
Z([3,'自选涨幅榜'])
Z(z[49])
Z([3,'原币 · 最近收盘'])
Z([3,'row rank'])
Z([[7],[3,'leaders']])
Z([3,'symbol'])
Z([3,'open'])
Z([3,'tile tap grow'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'small bold clip'])
Z([a,z[48][1]])
Z([a,[3,'num loud '],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'p']]])
Z([a,[3,'small '],z[91][2]])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z([a,[3,'spark '],z[91][2]])
Z([3,'base'])
Z([3,'line'])
Z([[6],[[7],[3,'item']],[3,'spark']])
Z([3,'index'])
Z(z[97])
Z([[7],[3,'line']])
Z(z[49])
Z([a,[[6],[[7],[3,'item']],[3,'day']]])
Z([3,'section'])
Z([3,'chead hair'])
Z([a,[[2,'?:'],[[7],[3,'online']],[1,'搜索结果'],[[2,'?:'],[[7],[3,'query']],[1,'本地匹配'],[[7],[3,'title']]]],z[66][2]])
Z([3,'small muted'])
Z([a,[[2,'||'],[[7],[3,'suffix']],[1,'代码 / 名称']],z[66][2],[[6],[[7],[3,'rows']],[3,'length']]])
Z([[7],[3,'exact']])
Z([3,'inspect'])
Z([3,'option'])
Z(z[109])
Z(z[8])
Z([3,'ink bold'])
Z([a,[[7],[3,'exact']]])
Z(z[49])
Z([3,'直接按挂牌代码核验'])
Z(z[68])
Z([3,'核验 ›'])
Z([[7],[3,'rows']])
Z(z[85])
Z(z[86])
Z(z[111])
Z(z[88])
Z(z[8])
Z([3,'clip ink bold'])
Z([a,z[48][1]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']],z[66][2],[[6],[[7],[3,'item']],[3,'venue']],z[11][3]])
Z([[6],[[7],[3,'item']],[3,'qdii']])
Z([3,'warn'])
Z([3,'QDII'])
Z([[6],[[7],[3,'item']],[3,'added']])
Z([3,'row gap'])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'desc']]])
Z(z[110])
Z([3,'choose'])
Z(z[88])
Z(z[12])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'defense']],[1,'/assets/forward.png'],[1,'/assets/edit.png']])
Z(z[136])
Z([3,'muted tiny'])
Z([a,z[138][1]])
Z(z[110])
Z([3,'choose center'])
Z(z[88])
Z(z[16])
Z([3,'/assets/add.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'busy']]],[[2,'!'],[[6],[[7],[3,'rows']],[3,'length']]]],[[2,'!'],[[7],[3,'exact']]]])
Z([3,'empty'])
Z([a,[[2,'?:'],[[7],[3,'query']],[1,'暂无匹配，可输入完整代码检索'],[1,'输入交易所代码搜索更多 ETF']]])
Z([[7],[3,'suffix']])
Z([3,'small'])
Z([a,[3,'后缀 '],[[7],[3,'suffix']]])
Z([[2,'&&'],[[7],[3,'query']],[[2,'!'],[[7],[3,'online']]]])
Z(z[25])
Z([3,'option link'])
Z([3,'clip grow'])
Z([a,[3,'联网搜索「'],[[7],[3,'query']],[3,'」']])
Z([3,'›'])
Z(z[62])
Z([3,'按交易所代码核验后加入自选。仅点击搜索或核验时向行情源查询。自选默认只作观察。'])
Z([3,'panel pad'])
Z(z[136])
Z([a,z[129][1],[[6],[[7],[3,'candidate']],[3,'market']]])
Z([a,[[6],[[7],[3,'candidate']],[3,'region']]])
Z(z[18])
Z([a,[[6],[[7],[3,'candidate']],[3,'symbol']]])
Z([3,'label'])
Z([a,[[6],[[7],[3,'candidate']],[3,'venue']]])
Z([3,'small muted official'])
Z([a,[[6],[[7],[3,'candidate']],[3,'name']]])
Z([3,'between'])
Z([a,[3,'row gap2 '],[[6],[[7],[3,'candidate']],[3,'side']]])
Z([3,'num numlarge'])
Z([a,[[6],[[7],[3,'candidate']],[3,'last']]])
Z(z[156])
Z([a,[[6],[[7],[3,'candidate']],[3,'currency']]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'candidate']],[3,'pct']]])
Z([a,z[95][1],z[177][2]])
Z(z[96])
Z([[6],[[7],[3,'candidate']],[3,'spark']])
Z(z[99])
Z(z[97])
Z([[7],[3,'item']])
Z([3,'tiny muted stamp'])
Z([a,[[6],[[7],[3,'candidate']],[3,'source']],[3,' · '],[[6],[[7],[3,'candidate']],[3,'date']],[3,' · '],[[6],[[7],[3,'candidate']],[3,'days']],[3,' 个交易日']])
Z(z[104])
Z(z[111])
Z(z[172])
Z([3,'显示名称'])
Z([3,'change'])
Z([3,'field grow right'])
Z([3,'name'])
Z([3,'50'])
Z([[6],[[7],[3,'form']],[3,'name']])
Z(z[111])
Z(z[8])
Z([3,'策略用途'])
Z([3,'seg'])
Z([3,'strategy'])
Z([a,[3,'part '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'form']],[3,'strategy']]],[1,'sel'],[1,'']]])
Z([3,'no'])
Z([3,'仅自选'])
Z(z[205])
Z([a,z[206][1],[[2,'?:'],[[6],[[7],[3,'form']],[3,'strategy']],[1,'sel'],[1,'']]])
Z([3,'yes'])
Z([3,'参与轮动'])
Z(z[111])
Z(z[172])
Z([3,'同源组'])
Z(z[196])
Z(z[197])
Z([3,'exposure_group'])
Z([3,'32'])
Z([[6],[[7],[3,'form']],[3,'exposure_group']])
Z(z[111])
Z(z[172])
Z([3,'每手份数'])
Z(z[196])
Z(z[197])
Z([3,'lot_size'])
Z([[7],[3,'lotFixed']])
Z([3,'6'])
Z([3,'number'])
Z([[6],[[7],[3,'form']],[3,'lot_size']])
Z(z[111])
Z(z[172])
Z([3,'TradingView'])
Z(z[196])
Z(z[197])
Z([3,'tv_symbol'])
Z([3,'70'])
Z([[6],[[7],[3,'form']],[3,'tv_symbol']])
Z([[2,'==='],[[6],[[7],[3,'candidate']],[3,'market']],[1,'CN']])
Z([3,'premium'])
Z(z[111])
Z(z[8])
Z([3,'QDII 溢价检查'])
Z(z[49])
Z([a,[[2,'?:'],[[7],[3,'premiumFixed']],[1,'已启用保护'],[1,'']]])
Z([a,[3,'check '],[[2,'?:'],[[6],[[7],[3,'form']],[3,'check_premium']],[1,'checked'],[1,'']]])
Z([[6],[[7],[3,'form']],[3,'check_premium']])
Z(z[12])
Z([3,'/assets/check.png'])
Z([[6],[[7],[3,'groups']],[3,'length']])
Z([3,'section pad'])
Z(z[172])
Z([3,'添加到分组 · 可选'])
Z([3,'row groupbox gap'])
Z([[7],[3,'groups']])
Z([3,'*this'])
Z([3,'group'])
Z([a,[3,'chip '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'form']],[3,'group']],[[7],[3,'item']]],[1,'picked'],[1,'']]])
Z(z[189])
Z([a,[[7],[3,'item']]])
Z(z[62])
Z([3,'同源组相同的 ETF 不会同时入选。港股等市场请按具体产品核对每手份数。保存会同步更新电脑端配置。'])
Z(z[64])
Z(z[65])
Z([a,z[66][1]])
Z([3,'sticky-actions'])
Z([[7],[3,'edit']])
Z([3,'commit'])
Z([3,'ghost'])
Z([3,'remove'])
Z([3,'移出自选'])
Z(z[268])
Z([a,[3,'act grow '],[[2,'?:'],[[7],[3,'saving']],[1,'disabled'],[1,'']]])
Z([3,'save'])
Z([a,[[2,'?:'],[[7],[3,'saving']],[1,'正在保存…'],[[2,'?:'],[[7],[3,'edit']],[1,'保存设置'],[[2,'?:'],[[6],[[7],[3,'form']],[3,'strategy']],[1,'加入轮动池'],[1,'加入自选']]]]])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_4);return __WXML_GLOBAL__.ops_cached.$gwx_4
}
function gz$gwx_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_5)return __WXML_GLOBAL__.ops_cached.$gwx_5
__WXML_GLOBAL__.ops_cached.$gwx_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root paper '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'place']],[1,'trade']],[[2,'==='],[[7],[3,'place']],[1,'strategy']]],[[2,'==='],[[7],[3,'place']],[1,'review']]],[[2,'==='],[[7],[3,'place']],[1,'auto']]],[1,'end'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'grow h2'])
Z([a,[[7],[3,'title']]])
Z([3,'badge'])
Z([a,[[2,'?:'],[[7],[3,'local']],[1,'本地测试'],[1,'模拟']]])
Z([[2,'==='],[[7],[3,'place']],[1,'home']])
Z([3,'reload'])
Z([3,'tool'])
Z([3,'smicon'])
Z([3,'/assets/refresh.png'])
Z([[7],[3,'offline']])
Z([3,'warning'])
Z([a,[3,'同步中断，正在重连。'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'后台可能仍在执行，请恢复连接后核对。'],[1,'暂时无法核对交易状态。']]])
Z([[7],[3,'error']])
Z(z[19])
Z([a,[[7],[3,'error']],[3,'　']])
Z(z[14])
Z([3,'link'])
Z([3,'刷新'])
Z(z[23][2])
Z([3,'settings'])
Z(z[25])
Z([3,'检查连接'])
Z([[6],[[7],[3,'job']],[3,'active']])
Z([3,'caption'])
Z([a,[3,'正在同步美股收盘行情　'],[[6],[[7],[3,'job']],[3,'done']],[3,' / '],[[6],[[7],[3,'job']],[3,'total']]])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'正在读取模拟账户…'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'place']],[1,'home']],[[2,'!'],[[6],[[7],[3,'a']],[3,'active']]]],[[2,'!'],[[7],[3,'error']]]])
Z([3,'panel welcome'])
Z([3,'between'])
Z([3,'loud ink'])
Z([3,'美元模拟账户'])
Z([3,'pill'])
Z([3,'dot'])
Z([3,'未开通'])
Z([3,'label welcomeLabel'])
Z([3,'开户赠送的虚拟资金'])
Z([3,'num amount'])
Z([3,'$1,000'])
Z([3,'fraction'])
Z([3,'.00'])
Z([3,'benefit row'])
Z([3,'股票与 ETF'])
Z([3,'支持美股碎股'])
Z([3,'量化调仓'])
Z([3,'claim'])
Z([3,'act primary'])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在开通…'],[1,'领取 $1,000 并开通']]])
Z([3,'hint center'])
Z([a,[[2,'?:'],[[7],[3,'target']],[[2,'+'],[[2,'+'],[1,'开通后进入 '],[[7],[3,'target']]],[1,' 模拟买卖。']],[1,'']],[3,'与 Web 端共用一个账户，赠金仅可领取一次。']])
Z([3,'section'])
Z([3,'chead'])
Z([3,'模拟行情'])
Z([3,'small muted'])
Z([a,[[7],[3,'asof']],[3,' · 美股收盘']])
Z([[7],[3,'hot']])
Z([3,'symbol'])
Z([3,'select'])
Z([3,'row quoteLine hair tap'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'grow'])
Z([3,'bold ink'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'ticker clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[3,'spark '],[[6],[[7],[3,'item']],[3,'tone']]])
Z([3,'base'])
Z([3,'seg'])
Z([[6],[[7],[3,'item']],[3,'spark']])
Z([3,'index'])
Z([3,'line'])
Z([[7],[3,'seg']])
Z([3,'qPrice num right'])
Z([a,[[6],[[7],[3,'item']],[3,'usd']]])
Z([a,[3,'qMove num right '],z[75][2]])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z(z[32])
Z([a,[3,'可查 '],[[7],[3,'total']],[3,' 只证券，迷你图显示最近 24 个交易日的走势。开通后可更新收盘行情。']])
Z([3,'section pad'])
Z([3,'h2'])
Z([3,'模拟交易规则'])
Z([3,'help'])
Z([3,'支持手动买卖、量化调仓和自动交易。自动交易默认关闭，仅使用模拟资金。'])
Z([3,'hint'])
Z([3,'仅供练习，不可充值、转账或提现。使用同一账户登录即可双端同步。'])
Z(z[93])
Z([a,[[2,'?:'],[[7],[3,'local']],[1,'本地测试账号'],[1,'微信账户']],[3,' '],[[7],[3,'workspace']],[3,' · 可在 Web「账户规则」核对']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'place']],[1,'home']],[[6],[[7],[3,'a']],[3,'active']]])
Z([3,'panel balance'])
Z(z[39])
Z([3,'row gap'])
Z([3,'flag US'])
Z([3,'US'])
Z(z[71])
Z(z[41])
Z([3,'refresh'])
Z([3,'link small'])
Z([a,[[2,'?:'],[[6],[[7],[3,'job']],[3,'active']],[1,'更新中…'],[1,'更新美股行情']]])
Z([3,'label netLabel'])
Z([3,'总资产 (USD)'])
Z([3,'num numlarge ink'])
Z([a,[[6],[[7],[3,'a']],[3,'nav']]])
Z([3,'row gap netGain'])
Z([3,'label'])
Z([3,'累计盈亏'])
Z([a,[3,'num '],[[6],[[7],[3,'a']],[3,'tone']]])
Z([a,[[6],[[7],[3,'a']],[3,'pnl']]])
Z([a,z[115][1],z[115][2]])
Z([a,[[6],[[7],[3,'a']],[3,'pct']]])
Z([3,'row pairRow'])
Z([3,'grow metric'])
Z(z[113])
Z([3,'可用现金'])
Z([3,'num ink'])
Z([a,[[6],[[7],[3,'a']],[3,'available']]])
Z(z[120])
Z(z[113])
Z([3,'持仓市值'])
Z(z[123])
Z([a,[[6],[[7],[3,'a']],[3,'held']]])
Z([3,'grow metric right'])
Z(z[113])
Z([3,'持仓盈亏'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'a']],[3,'open']]])
Z([3,'row actions'])
Z([3,'choose'])
Z([3,'action grow buy'])
Z([3,'buy'])
Z([3,'买入'])
Z(z[136])
Z([3,'action grow sell'])
Z([3,'sell'])
Z([3,'卖出'])
Z([3,'strategy'])
Z([3,'action algo'])
Z(z[16])
Z([3,'/assets/signal.png'])
Z([3,'量化策略'])
Z([3,'row gap muted tiny asof'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'offline']],[1,''],[1,'ok']]])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'等待同步'],[[2,'?:'],[[7],[3,'local']],[1,'本地双端共用'],[1,'Web 与微信共用']]],[3,'　·　'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'富途盘中行情'],[[2,'+'],[1,'美股收盘 '],[[7],[3,'asof']]]]])
Z(z[144])
Z([3,'between sharedMode'])
Z(z[148])
Z([3,'ink'])
Z([a,[[6],[[7],[3,'strategy']],[3,'title']],z[151][2],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'全账户自动'],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'全账户调仓'],[1,'只用现金']]],[3,' ›']])
Z([3,'automation'])
Z([3,'between autoEntry'])
Z(z[100])
Z([a,[3,'autoLight '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'!'],[[7],[3,'offline']]]],[1,'active'],[1,'']],z[0][3],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'auto']],[3,'pending']],[[7],[3,'offline']]],[1,'pending'],[1,'']]])
Z([3,'ink bold'])
Z([3,'自动交易'])
Z(z[100])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'auto']],[3,'pending']],[[7],[3,'offline']]],[1,'premium'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'autoGreen'],[1,'link']]])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'待同步'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'盘中 · '],[1,'已开启 · ']],[[6],[[7],[3,'auto']],[3,'phaseText']]],[1,'未开启']]]])
Z([3,'muted'])
Z([3,'›'])
Z([[7],[3,'last']])
Z([3,'done'])
Z([a,[[7],[3,'last']],z[23][2]])
Z(z[60])
Z(z[25])
Z([3,'trades'])
Z([3,'查看成交'])
Z(z[60])
Z([3,'tabs hair'])
Z([[7],[3,'sections']])
Z([3,'0'])
Z(z[60])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'section']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([3,'counter'])
Z([a,[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z([[2,'==='],[[7],[3,'section']],[1,'positions']])
Z([[2,'!'],[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z(z[35])
Z([3,'strong'])
Z([3,'还没有模拟持仓'])
Z([3,'选择股票或 ETF，也可以先预览量化调仓。'])
Z(z[144])
Z([3,'ghost compact'])
Z([3,'选择策略'])
Z([3,'row slim hair label'])
Z(z[70])
Z([3,'标的 / 股数'])
Z([3,'priceCol right'])
Z([3,'现价 / 成本'])
Z([3,'valueCol right'])
Z([3,'市值 / 盈亏'])
Z([[6],[[7],[3,'a']],[3,'positions']])
Z(z[66])
Z(z[67])
Z([3,'hair pRow tap'])
Z(z[69])
Z([3,'row'])
Z(z[70])
Z(z[71])
Z([a,z[72][1]])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'quantity']],[3,' 股']])
Z([3,'priceCol num right'])
Z([a,[[6],[[7],[3,'item']],[3,'mark']]])
Z(z[211])
Z([a,[[6],[[7],[3,'item']],[3,'avgText']]])
Z([3,'valueCol num right'])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([a,z[75][2],[3,' small']])
Z([a,[[6],[[7],[3,'item']],[3,'pnlText']],z[23][2],[[6],[[7],[3,'item']],[3,'pct']]])
Z([3,'between ticker'])
Z([3,'grow clip'])
Z([a,z[74][1]])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'frozen']],[1,'估值冻结 · '],[1,'']],[[6],[[7],[3,'item']],[3,'day']]])
Z(z[32])
Z([3,'点持仓可买卖。现价、成本按美元折算，成本含模拟买入费用。'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'section']],[1,'trades']],[[2,'!'],[[6],[[7],[3,'trades']],[3,'length']]]])
Z(z[35])
Z([3,'暂无成交'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'section']],[1,'history']],[[6],[[7],[3,'a']],[3,'history']],[[7],[3,'trades']]])
Z([3,'id'])
Z([3,'hair pRow'])
Z(z[39])
Z(z[100])
Z([a,[3,'bold '],z[75][2]])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z(z[155])
Z([a,z[72][1]])
Z(z[133])
Z([a,[[6],[[7],[3,'item']],[3,'effect']]])
Z([3,'between small muted'])
Z([a,[[6],[[7],[3,'item']],[3,'stamp']],z[23][2],[[6],[[7],[3,'item']],[3,'source']]])
Z([a,[3,'余 '],[[6],[[7],[3,'item']],[3,'cashText']]])
Z([[6],[[7],[3,'item']],[3,'origin']])
Z([3,'tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'origin']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'scope']],[1,'all']],[1,' · 全账户调仓'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'scope']],[1,'cash']],[1,' · 只用现金'],[1,'']]]])
Z([[6],[[7],[3,'item']],[3,'automatic']])
Z(z[245])
Z([a,[[6],[[7],[3,'item']],[3,'trigger']],[3,' · '],[[6],[[7],[3,'item']],[3,'why']]])
Z([[6],[[7],[3,'item']],[3,'priceText']])
Z([3,'small subline'])
Z([a,z[212][1],[3,' 股 × '],[[6],[[7],[3,'item']],[3,'priceText']],[3,' · 模拟费 '],[[6],[[7],[3,'item']],[3,'fees']],[3,' · 行情 '],[[6],[[7],[3,'item']],[3,'when']]])
Z([[7],[3,'remaining']])
Z([3,'older'])
Z([3,'caption center link'])
Z([3,'查看更多记录'])
Z(z[60])
Z([3,'rules'])
Z([3,'between slim tap'])
Z(z[71])
Z([3,'账户明细与规则'])
Z(z[106])
Z([a,[[2,'?:'],[[7],[3,'showRules']],[1,'收起'],[1,'展开']]])
Z([[7],[3,'showRules']])
Z([3,'pad info'])
Z(z[39])
Z([a,z[96][1]])
Z(z[133])
Z([a,z[96][3]])
Z(z[39])
Z([3,'开户赠金'])
Z(z[133])
Z([3,'$1,000.00'])
Z(z[39])
Z([3,'已实现盈亏'])
Z(z[133])
Z([a,[[6],[[7],[3,'a']],[3,'closed']]])
Z(z[39])
Z([3,'累计模拟费用与滑点'])
Z(z[133])
Z([a,[[6],[[7],[3,'a']],[3,'feesText']]])
Z(z[39])
Z([3,'按已记录高点计算回撤'])
Z(z[133])
Z([a,[[6],[[7],[3,'a']],[3,'draw']]])
Z(z[93])
Z([3,'每个账户只能领取一次赠金。不可充值、提现、融资或卖空。单边滑点 0.15%，费用 0.08%，美股最小 0.001 股。默认按收盘价模拟。盘中模式仅使用有效的富途实时价，不向券商发出委托。'])
Z(z[32])
Z([a,[[2,'||'],[[6],[[7],[3,'job']],[3,'message']],[1,'跨市场 ETF 和汇率在「我的」更新。各证券按其标注日期估值。']]])
Z([[2,'==='],[[7],[3,'place']],[1,'choose']])
Z([3,'panel pad'])
Z(z[100])
Z([3,'query'])
Z([3,'field grow'])
Z([3,'44'])
Z([3,'搜索股票、ETF 代码或公司名称'])
Z([3,'placeholder'])
Z([[7],[3,'query']])
Z(z[298])
Z([3,'reset'])
Z(z[106])
Z([3,'清空'])
Z([3,'seg chooseSeg'])
Z([[7],[3,'filters']])
Z(z[178])
Z([3,'filter'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'filter']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[181])
Z([a,z[182][1]])
Z([3,'panel'])
Z([[7],[3,'canFind']])
Z([3,'find'])
Z([3,'option'])
Z([3,'link grow'])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在核验…'],[[2,'+'],[1,'联网查找美股代码 '],[[7],[3,'query']]]]])
Z(z[16])
Z([3,'/assets/forward.png'])
Z(z[195])
Z(z[70])
Z([a,[3,'证券 · '],[[7],[3,'count']]])
Z([3,'qPrice right'])
Z([3,'折算 USD'])
Z([3,'qMove right'])
Z([3,'涨跌幅'])
Z([[7],[3,'choices']])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z(z[100])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'market']]])
Z(z[161])
Z([a,z[72][1]])
Z([3,'muted tiny'])
Z([a,[[6],[[7],[3,'item']],[3,'kindName']]])
Z(z[73])
Z([a,z[74][1]])
Z([3,'qPrice right num'])
Z([a,z[83][1]])
Z([a,[3,'ticker right '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'live']],[1,'autoGreen'],[1,'']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'live']],[[6],[[7],[3,'item']],[3,'when']],[[6],[[7],[3,'item']],[3,'day']]]])
Z([a,[3,'qMove right num '],z[75][2]])
Z([a,z[85][1]])
Z([[7],[3,'more']])
Z([3,'showMore'])
Z(z[255])
Z([3,'显示更多'])
Z([[2,'!'],[[6],[[7],[3,'choices']],[3,'length']]])
Z(z[35])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'filter']],[1,'held']],[1,'暂无可卖持仓'],[1,'没有匹配的证券，试试完整代码。']]])
Z([[2,'==='],[[7],[3,'filter']],[1,'held']])
Z(z[136])
Z(z[25])
Z(z[138])
Z([3,'选择买入标的'])
Z(z[32])
Z([3,'美股支持完整代码联网核验，其他市场使用电脑端已有日线和汇率的 ETF。模拟报价均以美元显示。'])
Z([[2,'==='],[[7],[3,'place']],[1,'trade']])
Z(z[291])
Z(z[136])
Z([3,'row gap2'])
Z(z[70])
Z(z[100])
Z([a,z[332][1],[[6],[[7],[3,'q']],[3,'market']]])
Z([a,[[6],[[7],[3,'q']],[3,'market']]])
Z([3,'ink loud'])
Z([a,[[6],[[7],[3,'q']],[3,'symbol']]])
Z(z[63])
Z([a,[[6],[[7],[3,'q']],[3,'kindName']]])
Z([3,'muted small clip'])
Z([a,[[6],[[7],[3,'q']],[3,'name']]])
Z([3,'row gap quoted'])
Z([3,'ink num'])
Z([a,[[6],[[7],[3,'q']],[3,'usd']]])
Z([a,[3,'num small '],[[6],[[7],[3,'q']],[3,'tone']]])
Z([a,[[6],[[7],[3,'q']],[3,'delta']]])
Z([a,z[75][1],z[377][2]])
Z(z[76])
Z([[6],[[7],[3,'q']],[3,'spark']])
Z(z[79])
Z(z[80])
Z([[7],[3,'item']])
Z(z[106])
Z([3,'切换'])
Z(z[39])
Z(z[93])
Z([a,[[6],[[7],[3,'q']],[3,'source']],z[249][2],[[6],[[7],[3,'q']],[3,'when']],[3,' · USD']])
Z([3,'favorite'])
Z([a,[3,'row small gap '],[[2,'?:'],[[7],[3,'starred']],[1,'amber'],[1,'muted']]])
Z(z[16])
Z([[2,'?:'],[[7],[3,'starred']],[1,'/assets/watch-on.png'],[1,'/assets/watch.png']])
Z([a,[[2,'?:'],[[7],[3,'starred']],[1,'已星标'],[1,'星标']],[3,'\n          ']])
Z([[2,'!=='],[[6],[[7],[3,'q']],[3,'currency']],[1,'USD']])
Z(z[93])
Z([a,[3,'原价 '],[[6],[[7],[3,'q']],[3,'localPrice']],z[96][2],[[6],[[7],[3,'q']],[3,'currency']],[3,'　1 '],[[6],[[7],[3,'q']],[3,'currency']],[3,' \x3d '],[[6],[[7],[3,'q']],[3,'rate']],[3,' USD']])
Z(z[88])
Z([3,'row actionbar'])
Z([3,'direction'])
Z([a,[3,'grow sidepick '],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'buy'],[1,'']]])
Z(z[138])
Z(z[139])
Z(z[400])
Z([a,z[401][1],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'sell']],[1,'sell'],[1,'']]])
Z(z[142])
Z(z[143])
Z([3,'between facts'])
Z(z[113])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'可用现金'],[1,'当前持仓']]])
Z(z[375])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[[6],[[7],[3,'a']],[3,'available']],[[2,'+'],[[6],[[7],[3,'q']],[3,'held']],[1,' 股']]]])
Z(z[408])
Z(z[113])
Z([3,'模拟成交价 · 含滑点'])
Z(z[375])
Z([a,[[6],[[7],[3,'calc']],[3,'price']]])
Z(z[408])
Z(z[155])
Z([3,'交易股数'])
Z([3,'portion'])
Z(z[106])
Z([3,'100'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[[2,'+'],[1,'最多可买 '],[[6],[[7],[3,'q']],[3,'limit']]],[[2,'+'],[1,'可卖 '],[[6],[[7],[3,'q']],[3,'held']]]],z[212][2]])
Z([3,'row stepper'])
Z([3,'adjust'])
Z(z[426])
Z([3,'-1'])
Z([3,'−'])
Z([3,'type'])
Z([3,'grow amountInput'])
Z([3,'13'])
Z([a,[3,'最小 '],[[6],[[7],[3,'q']],[3,'unit']],[3,' 股']])
Z(z[297])
Z([3,'digit'])
Z([[7],[3,'amount']])
Z(z[426])
Z(z[426])
Z([3,'1'])
Z([3,'＋'])
Z([3,'row percs'])
Z([[4],[[5],[[5],[[5],[[5],[1,25]],[1,50]],[1,75]],[1,100]]])
Z([3,'*this'])
Z(z[421])
Z([a,[3,'per grow '],[[2,'?:'],[[2,'==='],[[7],[3,'percent']],[[7],[3,'item']]],[1,'selected'],[1,'']]])
Z(z[384])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'item']],[1,100]],[1,'全部'],[[2,'+'],[[7],[3,'item']],[1,'%']]]])
Z([[2,'||'],[[6],[[7],[3,'calc']],[3,'error']],[[2,'&&'],[[6],[[7],[3,'q']],[3,'note']],[[2,'==='],[[7],[3,'side']],[1,'buy']]]])
Z([3,'warn small'])
Z([a,[[2,'||'],[[6],[[7],[3,'calc']],[3,'error']],[[6],[[7],[3,'q']],[3,'note']]]])
Z(z[408])
Z(z[113])
Z([3,'预估费用'])
Z(z[133])
Z([a,[[6],[[7],[3,'calc']],[3,'fee']]])
Z(z[408])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'预计扣款'],[1,'预计到账']]])
Z([3,'num ink loud'])
Z([a,[[6],[[7],[3,'calc']],[3,'total']]])
Z(z[32])
Z([a,[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'按有效的富途实时报价模拟，含手动持仓在内均由自动策略管理。'],[1,'最近一次收盘价为模拟参考价。']],[3,'每边计入 0.15% 滑点和 0.08% 费用。仅使用虚拟现金，不支持融资和卖空。']])
Z([3,'sticky-actions'])
Z([3,'preview'])
Z([a,[3,'act grow '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'amount']]],[[6],[[7],[3,'calc']],[3,'error']]],[[7],[3,'sending']]],[1,'disabled'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在计算…'],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'预览模拟买入'],[1,'预览模拟卖出']]]])
Z([[2,'==='],[[7],[3,'place']],[1,'auto']])
Z([3,'panel pad autoSummary'])
Z(z[39])
Z(z[100])
Z([a,z[160][1],z[160][2],z[0][3],z[160][4]])
Z(z[71])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'待同步'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'+'],[1,'已开启 · '],[[6],[[7],[3,'auto']],[3,'phaseText']]],[1,'自动交易已关闭']]]])
Z(z[336])
Z([a,[[2,'?:'],[[7],[3,'local']],[1,'本地双端共用'],[1,'Web 与微信共用']]])
Z([[6],[[7],[3,'auto']],[3,'enabled']])
Z([3,'autoTitle ink'])
Z([a,[[6],[[7],[3,'auto']],[3,'title']]])
Z([a,[3,'hint '],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'pending']],[1,'warn'],[1,'']]])
Z([a,[[6],[[7],[3,'auto']],[3,'message']]])
Z([[6],[[7],[3,'auto']],[3,'intraday']])
Z([3,'autoFacts'])
Z(z[39])
Z([3,'富途 OpenD'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'connected']],[1,'autoGreen'],[1,'premium']])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'connected']],[1,'已连接'],[1,'未连接']]])
Z(z[39])
Z([3,'调仓间隔'])
Z(z[155])
Z([a,[3,'每 '],[[6],[[7],[3,'auto']],[3,'minutes']],[3,' 分钟']])
Z(z[39])
Z([3,'选股信号日'])
Z(z[375])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'signalDay']],[1,'—']]])
Z(z[39])
Z([3,'止盈止损'])
Z(z[155])
Z([3,'随有效报价检查'])
Z([3,'riskGrid row'])
Z(z[70])
Z([3,'止盈'])
Z([3,'num autoGreen'])
Z([a,[3,'+'],[[6],[[7],[3,'risk']],[3,'takeBps']],[3,'%']])
Z(z[70])
Z([3,'止损'])
Z([3,'num lossText'])
Z([a,z[429],[[6],[[7],[3,'risk']],[3,'stopBps']],z[502][3]])
Z(z[70])
Z([3,'移动止损'])
Z([3,'num premium'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'risk']],[3,'trailBps']],[1,'0']],[1,'关闭'],[[2,'+'],[[2,'+'],[1,'−'],[[6],[[7],[3,'risk']],[3,'trailBps']]],[1,'%']]]])
Z(z[481])
Z(z[39])
Z([3,'调仓周期'])
Z(z[155])
Z([a,z[489][1],[[6],[[7],[3,'auto']],[3,'interval']],[3,' 个交易日']])
Z(z[39])
Z([3,'上次成功检查'])
Z(z[375])
Z([a,[[2,'||'],[[6],[[7],[3,'auto']],[3,'lastDay']],[1,'待首次执行']]])
Z([[6],[[7],[3,'auto']],[3,'retry']])
Z(z[39])
Z([3,'下次重试 · 北京时间'])
Z(z[375])
Z([a,[[6],[[7],[3,'auto']],[3,'retry']]])
Z(z[39])
Z([3,'上次调仓'])
Z(z[375])
Z([a,[[2,'||'],[[6],[[7],[3,'auto']],[3,'rebalanceDay']],[1,'—']]])
Z(z[39])
Z([3,'下次调仓'])
Z(z[155])
Z([a,[[2,'?:'],[[6],[[7],[3,'auto']],[3,'remaining']],[[2,'+'],[[6],[[7],[3,'auto']],[3,'remaining']],[1,' 个交易日后']],[1,'下个可用收盘']]])
Z(z[39])
Z([3,'止损检查'])
Z(z[155])
Z([3,'美东 16:20 后'])
Z(z[39])
Z([3,'开启来源'])
Z(z[155])
Z([a,[[6],[[7],[3,'auto']],[3,'operator']]])
Z(z[93])
Z([3,'自动交易管理全账户。关闭后保留现有持仓，切换策略或周期需重新开启。'])
Z([3,'between autoAmount'])
Z(z[166])
Z([3,'模拟总资产'])
Z([3,'num bold ink'])
Z([a,z[111][1]])
Z([3,'seg executionSeg'])
Z([3,'executionPick'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'execution']],[1,'close']],[1,'sel'],[1,'']]])
Z([3,'close'])
Z([3,'收盘调仓'])
Z(z[549])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'execution']],[1,'live']],[1,'sel'],[1,'']]])
Z([3,'live'])
Z([3,'盘中实时'])
Z([[2,'==='],[[7],[3,'execution']],[1,'live']])
Z([3,'liveProbe'])
Z(z[39])
Z(z[100])
Z([a,z[160][1],[[2,'?:'],[[7],[3,'linkOK']],[1,'active'],[1,'pending']]])
Z(z[483])
Z([3,'probe'])
Z(z[25])
Z([a,[[2,'?:'],[[7],[3,'probing']],[1,'检查中…'],[1,'检查连接']]])
Z([a,z[478][1],[[2,'?:'],[[7],[3,'linkOK']],[1,''],[1,'warn']]])
Z([a,[[2,'||'],[[7],[3,'probed']],[1,'请在电脑上启动并登录 OpenD']]])
Z(z[93])
Z([3,'按收盘日线自动买卖和止损。启用后不再逐笔确认，两端均可关闭。'])
Z([[2,'!'],[[6],[[7],[3,'auto']],[3,'enabled']]])
Z(z[60])
Z(z[61])
Z(z[194])
Z([[7],[3,'options']])
Z([3,'key'])
Z([3,'autoPick'])
Z([3,'strategyItem row hair'])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([a,[3,'strategyTag '],z[75][2]])
Z([a,z[236][1]])
Z(z[70])
Z(z[161])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z(z[211])
Z([a,[[6],[[7],[3,'item']],[3,'caption']]])
Z([a,[3,'check '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'autoStrategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]],[1,'checked'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'autoStrategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]])
Z([3,'checkMark'])
Z(z[557])
Z([3,'section pad liveRisk'])
Z(z[39])
Z(z[71])
Z(z[487])
Z(z[245])
Z([3,'止盈止损随报价检查'])
Z(z[303])
Z([[7],[3,'minutesList']])
Z(z[443])
Z([3,'minutePick'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'minutes']],[[7],[3,'item']]],[1,'sel'],[1,'']]])
Z(z[384])
Z([a,[[7],[3,'item']],z[489][3]])
Z(z[498])
Z([[7],[3,'riskFields']])
Z(z[178])
Z(z[70])
Z([a,z[182][1]])
Z([3,'row riskBox'])
Z([a,[[6],[[7],[3,'item']],[1,1]],[3,'百分比']])
Z([3,'riskInput'])
Z([3,'grow num'])
Z(z[181])
Z([3,'6'])
Z(z[435])
Z([[6],[[7],[3,'risk']],[[6],[[7],[3,'item']],[1,0]]])
Z(z[502][3])
Z(z[93])
Z([3,'止盈止损按成本计算，移动止损跟踪持仓高点，填 0 关闭。'])
Z([3,'hint warn'])
Z([3,'管理全账户，包含手动持仓。开启后无需逐笔确认。'])
Z(z[88])
Z(z[39])
Z(z[71])
Z(z[513])
Z(z[245])
Z([3,'每日收盘检查止损'])
Z(z[303])
Z([[7],[3,'periods']])
Z(z[178])
Z([3,'frequency'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'interval']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[181])
Z([a,z[182][1]])
Z(z[619])
Z([3,'按全账户调仓，包括手动买入的持仓。手动策略的“只用现金”限制不适用于自动交易。'])
Z(z[480])
Z(z[60])
Z(z[61])
Z([3,'盘中监控'])
Z(z[245])
Z([3,'当地行情时间 · USD'])
Z([[2,'!'],[[6],[[6],[[7],[3,'auto']],[3,'rows']],[3,'length']]])
Z([3,'pad hint'])
Z([3,'等待有效报价。请保持电脑服务和富途 OpenD 在线。'])
Z([[6],[[7],[3,'auto']],[3,'rows']])
Z(z[66])
Z([3,'liveRow hair'])
Z(z[39])
Z(z[100])
Z(z[71])
Z([a,z[72][1]])
Z(z[336])
Z([a,[[6],[[7],[3,'item']],[3,'role']]])
Z([3,'num loud'])
Z([a,z[214][1]])
Z(z[39])
Z([a,[3,'tiny '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'eligible']],[1,'autoGreen'],[1,'premium']]])
Z([a,[[6],[[7],[3,'item']],[3,'state']]])
Z([3,'num tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z([[6],[[7],[3,'item']],[3,'qty']])
Z([3,'row riskGrid'])
Z(z[70])
Z([3,'持仓股数'])
Z(z[123])
Z([a,z[212][1]])
Z(z[70])
Z([3,'止盈价'])
Z(z[501])
Z([a,[[6],[[7],[3,'item']],[3,'target']]])
Z(z[70])
Z([3,'生效止损价'])
Z(z[505])
Z([a,[[6],[[7],[3,'item']],[3,'floor']]])
Z([[6],[[7],[3,'item']],[3,'stopType']])
Z(z[93])
Z([a,[[6],[[7],[3,'item']],[3,'stopType']]])
Z(z[88])
Z(z[71])
Z([a,[[6],[[7],[3,'autoStrategy']],[3,'title']],[3,' · 执行规则']])
Z([3,'hint description'])
Z([a,[[6],[[7],[3,'autoStrategy']],[3,'detail']]])
Z(z[557])
Z(z[93])
Z([3,'日线选股，仅在连续交易时段模拟成交。入选标的回到昨收及以上才增持，止盈止损退出后当天不自动买回。请保持本地服务与 OpenD 在线。休市、停牌、无权限、行情过期或断线时无法执行止损，恢复后自动继续，成交价可能偏离触发线。'])
Z(z[93])
Z([3,'保持电脑和本地服务运行。每个美股交易日 16:20（美东）起检查收盘，先卖后买。数据不足时暂缓，服务重启后按原设置继续。'])
Z([[6],[[6],[[7],[3,'auto']],[3,'history']],[3,'length']])
Z(z[60])
Z(z[61])
Z([3,'运行记录'])
Z(z[336])
Z([3,'最近 12 条 · 北京时间'])
Z([[6],[[7],[3,'auto']],[3,'history']])
Z(z[575])
Z([3,'autoLog hair'])
Z(z[39])
Z(z[71])
Z([a,z[236][1]])
Z([3,'tiny muted num'])
Z([a,z[242][1]])
Z([a,[3,'small '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'label']],[1,'暂缓执行']],[1,'warn'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'message']]])
Z(z[336])
Z([a,z[583][1],z[249][2],z[246][1],[[2,'?:'],[[6],[[7],[3,'item']],[3,'day']],[[2,'+'],[1,' · '],[[6],[[7],[3,'item']],[3,'day']]],[1,'']]])
Z([3,'note'])
Z([[6],[[7],[3,'item']],[3,'notes']])
Z(z[443])
Z(z[336])
Z([a,[[7],[3,'note']]])
Z(z[462])
Z(z[475])
Z([3,'autoStop'])
Z([a,[3,'act grow autoStop '],[[2,'?:'],[[7],[3,'sending']],[1,'disabled'],[1,'']]])
Z([3,'关闭自动交易'])
Z([3,'autoStart'])
Z([a,z[464][1],[[2,'?:'],[[2,'||'],[[7],[3,'sending']],[[7],[3,'offline']]],[1,'disabled'],[1,'']]])
Z([3,'开启自动交易'])
Z([[2,'==='],[[7],[3,'place']],[1,'strategy']])
Z(z[291])
Z(z[39])
Z(z[161])
Z([3,'资金范围'])
Z(z[133])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'cash']],[[6],[[7],[3,'a']],[3,'available']],[[6],[[7],[3,'a']],[3,'nav']]]])
Z(z[303])
Z([3,'scope'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'cash']],[1,'sel'],[1,'']]])
Z([3,'cash'])
Z([3,'只用现金'])
Z(z[727])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'sel'],[1,'']]])
Z([3,'all'])
Z([3,'全账户调仓'])
Z([a,[3,'scopeNote '],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'warn'],[1,'muted']]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'按总资产重配，将列出需要卖出的持仓，含手动买入的证券。'],[1,'仅使用可用现金增持，不卖出现有持仓。']]])
Z(z[60])
Z(z[61])
Z([3,'选择量化策略'])
Z(z[574])
Z(z[575])
Z([3,'strategyPick'])
Z(z[577])
Z(z[578])
Z([a,z[579][1],z[75][2]])
Z([a,z[236][1]])
Z(z[70])
Z(z[161])
Z([a,z[583][1]])
Z(z[211])
Z([a,z[585][1]])
Z([a,z[586][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'strategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]],[1,'checked'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'strategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]])
Z(z[588])
Z(z[88])
Z(z[71])
Z([a,z[156][1],z[680][2]])
Z(z[681])
Z([a,[[6],[[7],[3,'strategy']],[3,'detail']]])
Z(z[93])
Z([3,'手动执行前需要确认，每笔增持至少 $1。策略和资金范围会同步到 Web。'])
Z(z[157])
Z(z[158])
Z(z[71])
Z(z[162])
Z(z[25])
Z([3,'设置自动调仓和止损 ›'])
Z(z[462])
Z(z[463])
Z([a,z[464][1],z[714][2]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'策略计算中…'],[1,'生成调仓清单']]])
Z([[2,'==='],[[7],[3,'place']],[1,'review']])
Z(z[291])
Z(z[39])
Z(z[40])
Z([a,[[6],[[7],[3,'review']],[3,'source']]])
Z(z[63])
Z([a,[3,'卖出 '],[[6],[[7],[3,'review']],[3,'sells']],[3,'　买入 '],[[6],[[7],[3,'review']],[3,'buys']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'review']],[3,'targets']],[3,'length']],[[2,'!=='],[[6],[[7],[3,'review']],[3,'source']],[1,'手动交易']]])
Z([a,z[478][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'warn'],[1,'']]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'全账户调仓 · 包含手动持仓'],[1,'只用现金 · 保留现有持仓']]])
Z([3,'row beforeAfter'])
Z(z[70])
Z(z[113])
Z([3,'交易前现金'])
Z(z[123])
Z([a,[[6],[[7],[3,'review']],[3,'start']]])
Z([3,'arrow'])
Z([3,'→'])
Z([3,'grow right'])
Z(z[113])
Z([3,'交易后现金'])
Z(z[123])
Z([a,[[6],[[7],[3,'review']],[3,'end']]])
Z(z[241])
Z([a,[3,'费用 '],[[6],[[7],[3,'review']],[3,'feesText']]])
Z([a,[3,'已计滑点 '],[[6],[[7],[3,'review']],[3,'slipText']]])
Z([[6],[[6],[[7],[3,'review']],[3,'orders']],[3,'length']])
Z(z[60])
Z(z[61])
Z([3,'模拟交易清单'])
Z(z[211])
Z([3,'先卖后买 · USD'])
Z([[6],[[7],[3,'review']],[3,'orders']])
Z(z[66])
Z([3,'pRow hair'])
Z(z[39])
Z(z[100])
Z([a,z[235][1],z[75][2]])
Z([a,z[236][1]])
Z(z[71])
Z([a,z[72][1]])
Z(z[123])
Z([a,z[243][2]])
Z([3,'between small subline'])
Z([a,z[212][1],z[252][2],[[6],[[7],[3,'item']],[3,'fill']]])
Z([a,z[796][1],[[6],[[7],[3,'item']],[3,'feeText']]])
Z(z[93])
Z([a,z[252][7],z[96][2],[[6],[[7],[3,'item']],[3,'referenceText']],z[249][2],z[249][3]])
Z([[6],[[6],[[7],[3,'review']],[3,'targets']],[3,'length']])
Z(z[88])
Z(z[71])
Z([3,'策略目标'])
Z([[6],[[7],[3,'review']],[3,'targets']])
Z(z[66])
Z(z[408])
Z(z[70])
Z([a,z[72][1]])
Z([3,'num priceCol right'])
Z([a,z[220][3]])
Z([3,'num valueCol right'])
Z([a,z[218][1]])
Z(z[93])
Z([3,'目标权重按所选资金范围计算，实际股数以清单为准。'])
Z([[6],[[6],[[7],[3,'review']],[3,'notes']],[3,'length']])
Z(z[88])
Z([[6],[[7],[3,'review']],[3,'notes']])
Z(z[443])
Z(z[93])
Z([a,z[602][1]])
Z(z[32])
Z([a,[[2,'?:'],[[6],[[7],[3,'review']],[3,'live']],[1,'采用富途实时价模拟，价格变化需重新预览。'],[1,'采用标注日期的收盘价模拟成交。']],[3,'确认仅改变模拟余额和持仓，不会向券商发出委托。']])
Z(z[462])
Z(z[5])
Z([3,'ghost'])
Z([3,'返回修改'])
Z(z[798])
Z([3,'confirm'])
Z([a,z[464][1],z[714][2]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'记账中…'],[1,'确认模拟成交']]])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_5);return __WXML_GLOBAL__.ops_cached.$gwx_5
}
function gz$gwx_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_6)return __WXML_GLOBAL__.ops_cached.$gwx_6
__WXML_GLOBAL__.ops_cached.$gwx_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'edit']],[1,'end'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([[7],[3,'edit']])
Z([3,'cancel'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2 grow'])
Z([a,[[2,'?:'],[[7],[3,'choosing']],[1,'选择持仓标的'],[1,'编辑台账']]])
Z([3,'h1 grow'])
Z([3,'组合'])
Z([3,'edit'])
Z([3,'row small link gap'])
Z([3,'smicon'])
Z([3,'/assets/edit.png'])
Z([3,'编辑台账'])
Z([[2,'||'],[[7],[3,'error']],[[7],[3,'issue']]])
Z([3,'warning'])
Z([a,[[2,'||'],[[7],[3,'error']],[[7],[3,'issue']]],[3,'　']])
Z([3,'settings'])
Z([3,'link'])
Z([3,'检查连接'])
Z([[2,'!'],[[7],[3,'edit']]])
Z([3,'practice'])
Z([3,'practice-door between'])
Z([3,'row gap2 grow'])
Z([3,'pd-unit num'])
Z([3,'$'])
Z([3,'grow'])
Z([3,'ink bold'])
Z([3,'模拟交易'])
Z([3,'muted tiny'])
Z([3,'股票与 ETF · 手动或量化 · 开户赠 $1,000'])
Z([3,'amber small row'])
Z([3,'进入 '])
Z(z[16])
Z([3,'/assets/forward.png'])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([3,'正在核算持仓…'])
Z(z[5])
Z([[7],[3,'choosing']])
Z([3,'panel pad'])
Z([3,'filter'])
Z([3,'field'])
Z([3,'筛选轮动池与防御标的'])
Z([3,'placeholder'])
Z([[7],[3,'query']])
Z([3,'panel'])
Z([[7],[3,'candidates']])
Z([3,'symbol'])
Z([3,'add'])
Z([3,'option'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z(z[31])
Z([3,'ink bold clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'ticker'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'p']]])
Z(z[8])
Z([3,'/assets/add.png'])
Z([[2,'!'],[[6],[[7],[3,'candidates']],[3,'length']]])
Z([3,'empty'])
Z([3,'没有可添加的标的。仅自选的 ETF 需要先纳入轮动池。'])
Z(z[51])
Z(z[55])
Z([3,'可用现金'])
Z([3,'muted small'])
Z([3,'CNY'])
Z([3,'update'])
Z([3,'grow field right'])
Z([3,'cash'])
Z([3,'0.00'])
Z([3,'digit'])
Z([[7],[3,'cash']])
Z([3,'choose'])
Z([3,'option link'])
Z(z[8])
Z([3,'/assets/plus.png'])
Z(z[31])
Z([3,'新增持仓'])
Z([3,'›'])
Z([[6],[[7],[3,'items']],[3,'length']])
Z([3,'section'])
Z([3,'lineup row gap hair label'])
Z(z[31])
Z([3,'标的'])
Z([3,'qty right'])
Z([3,'份额'])
Z([3,'cost right'])
Z([3,'均价 / CNY'])
Z([3,'delete'])
Z([[7],[3,'items']])
Z(z[53])
Z([3,'row lineup gap hair'])
Z(z[31])
Z([3,'clip small bold'])
Z([a,z[59][1]])
Z(z[60])
Z([a,z[61][1]])
Z(z[74])
Z([3,'field qty right'])
Z([a,[3,'items['],[[7],[3,'index']],[3,'].shares']])
Z([3,'份额'])
Z(z[78])
Z([[6],[[7],[3,'item']],[3,'shares']])
Z(z[74])
Z([3,'field cost right'])
Z([a,z[107][1],z[107][2],[3,'].cost']])
Z([3,'成本'])
Z(z[78])
Z([[6],[[7],[3,'item']],[3,'cost']])
Z([3,'remove'])
Z([3,'delete center'])
Z(z[56])
Z(z[16])
Z([3,'/assets/close.png'])
Z(z[41])
Z([3,'均价按人民币填写。试算不会改动台账，保存后持仓和现金同步到当前账户。'])
Z([3,'sticky-actions'])
Z([3,'submit'])
Z([3,'ghost grow'])
Z([3,'preview'])
Z([3,'试算调仓'])
Z(z[125])
Z([3,'act grow'])
Z([3,'save'])
Z([a,[[2,'?:'],[[7],[3,'saving']],[1,'处理中…'],[1,'保存台账']]])
Z([[6],[[7],[3,'a']],[3,'equity']])
Z([[7],[3,'demo']])
Z([3,'warning between'])
Z([3,'试算草稿 · 未写入台账'])
Z(z[6])
Z(z[23])
Z([3,'退出试算'])
Z([3,'panel pad overview'])
Z([3,'between small muted'])
Z([a,[[2,'?:'],[[7],[3,'demo']],[1,'试算资产'],[1,'总资产']],[3,' (CNY)']])
Z([a,[3,'日线估值 '],[[7],[3,'date']]])
Z([3,'num numlarge ink'])
Z([a,[[6],[[7],[3,'a']],[3,'equity']]])
Z([3,'row gap small'])
Z([3,'muted'])
Z([3,'浮动盈亏'])
Z([a,[3,'num '],[[6],[[7],[3,'a']],[3,'side']]])
Z([a,[[6],[[7],[3,'a']],[3,'profit']]])
Z([a,z[149][1],z[149][2]])
Z([a,[[6],[[7],[3,'a']],[3,'pct']]])
Z([3,'row amounts'])
Z(z[31])
Z([3,'label'])
Z([3,'证券市值'])
Z(z[62])
Z([a,[[6],[[7],[3,'a']],[3,'amount']]])
Z(z[31])
Z(z[155])
Z(z[71])
Z(z[62])
Z([a,[[6],[[7],[3,'a']],[3,'cash']]])
Z(z[14])
Z([3,'ghost compact'])
Z([a,[[2,'?:'],[[7],[3,'demo']],[1,'继续编辑'],[1,'台账试算']]])
Z([[6],[[7],[3,'a']],[3,'missing']])
Z(z[20])
Z([a,[3,'缺少价格，估值不完整　'],[[6],[[7],[3,'a']],[3,'missing']]])
Z(z[88])
Z([3,'tabs hair'])
Z([[7],[3,'tabs']])
Z([3,'0'])
Z([3,'tab'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[2,'==='],[[7],[3,'tab']],[1,'positions']])
Z([3,'row porthead label hair'])
Z(z[31])
Z([3,'名称 / 份额'])
Z([3,'cashcol right'])
Z([3,'现价 / 成本'])
Z(z[182])
Z([3,'市值 / 仓位'])
Z(z[182])
Z([3,'盈亏 / 比例'])
Z([[6],[[7],[3,'a']],[3,'positions']])
Z(z[53])
Z([3,'open'])
Z([3,'row portrow hair tap'])
Z(z[56])
Z(z[31])
Z([3,'clip ink bold'])
Z([a,z[59][1]])
Z(z[60])
Z([a,[[6],[[7],[3,'item']],[3,'shares']]])
Z(z[182])
Z(z[62])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z(z[72])
Z([a,[[6],[[7],[3,'item']],[3,'cost']]])
Z(z[182])
Z(z[62])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z(z[72])
Z([a,[[6],[[7],[3,'item']],[3,'weight']]])
Z([a,[3,'cashcol right '],[[6],[[7],[3,'item']],[3,'side']]])
Z(z[62])
Z([a,[[6],[[7],[3,'item']],[3,'pnl']]])
Z([3,'small'])
Z([a,[[6],[[7],[3,'item']],[3,'pct']]])
Z([[2,'!'],[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z(z[67])
Z([3,'empty-icon'])
Z([3,'/assets/portfolio.png'])
Z([3,'strong'])
Z([3,'暂无持仓'])
Z([3,'录入持仓或可用现金，查看调仓清单。'])
Z(z[14])
Z([3,'act compact'])
Z([3,'录入台账'])
Z([[2,'==='],[[7],[3,'tab']],[1,'orders']])
Z([3,'row pad hair totals'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'预计卖出']],[[6],[[7],[3,'a']],[3,'sells']]]]],[[4],[[5],[[5],[1,'预计买入']],[[6],[[7],[3,'a']],[3,'buys']]]]],[[4],[[5],[[5],[1,'预计余款']],[[6],[[7],[3,'a']],[3,'balance']]]]]])
Z(z[173])
Z(z[31])
Z(z[155])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z([3,'num clip'])
Z([a,z[177][1]])
Z([3,'row porthead hair label'])
Z(z[31])
Z([3,'操作 / 标的'])
Z(z[182])
Z([3,'目标'])
Z(z[182])
Z([3,'建议份额'])
Z(z[182])
Z([3,'金额'])
Z([[6],[[7],[3,'a']],[3,'orders']])
Z([3,'id'])
Z(z[190])
Z([3,'hair portrow tap'])
Z(z[56])
Z([3,'row'])
Z([3,'grow row gap'])
Z([a,[3,'orderflag '],z[208][2]])
Z([a,[[6],[[7],[3,'item']],[3,'type']]])
Z(z[31])
Z([3,'bold clip'])
Z([a,z[59][1]])
Z(z[60])
Z([a,z[61][1]])
Z([3,'cashcol right num'])
Z([a,z[212][1]])
Z([a,[3,'cashcol right num '],z[208][2]])
Z([a,z[197][1]])
Z(z[255])
Z([a,[[6],[[7],[3,'item']],[3,'amount']]])
Z([[6],[[7],[3,'item']],[3,'why']])
Z([3,'tiny muted note'])
Z([a,[[6],[[7],[3,'item']],[3,'why']]])
Z([[2,'!'],[[6],[[6],[[7],[3,'a']],[3,'orders']],[3,'length']]])
Z(z[67])
Z([3,'当前无调仓项目'])
Z(z[41])
Z([a,[3,'先卖后买 · 金额单位 CNY · 调仓阈值 '],[[6],[[7],[3,'a']],[3,'threshold']],[3,'。仅计算建议份数，不会向券商发送委托。']])
Z([3,'strip row'])
Z([[6],[[7],[3,'a']],[3,'targets']])
Z(z[53])
Z([3,'piece'])
Z([a,[3,'background:'],[[6],[[7],[3,'item']],[3,'color']],[3,';width:'],[[6],[[7],[3,'item']],[3,'size']],[3,'%']])
Z(z[270])
Z(z[53])
Z(z[190])
Z(z[55])
Z(z[56])
Z([3,'dot'])
Z([a,z[273][1],z[273][2]])
Z([3,'grow clip'])
Z([a,z[59][1]])
Z(z[62])
Z([a,z[63][1]])
Z([3,'num right target'])
Z([a,[[6],[[7],[3,'item']],[3,'amt']]])
Z([[6],[[7],[3,'a']],[3,'forced']])
Z(z[20])
Z([a,[3,'强制卖出　'],[[6],[[7],[3,'a']],[3,'forced']]])
Z([[6],[[7],[3,'a']],[3,'blocked']])
Z(z[41])
Z([a,[3,'QDII 溢价超限或数据缺失，暂停买入　'],[[6],[[7],[3,'a']],[3,'blocked']]])
Z([3,'research'])
Z([3,'section option'])
Z(z[8])
Z([3,'/assets/signal.png'])
Z(z[31])
Z([3,'查看轮动信号'])
Z(z[16])
Z(z[39])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_6);return __WXML_GLOBAL__.ops_cached.$gwx_6
}
function gz$gwx_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_7)return __WXML_GLOBAL__.ops_cached.$gwx_7
__WXML_GLOBAL__.ops_cached.$gwx_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'返回'])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'market'])
Z([3,'grow'])
Z([3,'h2 clip'])
Z([a,[[7],[3,'title']]])
Z([3,'tiny muted clip'])
Z([a,[[6],[[7],[3,'quote']],[3,'symbol']],[3,'  '],[[6],[[7],[3,'quote']],[3,'venue']]])
Z([3,'上一只'])
Z([3,'step'])
Z([3,'tool arrowbtn'])
Z([3,'-1'])
Z([3,'smicon'])
Z(z[9])
Z([3,'下一只'])
Z(z[17])
Z(z[18])
Z([3,'1'])
Z(z[20])
Z([3,'/assets/forward.png'])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'读取行情…'])
Z([[7],[3,'error']])
Z(z[29])
Z([a,[[7],[3,'error']]])
Z([3,'settings'])
Z([3,'ghost compact'])
Z([3,'连接设置'])
Z([3,'panel head'])
Z([3,'row between'])
Z([a,[3,'headline '],[[6],[[7],[3,'quote']],[3,'side']]])
Z([3,'row'])
Z([3,'num q-price'])
Z([a,[[6],[[7],[3,'quote']],[3,'last']]])
Z([3,'q-ccy'])
Z([a,[[6],[[7],[3,'quote']],[3,'unit']]])
Z([3,'row num q-move'])
Z([a,[[6],[[7],[3,'quote']],[3,'diff']]])
Z([a,[[6],[[7],[3,'quote']],[3,'percent']]])
Z([3,'fast'])
Z([[6],[[7],[3,'quote']],[3,'values']])
Z([3,'label'])
Z([3,'between'])
Z([3,'muted'])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([a,[3,'num '],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'between q-asof'])
Z([3,'clip'])
Z([a,[[6],[[7],[3,'quote']],[3,'source']],[3,'　'],[[6],[[7],[3,'quote']],[3,'time']]])
Z(z[34])
Z([3,'row gap'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[7],[3,'status']]])
Z([3,'panel candles'])
Z([3,'tabs cycle hair'])
Z([[7],[3,'periods']])
Z([3,'0'])
Z([3,'cycleTap'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'cycle']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([3,'more'])
Z([a,z[68][1],[[2,'?:'],[[7],[3,'moreActive']],[1,'sel'],[1,'']]])
Z([a,[[7],[3,'more']]])
Z([3,'tiny'])
Z([3,'▾'])
Z([3,'between legend'])
Z([[2,'!'],[[7],[3,'reading']]])
Z([3,'row gap grow'])
Z([[7],[3,'legend']])
Z([3,'text'])
Z([a,[3,'color:'],[[6],[[7],[3,'item']],[3,'color']]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'reading'])
Z([a,[[7],[3,'reading']]])
Z([3,'调整图表高度'])
Z([3,'expand'])
Z([3,'tool expand'])
Z(z[20])
Z([3,'/assets/expand.png'])
Z([a,[3,'chart-wrap '],[[2,'?:'],[[7],[3,'expanded']],[1,'tall'],[1,'']]])
Z([3,'touchEnd'])
Z(z[91])
Z([3,'touchStart'])
Z([3,'touchMove'])
Z([3,'chart'])
Z([3,'quotation'])
Z([3,'2d'])
Z([[2,'||'],[[7],[3,'chartStatus']],[[7],[3,'chartError']]])
Z([3,'chart-wait center'])
Z([a,[[2,'||'],[[7],[3,'chartStatus']],[[7],[3,'chartError']]]])
Z([[2,'||'],[[7],[3,'chartError']],[[2,'==='],[[7],[3,'chartStatus']],[1,'等待 OpenD 返回行情']]])
Z([3,'retry'])
Z(z[35])
Z([a,[[2,'?:'],[[7],[3,'chartError']],[1,'重试'],[1,'查看历史分钟']]])
Z([3,'chart-control between'])
Z([a,[3,'row source grow '],[[2,'?:'],[[2,'==='],[[7],[3,'src']],[1,'history']],[1,'warn'],[1,'muted']]])
Z(z[57])
Z([a,[[7],[3,'chartNote']]])
Z([3,'stamp'])
Z([a,[[7],[3,'stamp']]])
Z([[2,'!=='],[[7],[3,'cycle']],[1,'rt']])
Z([3,'row tune'])
Z([a,[3,'clip '],[[2,'?:'],[[7],[3,'stopNow']],[1,'amber'],[1,'muted']]])
Z([a,[[2,'||'],[[7],[3,'stopNow']],[[7],[3,'zoom']]]])
Z(z[111])
Z([3,'chart-control between indicators'])
Z([3,'toggleMA'])
Z([a,[3,'indicator '],[[2,'?:'],[[7],[3,'ma']],[1,'amber'],[1,'muted']]])
Z([3,'MA'])
Z([3,'toggleBoll'])
Z([a,z[118][1],[[2,'?:'],[[7],[3,'boll']],[1,'amber'],[1,'muted']]])
Z([3,'BOLL'])
Z([[2,'==='],[[7],[3,'cycle']],[1,'D']])
Z([3,'toggleStop'])
Z([a,z[118][1],[[2,'?:'],[[7],[3,'stop']],[1,'amber'],[1,'muted']]])
Z([3,'止损'])
Z([3,'separator'])
Z([3,'oscillator'])
Z([a,z[118][1],[[2,'?:'],[[2,'!'],[[7],[3,'osc']]],[1,'amber'],[1,'muted']]])
Z([3,'VOL'])
Z([3,'VOL'])
Z(z[128])
Z([a,z[118][1],[[2,'?:'],[[7],[3,'osc']],[1,'amber'],[1,'muted']]])
Z([3,'MACD'])
Z([3,'MACD'])
Z(z[40])
Z([3,'scale'])
Z([3,'ratio'])
Z([3,'1.3'])
Z([3,'−'])
Z(z[137])
Z(z[138])
Z([3,'0.75'])
Z([3,'＋'])
Z([3,'section lower'])
Z([3,'tabs hair subtabs'])
Z([[7],[3,'tabs']])
Z(z[66])
Z([3,'tab'])
Z([a,z[68][1],[[2,'?:'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[69])
Z([a,z[70][1]])
Z(z[11])
Z(z[34])
Z([3,'tiny muted'])
Z([3,'行情权限 ›'])
Z([[2,'==='],[[7],[3,'tab']],[1,'book']])
Z([[6],[[7],[3,'level']],[3,'ready']])
Z([3,'depth-top'])
Z([3,'between small'])
Z([3,'rise'])
Z([a,[3,'买盘 '],[[6],[[7],[3,'level']],[3,'pct']]])
Z(z[155])
Z([a,[[6],[[7],[3,'level']],[3,'count']],[3,' 档 · 份']])
Z([3,'fall'])
Z([a,[[6],[[7],[3,'level']],[3,'inverse']],[3,' 卖盘']])
Z([3,'compare'])
Z([a,[3,'width:'],[[6],[[7],[3,'level']],[3,'ratio']],[3,'%']])
Z([3,'depth-state between'])
Z(z[60])
Z([a,z[61][1],z[61][2]])
Z([a,[[2,'||'],[[7],[3,'issueBook']],[[2,'?:'],[[7],[3,'connected']],[1,'等待买卖盘数据'],[[7],[3,'status']]]]])
Z(z[34])
Z([3,'link'])
Z([3,'连接说明 ›'])
Z([3,'book'])
Z([[6],[[7],[3,'level']],[3,'rows']])
Z([3,'id'])
Z([3,'between row-book'])
Z([3,'row bid'])
Z([3,'shade'])
Z([a,z[168][1],[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'width']],z[168][3]])
Z([3,'tier'])
Z([a,[3,'买'],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'num rise grow'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'p']]])
Z([3,'num'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'v']]])
Z([3,'row ask'])
Z(z[181])
Z([a,z[168][1],[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'width']],z[168][3]])
Z(z[183])
Z([a,[3,'卖'],z[184][2]])
Z([3,'num fall grow'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'p']]])
Z(z[187])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'v']]])
Z([3,'caption'])
Z([a,[[2,'?:'],[[6],[[7],[3,'level']],[3,'ready']],[[2,'+'],[[2,'||'],[[6],[[7],[3,'level']],[3,'time']],[1,'时间以行情源为准']],[1,'　委托量按份显示']],[1,'仅展示富途实际返回的档位，空缺以 — 表示。']]])
Z([[2,'==='],[[7],[3,'tab']],[1,'ticks']])
Z([3,'between tick-head'])
Z([3,'muted tiny'])
Z([a,[[2,'?:'],[[6],[[7],[3,'ticks']],[3,'length']],[[2,'+'],[[2,'+'],[1,'最近 '],[[6],[[7],[3,'ticks']],[3,'length']]],[1,' 笔']],[1,'成交方向']]])
Z([3,'seg'])
Z([[7],[3,'filters']])
Z(z[66])
Z([3,'filter'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[1,0]],[[7],[3,'dir']]],[1,'sel'],[1,'']]])
Z(z[69])
Z([a,z[70][1]])
Z([3,'trades muted hair'])
Z([3,'当地时间'])
Z([3,'成交价'])
Z([3,'成交量'])
Z([3,'方向'])
Z([[7],[3,'ticks']])
Z([3,'seq'])
Z([3,'trades num'])
Z(z[52])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z(z[54][2])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([a,[[6],[[7],[3,'item']],[3,'volume']]])
Z(z[54][2])
Z([a,z[53][1]])
Z([[2,'!'],[[6],[[7],[3,'ticks']],[3,'length']]])
Z(z[29])
Z([3,'h2'])
Z([a,[[2,'||'],[[7],[3,'issueTape']],[[2,'?:'],[[7],[3,'connected']],[1,'暂无匹配成交'],[[7],[3,'status']]]]])
Z([3,'需要富途逐笔行情权限'])
Z(z[34])
Z(z[35])
Z([3,'查看连接'])
Z(z[198])
Z([a,[[6],[[6],[[7],[3,'ticks']],[1,0]],[3,'day']],[3,' · 交易所当地时间，主动买卖方向以行情源为准。']])
Z([3,'pad'])
Z(z[51])
Z(z[228])
Z([a,[[6],[[7],[3,'signal']],[3,'status']]])
Z([3,'num link'])
Z([a,[3,'排名 '],[[6],[[7],[3,'signal']],[3,'rank']]])
Z([3,'hint signal-reason'])
Z([a,[[6],[[7],[3,'signal']],[3,'reason']]])
Z([3,'signal-grid'])
Z([[6],[[7],[3,'signal']],[3,'lines']])
Z([3,'k'])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'k']]])
Z(z[187])
Z([a,[[6],[[7],[3,'item']],[3,'v']]])
Z([3,'hint'])
Z([a,[[7],[3,'days']],[3,' · 人民币日线策略，盘中报价不参与轮动。']])
Z([3,'footspace'])
Z([3,'height:100rpx'])
Z([3,'sticky-actions bottom-options'])
Z([3,'star'])
Z([3,'option-link'])
Z(z[8])
Z([[2,'?:'],[[7],[3,'star']],[1,'/assets/watch-on.png'],[1,'/assets/watch.png']])
Z([a,[[2,'?:'],[[7],[3,'star']],[1,'已星标'],[1,'星标']]])
Z([3,'groups'])
Z(z[257])
Z(z[8])
Z([3,'/assets/folder.png'])
Z([3,'分组'])
Z([3,'analysis'])
Z(z[257])
Z(z[8])
Z([3,'/assets/chart.png'])
Z([3,'分析'])
Z([3,'practice'])
Z(z[257])
Z(z[8])
Z([3,'/assets/portfolio.png'])
Z([3,'模拟交易'])
Z([[2,'!'],[[7],[3,'isDefense']]])
Z([3,'configure'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'watchOnly']],[1,'纳入轮动池'],[1,'轮动设置']]])
Z(z[10])
Z([3,'ghost grow'])
Z([3,'全球市场'])
})(__WXML_GLOBAL__.ops_cached.$gwx_7);return __WXML_GLOBAL__.ops_cached.$gwx_7
}
function gz$gwx_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_8)return __WXML_GLOBAL__.ops_cached.$gwx_8
__WXML_GLOBAL__.ops_cached.$gwx_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'h1 grow'])
Z([3,'研究'])
Z([3,'tiny muted'])
Z([a,[[7],[3,'day']]])
Z([3,'load'])
Z([3,'tool'])
Z([3,'smicon'])
Z([3,'/assets/refresh.png'])
Z([3,'tabs hair'])
Z([[7],[3,'modes']])
Z([3,'0'])
Z([3,'mode'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']],[3,'　']])
Z([3,'settings'])
Z([3,'link'])
Z([3,'检查连接'])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([3,'正在读取策略…'])
Z([[2,'==='],[[7],[3,'mode']],[1,'signal']])
Z([3,'practice'])
Z([3,'option panel'])
Z([3,'icon'])
Z([3,'/assets/portfolio-on.png'])
Z([3,'grow bold'])
Z([3,'用模拟资金运行策略'])
Z([3,'amber small'])
Z([3,'预览调仓'])
Z(z[11])
Z([3,'/assets/forward.png'])
Z([3,'panel'])
Z([3,'chead'])
Z([3,'目标配置'])
Z([3,'portfolio'])
Z([3,'link small'])
Z([3,'查看组合 ›'])
Z([3,'targets row'])
Z([[7],[3,'picks']])
Z([3,'symbol'])
Z([3,'open'])
Z([3,'target tap grow'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'small clip bold'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[3,'num '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'def']],[1,'muted'],[1,'rise']]])
Z([a,[[6],[[7],[3,'item']],[3,'weight']]])
Z(z[7])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'def']],[1,'防御 · '],[1,'']],[[6],[[7],[3,'item']],[3,'symbol']]])
Z(z[27])
Z([a,[3,'CNY 收盘信号 · '],[[7],[3,'holding']],[3,' 只持仓参与换仓缓冲']])
Z([3,'section'])
Z(z[41])
Z([3,'动量排名'])
Z([3,'small muted'])
Z([3,'含缓冲得分'])
Z([3,'rankline label hair row'])
Z([3,'grow'])
Z([3,'标的'])
Z([3,'val'])
Z([3,'得分'])
Z(z[68])
Z([a,[[7],[3,'ma']],[3,' 偏离']])
Z([3,'status right'])
Z([3,'状态'])
Z([[7],[3,'rows']])
Z(z[48])
Z([3,'hair'])
Z([3,'toggle'])
Z([3,'rankline linebody row tap'])
Z(z[51])
Z([a,[3,'id num '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'item']],[3,'id']],[1,4]],[1,'amber'],[1,'muted']]])
Z([a,[[6],[[7],[3,'item']],[3,'id']]])
Z(z[66])
Z([3,'bold clip ink'])
Z([a,z[53][1]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([a,z[57][2]])
Z([a,[3,'val num '],[[6],[[7],[3,'item']],[3,'tone']]])
Z([a,[[6],[[7],[3,'item']],[3,'score']]])
Z([3,'val num'])
Z([a,[[6],[[7],[3,'item']],[3,'ma']]])
Z(z[72])
Z([a,[3,'labelstat '],[[6],[[7],[3,'item']],[3,'style']]])
Z([a,[[6],[[7],[3,'item']],[3,'status']]])
Z([[2,'==='],[[7],[3,'active']],[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'explain'])
Z([3,'between'])
Z([a,[[6],[[7],[3,'item']],[3,'reason']]])
Z(z[49])
Z(z[24])
Z(z[51])
Z([3,'报价 ›'])
Z([3,'row details'])
Z(z[66])
Z(z[7])
Z([3,'止损 ¥'])
Z([a,[[6],[[7],[3,'item']],[3,'stop']]])
Z(z[66])
Z(z[7])
Z([3,'年化波动'])
Z([a,[[6],[[7],[3,'item']],[3,'vol']]])
Z(z[66])
Z(z[7])
Z([3,'溢价'])
Z([a,[[6],[[7],[3,'item']],[3,'premium']]])
Z(z[66])
Z(z[7])
Z([3,'目标'])
Z([a,z[55][1]])
Z([[2,'!'],[[6],[[7],[3,'rows']],[3,'length']]])
Z(z[27])
Z([3,'暂无信号，请先在「我的」同步日线与汇率。'])
Z(z[27])
Z([3,'点一行展开止损价、波动率与诊断原因。缺少有效盘中估值的 QDII 暂停买入。'])
Z([[2,'==='],[[7],[3,'mode']],[1,'test']])
Z([3,'panel row filters'])
Z([3,'seg'])
Z([3,'frequency'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'freq']],[1,'W-FRI']],[1,'sel'],[1,'']]])
Z([3,'W-FRI'])
Z([3,'周频'])
Z(z[129])
Z([a,z[130][1],[[2,'?:'],[[2,'==='],[[7],[3,'freq']],[1,'ME']],[1,'sel'],[1,'']]])
Z([3,'ME'])
Z([3,'月频'])
Z(z[66])
Z([[7],[3,'choices']])
Z(z[15])
Z([3,'window'])
Z([a,[3,'frame '],[[2,'?:'],[[2,'==='],[[7],[3,'years']],[[6],[[7],[3,'item']],[1,0]]],[1,'amber bold'],[1,'']]])
Z(z[18])
Z([a,z[19][1]])
Z([[7],[3,'calculating']])
Z([3,'empty'])
Z([3,'正在按实际交易日回测…'])
Z([[7],[3,'testError']])
Z(z[145])
Z([a,[[7],[3,'testError']]])
Z([3,'run'])
Z([3,'ghost compact'])
Z([3,'重新计算'])
Z(z[40])
Z([3,'row stats'])
Z([[7],[3,'metrics']])
Z([3,'name'])
Z([3,'metric'])
Z([3,'label'])
Z([a,z[53][1]])
Z([a,z[54][1],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'x']]])
Z([3,'between titleline hair'])
Z([3,'bold ink'])
Z([3,'策略净值'])
Z(z[7])
Z([a,[[7],[3,'range']]])
Z([3,'readout small num'])
Z([a,[[7],[3,'readout']]])
Z([3,'reset'])
Z([3,'cursor'])
Z(z[170])
Z([3,'navcanvas'])
Z([1,true])
Z([3,'returns'])
Z([3,'2d'])
Z(z[60])
Z(z[41])
Z([3,'月度收益'])
Z(z[158])
Z([3,'单位 %　·　左右滑动'])
Z([3,'heat'])
Z(z[173])
Z([1,false])
Z([3,'matrix row label'])
Z([3,'year'])
Z([3,'年份'])
Z([[7],[3,'monthHeaders']])
Z([3,'*this'])
Z([3,'cell'])
Z([a,[[7],[3,'item']]])
Z([[7],[3,'months']])
Z(z[185])
Z([3,'matrix row'])
Z([3,'year muted'])
Z([a,[[6],[[7],[3,'item']],[3,'year']]])
Z([3,'v'])
Z([[6],[[7],[3,'item']],[3,'cells']])
Z([3,'i'])
Z([a,[3,'cell num '],[[2,'?:'],[[6],[[7],[3,'v']],[3,'valid']],[1,'ink'],[1,'muted']]])
Z([a,[3,'background:'],[[6],[[7],[3,'v']],[3,'bg']]])
Z([a,[[6],[[7],[3,'v']],[3,'txt']]])
Z(z[27])
Z([3,'收益包含换手费用。历史无逐日 IOPV 时跳过溢价判断。部分年份的全年值仅覆盖样本区间。'])
Z([[6],[[7],[3,'events']],[3,'length']])
Z(z[60])
Z([3,'chead hair'])
Z([3,'风险事件'])
Z(z[158])
Z([a,[3,'共 '],[[6],[[7],[3,'events']],[3,'length']],[3,' 次']])
Z([[7],[3,'events']])
Z([3,'d'])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,4]],[[7],[3,'showAll']]])
Z([3,'option small'])
Z([3,'muted'])
Z([a,[[6],[[7],[3,'item']],[3,'d']]])
Z(z[66])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([3,'num'])
Z([a,[3,'风险回撤 '],[[6],[[7],[3,'item']],[3,'p']]])
Z([[2,'>'],[[6],[[7],[3,'events']],[3,'length']],[1,4]])
Z([3,'more'])
Z([3,'center link toggle'])
Z([a,[[2,'?:'],[[7],[3,'showAll']],[1,'收起'],[1,'展开全部']]])
Z([[7],[3,'showParams']])
Z(z[40])
Z(z[206])
Z([3,'轮动参数'])
Z([3,'params'])
Z(z[44])
Z(z[169])
Z([3,'恢复默认'])
Z([[7],[3,'params']])
Z([3,'key'])
Z([3,'option'])
Z(z[66])
Z([a,z[53][1]])
Z([3,'changeParam'])
Z([3,'field right'])
Z([[7],[3,'index']])
Z([3,'width:162rpx'])
Z([3,'digit'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'unit']]])
Z(z[27])
Z([3,'保存后将同步到 Web 端。修改前请先关闭自动交易。'])
Z([[7],[3,'paramError']])
Z(z[21])
Z([a,[[7],[3,'paramError']]])
Z([3,'pad row gap'])
Z(z[228])
Z([3,'ghost'])
Z([3,'cancel'])
Z([3,'取消'])
Z([3,'saveParams'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'saving']],[1,'保存中…'],[1,'保存并同步']]])
Z(z[40])
Z(z[206])
Z(z[227])
Z(z[228])
Z(z[44])
Z([3,'edit'])
Z([3,'编辑参数'])
Z([[7],[3,'rules']])
Z(z[15])
Z(z[234])
Z(z[214])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z(z[218])
Z([a,z[19][1]])
Z(z[27])
Z([3,'回测按实际周末或月末交易日换仓，非调仓日也检查止损。冷静期结束后重设风控高点。当前信号只基于日线及本地持仓，不会向券商提交委托。'])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_8);return __WXML_GLOBAL__.ops_cached.$gwx_8
}
function gz$gwx_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_9)return __WXML_GLOBAL__.ops_cached.$gwx_9
__WXML_GLOBAL__.ops_cached.$gwx_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'h1 grow'])
Z([3,'我的'])
Z([3,'refresh'])
Z([3,'tool'])
Z([3,'icon'])
Z([3,'/assets/refresh.png'])
Z([3,'panel pad row gap2'])
Z([3,'logo'])
Z([3,'/assets/mark.png'])
Z([3,'grow'])
Z([3,'brand'])
Z([3,'Aegis Research'])
Z([3,'small muted'])
Z([a,[[2,'?:'],[[7],[3,'local']],[1,'本地测试账号'],[1,'微信账户']],[3,' '],[[7],[3,'number']]])
Z([3,'logout'])
Z([3,'ghost compact'])
Z([3,'mini'])
Z([3,'退出登录'])
Z([3,'practice'])
Z([3,'section option'])
Z(z[9])
Z([3,'/assets/portfolio-on.png'])
Z(z[14])
Z([3,'模拟交易'])
Z([3,'amber small'])
Z([3,'美元账户'])
Z([3,'smicon'])
Z([3,'/assets/forward.png'])
Z([3,'section'])
Z([3,'expand'])
Z([3,'option'])
Z(z[14])
Z([3,'行情网关'])
Z([3,'row gap small'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[2,'?:'],[[7],[3,'connected']],[1,'已连接'],[1,'未连接']]])
Z([[2,'!'],[[7],[3,'fixed']]])
Z(z[31])
Z([[2,'?:'],[[7],[3,'expanded']],[1,'/assets/down.png'],[1,'/assets/forward.png']])
Z([[2,'&&'],[[7],[3,'expanded']],[[2,'!'],[[7],[3,'fixed']]]])
Z([3,'pad hair'])
Z([3,'label'])
Z([3,'网关地址'])
Z([3,'input'])
Z([3,'field'])
Z([3,'url'])
Z([3,'160'])
Z([3,'https://…'])
Z([[7],[3,'url']])
Z(z[46])
Z([3,'网关配对密钥'])
Z(z[48])
Z(z[49])
Z([3,'key'])
Z([3,'128'])
Z([1,true])
Z([[2,'?:'],[[7],[3,'paired']],[1,'当前地址已保存密钥，留空沿用'],[1,'仅本机可留空，切勿输入券商密码']])
Z([3,'placeholder'])
Z([[7],[3,'key']])
Z([3,'row gap2'])
Z([[7],[3,'paired']])
Z([3,'forget'])
Z([3,'ghost'])
Z([3,'解除'])
Z([3,'pair'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'pairing']],[1,'连接中…'],[1,'连接并保存']]])
Z([3,'hint pair'])
Z([3,'手机登录请使用 HTTPS 网关。切换地址或调试配对密钥后，需要重新使用微信登录。'])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']]])
Z([3,'guide'])
Z(z[35])
Z(z[14])
Z([3,'富途行情'])
Z([3,'small row gap'])
Z([a,z[39][1],[[2,'?:'],[[6],[[7],[3,'opend']],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[6],[[7],[3,'opend']],[3,'detail']]])
Z(z[31])
Z([[2,'?:'],[[7],[3,'help']],[1,'/assets/down.png'],[1,'/assets/forward.png']])
Z([[7],[3,'help']])
Z([3,'pad desc hair'])
Z([3,'h2'])
Z([3,'连接富途 OpenD'])
Z([3,'1　电脑安装并登录官方 OpenD。仅在官方程序内输入富途账号与密码。'])
Z([a,[3,'2　让 OpenD 和电脑网关保持运行。网关只通过本机端口 '],[[6],[[7],[3,'opend']],[3,'port']],[3,' 读取行情。']])
Z([3,'3　回到自选或报价页自动重连。分时、分钟 K、盘口档数及逐笔取决于市场和账户 API 权限。'])
Z([3,'docs'])
Z([3,'link'])
Z([3,'复制 OpenD 官方说明地址'])
Z([3,'caption'])
Z([a,[[2,'?:'],[[6],[[7],[3,'opend']],[3,'connected']],[1,'行情时间与可用档数以富途返回为准。'],[1,'未收到富途行情时可回看本地日线和历史分钟行情，盘口及逐笔保持空白。']]])
Z(z[33])
Z(z[35])
Z(z[14])
Z([3,'涨跌颜色'])
Z([3,'seg'])
Z([3,'theme'])
Z([a,[3,'part '],[[2,'?:'],[[2,'!'],[[7],[3,'red']]],[1,'sel'],[1,'']]])
Z([3,'green'])
Z([3,'绿涨红跌'])
Z(z[103])
Z([a,z[104][1],[[2,'?:'],[[7],[3,'red']],[1,'sel'],[1,'']]])
Z([3,'red'])
Z([3,'红涨绿跌'])
Z([[7],[3,'storage']])
Z(z[33])
Z([3,'chead'])
Z([3,'本地数仓'])
Z(z[46])
Z([a,[3,'日线 '],[[7],[3,'today']]])
Z([3,'row counts hair'])
Z([[7],[3,'stats']])
Z([3,'1'])
Z([3,'count grow'])
Z([3,'num ink'])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z(z[46])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([3,'row pad gap2'])
Z([3,'job'])
Z([3,'ghost grow compact'])
Z([3,'premium'])
Z([a,[[2,'?:'],[[7],[3,'pricing']],[1,'刷新中…'],[1,'刷新 QDII 溢价']]])
Z(z[126])
Z([3,'act grow compact'])
Z([3,'sync'])
Z([a,[[2,'?:'],[[7],[3,'syncing']],[1,'同步中…'],[1,'增量同步']]])
Z([[7],[3,'work']])
Z([3,'id'])
Z([3,'task'])
Z([3,'between small'])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[3,' · '],[[6],[[7],[3,'item']],[3,'progress']]])
Z([3,'tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z([[6],[[7],[3,'item']],[3,'busy']])
Z([3,'hint'])
Z([a,[[6],[[7],[3,'item']],[3,'line']]])
Z([[6],[[7],[3,'item']],[3,'error']])
Z([3,'warn small'])
Z([a,[[6],[[7],[3,'item']],[3,'error']]])
Z([[7],[3,'warnings']])
Z([3,'*this'])
Z(z[75])
Z([a,[[7],[3,'item']]])
Z([3,'logs'])
Z(z[35])
Z([3,'更新记录'])
Z(z[31])
Z([[2,'?:'],[[7],[3,'logging']],[1,'/assets/down.png'],[1,'/assets/forward.png']])
Z([[7],[3,'logging']])
Z([3,'pad desc'])
Z(z[46])
Z([a,[[7],[3,'update']]])
Z([[7],[3,'log']])
Z([3,'index'])
Z([a,z[150][1]])
Z([[2,'&&'],[[7],[3,'storage']],[[6],[[7],[3,'fx']],[3,'length']]])
Z(z[33])
Z([3,'chead hair'])
Z([3,'折算汇率'])
Z(z[46])
Z([3,'本地历史'])
Z([[7],[3,'fx']])
Z(z[135])
Z(z[35])
Z([3,'grow bold'])
Z([a,z[138][1]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'rate']]])
Z(z[17])
Z([a,[[6],[[7],[3,'item']],[3,'day']]])
Z(z[19])
Z(z[24])
Z([3,'all'])
Z([3,'fall'])
Z([3,'退出所有设备'])
Z(z[17])
Z([3,'含已登录的 Web 端'])
Z([3,'caption center'])
Z([3,'Aegis Research  ·  仅限模拟交易'])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_9);return __WXML_GLOBAL__.ops_cached.$gwx_9
}
function gz$gwx_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_10)return __WXML_GLOBAL__.ops_cached.$gwx_10
__WXML_GLOBAL__.ops_cached.$gwx_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'h1'])
Z([3,'自选'])
Z([3,'grow'])
Z([3,'编辑自选'])
Z([3,'manage'])
Z([3,'tool'])
Z([3,'icon'])
Z([3,'/assets/edit.png'])
Z([3,'搜索全球 ETF'])
Z([3,'market'])
Z(z[10])
Z(z[11])
Z([3,'/assets/search.png'])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'正在读取自选…'])
Z([[7],[3,'error']])
Z(z[19])
Z([3,'strong'])
Z([3,'电脑网关暂不可用'])
Z([a,[[7],[3,'error']]])
Z([3,'row center gap2'])
Z([3,'retry'])
Z([3,'ghost compact'])
Z([3,'重试'])
Z([3,'settings'])
Z([3,'act compact'])
Z([3,'连接设置'])
Z([3,'scrollbar hair'])
Z([1,true])
Z(z[34])
Z([1,false])
Z([3,'tabs'])
Z([[7],[3,'groups']])
Z([3,'id'])
Z([3,'switchGroup'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'group']],[[6],[[7],[3,'item']],[3,'id']]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([[7],[3,'emptyStore']])
Z(z[30])
Z([3,'warning between'])
Z([3,'本地暂无日线和汇率'])
Z([3,'link'])
Z([3,'到「我的」增量同步 ›'])
Z([[6],[[7],[3,'header']],[3,'length']])
Z([3,'panel leaders'])
Z([[7],[3,'header']])
Z([3,'symbol'])
Z([3,'open'])
Z([3,'leader tap'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'clip leader-name'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([a,[3,'num main-price '],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([a,[3,'num small '],z[59][2]])
Z([a,[[6],[[7],[3,'item']],[3,'percent']]])
Z(z[30])
Z([3,'between feedline tap'])
Z([3,'row gap'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[7],[3,'live']]])
Z(z[65])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'connected']],[[2,'==='],[[7],[3,'mode']],[1,'native']]],[1,'绿点为富途报价'],[[2,'+'],[1,'日线 '],[[7],[3,'date']]]]])
Z([3,'arrow'])
Z([3,'/assets/forward.png'])
Z([3,'panel'])
Z([3,'row cols hair'])
Z([3,'colname'])
Z([3,'名称 / 代码 '])
Z([3,'num'])
Z([a,[[7],[3,'count']]])
Z([3,'coltrend'])
Z([3,'36 日'])
Z([3,'unit'])
Z([3,'colprice'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'native']],[1,'原币'],[1,'人民币']],[3,' ⇄']])
Z([3,'sort'])
Z([3,'colmove'])
Z([3,'涨跌幅 '])
Z([[2,'?:'],[[7],[3,'order']],[1,'amber'],[1,'']])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'order']],[1,1]],[1,'↓'],[[2,'?:'],[[2,'==='],[[7],[3,'order']],[[2,'-'],[1,1]]],[1,'↑'],[1,'⇅']]]])
Z([[7],[3,'rows']])
Z(z[53])
Z([3,'favorite'])
Z(z[54])
Z([3,'row quotes-row tap'])
Z(z[56])
Z(z[74])
Z([3,'clip stock'])
Z([a,z[58][1]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([3,'clip'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([[6],[[7],[3,'item']],[3,'star']])
Z([3,'star'])
Z([3,'/assets/watch-on.png'])
Z([[6],[[7],[3,'item']],[3,'live']])
Z([3,'dot ok'])
Z([3,'coltrend center'])
Z([a,[3,'spark '],[[6],[[7],[3,'item']],[3,'sparkSide']]])
Z([3,'base'])
Z([3,'seg'])
Z([[6],[[7],[3,'item']],[3,'spark']])
Z([3,'*this'])
Z([3,'line'])
Z([[7],[3,'seg']])
Z([a,[3,'colprice num '],z[59][2]])
Z([a,z[60][1]])
Z(z[84])
Z([a,[3,'bubble num '],z[59][2]])
Z([a,z[62][1]])
Z([[2,'!'],[[7],[3,'count']]])
Z(z[19])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'group']],[1,'fav']],[1,'长按自选行即可设为星标'],[1,'此分组暂无标的']]])
Z(z[14])
Z([3,'watch-add center gap tap'])
Z([3,'smicon'])
Z([3,'/assets/add.png'])
Z([3,'添加全球 ETF'])
Z([3,'caption center'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'cny']],[1,'人民币按日线汇率折算'],[1,'走势为最近 36 个交易日']],[3,'　·　长按设星标']])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_10);return __WXML_GLOBAL__.ops_cached.$gwx_10
}
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['pages/analysis/index.wxml','pages/auth/index.wxml','pages/groups/index.wxml','pages/market/index.wxml','pages/paper/index.wxml','pages/portfolio/index.wxml','pages/quote/index.wxml','pages/research/index.wxml','pages/settings/index.wxml','pages/watch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_1()
cs.push("pages/analysis/index.wxml:view:1:1")
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
cs.push("pages/analysis/index.wxml:view:2:4")
var oD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/analysis/index.wxml:view:2:76")
var fE=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/analysis/index.wxml:view:3:6")
var cF=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/analysis/index.wxml:image:3:49")
var hG=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(cF,hG)
cs.pop()
_(fE,cF)
cs.push("pages/analysis/index.wxml:view:3:100")
var oH=_n('view')
_rz(z,oH,'class',9,e,s,gg)
var cI=_oz(z,10,e,s,gg)
_(oH,cI)
cs.pop()
_(fE,oH)
cs.pop()
_(oD,fE)
cs.pop()
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
cs.push("pages/analysis/index.wxml:view:5:4")
cs.push("pages/analysis/index.wxml:view:5:4")
var oJ=_n('view')
_rz(z,oJ,'class',12,e,s,gg)
var lK=_oz(z,13,e,s,gg)
_(oJ,lK)
cs.pop()
_(xC,oJ)
cs.pop()
}
else if(_oz(z,14,e,s,gg)){xC.wxVkey=2
cs.push("pages/analysis/index.wxml:view:6:4")
cs.push("pages/analysis/index.wxml:view:6:4")
var aL=_n('view')
_rz(z,aL,'class',15,e,s,gg)
var tM=_oz(z,16,e,s,gg)
_(aL,tM)
cs.push("pages/analysis/index.wxml:view:6:53")
var eN=_n('view')
cs.push("pages/analysis/index.wxml:view:6:59")
var bO=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var oP=_oz(z,19,e,s,gg)
_(bO,oP)
cs.pop()
_(eN,bO)
cs.pop()
_(aL,eN)
cs.pop()
_(xC,aL)
cs.pop()
}
else{xC.wxVkey=3
cs.push("pages/analysis/index.wxml:block:7:4")
cs.push("pages/analysis/index.wxml:view:8:6")
var xQ=_n('view')
_rz(z,xQ,'class',20,e,s,gg)
cs.push("pages/analysis/index.wxml:view:9:8")
var oR=_n('view')
_rz(z,oR,'class',21,e,s,gg)
cs.push("pages/analysis/index.wxml:text:9:45")
var fS=_n('text')
_rz(z,fS,'class',22,e,s,gg)
var cT=_oz(z,23,e,s,gg)
_(fS,cT)
cs.pop()
_(oR,fS)
cs.push("pages/analysis/index.wxml:text:9:93")
var hU=_n('text')
_rz(z,hU,'class',24,e,s,gg)
var oV=_oz(z,25,e,s,gg)
_(hU,oV)
cs.pop()
_(oR,hU)
cs.push("pages/analysis/index.wxml:text:9:133")
var cW=_n('text')
_rz(z,cW,'class',26,e,s,gg)
var oX=_oz(z,27,e,s,gg)
_(cW,oX)
cs.pop()
_(oR,cW)
cs.pop()
_(xQ,oR)
cs.push("pages/analysis/index.wxml:view:10:8")
var lY=_n('view')
_rz(z,lY,'class',28,e,s,gg)
var aZ=_oz(z,29,e,s,gg)
_(lY,aZ)
cs.push("pages/analysis/index.wxml:text:10:43")
var t1=_n('text')
_rz(z,t1,'class',30,e,s,gg)
var e2=_oz(z,31,e,s,gg)
_(t1,e2)
cs.pop()
_(lY,t1)
cs.pop()
_(xQ,lY)
cs.push("pages/analysis/index.wxml:canvas:11:8")
var b3=_mz(z,'canvas',['bindtouchend',32,'bindtouchstart',1,'catchtouchmove',2,'class',3,'data-v',4,'disableScroll',5,'id',6,'type',7],[],e,s,gg)
cs.pop()
_(xQ,b3)
cs.push("pages/analysis/index.wxml:view:12:8")
var o4=_n('view')
_rz(z,o4,'class',40,e,s,gg)
var x5=_v()
_(o4,x5)
cs.push("pages/analysis/index.wxml:view:13:10")
var o6=function(c8,f7,h9,gg){
cs.push("pages/analysis/index.wxml:view:13:10")
var cAB=_mz(z,'view',['bindtap',43,'class',1,'data-v',2],[],c8,f7,gg)
cs.push("pages/analysis/index.wxml:view:13:136")
var oBB=_mz(z,'view',['class',46,'style',1],[],c8,f7,gg)
cs.pop()
_(cAB,oBB)
cs.push("pages/analysis/index.wxml:text:13:195")
var lCB=_n('text')
var aDB=_oz(z,48,c8,f7,gg)
_(lCB,aDB)
cs.pop()
_(cAB,lCB)
cs.push("pages/analysis/index.wxml:text:13:221")
var tEB=_n('text')
_rz(z,tEB,'class',49,c8,f7,gg)
var eFB=_oz(z,50,c8,f7,gg)
_(tEB,eFB)
cs.pop()
_(cAB,tEB)
cs.pop()
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,41,o6,e,s,gg,x5,'item','index','year')
cs.pop()
cs.pop()
_(xQ,o4)
cs.push("pages/analysis/index.wxml:view:15:8")
var bGB=_n('view')
_rz(z,bGB,'class',51,e,s,gg)
var oHB=_oz(z,52,e,s,gg)
_(bGB,oHB)
cs.pop()
_(xQ,bGB)
cs.pop()
_(xC,xQ)
cs.push("pages/analysis/index.wxml:view:17:6")
var xIB=_n('view')
_rz(z,xIB,'class',53,e,s,gg)
cs.push("pages/analysis/index.wxml:view:18:8")
var oJB=_n('view')
_rz(z,oJB,'class',54,e,s,gg)
var fKB=_oz(z,55,e,s,gg)
_(oJB,fKB)
cs.push("pages/analysis/index.wxml:view:18:46")
var cLB=_n('view')
_rz(z,cLB,'class',56,e,s,gg)
var hMB=_v()
_(cLB,hMB)
cs.push("pages/analysis/index.wxml:view:18:64")
var oNB=function(oPB,cOB,lQB,gg){
cs.push("pages/analysis/index.wxml:view:18:64")
var tSB=_mz(z,'view',['bindtap',59,'class',1,'data-v',2],[],oPB,cOB,gg)
var eTB=_oz(z,62,oPB,cOB,gg)
_(tSB,eTB)
cs.pop()
_(lQB,tSB)
return lQB
}
hMB.wxXCkey=2
_2z(z,57,oNB,e,s,gg,hMB,'item','index','*this')
cs.pop()
cs.pop()
_(oJB,cLB)
cs.pop()
_(xIB,oJB)
cs.push("pages/analysis/index.wxml:view:19:8")
var bUB=_n('view')
_rz(z,bUB,'class',63,e,s,gg)
cs.push("pages/analysis/index.wxml:text:19:43")
var oVB=_n('text')
var xWB=_oz(z,64,e,s,gg)
_(oVB,xWB)
cs.pop()
_(bUB,oVB)
cs.push("pages/analysis/index.wxml:text:19:84")
var oXB=_n('text')
var fYB=_oz(z,65,e,s,gg)
_(oXB,fYB)
cs.pop()
_(bUB,oXB)
cs.pop()
_(xIB,bUB)
cs.push("pages/analysis/index.wxml:canvas:20:8")
var cZB=_mz(z,'canvas',['bindtouchend',66,'bindtouchstart',1,'catchtouchmove',2,'class',3,'data-v',4,'disableScroll',5,'id',6,'type',7],[],e,s,gg)
cs.pop()
_(xIB,cZB)
cs.push("pages/analysis/index.wxml:view:21:8")
var h1B=_n('view')
_rz(z,h1B,'class',74,e,s,gg)
var o2B=_v()
_(h1B,o2B)
cs.push("pages/analysis/index.wxml:view:22:10")
var c3B=function(l5B,o4B,a6B,gg){
cs.push("pages/analysis/index.wxml:view:22:10")
var e8B=_n('view')
_rz(z,e8B,'class',77,l5B,o4B,gg)
cs.push("pages/analysis/index.wxml:view:22:68")
var b9B=_n('view')
_rz(z,b9B,'class',78,l5B,o4B,gg)
var o0B=_oz(z,79,l5B,o4B,gg)
_(b9B,o0B)
cs.pop()
_(e8B,b9B)
cs.push("pages/analysis/index.wxml:view:22:129")
var xAC=_n('view')
_rz(z,xAC,'class',80,l5B,o4B,gg)
var oBC=_oz(z,81,l5B,o4B,gg)
_(xAC,oBC)
cs.pop()
_(e8B,xAC)
cs.push("pages/analysis/index.wxml:view:22:168")
var fCC=_n('view')
_rz(z,fCC,'class',82,l5B,o4B,gg)
var cDC=_oz(z,83,l5B,o4B,gg)
_(fCC,cDC)
cs.pop()
_(e8B,fCC)
cs.pop()
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=2
_2z(z,75,c3B,e,s,gg,o2B,'item','index','k')
cs.pop()
cs.pop()
_(xIB,h1B)
cs.push("pages/analysis/index.wxml:view:24:8")
var hEC=_n('view')
_rz(z,hEC,'class',84,e,s,gg)
var oFC=_oz(z,85,e,s,gg)
_(hEC,oFC)
cs.pop()
_(xIB,hEC)
cs.pop()
_(xC,xIB)
cs.pop()
}
cs.push("pages/analysis/index.wxml:view:27:4")
var cGC=_n('view')
_rz(z,cGC,'class',86,e,s,gg)
cs.pop()
_(oB,cGC)
xC.wxXCkey=1
cs.pop()
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_2()
cs.push("pages/auth/index.wxml:view:1:1")
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
cs.push("pages/auth/index.wxml:view:2:4")
var eLC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/auth/index.wxml:view:3:6")
var bMC=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/auth/index.wxml:image:4:8")
var oNC=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
cs.pop()
_(bMC,oNC)
cs.push("pages/auth/index.wxml:view:4:56")
var xOC=_n('view')
_rz(z,xOC,'class',7,e,s,gg)
var oPC=_oz(z,8,e,s,gg)
_(xOC,oPC)
cs.pop()
_(bMC,xOC)
cs.pop()
_(eLC,bMC)
cs.pop()
_(lIC,eLC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,9,e,s,gg)){aJC.wxVkey=1
cs.push("pages/auth/index.wxml:view:7:4")
cs.push("pages/auth/index.wxml:view:7:4")
var fQC=_n('view')
_rz(z,fQC,'class',10,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,11,e,s,gg)){cRC.wxVkey=1
cs.push("pages/auth/index.wxml:block:8:6")
cs.push("pages/auth/index.wxml:view:9:8")
var oVC=_n('view')
_rz(z,oVC,'class',12,e,s,gg)
var lWC=_oz(z,13,e,s,gg)
_(oVC,lWC)
cs.pop()
_(cRC,oVC)
cs.push("pages/auth/index.wxml:view:10:8")
var aXC=_n('view')
_rz(z,aXC,'class',14,e,s,gg)
var tYC=_oz(z,15,e,s,gg)
_(aXC,tYC)
cs.pop()
_(cRC,aXC)
cs.push("pages/auth/index.wxml:view:11:8")
var eZC=_n('view')
_rz(z,eZC,'class',16,e,s,gg)
cs.push("pages/auth/index.wxml:view:12:10")
var b1C=_n('view')
_rz(z,b1C,'class',17,e,s,gg)
cs.push("pages/auth/index.wxml:text:12:32")
var o2C=_n('text')
var x3C=_oz(z,18,e,s,gg)
_(o2C,x3C)
cs.pop()
_(b1C,o2C)
cs.push("pages/auth/index.wxml:text:12:66")
var o4C=_n('text')
_rz(z,o4C,'class',19,e,s,gg)
var f5C=_oz(z,20,e,s,gg)
_(o4C,f5C)
cs.pop()
_(b1C,o4C)
cs.pop()
_(eZC,b1C)
cs.push("pages/auth/index.wxml:view:13:10")
var c6C=_n('view')
_rz(z,c6C,'class',21,e,s,gg)
var h7C=_oz(z,22,e,s,gg)
_(c6C,h7C)
cs.push("pages/auth/index.wxml:text:13:40")
var o8C=_n('text')
var c9C=_oz(z,23,e,s,gg)
_(o8C,c9C)
cs.pop()
_(c6C,o8C)
cs.pop()
_(eZC,c6C)
cs.pop()
_(cRC,eZC)
cs.push("pages/auth/index.wxml:view:15:8")
var o0C=_mz(z,'view',['bindtap',24,'class',1,'role',2],[],e,s,gg)
var lAD=_oz(z,27,e,s,gg)
_(o0C,lAD)
cs.pop()
_(cRC,o0C)
cs.push("pages/auth/index.wxml:view:16:8")
var aBD=_n('view')
_rz(z,aBD,'class',28,e,s,gg)
var tCD=_oz(z,29,e,s,gg)
_(aBD,tCD)
cs.pop()
_(cRC,aBD)
cs.pop()
}
else{cRC.wxVkey=2
cs.push("pages/auth/index.wxml:block:18:6")
cs.push("pages/auth/index.wxml:view:19:8")
var eDD=_n('view')
_rz(z,eDD,'class',30,e,s,gg)
var bED=_oz(z,31,e,s,gg)
_(eDD,bED)
cs.pop()
_(cRC,eDD)
cs.push("pages/auth/index.wxml:view:20:8")
var oFD=_n('view')
_rz(z,oFD,'class',32,e,s,gg)
var xGD=_oz(z,33,e,s,gg)
_(oFD,xGD)
cs.push("pages/auth/index.wxml:text:20:137")
var oHD=_n('text')
_rz(z,oHD,'class',34,e,s,gg)
var fID=_oz(z,35,e,s,gg)
_(oHD,fID)
cs.pop()
_(oFD,oHD)
var cJD=_oz(z,36,e,s,gg)
_(oFD,cJD)
cs.pop()
_(cRC,oFD)
cs.push("pages/auth/index.wxml:view:21:8")
var hKD=_mz(z,'view',['bindtap',37,'class',1,'role',2],[],e,s,gg)
var oLD=_oz(z,40,e,s,gg)
_(hKD,oLD)
cs.pop()
_(cRC,hKD)
cs.push("pages/auth/index.wxml:view:22:8")
var cMD=_n('view')
_rz(z,cMD,'class',41,e,s,gg)
var oND=_oz(z,42,e,s,gg)
_(cMD,oND)
cs.pop()
_(cRC,cMD)
cs.pop()
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,43,e,s,gg)){hSC.wxVkey=1
cs.push("pages/auth/index.wxml:view:24:6")
cs.push("pages/auth/index.wxml:view:24:6")
var lOD=_n('view')
_rz(z,lOD,'class',44,e,s,gg)
var aPD=_oz(z,45,e,s,gg)
_(lOD,aPD)
cs.pop()
_(hSC,lOD)
cs.pop()
}
var oTC=_v()
_(fQC,oTC)
if(_oz(z,46,e,s,gg)){oTC.wxVkey=1
cs.push("pages/auth/index.wxml:view:25:6")
cs.push("pages/auth/index.wxml:view:25:6")
var tQD=_n('view')
_rz(z,tQD,'class',47,e,s,gg)
var eRD=_oz(z,48,e,s,gg)
_(tQD,eRD)
cs.push("pages/auth/index.wxml:text:25:60")
var bSD=_mz(z,'text',['bindtap',49,'class',1],[],e,s,gg)
var oTD=_oz(z,51,e,s,gg)
_(bSD,oTD)
cs.pop()
_(tQD,bSD)
cs.pop()
_(oTC,tQD)
cs.pop()
}
var cUC=_v()
_(fQC,cUC)
if(_oz(z,52,e,s,gg)){cUC.wxVkey=1
cs.push("pages/auth/index.wxml:block:26:6")
cs.push("pages/auth/index.wxml:view:27:8")
var oVD=_mz(z,'view',['bindtap',53,'class',1],[],e,s,gg)
var fWD=_oz(z,55,e,s,gg)
_(oVD,fWD)
cs.pop()
_(cUC,oVD)
var xUD=_v()
_(cUC,xUD)
if(_oz(z,56,e,s,gg)){xUD.wxVkey=1
cs.push("pages/auth/index.wxml:block:28:8")
cs.push("pages/auth/index.wxml:input:29:10")
var cXD=_mz(z,'input',['bindinput',57,'class',1,'data-v',2,'placeholder',3,'value',4],[],e,s,gg)
cs.pop()
_(xUD,cXD)
cs.push("pages/auth/index.wxml:input:30:10")
var hYD=_mz(z,'input',['bindinput',62,'class',1,'data-v',2,'password',3,'placeholder',4,'value',5],[],e,s,gg)
cs.pop()
_(xUD,hYD)
cs.push("pages/auth/index.wxml:view:31:10")
var oZD=_mz(z,'view',['bindtap',68,'class',1],[],e,s,gg)
var c1D=_oz(z,70,e,s,gg)
_(oZD,c1D)
cs.pop()
_(xUD,oZD)
cs.pop()
}
xUD.wxXCkey=1
cs.pop()
}
cRC.wxXCkey=1
hSC.wxXCkey=1
oTC.wxXCkey=1
cUC.wxXCkey=1
cs.pop()
_(aJC,fQC)
cs.pop()
}
else{aJC.wxVkey=2
cs.push("pages/auth/index.wxml:view:35:4")
cs.push("pages/auth/index.wxml:view:35:4")
var o2D=_n('view')
_rz(z,o2D,'class',71,e,s,gg)
cs.push("pages/auth/index.wxml:image:36:6")
var a4D=_mz(z,'image',['class',72,'src',1],[],e,s,gg)
cs.pop()
_(o2D,a4D)
cs.push("pages/auth/index.wxml:view:37:6")
var t5D=_n('view')
_rz(z,t5D,'class',74,e,s,gg)
var e6D=_oz(z,75,e,s,gg)
_(t5D,e6D)
cs.pop()
_(o2D,t5D)
cs.push("pages/auth/index.wxml:view:38:6")
var b7D=_n('view')
_rz(z,b7D,'class',76,e,s,gg)
var o8D=_oz(z,77,e,s,gg)
_(b7D,o8D)
cs.pop()
_(o2D,b7D)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,78,e,s,gg)){l3D.wxVkey=1
cs.push("pages/auth/index.wxml:block:39:6")
cs.push("pages/auth/index.wxml:view:40:8")
var x9D=_n('view')
_rz(z,x9D,'class',79,e,s,gg)
var o0D=_oz(z,80,e,s,gg)
_(x9D,o0D)
cs.pop()
_(l3D,x9D)
cs.push("pages/auth/index.wxml:view:41:8")
var fAE=_n('view')
_rz(z,fAE,'class',81,e,s,gg)
var cBE=_oz(z,82,e,s,gg)
_(fAE,cBE)
cs.pop()
_(l3D,fAE)
cs.push("pages/auth/index.wxml:view:42:8")
var hCE=_n('view')
_rz(z,hCE,'class',83,e,s,gg)
var oDE=_oz(z,84,e,s,gg)
_(hCE,oDE)
cs.pop()
_(l3D,hCE)
cs.push("pages/auth/index.wxml:view:43:8")
var cEE=_mz(z,'view',['bindtap',85,'class',1,'data-v',2],[],e,s,gg)
var oFE=_oz(z,88,e,s,gg)
_(cEE,oFE)
cs.pop()
_(l3D,cEE)
cs.push("pages/auth/index.wxml:view:44:8")
var lGE=_mz(z,'view',['bindtap',89,'class',1,'data-v',2],[],e,s,gg)
var aHE=_oz(z,92,e,s,gg)
_(lGE,aHE)
cs.pop()
_(l3D,lGE)
cs.pop()
}
else{l3D.wxVkey=2
cs.push("pages/auth/index.wxml:block:46:6")
cs.push("pages/auth/index.wxml:view:47:8")
var tIE=_n('view')
_rz(z,tIE,'class',93,e,s,gg)
var eJE=_oz(z,94,e,s,gg)
_(tIE,eJE)
cs.pop()
_(l3D,tIE)
cs.push("pages/auth/index.wxml:view:48:8")
var bKE=_mz(z,'view',['bindtap',95,'class',1],[],e,s,gg)
var oLE=_oz(z,97,e,s,gg)
_(bKE,oLE)
cs.pop()
_(l3D,bKE)
cs.pop()
}
l3D.wxXCkey=1
cs.pop()
_(aJC,o2D)
cs.pop()
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,98,e,s,gg)){tKC.wxVkey=1
cs.push("pages/auth/index.wxml:view:51:4")
cs.push("pages/auth/index.wxml:view:51:4")
var xME=_n('view')
_rz(z,xME,'class',99,e,s,gg)
cs.push("pages/auth/index.wxml:view:52:6")
var oNE=_n('view')
_rz(z,oNE,'class',100,e,s,gg)
var fOE=_oz(z,101,e,s,gg)
_(oNE,fOE)
cs.push("pages/auth/index.wxml:text:52:43")
var cPE=_n('text')
_rz(z,cPE,'class',102,e,s,gg)
var hQE=_oz(z,103,e,s,gg)
_(cPE,hQE)
cs.pop()
_(oNE,cPE)
cs.pop()
_(xME,oNE)
var oRE=_v()
_(xME,oRE)
cs.push("pages/auth/index.wxml:view:53:6")
var cSE=function(lUE,oTE,aVE,gg){
cs.push("pages/auth/index.wxml:view:53:6")
var eXE=_n('view')
_rz(z,eXE,'class',106,lUE,oTE,gg)
cs.push("pages/auth/index.wxml:view:54:8")
var bYE=_n('view')
_rz(z,bYE,'class',107,lUE,oTE,gg)
cs.push("pages/auth/index.wxml:view:54:27")
var oZE=_n('view')
_rz(z,oZE,'class',108,lUE,oTE,gg)
var x1E=_oz(z,109,lUE,oTE,gg)
_(oZE,x1E)
cs.pop()
_(bYE,oZE)
cs.push("pages/auth/index.wxml:view:54:71")
var o2E=_n('view')
_rz(z,o2E,'class',110,lUE,oTE,gg)
var f3E=_oz(z,111,lUE,oTE,gg)
_(o2E,f3E)
cs.pop()
_(bYE,o2E)
cs.pop()
_(eXE,bYE)
cs.push("pages/auth/index.wxml:view:55:8")
var c4E=_n('view')
_rz(z,c4E,'class',112,lUE,oTE,gg)
var h5E=_v()
_(c4E,h5E)
cs.push("pages/auth/index.wxml:view:55:44")
var o6E=function(o8E,c7E,l9E,gg){
cs.push("pages/auth/index.wxml:view:55:44")
var tAF=_n('view')
_rz(z,tAF,'style',116,o8E,c7E,gg)
cs.pop()
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,114,o6E,lUE,oTE,gg,h5E,'line','index','index')
cs.pop()
cs.pop()
_(eXE,c4E)
cs.push("pages/auth/index.wxml:view:56:8")
var eBF=_n('view')
_rz(z,eBF,'class',117,lUE,oTE,gg)
var bCF=_oz(z,118,lUE,oTE,gg)
_(eBF,bCF)
cs.pop()
_(eXE,eBF)
cs.push("pages/auth/index.wxml:view:56:60")
var oDF=_n('view')
_rz(z,oDF,'class',119,lUE,oTE,gg)
var xEF=_oz(z,120,lUE,oTE,gg)
_(oDF,xEF)
cs.pop()
_(eXE,oDF)
cs.pop()
_(aVE,eXE)
return aVE
}
oRE.wxXCkey=2
_2z(z,104,cSE,e,s,gg,oRE,'item','index','symbol')
cs.pop()
cs.push("pages/auth/index.wxml:view:58:6")
var oFF=_n('view')
_rz(z,oFF,'class',121,e,s,gg)
var fGF=_oz(z,122,e,s,gg)
_(oFF,fGF)
cs.pop()
_(xME,oFF)
cs.pop()
_(tKC,xME)
cs.pop()
}
aJC.wxXCkey=1
tKC.wxXCkey=1
cs.pop()
_(r,lIC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_3()
cs.push("pages/groups/index.wxml:view:1:1")
var hIF=_n('view')
_rz(z,hIF,'class',0,e,s,gg)
cs.push("pages/groups/index.wxml:view:2:4")
var lMF=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:view:2:76")
var aNF=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:view:3:6")
var tOF=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:image:3:49")
var ePF=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(tOF,ePF)
cs.pop()
_(aNF,tOF)
cs.push("pages/groups/index.wxml:view:3:100")
var bQF=_n('view')
_rz(z,bQF,'class',9,e,s,gg)
var oRF=_oz(z,10,e,s,gg)
_(bQF,oRF)
cs.pop()
_(aNF,bQF)
cs.pop()
_(lMF,aNF)
cs.pop()
_(hIF,lMF)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,11,e,s,gg)){oJF.wxVkey=1
cs.push("pages/groups/index.wxml:view:5:4")
cs.push("pages/groups/index.wxml:view:5:4")
var xSF=_n('view')
_rz(z,xSF,'class',12,e,s,gg)
var oTF=_oz(z,13,e,s,gg)
_(xSF,oTF)
cs.push("pages/groups/index.wxml:text:5:56")
var fUF=_mz(z,'text',['bindtap',14,'class',1],[],e,s,gg)
var cVF=_oz(z,16,e,s,gg)
_(fUF,cVF)
cs.pop()
_(xSF,fUF)
cs.pop()
_(oJF,xSF)
cs.pop()
}
var cKF=_v()
_(hIF,cKF)
if(_oz(z,17,e,s,gg)){cKF.wxVkey=1
cs.push("pages/groups/index.wxml:view:6:4")
cs.push("pages/groups/index.wxml:view:6:4")
var hWF=_n('view')
_rz(z,hWF,'class',18,e,s,gg)
var oXF=_oz(z,19,e,s,gg)
_(hWF,oXF)
cs.pop()
_(cKF,hWF)
cs.pop()
}
else if(_oz(z,20,e,s,gg)){cKF.wxVkey=2
cs.push("pages/groups/index.wxml:block:7:4")
cs.push("pages/groups/index.wxml:view:8:6")
var cYF=_n('view')
_rz(z,cYF,'class',21,e,s,gg)
cs.push("pages/groups/index.wxml:input:9:8")
var oZF=_mz(z,'input',['bindinput',22,'class',1,'confirmType',2,'focus',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(cYF,oZF)
cs.pop()
_(cKF,cYF)
cs.push("pages/groups/index.wxml:view:11:6")
var l1F=_n('view')
_rz(z,l1F,'class',30,e,s,gg)
cs.push("pages/groups/index.wxml:view:11:28")
var a2F=_n('view')
_rz(z,a2F,'class',31,e,s,gg)
var t3F=_oz(z,32,e,s,gg)
_(a2F,t3F)
cs.push("pages/groups/index.wxml:text:11:65")
var e4F=_n('text')
_rz(z,e4F,'class',33,e,s,gg)
var b5F=_oz(z,34,e,s,gg)
_(e4F,b5F)
cs.pop()
_(a2F,e4F)
cs.pop()
_(l1F,a2F)
var o6F=_v()
_(l1F,o6F)
cs.push("pages/groups/index.wxml:view:12:8")
var x7F=function(f9F,o8F,c0F,gg){
cs.push("pages/groups/index.wxml:view:12:8")
var oBG=_mz(z,'view',['bindtap',37,'class',1,'data-v',2],[],f9F,o8F,gg)
cs.push("pages/groups/index.wxml:view:13:10")
var cCG=_n('view')
_rz(z,cCG,'class',40,f9F,o8F,gg)
var oDG=_v()
_(cCG,oDG)
if(_oz(z,41,f9F,o8F,gg)){oDG.wxVkey=1
cs.push("pages/groups/index.wxml:image:13:55")
cs.push("pages/groups/index.wxml:image:13:55")
var lEG=_mz(z,'image',['class',42,'src',1],[],f9F,o8F,gg)
cs.pop()
_(oDG,lEG)
cs.pop()
}
oDG.wxXCkey=1
cs.pop()
_(oBG,cCG)
cs.push("pages/groups/index.wxml:view:14:10")
var aFG=_n('view')
_rz(z,aFG,'class',44,f9F,o8F,gg)
var tGG=_oz(z,45,f9F,o8F,gg)
_(aFG,tGG)
cs.pop()
_(oBG,aFG)
cs.push("pages/groups/index.wxml:view:14:54")
var eHG=_n('view')
_rz(z,eHG,'class',46,f9F,o8F,gg)
cs.push("pages/groups/index.wxml:text:14:75")
var bIG=_n('text')
_rz(z,bIG,'class',47,f9F,o8F,gg)
var oJG=_oz(z,48,f9F,o8F,gg)
_(bIG,oJG)
cs.pop()
_(eHG,bIG)
var xKG=_oz(z,49,f9F,o8F,gg)
_(eHG,xKG)
cs.pop()
_(oBG,eHG)
cs.pop()
_(c0F,oBG)
return c0F
}
o6F.wxXCkey=2
_2z(z,35,x7F,e,s,gg,o6F,'item','index','symbol')
cs.pop()
cs.pop()
_(cKF,l1F)
cs.pop()
}
else{cKF.wxVkey=3
cs.push("pages/groups/index.wxml:block:18:4")
cs.push("pages/groups/index.wxml:view:19:6")
var fMG=_n('view')
_rz(z,fMG,'class',50,e,s,gg)
var cNG=_oz(z,51,e,s,gg)
_(fMG,cNG)
cs.pop()
_(cKF,fMG)
cs.push("pages/groups/index.wxml:view:20:6")
var hOG=_n('view')
_rz(z,hOG,'class',52,e,s,gg)
cs.push("pages/groups/index.wxml:view:21:8")
var oPG=_mz(z,'view',['bindtap',53,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/groups/index.wxml:image:21:61")
var cQG=_mz(z,'image',['class',56,'src',1],[],e,s,gg)
cs.pop()
_(oPG,cQG)
cs.push("pages/groups/index.wxml:view:21:105")
var oRG=_n('view')
_rz(z,oRG,'class',58,e,s,gg)
var lSG=_oz(z,59,e,s,gg)
_(oRG,lSG)
cs.pop()
_(oPG,oRG)
cs.push("pages/groups/index.wxml:text:21:143")
var aTG=_n('text')
var tUG=_oz(z,60,e,s,gg)
_(aTG,tUG)
cs.pop()
_(oPG,aTG)
cs.pop()
_(hOG,oPG)
var eVG=_v()
_(hOG,eVG)
cs.push("pages/groups/index.wxml:view:22:8")
var bWG=function(xYG,oXG,oZG,gg){
cs.push("pages/groups/index.wxml:view:22:8")
var c2G=_mz(z,'view',['bindtap',63,'class',1,'data-v',2],[],xYG,oXG,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,66,xYG,oXG,gg)){h3G.wxVkey=1
cs.push("pages/groups/index.wxml:view:23:10")
cs.push("pages/groups/index.wxml:view:23:10")
var o6G=_n('view')
_rz(z,o6G,'class',67,xYG,oXG,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,68,xYG,oXG,gg)){l7G.wxVkey=1
cs.push("pages/groups/index.wxml:image:23:78")
cs.push("pages/groups/index.wxml:image:23:78")
var a8G=_mz(z,'image',['class',69,'src',1],[],xYG,oXG,gg)
cs.pop()
_(l7G,a8G)
cs.pop()
}
l7G.wxXCkey=1
cs.pop()
_(h3G,o6G)
cs.pop()
}
cs.push("pages/groups/index.wxml:view:24:10")
var t9G=_n('view')
_rz(z,t9G,'class',71,xYG,oXG,gg)
cs.push("pages/groups/index.wxml:view:24:29")
var e0G=_n('view')
_rz(z,e0G,'class',72,xYG,oXG,gg)
var bAH=_oz(z,73,xYG,oXG,gg)
_(e0G,bAH)
cs.pop()
_(t9G,e0G)
cs.push("pages/groups/index.wxml:view:24:73")
var oBH=_n('view')
_rz(z,oBH,'class',74,xYG,oXG,gg)
var xCH=_oz(z,75,xYG,oXG,gg)
_(oBH,xCH)
cs.pop()
_(t9G,oBH)
cs.pop()
_(c2G,t9G)
var o4G=_v()
_(c2G,o4G)
if(_oz(z,76,xYG,oXG,gg)){o4G.wxVkey=1
cs.push("pages/groups/index.wxml:block:25:10")
cs.push("pages/groups/index.wxml:view:25:37")
var oDH=_mz(z,'view',['catchtap',77,'class',1,'data-v',2],[],xYG,oXG,gg)
var fEH=_oz(z,80,xYG,oXG,gg)
_(oDH,fEH)
cs.pop()
_(o4G,oDH)
cs.push("pages/groups/index.wxml:view:25:132")
var cFH=_mz(z,'view',['catchtap',81,'class',1,'data-v',2],[],xYG,oXG,gg)
var hGH=_oz(z,84,xYG,oXG,gg)
_(cFH,hGH)
cs.pop()
_(o4G,cFH)
cs.pop()
}
cs.push("pages/groups/index.wxml:view:26:10")
var oHH=_mz(z,'view',['catchtap',85,'class',1,'data-v',2],[],xYG,oXG,gg)
cs.push("pages/groups/index.wxml:image:26:64")
var cIH=_mz(z,'image',['class',88,'src',1],[],xYG,oXG,gg)
cs.pop()
_(oHH,cIH)
cs.pop()
_(c2G,oHH)
var c5G=_v()
_(c2G,c5G)
if(_oz(z,90,xYG,oXG,gg)){c5G.wxVkey=1
cs.push("pages/groups/index.wxml:view:27:10")
cs.push("pages/groups/index.wxml:view:27:10")
var oJH=_mz(z,'view',['catchtap',91,'class',1,'data-v',2],[],xYG,oXG,gg)
cs.push("pages/groups/index.wxml:image:27:86")
var lKH=_mz(z,'image',['class',94,'src',1],[],xYG,oXG,gg)
cs.pop()
_(oJH,lKH)
cs.pop()
_(c5G,oJH)
cs.pop()
}
h3G.wxXCkey=1
o4G.wxXCkey=1
c5G.wxXCkey=1
cs.pop()
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=2
_2z(z,61,bWG,e,s,gg,eVG,'item','index','name')
cs.pop()
cs.pop()
_(cKF,hOG)
var oLG=_v()
_(cKF,oLG)
if(_oz(z,96,e,s,gg)){oLG.wxVkey=1
cs.push("pages/groups/index.wxml:view:30:6")
cs.push("pages/groups/index.wxml:view:30:6")
var aLH=_n('view')
_rz(z,aLH,'class',97,e,s,gg)
cs.push("pages/groups/index.wxml:view:30:53")
var tMH=_n('view')
_rz(z,tMH,'class',98,e,s,gg)
var eNH=_oz(z,99,e,s,gg)
_(tMH,eNH)
cs.pop()
_(aLH,tMH)
var bOH=_oz(z,100,e,s,gg)
_(aLH,bOH)
cs.pop()
_(oLG,aLH)
cs.pop()
}
oLG.wxXCkey=1
cs.pop()
}
var oLF=_v()
_(hIF,oLF)
if(_oz(z,101,e,s,gg)){oLF.wxVkey=1
cs.push("pages/groups/index.wxml:view:32:4")
cs.push("pages/groups/index.wxml:view:32:4")
var oPH=_n('view')
_rz(z,oPH,'class',102,e,s,gg)
cs.push("pages/groups/index.wxml:view:32:51")
var xQH=_mz(z,'view',['bindtap',103,'class',1],[],e,s,gg)
var oRH=_oz(z,105,e,s,gg)
_(xQH,oRH)
cs.pop()
_(oPH,xQH)
cs.push("pages/groups/index.wxml:view:32:99")
var fSH=_mz(z,'view',['bindtap',106,'class',1],[],e,s,gg)
var cTH=_oz(z,108,e,s,gg)
_(fSH,cTH)
cs.pop()
_(oPH,fSH)
cs.pop()
_(oLF,oPH)
cs.pop()
}
oJF.wxXCkey=1
cKF.wxXCkey=1
oLF.wxXCkey=1
cs.pop()
_(r,hIF)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_4()
cs.push("pages/market/index.wxml:view:1:1")
var oVH=_n('view')
_rz(z,oVH,'class',0,e,s,gg)
cs.push("pages/market/index.wxml:view:2:4")
var oXH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/market/index.wxml:view:2:76")
var lYH=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,5,e,s,gg)){aZH.wxVkey=1
cs.push("pages/market/index.wxml:block:3:6")
cs.push("pages/market/index.wxml:view:3:41")
var t1H=_n('view')
_rz(z,t1H,'class',6,e,s,gg)
var e2H=_oz(z,7,e,s,gg)
_(t1H,e2H)
cs.pop()
_(aZH,t1H)
cs.push("pages/market/index.wxml:view:3:71")
var b3H=_n('view')
_rz(z,b3H,'class',8,e,s,gg)
cs.pop()
_(aZH,b3H)
cs.push("pages/market/index.wxml:view:3:97")
var o4H=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var x5H=_oz(z,11,e,s,gg)
_(o4H,x5H)
cs.push("pages/market/index.wxml:image:3:169")
var o6H=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(o4H,o6H)
cs.pop()
_(aZH,o4H)
cs.pop()
}
else{aZH.wxVkey=2
cs.push("pages/market/index.wxml:block:4:6")
cs.push("pages/market/index.wxml:view:4:21")
var f7H=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:image:4:66")
var c8H=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(f7H,c8H)
cs.pop()
_(aZH,f7H)
cs.push("pages/market/index.wxml:view:4:117")
var h9H=_n('view')
_rz(z,h9H,'class',18,e,s,gg)
var o0H=_oz(z,19,e,s,gg)
_(h9H,o0H)
cs.pop()
_(aZH,h9H)
cs.pop()
}
aZH.wxXCkey=1
cs.pop()
_(oXH,lYH)
cs.pop()
_(oVH,oXH)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,20,e,s,gg)){cWH.wxVkey=1
cs.push("pages/market/index.wxml:block:6:4")
cs.push("pages/market/index.wxml:view:7:6")
var eFI=_n('view')
_rz(z,eFI,'class',21,e,s,gg)
cs.push("pages/market/index.wxml:view:8:8")
var bGI=_n('view')
_rz(z,bGI,'class',22,e,s,gg)
cs.push("pages/market/index.wxml:image:8:40")
var xII=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
cs.pop()
_(bGI,xII)
cs.push("pages/market/index.wxml:input:9:10")
var oJI=_mz(z,'input',['bindconfirm',25,'bindinput',1,'class',2,'confirmType',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(bGI,oJI)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,33,e,s,gg)){oHI.wxVkey=1
cs.push("pages/market/index.wxml:image:10:10")
cs.push("pages/market/index.wxml:image:10:10")
var fKI=_mz(z,'image',['bindtap',34,'class',1,'src',2],[],e,s,gg)
cs.pop()
_(oHI,fKI)
cs.pop()
}
oHI.wxXCkey=1
cs.pop()
_(eFI,bGI)
cs.push("pages/market/index.wxml:view:11:15")
var cLI=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var hMI=_oz(z,39,e,s,gg)
_(cLI,hMI)
cs.pop()
_(eFI,cLI)
cs.pop()
_(cWH,eFI)
var cAI=_v()
_(cWH,cAI)
if(_oz(z,40,e,s,gg)){cAI.wxVkey=1
cs.push("pages/market/index.wxml:view:13:6")
cs.push("pages/market/index.wxml:view:13:6")
var oNI=_n('view')
_rz(z,oNI,'class',41,e,s,gg)
var cOI=_v()
_(oNI,cOI)
cs.push("pages/market/index.wxml:view:14:8")
var oPI=function(aRI,lQI,tSI,gg){
cs.push("pages/market/index.wxml:view:14:8")
var bUI=_mz(z,'view',['bindtap',44,'class',1,'data-v',2],[],aRI,lQI,gg)
cs.push("pages/market/index.wxml:view:14:132")
var oVI=_n('view')
_rz(z,oVI,'class',47,aRI,lQI,gg)
var xWI=_oz(z,48,aRI,lQI,gg)
_(oVI,xWI)
cs.pop()
_(bUI,oVI)
cs.push("pages/market/index.wxml:view:14:171")
var oXI=_n('view')
_rz(z,oXI,'class',49,aRI,lQI,gg)
var fYI=_oz(z,50,aRI,lQI,gg)
_(oXI,fYI)
cs.pop()
_(bUI,oXI)
cs.pop()
_(tSI,bUI)
return tSI
}
cOI.wxXCkey=2
_2z(z,42,oPI,e,s,gg,cOI,'item','index','id')
cs.pop()
cs.pop()
_(cAI,oNI)
cs.pop()
}
else{cAI.wxVkey=2
cs.push("pages/market/index.wxml:scroll-view:16:6")
cs.push("pages/market/index.wxml:scroll-view:16:6")
var cZI=_mz(z,'scroll-view',['class',51,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:16:97")
var h1I=_n('view')
_rz(z,h1I,'class',54,e,s,gg)
var o2I=_v()
_(h1I,o2I)
cs.push("pages/market/index.wxml:view:17:8")
var c3I=function(l5I,o4I,a6I,gg){
cs.push("pages/market/index.wxml:view:17:8")
var e8I=_mz(z,'view',['bindtap',57,'class',1,'data-v',2],[],l5I,o4I,gg)
var b9I=_oz(z,60,l5I,o4I,gg)
_(e8I,b9I)
cs.pop()
_(a6I,e8I)
return a6I
}
o2I.wxXCkey=2
_2z(z,55,c3I,e,s,gg,o2I,'item','index','id')
cs.pop()
cs.pop()
_(cZI,h1I)
cs.pop()
_(cAI,cZI)
cs.pop()
}
var oBI=_v()
_(cWH,oBI)
if(_oz(z,61,e,s,gg)){oBI.wxVkey=1
cs.push("pages/market/index.wxml:view:19:6")
cs.push("pages/market/index.wxml:view:19:6")
var o0I=_n('view')
_rz(z,o0I,'class',62,e,s,gg)
var xAJ=_oz(z,63,e,s,gg)
_(o0I,xAJ)
cs.pop()
_(oBI,o0I)
cs.pop()
}
var lCI=_v()
_(cWH,lCI)
if(_oz(z,64,e,s,gg)){lCI.wxVkey=1
cs.push("pages/market/index.wxml:view:20:6")
cs.push("pages/market/index.wxml:view:20:6")
var oBJ=_n('view')
_rz(z,oBJ,'class',65,e,s,gg)
var fCJ=_oz(z,66,e,s,gg)
_(oBJ,fCJ)
cs.push("pages/market/index.wxml:text:20:58")
var cDJ=_mz(z,'text',['bindtap',67,'class',1],[],e,s,gg)
var hEJ=_oz(z,69,e,s,gg)
_(cDJ,hEJ)
cs.pop()
_(oBJ,cDJ)
var oFJ=_oz(z,70,e,s,gg)
_(oBJ,oFJ)
cs.push("pages/market/index.wxml:text:20:109")
var cGJ=_mz(z,'text',['bindtap',71,'class',1],[],e,s,gg)
var oHJ=_oz(z,73,e,s,gg)
_(cGJ,oHJ)
cs.pop()
_(oBJ,cGJ)
cs.pop()
_(lCI,oBJ)
cs.pop()
}
var aDI=_v()
_(cWH,aDI)
if(_oz(z,74,e,s,gg)){aDI.wxVkey=1
cs.push("pages/market/index.wxml:view:21:6")
cs.push("pages/market/index.wxml:view:21:6")
var lIJ=_n('view')
_rz(z,lIJ,'class',75,e,s,gg)
var aJJ=_oz(z,76,e,s,gg)
_(lIJ,aJJ)
cs.pop()
_(aDI,lIJ)
cs.pop()
}
var tEI=_v()
_(cWH,tEI)
if(_oz(z,77,e,s,gg)){tEI.wxVkey=1
cs.push("pages/market/index.wxml:view:22:6")
cs.push("pages/market/index.wxml:view:22:6")
var tKJ=_n('view')
_rz(z,tKJ,'class',78,e,s,gg)
cs.push("pages/market/index.wxml:view:23:8")
var eLJ=_n('view')
_rz(z,eLJ,'class',79,e,s,gg)
var bMJ=_oz(z,80,e,s,gg)
_(eLJ,bMJ)
cs.push("pages/market/index.wxml:text:23:43")
var oNJ=_n('text')
_rz(z,oNJ,'class',81,e,s,gg)
var xOJ=_oz(z,82,e,s,gg)
_(oNJ,xOJ)
cs.pop()
_(eLJ,oNJ)
cs.pop()
_(tKJ,eLJ)
cs.push("pages/market/index.wxml:view:24:8")
var oPJ=_n('view')
_rz(z,oPJ,'class',83,e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
cs.push("pages/market/index.wxml:view:25:10")
var cRJ=function(oTJ,hSJ,cUJ,gg){
cs.push("pages/market/index.wxml:view:25:10")
var lWJ=_mz(z,'view',['bindtap',86,'class',1,'data-v',2],[],oTJ,hSJ,gg)
cs.push("pages/market/index.wxml:view:26:12")
var aXJ=_n('view')
_rz(z,aXJ,'class',89,oTJ,hSJ,gg)
var tYJ=_oz(z,90,oTJ,hSJ,gg)
_(aXJ,tYJ)
cs.pop()
_(lWJ,aXJ)
cs.push("pages/market/index.wxml:view:27:12")
var eZJ=_n('view')
_rz(z,eZJ,'class',91,oTJ,hSJ,gg)
var b1J=_oz(z,92,oTJ,hSJ,gg)
_(eZJ,b1J)
cs.pop()
_(lWJ,eZJ)
cs.push("pages/market/index.wxml:view:27:66")
var o2J=_n('view')
_rz(z,o2J,'class',93,oTJ,hSJ,gg)
var x3J=_oz(z,94,oTJ,hSJ,gg)
_(o2J,x3J)
cs.pop()
_(lWJ,o2J)
cs.push("pages/market/index.wxml:view:28:12")
var o4J=_n('view')
_rz(z,o4J,'class',95,oTJ,hSJ,gg)
cs.push("pages/market/index.wxml:view:28:46")
var f5J=_n('view')
_rz(z,f5J,'class',96,oTJ,hSJ,gg)
cs.pop()
_(o4J,f5J)
var c6J=_v()
_(o4J,c6J)
cs.push("pages/market/index.wxml:view:28:72")
var h7J=function(c9J,o8J,o0J,gg){
cs.push("pages/market/index.wxml:view:28:72")
var aBK=_mz(z,'view',['class',100,'style',1],[],c9J,o8J,gg)
cs.pop()
_(o0J,aBK)
return o0J
}
c6J.wxXCkey=2
_2z(z,98,h7J,oTJ,hSJ,gg,c6J,'line','index','index')
cs.pop()
cs.pop()
_(lWJ,o4J)
cs.push("pages/market/index.wxml:view:29:12")
var tCK=_n('view')
_rz(z,tCK,'class',102,oTJ,hSJ,gg)
var eDK=_oz(z,103,oTJ,hSJ,gg)
_(tCK,eDK)
cs.pop()
_(lWJ,tCK)
cs.pop()
_(cUJ,lWJ)
return cUJ
}
fQJ.wxXCkey=2
_2z(z,84,cRJ,e,s,gg,fQJ,'item','index','symbol')
cs.pop()
cs.pop()
_(tKJ,oPJ)
cs.pop()
_(tEI,tKJ)
cs.pop()
}
cs.push("pages/market/index.wxml:view:33:6")
var bEK=_n('view')
_rz(z,bEK,'class',104,e,s,gg)
cs.push("pages/market/index.wxml:view:34:8")
var fIK=_n('view')
_rz(z,fIK,'class',105,e,s,gg)
var cJK=_oz(z,106,e,s,gg)
_(fIK,cJK)
cs.push("pages/market/index.wxml:text:34:88")
var hKK=_n('text')
_rz(z,hKK,'class',107,e,s,gg)
var oLK=_oz(z,108,e,s,gg)
_(hKK,oLK)
cs.pop()
_(fIK,hKK)
cs.pop()
_(bEK,fIK)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,109,e,s,gg)){oFK.wxVkey=1
cs.push("pages/market/index.wxml:view:35:8")
cs.push("pages/market/index.wxml:view:35:8")
var cMK=_mz(z,'view',['bindtap',110,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:36:10")
var oNK=_n('view')
_rz(z,oNK,'class',113,e,s,gg)
cs.push("pages/market/index.wxml:view:36:29")
var lOK=_n('view')
_rz(z,lOK,'class',114,e,s,gg)
var aPK=_oz(z,115,e,s,gg)
_(lOK,aPK)
cs.pop()
_(oNK,lOK)
cs.push("pages/market/index.wxml:view:36:68")
var tQK=_n('view')
_rz(z,tQK,'class',116,e,s,gg)
var eRK=_oz(z,117,e,s,gg)
_(tQK,eRK)
cs.pop()
_(oNK,tQK)
cs.pop()
_(cMK,oNK)
cs.push("pages/market/index.wxml:view:36:134")
var bSK=_n('view')
_rz(z,bSK,'class',118,e,s,gg)
var oTK=_oz(z,119,e,s,gg)
_(bSK,oTK)
cs.pop()
_(cMK,bSK)
cs.pop()
_(oFK,cMK)
cs.pop()
}
var xUK=_v()
_(bEK,xUK)
cs.push("pages/market/index.wxml:view:37:8")
var oVK=function(cXK,fWK,hYK,gg){
cs.push("pages/market/index.wxml:view:37:8")
var c1K=_mz(z,'view',['bindtap',122,'class',1,'data-v',2],[],cXK,fWK,gg)
cs.push("pages/market/index.wxml:view:38:10")
var l3K=_n('view')
_rz(z,l3K,'class',125,cXK,fWK,gg)
cs.push("pages/market/index.wxml:view:39:12")
var a4K=_n('view')
_rz(z,a4K,'class',126,cXK,fWK,gg)
var t5K=_oz(z,127,cXK,fWK,gg)
_(a4K,t5K)
cs.pop()
_(l3K,a4K)
cs.push("pages/market/index.wxml:view:40:12")
var e6K=_n('view')
_rz(z,e6K,'class',128,cXK,fWK,gg)
cs.push("pages/market/index.wxml:text:40:33")
var o8K=_n('text')
_rz(z,o8K,'class',129,cXK,fWK,gg)
var x9K=_oz(z,130,cXK,fWK,gg)
_(o8K,x9K)
cs.pop()
_(e6K,o8K)
var o0K=_oz(z,131,cXK,fWK,gg)
_(e6K,o0K)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,132,cXK,fWK,gg)){b7K.wxVkey=1
cs.push("pages/market/index.wxml:text:40:123")
cs.push("pages/market/index.wxml:text:40:123")
var fAL=_n('text')
_rz(z,fAL,'class',133,cXK,fWK,gg)
var cBL=_oz(z,134,cXK,fWK,gg)
_(fAL,cBL)
cs.pop()
_(b7K,fAL)
cs.pop()
}
b7K.wxXCkey=1
cs.pop()
_(l3K,e6K)
cs.pop()
_(c1K,l3K)
var o2K=_v()
_(c1K,o2K)
if(_oz(z,135,cXK,fWK,gg)){o2K.wxVkey=1
cs.push("pages/market/index.wxml:view:42:10")
cs.push("pages/market/index.wxml:view:42:10")
var hCL=_n('view')
_rz(z,hCL,'class',136,cXK,fWK,gg)
cs.push("pages/market/index.wxml:text:42:55")
var oDL=_n('text')
_rz(z,oDL,'class',137,cXK,fWK,gg)
var cEL=_oz(z,138,cXK,fWK,gg)
_(oDL,cEL)
cs.pop()
_(hCL,oDL)
cs.push("pages/market/index.wxml:view:42:101")
var oFL=_mz(z,'view',['catchtap',139,'class',1,'data-v',2],[],cXK,fWK,gg)
cs.push("pages/market/index.wxml:image:42:166")
var lGL=_mz(z,'image',['class',142,'src',1],[],cXK,fWK,gg)
cs.pop()
_(oFL,lGL)
cs.pop()
_(hCL,oFL)
cs.pop()
_(o2K,hCL)
cs.pop()
}
else{o2K.wxVkey=2
cs.push("pages/market/index.wxml:view:43:10")
cs.push("pages/market/index.wxml:view:43:10")
var aHL=_n('view')
_rz(z,aHL,'class',144,cXK,fWK,gg)
cs.push("pages/market/index.wxml:text:43:40")
var tIL=_n('text')
_rz(z,tIL,'class',145,cXK,fWK,gg)
var eJL=_oz(z,146,cXK,fWK,gg)
_(tIL,eJL)
cs.pop()
_(aHL,tIL)
cs.push("pages/market/index.wxml:view:43:85")
var bKL=_mz(z,'view',['catchtap',147,'class',1,'data-v',2],[],cXK,fWK,gg)
cs.push("pages/market/index.wxml:image:43:157")
var oLL=_mz(z,'image',['class',150,'src',1],[],cXK,fWK,gg)
cs.pop()
_(bKL,oLL)
cs.pop()
_(aHL,bKL)
cs.pop()
_(o2K,aHL)
cs.pop()
}
o2K.wxXCkey=1
cs.pop()
_(hYK,c1K)
return hYK
}
xUK.wxXCkey=2
_2z(z,120,oVK,e,s,gg,xUK,'item','index','symbol')
cs.pop()
var xGK=_v()
_(bEK,xGK)
if(_oz(z,152,e,s,gg)){xGK.wxVkey=1
cs.push("pages/market/index.wxml:view:45:8")
cs.push("pages/market/index.wxml:view:45:8")
var xML=_n('view')
_rz(z,xML,'class',153,e,s,gg)
var fOL=_oz(z,154,e,s,gg)
_(xML,fOL)
var oNL=_v()
_(xML,oNL)
if(_oz(z,155,e,s,gg)){oNL.wxVkey=1
cs.push("pages/market/index.wxml:view:45:162")
cs.push("pages/market/index.wxml:view:45:162")
var cPL=_n('view')
_rz(z,cPL,'class',156,e,s,gg)
var hQL=_oz(z,157,e,s,gg)
_(cPL,hQL)
cs.pop()
_(oNL,cPL)
cs.pop()
}
oNL.wxXCkey=1
cs.pop()
_(xGK,xML)
cs.pop()
}
var oHK=_v()
_(bEK,oHK)
if(_oz(z,158,e,s,gg)){oHK.wxVkey=1
cs.push("pages/market/index.wxml:view:46:8")
cs.push("pages/market/index.wxml:view:46:8")
var oRL=_mz(z,'view',['bindtap',159,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:46:78")
var cSL=_n('text')
_rz(z,cSL,'class',161,e,s,gg)
var oTL=_oz(z,162,e,s,gg)
_(cSL,oTL)
cs.pop()
_(oRL,cSL)
cs.push("pages/market/index.wxml:text:46:136")
var lUL=_n('text')
var aVL=_oz(z,163,e,s,gg)
_(lUL,aVL)
cs.pop()
_(oRL,lUL)
cs.pop()
_(oHK,oRL)
cs.pop()
}
oFK.wxXCkey=1
xGK.wxXCkey=1
oHK.wxXCkey=1
cs.pop()
_(cWH,bEK)
cs.push("pages/market/index.wxml:view:48:6")
var tWL=_n('view')
_rz(z,tWL,'class',164,e,s,gg)
var eXL=_oz(z,165,e,s,gg)
_(tWL,eXL)
cs.pop()
_(cWH,tWL)
cAI.wxXCkey=1
oBI.wxXCkey=1
lCI.wxXCkey=1
aDI.wxXCkey=1
tEI.wxXCkey=1
cs.pop()
}
else{cWH.wxVkey=2
cs.push("pages/market/index.wxml:block:50:4")
cs.push("pages/market/index.wxml:view:51:6")
var x1L=_n('view')
_rz(z,x1L,'class',166,e,s,gg)
cs.push("pages/market/index.wxml:view:52:8")
var o2L=_n('view')
_rz(z,o2L,'class',167,e,s,gg)
cs.push("pages/market/index.wxml:text:52:30")
var f3L=_n('text')
_rz(z,f3L,'class',168,e,s,gg)
var c4L=_oz(z,169,e,s,gg)
_(f3L,c4L)
cs.pop()
_(o2L,f3L)
cs.push("pages/market/index.wxml:text:52:97")
var h5L=_n('text')
_rz(z,h5L,'class',170,e,s,gg)
var o6L=_oz(z,171,e,s,gg)
_(h5L,o6L)
cs.pop()
_(o2L,h5L)
cs.push("pages/market/index.wxml:text:52:141")
var c7L=_n('text')
_rz(z,c7L,'class',172,e,s,gg)
var o8L=_oz(z,173,e,s,gg)
_(c7L,o8L)
cs.pop()
_(o2L,c7L)
cs.pop()
_(x1L,o2L)
cs.push("pages/market/index.wxml:view:53:8")
var l9L=_n('view')
_rz(z,l9L,'class',174,e,s,gg)
var a0L=_oz(z,175,e,s,gg)
_(l9L,a0L)
cs.pop()
_(x1L,l9L)
cs.push("pages/market/index.wxml:view:54:8")
var tAM=_n('view')
_rz(z,tAM,'class',176,e,s,gg)
cs.push("pages/market/index.wxml:view:54:30")
var eBM=_n('view')
_rz(z,eBM,'class',177,e,s,gg)
cs.push("pages/market/index.wxml:text:54:72")
var bCM=_n('text')
_rz(z,bCM,'class',178,e,s,gg)
var oDM=_oz(z,179,e,s,gg)
_(bCM,oDM)
cs.pop()
_(eBM,bCM)
cs.push("pages/market/index.wxml:text:54:124")
var xEM=_n('text')
_rz(z,xEM,'class',180,e,s,gg)
var oFM=_oz(z,181,e,s,gg)
_(xEM,oFM)
cs.pop()
_(eBM,xEM)
cs.push("pages/market/index.wxml:text:54:173")
var fGM=_n('text')
_rz(z,fGM,'class',182,e,s,gg)
var cHM=_oz(z,183,e,s,gg)
_(fGM,cHM)
cs.pop()
_(eBM,fGM)
cs.pop()
_(tAM,eBM)
cs.push("pages/market/index.wxml:view:55:10")
var hIM=_n('view')
_rz(z,hIM,'class',184,e,s,gg)
cs.push("pages/market/index.wxml:view:55:49")
var oJM=_n('view')
_rz(z,oJM,'class',185,e,s,gg)
cs.pop()
_(hIM,oJM)
var cKM=_v()
_(hIM,cKM)
cs.push("pages/market/index.wxml:view:55:75")
var oLM=function(aNM,lMM,tOM,gg){
cs.push("pages/market/index.wxml:view:55:75")
var bQM=_mz(z,'view',['class',188,'style',1],[],aNM,lMM,gg)
cs.pop()
_(tOM,bQM)
return tOM
}
cKM.wxXCkey=2
_2z(z,186,oLM,e,s,gg,cKM,'item','index','index')
cs.pop()
cs.pop()
_(tAM,hIM)
cs.pop()
_(x1L,tAM)
cs.push("pages/market/index.wxml:view:57:8")
var oRM=_n('view')
_rz(z,oRM,'class',190,e,s,gg)
var xSM=_oz(z,191,e,s,gg)
_(oRM,xSM)
cs.pop()
_(x1L,oRM)
cs.pop()
_(cWH,x1L)
cs.push("pages/market/index.wxml:view:59:6")
var oTM=_n('view')
_rz(z,oTM,'class',192,e,s,gg)
cs.push("pages/market/index.wxml:view:60:8")
var cVM=_n('view')
_rz(z,cVM,'class',193,e,s,gg)
cs.push("pages/market/index.wxml:text:60:29")
var hWM=_n('text')
_rz(z,hWM,'class',194,e,s,gg)
var oXM=_oz(z,195,e,s,gg)
_(hWM,oXM)
cs.pop()
_(cVM,hWM)
cs.push("pages/market/index.wxml:input:60:68")
var cYM=_mz(z,'input',['bindinput',196,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(cVM,cYM)
cs.pop()
_(oTM,cVM)
cs.push("pages/market/index.wxml:view:61:8")
var oZM=_n('view')
_rz(z,oZM,'class',201,e,s,gg)
cs.push("pages/market/index.wxml:view:61:29")
var l1M=_n('view')
_rz(z,l1M,'class',202,e,s,gg)
var a2M=_oz(z,203,e,s,gg)
_(l1M,a2M)
cs.pop()
_(oZM,l1M)
cs.push("pages/market/index.wxml:view:61:67")
var t3M=_n('view')
_rz(z,t3M,'class',204,e,s,gg)
cs.push("pages/market/index.wxml:view:61:85")
var e4M=_mz(z,'view',['bindtap',205,'class',1,'data-v',2],[],e,s,gg)
var b5M=_oz(z,208,e,s,gg)
_(e4M,b5M)
cs.pop()
_(t3M,e4M)
cs.push("pages/market/index.wxml:view:61:179")
var o6M=_mz(z,'view',['bindtap',209,'class',1,'data-v',2],[],e,s,gg)
var x7M=_oz(z,212,e,s,gg)
_(o6M,x7M)
cs.pop()
_(t3M,o6M)
cs.pop()
_(oZM,t3M)
cs.pop()
_(oTM,oZM)
cs.push("pages/market/index.wxml:view:62:8")
var o8M=_n('view')
_rz(z,o8M,'class',213,e,s,gg)
cs.push("pages/market/index.wxml:text:62:29")
var f9M=_n('text')
_rz(z,f9M,'class',214,e,s,gg)
var c0M=_oz(z,215,e,s,gg)
_(f9M,c0M)
cs.pop()
_(o8M,f9M)
cs.push("pages/market/index.wxml:input:62:65")
var hAN=_mz(z,'input',['bindinput',216,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(o8M,hAN)
cs.pop()
_(oTM,o8M)
cs.push("pages/market/index.wxml:view:63:8")
var oBN=_n('view')
_rz(z,oBN,'class',221,e,s,gg)
cs.push("pages/market/index.wxml:text:63:29")
var cCN=_n('text')
_rz(z,cCN,'class',222,e,s,gg)
var oDN=_oz(z,223,e,s,gg)
_(cCN,oDN)
cs.pop()
_(oBN,cCN)
cs.push("pages/market/index.wxml:input:63:68")
var lEN=_mz(z,'input',['bindinput',224,'class',1,'data-v',2,'disabled',3,'maxlength',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(oBN,lEN)
cs.pop()
_(oTM,oBN)
cs.push("pages/market/index.wxml:view:64:8")
var aFN=_n('view')
_rz(z,aFN,'class',231,e,s,gg)
cs.push("pages/market/index.wxml:text:64:29")
var tGN=_n('text')
_rz(z,tGN,'class',232,e,s,gg)
var eHN=_oz(z,233,e,s,gg)
_(tGN,eHN)
cs.pop()
_(aFN,tGN)
cs.push("pages/market/index.wxml:input:64:67")
var bIN=_mz(z,'input',['bindinput',234,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(aFN,bIN)
cs.pop()
_(oTM,aFN)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,239,e,s,gg)){fUM.wxVkey=1
cs.push("pages/market/index.wxml:view:65:8")
cs.push("pages/market/index.wxml:view:65:8")
var oJN=_mz(z,'view',['bindtap',240,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:65:83")
var xKN=_n('text')
_rz(z,xKN,'class',242,e,s,gg)
var oLN=_oz(z,243,e,s,gg)
_(xKN,oLN)
cs.pop()
_(oJN,xKN)
cs.push("pages/market/index.wxml:text:65:126")
var fMN=_n('text')
_rz(z,fMN,'class',244,e,s,gg)
var cNN=_oz(z,245,e,s,gg)
_(fMN,cNN)
cs.pop()
_(oJN,fMN)
cs.push("pages/market/index.wxml:view:65:195")
var hON=_n('view')
_rz(z,hON,'class',246,e,s,gg)
var oPN=_v()
_(hON,oPN)
if(_oz(z,247,e,s,gg)){oPN.wxVkey=1
cs.push("pages/market/index.wxml:image:65:251")
cs.push("pages/market/index.wxml:image:65:251")
var cQN=_mz(z,'image',['class',248,'src',1],[],e,s,gg)
cs.pop()
_(oPN,cQN)
cs.pop()
}
oPN.wxXCkey=1
cs.pop()
_(oJN,hON)
cs.pop()
_(fUM,oJN)
cs.pop()
}
fUM.wxXCkey=1
cs.pop()
_(cWH,oTM)
var bYL=_v()
_(cWH,bYL)
if(_oz(z,250,e,s,gg)){bYL.wxVkey=1
cs.push("pages/market/index.wxml:view:67:6")
cs.push("pages/market/index.wxml:view:67:6")
var oRN=_n('view')
_rz(z,oRN,'class',251,e,s,gg)
cs.push("pages/market/index.wxml:view:67:58")
var lSN=_n('view')
_rz(z,lSN,'class',252,e,s,gg)
var aTN=_oz(z,253,e,s,gg)
_(lSN,aTN)
cs.pop()
_(oRN,lSN)
cs.push("pages/market/index.wxml:view:67:110")
var tUN=_n('view')
_rz(z,tUN,'class',254,e,s,gg)
var eVN=_v()
_(tUN,eVN)
cs.push("pages/market/index.wxml:view:67:141")
var bWN=function(xYN,oXN,oZN,gg){
cs.push("pages/market/index.wxml:view:67:141")
var c2N=_mz(z,'view',['bindtap',257,'class',1,'data-v',2],[],xYN,oXN,gg)
var h3N=_oz(z,260,xYN,oXN,gg)
_(c2N,h3N)
cs.pop()
_(oZN,c2N)
return oZN
}
eVN.wxXCkey=2
_2z(z,255,bWN,e,s,gg,eVN,'item','index','*this')
cs.pop()
cs.pop()
_(oRN,tUN)
cs.pop()
_(bYL,oRN)
cs.pop()
}
cs.push("pages/market/index.wxml:view:68:6")
var o4N=_n('view')
_rz(z,o4N,'class',261,e,s,gg)
var c5N=_oz(z,262,e,s,gg)
_(o4N,c5N)
cs.pop()
_(cWH,o4N)
var oZL=_v()
_(cWH,oZL)
if(_oz(z,263,e,s,gg)){oZL.wxVkey=1
cs.push("pages/market/index.wxml:view:69:6")
cs.push("pages/market/index.wxml:view:69:6")
var o6N=_n('view')
_rz(z,o6N,'class',264,e,s,gg)
var l7N=_oz(z,265,e,s,gg)
_(o6N,l7N)
cs.pop()
_(oZL,o6N)
cs.pop()
}
cs.push("pages/market/index.wxml:view:70:6")
var a8N=_n('view')
_rz(z,a8N,'class',266,e,s,gg)
var t9N=_v()
_(a8N,t9N)
if(_oz(z,267,e,s,gg)){t9N.wxVkey=1
cs.push("pages/market/index.wxml:view:71:8")
cs.push("pages/market/index.wxml:view:71:8")
var e0N=_mz(z,'view',['bindtap',268,'class',1,'data-v',2],[],e,s,gg)
var bAO=_oz(z,271,e,s,gg)
_(e0N,bAO)
cs.pop()
_(t9N,e0N)
cs.pop()
}
cs.push("pages/market/index.wxml:view:72:8")
var oBO=_mz(z,'view',['bindtap',272,'class',1,'data-v',2],[],e,s,gg)
var xCO=_oz(z,275,e,s,gg)
_(oBO,xCO)
cs.pop()
_(a8N,oBO)
t9N.wxXCkey=1
cs.pop()
_(cWH,a8N)
bYL.wxXCkey=1
oZL.wxXCkey=1
cs.pop()
}
cs.push("pages/market/index.wxml:view:75:4")
var oDO=_n('view')
_rz(z,oDO,'class',276,e,s,gg)
cs.pop()
_(oVH,oDO)
cWH.wxXCkey=1
cs.pop()
_(r,oVH)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_5()
cs.push("pages/paper/index.wxml:view:1:1")
var cFO=_n('view')
_rz(z,cFO,'class',0,e,s,gg)
cs.push("pages/paper/index.wxml:view:2:4")
var lKO=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:2:76")
var aLO=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:3:6")
var eNO=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:3:49")
var bOO=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(eNO,bOO)
cs.pop()
_(aLO,eNO)
cs.push("pages/paper/index.wxml:view:4:6")
var oPO=_n('view')
_rz(z,oPO,'class',9,e,s,gg)
var xQO=_oz(z,10,e,s,gg)
_(oPO,xQO)
cs.pop()
_(aLO,oPO)
cs.push("pages/paper/index.wxml:view:5:6")
var oRO=_n('view')
_rz(z,oRO,'class',11,e,s,gg)
var fSO=_oz(z,12,e,s,gg)
_(oRO,fSO)
cs.pop()
_(aLO,oRO)
var tMO=_v()
_(aLO,tMO)
if(_oz(z,13,e,s,gg)){tMO.wxVkey=1
cs.push("pages/paper/index.wxml:view:6:6")
cs.push("pages/paper/index.wxml:view:6:6")
var cTO=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:6:69")
var hUO=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(cTO,hUO)
cs.pop()
_(tMO,cTO)
cs.pop()
}
tMO.wxXCkey=1
cs.pop()
_(lKO,aLO)
cs.pop()
_(cFO,lKO)
var hGO=_v()
_(cFO,hGO)
if(_oz(z,18,e,s,gg)){hGO.wxVkey=1
cs.push("pages/paper/index.wxml:view:8:4")
cs.push("pages/paper/index.wxml:view:8:4")
var oVO=_n('view')
_rz(z,oVO,'class',19,e,s,gg)
var cWO=_oz(z,20,e,s,gg)
_(oVO,cWO)
cs.pop()
_(hGO,oVO)
cs.pop()
}
var oHO=_v()
_(cFO,oHO)
if(_oz(z,21,e,s,gg)){oHO.wxVkey=1
cs.push("pages/paper/index.wxml:view:9:4")
cs.push("pages/paper/index.wxml:view:9:4")
var oXO=_n('view')
_rz(z,oXO,'class',22,e,s,gg)
var lYO=_oz(z,23,e,s,gg)
_(oXO,lYO)
cs.push("pages/paper/index.wxml:text:9:56")
var aZO=_mz(z,'text',['bindtap',24,'class',1],[],e,s,gg)
var t1O=_oz(z,26,e,s,gg)
_(aZO,t1O)
cs.pop()
_(oXO,aZO)
var e2O=_oz(z,27,e,s,gg)
_(oXO,e2O)
cs.push("pages/paper/index.wxml:text:9:108")
var b3O=_mz(z,'text',['bindtap',28,'class',1],[],e,s,gg)
var o4O=_oz(z,30,e,s,gg)
_(b3O,o4O)
cs.pop()
_(oXO,b3O)
cs.pop()
_(oHO,oXO)
cs.pop()
}
var cIO=_v()
_(cFO,cIO)
if(_oz(z,31,e,s,gg)){cIO.wxVkey=1
cs.push("pages/paper/index.wxml:view:10:4")
cs.push("pages/paper/index.wxml:view:10:4")
var x5O=_n('view')
_rz(z,x5O,'class',32,e,s,gg)
var o6O=_oz(z,33,e,s,gg)
_(x5O,o6O)
cs.pop()
_(cIO,x5O)
cs.pop()
}
var oJO=_v()
_(cFO,oJO)
if(_oz(z,34,e,s,gg)){oJO.wxVkey=1
cs.push("pages/paper/index.wxml:view:11:4")
cs.push("pages/paper/index.wxml:view:11:4")
var f7O=_n('view')
_rz(z,f7O,'class',35,e,s,gg)
var c8O=_oz(z,36,e,s,gg)
_(f7O,c8O)
cs.pop()
_(oJO,f7O)
cs.pop()
}
else if(_oz(z,37,e,s,gg)){oJO.wxVkey=2
cs.push("pages/paper/index.wxml:block:12:4")
cs.push("pages/paper/index.wxml:view:13:6")
var h9O=_n('view')
_rz(z,h9O,'class',38,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:8")
var o0O=_n('view')
_rz(z,o0O,'class',39,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:30")
var cAP=_n('view')
_rz(z,cAP,'class',40,e,s,gg)
var oBP=_oz(z,41,e,s,gg)
_(cAP,oBP)
cs.pop()
_(o0O,cAP)
cs.push("pages/paper/index.wxml:view:14:78")
var lCP=_n('view')
_rz(z,lCP,'class',42,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:97")
var aDP=_n('view')
_rz(z,aDP,'class',43,e,s,gg)
cs.pop()
_(lCP,aDP)
var tEP=_oz(z,44,e,s,gg)
_(lCP,tEP)
cs.pop()
_(o0O,lCP)
cs.pop()
_(h9O,o0O)
cs.push("pages/paper/index.wxml:view:15:8")
var eFP=_n('view')
_rz(z,eFP,'class',45,e,s,gg)
var bGP=_oz(z,46,e,s,gg)
_(eFP,bGP)
cs.pop()
_(h9O,eFP)
cs.push("pages/paper/index.wxml:view:16:8")
var oHP=_n('view')
_rz(z,oHP,'class',47,e,s,gg)
var xIP=_oz(z,48,e,s,gg)
_(oHP,xIP)
cs.push("pages/paper/index.wxml:text:16:39")
var oJP=_n('text')
_rz(z,oJP,'class',49,e,s,gg)
var fKP=_oz(z,50,e,s,gg)
_(oJP,fKP)
cs.pop()
_(oHP,oJP)
cs.pop()
_(h9O,oHP)
cs.push("pages/paper/index.wxml:view:17:8")
var cLP=_n('view')
_rz(z,cLP,'class',51,e,s,gg)
cs.push("pages/paper/index.wxml:text:17:34")
var hMP=_n('text')
var oNP=_oz(z,52,e,s,gg)
_(hMP,oNP)
cs.pop()
_(cLP,hMP)
cs.push("pages/paper/index.wxml:view:17:60")
var cOP=_n('view')
cs.pop()
_(cLP,cOP)
cs.push("pages/paper/index.wxml:text:17:73")
var oPP=_n('text')
var lQP=_oz(z,53,e,s,gg)
_(oPP,lQP)
cs.pop()
_(cLP,oPP)
cs.push("pages/paper/index.wxml:view:17:104")
var aRP=_n('view')
cs.pop()
_(cLP,aRP)
cs.push("pages/paper/index.wxml:text:17:117")
var tSP=_n('text')
var eTP=_oz(z,54,e,s,gg)
_(tSP,eTP)
cs.pop()
_(cLP,tSP)
cs.pop()
_(h9O,cLP)
cs.push("pages/paper/index.wxml:view:18:8")
var bUP=_mz(z,'view',['bindtap',55,'class',1],[],e,s,gg)
var oVP=_oz(z,57,e,s,gg)
_(bUP,oVP)
cs.pop()
_(h9O,bUP)
cs.push("pages/paper/index.wxml:view:19:8")
var xWP=_n('view')
_rz(z,xWP,'class',58,e,s,gg)
var oXP=_oz(z,59,e,s,gg)
_(xWP,oXP)
cs.pop()
_(h9O,xWP)
cs.pop()
_(oJO,h9O)
cs.push("pages/paper/index.wxml:view:21:6")
var fYP=_n('view')
_rz(z,fYP,'class',60,e,s,gg)
cs.push("pages/paper/index.wxml:view:21:28")
var cZP=_n('view')
_rz(z,cZP,'class',61,e,s,gg)
var h1P=_oz(z,62,e,s,gg)
_(cZP,h1P)
cs.push("pages/paper/index.wxml:view:21:60")
var o2P=_n('view')
_rz(z,o2P,'class',63,e,s,gg)
var c3P=_oz(z,64,e,s,gg)
_(o2P,c3P)
cs.pop()
_(cZP,o2P)
cs.pop()
_(fYP,cZP)
var o4P=_v()
_(fYP,o4P)
cs.push("pages/paper/index.wxml:view:22:8")
var l5P=function(t7P,a6P,e8P,gg){
cs.push("pages/paper/index.wxml:view:22:8")
var o0P=_mz(z,'view',['bindtap',67,'class',1,'data-v',2],[],t7P,a6P,gg)
cs.push("pages/paper/index.wxml:view:23:10")
var xAQ=_n('view')
_rz(z,xAQ,'class',70,t7P,a6P,gg)
cs.push("pages/paper/index.wxml:view:23:29")
var oBQ=_n('view')
_rz(z,oBQ,'class',71,t7P,a6P,gg)
var fCQ=_oz(z,72,t7P,a6P,gg)
_(oBQ,fCQ)
cs.pop()
_(xAQ,oBQ)
cs.push("pages/paper/index.wxml:view:23:74")
var cDQ=_n('view')
_rz(z,cDQ,'class',73,t7P,a6P,gg)
var hEQ=_oz(z,74,t7P,a6P,gg)
_(cDQ,hEQ)
cs.pop()
_(xAQ,cDQ)
cs.pop()
_(o0P,xAQ)
cs.push("pages/paper/index.wxml:view:24:10")
var oFQ=_n('view')
_rz(z,oFQ,'class',75,t7P,a6P,gg)
cs.push("pages/paper/index.wxml:view:24:44")
var cGQ=_n('view')
_rz(z,cGQ,'class',76,t7P,a6P,gg)
cs.pop()
_(oFQ,cGQ)
var oHQ=_v()
_(oFQ,oHQ)
cs.push("pages/paper/index.wxml:view:24:70")
var lIQ=function(tKQ,aJQ,eLQ,gg){
cs.push("pages/paper/index.wxml:view:24:70")
var oNQ=_mz(z,'view',['class',80,'style',1],[],tKQ,aJQ,gg)
cs.pop()
_(eLQ,oNQ)
return eLQ
}
oHQ.wxXCkey=2
_2z(z,78,lIQ,t7P,a6P,gg,oHQ,'seg','index','index')
cs.pop()
cs.pop()
_(o0P,oFQ)
cs.push("pages/paper/index.wxml:view:25:10")
var xOQ=_n('view')
_rz(z,xOQ,'class',82,t7P,a6P,gg)
var oPQ=_oz(z,83,t7P,a6P,gg)
_(xOQ,oPQ)
cs.pop()
_(o0P,xOQ)
cs.push("pages/paper/index.wxml:view:25:60")
var fQQ=_n('view')
_rz(z,fQQ,'class',84,t7P,a6P,gg)
var cRQ=_oz(z,85,t7P,a6P,gg)
_(fQQ,cRQ)
cs.pop()
_(o0P,fQQ)
cs.pop()
_(e8P,o0P)
return e8P
}
o4P.wxXCkey=2
_2z(z,65,l5P,e,s,gg,o4P,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:27:8")
var hSQ=_n('view')
_rz(z,hSQ,'class',86,e,s,gg)
var oTQ=_oz(z,87,e,s,gg)
_(hSQ,oTQ)
cs.pop()
_(fYP,hSQ)
cs.pop()
_(oJO,fYP)
cs.push("pages/paper/index.wxml:view:29:6")
var cUQ=_n('view')
_rz(z,cUQ,'class',88,e,s,gg)
cs.push("pages/paper/index.wxml:view:29:32")
var oVQ=_n('view')
_rz(z,oVQ,'class',89,e,s,gg)
var lWQ=_oz(z,90,e,s,gg)
_(oVQ,lWQ)
cs.pop()
_(cUQ,oVQ)
cs.push("pages/paper/index.wxml:view:30:8")
var aXQ=_n('view')
_rz(z,aXQ,'class',91,e,s,gg)
var tYQ=_oz(z,92,e,s,gg)
_(aXQ,tYQ)
cs.pop()
_(cUQ,aXQ)
cs.push("pages/paper/index.wxml:view:31:8")
var eZQ=_n('view')
_rz(z,eZQ,'class',93,e,s,gg)
var b1Q=_oz(z,94,e,s,gg)
_(eZQ,b1Q)
cs.pop()
_(cUQ,eZQ)
cs.push("pages/paper/index.wxml:view:32:8")
var o2Q=_n('view')
_rz(z,o2Q,'class',95,e,s,gg)
var x3Q=_oz(z,96,e,s,gg)
_(o2Q,x3Q)
cs.pop()
_(cUQ,o2Q)
cs.pop()
_(oJO,cUQ)
cs.pop()
}
else if(_oz(z,97,e,s,gg)){oJO.wxVkey=3
cs.push("pages/paper/index.wxml:block:35:4")
cs.push("pages/paper/index.wxml:view:36:6")
var f5Q=_n('view')
_rz(z,f5Q,'class',98,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:8")
var c6Q=_n('view')
_rz(z,c6Q,'class',99,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:30")
var h7Q=_n('view')
_rz(z,h7Q,'class',100,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:52")
var o8Q=_n('view')
_rz(z,o8Q,'class',101,e,s,gg)
var c9Q=_oz(z,102,e,s,gg)
_(o8Q,c9Q)
cs.pop()
_(h7Q,o8Q)
cs.push("pages/paper/index.wxml:view:37:83")
var o0Q=_n('view')
_rz(z,o0Q,'class',103,e,s,gg)
var lAR=_oz(z,104,e,s,gg)
_(o0Q,lAR)
cs.pop()
_(h7Q,o0Q)
cs.pop()
_(c6Q,h7Q)
cs.push("pages/paper/index.wxml:view:37:138")
var aBR=_mz(z,'view',['bindtap',105,'class',1],[],e,s,gg)
var tCR=_oz(z,107,e,s,gg)
_(aBR,tCR)
cs.pop()
_(c6Q,aBR)
cs.pop()
_(f5Q,c6Q)
cs.push("pages/paper/index.wxml:view:38:8")
var eDR=_n('view')
_rz(z,eDR,'class',108,e,s,gg)
var bER=_oz(z,109,e,s,gg)
_(eDR,bER)
cs.pop()
_(f5Q,eDR)
cs.push("pages/paper/index.wxml:view:39:8")
var oFR=_n('view')
_rz(z,oFR,'class',110,e,s,gg)
var xGR=_oz(z,111,e,s,gg)
_(oFR,xGR)
cs.pop()
_(f5Q,oFR)
cs.push("pages/paper/index.wxml:view:40:8")
var oHR=_n('view')
_rz(z,oHR,'class',112,e,s,gg)
cs.push("pages/paper/index.wxml:text:40:38")
var fIR=_n('text')
_rz(z,fIR,'class',113,e,s,gg)
var cJR=_oz(z,114,e,s,gg)
_(fIR,cJR)
cs.pop()
_(oHR,fIR)
cs.push("pages/paper/index.wxml:text:40:77")
var hKR=_n('text')
_rz(z,hKR,'class',115,e,s,gg)
var oLR=_oz(z,116,e,s,gg)
_(hKR,oLR)
cs.pop()
_(oHR,hKR)
cs.push("pages/paper/index.wxml:text:40:122")
var cMR=_n('text')
_rz(z,cMR,'class',117,e,s,gg)
var oNR=_oz(z,118,e,s,gg)
_(cMR,oNR)
cs.pop()
_(oHR,cMR)
cs.pop()
_(f5Q,oHR)
cs.push("pages/paper/index.wxml:view:41:8")
var lOR=_n('view')
_rz(z,lOR,'class',119,e,s,gg)
cs.push("pages/paper/index.wxml:view:42:10")
var aPR=_n('view')
_rz(z,aPR,'class',120,e,s,gg)
cs.push("pages/paper/index.wxml:view:42:36")
var tQR=_n('view')
_rz(z,tQR,'class',121,e,s,gg)
var eRR=_oz(z,122,e,s,gg)
_(tQR,eRR)
cs.pop()
_(aPR,tQR)
cs.push("pages/paper/index.wxml:view:42:75")
var bSR=_n('view')
_rz(z,bSR,'class',123,e,s,gg)
var oTR=_oz(z,124,e,s,gg)
_(bSR,oTR)
cs.pop()
_(aPR,bSR)
cs.pop()
_(lOR,aPR)
cs.push("pages/paper/index.wxml:view:43:10")
var xUR=_n('view')
_rz(z,xUR,'class',125,e,s,gg)
cs.push("pages/paper/index.wxml:view:43:36")
var oVR=_n('view')
_rz(z,oVR,'class',126,e,s,gg)
var fWR=_oz(z,127,e,s,gg)
_(oVR,fWR)
cs.pop()
_(xUR,oVR)
cs.push("pages/paper/index.wxml:view:43:75")
var cXR=_n('view')
_rz(z,cXR,'class',128,e,s,gg)
var hYR=_oz(z,129,e,s,gg)
_(cXR,hYR)
cs.pop()
_(xUR,cXR)
cs.pop()
_(lOR,xUR)
cs.push("pages/paper/index.wxml:view:44:10")
var oZR=_n('view')
_rz(z,oZR,'class',130,e,s,gg)
cs.push("pages/paper/index.wxml:view:44:42")
var c1R=_n('view')
_rz(z,c1R,'class',131,e,s,gg)
var o2R=_oz(z,132,e,s,gg)
_(c1R,o2R)
cs.pop()
_(oZR,c1R)
cs.push("pages/paper/index.wxml:view:44:81")
var l3R=_n('view')
_rz(z,l3R,'class',133,e,s,gg)
var a4R=_oz(z,134,e,s,gg)
_(l3R,a4R)
cs.pop()
_(oZR,l3R)
cs.pop()
_(lOR,oZR)
cs.pop()
_(f5Q,lOR)
cs.push("pages/paper/index.wxml:view:46:8")
var t5R=_n('view')
_rz(z,t5R,'class',135,e,s,gg)
cs.push("pages/paper/index.wxml:view:47:10")
var e6R=_mz(z,'view',['bindtap',136,'class',1,'data-v',2],[],e,s,gg)
var b7R=_oz(z,139,e,s,gg)
_(e6R,b7R)
cs.pop()
_(t5R,e6R)
cs.push("pages/paper/index.wxml:view:48:10")
var o8R=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],e,s,gg)
var x9R=_oz(z,143,e,s,gg)
_(o8R,x9R)
cs.pop()
_(t5R,o8R)
cs.push("pages/paper/index.wxml:view:49:10")
var o0R=_mz(z,'view',['bindtap',144,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:49:55")
var fAS=_mz(z,'image',['class',146,'src',1],[],e,s,gg)
cs.pop()
_(o0R,fAS)
var cBS=_oz(z,148,e,s,gg)
_(o0R,cBS)
cs.pop()
_(t5R,o0R)
cs.pop()
_(f5Q,t5R)
cs.push("pages/paper/index.wxml:view:51:8")
var hCS=_n('view')
_rz(z,hCS,'class',149,e,s,gg)
cs.push("pages/paper/index.wxml:view:51:46")
var oDS=_n('view')
_rz(z,oDS,'class',150,e,s,gg)
cs.pop()
_(hCS,oDS)
var cES=_oz(z,151,e,s,gg)
_(hCS,cES)
cs.pop()
_(f5Q,hCS)
cs.push("pages/paper/index.wxml:view:52:8")
var oFS=_mz(z,'view',['bindtap',152,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:52:60")
var lGS=_n('text')
var aHS=_oz(z,154,e,s,gg)
_(lGS,aHS)
cs.pop()
_(oFS,lGS)
cs.push("pages/paper/index.wxml:text:52:85")
var tIS=_n('text')
_rz(z,tIS,'class',155,e,s,gg)
var eJS=_oz(z,156,e,s,gg)
_(tIS,eJS)
cs.pop()
_(oFS,tIS)
cs.pop()
_(f5Q,oFS)
cs.push("pages/paper/index.wxml:view:53:8")
var bKS=_mz(z,'view',['bindtap',157,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:54:10")
var oLS=_n('view')
_rz(z,oLS,'class',159,e,s,gg)
cs.push("pages/paper/index.wxml:view:54:32")
var xMS=_n('view')
_rz(z,xMS,'class',160,e,s,gg)
cs.pop()
_(oLS,xMS)
cs.push("pages/paper/index.wxml:text:54:141")
var oNS=_n('text')
_rz(z,oNS,'class',161,e,s,gg)
var fOS=_oz(z,162,e,s,gg)
_(oNS,fOS)
cs.pop()
_(oLS,oNS)
cs.pop()
_(bKS,oLS)
cs.push("pages/paper/index.wxml:view:55:10")
var cPS=_n('view')
_rz(z,cPS,'class',163,e,s,gg)
cs.push("pages/paper/index.wxml:text:55:32")
var hQS=_n('text')
_rz(z,hQS,'class',164,e,s,gg)
var oRS=_oz(z,165,e,s,gg)
_(hQS,oRS)
cs.pop()
_(cPS,hQS)
cs.push("pages/paper/index.wxml:text:55:229")
var cSS=_n('text')
_rz(z,cSS,'class',166,e,s,gg)
var oTS=_oz(z,167,e,s,gg)
_(cSS,oTS)
cs.pop()
_(cPS,cSS)
cs.pop()
_(bKS,cPS)
cs.pop()
_(f5Q,bKS)
cs.pop()
_(oJO,f5Q)
var o4Q=_v()
_(oJO,o4Q)
if(_oz(z,168,e,s,gg)){o4Q.wxVkey=1
cs.push("pages/paper/index.wxml:view:58:6")
cs.push("pages/paper/index.wxml:view:58:6")
var lUS=_n('view')
_rz(z,lUS,'class',169,e,s,gg)
var aVS=_oz(z,170,e,s,gg)
_(lUS,aVS)
cs.push("pages/paper/index.wxml:text:58:53")
var tWS=_mz(z,'text',['bindtap',171,'class',1,'data-v',2],[],e,s,gg)
var eXS=_oz(z,174,e,s,gg)
_(tWS,eXS)
cs.pop()
_(lUS,tWS)
cs.pop()
_(o4Q,lUS)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:59:6")
var bYS=_n('view')
_rz(z,bYS,'class',175,e,s,gg)
cs.push("pages/paper/index.wxml:view:60:8")
var x1S=_n('view')
_rz(z,x1S,'class',176,e,s,gg)
var o2S=_v()
_(x1S,o2S)
cs.push("pages/paper/index.wxml:view:60:32")
var f3S=function(h5S,c4S,o6S,gg){
cs.push("pages/paper/index.wxml:view:60:32")
var o8S=_mz(z,'view',['bindtap',179,'class',1,'data-v',2],[],h5S,c4S,gg)
var a0S=_oz(z,182,h5S,c4S,gg)
_(o8S,a0S)
var l9S=_v()
_(o8S,l9S)
if(_oz(z,183,h5S,c4S,gg)){l9S.wxVkey=1
cs.push("pages/paper/index.wxml:text:60:164")
cs.push("pages/paper/index.wxml:text:60:164")
var tAT=_n('text')
_rz(z,tAT,'class',184,h5S,c4S,gg)
var eBT=_oz(z,185,h5S,c4S,gg)
_(tAT,eBT)
cs.pop()
_(l9S,tAT)
cs.pop()
}
l9S.wxXCkey=1
cs.pop()
_(o6S,o8S)
return o6S
}
_wp('pages/paper/index.wxml:view:60:32: wx:key="0" does not look like a valid key name.')
o2S.wxXCkey=2
_2z(z,177,f3S,e,s,gg,o2S,'item','index','0')
cs.pop()
cs.pop()
_(bYS,x1S)
var oZS=_v()
_(bYS,oZS)
if(_oz(z,186,e,s,gg)){oZS.wxVkey=1
cs.push("pages/paper/index.wxml:block:61:8")
var bCT=_v()
_(oZS,bCT)
if(_oz(z,187,e,s,gg)){bCT.wxVkey=1
cs.push("pages/paper/index.wxml:view:62:10")
cs.push("pages/paper/index.wxml:view:62:10")
var oDT=_n('view')
_rz(z,oDT,'class',188,e,s,gg)
cs.push("pages/paper/index.wxml:view:63:12")
var xET=_n('view')
_rz(z,xET,'class',189,e,s,gg)
var oFT=_oz(z,190,e,s,gg)
_(xET,oFT)
cs.pop()
_(oDT,xET)
cs.push("pages/paper/index.wxml:view:64:12")
var fGT=_n('view')
var cHT=_oz(z,191,e,s,gg)
_(fGT,cHT)
cs.pop()
_(oDT,fGT)
cs.push("pages/paper/index.wxml:view:65:12")
var hIT=_mz(z,'view',['bindtap',192,'class',1],[],e,s,gg)
var oJT=_oz(z,194,e,s,gg)
_(hIT,oJT)
cs.pop()
_(oDT,hIT)
cs.pop()
_(bCT,oDT)
cs.pop()
}
else{bCT.wxVkey=2
cs.push("pages/paper/index.wxml:block:67:10")
cs.push("pages/paper/index.wxml:view:68:12")
var cKT=_n('view')
_rz(z,cKT,'class',195,e,s,gg)
cs.push("pages/paper/index.wxml:view:68:46")
var oLT=_n('view')
_rz(z,oLT,'class',196,e,s,gg)
var lMT=_oz(z,197,e,s,gg)
_(oLT,lMT)
cs.pop()
_(cKT,oLT)
cs.push("pages/paper/index.wxml:view:68:87")
var aNT=_n('view')
_rz(z,aNT,'class',198,e,s,gg)
var tOT=_oz(z,199,e,s,gg)
_(aNT,tOT)
cs.pop()
_(cKT,aNT)
cs.push("pages/paper/index.wxml:view:68:138")
var ePT=_n('view')
_rz(z,ePT,'class',200,e,s,gg)
var bQT=_oz(z,201,e,s,gg)
_(ePT,bQT)
cs.pop()
_(cKT,ePT)
cs.pop()
_(bCT,cKT)
var oRT=_v()
_(bCT,oRT)
cs.push("pages/paper/index.wxml:view:69:12")
var xST=function(fUT,oTT,cVT,gg){
cs.push("pages/paper/index.wxml:view:69:12")
var oXT=_mz(z,'view',['bindtap',204,'class',1,'data-v',2],[],fUT,oTT,gg)
cs.push("pages/paper/index.wxml:view:70:14")
var cYT=_n('view')
_rz(z,cYT,'class',207,fUT,oTT,gg)
cs.push("pages/paper/index.wxml:view:70:32")
var oZT=_n('view')
_rz(z,oZT,'class',208,fUT,oTT,gg)
cs.push("pages/paper/index.wxml:view:70:51")
var l1T=_n('view')
_rz(z,l1T,'class',209,fUT,oTT,gg)
var a2T=_oz(z,210,fUT,oTT,gg)
_(l1T,a2T)
cs.pop()
_(oZT,l1T)
cs.push("pages/paper/index.wxml:view:70:96")
var t3T=_n('view')
_rz(z,t3T,'class',211,fUT,oTT,gg)
var e4T=_oz(z,212,fUT,oTT,gg)
_(t3T,e4T)
cs.pop()
_(oZT,t3T)
cs.pop()
_(cYT,oZT)
cs.push("pages/paper/index.wxml:view:71:16")
var b5T=_n('view')
_rz(z,b5T,'class',213,fUT,oTT,gg)
cs.push("pages/paper/index.wxml:view:71:49")
var o6T=_n('view')
var x7T=_oz(z,214,fUT,oTT,gg)
_(o6T,x7T)
cs.pop()
_(b5T,o6T)
cs.push("pages/paper/index.wxml:view:71:75")
var o8T=_n('view')
_rz(z,o8T,'class',215,fUT,oTT,gg)
var f9T=_oz(z,216,fUT,oTT,gg)
_(o8T,f9T)
cs.pop()
_(b5T,o8T)
cs.pop()
_(cYT,b5T)
cs.push("pages/paper/index.wxml:view:72:16")
var c0T=_n('view')
_rz(z,c0T,'class',217,fUT,oTT,gg)
cs.push("pages/paper/index.wxml:view:72:49")
var hAU=_n('view')
var oBU=_oz(z,218,fUT,oTT,gg)
_(hAU,oBU)
cs.pop()
_(c0T,hAU)
cs.push("pages/paper/index.wxml:view:72:76")
var cCU=_n('view')
_rz(z,cCU,'class',219,fUT,oTT,gg)
var oDU=_oz(z,220,fUT,oTT,gg)
_(cCU,oDU)
cs.pop()
_(c0T,cCU)
cs.pop()
_(cYT,c0T)
cs.pop()
_(oXT,cYT)
cs.push("pages/paper/index.wxml:view:74:14")
var lEU=_n('view')
_rz(z,lEU,'class',221,fUT,oTT,gg)
cs.push("pages/paper/index.wxml:view:74:43")
var aFU=_n('view')
_rz(z,aFU,'class',222,fUT,oTT,gg)
var tGU=_oz(z,223,fUT,oTT,gg)
_(aFU,tGU)
cs.pop()
_(lEU,aFU)
cs.push("pages/paper/index.wxml:view:74:87")
var eHU=_n('view')
var bIU=_oz(z,224,fUT,oTT,gg)
_(eHU,bIU)
cs.pop()
_(lEU,eHU)
cs.pop()
_(oXT,lEU)
cs.pop()
_(cVT,oXT)
return cVT
}
oRT.wxXCkey=2
_2z(z,202,xST,e,s,gg,oRT,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:76:12")
var oJU=_n('view')
_rz(z,oJU,'class',225,e,s,gg)
var xKU=_oz(z,226,e,s,gg)
_(oJU,xKU)
cs.pop()
_(bCT,oJU)
cs.pop()
}
bCT.wxXCkey=1
cs.pop()
}
else{oZS.wxVkey=2
cs.push("pages/paper/index.wxml:block:79:8")
var oLU=_v()
_(oZS,oLU)
if(_oz(z,227,e,s,gg)){oLU.wxVkey=1
cs.push("pages/paper/index.wxml:view:80:10")
cs.push("pages/paper/index.wxml:view:80:10")
var cNU=_n('view')
_rz(z,cNU,'class',228,e,s,gg)
var hOU=_oz(z,229,e,s,gg)
_(cNU,hOU)
cs.pop()
_(oLU,cNU)
cs.pop()
}
var oPU=_v()
_(oZS,oPU)
cs.push("pages/paper/index.wxml:view:81:10")
var cQU=function(lSU,oRU,aTU,gg){
cs.push("pages/paper/index.wxml:view:81:10")
var eVU=_n('view')
_rz(z,eVU,'class',232,lSU,oRU,gg)
cs.push("pages/paper/index.wxml:view:82:12")
var oZU=_n('view')
_rz(z,oZU,'class',233,lSU,oRU,gg)
cs.push("pages/paper/index.wxml:view:82:34")
var f1U=_n('view')
_rz(z,f1U,'class',234,lSU,oRU,gg)
cs.push("pages/paper/index.wxml:text:82:56")
var c2U=_n('text')
_rz(z,c2U,'class',235,lSU,oRU,gg)
var h3U=_oz(z,236,lSU,oRU,gg)
_(c2U,h3U)
cs.pop()
_(f1U,c2U)
cs.push("pages/paper/index.wxml:text:82:110")
var o4U=_n('text')
_rz(z,o4U,'class',237,lSU,oRU,gg)
var c5U=_oz(z,238,lSU,oRU,gg)
_(o4U,c5U)
cs.pop()
_(f1U,o4U)
cs.pop()
_(oZU,f1U)
cs.push("pages/paper/index.wxml:view:82:157")
var o6U=_n('view')
_rz(z,o6U,'class',239,lSU,oRU,gg)
var l7U=_oz(z,240,lSU,oRU,gg)
_(o6U,l7U)
cs.pop()
_(oZU,o6U)
cs.pop()
_(eVU,oZU)
cs.push("pages/paper/index.wxml:view:83:12")
var a8U=_n('view')
_rz(z,a8U,'class',241,lSU,oRU,gg)
cs.push("pages/paper/index.wxml:view:83:46")
var t9U=_n('view')
var e0U=_oz(z,242,lSU,oRU,gg)
_(t9U,e0U)
cs.pop()
_(a8U,t9U)
cs.push("pages/paper/index.wxml:view:83:91")
var bAV=_n('view')
var oBV=_oz(z,243,lSU,oRU,gg)
_(bAV,oBV)
cs.pop()
_(a8U,bAV)
cs.pop()
_(eVU,a8U)
var bWU=_v()
_(eVU,bWU)
if(_oz(z,244,lSU,oRU,gg)){bWU.wxVkey=1
cs.push("pages/paper/index.wxml:view:84:12")
cs.push("pages/paper/index.wxml:view:84:12")
var xCV=_n('view')
_rz(z,xCV,'class',245,lSU,oRU,gg)
var oDV=_oz(z,246,lSU,oRU,gg)
_(xCV,oDV)
cs.pop()
_(bWU,xCV)
cs.pop()
}
var oXU=_v()
_(eVU,oXU)
if(_oz(z,247,lSU,oRU,gg)){oXU.wxVkey=1
cs.push("pages/paper/index.wxml:view:85:12")
cs.push("pages/paper/index.wxml:view:85:12")
var fEV=_n('view')
_rz(z,fEV,'class',248,lSU,oRU,gg)
var cFV=_oz(z,249,lSU,oRU,gg)
_(fEV,cFV)
cs.pop()
_(oXU,fEV)
cs.pop()
}
var xYU=_v()
_(eVU,xYU)
if(_oz(z,250,lSU,oRU,gg)){xYU.wxVkey=1
cs.push("pages/paper/index.wxml:view:86:12")
cs.push("pages/paper/index.wxml:view:86:12")
var hGV=_n('view')
_rz(z,hGV,'class',251,lSU,oRU,gg)
var oHV=_oz(z,252,lSU,oRU,gg)
_(hGV,oHV)
cs.pop()
_(xYU,hGV)
cs.pop()
}
bWU.wxXCkey=1
oXU.wxXCkey=1
xYU.wxXCkey=1
cs.pop()
_(aTU,eVU)
return aTU
}
oPU.wxXCkey=2
_2z(z,230,cQU,e,s,gg,oPU,'item','index','id')
cs.pop()
var fMU=_v()
_(oZS,fMU)
if(_oz(z,253,e,s,gg)){fMU.wxVkey=1
cs.push("pages/paper/index.wxml:view:88:10")
cs.push("pages/paper/index.wxml:view:88:10")
var cIV=_mz(z,'view',['bindtap',254,'class',1],[],e,s,gg)
var oJV=_oz(z,256,e,s,gg)
_(cIV,oJV)
cs.pop()
_(fMU,cIV)
cs.pop()
}
oLU.wxXCkey=1
fMU.wxXCkey=1
cs.pop()
}
oZS.wxXCkey=1
cs.pop()
_(oJO,bYS)
cs.push("pages/paper/index.wxml:view:91:6")
var lKV=_n('view')
_rz(z,lKV,'class',257,e,s,gg)
cs.push("pages/paper/index.wxml:view:92:8")
var tMV=_mz(z,'view',['bindtap',258,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:92:55")
var eNV=_n('view')
_rz(z,eNV,'class',260,e,s,gg)
var bOV=_oz(z,261,e,s,gg)
_(eNV,bOV)
cs.pop()
_(tMV,eNV)
cs.push("pages/paper/index.wxml:view:92:106")
var oPV=_n('view')
_rz(z,oPV,'class',262,e,s,gg)
var xQV=_oz(z,263,e,s,gg)
_(oPV,xQV)
cs.pop()
_(tMV,oPV)
cs.pop()
_(lKV,tMV)
var aLV=_v()
_(lKV,aLV)
if(_oz(z,264,e,s,gg)){aLV.wxVkey=1
cs.push("pages/paper/index.wxml:view:93:8")
cs.push("pages/paper/index.wxml:view:93:8")
var oRV=_n('view')
_rz(z,oRV,'class',265,e,s,gg)
cs.push("pages/paper/index.wxml:view:94:10")
var fSV=_n('view')
_rz(z,fSV,'class',266,e,s,gg)
cs.push("pages/paper/index.wxml:text:94:32")
var cTV=_n('text')
var hUV=_oz(z,267,e,s,gg)
_(cTV,hUV)
cs.pop()
_(fSV,cTV)
cs.push("pages/paper/index.wxml:text:94:90")
var oVV=_n('text')
_rz(z,oVV,'class',268,e,s,gg)
var cWV=_oz(z,269,e,s,gg)
_(oVV,cWV)
cs.pop()
_(fSV,oVV)
cs.pop()
_(oRV,fSV)
cs.push("pages/paper/index.wxml:view:95:10")
var oXV=_n('view')
_rz(z,oXV,'class',270,e,s,gg)
cs.push("pages/paper/index.wxml:text:95:32")
var lYV=_n('text')
var aZV=_oz(z,271,e,s,gg)
_(lYV,aZV)
cs.pop()
_(oXV,lYV)
cs.push("pages/paper/index.wxml:text:95:57")
var t1V=_n('text')
_rz(z,t1V,'class',272,e,s,gg)
var e2V=_oz(z,273,e,s,gg)
_(t1V,e2V)
cs.pop()
_(oXV,t1V)
cs.pop()
_(oRV,oXV)
cs.push("pages/paper/index.wxml:view:96:10")
var b3V=_n('view')
_rz(z,b3V,'class',274,e,s,gg)
cs.push("pages/paper/index.wxml:text:96:32")
var o4V=_n('text')
var x5V=_oz(z,275,e,s,gg)
_(o4V,x5V)
cs.pop()
_(b3V,o4V)
cs.push("pages/paper/index.wxml:text:96:60")
var o6V=_n('text')
_rz(z,o6V,'class',276,e,s,gg)
var f7V=_oz(z,277,e,s,gg)
_(o6V,f7V)
cs.pop()
_(b3V,o6V)
cs.pop()
_(oRV,b3V)
cs.push("pages/paper/index.wxml:view:97:10")
var c8V=_n('view')
_rz(z,c8V,'class',278,e,s,gg)
cs.push("pages/paper/index.wxml:text:97:32")
var h9V=_n('text')
var o0V=_oz(z,279,e,s,gg)
_(h9V,o0V)
cs.pop()
_(c8V,h9V)
cs.push("pages/paper/index.wxml:text:97:72")
var cAW=_n('text')
_rz(z,cAW,'class',280,e,s,gg)
var oBW=_oz(z,281,e,s,gg)
_(cAW,oBW)
cs.pop()
_(c8V,cAW)
cs.pop()
_(oRV,c8V)
cs.push("pages/paper/index.wxml:view:98:10")
var lCW=_n('view')
_rz(z,lCW,'class',282,e,s,gg)
cs.push("pages/paper/index.wxml:text:98:32")
var aDW=_n('text')
var tEW=_oz(z,283,e,s,gg)
_(aDW,tEW)
cs.pop()
_(lCW,aDW)
cs.push("pages/paper/index.wxml:text:98:75")
var eFW=_n('text')
_rz(z,eFW,'class',284,e,s,gg)
var bGW=_oz(z,285,e,s,gg)
_(eFW,bGW)
cs.pop()
_(lCW,eFW)
cs.pop()
_(oRV,lCW)
cs.push("pages/paper/index.wxml:view:99:10")
var oHW=_n('view')
_rz(z,oHW,'class',286,e,s,gg)
var xIW=_oz(z,287,e,s,gg)
_(oHW,xIW)
cs.pop()
_(oRV,oHW)
cs.pop()
_(aLV,oRV)
cs.pop()
}
aLV.wxXCkey=1
cs.pop()
_(oJO,lKV)
cs.push("pages/paper/index.wxml:view:102:6")
var oJW=_n('view')
_rz(z,oJW,'class',288,e,s,gg)
var fKW=_oz(z,289,e,s,gg)
_(oJW,fKW)
cs.pop()
_(oJO,oJW)
o4Q.wxXCkey=1
cs.pop()
}
else if(_oz(z,290,e,s,gg)){oJO.wxVkey=4
cs.push("pages/paper/index.wxml:block:104:4")
cs.push("pages/paper/index.wxml:view:105:6")
var cLW=_n('view')
_rz(z,cLW,'class',291,e,s,gg)
cs.push("pages/paper/index.wxml:view:106:8")
var hMW=_n('view')
_rz(z,hMW,'class',292,e,s,gg)
cs.push("pages/paper/index.wxml:input:106:30")
var cOW=_mz(z,'input',['bindinput',293,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'value',5],[],e,s,gg)
cs.pop()
_(hMW,cOW)
var oNW=_v()
_(hMW,oNW)
if(_oz(z,299,e,s,gg)){oNW.wxVkey=1
cs.push("pages/paper/index.wxml:view:106:195")
cs.push("pages/paper/index.wxml:view:106:195")
var oPW=_mz(z,'view',['bindtap',300,'class',1],[],e,s,gg)
var lQW=_oz(z,302,e,s,gg)
_(oPW,lQW)
cs.pop()
_(oNW,oPW)
cs.pop()
}
oNW.wxXCkey=1
cs.pop()
_(cLW,hMW)
cs.push("pages/paper/index.wxml:view:107:8")
var aRW=_n('view')
_rz(z,aRW,'class',303,e,s,gg)
var tSW=_v()
_(aRW,tSW)
cs.push("pages/paper/index.wxml:view:107:36")
var eTW=function(oVW,bUW,xWW,gg){
cs.push("pages/paper/index.wxml:view:107:36")
var fYW=_mz(z,'view',['bindtap',306,'class',1,'data-v',2],[],oVW,bUW,gg)
var cZW=_oz(z,309,oVW,bUW,gg)
_(fYW,cZW)
cs.pop()
_(xWW,fYW)
return xWW
}
_wp('pages/paper/index.wxml:view:107:36: wx:key="0" does not look like a valid key name.')
tSW.wxXCkey=2
_2z(z,304,eTW,e,s,gg,tSW,'item','index','0')
cs.pop()
cs.pop()
_(cLW,aRW)
cs.pop()
_(oJO,cLW)
cs.push("pages/paper/index.wxml:view:109:6")
var h1W=_n('view')
_rz(z,h1W,'class',310,e,s,gg)
var o2W=_v()
_(h1W,o2W)
if(_oz(z,311,e,s,gg)){o2W.wxVkey=1
cs.push("pages/paper/index.wxml:view:110:8")
cs.push("pages/paper/index.wxml:view:110:8")
var l5W=_mz(z,'view',['bindtap',312,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:110:64")
var a6W=_n('view')
_rz(z,a6W,'class',314,e,s,gg)
var t7W=_oz(z,315,e,s,gg)
_(a6W,t7W)
cs.pop()
_(l5W,a6W)
cs.push("pages/paper/index.wxml:image:110:158")
var e8W=_mz(z,'image',['class',316,'src',1],[],e,s,gg)
cs.pop()
_(l5W,e8W)
cs.pop()
_(o2W,l5W)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:111:8")
var b9W=_n('view')
_rz(z,b9W,'class',318,e,s,gg)
cs.push("pages/paper/index.wxml:view:111:42")
var o0W=_n('view')
_rz(z,o0W,'class',319,e,s,gg)
var xAX=_oz(z,320,e,s,gg)
_(o0W,xAX)
cs.pop()
_(b9W,o0W)
cs.push("pages/paper/index.wxml:view:111:87")
var oBX=_n('view')
_rz(z,oBX,'class',321,e,s,gg)
var fCX=_oz(z,322,e,s,gg)
_(oBX,fCX)
cs.pop()
_(b9W,oBX)
cs.push("pages/paper/index.wxml:view:111:131")
var cDX=_n('view')
_rz(z,cDX,'class',323,e,s,gg)
var hEX=_oz(z,324,e,s,gg)
_(cDX,hEX)
cs.pop()
_(b9W,cDX)
cs.pop()
_(h1W,b9W)
var oFX=_v()
_(h1W,oFX)
cs.push("pages/paper/index.wxml:view:112:8")
var cGX=function(lIX,oHX,aJX,gg){
cs.push("pages/paper/index.wxml:view:112:8")
var eLX=_mz(z,'view',['bindtap',327,'class',1,'data-v',2],[],lIX,oHX,gg)
cs.push("pages/paper/index.wxml:view:113:10")
var bMX=_n('view')
_rz(z,bMX,'class',330,lIX,oHX,gg)
cs.push("pages/paper/index.wxml:view:113:29")
var oNX=_n('view')
_rz(z,oNX,'class',331,lIX,oHX,gg)
cs.push("pages/paper/index.wxml:text:113:51")
var xOX=_n('text')
_rz(z,xOX,'class',332,lIX,oHX,gg)
var oPX=_oz(z,333,lIX,oHX,gg)
_(xOX,oPX)
cs.pop()
_(oNX,xOX)
cs.push("pages/paper/index.wxml:text:113:108")
var fQX=_n('text')
_rz(z,fQX,'class',334,lIX,oHX,gg)
var cRX=_oz(z,335,lIX,oHX,gg)
_(fQX,cRX)
cs.pop()
_(oNX,fQX)
cs.push("pages/paper/index.wxml:text:113:153")
var hSX=_n('text')
_rz(z,hSX,'class',336,lIX,oHX,gg)
var oTX=_oz(z,337,lIX,oHX,gg)
_(hSX,oTX)
cs.pop()
_(oNX,hSX)
cs.pop()
_(bMX,oNX)
cs.push("pages/paper/index.wxml:view:114:10")
var cUX=_n('view')
_rz(z,cUX,'class',338,lIX,oHX,gg)
var oVX=_oz(z,339,lIX,oHX,gg)
_(cUX,oVX)
cs.pop()
_(bMX,cUX)
cs.pop()
_(eLX,bMX)
cs.push("pages/paper/index.wxml:view:115:10")
var lWX=_n('view')
_rz(z,lWX,'class',340,lIX,oHX,gg)
var aXX=_oz(z,341,lIX,oHX,gg)
_(lWX,aXX)
cs.push("pages/paper/index.wxml:view:115:53")
var tYX=_n('view')
_rz(z,tYX,'class',342,lIX,oHX,gg)
var eZX=_oz(z,343,lIX,oHX,gg)
_(tYX,eZX)
cs.pop()
_(lWX,tYX)
cs.pop()
_(eLX,lWX)
cs.push("pages/paper/index.wxml:view:116:10")
var b1X=_n('view')
_rz(z,b1X,'class',344,lIX,oHX,gg)
var o2X=_oz(z,345,lIX,oHX,gg)
_(b1X,o2X)
cs.pop()
_(eLX,b1X)
cs.pop()
_(aJX,eLX)
return aJX
}
oFX.wxXCkey=2
_2z(z,325,cGX,e,s,gg,oFX,'item','index','symbol')
cs.pop()
var c3W=_v()
_(h1W,c3W)
if(_oz(z,346,e,s,gg)){c3W.wxVkey=1
cs.push("pages/paper/index.wxml:view:118:8")
cs.push("pages/paper/index.wxml:view:118:8")
var x3X=_mz(z,'view',['bindtap',347,'class',1],[],e,s,gg)
var o4X=_oz(z,349,e,s,gg)
_(x3X,o4X)
cs.pop()
_(c3W,x3X)
cs.pop()
}
var o4W=_v()
_(h1W,o4W)
if(_oz(z,350,e,s,gg)){o4W.wxVkey=1
cs.push("pages/paper/index.wxml:view:119:8")
cs.push("pages/paper/index.wxml:view:119:8")
var f5X=_n('view')
_rz(z,f5X,'class',351,e,s,gg)
var h7X=_oz(z,352,e,s,gg)
_(f5X,h7X)
var c6X=_v()
_(f5X,c6X)
if(_oz(z,353,e,s,gg)){c6X.wxVkey=1
cs.push("pages/paper/index.wxml:view:119:144")
cs.push("pages/paper/index.wxml:view:119:144")
var o8X=_mz(z,'view',['bindtap',354,'class',1,'data-v',2],[],e,s,gg)
var c9X=_oz(z,357,e,s,gg)
_(o8X,c9X)
cs.pop()
_(c6X,o8X)
cs.pop()
}
c6X.wxXCkey=1
cs.pop()
_(o4W,f5X)
cs.pop()
}
o2W.wxXCkey=1
c3W.wxXCkey=1
o4W.wxXCkey=1
cs.pop()
_(oJO,h1W)
cs.push("pages/paper/index.wxml:view:121:6")
var o0X=_n('view')
_rz(z,o0X,'class',358,e,s,gg)
var lAY=_oz(z,359,e,s,gg)
_(o0X,lAY)
cs.pop()
_(oJO,o0X)
cs.pop()
}
else if(_oz(z,360,e,s,gg)){oJO.wxVkey=5
cs.push("pages/paper/index.wxml:block:123:4")
cs.push("pages/paper/index.wxml:view:124:6")
var aBY=_n('view')
_rz(z,aBY,'class',361,e,s,gg)
cs.push("pages/paper/index.wxml:view:125:8")
var eDY=_mz(z,'view',['bindtap',362,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:126:10")
var bEY=_n('view')
_rz(z,bEY,'class',364,e,s,gg)
cs.push("pages/paper/index.wxml:view:127:12")
var oFY=_n('view')
_rz(z,oFY,'class',365,e,s,gg)
cs.push("pages/paper/index.wxml:view:127:34")
var xGY=_n('view')
_rz(z,xGY,'class',366,e,s,gg)
var oHY=_oz(z,367,e,s,gg)
_(xGY,oHY)
cs.pop()
_(oFY,xGY)
cs.push("pages/paper/index.wxml:view:127:85")
var fIY=_n('view')
_rz(z,fIY,'class',368,e,s,gg)
var cJY=_oz(z,369,e,s,gg)
_(fIY,cJY)
cs.pop()
_(oFY,fIY)
cs.push("pages/paper/index.wxml:view:127:127")
var hKY=_n('view')
_rz(z,hKY,'class',370,e,s,gg)
var oLY=_oz(z,371,e,s,gg)
_(hKY,oLY)
cs.pop()
_(oFY,hKY)
cs.pop()
_(bEY,oFY)
cs.push("pages/paper/index.wxml:view:128:12")
var cMY=_n('view')
_rz(z,cMY,'class',372,e,s,gg)
var oNY=_oz(z,373,e,s,gg)
_(cMY,oNY)
cs.pop()
_(bEY,cMY)
cs.push("pages/paper/index.wxml:view:129:12")
var lOY=_n('view')
_rz(z,lOY,'class',374,e,s,gg)
cs.push("pages/paper/index.wxml:view:129:41")
var aPY=_n('view')
_rz(z,aPY,'class',375,e,s,gg)
var tQY=_oz(z,376,e,s,gg)
_(aPY,tQY)
cs.pop()
_(lOY,aPY)
cs.push("pages/paper/index.wxml:text:129:79")
var eRY=_n('text')
_rz(z,eRY,'class',377,e,s,gg)
var bSY=_oz(z,378,e,s,gg)
_(eRY,bSY)
cs.pop()
_(lOY,eRY)
cs.pop()
_(bEY,lOY)
cs.pop()
_(eDY,bEY)
cs.push("pages/paper/index.wxml:view:131:10")
var oTY=_n('view')
_rz(z,oTY,'class',379,e,s,gg)
cs.push("pages/paper/index.wxml:view:131:41")
var xUY=_n('view')
_rz(z,xUY,'class',380,e,s,gg)
cs.pop()
_(oTY,xUY)
var oVY=_v()
_(oTY,oVY)
cs.push("pages/paper/index.wxml:view:131:67")
var fWY=function(hYY,cXY,oZY,gg){
cs.push("pages/paper/index.wxml:view:131:67")
var o2Y=_mz(z,'view',['class',383,'style',1],[],hYY,cXY,gg)
cs.pop()
_(oZY,o2Y)
return oZY
}
oVY.wxXCkey=2
_2z(z,381,fWY,e,s,gg,oVY,'item','index','index')
cs.pop()
cs.pop()
_(eDY,oTY)
cs.push("pages/paper/index.wxml:view:132:10")
var l3Y=_n('view')
_rz(z,l3Y,'class',385,e,s,gg)
var a4Y=_oz(z,386,e,s,gg)
_(l3Y,a4Y)
cs.pop()
_(eDY,l3Y)
cs.pop()
_(aBY,eDY)
cs.push("pages/paper/index.wxml:view:134:10")
var t5Y=_n('view')
_rz(z,t5Y,'class',387,e,s,gg)
cs.push("pages/paper/index.wxml:view:134:32")
var e6Y=_n('view')
_rz(z,e6Y,'class',388,e,s,gg)
var b7Y=_oz(z,389,e,s,gg)
_(e6Y,b7Y)
cs.pop()
_(t5Y,e6Y)
cs.push("pages/paper/index.wxml:view:135:12")
var o8Y=_mz(z,'view',['bindtap',390,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:136:14")
var x9Y=_mz(z,'image',['class',392,'src',1],[],e,s,gg)
cs.pop()
_(o8Y,x9Y)
var o0Y=_oz(z,394,e,s,gg)
_(o8Y,o0Y)
cs.pop()
_(t5Y,o8Y)
cs.pop()
_(aBY,t5Y)
var tCY=_v()
_(aBY,tCY)
if(_oz(z,395,e,s,gg)){tCY.wxVkey=1
cs.push("pages/paper/index.wxml:view:139:8")
cs.push("pages/paper/index.wxml:view:139:8")
var fAZ=_n('view')
_rz(z,fAZ,'class',396,e,s,gg)
var cBZ=_oz(z,397,e,s,gg)
_(fAZ,cBZ)
cs.pop()
_(tCY,fAZ)
cs.pop()
}
tCY.wxXCkey=1
cs.pop()
_(oJO,aBY)
cs.push("pages/paper/index.wxml:view:141:6")
var hCZ=_n('view')
_rz(z,hCZ,'class',398,e,s,gg)
cs.push("pages/paper/index.wxml:view:142:8")
var cEZ=_n('view')
_rz(z,cEZ,'class',399,e,s,gg)
cs.push("pages/paper/index.wxml:view:143:10")
var oFZ=_mz(z,'view',['bindtap',400,'class',1,'data-v',2],[],e,s,gg)
var lGZ=_oz(z,403,e,s,gg)
_(oFZ,lGZ)
cs.pop()
_(cEZ,oFZ)
cs.push("pages/paper/index.wxml:view:144:10")
var aHZ=_mz(z,'view',['bindtap',404,'class',1,'data-v',2],[],e,s,gg)
var tIZ=_oz(z,407,e,s,gg)
_(aHZ,tIZ)
cs.pop()
_(cEZ,aHZ)
cs.pop()
_(hCZ,cEZ)
cs.push("pages/paper/index.wxml:view:146:8")
var eJZ=_n('view')
_rz(z,eJZ,'class',408,e,s,gg)
cs.push("pages/paper/index.wxml:view:146:36")
var bKZ=_n('view')
_rz(z,bKZ,'class',409,e,s,gg)
var oLZ=_oz(z,410,e,s,gg)
_(bKZ,oLZ)
cs.pop()
_(eJZ,bKZ)
cs.push("pages/paper/index.wxml:view:146:109")
var xMZ=_n('view')
_rz(z,xMZ,'class',411,e,s,gg)
var oNZ=_oz(z,412,e,s,gg)
_(xMZ,oNZ)
cs.pop()
_(eJZ,xMZ)
cs.pop()
_(hCZ,eJZ)
cs.push("pages/paper/index.wxml:view:147:8")
var fOZ=_n('view')
_rz(z,fOZ,'class',413,e,s,gg)
cs.push("pages/paper/index.wxml:view:147:36")
var cPZ=_n('view')
_rz(z,cPZ,'class',414,e,s,gg)
var hQZ=_oz(z,415,e,s,gg)
_(cPZ,hQZ)
cs.pop()
_(fOZ,cPZ)
cs.push("pages/paper/index.wxml:view:147:91")
var oRZ=_n('view')
_rz(z,oRZ,'class',416,e,s,gg)
var cSZ=_oz(z,417,e,s,gg)
_(oRZ,cSZ)
cs.pop()
_(fOZ,oRZ)
cs.pop()
_(hCZ,fOZ)
cs.push("pages/paper/index.wxml:view:148:8")
var oTZ=_n('view')
_rz(z,oTZ,'class',418,e,s,gg)
cs.push("pages/paper/index.wxml:view:148:36")
var lUZ=_n('view')
_rz(z,lUZ,'class',419,e,s,gg)
var aVZ=_oz(z,420,e,s,gg)
_(lUZ,aVZ)
cs.pop()
_(oTZ,lUZ)
cs.push("pages/paper/index.wxml:view:148:73")
var tWZ=_mz(z,'view',['bindtap',421,'class',1,'data-v',2],[],e,s,gg)
var eXZ=_oz(z,424,e,s,gg)
_(tWZ,eXZ)
cs.pop()
_(oTZ,tWZ)
cs.pop()
_(hCZ,oTZ)
cs.push("pages/paper/index.wxml:view:149:8")
var bYZ=_n('view')
_rz(z,bYZ,'class',425,e,s,gg)
cs.push("pages/paper/index.wxml:view:150:10")
var oZZ=_mz(z,'view',['bindtap',426,'class',1,'data-v',2],[],e,s,gg)
var x1Z=_oz(z,429,e,s,gg)
_(oZZ,x1Z)
cs.pop()
_(bYZ,oZZ)
cs.push("pages/paper/index.wxml:input:151:10")
var o2Z=_mz(z,'input',['bindinput',430,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(bYZ,o2Z)
cs.push("pages/paper/index.wxml:view:152:10")
var f3Z=_mz(z,'view',['bindtap',437,'class',1,'data-v',2],[],e,s,gg)
var c4Z=_oz(z,440,e,s,gg)
_(f3Z,c4Z)
cs.pop()
_(bYZ,f3Z)
cs.pop()
_(hCZ,bYZ)
cs.push("pages/paper/index.wxml:view:154:8")
var h5Z=_n('view')
_rz(z,h5Z,'class',441,e,s,gg)
var o6Z=_v()
_(h5Z,o6Z)
cs.push("pages/paper/index.wxml:view:154:32")
var c7Z=function(l9Z,o8Z,a0Z,gg){
cs.push("pages/paper/index.wxml:view:154:32")
var eB1=_mz(z,'view',['bindtap',444,'class',1,'data-v',2],[],l9Z,o8Z,gg)
var bC1=_oz(z,447,l9Z,o8Z,gg)
_(eB1,bC1)
cs.pop()
_(a0Z,eB1)
return a0Z
}
o6Z.wxXCkey=2
_2z(z,442,c7Z,e,s,gg,o6Z,'item','index','*this')
cs.pop()
cs.pop()
_(hCZ,h5Z)
var oDZ=_v()
_(hCZ,oDZ)
if(_oz(z,448,e,s,gg)){oDZ.wxVkey=1
cs.push("pages/paper/index.wxml:view:155:8")
cs.push("pages/paper/index.wxml:view:155:8")
var oD1=_n('view')
_rz(z,oD1,'class',449,e,s,gg)
var xE1=_oz(z,450,e,s,gg)
_(oD1,xE1)
cs.pop()
_(oDZ,oD1)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:156:8")
var oF1=_n('view')
_rz(z,oF1,'class',451,e,s,gg)
cs.push("pages/paper/index.wxml:view:156:36")
var fG1=_n('view')
_rz(z,fG1,'class',452,e,s,gg)
var cH1=_oz(z,453,e,s,gg)
_(fG1,cH1)
cs.pop()
_(oF1,fG1)
cs.push("pages/paper/index.wxml:view:156:75")
var hI1=_n('view')
_rz(z,hI1,'class',454,e,s,gg)
var oJ1=_oz(z,455,e,s,gg)
_(hI1,oJ1)
cs.pop()
_(oF1,hI1)
cs.pop()
_(hCZ,oF1)
cs.push("pages/paper/index.wxml:view:157:8")
var cK1=_n('view')
_rz(z,cK1,'class',456,e,s,gg)
cs.push("pages/paper/index.wxml:text:157:36")
var oL1=_n('text')
var lM1=_oz(z,457,e,s,gg)
_(oL1,lM1)
cs.pop()
_(cK1,oL1)
cs.push("pages/paper/index.wxml:view:157:95")
var aN1=_n('view')
_rz(z,aN1,'class',458,e,s,gg)
var tO1=_oz(z,459,e,s,gg)
_(aN1,tO1)
cs.pop()
_(cK1,aN1)
cs.pop()
_(hCZ,cK1)
oDZ.wxXCkey=1
cs.pop()
_(oJO,hCZ)
cs.push("pages/paper/index.wxml:view:159:6")
var eP1=_n('view')
_rz(z,eP1,'class',460,e,s,gg)
var bQ1=_oz(z,461,e,s,gg)
_(eP1,bQ1)
cs.pop()
_(oJO,eP1)
cs.push("pages/paper/index.wxml:view:160:6")
var oR1=_n('view')
_rz(z,oR1,'class',462,e,s,gg)
cs.push("pages/paper/index.wxml:view:160:35")
var xS1=_mz(z,'view',['bindtap',463,'class',1],[],e,s,gg)
var oT1=_oz(z,465,e,s,gg)
_(xS1,oT1)
cs.pop()
_(oR1,xS1)
cs.pop()
_(oJO,oR1)
cs.pop()
}
else if(_oz(z,466,e,s,gg)){oJO.wxVkey=6
cs.push("pages/paper/index.wxml:block:162:4")
cs.push("pages/paper/index.wxml:view:163:6")
var oX1=_n('view')
_rz(z,oX1,'class',467,e,s,gg)
cs.push("pages/paper/index.wxml:view:164:8")
var oZ1=_n('view')
_rz(z,oZ1,'class',468,e,s,gg)
cs.push("pages/paper/index.wxml:view:165:10")
var l11=_n('view')
_rz(z,l11,'class',469,e,s,gg)
cs.push("pages/paper/index.wxml:view:165:32")
var a21=_n('view')
_rz(z,a21,'class',470,e,s,gg)
cs.pop()
_(l11,a21)
cs.push("pages/paper/index.wxml:view:166:12")
var t31=_n('view')
_rz(z,t31,'class',471,e,s,gg)
var e41=_oz(z,472,e,s,gg)
_(t31,e41)
cs.pop()
_(l11,t31)
cs.pop()
_(oZ1,l11)
cs.push("pages/paper/index.wxml:view:168:10")
var b51=_n('view')
_rz(z,b51,'class',473,e,s,gg)
var o61=_oz(z,474,e,s,gg)
_(b51,o61)
cs.pop()
_(oZ1,b51)
cs.pop()
_(oX1,oZ1)
var cY1=_v()
_(oX1,cY1)
if(_oz(z,475,e,s,gg)){cY1.wxVkey=1
cs.push("pages/paper/index.wxml:block:170:8")
cs.push("pages/paper/index.wxml:view:171:10")
var o81=_n('view')
_rz(z,o81,'class',476,e,s,gg)
var f91=_oz(z,477,e,s,gg)
_(o81,f91)
cs.pop()
_(cY1,o81)
cs.push("pages/paper/index.wxml:view:172:10")
var c01=_n('view')
_rz(z,c01,'class',478,e,s,gg)
var hA2=_oz(z,479,e,s,gg)
_(c01,hA2)
cs.pop()
_(cY1,c01)
var x71=_v()
_(cY1,x71)
if(_oz(z,480,e,s,gg)){x71.wxVkey=1
cs.push("pages/paper/index.wxml:view:173:10")
cs.push("pages/paper/index.wxml:view:173:10")
var oB2=_n('view')
_rz(z,oB2,'class',481,e,s,gg)
cs.push("pages/paper/index.wxml:view:174:12")
var cC2=_n('view')
_rz(z,cC2,'class',482,e,s,gg)
cs.push("pages/paper/index.wxml:text:174:34")
var oD2=_n('text')
var lE2=_oz(z,483,e,s,gg)
_(oD2,lE2)
cs.pop()
_(cC2,oD2)
cs.push("pages/paper/index.wxml:text:174:59")
var aF2=_n('text')
_rz(z,aF2,'class',484,e,s,gg)
var tG2=_oz(z,485,e,s,gg)
_(aF2,tG2)
cs.pop()
_(cC2,aF2)
cs.pop()
_(oB2,cC2)
cs.push("pages/paper/index.wxml:view:175:12")
var eH2=_n('view')
_rz(z,eH2,'class',486,e,s,gg)
cs.push("pages/paper/index.wxml:text:175:34")
var bI2=_n('text')
var oJ2=_oz(z,487,e,s,gg)
_(bI2,oJ2)
cs.pop()
_(eH2,bI2)
cs.push("pages/paper/index.wxml:text:175:59")
var xK2=_n('text')
_rz(z,xK2,'class',488,e,s,gg)
var oL2=_oz(z,489,e,s,gg)
_(xK2,oL2)
cs.pop()
_(eH2,xK2)
cs.pop()
_(oB2,eH2)
cs.push("pages/paper/index.wxml:view:176:12")
var fM2=_n('view')
_rz(z,fM2,'class',490,e,s,gg)
cs.push("pages/paper/index.wxml:text:176:34")
var cN2=_n('text')
var hO2=_oz(z,491,e,s,gg)
_(cN2,hO2)
cs.pop()
_(fM2,cN2)
cs.push("pages/paper/index.wxml:text:176:62")
var oP2=_n('text')
_rz(z,oP2,'class',492,e,s,gg)
var cQ2=_oz(z,493,e,s,gg)
_(oP2,cQ2)
cs.pop()
_(fM2,oP2)
cs.pop()
_(oB2,fM2)
cs.push("pages/paper/index.wxml:view:177:12")
var oR2=_n('view')
_rz(z,oR2,'class',494,e,s,gg)
cs.push("pages/paper/index.wxml:text:177:34")
var lS2=_n('text')
var aT2=_oz(z,495,e,s,gg)
_(lS2,aT2)
cs.pop()
_(oR2,lS2)
cs.push("pages/paper/index.wxml:text:177:59")
var tU2=_n('text')
_rz(z,tU2,'class',496,e,s,gg)
var eV2=_oz(z,497,e,s,gg)
_(tU2,eV2)
cs.pop()
_(oR2,tU2)
cs.pop()
_(oB2,oR2)
cs.push("pages/paper/index.wxml:view:178:12")
var bW2=_n('view')
_rz(z,bW2,'class',498,e,s,gg)
cs.push("pages/paper/index.wxml:view:179:14")
var oX2=_n('view')
_rz(z,oX2,'class',499,e,s,gg)
cs.push("pages/paper/index.wxml:text:179:33")
var xY2=_n('text')
var oZ2=_oz(z,500,e,s,gg)
_(xY2,oZ2)
cs.pop()
_(oX2,xY2)
cs.push("pages/paper/index.wxml:view:179:52")
var f12=_n('view')
_rz(z,f12,'class',501,e,s,gg)
var c22=_oz(z,502,e,s,gg)
_(f12,c22)
cs.pop()
_(oX2,f12)
cs.pop()
_(bW2,oX2)
cs.push("pages/paper/index.wxml:view:180:14")
var h32=_n('view')
_rz(z,h32,'class',503,e,s,gg)
cs.push("pages/paper/index.wxml:text:180:33")
var o42=_n('text')
var c52=_oz(z,504,e,s,gg)
_(o42,c52)
cs.pop()
_(h32,o42)
cs.push("pages/paper/index.wxml:view:180:52")
var o62=_n('view')
_rz(z,o62,'class',505,e,s,gg)
var l72=_oz(z,506,e,s,gg)
_(o62,l72)
cs.pop()
_(h32,o62)
cs.pop()
_(bW2,h32)
cs.push("pages/paper/index.wxml:view:181:14")
var a82=_n('view')
_rz(z,a82,'class',507,e,s,gg)
cs.push("pages/paper/index.wxml:text:181:33")
var t92=_n('text')
var e02=_oz(z,508,e,s,gg)
_(t92,e02)
cs.pop()
_(a82,t92)
cs.push("pages/paper/index.wxml:view:181:58")
var bA3=_n('view')
_rz(z,bA3,'class',509,e,s,gg)
var oB3=_oz(z,510,e,s,gg)
_(bA3,oB3)
cs.pop()
_(a82,bA3)
cs.pop()
_(bW2,a82)
cs.pop()
_(oB2,bW2)
cs.pop()
_(x71,oB2)
cs.pop()
}
else{x71.wxVkey=2
cs.push("pages/paper/index.wxml:view:184:10")
cs.push("pages/paper/index.wxml:view:184:10")
var xC3=_n('view')
_rz(z,xC3,'class',511,e,s,gg)
cs.push("pages/paper/index.wxml:view:185:12")
var fE3=_n('view')
_rz(z,fE3,'class',512,e,s,gg)
cs.push("pages/paper/index.wxml:text:185:34")
var cF3=_n('text')
var hG3=_oz(z,513,e,s,gg)
_(cF3,hG3)
cs.pop()
_(fE3,cF3)
cs.push("pages/paper/index.wxml:text:185:59")
var oH3=_n('text')
_rz(z,oH3,'class',514,e,s,gg)
var cI3=_oz(z,515,e,s,gg)
_(oH3,cI3)
cs.pop()
_(fE3,oH3)
cs.pop()
_(xC3,fE3)
cs.push("pages/paper/index.wxml:view:186:12")
var oJ3=_n('view')
_rz(z,oJ3,'class',516,e,s,gg)
cs.push("pages/paper/index.wxml:text:186:34")
var lK3=_n('text')
var aL3=_oz(z,517,e,s,gg)
_(lK3,aL3)
cs.pop()
_(oJ3,lK3)
cs.push("pages/paper/index.wxml:text:186:65")
var tM3=_n('text')
_rz(z,tM3,'class',518,e,s,gg)
var eN3=_oz(z,519,e,s,gg)
_(tM3,eN3)
cs.pop()
_(oJ3,tM3)
cs.pop()
_(xC3,oJ3)
var oD3=_v()
_(xC3,oD3)
if(_oz(z,520,e,s,gg)){oD3.wxVkey=1
cs.push("pages/paper/index.wxml:view:187:12")
cs.push("pages/paper/index.wxml:view:187:12")
var bO3=_n('view')
_rz(z,bO3,'class',521,e,s,gg)
cs.push("pages/paper/index.wxml:text:187:57")
var oP3=_n('text')
var xQ3=_oz(z,522,e,s,gg)
_(oP3,xQ3)
cs.pop()
_(bO3,oP3)
cs.push("pages/paper/index.wxml:text:187:98")
var oR3=_n('text')
_rz(z,oR3,'class',523,e,s,gg)
var fS3=_oz(z,524,e,s,gg)
_(oR3,fS3)
cs.pop()
_(bO3,oR3)
cs.pop()
_(oD3,bO3)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:188:12")
var cT3=_n('view')
_rz(z,cT3,'class',525,e,s,gg)
cs.push("pages/paper/index.wxml:text:188:34")
var hU3=_n('text')
var oV3=_oz(z,526,e,s,gg)
_(hU3,oV3)
cs.pop()
_(cT3,hU3)
cs.push("pages/paper/index.wxml:text:188:59")
var cW3=_n('text')
_rz(z,cW3,'class',527,e,s,gg)
var oX3=_oz(z,528,e,s,gg)
_(cW3,oX3)
cs.pop()
_(cT3,cW3)
cs.pop()
_(xC3,cT3)
cs.push("pages/paper/index.wxml:view:189:12")
var lY3=_n('view')
_rz(z,lY3,'class',529,e,s,gg)
cs.push("pages/paper/index.wxml:text:189:34")
var aZ3=_n('text')
var t13=_oz(z,530,e,s,gg)
_(aZ3,t13)
cs.pop()
_(lY3,aZ3)
cs.push("pages/paper/index.wxml:text:189:59")
var e23=_n('text')
_rz(z,e23,'class',531,e,s,gg)
var b33=_oz(z,532,e,s,gg)
_(e23,b33)
cs.pop()
_(lY3,e23)
cs.pop()
_(xC3,lY3)
cs.push("pages/paper/index.wxml:view:190:12")
var o43=_n('view')
_rz(z,o43,'class',533,e,s,gg)
cs.push("pages/paper/index.wxml:text:190:34")
var x53=_n('text')
var o63=_oz(z,534,e,s,gg)
_(x53,o63)
cs.pop()
_(o43,x53)
cs.push("pages/paper/index.wxml:text:190:59")
var f73=_n('text')
_rz(z,f73,'class',535,e,s,gg)
var c83=_oz(z,536,e,s,gg)
_(f73,c83)
cs.pop()
_(o43,f73)
cs.pop()
_(xC3,o43)
cs.push("pages/paper/index.wxml:view:191:12")
var h93=_n('view')
_rz(z,h93,'class',537,e,s,gg)
cs.push("pages/paper/index.wxml:text:191:34")
var o03=_n('text')
var cA4=_oz(z,538,e,s,gg)
_(o03,cA4)
cs.pop()
_(h93,o03)
cs.push("pages/paper/index.wxml:text:191:59")
var oB4=_n('text')
_rz(z,oB4,'class',539,e,s,gg)
var lC4=_oz(z,540,e,s,gg)
_(oB4,lC4)
cs.pop()
_(h93,oB4)
cs.pop()
_(xC3,h93)
oD3.wxXCkey=1
cs.pop()
_(x71,xC3)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:193:10")
var aD4=_n('view')
_rz(z,aD4,'class',541,e,s,gg)
var tE4=_oz(z,542,e,s,gg)
_(aD4,tE4)
cs.pop()
_(cY1,aD4)
x71.wxXCkey=1
cs.pop()
}
else{cY1.wxVkey=2
cs.push("pages/paper/index.wxml:block:195:8")
cs.push("pages/paper/index.wxml:view:196:10")
var bG4=_n('view')
_rz(z,bG4,'class',543,e,s,gg)
cs.push("pages/paper/index.wxml:text:196:43")
var oH4=_n('text')
_rz(z,oH4,'class',544,e,s,gg)
var xI4=_oz(z,545,e,s,gg)
_(oH4,xI4)
cs.pop()
_(bG4,oH4)
cs.push("pages/paper/index.wxml:text:196:85")
var oJ4=_n('text')
_rz(z,oJ4,'class',546,e,s,gg)
var fK4=_oz(z,547,e,s,gg)
_(oJ4,fK4)
cs.pop()
_(bG4,oJ4)
cs.pop()
_(cY1,bG4)
cs.push("pages/paper/index.wxml:view:197:10")
var cL4=_n('view')
_rz(z,cL4,'class',548,e,s,gg)
cs.push("pages/paper/index.wxml:view:198:12")
var hM4=_mz(z,'view',['bindtap',549,'class',1,'data-v',2],[],e,s,gg)
var oN4=_oz(z,552,e,s,gg)
_(hM4,oN4)
cs.pop()
_(cL4,hM4)
cs.push("pages/paper/index.wxml:view:199:12")
var cO4=_mz(z,'view',['bindtap',553,'class',1,'data-v',2],[],e,s,gg)
var oP4=_oz(z,556,e,s,gg)
_(cO4,oP4)
cs.pop()
_(cL4,cO4)
cs.pop()
_(cY1,cL4)
var eF4=_v()
_(cY1,eF4)
if(_oz(z,557,e,s,gg)){eF4.wxVkey=1
cs.push("pages/paper/index.wxml:view:201:10")
cs.push("pages/paper/index.wxml:view:201:10")
var lQ4=_n('view')
_rz(z,lQ4,'class',558,e,s,gg)
cs.push("pages/paper/index.wxml:view:202:12")
var aR4=_n('view')
_rz(z,aR4,'class',559,e,s,gg)
cs.push("pages/paper/index.wxml:view:202:34")
var tS4=_n('view')
_rz(z,tS4,'class',560,e,s,gg)
cs.push("pages/paper/index.wxml:view:202:56")
var eT4=_n('view')
_rz(z,eT4,'class',561,e,s,gg)
cs.pop()
_(tS4,eT4)
cs.push("pages/paper/index.wxml:text:202:117")
var bU4=_n('text')
var oV4=_oz(z,562,e,s,gg)
_(bU4,oV4)
cs.pop()
_(tS4,bU4)
cs.pop()
_(aR4,tS4)
cs.push("pages/paper/index.wxml:view:202:149")
var xW4=_mz(z,'view',['bindtap',563,'class',1],[],e,s,gg)
var oX4=_oz(z,565,e,s,gg)
_(xW4,oX4)
cs.pop()
_(aR4,xW4)
cs.pop()
_(lQ4,aR4)
cs.push("pages/paper/index.wxml:view:203:12")
var fY4=_n('view')
_rz(z,fY4,'class',566,e,s,gg)
var cZ4=_oz(z,567,e,s,gg)
_(fY4,cZ4)
cs.pop()
_(lQ4,fY4)
cs.pop()
_(eF4,lQ4)
cs.pop()
}
else{eF4.wxVkey=2
cs.push("pages/paper/index.wxml:view:205:10")
cs.push("pages/paper/index.wxml:view:205:10")
var h14=_n('view')
_rz(z,h14,'class',568,e,s,gg)
var o24=_oz(z,569,e,s,gg)
_(h14,o24)
cs.pop()
_(eF4,h14)
cs.pop()
}
eF4.wxXCkey=1
cs.pop()
}
cY1.wxXCkey=1
cs.pop()
_(oJO,oX1)
var fU1=_v()
_(oJO,fU1)
if(_oz(z,570,e,s,gg)){fU1.wxVkey=1
cs.push("pages/paper/index.wxml:block:208:6")
cs.push("pages/paper/index.wxml:view:209:8")
var o44=_n('view')
_rz(z,o44,'class',571,e,s,gg)
cs.push("pages/paper/index.wxml:view:210:10")
var l54=_n('view')
_rz(z,l54,'class',572,e,s,gg)
var a64=_oz(z,573,e,s,gg)
_(l54,a64)
cs.pop()
_(o44,l54)
var t74=_v()
_(o44,t74)
cs.push("pages/paper/index.wxml:view:211:10")
var e84=function(o04,b94,xA5,gg){
cs.push("pages/paper/index.wxml:view:211:10")
var fC5=_mz(z,'view',['bindtap',576,'class',1,'data-v',2],[],o04,b94,gg)
cs.push("pages/paper/index.wxml:view:212:12")
var cD5=_n('view')
_rz(z,cD5,'class',579,o04,b94,gg)
var hE5=_oz(z,580,o04,b94,gg)
_(cD5,hE5)
cs.pop()
_(fC5,cD5)
cs.push("pages/paper/index.wxml:view:213:12")
var oF5=_n('view')
_rz(z,oF5,'class',581,o04,b94,gg)
cs.push("pages/paper/index.wxml:view:213:31")
var cG5=_n('view')
_rz(z,cG5,'class',582,o04,b94,gg)
var oH5=_oz(z,583,o04,b94,gg)
_(cG5,oH5)
cs.pop()
_(oF5,cG5)
cs.push("pages/paper/index.wxml:view:213:75")
var lI5=_n('view')
_rz(z,lI5,'class',584,o04,b94,gg)
var aJ5=_oz(z,585,o04,b94,gg)
_(lI5,aJ5)
cs.pop()
_(oF5,lI5)
cs.pop()
_(fC5,oF5)
cs.push("pages/paper/index.wxml:view:214:12")
var tK5=_n('view')
_rz(z,tK5,'class',586,o04,b94,gg)
var eL5=_v()
_(tK5,eL5)
if(_oz(z,587,o04,b94,gg)){eL5.wxVkey=1
cs.push("pages/paper/index.wxml:view:214:77")
cs.push("pages/paper/index.wxml:view:214:77")
var bM5=_n('view')
_rz(z,bM5,'class',588,o04,b94,gg)
cs.pop()
_(eL5,bM5)
cs.pop()
}
eL5.wxXCkey=1
cs.pop()
_(fC5,tK5)
cs.pop()
_(xA5,fC5)
return xA5
}
t74.wxXCkey=2
_2z(z,574,e84,e,s,gg,t74,'item','index','key')
cs.pop()
cs.pop()
_(fU1,o44)
var c34=_v()
_(fU1,c34)
if(_oz(z,589,e,s,gg)){c34.wxVkey=1
cs.push("pages/paper/index.wxml:view:217:8")
cs.push("pages/paper/index.wxml:view:217:8")
var oN5=_n('view')
_rz(z,oN5,'class',590,e,s,gg)
cs.push("pages/paper/index.wxml:view:218:10")
var xO5=_n('view')
_rz(z,xO5,'class',591,e,s,gg)
cs.push("pages/paper/index.wxml:view:218:32")
var oP5=_n('view')
_rz(z,oP5,'class',592,e,s,gg)
var fQ5=_oz(z,593,e,s,gg)
_(oP5,fQ5)
cs.pop()
_(xO5,oP5)
cs.push("pages/paper/index.wxml:text:218:74")
var cR5=_n('text')
_rz(z,cR5,'class',594,e,s,gg)
var hS5=_oz(z,595,e,s,gg)
_(cR5,hS5)
cs.pop()
_(xO5,cR5)
cs.pop()
_(oN5,xO5)
cs.push("pages/paper/index.wxml:view:219:10")
var oT5=_n('view')
_rz(z,oT5,'class',596,e,s,gg)
var cU5=_v()
_(oT5,cU5)
cs.push("pages/paper/index.wxml:view:219:38")
var oV5=function(aX5,lW5,tY5,gg){
cs.push("pages/paper/index.wxml:view:219:38")
var b15=_mz(z,'view',['bindtap',599,'class',1,'data-v',2],[],aX5,lW5,gg)
var o25=_oz(z,602,aX5,lW5,gg)
_(b15,o25)
cs.pop()
_(tY5,b15)
return tY5
}
cU5.wxXCkey=2
_2z(z,597,oV5,e,s,gg,cU5,'item','index','*this')
cs.pop()
cs.pop()
_(oN5,oT5)
cs.push("pages/paper/index.wxml:view:220:10")
var x35=_n('view')
_rz(z,x35,'class',603,e,s,gg)
var o45=_v()
_(x35,o45)
cs.push("pages/paper/index.wxml:view:221:12")
var f55=function(h75,c65,o85,gg){
cs.push("pages/paper/index.wxml:view:221:12")
var o05=_n('view')
_rz(z,o05,'class',606,h75,c65,gg)
cs.push("pages/paper/index.wxml:view:222:14")
var lA6=_n('view')
var aB6=_oz(z,607,h75,c65,gg)
_(lA6,aB6)
cs.pop()
_(o05,lA6)
cs.push("pages/paper/index.wxml:view:223:14")
var tC6=_n('view')
_rz(z,tC6,'class',608,h75,c65,gg)
cs.push("pages/paper/index.wxml:input:223:40")
var eD6=_mz(z,'input',['ariaLabel',609,'bindinput',1,'class',2,'data-v',3,'maxlength',4,'type',5,'value',6],[],h75,c65,gg)
cs.pop()
_(tC6,eD6)
cs.push("pages/paper/index.wxml:text:223:196")
var bE6=_n('text')
var oF6=_oz(z,616,h75,c65,gg)
_(bE6,oF6)
cs.pop()
_(tC6,bE6)
cs.pop()
_(o05,tC6)
cs.pop()
_(o85,o05)
return o85
}
_wp('pages/paper/index.wxml:view:221:12: wx:key="0" does not look like a valid key name.')
o45.wxXCkey=2
_2z(z,604,f55,e,s,gg,o45,'item','index','0')
cs.pop()
cs.pop()
_(oN5,x35)
cs.push("pages/paper/index.wxml:view:226:10")
var xG6=_n('view')
_rz(z,xG6,'class',617,e,s,gg)
var oH6=_oz(z,618,e,s,gg)
_(xG6,oH6)
cs.pop()
_(oN5,xG6)
cs.push("pages/paper/index.wxml:view:227:10")
var fI6=_n('view')
_rz(z,fI6,'class',619,e,s,gg)
var cJ6=_oz(z,620,e,s,gg)
_(fI6,cJ6)
cs.pop()
_(oN5,fI6)
cs.pop()
_(c34,oN5)
cs.pop()
}
else{c34.wxVkey=2
cs.push("pages/paper/index.wxml:view:229:8")
cs.push("pages/paper/index.wxml:view:229:8")
var hK6=_n('view')
_rz(z,hK6,'class',621,e,s,gg)
cs.push("pages/paper/index.wxml:view:230:10")
var oL6=_n('view')
_rz(z,oL6,'class',622,e,s,gg)
cs.push("pages/paper/index.wxml:view:230:32")
var cM6=_n('view')
_rz(z,cM6,'class',623,e,s,gg)
var oN6=_oz(z,624,e,s,gg)
_(cM6,oN6)
cs.pop()
_(oL6,cM6)
cs.push("pages/paper/index.wxml:text:230:74")
var lO6=_n('text')
_rz(z,lO6,'class',625,e,s,gg)
var aP6=_oz(z,626,e,s,gg)
_(lO6,aP6)
cs.pop()
_(oL6,lO6)
cs.pop()
_(hK6,oL6)
cs.push("pages/paper/index.wxml:view:231:10")
var tQ6=_n('view')
_rz(z,tQ6,'class',627,e,s,gg)
var eR6=_v()
_(tQ6,eR6)
cs.push("pages/paper/index.wxml:view:231:38")
var bS6=function(xU6,oT6,oV6,gg){
cs.push("pages/paper/index.wxml:view:231:38")
var cX6=_mz(z,'view',['bindtap',630,'class',1,'data-v',2],[],xU6,oT6,gg)
var hY6=_oz(z,633,xU6,oT6,gg)
_(cX6,hY6)
cs.pop()
_(oV6,cX6)
return oV6
}
_wp('pages/paper/index.wxml:view:231:38: wx:key="0" does not look like a valid key name.')
eR6.wxXCkey=2
_2z(z,628,bS6,e,s,gg,eR6,'item','index','0')
cs.pop()
cs.pop()
_(hK6,tQ6)
cs.push("pages/paper/index.wxml:view:232:10")
var oZ6=_n('view')
_rz(z,oZ6,'class',634,e,s,gg)
var c16=_oz(z,635,e,s,gg)
_(oZ6,c16)
cs.pop()
_(hK6,oZ6)
cs.pop()
_(c34,hK6)
cs.pop()
}
c34.wxXCkey=1
cs.pop()
}
var cV1=_v()
_(oJO,cV1)
if(_oz(z,636,e,s,gg)){cV1.wxVkey=1
cs.push("pages/paper/index.wxml:view:235:6")
cs.push("pages/paper/index.wxml:view:235:6")
var o26=_n('view')
_rz(z,o26,'class',637,e,s,gg)
cs.push("pages/paper/index.wxml:view:236:8")
var a46=_n('view')
_rz(z,a46,'class',638,e,s,gg)
var t56=_oz(z,639,e,s,gg)
_(a46,t56)
cs.push("pages/paper/index.wxml:text:236:40")
var e66=_n('text')
_rz(z,e66,'class',640,e,s,gg)
var b76=_oz(z,641,e,s,gg)
_(e66,b76)
cs.pop()
_(a46,e66)
cs.pop()
_(o26,a46)
var l36=_v()
_(o26,l36)
if(_oz(z,642,e,s,gg)){l36.wxVkey=1
cs.push("pages/paper/index.wxml:view:237:8")
cs.push("pages/paper/index.wxml:view:237:8")
var o86=_n('view')
_rz(z,o86,'class',643,e,s,gg)
var x96=_oz(z,644,e,s,gg)
_(o86,x96)
cs.pop()
_(l36,o86)
cs.pop()
}
var o06=_v()
_(o26,o06)
cs.push("pages/paper/index.wxml:view:238:8")
var fA7=function(hC7,cB7,oD7,gg){
cs.push("pages/paper/index.wxml:view:238:8")
var oF7=_n('view')
_rz(z,oF7,'class',647,hC7,cB7,gg)
cs.push("pages/paper/index.wxml:view:239:10")
var tI7=_n('view')
_rz(z,tI7,'class',648,hC7,cB7,gg)
cs.push("pages/paper/index.wxml:view:239:32")
var eJ7=_n('view')
_rz(z,eJ7,'class',649,hC7,cB7,gg)
cs.push("pages/paper/index.wxml:text:239:54")
var bK7=_n('text')
_rz(z,bK7,'class',650,hC7,cB7,gg)
var oL7=_oz(z,651,hC7,cB7,gg)
_(bK7,oL7)
cs.pop()
_(eJ7,bK7)
cs.push("pages/paper/index.wxml:text:239:99")
var xM7=_n('text')
_rz(z,xM7,'class',652,hC7,cB7,gg)
var oN7=_oz(z,653,hC7,cB7,gg)
_(xM7,oN7)
cs.pop()
_(eJ7,xM7)
cs.pop()
_(tI7,eJ7)
cs.push("pages/paper/index.wxml:text:239:151")
var fO7=_n('text')
_rz(z,fO7,'class',654,hC7,cB7,gg)
var cP7=_oz(z,655,hC7,cB7,gg)
_(fO7,cP7)
cs.pop()
_(tI7,fO7)
cs.pop()
_(oF7,tI7)
cs.push("pages/paper/index.wxml:view:240:10")
var hQ7=_n('view')
_rz(z,hQ7,'class',656,hC7,cB7,gg)
cs.push("pages/paper/index.wxml:text:240:32")
var oR7=_n('text')
_rz(z,oR7,'class',657,hC7,cB7,gg)
var cS7=_oz(z,658,hC7,cB7,gg)
_(oR7,cS7)
cs.pop()
_(hQ7,oR7)
cs.push("pages/paper/index.wxml:text:240:112")
var oT7=_n('text')
_rz(z,oT7,'class',659,hC7,cB7,gg)
var lU7=_oz(z,660,hC7,cB7,gg)
_(oT7,lU7)
cs.pop()
_(hQ7,oT7)
cs.pop()
_(oF7,hQ7)
var lG7=_v()
_(oF7,lG7)
if(_oz(z,661,hC7,cB7,gg)){lG7.wxVkey=1
cs.push("pages/paper/index.wxml:view:241:10")
cs.push("pages/paper/index.wxml:view:241:10")
var aV7=_n('view')
_rz(z,aV7,'class',662,hC7,cB7,gg)
cs.push("pages/paper/index.wxml:view:242:12")
var tW7=_n('view')
_rz(z,tW7,'class',663,hC7,cB7,gg)
var eX7=_oz(z,664,hC7,cB7,gg)
_(tW7,eX7)
cs.push("pages/paper/index.wxml:view:242:43")
var bY7=_n('view')
_rz(z,bY7,'class',665,hC7,cB7,gg)
var oZ7=_oz(z,666,hC7,cB7,gg)
_(bY7,oZ7)
cs.pop()
_(tW7,bY7)
cs.pop()
_(aV7,tW7)
cs.push("pages/paper/index.wxml:view:243:12")
var x17=_n('view')
_rz(z,x17,'class',667,hC7,cB7,gg)
var o27=_oz(z,668,hC7,cB7,gg)
_(x17,o27)
cs.push("pages/paper/index.wxml:view:243:40")
var f37=_n('view')
_rz(z,f37,'class',669,hC7,cB7,gg)
var c47=_oz(z,670,hC7,cB7,gg)
_(f37,c47)
cs.pop()
_(x17,f37)
cs.pop()
_(aV7,x17)
cs.push("pages/paper/index.wxml:view:244:12")
var h57=_n('view')
_rz(z,h57,'class',671,hC7,cB7,gg)
var o67=_oz(z,672,hC7,cB7,gg)
_(h57,o67)
cs.push("pages/paper/index.wxml:view:244:46")
var c77=_n('view')
_rz(z,c77,'class',673,hC7,cB7,gg)
var o87=_oz(z,674,hC7,cB7,gg)
_(c77,o87)
cs.pop()
_(h57,c77)
cs.pop()
_(aV7,h57)
cs.pop()
_(lG7,aV7)
cs.pop()
}
var aH7=_v()
_(oF7,aH7)
if(_oz(z,675,hC7,cB7,gg)){aH7.wxVkey=1
cs.push("pages/paper/index.wxml:view:246:10")
cs.push("pages/paper/index.wxml:view:246:10")
var l97=_n('view')
_rz(z,l97,'class',676,hC7,cB7,gg)
var a07=_oz(z,677,hC7,cB7,gg)
_(l97,a07)
cs.pop()
_(aH7,l97)
cs.pop()
}
lG7.wxXCkey=1
aH7.wxXCkey=1
cs.pop()
_(oD7,oF7)
return oD7
}
o06.wxXCkey=2
_2z(z,645,fA7,e,s,gg,o06,'item','index','symbol')
cs.pop()
l36.wxXCkey=1
cs.pop()
_(cV1,o26)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:249:6")
var tA8=_n('view')
_rz(z,tA8,'class',678,e,s,gg)
cs.push("pages/paper/index.wxml:view:250:8")
var bC8=_n('view')
_rz(z,bC8,'class',679,e,s,gg)
var oD8=_oz(z,680,e,s,gg)
_(bC8,oD8)
cs.pop()
_(tA8,bC8)
cs.push("pages/paper/index.wxml:view:251:8")
var xE8=_n('view')
_rz(z,xE8,'class',681,e,s,gg)
var oF8=_oz(z,682,e,s,gg)
_(xE8,oF8)
cs.pop()
_(tA8,xE8)
var eB8=_v()
_(tA8,eB8)
if(_oz(z,683,e,s,gg)){eB8.wxVkey=1
cs.push("pages/paper/index.wxml:view:252:8")
cs.push("pages/paper/index.wxml:view:252:8")
var fG8=_n('view')
_rz(z,fG8,'class',684,e,s,gg)
var cH8=_oz(z,685,e,s,gg)
_(fG8,cH8)
cs.pop()
_(eB8,fG8)
cs.pop()
}
else{eB8.wxVkey=2
cs.push("pages/paper/index.wxml:view:253:8")
cs.push("pages/paper/index.wxml:view:253:8")
var hI8=_n('view')
_rz(z,hI8,'class',686,e,s,gg)
var oJ8=_oz(z,687,e,s,gg)
_(hI8,oJ8)
cs.pop()
_(eB8,hI8)
cs.pop()
}
eB8.wxXCkey=1
cs.pop()
_(oJO,tA8)
var hW1=_v()
_(oJO,hW1)
if(_oz(z,688,e,s,gg)){hW1.wxVkey=1
cs.push("pages/paper/index.wxml:view:255:6")
cs.push("pages/paper/index.wxml:view:255:6")
var cK8=_n('view')
_rz(z,cK8,'class',689,e,s,gg)
cs.push("pages/paper/index.wxml:view:256:8")
var oL8=_n('view')
_rz(z,oL8,'class',690,e,s,gg)
var lM8=_oz(z,691,e,s,gg)
_(oL8,lM8)
cs.push("pages/paper/index.wxml:text:256:40")
var aN8=_n('text')
_rz(z,aN8,'class',692,e,s,gg)
var tO8=_oz(z,693,e,s,gg)
_(aN8,tO8)
cs.pop()
_(oL8,aN8)
cs.pop()
_(cK8,oL8)
var eP8=_v()
_(cK8,eP8)
cs.push("pages/paper/index.wxml:view:257:8")
var bQ8=function(xS8,oR8,oT8,gg){
cs.push("pages/paper/index.wxml:view:257:8")
var cV8=_n('view')
_rz(z,cV8,'class',696,xS8,oR8,gg)
cs.push("pages/paper/index.wxml:view:258:10")
var hW8=_n('view')
_rz(z,hW8,'class',697,xS8,oR8,gg)
cs.push("pages/paper/index.wxml:view:258:32")
var oX8=_n('view')
_rz(z,oX8,'class',698,xS8,oR8,gg)
var cY8=_oz(z,699,xS8,oR8,gg)
_(oX8,cY8)
cs.pop()
_(hW8,oX8)
cs.push("pages/paper/index.wxml:view:258:76")
var oZ8=_n('view')
_rz(z,oZ8,'class',700,xS8,oR8,gg)
var l18=_oz(z,701,xS8,oR8,gg)
_(oZ8,l18)
cs.pop()
_(hW8,oZ8)
cs.pop()
_(cV8,hW8)
cs.push("pages/paper/index.wxml:view:259:10")
var a28=_n('view')
_rz(z,a28,'class',702,xS8,oR8,gg)
var t38=_oz(z,703,xS8,oR8,gg)
_(a28,t38)
cs.pop()
_(cV8,a28)
cs.push("pages/paper/index.wxml:view:260:10")
var e48=_n('view')
_rz(z,e48,'class',704,xS8,oR8,gg)
var b58=_oz(z,705,xS8,oR8,gg)
_(e48,b58)
cs.pop()
_(cV8,e48)
var o68=_v()
_(cV8,o68)
cs.push("pages/paper/index.wxml:view:261:10")
var x78=function(f98,o88,c08,gg){
cs.push("pages/paper/index.wxml:view:261:10")
var oB9=_n('view')
_rz(z,oB9,'class',709,f98,o88,gg)
var cC9=_oz(z,710,f98,o88,gg)
_(oB9,cC9)
cs.pop()
_(c08,oB9)
return c08
}
o68.wxXCkey=2
_2z(z,707,x78,xS8,oR8,gg,o68,'note','index','*this')
cs.pop()
cs.pop()
_(oT8,cV8)
return oT8
}
eP8.wxXCkey=2
_2z(z,694,bQ8,e,s,gg,eP8,'item','index','key')
cs.pop()
cs.pop()
_(hW1,cK8)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:264:6")
var oD9=_n('view')
_rz(z,oD9,'class',711,e,s,gg)
var lE9=_v()
_(oD9,lE9)
if(_oz(z,712,e,s,gg)){lE9.wxVkey=1
cs.push("pages/paper/index.wxml:view:265:8")
cs.push("pages/paper/index.wxml:view:265:8")
var aF9=_mz(z,'view',['bindtap',713,'class',1],[],e,s,gg)
var tG9=_oz(z,715,e,s,gg)
_(aF9,tG9)
cs.pop()
_(lE9,aF9)
cs.pop()
}
else{lE9.wxVkey=2
cs.push("pages/paper/index.wxml:view:266:8")
cs.push("pages/paper/index.wxml:view:266:8")
var eH9=_mz(z,'view',['bindtap',716,'class',1],[],e,s,gg)
var bI9=_oz(z,718,e,s,gg)
_(eH9,bI9)
cs.pop()
_(lE9,eH9)
cs.pop()
}
lE9.wxXCkey=1
cs.pop()
_(oJO,oD9)
fU1.wxXCkey=1
cV1.wxXCkey=1
hW1.wxXCkey=1
cs.pop()
}
else if(_oz(z,719,e,s,gg)){oJO.wxVkey=7
cs.push("pages/paper/index.wxml:block:269:4")
cs.push("pages/paper/index.wxml:view:270:6")
var oJ9=_n('view')
_rz(z,oJ9,'class',720,e,s,gg)
cs.push("pages/paper/index.wxml:view:271:8")
var xK9=_n('view')
_rz(z,xK9,'class',721,e,s,gg)
cs.push("pages/paper/index.wxml:view:271:30")
var oL9=_n('view')
_rz(z,oL9,'class',722,e,s,gg)
var fM9=_oz(z,723,e,s,gg)
_(oL9,fM9)
cs.pop()
_(xK9,oL9)
cs.push("pages/paper/index.wxml:view:271:72")
var cN9=_n('view')
_rz(z,cN9,'class',724,e,s,gg)
var hO9=_oz(z,725,e,s,gg)
_(cN9,hO9)
cs.pop()
_(xK9,cN9)
cs.pop()
_(oJ9,xK9)
cs.push("pages/paper/index.wxml:view:272:8")
var oP9=_n('view')
_rz(z,oP9,'class',726,e,s,gg)
cs.push("pages/paper/index.wxml:view:272:36")
var cQ9=_mz(z,'view',['bindtap',727,'class',1,'data-v',2],[],e,s,gg)
var oR9=_oz(z,730,e,s,gg)
_(cQ9,oR9)
cs.pop()
_(oP9,cQ9)
cs.push("pages/paper/index.wxml:view:272:132")
var lS9=_mz(z,'view',['bindtap',731,'class',1,'data-v',2],[],e,s,gg)
var aT9=_oz(z,734,e,s,gg)
_(lS9,aT9)
cs.pop()
_(oP9,lS9)
cs.pop()
_(oJ9,oP9)
cs.push("pages/paper/index.wxml:view:273:8")
var tU9=_n('view')
_rz(z,tU9,'class',735,e,s,gg)
var eV9=_oz(z,736,e,s,gg)
_(tU9,eV9)
cs.pop()
_(oJ9,tU9)
cs.pop()
_(oJO,oJ9)
cs.push("pages/paper/index.wxml:view:275:6")
var bW9=_n('view')
_rz(z,bW9,'class',737,e,s,gg)
cs.push("pages/paper/index.wxml:view:276:8")
var oX9=_n('view')
_rz(z,oX9,'class',738,e,s,gg)
var xY9=_oz(z,739,e,s,gg)
_(oX9,xY9)
cs.pop()
_(bW9,oX9)
var oZ9=_v()
_(bW9,oZ9)
cs.push("pages/paper/index.wxml:view:277:8")
var f19=function(h39,c29,o49,gg){
cs.push("pages/paper/index.wxml:view:277:8")
var o69=_mz(z,'view',['bindtap',742,'class',1,'data-v',2],[],h39,c29,gg)
cs.push("pages/paper/index.wxml:view:278:10")
var l79=_n('view')
_rz(z,l79,'class',745,h39,c29,gg)
var a89=_oz(z,746,h39,c29,gg)
_(l79,a89)
cs.pop()
_(o69,l79)
cs.push("pages/paper/index.wxml:view:279:10")
var t99=_n('view')
_rz(z,t99,'class',747,h39,c29,gg)
cs.push("pages/paper/index.wxml:view:279:29")
var e09=_n('view')
_rz(z,e09,'class',748,h39,c29,gg)
var bA0=_oz(z,749,h39,c29,gg)
_(e09,bA0)
cs.pop()
_(t99,e09)
cs.push("pages/paper/index.wxml:view:279:73")
var oB0=_n('view')
_rz(z,oB0,'class',750,h39,c29,gg)
var xC0=_oz(z,751,h39,c29,gg)
_(oB0,xC0)
cs.pop()
_(t99,oB0)
cs.pop()
_(o69,t99)
cs.push("pages/paper/index.wxml:view:280:10")
var oD0=_n('view')
_rz(z,oD0,'class',752,h39,c29,gg)
var fE0=_v()
_(oD0,fE0)
if(_oz(z,753,h39,c29,gg)){fE0.wxVkey=1
cs.push("pages/paper/index.wxml:view:280:71")
cs.push("pages/paper/index.wxml:view:280:71")
var cF0=_n('view')
_rz(z,cF0,'class',754,h39,c29,gg)
cs.pop()
_(fE0,cF0)
cs.pop()
}
fE0.wxXCkey=1
cs.pop()
_(o69,oD0)
cs.pop()
_(o49,o69)
return o49
}
oZ9.wxXCkey=2
_2z(z,740,f19,e,s,gg,oZ9,'item','index','key')
cs.pop()
cs.pop()
_(oJO,bW9)
cs.push("pages/paper/index.wxml:view:283:6")
var hG0=_n('view')
_rz(z,hG0,'class',755,e,s,gg)
cs.push("pages/paper/index.wxml:view:284:8")
var oH0=_n('view')
_rz(z,oH0,'class',756,e,s,gg)
var cI0=_oz(z,757,e,s,gg)
_(oH0,cI0)
cs.pop()
_(hG0,oH0)
cs.push("pages/paper/index.wxml:view:285:8")
var oJ0=_n('view')
_rz(z,oJ0,'class',758,e,s,gg)
var lK0=_oz(z,759,e,s,gg)
_(oJ0,lK0)
cs.pop()
_(hG0,oJ0)
cs.push("pages/paper/index.wxml:view:286:8")
var aL0=_n('view')
_rz(z,aL0,'class',760,e,s,gg)
var tM0=_oz(z,761,e,s,gg)
_(aL0,tM0)
cs.pop()
_(hG0,aL0)
cs.push("pages/paper/index.wxml:view:287:8")
var eN0=_mz(z,'view',['bindtap',762,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:287:61")
var bO0=_n('text')
_rz(z,bO0,'class',764,e,s,gg)
var oP0=_oz(z,765,e,s,gg)
_(bO0,oP0)
cs.pop()
_(eN0,bO0)
cs.push("pages/paper/index.wxml:text:287:103")
var xQ0=_n('text')
_rz(z,xQ0,'class',766,e,s,gg)
var oR0=_oz(z,767,e,s,gg)
_(xQ0,oR0)
cs.pop()
_(eN0,xQ0)
cs.pop()
_(hG0,eN0)
cs.pop()
_(oJO,hG0)
cs.push("pages/paper/index.wxml:view:289:6")
var fS0=_n('view')
_rz(z,fS0,'class',768,e,s,gg)
cs.push("pages/paper/index.wxml:view:289:35")
var cT0=_mz(z,'view',['bindtap',769,'class',1],[],e,s,gg)
var hU0=_oz(z,771,e,s,gg)
_(cT0,hU0)
cs.pop()
_(fS0,cT0)
cs.pop()
_(oJO,fS0)
cs.pop()
}
else if(_oz(z,772,e,s,gg)){oJO.wxVkey=8
cs.push("pages/paper/index.wxml:block:291:4")
cs.push("pages/paper/index.wxml:view:292:6")
var lY0=_n('view')
_rz(z,lY0,'class',773,e,s,gg)
cs.push("pages/paper/index.wxml:view:293:8")
var t10=_n('view')
_rz(z,t10,'class',774,e,s,gg)
cs.push("pages/paper/index.wxml:view:293:30")
var e20=_n('view')
_rz(z,e20,'class',775,e,s,gg)
var b30=_oz(z,776,e,s,gg)
_(e20,b30)
cs.pop()
_(t10,e20)
cs.push("pages/paper/index.wxml:view:293:77")
var o40=_n('view')
_rz(z,o40,'class',777,e,s,gg)
var x50=_oz(z,778,e,s,gg)
_(o40,x50)
cs.pop()
_(t10,o40)
cs.pop()
_(lY0,t10)
var aZ0=_v()
_(lY0,aZ0)
if(_oz(z,779,e,s,gg)){aZ0.wxVkey=1
cs.push("pages/paper/index.wxml:view:294:8")
cs.push("pages/paper/index.wxml:view:294:8")
var o60=_n('view')
_rz(z,o60,'class',780,e,s,gg)
var f70=_oz(z,781,e,s,gg)
_(o60,f70)
cs.pop()
_(aZ0,o60)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:295:8")
var c80=_n('view')
_rz(z,c80,'class',782,e,s,gg)
cs.push("pages/paper/index.wxml:view:296:10")
var h90=_n('view')
_rz(z,h90,'class',783,e,s,gg)
cs.push("pages/paper/index.wxml:view:296:29")
var o00=_n('view')
_rz(z,o00,'class',784,e,s,gg)
var cAAB=_oz(z,785,e,s,gg)
_(o00,cAAB)
cs.pop()
_(h90,o00)
cs.push("pages/paper/index.wxml:view:296:71")
var oBAB=_n('view')
_rz(z,oBAB,'class',786,e,s,gg)
var lCAB=_oz(z,787,e,s,gg)
_(oBAB,lCAB)
cs.pop()
_(h90,oBAB)
cs.pop()
_(c80,h90)
cs.push("pages/paper/index.wxml:view:297:10")
var aDAB=_n('view')
_rz(z,aDAB,'class',788,e,s,gg)
var tEAB=_oz(z,789,e,s,gg)
_(aDAB,tEAB)
cs.pop()
_(c80,aDAB)
cs.push("pages/paper/index.wxml:view:298:10")
var eFAB=_n('view')
_rz(z,eFAB,'class',790,e,s,gg)
cs.push("pages/paper/index.wxml:view:298:35")
var bGAB=_n('view')
_rz(z,bGAB,'class',791,e,s,gg)
var oHAB=_oz(z,792,e,s,gg)
_(bGAB,oHAB)
cs.pop()
_(eFAB,bGAB)
cs.push("pages/paper/index.wxml:view:298:77")
var xIAB=_n('view')
_rz(z,xIAB,'class',793,e,s,gg)
var oJAB=_oz(z,794,e,s,gg)
_(xIAB,oJAB)
cs.pop()
_(eFAB,xIAB)
cs.pop()
_(c80,eFAB)
cs.pop()
_(lY0,c80)
cs.push("pages/paper/index.wxml:view:300:8")
var fKAB=_n('view')
_rz(z,fKAB,'class',795,e,s,gg)
cs.push("pages/paper/index.wxml:text:300:42")
var cLAB=_n('text')
var hMAB=_oz(z,796,e,s,gg)
_(cLAB,hMAB)
cs.pop()
_(fKAB,cLAB)
cs.push("pages/paper/index.wxml:text:300:81")
var oNAB=_n('text')
var cOAB=_oz(z,797,e,s,gg)
_(oNAB,cOAB)
cs.pop()
_(fKAB,oNAB)
cs.pop()
_(lY0,fKAB)
aZ0.wxXCkey=1
cs.pop()
_(oJO,lY0)
var oV0=_v()
_(oJO,oV0)
if(_oz(z,798,e,s,gg)){oV0.wxVkey=1
cs.push("pages/paper/index.wxml:view:302:6")
cs.push("pages/paper/index.wxml:view:302:6")
var oPAB=_n('view')
_rz(z,oPAB,'class',799,e,s,gg)
cs.push("pages/paper/index.wxml:view:303:8")
var lQAB=_n('view')
_rz(z,lQAB,'class',800,e,s,gg)
var aRAB=_oz(z,801,e,s,gg)
_(lQAB,aRAB)
cs.push("pages/paper/index.wxml:view:303:46")
var tSAB=_n('view')
_rz(z,tSAB,'class',802,e,s,gg)
var eTAB=_oz(z,803,e,s,gg)
_(tSAB,eTAB)
cs.pop()
_(lQAB,tSAB)
cs.pop()
_(oPAB,lQAB)
var bUAB=_v()
_(oPAB,bUAB)
cs.push("pages/paper/index.wxml:view:304:8")
var oVAB=function(oXAB,xWAB,fYAB,gg){
cs.push("pages/paper/index.wxml:view:304:8")
var h1AB=_n('view')
_rz(z,h1AB,'class',806,oXAB,xWAB,gg)
cs.push("pages/paper/index.wxml:view:305:10")
var o2AB=_n('view')
_rz(z,o2AB,'class',807,oXAB,xWAB,gg)
cs.push("pages/paper/index.wxml:view:305:32")
var c3AB=_n('view')
_rz(z,c3AB,'class',808,oXAB,xWAB,gg)
cs.push("pages/paper/index.wxml:text:305:54")
var o4AB=_n('text')
_rz(z,o4AB,'class',809,oXAB,xWAB,gg)
var l5AB=_oz(z,810,oXAB,xWAB,gg)
_(o4AB,l5AB)
cs.pop()
_(c3AB,o4AB)
cs.push("pages/paper/index.wxml:text:305:108")
var a6AB=_n('text')
_rz(z,a6AB,'class',811,oXAB,xWAB,gg)
var t7AB=_oz(z,812,oXAB,xWAB,gg)
_(a6AB,t7AB)
cs.pop()
_(c3AB,a6AB)
cs.pop()
_(o2AB,c3AB)
cs.push("pages/paper/index.wxml:view:305:160")
var e8AB=_n('view')
_rz(z,e8AB,'class',813,oXAB,xWAB,gg)
var b9AB=_oz(z,814,oXAB,xWAB,gg)
_(e8AB,b9AB)
cs.pop()
_(o2AB,e8AB)
cs.pop()
_(h1AB,o2AB)
cs.push("pages/paper/index.wxml:view:306:10")
var o0AB=_n('view')
_rz(z,o0AB,'class',815,oXAB,xWAB,gg)
cs.push("pages/paper/index.wxml:text:306:46")
var xABB=_n('text')
var oBBB=_oz(z,816,oXAB,xWAB,gg)
_(xABB,oBBB)
cs.pop()
_(o0AB,xABB)
cs.push("pages/paper/index.wxml:text:306:97")
var fCBB=_n('text')
var cDBB=_oz(z,817,oXAB,xWAB,gg)
_(fCBB,cDBB)
cs.pop()
_(o0AB,fCBB)
cs.pop()
_(h1AB,o0AB)
cs.push("pages/paper/index.wxml:view:307:10")
var hEBB=_n('view')
_rz(z,hEBB,'class',818,oXAB,xWAB,gg)
var oFBB=_oz(z,819,oXAB,xWAB,gg)
_(hEBB,oFBB)
cs.pop()
_(h1AB,hEBB)
cs.pop()
_(fYAB,h1AB)
return fYAB
}
bUAB.wxXCkey=2
_2z(z,804,oVAB,e,s,gg,bUAB,'item','index','symbol')
cs.pop()
cs.pop()
_(oV0,oPAB)
cs.pop()
}
var cW0=_v()
_(oJO,cW0)
if(_oz(z,820,e,s,gg)){cW0.wxVkey=1
cs.push("pages/paper/index.wxml:view:310:6")
cs.push("pages/paper/index.wxml:view:310:6")
var cGBB=_n('view')
_rz(z,cGBB,'class',821,e,s,gg)
cs.push("pages/paper/index.wxml:view:311:8")
var oHBB=_n('view')
_rz(z,oHBB,'class',822,e,s,gg)
var lIBB=_oz(z,823,e,s,gg)
_(oHBB,lIBB)
cs.pop()
_(cGBB,oHBB)
var aJBB=_v()
_(cGBB,aJBB)
cs.push("pages/paper/index.wxml:view:312:8")
var tKBB=function(bMBB,eLBB,oNBB,gg){
cs.push("pages/paper/index.wxml:view:312:8")
var oPBB=_n('view')
_rz(z,oPBB,'class',826,bMBB,eLBB,gg)
cs.push("pages/paper/index.wxml:text:312:80")
var fQBB=_n('text')
_rz(z,fQBB,'class',827,bMBB,eLBB,gg)
var cRBB=_oz(z,828,bMBB,eLBB,gg)
_(fQBB,cRBB)
cs.pop()
_(oPBB,fQBB)
cs.push("pages/paper/index.wxml:text:312:121")
var hSBB=_n('text')
_rz(z,hSBB,'class',829,bMBB,eLBB,gg)
var oTBB=_oz(z,830,bMBB,eLBB,gg)
_(hSBB,oTBB)
cs.pop()
_(oPBB,hSBB)
cs.push("pages/paper/index.wxml:text:312:173")
var cUBB=_n('text')
_rz(z,cUBB,'class',831,bMBB,eLBB,gg)
var oVBB=_oz(z,832,bMBB,eLBB,gg)
_(cUBB,oVBB)
cs.pop()
_(oPBB,cUBB)
cs.pop()
_(oNBB,oPBB)
return oNBB
}
aJBB.wxXCkey=2
_2z(z,824,tKBB,e,s,gg,aJBB,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:313:8")
var lWBB=_n('view')
_rz(z,lWBB,'class',833,e,s,gg)
var aXBB=_oz(z,834,e,s,gg)
_(lWBB,aXBB)
cs.pop()
_(cGBB,lWBB)
cs.pop()
_(cW0,cGBB)
cs.pop()
}
var oX0=_v()
_(oJO,oX0)
if(_oz(z,835,e,s,gg)){oX0.wxVkey=1
cs.push("pages/paper/index.wxml:view:315:6")
cs.push("pages/paper/index.wxml:view:315:6")
var tYBB=_n('view')
_rz(z,tYBB,'class',836,e,s,gg)
var eZBB=_v()
_(tYBB,eZBB)
cs.push("pages/paper/index.wxml:view:315:64")
var b1BB=function(x3BB,o2BB,o4BB,gg){
cs.push("pages/paper/index.wxml:view:315:64")
var c6BB=_n('view')
_rz(z,c6BB,'class',839,x3BB,o2BB,gg)
var h7BB=_oz(z,840,x3BB,o2BB,gg)
_(c6BB,h7BB)
cs.pop()
_(o4BB,c6BB)
return o4BB
}
eZBB.wxXCkey=2
_2z(z,837,b1BB,e,s,gg,eZBB,'item','index','*this')
cs.pop()
cs.pop()
_(oX0,tYBB)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:316:6")
var o8BB=_n('view')
_rz(z,o8BB,'class',841,e,s,gg)
var c9BB=_oz(z,842,e,s,gg)
_(o8BB,c9BB)
cs.pop()
_(oJO,o8BB)
cs.push("pages/paper/index.wxml:view:317:6")
var o0BB=_n('view')
_rz(z,o0BB,'class',843,e,s,gg)
cs.push("pages/paper/index.wxml:view:317:35")
var aBCB=_mz(z,'view',['bindtap',844,'class',1],[],e,s,gg)
var tCCB=_oz(z,846,e,s,gg)
_(aBCB,tCCB)
cs.pop()
_(o0BB,aBCB)
var lACB=_v()
_(o0BB,lACB)
if(_oz(z,847,e,s,gg)){lACB.wxVkey=1
cs.push("pages/paper/index.wxml:view:318:8")
cs.push("pages/paper/index.wxml:view:318:8")
var eDCB=_mz(z,'view',['bindtap',848,'class',1],[],e,s,gg)
var bECB=_oz(z,850,e,s,gg)
_(eDCB,bECB)
cs.pop()
_(lACB,eDCB)
cs.pop()
}
lACB.wxXCkey=1
cs.pop()
_(oJO,o0BB)
oV0.wxXCkey=1
cW0.wxXCkey=1
oX0.wxXCkey=1
cs.pop()
}
cs.push("pages/paper/index.wxml:view:321:4")
var oFCB=_n('view')
_rz(z,oFCB,'class',851,e,s,gg)
cs.pop()
_(cFO,oFCB)
hGO.wxXCkey=1
oHO.wxXCkey=1
cIO.wxXCkey=1
oJO.wxXCkey=1
cs.pop()
_(r,cFO)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_6()
cs.push("pages/portfolio/index.wxml:view:1:1")
var oHCB=_n('view')
_rz(z,oHCB,'class',0,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:4")
var oLCB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:76")
var cMCB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oNCB=_v()
_(cMCB,oNCB)
if(_oz(z,5,e,s,gg)){oNCB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:3:6")
cs.push("pages/portfolio/index.wxml:view:3:30")
var lOCB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:3:75")
var aPCB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(lOCB,aPCB)
cs.pop()
_(oNCB,lOCB)
cs.push("pages/portfolio/index.wxml:view:3:126")
var tQCB=_n('view')
_rz(z,tQCB,'class',10,e,s,gg)
var eRCB=_oz(z,11,e,s,gg)
_(tQCB,eRCB)
cs.pop()
_(oNCB,tQCB)
cs.pop()
}
else{oNCB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:4:6")
cs.push("pages/portfolio/index.wxml:view:4:21")
var bSCB=_n('view')
_rz(z,bSCB,'class',12,e,s,gg)
var oTCB=_oz(z,13,e,s,gg)
_(bSCB,oTCB)
cs.pop()
_(oNCB,bSCB)
cs.push("pages/portfolio/index.wxml:view:4:56")
var xUCB=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:4:104")
var oVCB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(xUCB,oVCB)
var fWCB=_oz(z,18,e,s,gg)
_(xUCB,fWCB)
cs.pop()
_(oNCB,xUCB)
cs.pop()
}
oNCB.wxXCkey=1
cs.pop()
_(oLCB,cMCB)
cs.pop()
_(oHCB,oLCB)
var fICB=_v()
_(oHCB,fICB)
if(_oz(z,19,e,s,gg)){fICB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:6:4")
cs.push("pages/portfolio/index.wxml:view:6:4")
var cXCB=_n('view')
_rz(z,cXCB,'class',20,e,s,gg)
var hYCB=_oz(z,21,e,s,gg)
_(cXCB,hYCB)
cs.push("pages/portfolio/index.wxml:text:6:70")
var oZCB=_mz(z,'text',['bindtap',22,'class',1],[],e,s,gg)
var c1CB=_oz(z,24,e,s,gg)
_(oZCB,c1CB)
cs.pop()
_(cXCB,oZCB)
cs.pop()
_(fICB,cXCB)
cs.pop()
}
var cJCB=_v()
_(oHCB,cJCB)
if(_oz(z,25,e,s,gg)){cJCB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:7:4")
cs.push("pages/portfolio/index.wxml:view:7:4")
var o2CB=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:6")
var l3CB=_n('view')
_rz(z,l3CB,'class',28,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:34")
var a4CB=_n('view')
_rz(z,a4CB,'class',29,e,s,gg)
var t5CB=_oz(z,30,e,s,gg)
_(a4CB,t5CB)
cs.pop()
_(l3CB,a4CB)
cs.push("pages/portfolio/index.wxml:view:8:68")
var e6CB=_n('view')
_rz(z,e6CB,'class',31,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:87")
var b7CB=_n('view')
_rz(z,b7CB,'class',32,e,s,gg)
var o8CB=_oz(z,33,e,s,gg)
_(b7CB,o8CB)
cs.pop()
_(e6CB,b7CB)
cs.push("pages/portfolio/index.wxml:view:8:129")
var x9CB=_n('view')
_rz(z,x9CB,'class',34,e,s,gg)
var o0CB=_oz(z,35,e,s,gg)
_(x9CB,o0CB)
cs.pop()
_(e6CB,x9CB)
cs.pop()
_(l3CB,e6CB)
cs.pop()
_(o2CB,l3CB)
cs.push("pages/portfolio/index.wxml:view:9:6")
var fADB=_n('view')
_rz(z,fADB,'class',36,e,s,gg)
var cBDB=_oz(z,37,e,s,gg)
_(fADB,cBDB)
cs.push("pages/portfolio/index.wxml:image:9:43")
var hCDB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
cs.pop()
_(fADB,hCDB)
cs.pop()
_(o2CB,fADB)
cs.pop()
_(cJCB,o2CB)
cs.pop()
}
var hKCB=_v()
_(oHCB,hKCB)
if(_oz(z,40,e,s,gg)){hKCB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:11:4")
cs.push("pages/portfolio/index.wxml:view:11:4")
var oDDB=_n('view')
_rz(z,oDDB,'class',41,e,s,gg)
var cEDB=_oz(z,42,e,s,gg)
_(oDDB,cEDB)
cs.pop()
_(hKCB,oDDB)
cs.pop()
}
else if(_oz(z,43,e,s,gg)){hKCB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:12:4")
var oFDB=_v()
_(hKCB,oFDB)
if(_oz(z,44,e,s,gg)){oFDB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:13:6")
cs.push("pages/portfolio/index.wxml:view:14:8")
var lGDB=_n('view')
_rz(z,lGDB,'class',45,e,s,gg)
cs.push("pages/portfolio/index.wxml:input:15:10")
var aHDB=_mz(z,'input',['bindinput',46,'class',1,'placeholder',2,'placeholderClass',3,'value',4],[],e,s,gg)
cs.pop()
_(lGDB,aHDB)
cs.pop()
_(oFDB,lGDB)
cs.push("pages/portfolio/index.wxml:view:17:8")
var tIDB=_n('view')
_rz(z,tIDB,'class',51,e,s,gg)
var bKDB=_v()
_(tIDB,bKDB)
cs.push("pages/portfolio/index.wxml:view:18:10")
var oLDB=function(oNDB,xMDB,fODB,gg){
cs.push("pages/portfolio/index.wxml:view:18:10")
var hQDB=_mz(z,'view',['bindtap',54,'class',1,'data-v',2],[],oNDB,xMDB,gg)
cs.push("pages/portfolio/index.wxml:view:19:12")
var oRDB=_n('view')
_rz(z,oRDB,'class',57,oNDB,xMDB,gg)
cs.push("pages/portfolio/index.wxml:view:19:31")
var cSDB=_n('view')
_rz(z,cSDB,'class',58,oNDB,xMDB,gg)
var oTDB=_oz(z,59,oNDB,xMDB,gg)
_(cSDB,oTDB)
cs.pop()
_(oRDB,cSDB)
cs.push("pages/portfolio/index.wxml:view:19:79")
var lUDB=_n('view')
_rz(z,lUDB,'class',60,oNDB,xMDB,gg)
var aVDB=_oz(z,61,oNDB,xMDB,gg)
_(lUDB,aVDB)
cs.pop()
_(oRDB,lUDB)
cs.pop()
_(hQDB,oRDB)
cs.push("pages/portfolio/index.wxml:text:20:12")
var tWDB=_n('text')
_rz(z,tWDB,'class',62,oNDB,xMDB,gg)
var eXDB=_oz(z,63,oNDB,xMDB,gg)
_(tWDB,eXDB)
cs.pop()
_(hQDB,tWDB)
cs.push("pages/portfolio/index.wxml:image:20:47")
var bYDB=_mz(z,'image',['class',64,'src',1],[],oNDB,xMDB,gg)
cs.pop()
_(hQDB,bYDB)
cs.pop()
_(fODB,hQDB)
return fODB
}
bKDB.wxXCkey=2
_2z(z,52,oLDB,e,s,gg,bKDB,'item','index','symbol')
cs.pop()
var eJDB=_v()
_(tIDB,eJDB)
if(_oz(z,66,e,s,gg)){eJDB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:22:10")
cs.push("pages/portfolio/index.wxml:view:22:10")
var oZDB=_n('view')
_rz(z,oZDB,'class',67,e,s,gg)
var x1DB=_oz(z,68,e,s,gg)
_(oZDB,x1DB)
cs.pop()
_(eJDB,oZDB)
cs.pop()
}
eJDB.wxXCkey=1
cs.pop()
_(oFDB,tIDB)
cs.pop()
}
else{oFDB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:25:6")
cs.push("pages/portfolio/index.wxml:view:26:8")
var f3DB=_n('view')
_rz(z,f3DB,'class',69,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:10")
var c4DB=_n('view')
_rz(z,c4DB,'class',70,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:31")
var h5DB=_n('view')
var o6DB=_oz(z,71,e,s,gg)
_(h5DB,o6DB)
cs.pop()
_(c4DB,h5DB)
cs.push("pages/portfolio/index.wxml:view:27:56")
var c7DB=_n('view')
_rz(z,c7DB,'class',72,e,s,gg)
var o8DB=_oz(z,73,e,s,gg)
_(c7DB,o8DB)
cs.pop()
_(c4DB,c7DB)
cs.push("pages/portfolio/index.wxml:input:27:92")
var l9DB=_mz(z,'input',['bindinput',74,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
cs.pop()
_(c4DB,l9DB)
cs.pop()
_(f3DB,c4DB)
cs.push("pages/portfolio/index.wxml:view:28:10")
var a0DB=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:28:53")
var tAEB=_mz(z,'image',['class',82,'src',1],[],e,s,gg)
cs.pop()
_(a0DB,tAEB)
cs.push("pages/portfolio/index.wxml:view:28:97")
var eBEB=_n('view')
_rz(z,eBEB,'class',84,e,s,gg)
var bCEB=_oz(z,85,e,s,gg)
_(eBEB,bCEB)
cs.pop()
_(a0DB,eBEB)
cs.push("pages/portfolio/index.wxml:text:28:135")
var oDEB=_n('text')
var xEEB=_oz(z,86,e,s,gg)
_(oDEB,xEEB)
cs.pop()
_(a0DB,oDEB)
cs.pop()
_(f3DB,a0DB)
cs.pop()
_(oFDB,f3DB)
var o2DB=_v()
_(oFDB,o2DB)
if(_oz(z,87,e,s,gg)){o2DB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:30:8")
cs.push("pages/portfolio/index.wxml:view:30:8")
var oFEB=_n('view')
_rz(z,oFEB,'class',88,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:10")
var fGEB=_n('view')
_rz(z,fGEB,'class',89,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:50")
var cHEB=_n('view')
_rz(z,cHEB,'class',90,e,s,gg)
var hIEB=_oz(z,91,e,s,gg)
_(cHEB,hIEB)
cs.pop()
_(fGEB,cHEB)
cs.push("pages/portfolio/index.wxml:text:31:82")
var oJEB=_n('text')
_rz(z,oJEB,'class',92,e,s,gg)
var cKEB=_oz(z,93,e,s,gg)
_(oJEB,cKEB)
cs.pop()
_(fGEB,oJEB)
cs.push("pages/portfolio/index.wxml:text:31:119")
var oLEB=_n('text')
_rz(z,oLEB,'class',94,e,s,gg)
var lMEB=_oz(z,95,e,s,gg)
_(oLEB,lMEB)
cs.pop()
_(fGEB,oLEB)
cs.push("pages/portfolio/index.wxml:view:31:163")
var aNEB=_n('view')
_rz(z,aNEB,'class',96,e,s,gg)
cs.pop()
_(fGEB,aNEB)
cs.pop()
_(oFEB,fGEB)
var tOEB=_v()
_(oFEB,tOEB)
cs.push("pages/portfolio/index.wxml:view:32:10")
var ePEB=function(oREB,bQEB,xSEB,gg){
cs.push("pages/portfolio/index.wxml:view:32:10")
var fUEB=_n('view')
_rz(z,fUEB,'class',99,oREB,bQEB,gg)
cs.push("pages/portfolio/index.wxml:view:33:12")
var cVEB=_n('view')
_rz(z,cVEB,'class',100,oREB,bQEB,gg)
cs.push("pages/portfolio/index.wxml:view:33:31")
var hWEB=_n('view')
_rz(z,hWEB,'class',101,oREB,bQEB,gg)
var oXEB=_oz(z,102,oREB,bQEB,gg)
_(hWEB,oXEB)
cs.pop()
_(cVEB,hWEB)
cs.push("pages/portfolio/index.wxml:view:33:81")
var cYEB=_n('view')
_rz(z,cYEB,'class',103,oREB,bQEB,gg)
var oZEB=_oz(z,104,oREB,bQEB,gg)
_(cYEB,oZEB)
cs.pop()
_(cVEB,cYEB)
cs.pop()
_(fUEB,cVEB)
cs.push("pages/portfolio/index.wxml:input:34:12")
var l1EB=_mz(z,'input',['bindinput',105,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],oREB,bQEB,gg)
cs.pop()
_(fUEB,l1EB)
cs.push("pages/portfolio/index.wxml:input:35:12")
var a2EB=_mz(z,'input',['bindinput',111,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],oREB,bQEB,gg)
cs.pop()
_(fUEB,a2EB)
cs.push("pages/portfolio/index.wxml:view:36:12")
var t3EB=_mz(z,'view',['bindtap',117,'class',1,'data-v',2],[],oREB,bQEB,gg)
cs.push("pages/portfolio/index.wxml:image:36:82")
var e4EB=_mz(z,'image',['class',120,'src',1],[],oREB,bQEB,gg)
cs.pop()
_(t3EB,e4EB)
cs.pop()
_(fUEB,t3EB)
cs.pop()
_(xSEB,fUEB)
return xSEB
}
tOEB.wxXCkey=2
_2z(z,97,ePEB,e,s,gg,tOEB,'item','index','symbol')
cs.pop()
cs.pop()
_(o2DB,oFEB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:39:8")
var b5EB=_n('view')
_rz(z,b5EB,'class',122,e,s,gg)
var o6EB=_oz(z,123,e,s,gg)
_(b5EB,o6EB)
cs.pop()
_(oFDB,b5EB)
cs.push("pages/portfolio/index.wxml:view:40:8")
var x7EB=_n('view')
_rz(z,x7EB,'class',124,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:40:37")
var o8EB=_mz(z,'view',['bindtap',125,'class',1,'data-v',2],[],e,s,gg)
var f9EB=_oz(z,128,e,s,gg)
_(o8EB,f9EB)
cs.pop()
_(x7EB,o8EB)
cs.push("pages/portfolio/index.wxml:view:40:115")
var c0EB=_mz(z,'view',['bindtap',129,'class',1,'data-v',2],[],e,s,gg)
var hAFB=_oz(z,132,e,s,gg)
_(c0EB,hAFB)
cs.pop()
_(x7EB,c0EB)
cs.pop()
_(oFDB,x7EB)
o2DB.wxXCkey=1
cs.pop()
}
oFDB.wxXCkey=1
cs.pop()
}
else if(_oz(z,133,e,s,gg)){hKCB.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:43:4")
var oBFB=_v()
_(hKCB,oBFB)
if(_oz(z,134,e,s,gg)){oBFB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:44:6")
cs.push("pages/portfolio/index.wxml:view:44:6")
var aFFB=_n('view')
_rz(z,aFFB,'class',135,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:44:53")
var tGFB=_n('text')
var eHFB=_oz(z,136,e,s,gg)
_(tGFB,eHFB)
cs.pop()
_(aFFB,tGFB)
cs.push("pages/portfolio/index.wxml:text:44:97")
var bIFB=_mz(z,'text',['bindtap',137,'class',1],[],e,s,gg)
var oJFB=_oz(z,139,e,s,gg)
_(bIFB,oJFB)
cs.pop()
_(aFFB,bIFB)
cs.pop()
_(oBFB,aFFB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:45:6")
var xKFB=_n('view')
_rz(z,xKFB,'class',140,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:46:8")
var oLFB=_n('view')
_rz(z,oLFB,'class',141,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:46:42")
var fMFB=_n('text')
var cNFB=_oz(z,142,e,s,gg)
_(fMFB,cNFB)
cs.pop()
_(oLFB,fMFB)
cs.push("pages/portfolio/index.wxml:text:46:96")
var hOFB=_n('text')
var oPFB=_oz(z,143,e,s,gg)
_(hOFB,oPFB)
cs.pop()
_(oLFB,hOFB)
cs.pop()
_(xKFB,oLFB)
cs.push("pages/portfolio/index.wxml:view:47:8")
var cQFB=_n('view')
_rz(z,cQFB,'class',144,e,s,gg)
var oRFB=_oz(z,145,e,s,gg)
_(cQFB,oRFB)
cs.pop()
_(xKFB,cQFB)
cs.push("pages/portfolio/index.wxml:view:48:8")
var lSFB=_n('view')
_rz(z,lSFB,'class',146,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:48:36")
var aTFB=_n('text')
_rz(z,aTFB,'class',147,e,s,gg)
var tUFB=_oz(z,148,e,s,gg)
_(aTFB,tUFB)
cs.pop()
_(lSFB,aTFB)
cs.push("pages/portfolio/index.wxml:text:48:75")
var eVFB=_n('text')
_rz(z,eVFB,'class',149,e,s,gg)
var bWFB=_oz(z,150,e,s,gg)
_(eVFB,bWFB)
cs.pop()
_(lSFB,eVFB)
cs.push("pages/portfolio/index.wxml:text:48:123")
var oXFB=_n('text')
_rz(z,oXFB,'class',151,e,s,gg)
var xYFB=_oz(z,152,e,s,gg)
_(oXFB,xYFB)
cs.pop()
_(lSFB,oXFB)
cs.pop()
_(xKFB,lSFB)
cs.push("pages/portfolio/index.wxml:view:49:8")
var oZFB=_n('view')
_rz(z,oZFB,'class',153,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:10")
var f1FB=_n('view')
_rz(z,f1FB,'class',154,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:29")
var c2FB=_n('view')
_rz(z,c2FB,'class',155,e,s,gg)
var h3FB=_oz(z,156,e,s,gg)
_(c2FB,h3FB)
cs.pop()
_(f1FB,c2FB)
cs.push("pages/portfolio/index.wxml:view:50:68")
var o4FB=_n('view')
_rz(z,o4FB,'class',157,e,s,gg)
var c5FB=_oz(z,158,e,s,gg)
_(o4FB,c5FB)
cs.pop()
_(f1FB,o4FB)
cs.pop()
_(oZFB,f1FB)
cs.push("pages/portfolio/index.wxml:view:51:10")
var o6FB=_n('view')
_rz(z,o6FB,'class',159,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:51:29")
var l7FB=_n('view')
_rz(z,l7FB,'class',160,e,s,gg)
var a8FB=_oz(z,161,e,s,gg)
_(l7FB,a8FB)
cs.pop()
_(o6FB,l7FB)
cs.push("pages/portfolio/index.wxml:view:51:68")
var t9FB=_n('view')
_rz(z,t9FB,'class',162,e,s,gg)
var e0FB=_oz(z,163,e,s,gg)
_(t9FB,e0FB)
cs.pop()
_(o6FB,t9FB)
cs.pop()
_(oZFB,o6FB)
cs.push("pages/portfolio/index.wxml:view:52:10")
var bAGB=_mz(z,'view',['bindtap',164,'class',1],[],e,s,gg)
var oBGB=_oz(z,166,e,s,gg)
_(bAGB,oBGB)
cs.pop()
_(oZFB,bAGB)
cs.pop()
_(xKFB,oZFB)
cs.pop()
_(hKCB,xKFB)
var cCFB=_v()
_(hKCB,cCFB)
if(_oz(z,167,e,s,gg)){cCFB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:55:6")
cs.push("pages/portfolio/index.wxml:view:55:6")
var xCGB=_n('view')
_rz(z,xCGB,'class',168,e,s,gg)
var oDGB=_oz(z,169,e,s,gg)
_(xCGB,oDGB)
cs.pop()
_(cCFB,xCGB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:56:6")
var fEGB=_n('view')
_rz(z,fEGB,'class',170,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:57:8")
var hGGB=_n('view')
_rz(z,hGGB,'class',171,e,s,gg)
var oHGB=_v()
_(hGGB,oHGB)
cs.push("pages/portfolio/index.wxml:view:57:32")
var cIGB=function(lKGB,oJGB,aLGB,gg){
cs.push("pages/portfolio/index.wxml:view:57:32")
var eNGB=_mz(z,'view',['bindtap',174,'class',1,'data-v',2],[],lKGB,oJGB,gg)
var bOGB=_oz(z,177,lKGB,oJGB,gg)
_(eNGB,bOGB)
cs.pop()
_(aLGB,eNGB)
return aLGB
}
_wp('pages/portfolio/index.wxml:view:57:32: wx:key="0" does not look like a valid key name.')
oHGB.wxXCkey=2
_2z(z,172,cIGB,e,s,gg,oHGB,'item','index','0')
cs.pop()
cs.pop()
_(fEGB,hGGB)
var cFGB=_v()
_(fEGB,cFGB)
if(_oz(z,178,e,s,gg)){cFGB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:58:8")
cs.push("pages/portfolio/index.wxml:view:59:10")
var xQGB=_n('view')
_rz(z,xQGB,'class',179,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:59:48")
var oRGB=_n('view')
_rz(z,oRGB,'class',180,e,s,gg)
var fSGB=_oz(z,181,e,s,gg)
_(oRGB,fSGB)
cs.pop()
_(xQGB,oRGB)
cs.push("pages/portfolio/index.wxml:view:59:89")
var cTGB=_n('view')
_rz(z,cTGB,'class',182,e,s,gg)
var hUGB=_oz(z,183,e,s,gg)
_(cTGB,hUGB)
cs.pop()
_(xQGB,cTGB)
cs.push("pages/portfolio/index.wxml:view:59:139")
var oVGB=_n('view')
_rz(z,oVGB,'class',184,e,s,gg)
var cWGB=_oz(z,185,e,s,gg)
_(oVGB,cWGB)
cs.pop()
_(xQGB,oVGB)
cs.push("pages/portfolio/index.wxml:view:59:189")
var oXGB=_n('view')
_rz(z,oXGB,'class',186,e,s,gg)
var lYGB=_oz(z,187,e,s,gg)
_(oXGB,lYGB)
cs.pop()
_(xQGB,oXGB)
cs.pop()
_(cFGB,xQGB)
var aZGB=_v()
_(cFGB,aZGB)
cs.push("pages/portfolio/index.wxml:view:60:10")
var t1GB=function(b3GB,e2GB,o4GB,gg){
cs.push("pages/portfolio/index.wxml:view:60:10")
var o6GB=_mz(z,'view',['bindtap',190,'class',1,'data-v',2],[],b3GB,e2GB,gg)
cs.push("pages/portfolio/index.wxml:view:61:12")
var f7GB=_n('view')
_rz(z,f7GB,'class',193,b3GB,e2GB,gg)
cs.push("pages/portfolio/index.wxml:view:61:31")
var c8GB=_n('view')
_rz(z,c8GB,'class',194,b3GB,e2GB,gg)
var h9GB=_oz(z,195,b3GB,e2GB,gg)
_(c8GB,h9GB)
cs.pop()
_(f7GB,c8GB)
cs.push("pages/portfolio/index.wxml:view:61:79")
var o0GB=_n('view')
_rz(z,o0GB,'class',196,b3GB,e2GB,gg)
var cAHB=_oz(z,197,b3GB,e2GB,gg)
_(o0GB,cAHB)
cs.pop()
_(f7GB,o0GB)
cs.pop()
_(o6GB,f7GB)
cs.push("pages/portfolio/index.wxml:view:62:12")
var oBHB=_n('view')
_rz(z,oBHB,'class',198,b3GB,e2GB,gg)
cs.push("pages/portfolio/index.wxml:view:62:40")
var lCHB=_n('view')
_rz(z,lCHB,'class',199,b3GB,e2GB,gg)
var aDHB=_oz(z,200,b3GB,e2GB,gg)
_(lCHB,aDHB)
cs.pop()
_(oBHB,lCHB)
cs.push("pages/portfolio/index.wxml:view:62:79")
var tEHB=_n('view')
_rz(z,tEHB,'class',201,b3GB,e2GB,gg)
var eFHB=_oz(z,202,b3GB,e2GB,gg)
_(tEHB,eFHB)
cs.pop()
_(oBHB,tEHB)
cs.pop()
_(o6GB,oBHB)
cs.push("pages/portfolio/index.wxml:view:63:12")
var bGHB=_n('view')
_rz(z,bGHB,'class',203,b3GB,e2GB,gg)
cs.push("pages/portfolio/index.wxml:view:63:40")
var oHHB=_n('view')
_rz(z,oHHB,'class',204,b3GB,e2GB,gg)
var xIHB=_oz(z,205,b3GB,e2GB,gg)
_(oHHB,xIHB)
cs.pop()
_(bGHB,oHHB)
cs.push("pages/portfolio/index.wxml:view:63:79")
var oJHB=_n('view')
_rz(z,oJHB,'class',206,b3GB,e2GB,gg)
var fKHB=_oz(z,207,b3GB,e2GB,gg)
_(oJHB,fKHB)
cs.pop()
_(bGHB,oJHB)
cs.pop()
_(o6GB,bGHB)
cs.push("pages/portfolio/index.wxml:view:64:12")
var cLHB=_n('view')
_rz(z,cLHB,'class',208,b3GB,e2GB,gg)
cs.push("pages/portfolio/index.wxml:view:64:54")
var hMHB=_n('view')
_rz(z,hMHB,'class',209,b3GB,e2GB,gg)
var oNHB=_oz(z,210,b3GB,e2GB,gg)
_(hMHB,oNHB)
cs.pop()
_(cLHB,hMHB)
cs.push("pages/portfolio/index.wxml:view:64:91")
var cOHB=_n('view')
_rz(z,cOHB,'class',211,b3GB,e2GB,gg)
var oPHB=_oz(z,212,b3GB,e2GB,gg)
_(cOHB,oPHB)
cs.pop()
_(cLHB,cOHB)
cs.pop()
_(o6GB,cLHB)
cs.pop()
_(o4GB,o6GB)
return o4GB
}
aZGB.wxXCkey=2
_2z(z,188,t1GB,e,s,gg,aZGB,'item','index','symbol')
cs.pop()
var oPGB=_v()
_(cFGB,oPGB)
if(_oz(z,213,e,s,gg)){oPGB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:66:10")
cs.push("pages/portfolio/index.wxml:view:66:10")
var lQHB=_n('view')
_rz(z,lQHB,'class',214,e,s,gg)
cs.push("pages/portfolio/index.wxml:image:66:62")
var aRHB=_mz(z,'image',['class',215,'src',1],[],e,s,gg)
cs.pop()
_(lQHB,aRHB)
cs.push("pages/portfolio/index.wxml:view:66:117")
var tSHB=_n('view')
_rz(z,tSHB,'class',217,e,s,gg)
var eTHB=_oz(z,218,e,s,gg)
_(tSHB,eTHB)
cs.pop()
_(lQHB,tSHB)
var bUHB=_oz(z,219,e,s,gg)
_(lQHB,bUHB)
cs.push("pages/portfolio/index.wxml:view:66:208")
var oVHB=_n('view')
cs.push("pages/portfolio/index.wxml:view:66:214")
var xWHB=_mz(z,'view',['bindtap',220,'class',1],[],e,s,gg)
var oXHB=_oz(z,222,e,s,gg)
_(xWHB,oXHB)
cs.pop()
_(oVHB,xWHB)
cs.pop()
_(lQHB,oVHB)
cs.pop()
_(oPGB,lQHB)
cs.pop()
}
oPGB.wxXCkey=1
cs.pop()
}
else if(_oz(z,223,e,s,gg)){cFGB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:68:8")
cs.push("pages/portfolio/index.wxml:view:69:10")
var cZHB=_n('view')
_rz(z,cZHB,'class',224,e,s,gg)
var h1HB=_v()
_(cZHB,h1HB)
cs.push("pages/portfolio/index.wxml:view:70:12")
var o2HB=function(o4HB,c3HB,l5HB,gg){
cs.push("pages/portfolio/index.wxml:view:70:12")
var t7HB=_n('view')
_rz(z,t7HB,'class',227,o4HB,c3HB,gg)
cs.push("pages/portfolio/index.wxml:view:70:133")
var e8HB=_n('view')
_rz(z,e8HB,'class',228,o4HB,c3HB,gg)
var b9HB=_oz(z,229,o4HB,c3HB,gg)
_(e8HB,b9HB)
cs.pop()
_(t7HB,e8HB)
cs.push("pages/portfolio/index.wxml:view:70:171")
var o0HB=_n('view')
_rz(z,o0HB,'class',230,o4HB,c3HB,gg)
var xAIB=_oz(z,231,o4HB,c3HB,gg)
_(o0HB,xAIB)
cs.pop()
_(t7HB,o0HB)
cs.pop()
_(l5HB,t7HB)
return l5HB
}
_wp('pages/portfolio/index.wxml:view:70:12: wx:key="0" does not look like a valid key name.')
h1HB.wxXCkey=2
_2z(z,225,o2HB,e,s,gg,h1HB,'item','index','0')
cs.pop()
cs.pop()
_(cFGB,cZHB)
cs.push("pages/portfolio/index.wxml:view:72:10")
var oBIB=_n('view')
_rz(z,oBIB,'class',232,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:72:48")
var fCIB=_n('view')
_rz(z,fCIB,'class',233,e,s,gg)
var cDIB=_oz(z,234,e,s,gg)
_(fCIB,cDIB)
cs.pop()
_(oBIB,fCIB)
cs.push("pages/portfolio/index.wxml:view:72:89")
var hEIB=_n('view')
_rz(z,hEIB,'class',235,e,s,gg)
var oFIB=_oz(z,236,e,s,gg)
_(hEIB,oFIB)
cs.pop()
_(oBIB,hEIB)
cs.push("pages/portfolio/index.wxml:view:72:130")
var cGIB=_n('view')
_rz(z,cGIB,'class',237,e,s,gg)
var oHIB=_oz(z,238,e,s,gg)
_(cGIB,oHIB)
cs.pop()
_(oBIB,cGIB)
cs.push("pages/portfolio/index.wxml:view:72:177")
var lIIB=_n('view')
_rz(z,lIIB,'class',239,e,s,gg)
var aJIB=_oz(z,240,e,s,gg)
_(lIIB,aJIB)
cs.pop()
_(oBIB,lIIB)
cs.pop()
_(cFGB,oBIB)
var tKIB=_v()
_(cFGB,tKIB)
cs.push("pages/portfolio/index.wxml:view:73:10")
var eLIB=function(oNIB,bMIB,xOIB,gg){
cs.push("pages/portfolio/index.wxml:view:73:10")
var fQIB=_mz(z,'view',['bindtap',243,'class',1,'data-v',2],[],oNIB,bMIB,gg)
cs.push("pages/portfolio/index.wxml:view:74:12")
var hSIB=_n('view')
_rz(z,hSIB,'class',246,oNIB,bMIB,gg)
cs.push("pages/portfolio/index.wxml:view:75:14")
var oTIB=_n('view')
_rz(z,oTIB,'class',247,oNIB,bMIB,gg)
cs.push("pages/portfolio/index.wxml:view:75:41")
var cUIB=_n('view')
_rz(z,cUIB,'class',248,oNIB,bMIB,gg)
var oVIB=_oz(z,249,oNIB,bMIB,gg)
_(cUIB,oVIB)
cs.pop()
_(oTIB,cUIB)
cs.push("pages/portfolio/index.wxml:view:75:99")
var lWIB=_n('view')
_rz(z,lWIB,'class',250,oNIB,bMIB,gg)
cs.push("pages/portfolio/index.wxml:view:75:118")
var aXIB=_n('view')
_rz(z,aXIB,'class',251,oNIB,bMIB,gg)
var tYIB=_oz(z,252,oNIB,bMIB,gg)
_(aXIB,tYIB)
cs.pop()
_(lWIB,aXIB)
cs.push("pages/portfolio/index.wxml:view:75:162")
var eZIB=_n('view')
_rz(z,eZIB,'class',253,oNIB,bMIB,gg)
var b1IB=_oz(z,254,oNIB,bMIB,gg)
_(eZIB,b1IB)
cs.pop()
_(lWIB,eZIB)
cs.pop()
_(oTIB,lWIB)
cs.pop()
_(hSIB,oTIB)
cs.push("pages/portfolio/index.wxml:view:76:14")
var o2IB=_n('view')
_rz(z,o2IB,'class',255,oNIB,bMIB,gg)
var x3IB=_oz(z,256,oNIB,bMIB,gg)
_(o2IB,x3IB)
cs.pop()
_(hSIB,o2IB)
cs.push("pages/portfolio/index.wxml:view:76:65")
var o4IB=_n('view')
_rz(z,o4IB,'class',257,oNIB,bMIB,gg)
var f5IB=_oz(z,258,oNIB,bMIB,gg)
_(o4IB,f5IB)
cs.pop()
_(hSIB,o4IB)
cs.push("pages/portfolio/index.wxml:view:76:133")
var c6IB=_n('view')
_rz(z,c6IB,'class',259,oNIB,bMIB,gg)
var h7IB=_oz(z,260,oNIB,bMIB,gg)
_(c6IB,h7IB)
cs.pop()
_(hSIB,c6IB)
cs.pop()
_(fQIB,hSIB)
var cRIB=_v()
_(fQIB,cRIB)
if(_oz(z,261,oNIB,bMIB,gg)){cRIB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:78:12")
cs.push("pages/portfolio/index.wxml:view:78:12")
var o8IB=_n('view')
_rz(z,o8IB,'class',262,oNIB,bMIB,gg)
var c9IB=_oz(z,263,oNIB,bMIB,gg)
_(o8IB,c9IB)
cs.pop()
_(cRIB,o8IB)
cs.pop()
}
cRIB.wxXCkey=1
cs.pop()
_(xOIB,fQIB)
return xOIB
}
tKIB.wxXCkey=2
_2z(z,241,eLIB,e,s,gg,tKIB,'item','index','id')
cs.pop()
var fYHB=_v()
_(cFGB,fYHB)
if(_oz(z,264,e,s,gg)){fYHB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:80:10")
cs.push("pages/portfolio/index.wxml:view:80:10")
var o0IB=_n('view')
_rz(z,o0IB,'class',265,e,s,gg)
var lAJB=_oz(z,266,e,s,gg)
_(o0IB,lAJB)
cs.pop()
_(fYHB,o0IB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:81:10")
var aBJB=_n('view')
_rz(z,aBJB,'class',267,e,s,gg)
var tCJB=_oz(z,268,e,s,gg)
_(aBJB,tCJB)
cs.pop()
_(cFGB,aBJB)
fYHB.wxXCkey=1
cs.pop()
}
else{cFGB.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:83:8")
cs.push("pages/portfolio/index.wxml:view:84:10")
var eDJB=_n('view')
_rz(z,eDJB,'class',269,e,s,gg)
var bEJB=_v()
_(eDJB,bEJB)
cs.push("pages/portfolio/index.wxml:view:84:34")
var oFJB=function(oHJB,xGJB,fIJB,gg){
cs.push("pages/portfolio/index.wxml:view:84:34")
var hKJB=_mz(z,'view',['class',272,'style',1],[],oHJB,xGJB,gg)
cs.pop()
_(fIJB,hKJB)
return fIJB
}
bEJB.wxXCkey=2
_2z(z,270,oFJB,e,s,gg,bEJB,'item','index','symbol')
cs.pop()
cs.pop()
_(cFGB,eDJB)
var oLJB=_v()
_(cFGB,oLJB)
cs.push("pages/portfolio/index.wxml:view:85:10")
var cMJB=function(lOJB,oNJB,aPJB,gg){
cs.push("pages/portfolio/index.wxml:view:85:10")
var eRJB=_mz(z,'view',['bindtap',276,'class',1,'data-v',2],[],lOJB,oNJB,gg)
cs.push("pages/portfolio/index.wxml:view:86:12")
var bSJB=_mz(z,'view',['class',279,'style',1],[],lOJB,oNJB,gg)
cs.pop()
_(eRJB,bSJB)
cs.push("pages/portfolio/index.wxml:view:86:71")
var oTJB=_n('view')
_rz(z,oTJB,'class',281,lOJB,oNJB,gg)
var xUJB=_oz(z,282,lOJB,oNJB,gg)
_(oTJB,xUJB)
cs.pop()
_(eRJB,oTJB)
cs.push("pages/portfolio/index.wxml:view:86:115")
var oVJB=_n('view')
_rz(z,oVJB,'class',283,lOJB,oNJB,gg)
var fWJB=_oz(z,284,lOJB,oNJB,gg)
_(oVJB,fWJB)
cs.pop()
_(eRJB,oVJB)
cs.push("pages/portfolio/index.wxml:view:86:150")
var cXJB=_n('view')
_rz(z,cXJB,'class',285,lOJB,oNJB,gg)
var hYJB=_oz(z,286,lOJB,oNJB,gg)
_(cXJB,hYJB)
cs.pop()
_(eRJB,cXJB)
cs.pop()
_(aPJB,eRJB)
return aPJB
}
oLJB.wxXCkey=2
_2z(z,274,cMJB,e,s,gg,oLJB,'item','index','symbol')
cs.pop()
cs.pop()
}
cFGB.wxXCkey=1
cs.pop()
_(hKCB,fEGB)
var oDFB=_v()
_(hKCB,oDFB)
if(_oz(z,287,e,s,gg)){oDFB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:90:6")
cs.push("pages/portfolio/index.wxml:view:90:6")
var oZJB=_n('view')
_rz(z,oZJB,'class',288,e,s,gg)
var c1JB=_oz(z,289,e,s,gg)
_(oZJB,c1JB)
cs.pop()
_(oDFB,oZJB)
cs.pop()
}
var lEFB=_v()
_(hKCB,lEFB)
if(_oz(z,290,e,s,gg)){lEFB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:91:6")
cs.push("pages/portfolio/index.wxml:view:91:6")
var o2JB=_n('view')
_rz(z,o2JB,'class',291,e,s,gg)
var l3JB=_oz(z,292,e,s,gg)
_(o2JB,l3JB)
cs.pop()
_(lEFB,o2JB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:92:6")
var a4JB=_mz(z,'view',['bindtap',293,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:92:54")
var t5JB=_mz(z,'image',['class',295,'src',1],[],e,s,gg)
cs.pop()
_(a4JB,t5JB)
cs.push("pages/portfolio/index.wxml:view:92:100")
var e6JB=_n('view')
_rz(z,e6JB,'class',297,e,s,gg)
var b7JB=_oz(z,298,e,s,gg)
_(e6JB,b7JB)
cs.pop()
_(a4JB,e6JB)
cs.push("pages/portfolio/index.wxml:image:92:144")
var o8JB=_mz(z,'image',['class',299,'src',1],[],e,s,gg)
cs.pop()
_(a4JB,o8JB)
cs.pop()
_(hKCB,a4JB)
cs.push("pages/portfolio/index.wxml:view:93:6")
var x9JB=_n('view')
_rz(z,x9JB,'class',301,e,s,gg)
cs.pop()
_(hKCB,x9JB)
oBFB.wxXCkey=1
cCFB.wxXCkey=1
oDFB.wxXCkey=1
lEFB.wxXCkey=1
cs.pop()
}
fICB.wxXCkey=1
cJCB.wxXCkey=1
hKCB.wxXCkey=1
cs.pop()
_(r,oHCB)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_7()
cs.push("pages/quote/index.wxml:view:1:1")
var fAKB=_n('view')
_rz(z,fAKB,'class',0,e,s,gg)
cs.push("pages/quote/index.wxml:view:2:4")
var hCKB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:2:76")
var oDKB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:3:6")
var cEKB=_mz(z,'view',['ariaLabel',5,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:3:69")
var oFKB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(cEKB,oFKB)
cs.pop()
_(oDKB,cEKB)
cs.push("pages/quote/index.wxml:view:4:6")
var lGKB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:4:42")
var aHKB=_n('view')
_rz(z,aHKB,'class',12,e,s,gg)
var tIKB=_oz(z,13,e,s,gg)
_(aHKB,tIKB)
cs.pop()
_(lGKB,aHKB)
cs.push("pages/quote/index.wxml:view:4:80")
var eJKB=_n('view')
_rz(z,eJKB,'class',14,e,s,gg)
var bKKB=_oz(z,15,e,s,gg)
_(eJKB,bKKB)
cs.pop()
_(lGKB,eJKB)
cs.pop()
_(oDKB,lGKB)
cs.push("pages/quote/index.wxml:view:5:6")
var oLKB=_mz(z,'view',['ariaLabel',16,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:5:84")
var xMKB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
cs.pop()
_(oLKB,xMKB)
cs.pop()
_(oDKB,oLKB)
cs.push("pages/quote/index.wxml:view:6:6")
var oNKB=_mz(z,'view',['ariaLabel',22,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:6:83")
var fOKB=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
cs.pop()
_(oNKB,fOKB)
cs.pop()
_(oDKB,oNKB)
cs.pop()
_(hCKB,oDKB)
cs.pop()
_(fAKB,hCKB)
var cBKB=_v()
_(fAKB,cBKB)
if(_oz(z,28,e,s,gg)){cBKB.wxVkey=1
cs.push("pages/quote/index.wxml:view:8:4")
cs.push("pages/quote/index.wxml:view:8:4")
var cPKB=_n('view')
_rz(z,cPKB,'class',29,e,s,gg)
var hQKB=_oz(z,30,e,s,gg)
_(cPKB,hQKB)
cs.pop()
_(cBKB,cPKB)
cs.pop()
}
else if(_oz(z,31,e,s,gg)){cBKB.wxVkey=2
cs.push("pages/quote/index.wxml:view:8:63")
cs.push("pages/quote/index.wxml:view:8:63")
var oRKB=_n('view')
_rz(z,oRKB,'class',32,e,s,gg)
var cSKB=_oz(z,33,e,s,gg)
_(oRKB,cSKB)
cs.push("pages/quote/index.wxml:view:8:112")
var oTKB=_n('view')
cs.push("pages/quote/index.wxml:view:8:118")
var lUKB=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
var aVKB=_oz(z,36,e,s,gg)
_(lUKB,aVKB)
cs.pop()
_(oTKB,lUKB)
cs.pop()
_(oRKB,oTKB)
cs.pop()
_(cBKB,oRKB)
cs.pop()
}
else{cBKB.wxVkey=3
cs.push("pages/quote/index.wxml:block:9:4")
cs.push("pages/quote/index.wxml:view:10:6")
var tWKB=_n('view')
_rz(z,tWKB,'class',37,e,s,gg)
cs.push("pages/quote/index.wxml:view:11:8")
var eXKB=_n('view')
_rz(z,eXKB,'class',38,e,s,gg)
cs.push("pages/quote/index.wxml:view:12:10")
var bYKB=_n('view')
_rz(z,bYKB,'class',39,e,s,gg)
cs.push("pages/quote/index.wxml:view:13:12")
var oZKB=_n('view')
_rz(z,oZKB,'class',40,e,s,gg)
cs.push("pages/quote/index.wxml:text:13:30")
var x1KB=_n('text')
_rz(z,x1KB,'class',41,e,s,gg)
var o2KB=_oz(z,42,e,s,gg)
_(x1KB,o2KB)
cs.pop()
_(oZKB,x1KB)
cs.push("pages/quote/index.wxml:text:13:77")
var f3KB=_n('text')
_rz(z,f3KB,'class',43,e,s,gg)
var c4KB=_oz(z,44,e,s,gg)
_(f3KB,c4KB)
cs.pop()
_(oZKB,f3KB)
cs.pop()
_(bYKB,oZKB)
cs.push("pages/quote/index.wxml:view:14:12")
var h5KB=_n('view')
_rz(z,h5KB,'class',45,e,s,gg)
cs.push("pages/quote/index.wxml:text:14:41")
var o6KB=_n('text')
var c7KB=_oz(z,46,e,s,gg)
_(o6KB,c7KB)
cs.pop()
_(h5KB,o6KB)
cs.push("pages/quote/index.wxml:text:14:68")
var o8KB=_n('text')
var l9KB=_oz(z,47,e,s,gg)
_(o8KB,l9KB)
cs.pop()
_(h5KB,o8KB)
cs.pop()
_(bYKB,h5KB)
cs.pop()
_(eXKB,bYKB)
cs.push("pages/quote/index.wxml:view:16:10")
var a0KB=_n('view')
_rz(z,a0KB,'class',48,e,s,gg)
var tALB=_v()
_(a0KB,tALB)
cs.push("pages/quote/index.wxml:view:17:12")
var eBLB=function(oDLB,bCLB,xELB,gg){
cs.push("pages/quote/index.wxml:view:17:12")
var fGLB=_n('view')
_rz(z,fGLB,'class',51,oDLB,bCLB,gg)
cs.push("pages/quote/index.wxml:text:18:14")
var cHLB=_n('text')
_rz(z,cHLB,'class',52,oDLB,bCLB,gg)
var hILB=_oz(z,53,oDLB,bCLB,gg)
_(cHLB,hILB)
cs.pop()
_(fGLB,cHLB)
cs.push("pages/quote/index.wxml:text:18:55")
var oJLB=_n('text')
_rz(z,oJLB,'class',54,oDLB,bCLB,gg)
var cKLB=_oz(z,55,oDLB,bCLB,gg)
_(oJLB,cKLB)
cs.pop()
_(fGLB,oJLB)
cs.pop()
_(xELB,fGLB)
return xELB
}
tALB.wxXCkey=2
_2z(z,49,eBLB,e,s,gg,tALB,'item','index','label')
cs.pop()
cs.pop()
_(eXKB,a0KB)
cs.pop()
_(tWKB,eXKB)
cs.push("pages/quote/index.wxml:view:22:8")
var oLLB=_n('view')
_rz(z,oLLB,'class',56,e,s,gg)
cs.push("pages/quote/index.wxml:view:23:10")
var lMLB=_n('view')
_rz(z,lMLB,'class',57,e,s,gg)
var aNLB=_oz(z,58,e,s,gg)
_(lMLB,aNLB)
cs.pop()
_(oLLB,lMLB)
cs.push("pages/quote/index.wxml:view:24:10")
var tOLB=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:24:51")
var ePLB=_n('view')
_rz(z,ePLB,'class',61,e,s,gg)
cs.pop()
_(tOLB,ePLB)
cs.push("pages/quote/index.wxml:text:24:101")
var bQLB=_n('text')
var oRLB=_oz(z,62,e,s,gg)
_(bQLB,oRLB)
cs.pop()
_(tOLB,bQLB)
cs.pop()
_(oLLB,tOLB)
cs.pop()
_(tWKB,oLLB)
cs.pop()
_(cBKB,tWKB)
cs.push("pages/quote/index.wxml:view:27:6")
var xSLB=_n('view')
_rz(z,xSLB,'class',63,e,s,gg)
cs.push("pages/quote/index.wxml:view:28:8")
var fULB=_n('view')
_rz(z,fULB,'class',64,e,s,gg)
var cVLB=_v()
_(fULB,cVLB)
cs.push("pages/quote/index.wxml:view:29:10")
var hWLB=function(cYLB,oXLB,oZLB,gg){
cs.push("pages/quote/index.wxml:view:29:10")
var a2LB=_mz(z,'view',['bindtap',67,'class',1,'data-v',2],[],cYLB,oXLB,gg)
var t3LB=_oz(z,70,cYLB,oXLB,gg)
_(a2LB,t3LB)
cs.pop()
_(oZLB,a2LB)
return oZLB
}
_wp('pages/quote/index.wxml:view:29:10: wx:key="0" does not look like a valid key name.')
cVLB.wxXCkey=2
_2z(z,65,hWLB,e,s,gg,cVLB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:30:10")
var e4LB=_mz(z,'view',['bindtap',71,'class',1],[],e,s,gg)
var b5LB=_oz(z,73,e,s,gg)
_(e4LB,b5LB)
cs.push("pages/quote/index.wxml:text:30:75")
var o6LB=_n('text')
_rz(z,o6LB,'class',74,e,s,gg)
var x7LB=_oz(z,75,e,s,gg)
_(o6LB,x7LB)
cs.pop()
_(e4LB,o6LB)
cs.pop()
_(fULB,e4LB)
cs.pop()
_(xSLB,fULB)
cs.push("pages/quote/index.wxml:view:32:8")
var o8LB=_n('view')
_rz(z,o8LB,'class',76,e,s,gg)
var f9LB=_v()
_(o8LB,f9LB)
if(_oz(z,77,e,s,gg)){f9LB.wxVkey=1
cs.push("pages/quote/index.wxml:view:33:10")
cs.push("pages/quote/index.wxml:view:33:10")
var c0LB=_n('view')
_rz(z,c0LB,'class',78,e,s,gg)
var hAMB=_v()
_(c0LB,hAMB)
cs.push("pages/quote/index.wxml:text:33:58")
var oBMB=function(oDMB,cCMB,lEMB,gg){
cs.push("pages/quote/index.wxml:text:33:58")
var tGMB=_n('text')
_rz(z,tGMB,'style',81,oDMB,cCMB,gg)
var eHMB=_oz(z,82,oDMB,cCMB,gg)
_(tGMB,eHMB)
cs.pop()
_(lEMB,tGMB)
return lEMB
}
hAMB.wxXCkey=2
_2z(z,79,oBMB,e,s,gg,hAMB,'item','index','text')
cs.pop()
cs.pop()
_(f9LB,c0LB)
cs.pop()
}
else{f9LB.wxVkey=2
cs.push("pages/quote/index.wxml:view:34:10")
cs.push("pages/quote/index.wxml:view:34:10")
var bIMB=_n('view')
_rz(z,bIMB,'class',83,e,s,gg)
var oJMB=_oz(z,84,e,s,gg)
_(bIMB,oJMB)
cs.pop()
_(f9LB,bIMB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:35:10")
var xKMB=_mz(z,'view',['ariaLabel',85,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:35:85")
var oLMB=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
cs.pop()
_(xKMB,oLMB)
cs.pop()
_(o8LB,xKMB)
f9LB.wxXCkey=1
cs.pop()
_(xSLB,o8LB)
cs.push("pages/quote/index.wxml:view:37:8")
var fMMB=_n('view')
_rz(z,fMMB,'class',90,e,s,gg)
cs.push("pages/quote/index.wxml:canvas:38:10")
var hOMB=_mz(z,'canvas',['bindtouchcancel',91,'bindtouchend',1,'bindtouchstart',2,'catchtouchmove',3,'class',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(fMMB,hOMB)
var cNMB=_v()
_(fMMB,cNMB)
if(_oz(z,98,e,s,gg)){cNMB.wxVkey=1
cs.push("pages/quote/index.wxml:view:39:10")
cs.push("pages/quote/index.wxml:view:39:10")
var oPMB=_n('view')
_rz(z,oPMB,'class',99,e,s,gg)
cs.push("pages/quote/index.wxml:view:39:78")
var oRMB=_n('view')
var lSMB=_oz(z,100,e,s,gg)
_(oRMB,lSMB)
cs.pop()
_(oPMB,oRMB)
var cQMB=_v()
_(oPMB,cQMB)
if(_oz(z,101,e,s,gg)){cQMB.wxVkey=1
cs.push("pages/quote/index.wxml:view:40:12")
cs.push("pages/quote/index.wxml:view:40:12")
var aTMB=_mz(z,'view',['bindtap',102,'class',1],[],e,s,gg)
var tUMB=_oz(z,104,e,s,gg)
_(aTMB,tUMB)
cs.pop()
_(cQMB,aTMB)
cs.pop()
}
cQMB.wxXCkey=1
cs.pop()
_(cNMB,oPMB)
cs.pop()
}
cNMB.wxXCkey=1
cs.pop()
_(xSLB,fMMB)
cs.push("pages/quote/index.wxml:view:43:8")
var eVMB=_n('view')
_rz(z,eVMB,'class',105,e,s,gg)
cs.push("pages/quote/index.wxml:view:44:10")
var oXMB=_n('view')
_rz(z,oXMB,'class',106,e,s,gg)
cs.push("pages/quote/index.wxml:text:44:75")
var xYMB=_n('text')
_rz(z,xYMB,'class',107,e,s,gg)
var oZMB=_oz(z,108,e,s,gg)
_(xYMB,oZMB)
cs.pop()
_(oXMB,xYMB)
cs.push("pages/quote/index.wxml:text:44:114")
var f1MB=_n('text')
_rz(z,f1MB,'class',109,e,s,gg)
var c2MB=_oz(z,110,e,s,gg)
_(f1MB,c2MB)
cs.pop()
_(oXMB,f1MB)
cs.pop()
_(eVMB,oXMB)
var bWMB=_v()
_(eVMB,bWMB)
if(_oz(z,111,e,s,gg)){bWMB.wxVkey=1
cs.push("pages/quote/index.wxml:view:45:10")
cs.push("pages/quote/index.wxml:view:45:10")
var h3MB=_n('view')
_rz(z,h3MB,'class',112,e,s,gg)
cs.push("pages/quote/index.wxml:view:46:12")
var o4MB=_n('view')
_rz(z,o4MB,'class',113,e,s,gg)
var c5MB=_oz(z,114,e,s,gg)
_(o4MB,c5MB)
cs.pop()
_(h3MB,o4MB)
cs.pop()
_(bWMB,h3MB)
cs.pop()
}
bWMB.wxXCkey=1
cs.pop()
_(xSLB,eVMB)
var oTLB=_v()
_(xSLB,oTLB)
if(_oz(z,115,e,s,gg)){oTLB.wxVkey=1
cs.push("pages/quote/index.wxml:view:49:8")
cs.push("pages/quote/index.wxml:view:49:8")
var o6MB=_n('view')
_rz(z,o6MB,'class',116,e,s,gg)
cs.push("pages/quote/index.wxml:view:50:10")
var a8MB=_mz(z,'view',['bindtap',117,'class',1],[],e,s,gg)
var t9MB=_oz(z,119,e,s,gg)
_(a8MB,t9MB)
cs.pop()
_(o6MB,a8MB)
cs.push("pages/quote/index.wxml:view:51:10")
var e0MB=_mz(z,'view',['bindtap',120,'class',1],[],e,s,gg)
var bANB=_oz(z,122,e,s,gg)
_(e0MB,bANB)
cs.pop()
_(o6MB,e0MB)
var l7MB=_v()
_(o6MB,l7MB)
if(_oz(z,123,e,s,gg)){l7MB.wxVkey=1
cs.push("pages/quote/index.wxml:view:52:10")
cs.push("pages/quote/index.wxml:view:52:10")
var oBNB=_mz(z,'view',['bindtap',124,'class',1],[],e,s,gg)
var xCNB=_oz(z,126,e,s,gg)
_(oBNB,xCNB)
cs.pop()
_(l7MB,oBNB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:53:10")
var oDNB=_n('view')
_rz(z,oDNB,'class',127,e,s,gg)
cs.pop()
_(o6MB,oDNB)
cs.push("pages/quote/index.wxml:view:54:10")
var fENB=_mz(z,'view',['bindtap',128,'class',1,'data-v',2],[],e,s,gg)
var cFNB=_oz(z,131,e,s,gg)
_(fENB,cFNB)
cs.pop()
_(o6MB,fENB)
cs.push("pages/quote/index.wxml:view:55:10")
var hGNB=_mz(z,'view',['bindtap',132,'class',1,'data-v',2],[],e,s,gg)
var oHNB=_oz(z,135,e,s,gg)
_(hGNB,oHNB)
cs.pop()
_(o6MB,hGNB)
cs.push("pages/quote/index.wxml:view:56:10")
var cINB=_n('view')
_rz(z,cINB,'class',136,e,s,gg)
cs.push("pages/quote/index.wxml:view:57:12")
var oJNB=_mz(z,'view',['bindtap',137,'class',1,'data-v',2],[],e,s,gg)
var lKNB=_oz(z,140,e,s,gg)
_(oJNB,lKNB)
cs.pop()
_(cINB,oJNB)
cs.push("pages/quote/index.wxml:view:57:71")
var aLNB=_mz(z,'view',['bindtap',141,'class',1,'data-v',2],[],e,s,gg)
var tMNB=_oz(z,144,e,s,gg)
_(aLNB,tMNB)
cs.pop()
_(cINB,aLNB)
cs.pop()
_(o6MB,cINB)
l7MB.wxXCkey=1
cs.pop()
_(oTLB,o6MB)
cs.pop()
}
oTLB.wxXCkey=1
cs.pop()
_(cBKB,xSLB)
cs.push("pages/quote/index.wxml:view:61:6")
var eNNB=_n('view')
_rz(z,eNNB,'class',145,e,s,gg)
cs.push("pages/quote/index.wxml:view:62:8")
var oPNB=_n('view')
_rz(z,oPNB,'class',146,e,s,gg)
var xQNB=_v()
_(oPNB,xQNB)
cs.push("pages/quote/index.wxml:view:63:10")
var oRNB=function(cTNB,fSNB,hUNB,gg){
cs.push("pages/quote/index.wxml:view:63:10")
var cWNB=_mz(z,'view',['bindtap',149,'class',1,'data-v',2],[],cTNB,fSNB,gg)
var oXNB=_oz(z,152,cTNB,fSNB,gg)
_(cWNB,oXNB)
cs.pop()
_(hUNB,cWNB)
return hUNB
}
_wp('pages/quote/index.wxml:view:63:10: wx:key="0" does not look like a valid key name.')
xQNB.wxXCkey=2
_2z(z,147,oRNB,e,s,gg,xQNB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:64:10")
var lYNB=_n('view')
_rz(z,lYNB,'class',153,e,s,gg)
cs.pop()
_(oPNB,lYNB)
cs.push("pages/quote/index.wxml:view:64:36")
var aZNB=_mz(z,'view',['bindtap',154,'class',1],[],e,s,gg)
var t1NB=_oz(z,156,e,s,gg)
_(aZNB,t1NB)
cs.pop()
_(oPNB,aZNB)
cs.pop()
_(eNNB,oPNB)
var bONB=_v()
_(eNNB,bONB)
if(_oz(z,157,e,s,gg)){bONB.wxVkey=1
cs.push("pages/quote/index.wxml:block:66:8")
var e2NB=_v()
_(bONB,e2NB)
if(_oz(z,158,e,s,gg)){e2NB.wxVkey=1
cs.push("pages/quote/index.wxml:view:67:10")
cs.push("pages/quote/index.wxml:view:67:10")
var b3NB=_n('view')
_rz(z,b3NB,'class',159,e,s,gg)
cs.push("pages/quote/index.wxml:view:68:12")
var o4NB=_n('view')
_rz(z,o4NB,'class',160,e,s,gg)
cs.push("pages/quote/index.wxml:text:68:40")
var x5NB=_n('text')
_rz(z,x5NB,'class',161,e,s,gg)
var o6NB=_oz(z,162,e,s,gg)
_(x5NB,o6NB)
cs.pop()
_(o4NB,x5NB)
cs.push("pages/quote/index.wxml:text:68:86")
var f7NB=_n('text')
_rz(z,f7NB,'class',163,e,s,gg)
var c8NB=_oz(z,164,e,s,gg)
_(f7NB,c8NB)
cs.pop()
_(o4NB,f7NB)
cs.push("pages/quote/index.wxml:text:68:144")
var h9NB=_n('text')
_rz(z,h9NB,'class',165,e,s,gg)
var o0NB=_oz(z,166,e,s,gg)
_(h9NB,o0NB)
cs.pop()
_(o4NB,h9NB)
cs.pop()
_(b3NB,o4NB)
cs.push("pages/quote/index.wxml:view:69:12")
var cAOB=_n('view')
_rz(z,cAOB,'class',167,e,s,gg)
cs.push("pages/quote/index.wxml:view:69:34")
var oBOB=_n('view')
_rz(z,oBOB,'style',168,e,s,gg)
cs.pop()
_(cAOB,oBOB)
cs.pop()
_(b3NB,cAOB)
cs.pop()
_(e2NB,b3NB)
cs.pop()
}
else{e2NB.wxVkey=2
cs.push("pages/quote/index.wxml:view:71:10")
cs.push("pages/quote/index.wxml:view:71:10")
var lCOB=_n('view')
_rz(z,lCOB,'class',169,e,s,gg)
cs.push("pages/quote/index.wxml:view:71:52")
var aDOB=_n('view')
_rz(z,aDOB,'class',170,e,s,gg)
cs.push("pages/quote/index.wxml:view:71:74")
var tEOB=_n('view')
_rz(z,tEOB,'class',171,e,s,gg)
cs.pop()
_(aDOB,tEOB)
cs.push("pages/quote/index.wxml:text:72:12")
var eFOB=_n('text')
var bGOB=_oz(z,172,e,s,gg)
_(eFOB,bGOB)
cs.pop()
_(aDOB,eFOB)
cs.pop()
_(lCOB,aDOB)
cs.push("pages/quote/index.wxml:text:72:89")
var oHOB=_mz(z,'text',['bindtap',173,'class',1],[],e,s,gg)
var xIOB=_oz(z,175,e,s,gg)
_(oHOB,xIOB)
cs.pop()
_(lCOB,oHOB)
cs.pop()
_(e2NB,lCOB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:73:10")
var oJOB=_n('view')
_rz(z,oJOB,'class',176,e,s,gg)
var fKOB=_v()
_(oJOB,fKOB)
cs.push("pages/quote/index.wxml:view:74:12")
var cLOB=function(oNOB,hMOB,cOOB,gg){
cs.push("pages/quote/index.wxml:view:74:12")
var lQOB=_n('view')
_rz(z,lQOB,'class',179,oNOB,hMOB,gg)
cs.push("pages/quote/index.wxml:view:75:14")
var aROB=_n('view')
_rz(z,aROB,'class',180,oNOB,hMOB,gg)
cs.push("pages/quote/index.wxml:view:75:36")
var tSOB=_mz(z,'view',['class',181,'style',1],[],oNOB,hMOB,gg)
cs.pop()
_(aROB,tSOB)
cs.push("pages/quote/index.wxml:text:75:95")
var eTOB=_n('text')
_rz(z,eTOB,'class',183,oNOB,hMOB,gg)
var bUOB=_oz(z,184,oNOB,hMOB,gg)
_(eTOB,bUOB)
cs.pop()
_(aROB,eTOB)
cs.push("pages/quote/index.wxml:text:76:14")
var oVOB=_n('text')
_rz(z,oVOB,'class',185,oNOB,hMOB,gg)
var xWOB=_oz(z,186,oNOB,hMOB,gg)
_(oVOB,xWOB)
cs.pop()
_(aROB,oVOB)
cs.push("pages/quote/index.wxml:text:76:61")
var oXOB=_n('text')
_rz(z,oXOB,'class',187,oNOB,hMOB,gg)
var fYOB=_oz(z,188,oNOB,hMOB,gg)
_(oXOB,fYOB)
cs.pop()
_(aROB,oXOB)
cs.pop()
_(lQOB,aROB)
cs.push("pages/quote/index.wxml:view:77:14")
var cZOB=_n('view')
_rz(z,cZOB,'class',189,oNOB,hMOB,gg)
cs.push("pages/quote/index.wxml:view:77:36")
var h1OB=_mz(z,'view',['class',190,'style',1],[],oNOB,hMOB,gg)
cs.pop()
_(cZOB,h1OB)
cs.push("pages/quote/index.wxml:text:77:95")
var o2OB=_n('text')
_rz(z,o2OB,'class',192,oNOB,hMOB,gg)
var c3OB=_oz(z,193,oNOB,hMOB,gg)
_(o2OB,c3OB)
cs.pop()
_(cZOB,o2OB)
cs.push("pages/quote/index.wxml:text:78:14")
var o4OB=_n('text')
_rz(z,o4OB,'class',194,oNOB,hMOB,gg)
var l5OB=_oz(z,195,oNOB,hMOB,gg)
_(o4OB,l5OB)
cs.pop()
_(cZOB,o4OB)
cs.push("pages/quote/index.wxml:text:78:61")
var a6OB=_n('text')
_rz(z,a6OB,'class',196,oNOB,hMOB,gg)
var t7OB=_oz(z,197,oNOB,hMOB,gg)
_(a6OB,t7OB)
cs.pop()
_(cZOB,a6OB)
cs.pop()
_(lQOB,cZOB)
cs.pop()
_(cOOB,lQOB)
return cOOB
}
fKOB.wxXCkey=2
_2z(z,177,cLOB,e,s,gg,fKOB,'item','index','id')
cs.pop()
cs.pop()
_(bONB,oJOB)
cs.push("pages/quote/index.wxml:view:81:10")
var e8OB=_n('view')
_rz(z,e8OB,'class',198,e,s,gg)
var b9OB=_oz(z,199,e,s,gg)
_(e8OB,b9OB)
cs.pop()
_(bONB,e8OB)
e2NB.wxXCkey=1
cs.pop()
}
else if(_oz(z,200,e,s,gg)){bONB.wxVkey=2
cs.push("pages/quote/index.wxml:block:83:8")
cs.push("pages/quote/index.wxml:view:84:10")
var xAPB=_n('view')
_rz(z,xAPB,'class',201,e,s,gg)
cs.push("pages/quote/index.wxml:text:84:42")
var oBPB=_n('text')
_rz(z,oBPB,'class',202,e,s,gg)
var fCPB=_oz(z,203,e,s,gg)
_(oBPB,fCPB)
cs.pop()
_(xAPB,oBPB)
cs.push("pages/quote/index.wxml:view:85:12")
var cDPB=_n('view')
_rz(z,cDPB,'class',204,e,s,gg)
var hEPB=_v()
_(cDPB,hEPB)
cs.push("pages/quote/index.wxml:view:85:30")
var oFPB=function(oHPB,cGPB,lIPB,gg){
cs.push("pages/quote/index.wxml:view:85:30")
var tKPB=_mz(z,'view',['bindtap',207,'class',1,'data-v',2],[],oHPB,cGPB,gg)
var eLPB=_oz(z,210,oHPB,cGPB,gg)
_(tKPB,eLPB)
cs.pop()
_(lIPB,tKPB)
return lIPB
}
_wp('pages/quote/index.wxml:view:85:30: wx:key="0" does not look like a valid key name.')
hEPB.wxXCkey=2
_2z(z,205,oFPB,e,s,gg,hEPB,'item','index','0')
cs.pop()
cs.pop()
_(xAPB,cDPB)
cs.pop()
_(bONB,xAPB)
cs.push("pages/quote/index.wxml:view:87:10")
var bMPB=_n('view')
_rz(z,bMPB,'class',211,e,s,gg)
cs.push("pages/quote/index.wxml:text:87:42")
var oNPB=_n('text')
var xOPB=_oz(z,212,e,s,gg)
_(oNPB,xOPB)
cs.pop()
_(bMPB,oNPB)
cs.push("pages/quote/index.wxml:text:87:67")
var oPPB=_n('text')
var fQPB=_oz(z,213,e,s,gg)
_(oPPB,fQPB)
cs.pop()
_(bMPB,oPPB)
cs.push("pages/quote/index.wxml:text:87:89")
var cRPB=_n('text')
var hSPB=_oz(z,214,e,s,gg)
_(cRPB,hSPB)
cs.pop()
_(bMPB,cRPB)
cs.push("pages/quote/index.wxml:text:87:111")
var oTPB=_n('text')
var cUPB=_oz(z,215,e,s,gg)
_(oTPB,cUPB)
cs.pop()
_(bMPB,oTPB)
cs.pop()
_(bONB,bMPB)
var oVPB=_v()
_(bONB,oVPB)
cs.push("pages/quote/index.wxml:view:88:10")
var lWPB=function(tYPB,aXPB,eZPB,gg){
cs.push("pages/quote/index.wxml:view:88:10")
var o2PB=_n('view')
_rz(z,o2PB,'class',218,tYPB,aXPB,gg)
cs.push("pages/quote/index.wxml:text:88:67")
var x3PB=_n('text')
_rz(z,x3PB,'class',219,tYPB,aXPB,gg)
var o4PB=_oz(z,220,tYPB,aXPB,gg)
_(x3PB,o4PB)
cs.pop()
_(o2PB,x3PB)
cs.push("pages/quote/index.wxml:text:88:107")
var f5PB=_n('text')
_rz(z,f5PB,'class',221,tYPB,aXPB,gg)
var c6PB=_oz(z,222,tYPB,aXPB,gg)
_(f5PB,c6PB)
cs.pop()
_(o2PB,f5PB)
cs.push("pages/quote/index.wxml:text:88:156")
var h7PB=_n('text')
var o8PB=_oz(z,223,tYPB,aXPB,gg)
_(h7PB,o8PB)
cs.pop()
_(o2PB,h7PB)
cs.push("pages/quote/index.wxml:text:88:184")
var c9PB=_n('text')
_rz(z,c9PB,'class',224,tYPB,aXPB,gg)
var o0PB=_oz(z,225,tYPB,aXPB,gg)
_(c9PB,o0PB)
cs.pop()
_(o2PB,c9PB)
cs.pop()
_(eZPB,o2PB)
return eZPB
}
oVPB.wxXCkey=2
_2z(z,216,lWPB,e,s,gg,oVPB,'item','index','seq')
cs.pop()
var o0OB=_v()
_(bONB,o0OB)
if(_oz(z,226,e,s,gg)){o0OB.wxVkey=1
cs.push("pages/quote/index.wxml:view:89:10")
cs.push("pages/quote/index.wxml:view:89:10")
var lAQB=_n('view')
_rz(z,lAQB,'class',227,e,s,gg)
cs.push("pages/quote/index.wxml:view:89:56")
var aBQB=_n('view')
_rz(z,aBQB,'class',228,e,s,gg)
var tCQB=_oz(z,229,e,s,gg)
_(aBQB,tCQB)
cs.pop()
_(lAQB,aBQB)
cs.push("pages/quote/index.wxml:view:90:12")
var eDQB=_n('view')
var bEQB=_oz(z,230,e,s,gg)
_(eDQB,bEQB)
cs.pop()
_(lAQB,eDQB)
cs.push("pages/quote/index.wxml:view:90:55")
var oFQB=_mz(z,'view',['bindtap',231,'class',1],[],e,s,gg)
var xGQB=_oz(z,233,e,s,gg)
_(oFQB,xGQB)
cs.pop()
_(lAQB,oFQB)
cs.pop()
_(o0OB,lAQB)
cs.pop()
}
else{o0OB.wxVkey=2
cs.push("pages/quote/index.wxml:view:91:10")
cs.push("pages/quote/index.wxml:view:91:10")
var oHQB=_n('view')
_rz(z,oHQB,'class',234,e,s,gg)
var fIQB=_oz(z,235,e,s,gg)
_(oHQB,fIQB)
cs.pop()
_(o0OB,oHQB)
cs.pop()
}
o0OB.wxXCkey=1
cs.pop()
}
else{bONB.wxVkey=3
cs.push("pages/quote/index.wxml:block:93:8")
cs.push("pages/quote/index.wxml:view:94:10")
var cJQB=_n('view')
_rz(z,cJQB,'class',236,e,s,gg)
cs.push("pages/quote/index.wxml:view:95:12")
var hKQB=_n('view')
_rz(z,hKQB,'class',237,e,s,gg)
cs.push("pages/quote/index.wxml:text:95:34")
var oLQB=_n('text')
_rz(z,oLQB,'class',238,e,s,gg)
var cMQB=_oz(z,239,e,s,gg)
_(oLQB,cMQB)
cs.pop()
_(hKQB,oLQB)
cs.push("pages/quote/index.wxml:text:95:75")
var oNQB=_n('text')
_rz(z,oNQB,'class',240,e,s,gg)
var lOQB=_oz(z,241,e,s,gg)
_(oNQB,lOQB)
cs.pop()
_(hKQB,oNQB)
cs.pop()
_(cJQB,hKQB)
cs.push("pages/quote/index.wxml:view:96:12")
var aPQB=_n('view')
_rz(z,aPQB,'class',242,e,s,gg)
var tQQB=_oz(z,243,e,s,gg)
_(aPQB,tQQB)
cs.pop()
_(cJQB,aPQB)
cs.push("pages/quote/index.wxml:view:97:12")
var eRQB=_n('view')
_rz(z,eRQB,'class',244,e,s,gg)
var bSQB=_v()
_(eRQB,bSQB)
cs.push("pages/quote/index.wxml:view:97:38")
var oTQB=function(oVQB,xUQB,fWQB,gg){
cs.push("pages/quote/index.wxml:view:97:38")
var hYQB=_n('view')
cs.push("pages/quote/index.wxml:view:97:81")
var oZQB=_n('view')
_rz(z,oZQB,'class',247,oVQB,xUQB,gg)
var c1QB=_oz(z,248,oVQB,xUQB,gg)
_(oZQB,c1QB)
cs.pop()
_(hYQB,oZQB)
cs.push("pages/quote/index.wxml:view:97:124")
var o2QB=_n('view')
_rz(z,o2QB,'class',249,oVQB,xUQB,gg)
var l3QB=_oz(z,250,oVQB,xUQB,gg)
_(o2QB,l3QB)
cs.pop()
_(hYQB,o2QB)
cs.pop()
_(fWQB,hYQB)
return fWQB
}
bSQB.wxXCkey=2
_2z(z,245,oTQB,e,s,gg,bSQB,'item','index','k')
cs.pop()
cs.pop()
_(cJQB,eRQB)
cs.push("pages/quote/index.wxml:view:98:12")
var a4QB=_n('view')
_rz(z,a4QB,'class',251,e,s,gg)
var t5QB=_oz(z,252,e,s,gg)
_(a4QB,t5QB)
cs.pop()
_(cJQB,a4QB)
cs.pop()
_(bONB,cJQB)
cs.pop()
}
bONB.wxXCkey=1
cs.pop()
_(cBKB,eNNB)
cs.push("pages/quote/index.wxml:view:102:6")
var e6QB=_n('view')
_rz(z,e6QB,'class',253,e,s,gg)
cs.pop()
_(cBKB,e6QB)
cs.push("pages/quote/index.wxml:view:102:37")
var b7QB=_n('view')
_rz(z,b7QB,'style',254,e,s,gg)
cs.pop()
_(cBKB,b7QB)
cs.push("pages/quote/index.wxml:view:103:6")
var o8QB=_n('view')
_rz(z,o8QB,'class',255,e,s,gg)
cs.push("pages/quote/index.wxml:view:104:8")
var o0QB=_mz(z,'view',['bindtap',256,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:104:49")
var fARB=_mz(z,'image',['class',258,'src',1],[],e,s,gg)
cs.pop()
_(o0QB,fARB)
cs.push("pages/quote/index.wxml:text:104:128")
var cBRB=_n('text')
var hCRB=_oz(z,260,e,s,gg)
_(cBRB,hCRB)
cs.pop()
_(o0QB,cBRB)
cs.pop()
_(o8QB,o0QB)
cs.push("pages/quote/index.wxml:view:105:8")
var oDRB=_mz(z,'view',['bindtap',261,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:105:51")
var cERB=_mz(z,'image',['class',263,'src',1],[],e,s,gg)
cs.pop()
_(oDRB,cERB)
cs.push("pages/quote/index.wxml:text:105:97")
var oFRB=_n('text')
var lGRB=_oz(z,265,e,s,gg)
_(oFRB,lGRB)
cs.pop()
_(oDRB,oFRB)
cs.pop()
_(o8QB,oDRB)
cs.push("pages/quote/index.wxml:view:106:8")
var aHRB=_mz(z,'view',['bindtap',266,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:106:53")
var tIRB=_mz(z,'image',['class',268,'src',1],[],e,s,gg)
cs.pop()
_(aHRB,tIRB)
cs.push("pages/quote/index.wxml:text:106:98")
var eJRB=_n('text')
var bKRB=_oz(z,270,e,s,gg)
_(eJRB,bKRB)
cs.pop()
_(aHRB,eJRB)
cs.pop()
_(o8QB,aHRB)
cs.push("pages/quote/index.wxml:view:107:8")
var oLRB=_mz(z,'view',['bindtap',271,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:107:53")
var xMRB=_mz(z,'image',['class',273,'src',1],[],e,s,gg)
cs.pop()
_(oLRB,xMRB)
cs.push("pages/quote/index.wxml:text:107:102")
var oNRB=_n('text')
var fORB=_oz(z,275,e,s,gg)
_(oNRB,fORB)
cs.pop()
_(oLRB,oNRB)
cs.pop()
_(o8QB,oLRB)
var x9QB=_v()
_(o8QB,x9QB)
if(_oz(z,276,e,s,gg)){x9QB.wxVkey=1
cs.push("pages/quote/index.wxml:view:108:8")
cs.push("pages/quote/index.wxml:view:108:8")
var cPRB=_mz(z,'view',['bindtap',277,'class',1],[],e,s,gg)
var hQRB=_oz(z,279,e,s,gg)
_(cPRB,hQRB)
cs.pop()
_(x9QB,cPRB)
cs.pop()
}
else{x9QB.wxVkey=2
cs.push("pages/quote/index.wxml:view:109:8")
cs.push("pages/quote/index.wxml:view:109:8")
var oRRB=_mz(z,'view',['bindtap',280,'class',1],[],e,s,gg)
var cSRB=_oz(z,282,e,s,gg)
_(oRRB,cSRB)
cs.pop()
_(x9QB,oRRB)
cs.pop()
}
x9QB.wxXCkey=1
cs.pop()
_(cBKB,o8QB)
cs.pop()
}
cBKB.wxXCkey=1
cs.pop()
_(r,fAKB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_8()
cs.push("pages/research/index.wxml:view:1:1")
var lURB=_n('view')
_rz(z,lURB,'class',0,e,s,gg)
cs.push("pages/research/index.wxml:view:2:4")
var eXRB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:2:76")
var bYRB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:3:6")
var oZRB=_n('view')
_rz(z,oZRB,'class',5,e,s,gg)
var x1RB=_oz(z,6,e,s,gg)
_(oZRB,x1RB)
cs.pop()
_(bYRB,oZRB)
cs.push("pages/research/index.wxml:view:3:41")
var o2RB=_n('view')
_rz(z,o2RB,'class',7,e,s,gg)
var f3RB=_oz(z,8,e,s,gg)
_(o2RB,f3RB)
cs.pop()
_(bYRB,o2RB)
cs.push("pages/research/index.wxml:view:3:80")
var c4RB=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:3:114")
var h5RB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
cs.pop()
_(c4RB,h5RB)
cs.pop()
_(bYRB,c4RB)
cs.pop()
_(eXRB,bYRB)
cs.pop()
_(lURB,eXRB)
cs.push("pages/research/index.wxml:view:5:4")
var o6RB=_n('view')
_rz(z,o6RB,'class',13,e,s,gg)
var c7RB=_v()
_(o6RB,c7RB)
cs.push("pages/research/index.wxml:view:5:28")
var o8RB=function(a0RB,l9RB,tASB,gg){
cs.push("pages/research/index.wxml:view:5:28")
var bCSB=_mz(z,'view',['bindtap',16,'class',1,'data-v',2],[],a0RB,l9RB,gg)
var oDSB=_oz(z,19,a0RB,l9RB,gg)
_(bCSB,oDSB)
cs.pop()
_(tASB,bCSB)
return tASB
}
_wp('pages/research/index.wxml:view:5:28: wx:key="0" does not look like a valid key name.')
c7RB.wxXCkey=2
_2z(z,14,o8RB,e,s,gg,c7RB,'item','index','0')
cs.pop()
cs.pop()
_(lURB,o6RB)
var aVRB=_v()
_(lURB,aVRB)
if(_oz(z,20,e,s,gg)){aVRB.wxVkey=1
cs.push("pages/research/index.wxml:view:6:4")
cs.push("pages/research/index.wxml:view:6:4")
var xESB=_n('view')
_rz(z,xESB,'class',21,e,s,gg)
var oFSB=_oz(z,22,e,s,gg)
_(xESB,oFSB)
cs.push("pages/research/index.wxml:text:6:56")
var fGSB=_mz(z,'text',['bindtap',23,'class',1],[],e,s,gg)
var cHSB=_oz(z,25,e,s,gg)
_(fGSB,cHSB)
cs.pop()
_(xESB,fGSB)
cs.pop()
_(aVRB,xESB)
cs.pop()
}
var tWRB=_v()
_(lURB,tWRB)
if(_oz(z,26,e,s,gg)){tWRB.wxVkey=1
cs.push("pages/research/index.wxml:view:7:4")
cs.push("pages/research/index.wxml:view:7:4")
var hISB=_n('view')
_rz(z,hISB,'class',27,e,s,gg)
var oJSB=_oz(z,28,e,s,gg)
_(hISB,oJSB)
cs.pop()
_(tWRB,hISB)
cs.pop()
}
else if(_oz(z,29,e,s,gg)){tWRB.wxVkey=2
cs.push("pages/research/index.wxml:block:8:4")
cs.push("pages/research/index.wxml:view:9:6")
var cKSB=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:9:52")
var oLSB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
cs.pop()
_(cKSB,oLSB)
cs.push("pages/research/index.wxml:view:9:104")
var lMSB=_n('view')
_rz(z,lMSB,'class',34,e,s,gg)
var aNSB=_oz(z,35,e,s,gg)
_(lMSB,aNSB)
cs.pop()
_(cKSB,lMSB)
cs.push("pages/research/index.wxml:view:9:162")
var tOSB=_n('view')
_rz(z,tOSB,'class',36,e,s,gg)
var ePSB=_oz(z,37,e,s,gg)
_(tOSB,ePSB)
cs.pop()
_(cKSB,tOSB)
cs.push("pages/research/index.wxml:image:9:207")
var bQSB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
cs.pop()
_(cKSB,bQSB)
cs.pop()
_(tWRB,cKSB)
cs.push("pages/research/index.wxml:view:10:6")
var oRSB=_n('view')
_rz(z,oRSB,'class',40,e,s,gg)
cs.push("pages/research/index.wxml:view:11:8")
var xSSB=_n('view')
_rz(z,xSSB,'class',41,e,s,gg)
var oTSB=_oz(z,42,e,s,gg)
_(xSSB,oTSB)
cs.push("pages/research/index.wxml:text:11:40")
var fUSB=_mz(z,'text',['bindtap',43,'class',1],[],e,s,gg)
var cVSB=_oz(z,45,e,s,gg)
_(fUSB,cVSB)
cs.pop()
_(xSSB,fUSB)
cs.pop()
_(oRSB,xSSB)
cs.push("pages/research/index.wxml:view:12:8")
var hWSB=_n('view')
_rz(z,hWSB,'class',46,e,s,gg)
var oXSB=_v()
_(hWSB,oXSB)
cs.push("pages/research/index.wxml:view:12:34")
var cYSB=function(l1SB,oZSB,a2SB,gg){
cs.push("pages/research/index.wxml:view:12:34")
var e4SB=_mz(z,'view',['bindtap',49,'class',1,'data-v',2],[],l1SB,oZSB,gg)
cs.push("pages/research/index.wxml:view:13:10")
var b5SB=_n('view')
_rz(z,b5SB,'class',52,l1SB,oZSB,gg)
var o6SB=_oz(z,53,l1SB,oZSB,gg)
_(b5SB,o6SB)
cs.pop()
_(e4SB,b5SB)
cs.push("pages/research/index.wxml:view:13:60")
var x7SB=_n('view')
_rz(z,x7SB,'class',54,l1SB,oZSB,gg)
var o8SB=_oz(z,55,l1SB,oZSB,gg)
_(x7SB,o8SB)
cs.pop()
_(e4SB,x7SB)
cs.push("pages/research/index.wxml:view:13:128")
var f9SB=_n('view')
_rz(z,f9SB,'class',56,l1SB,oZSB,gg)
var c0SB=_oz(z,57,l1SB,oZSB,gg)
_(f9SB,c0SB)
cs.pop()
_(e4SB,f9SB)
cs.pop()
_(a2SB,e4SB)
return a2SB
}
oXSB.wxXCkey=2
_2z(z,47,cYSB,e,s,gg,oXSB,'item','index','symbol')
cs.pop()
cs.pop()
_(oRSB,hWSB)
cs.push("pages/research/index.wxml:view:15:8")
var hATB=_n('view')
_rz(z,hATB,'class',58,e,s,gg)
var oBTB=_oz(z,59,e,s,gg)
_(hATB,oBTB)
cs.pop()
_(oRSB,hATB)
cs.pop()
_(tWRB,oRSB)
cs.push("pages/research/index.wxml:view:17:6")
var cCTB=_n('view')
_rz(z,cCTB,'class',60,e,s,gg)
cs.push("pages/research/index.wxml:view:18:8")
var lETB=_n('view')
_rz(z,lETB,'class',61,e,s,gg)
var aFTB=_oz(z,62,e,s,gg)
_(lETB,aFTB)
cs.push("pages/research/index.wxml:text:18:40")
var tGTB=_n('text')
_rz(z,tGTB,'class',63,e,s,gg)
var eHTB=_oz(z,64,e,s,gg)
_(tGTB,eHTB)
cs.pop()
_(lETB,tGTB)
cs.pop()
_(cCTB,lETB)
cs.push("pages/research/index.wxml:view:19:8")
var bITB=_n('view')
_rz(z,bITB,'class',65,e,s,gg)
cs.push("pages/research/index.wxml:view:19:46")
var oJTB=_n('view')
_rz(z,oJTB,'class',66,e,s,gg)
var xKTB=_oz(z,67,e,s,gg)
_(oJTB,xKTB)
cs.pop()
_(bITB,oJTB)
cs.push("pages/research/index.wxml:view:19:78")
var oLTB=_n('view')
_rz(z,oLTB,'class',68,e,s,gg)
var fMTB=_oz(z,69,e,s,gg)
_(oLTB,fMTB)
cs.pop()
_(bITB,oLTB)
cs.push("pages/research/index.wxml:view:19:109")
var cNTB=_n('view')
_rz(z,cNTB,'class',70,e,s,gg)
var hOTB=_oz(z,71,e,s,gg)
_(cNTB,hOTB)
cs.pop()
_(bITB,cNTB)
cs.push("pages/research/index.wxml:view:19:147")
var oPTB=_n('view')
_rz(z,oPTB,'class',72,e,s,gg)
var cQTB=_oz(z,73,e,s,gg)
_(oPTB,cQTB)
cs.pop()
_(bITB,oPTB)
cs.pop()
_(cCTB,bITB)
var oRTB=_v()
_(cCTB,oRTB)
cs.push("pages/research/index.wxml:view:20:8")
var lSTB=function(tUTB,aTTB,eVTB,gg){
cs.push("pages/research/index.wxml:view:20:8")
var oXTB=_n('view')
_rz(z,oXTB,'class',76,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:21:10")
var oZTB=_mz(z,'view',['bindtap',77,'class',1,'data-v',2],[],tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:22:12")
var f1TB=_n('view')
_rz(z,f1TB,'class',80,tUTB,aTTB,gg)
var c2TB=_oz(z,81,tUTB,aTTB,gg)
_(f1TB,c2TB)
cs.pop()
_(oZTB,f1TB)
cs.push("pages/research/index.wxml:view:23:12")
var h3TB=_n('view')
_rz(z,h3TB,'class',82,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:24:14")
var o4TB=_n('view')
_rz(z,o4TB,'class',83,tUTB,aTTB,gg)
var c5TB=_oz(z,84,tUTB,aTTB,gg)
_(o4TB,c5TB)
cs.pop()
_(h3TB,o4TB)
cs.push("pages/research/index.wxml:view:24:62")
var o6TB=_n('view')
_rz(z,o6TB,'class',85,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:text:24:83")
var l7TB=_n('text')
_rz(z,l7TB,'class',86,tUTB,aTTB,gg)
var a8TB=_oz(z,87,tUTB,aTTB,gg)
_(l7TB,a8TB)
cs.pop()
_(o6TB,l7TB)
var t9TB=_oz(z,88,tUTB,aTTB,gg)
_(o6TB,t9TB)
cs.pop()
_(h3TB,o6TB)
cs.pop()
_(oZTB,h3TB)
cs.push("pages/research/index.wxml:view:26:12")
var e0TB=_n('view')
_rz(z,e0TB,'class',89,tUTB,aTTB,gg)
var bAUB=_oz(z,90,tUTB,aTTB,gg)
_(e0TB,bAUB)
cs.pop()
_(oZTB,e0TB)
cs.push("pages/research/index.wxml:view:26:69")
var oBUB=_n('view')
_rz(z,oBUB,'class',91,tUTB,aTTB,gg)
var xCUB=_oz(z,92,tUTB,aTTB,gg)
_(oBUB,xCUB)
cs.pop()
_(oZTB,oBUB)
cs.push("pages/research/index.wxml:view:27:12")
var oDUB=_n('view')
_rz(z,oDUB,'class',93,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:text:27:39")
var fEUB=_n('text')
_rz(z,fEUB,'class',94,tUTB,aTTB,gg)
var cFUB=_oz(z,95,tUTB,aTTB,gg)
_(fEUB,cFUB)
cs.pop()
_(oDUB,fEUB)
cs.pop()
_(oZTB,oDUB)
cs.pop()
_(oXTB,oZTB)
var xYTB=_v()
_(oXTB,xYTB)
if(_oz(z,96,tUTB,aTTB,gg)){xYTB.wxVkey=1
cs.push("pages/research/index.wxml:view:29:10")
cs.push("pages/research/index.wxml:view:29:10")
var hGUB=_n('view')
_rz(z,hGUB,'class',97,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:30:12")
var oHUB=_n('view')
_rz(z,oHUB,'class',98,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:text:30:34")
var cIUB=_n('text')
var oJUB=_oz(z,99,tUTB,aTTB,gg)
_(cIUB,oJUB)
cs.pop()
_(oHUB,cIUB)
cs.push("pages/research/index.wxml:text:30:62")
var lKUB=_mz(z,'text',['bindtap',100,'class',1,'data-v',2],[],tUTB,aTTB,gg)
var aLUB=_oz(z,103,tUTB,aTTB,gg)
_(lKUB,aLUB)
cs.pop()
_(oHUB,lKUB)
cs.pop()
_(hGUB,oHUB)
cs.push("pages/research/index.wxml:view:31:12")
var tMUB=_n('view')
_rz(z,tMUB,'class',104,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:31:38")
var eNUB=_n('view')
_rz(z,eNUB,'class',105,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:31:57")
var bOUB=_n('view')
_rz(z,bOUB,'class',106,tUTB,aTTB,gg)
var oPUB=_oz(z,107,tUTB,aTTB,gg)
_(bOUB,oPUB)
cs.pop()
_(eNUB,bOUB)
var xQUB=_oz(z,108,tUTB,aTTB,gg)
_(eNUB,xQUB)
cs.pop()
_(tMUB,eNUB)
cs.push("pages/research/index.wxml:view:31:118")
var oRUB=_n('view')
_rz(z,oRUB,'class',109,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:31:137")
var fSUB=_n('view')
_rz(z,fSUB,'class',110,tUTB,aTTB,gg)
var cTUB=_oz(z,111,tUTB,aTTB,gg)
_(fSUB,cTUB)
cs.pop()
_(oRUB,fSUB)
var hUUB=_oz(z,112,tUTB,aTTB,gg)
_(oRUB,hUUB)
cs.pop()
_(tMUB,oRUB)
cs.push("pages/research/index.wxml:view:31:200")
var oVUB=_n('view')
_rz(z,oVUB,'class',113,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:31:219")
var cWUB=_n('view')
_rz(z,cWUB,'class',114,tUTB,aTTB,gg)
var oXUB=_oz(z,115,tUTB,aTTB,gg)
_(cWUB,oXUB)
cs.pop()
_(oVUB,cWUB)
var lYUB=_oz(z,116,tUTB,aTTB,gg)
_(oVUB,lYUB)
cs.pop()
_(tMUB,oVUB)
cs.push("pages/research/index.wxml:view:31:280")
var aZUB=_n('view')
_rz(z,aZUB,'class',117,tUTB,aTTB,gg)
cs.push("pages/research/index.wxml:view:31:299")
var t1UB=_n('view')
_rz(z,t1UB,'class',118,tUTB,aTTB,gg)
var e2UB=_oz(z,119,tUTB,aTTB,gg)
_(t1UB,e2UB)
cs.pop()
_(aZUB,t1UB)
var b3UB=_oz(z,120,tUTB,aTTB,gg)
_(aZUB,b3UB)
cs.pop()
_(tMUB,aZUB)
cs.pop()
_(hGUB,tMUB)
cs.pop()
_(xYTB,hGUB)
cs.pop()
}
xYTB.wxXCkey=1
cs.pop()
_(eVTB,oXTB)
return eVTB
}
oRTB.wxXCkey=2
_2z(z,74,lSTB,e,s,gg,oRTB,'item','index','symbol')
cs.pop()
var oDTB=_v()
_(cCTB,oDTB)
if(_oz(z,121,e,s,gg)){oDTB.wxVkey=1
cs.push("pages/research/index.wxml:view:34:8")
cs.push("pages/research/index.wxml:view:34:8")
var o4UB=_n('view')
_rz(z,o4UB,'class',122,e,s,gg)
var x5UB=_oz(z,123,e,s,gg)
_(o4UB,x5UB)
cs.pop()
_(oDTB,o4UB)
cs.pop()
}
oDTB.wxXCkey=1
cs.pop()
_(tWRB,cCTB)
cs.push("pages/research/index.wxml:view:36:6")
var o6UB=_n('view')
_rz(z,o6UB,'class',124,e,s,gg)
var f7UB=_oz(z,125,e,s,gg)
_(o6UB,f7UB)
cs.pop()
_(tWRB,o6UB)
cs.pop()
}
else if(_oz(z,126,e,s,gg)){tWRB.wxVkey=3
cs.push("pages/research/index.wxml:block:38:4")
cs.push("pages/research/index.wxml:view:39:6")
var h9UB=_n('view')
_rz(z,h9UB,'class',127,e,s,gg)
cs.push("pages/research/index.wxml:view:40:8")
var o0UB=_n('view')
_rz(z,o0UB,'class',128,e,s,gg)
cs.push("pages/research/index.wxml:view:40:26")
var cAVB=_mz(z,'view',['bindtap',129,'class',1,'data-v',2],[],e,s,gg)
var oBVB=_oz(z,132,e,s,gg)
_(cAVB,oBVB)
cs.pop()
_(o0UB,cAVB)
cs.push("pages/research/index.wxml:view:40:121")
var lCVB=_mz(z,'view',['bindtap',133,'class',1,'data-v',2],[],e,s,gg)
var aDVB=_oz(z,136,e,s,gg)
_(lCVB,aDVB)
cs.pop()
_(o0UB,lCVB)
cs.pop()
_(h9UB,o0UB)
cs.push("pages/research/index.wxml:view:41:8")
var tEVB=_n('view')
_rz(z,tEVB,'class',137,e,s,gg)
cs.pop()
_(h9UB,tEVB)
var eFVB=_v()
_(h9UB,eFVB)
cs.push("pages/research/index.wxml:view:41:34")
var bGVB=function(xIVB,oHVB,oJVB,gg){
cs.push("pages/research/index.wxml:view:41:34")
var cLVB=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],xIVB,oHVB,gg)
var hMVB=_oz(z,143,xIVB,oHVB,gg)
_(cLVB,hMVB)
cs.pop()
_(oJVB,cLVB)
return oJVB
}
_wp('pages/research/index.wxml:view:41:34: wx:key="0" does not look like a valid key name.')
eFVB.wxXCkey=2
_2z(z,138,bGVB,e,s,gg,eFVB,'item','index','0')
cs.pop()
cs.pop()
_(tWRB,h9UB)
var c8UB=_v()
_(tWRB,c8UB)
if(_oz(z,144,e,s,gg)){c8UB.wxVkey=1
cs.push("pages/research/index.wxml:view:43:6")
cs.push("pages/research/index.wxml:view:43:6")
var oNVB=_n('view')
_rz(z,oNVB,'class',145,e,s,gg)
var cOVB=_oz(z,146,e,s,gg)
_(oNVB,cOVB)
cs.pop()
_(c8UB,oNVB)
cs.pop()
}
else if(_oz(z,147,e,s,gg)){c8UB.wxVkey=2
cs.push("pages/research/index.wxml:view:44:6")
cs.push("pages/research/index.wxml:view:44:6")
var oPVB=_n('view')
_rz(z,oPVB,'class',148,e,s,gg)
var lQVB=_oz(z,149,e,s,gg)
_(oPVB,lQVB)
cs.push("pages/research/index.wxml:view:44:63")
var aRVB=_n('view')
cs.push("pages/research/index.wxml:view:44:69")
var tSVB=_mz(z,'view',['bindtap',150,'class',1],[],e,s,gg)
var eTVB=_oz(z,152,e,s,gg)
_(tSVB,eTVB)
cs.pop()
_(aRVB,tSVB)
cs.pop()
_(oPVB,aRVB)
cs.pop()
_(c8UB,oPVB)
cs.pop()
}
else{c8UB.wxVkey=3
cs.push("pages/research/index.wxml:block:45:6")
cs.push("pages/research/index.wxml:view:46:8")
var oVVB=_n('view')
_rz(z,oVVB,'class',153,e,s,gg)
cs.push("pages/research/index.wxml:view:47:10")
var xWVB=_n('view')
_rz(z,xWVB,'class',154,e,s,gg)
var oXVB=_v()
_(xWVB,oXVB)
cs.push("pages/research/index.wxml:view:47:34")
var fYVB=function(h1VB,cZVB,o2VB,gg){
cs.push("pages/research/index.wxml:view:47:34")
var o4VB=_n('view')
_rz(z,o4VB,'class',157,h1VB,cZVB,gg)
cs.push("pages/research/index.wxml:view:48:12")
var l5VB=_n('view')
_rz(z,l5VB,'class',158,h1VB,cZVB,gg)
var a6VB=_oz(z,159,h1VB,cZVB,gg)
_(l5VB,a6VB)
cs.pop()
_(o4VB,l5VB)
cs.push("pages/research/index.wxml:view:48:52")
var t7VB=_n('view')
_rz(z,t7VB,'class',160,h1VB,cZVB,gg)
var e8VB=_oz(z,161,h1VB,cZVB,gg)
_(t7VB,e8VB)
cs.pop()
_(o4VB,t7VB)
cs.pop()
_(o2VB,o4VB)
return o2VB
}
oXVB.wxXCkey=2
_2z(z,155,fYVB,e,s,gg,oXVB,'item','index','name')
cs.pop()
cs.pop()
_(oVVB,xWVB)
cs.push("pages/research/index.wxml:view:50:10")
var b9VB=_n('view')
_rz(z,b9VB,'class',162,e,s,gg)
cs.push("pages/research/index.wxml:view:50:47")
var o0VB=_n('view')
_rz(z,o0VB,'class',163,e,s,gg)
var xAWB=_oz(z,164,e,s,gg)
_(o0VB,xAWB)
cs.pop()
_(b9VB,o0VB)
cs.push("pages/research/index.wxml:text:50:89")
var oBWB=_n('text')
_rz(z,oBWB,'class',165,e,s,gg)
var fCWB=_oz(z,166,e,s,gg)
_(oBWB,fCWB)
cs.pop()
_(b9VB,oBWB)
cs.pop()
_(oVVB,b9VB)
cs.push("pages/research/index.wxml:view:51:10")
var cDWB=_n('view')
_rz(z,cDWB,'class',167,e,s,gg)
var hEWB=_oz(z,168,e,s,gg)
_(cDWB,hEWB)
cs.pop()
_(oVVB,cDWB)
cs.push("pages/research/index.wxml:canvas:52:10")
var oFWB=_mz(z,'canvas',['bindtouchend',169,'bindtouchstart',1,'catchtouchmove',2,'class',3,'disableScroll',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(oVVB,oFWB)
cs.pop()
_(c8UB,oVVB)
cs.push("pages/research/index.wxml:view:54:8")
var cGWB=_n('view')
_rz(z,cGWB,'class',176,e,s,gg)
cs.push("pages/research/index.wxml:view:55:10")
var oHWB=_n('view')
_rz(z,oHWB,'class',177,e,s,gg)
var lIWB=_oz(z,178,e,s,gg)
_(oHWB,lIWB)
cs.push("pages/research/index.wxml:text:55:42")
var aJWB=_n('text')
_rz(z,aJWB,'class',179,e,s,gg)
var tKWB=_oz(z,180,e,s,gg)
_(aJWB,tKWB)
cs.pop()
_(oHWB,aJWB)
cs.pop()
_(cGWB,oHWB)
cs.push("pages/research/index.wxml:scroll-view:56:10")
var eLWB=_mz(z,'scroll-view',['class',181,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/research/index.wxml:view:57:12")
var bMWB=_n('view')
_rz(z,bMWB,'class',184,e,s,gg)
cs.push("pages/research/index.wxml:view:57:43")
var oNWB=_n('view')
_rz(z,oNWB,'class',185,e,s,gg)
var xOWB=_oz(z,186,e,s,gg)
_(oNWB,xOWB)
cs.pop()
_(bMWB,oNWB)
var oPWB=_v()
_(bMWB,oPWB)
cs.push("pages/research/index.wxml:view:57:75")
var fQWB=function(hSWB,cRWB,oTWB,gg){
cs.push("pages/research/index.wxml:view:57:75")
var oVWB=_n('view')
_rz(z,oVWB,'class',189,hSWB,cRWB,gg)
var lWWB=_oz(z,190,hSWB,cRWB,gg)
_(oVWB,lWWB)
cs.pop()
_(oTWB,oVWB)
return oTWB
}
oPWB.wxXCkey=2
_2z(z,187,fQWB,e,s,gg,oPWB,'item','index','*this')
cs.pop()
cs.pop()
_(eLWB,bMWB)
var aXWB=_v()
_(eLWB,aXWB)
cs.push("pages/research/index.wxml:view:58:12")
var tYWB=function(b1WB,eZWB,o2WB,gg){
cs.push("pages/research/index.wxml:view:58:12")
var o4WB=_n('view')
_rz(z,o4WB,'class',193,b1WB,eZWB,gg)
cs.push("pages/research/index.wxml:view:58:71")
var f5WB=_n('view')
_rz(z,f5WB,'class',194,b1WB,eZWB,gg)
var c6WB=_oz(z,195,b1WB,eZWB,gg)
_(f5WB,c6WB)
cs.pop()
_(o4WB,f5WB)
var h7WB=_v()
_(o4WB,h7WB)
cs.push("pages/research/index.wxml:view:58:116")
var o8WB=function(o0WB,c9WB,lAXB,gg){
cs.push("pages/research/index.wxml:view:58:116")
var tCXB=_mz(z,'view',['class',199,'style',1],[],o0WB,c9WB,gg)
var eDXB=_oz(z,201,o0WB,c9WB,gg)
_(tCXB,eDXB)
cs.pop()
_(lAXB,tCXB)
return lAXB
}
h7WB.wxXCkey=2
_2z(z,197,o8WB,b1WB,eZWB,gg,h7WB,'v','index','i')
cs.pop()
cs.pop()
_(o2WB,o4WB)
return o2WB
}
aXWB.wxXCkey=2
_2z(z,191,tYWB,e,s,gg,aXWB,'item','index','year')
cs.pop()
cs.pop()
_(cGWB,eLWB)
cs.push("pages/research/index.wxml:view:60:10")
var bEXB=_n('view')
_rz(z,bEXB,'class',202,e,s,gg)
var oFXB=_oz(z,203,e,s,gg)
_(bEXB,oFXB)
cs.pop()
_(cGWB,bEXB)
cs.pop()
_(c8UB,cGWB)
var bUVB=_v()
_(c8UB,bUVB)
if(_oz(z,204,e,s,gg)){bUVB.wxVkey=1
cs.push("pages/research/index.wxml:view:62:8")
cs.push("pages/research/index.wxml:view:62:8")
var xGXB=_n('view')
_rz(z,xGXB,'class',205,e,s,gg)
cs.push("pages/research/index.wxml:view:63:10")
var fIXB=_n('view')
_rz(z,fIXB,'class',206,e,s,gg)
var cJXB=_oz(z,207,e,s,gg)
_(fIXB,cJXB)
cs.push("pages/research/index.wxml:text:63:47")
var hKXB=_n('text')
_rz(z,hKXB,'class',208,e,s,gg)
var oLXB=_oz(z,209,e,s,gg)
_(hKXB,oLXB)
cs.pop()
_(fIXB,hKXB)
cs.pop()
_(xGXB,fIXB)
var cMXB=_v()
_(xGXB,cMXB)
cs.push("pages/research/index.wxml:block:64:10")
var oNXB=function(aPXB,lOXB,tQXB,gg){
cs.push("pages/research/index.wxml:block:64:10")
var bSXB=_v()
_(tQXB,bSXB)
if(_oz(z,212,aPXB,lOXB,gg)){bSXB.wxVkey=1
cs.push("pages/research/index.wxml:view:64:48")
cs.push("pages/research/index.wxml:view:64:48")
var oTXB=_n('view')
_rz(z,oTXB,'class',213,aPXB,lOXB,gg)
cs.push("pages/research/index.wxml:text:64:104")
var xUXB=_n('text')
_rz(z,xUXB,'class',214,aPXB,lOXB,gg)
var oVXB=_oz(z,215,aPXB,lOXB,gg)
_(xUXB,oVXB)
cs.pop()
_(oTXB,xUXB)
cs.push("pages/research/index.wxml:text:64:141")
var fWXB=_n('text')
_rz(z,fWXB,'class',216,aPXB,lOXB,gg)
var cXXB=_oz(z,217,aPXB,lOXB,gg)
_(fWXB,cXXB)
cs.pop()
_(oTXB,fWXB)
cs.push("pages/research/index.wxml:text:64:181")
var hYXB=_n('text')
_rz(z,hYXB,'class',218,aPXB,lOXB,gg)
var oZXB=_oz(z,219,aPXB,lOXB,gg)
_(hYXB,oZXB)
cs.pop()
_(oTXB,hYXB)
cs.pop()
_(bSXB,oTXB)
cs.pop()
}
bSXB.wxXCkey=1
cs.pop()
return tQXB
}
cMXB.wxXCkey=2
_2z(z,210,oNXB,e,s,gg,cMXB,'item','index','d')
cs.pop()
var oHXB=_v()
_(xGXB,oHXB)
if(_oz(z,220,e,s,gg)){oHXB.wxVkey=1
cs.push("pages/research/index.wxml:view:65:10")
cs.push("pages/research/index.wxml:view:65:10")
var c1XB=_mz(z,'view',['bindtap',221,'class',1],[],e,s,gg)
var o2XB=_oz(z,223,e,s,gg)
_(c1XB,o2XB)
cs.pop()
_(oHXB,c1XB)
cs.pop()
}
oHXB.wxXCkey=1
cs.pop()
_(bUVB,xGXB)
cs.pop()
}
bUVB.wxXCkey=1
cs.pop()
}
c8UB.wxXCkey=1
cs.pop()
}
else{tWRB.wxVkey=4
cs.push("pages/research/index.wxml:block:69:4")
var l3XB=_v()
_(tWRB,l3XB)
if(_oz(z,224,e,s,gg)){l3XB.wxVkey=1
cs.push("pages/research/index.wxml:view:70:6")
cs.push("pages/research/index.wxml:view:70:6")
var a4XB=_n('view')
_rz(z,a4XB,'class',225,e,s,gg)
cs.push("pages/research/index.wxml:view:71:8")
var e6XB=_n('view')
_rz(z,e6XB,'class',226,e,s,gg)
var b7XB=_oz(z,227,e,s,gg)
_(e6XB,b7XB)
cs.push("pages/research/index.wxml:text:71:45")
var o8XB=_mz(z,'text',['bindtap',228,'class',1,'data-v',2],[],e,s,gg)
var x9XB=_oz(z,231,e,s,gg)
_(o8XB,x9XB)
cs.pop()
_(e6XB,o8XB)
cs.pop()
_(a4XB,e6XB)
var o0XB=_v()
_(a4XB,o0XB)
cs.push("pages/research/index.wxml:view:72:8")
var fAYB=function(hCYB,cBYB,oDYB,gg){
cs.push("pages/research/index.wxml:view:72:8")
var oFYB=_n('view')
_rz(z,oFYB,'class',234,hCYB,cBYB,gg)
cs.push("pages/research/index.wxml:text:73:10")
var lGYB=_n('text')
_rz(z,lGYB,'class',235,hCYB,cBYB,gg)
var aHYB=_oz(z,236,hCYB,cBYB,gg)
_(lGYB,aHYB)
cs.pop()
_(oFYB,lGYB)
cs.push("pages/research/index.wxml:input:74:10")
var tIYB=_mz(z,'input',['bindinput',237,'class',1,'data-v',2,'style',3,'type',4,'value',5],[],hCYB,cBYB,gg)
cs.pop()
_(oFYB,tIYB)
cs.push("pages/research/index.wxml:text:75:10")
var eJYB=_n('text')
_rz(z,eJYB,'class',243,hCYB,cBYB,gg)
var bKYB=_oz(z,244,hCYB,cBYB,gg)
_(eJYB,bKYB)
cs.pop()
_(oFYB,eJYB)
cs.pop()
_(oDYB,oFYB)
return oDYB
}
o0XB.wxXCkey=2
_2z(z,232,fAYB,e,s,gg,o0XB,'item','index','key')
cs.pop()
cs.push("pages/research/index.wxml:view:77:8")
var oLYB=_n('view')
_rz(z,oLYB,'class',245,e,s,gg)
var xMYB=_oz(z,246,e,s,gg)
_(oLYB,xMYB)
cs.pop()
_(a4XB,oLYB)
var t5XB=_v()
_(a4XB,t5XB)
if(_oz(z,247,e,s,gg)){t5XB.wxVkey=1
cs.push("pages/research/index.wxml:view:78:8")
cs.push("pages/research/index.wxml:view:78:8")
var oNYB=_n('view')
_rz(z,oNYB,'class',248,e,s,gg)
var fOYB=_oz(z,249,e,s,gg)
_(oNYB,fOYB)
cs.pop()
_(t5XB,oNYB)
cs.pop()
}
cs.push("pages/research/index.wxml:view:79:8")
var cPYB=_n('view')
_rz(z,cPYB,'class',250,e,s,gg)
cs.push("pages/research/index.wxml:view:79:34")
var hQYB=_mz(z,'view',['bindtap',251,'class',1,'data-v',2],[],e,s,gg)
var oRYB=_oz(z,254,e,s,gg)
_(hQYB,oRYB)
cs.pop()
_(cPYB,hQYB)
cs.push("pages/research/index.wxml:view:80:10")
var cSYB=_mz(z,'view',['bindtap',255,'class',1],[],e,s,gg)
var oTYB=_oz(z,257,e,s,gg)
_(cSYB,oTYB)
cs.pop()
_(cPYB,cSYB)
cs.pop()
_(a4XB,cPYB)
t5XB.wxXCkey=1
cs.pop()
_(l3XB,a4XB)
cs.pop()
}
else{l3XB.wxVkey=2
cs.push("pages/research/index.wxml:view:82:6")
cs.push("pages/research/index.wxml:view:82:6")
var lUYB=_n('view')
_rz(z,lUYB,'class',258,e,s,gg)
cs.push("pages/research/index.wxml:view:83:8")
var aVYB=_n('view')
_rz(z,aVYB,'class',259,e,s,gg)
var tWYB=_oz(z,260,e,s,gg)
_(aVYB,tWYB)
cs.push("pages/research/index.wxml:text:83:45")
var eXYB=_mz(z,'text',['bindtap',261,'class',1,'data-v',2],[],e,s,gg)
var bYYB=_oz(z,264,e,s,gg)
_(eXYB,bYYB)
cs.pop()
_(aVYB,eXYB)
cs.pop()
_(lUYB,aVYB)
var oZYB=_v()
_(lUYB,oZYB)
cs.push("pages/research/index.wxml:view:84:8")
var x1YB=function(f3YB,o2YB,c4YB,gg){
cs.push("pages/research/index.wxml:view:84:8")
var o6YB=_n('view')
_rz(z,o6YB,'class',267,f3YB,o2YB,gg)
cs.push("pages/research/index.wxml:view:84:59")
var c7YB=_n('view')
_rz(z,c7YB,'class',268,f3YB,o2YB,gg)
var o8YB=_oz(z,269,f3YB,o2YB,gg)
_(c7YB,o8YB)
cs.pop()
_(o6YB,c7YB)
cs.push("pages/research/index.wxml:view:84:97")
var l9YB=_n('view')
_rz(z,l9YB,'class',270,f3YB,o2YB,gg)
var a0YB=_oz(z,271,f3YB,o2YB,gg)
_(l9YB,a0YB)
cs.pop()
_(o6YB,l9YB)
cs.pop()
_(c4YB,o6YB)
return c4YB
}
_wp('pages/research/index.wxml:view:84:8: wx:key="0" does not look like a valid key name.')
oZYB.wxXCkey=2
_2z(z,265,x1YB,e,s,gg,oZYB,'item','index','0')
cs.pop()
cs.pop()
_(l3XB,lUYB)
cs.pop()
}
cs.push("pages/research/index.wxml:view:86:6")
var tAZB=_n('view')
_rz(z,tAZB,'class',272,e,s,gg)
var eBZB=_oz(z,273,e,s,gg)
_(tAZB,eBZB)
cs.pop()
_(tWRB,tAZB)
l3XB.wxXCkey=1
cs.pop()
}
cs.push("pages/research/index.wxml:view:88:4")
var bCZB=_n('view')
_rz(z,bCZB,'class',274,e,s,gg)
cs.pop()
_(lURB,bCZB)
aVRB.wxXCkey=1
tWRB.wxXCkey=1
cs.pop()
_(r,lURB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_9()
cs.push("pages/settings/index.wxml:view:1:1")
var xEZB=_n('view')
_rz(z,xEZB,'class',0,e,s,gg)
cs.push("pages/settings/index.wxml:view:2:4")
var cHZB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:2:76")
var hIZB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:3:6")
var oJZB=_n('view')
_rz(z,oJZB,'class',5,e,s,gg)
var cKZB=_oz(z,6,e,s,gg)
_(oJZB,cKZB)
cs.pop()
_(hIZB,oJZB)
cs.push("pages/settings/index.wxml:view:3:41")
var oLZB=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:3:78")
var lMZB=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
cs.pop()
_(oLZB,lMZB)
cs.pop()
_(hIZB,oLZB)
cs.pop()
_(cHZB,hIZB)
cs.pop()
_(xEZB,cHZB)
cs.push("pages/settings/index.wxml:view:5:4")
var aNZB=_n('view')
_rz(z,aNZB,'class',11,e,s,gg)
cs.push("pages/settings/index.wxml:image:6:6")
var tOZB=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(aNZB,tOZB)
cs.push("pages/settings/index.wxml:view:7:6")
var ePZB=_n('view')
_rz(z,ePZB,'class',14,e,s,gg)
cs.push("pages/settings/index.wxml:view:7:25")
var bQZB=_n('view')
_rz(z,bQZB,'class',15,e,s,gg)
var oRZB=_oz(z,16,e,s,gg)
_(bQZB,oRZB)
cs.pop()
_(ePZB,bQZB)
cs.push("pages/settings/index.wxml:view:7:66")
var xSZB=_n('view')
_rz(z,xSZB,'class',17,e,s,gg)
var oTZB=_oz(z,18,e,s,gg)
_(xSZB,oTZB)
cs.pop()
_(ePZB,xSZB)
cs.pop()
_(aNZB,ePZB)
cs.push("pages/settings/index.wxml:view:8:6")
var fUZB=_mz(z,'view',['bindtap',19,'class',1,'data-v',2],[],e,s,gg)
var cVZB=_oz(z,22,e,s,gg)
_(fUZB,cVZB)
cs.pop()
_(aNZB,fUZB)
cs.pop()
_(xEZB,aNZB)
cs.push("pages/settings/index.wxml:view:10:4")
var hWZB=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:10:52")
var oXZB=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
cs.pop()
_(hWZB,oXZB)
cs.push("pages/settings/index.wxml:view:10:104")
var cYZB=_n('view')
_rz(z,cYZB,'class',27,e,s,gg)
var oZZB=_oz(z,28,e,s,gg)
_(cYZB,oZZB)
cs.pop()
_(hWZB,cYZB)
cs.push("pages/settings/index.wxml:view:10:142")
var l1ZB=_n('view')
_rz(z,l1ZB,'class',29,e,s,gg)
var a2ZB=_oz(z,30,e,s,gg)
_(l1ZB,a2ZB)
cs.pop()
_(hWZB,l1ZB)
cs.push("pages/settings/index.wxml:image:10:187")
var t3ZB=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
cs.pop()
_(hWZB,t3ZB)
cs.pop()
_(xEZB,hWZB)
cs.push("pages/settings/index.wxml:view:11:4")
var e4ZB=_n('view')
_rz(z,e4ZB,'class',33,e,s,gg)
cs.push("pages/settings/index.wxml:view:12:6")
var o8ZB=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:12:44")
var c0ZB=_n('view')
_rz(z,c0ZB,'class',36,e,s,gg)
var hA1B=_oz(z,37,e,s,gg)
_(c0ZB,hA1B)
cs.pop()
_(o8ZB,c0ZB)
cs.push("pages/settings/index.wxml:view:12:82")
var oB1B=_n('view')
_rz(z,oB1B,'class',38,e,s,gg)
cs.push("pages/settings/index.wxml:view:12:110")
var cC1B=_n('view')
_rz(z,cC1B,'class',39,e,s,gg)
cs.pop()
_(oB1B,cC1B)
var oD1B=_oz(z,40,e,s,gg)
_(oB1B,oD1B)
cs.pop()
_(o8ZB,oB1B)
var f9ZB=_v()
_(o8ZB,f9ZB)
if(_oz(z,41,e,s,gg)){f9ZB.wxVkey=1
cs.push("pages/settings/index.wxml:image:12:204")
cs.push("pages/settings/index.wxml:image:12:204")
var lE1B=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
cs.pop()
_(f9ZB,lE1B)
cs.pop()
}
f9ZB.wxXCkey=1
cs.pop()
_(e4ZB,o8ZB)
var b5ZB=_v()
_(e4ZB,b5ZB)
if(_oz(z,44,e,s,gg)){b5ZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:13:6")
cs.push("pages/settings/index.wxml:view:13:6")
var aF1B=_n('view')
_rz(z,aF1B,'class',45,e,s,gg)
cs.push("pages/settings/index.wxml:view:14:8")
var tG1B=_n('view')
_rz(z,tG1B,'class',46,e,s,gg)
var eH1B=_oz(z,47,e,s,gg)
_(tG1B,eH1B)
cs.pop()
_(aF1B,tG1B)
cs.push("pages/settings/index.wxml:input:14:47")
var bI1B=_mz(z,'input',['bindinput',48,'class',1,'data-v',2,'maxlength',3,'placeholder',4,'value',5],[],e,s,gg)
cs.pop()
_(aF1B,bI1B)
cs.push("pages/settings/index.wxml:view:15:8")
var oJ1B=_n('view')
_rz(z,oJ1B,'class',54,e,s,gg)
var xK1B=_oz(z,55,e,s,gg)
_(oJ1B,xK1B)
cs.pop()
_(aF1B,oJ1B)
cs.push("pages/settings/index.wxml:input:15:53")
var oL1B=_mz(z,'input',['bindinput',56,'class',1,'data-v',2,'maxlength',3,'password',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(aF1B,oL1B)
cs.push("pages/settings/index.wxml:view:16:8")
var fM1B=_n('view')
_rz(z,fM1B,'class',64,e,s,gg)
var cN1B=_v()
_(fM1B,cN1B)
if(_oz(z,65,e,s,gg)){cN1B.wxVkey=1
cs.push("pages/settings/index.wxml:view:16:31")
cs.push("pages/settings/index.wxml:view:16:31")
var hO1B=_mz(z,'view',['bindtap',66,'class',1],[],e,s,gg)
var oP1B=_oz(z,68,e,s,gg)
_(hO1B,oP1B)
cs.pop()
_(cN1B,hO1B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:16:100")
var cQ1B=_mz(z,'view',['bindtap',69,'class',1],[],e,s,gg)
var oR1B=_oz(z,71,e,s,gg)
_(cQ1B,oR1B)
cs.pop()
_(fM1B,cQ1B)
cN1B.wxXCkey=1
cs.pop()
_(aF1B,fM1B)
cs.push("pages/settings/index.wxml:view:17:8")
var lS1B=_n('view')
_rz(z,lS1B,'class',72,e,s,gg)
var aT1B=_oz(z,73,e,s,gg)
_(lS1B,aT1B)
cs.pop()
_(aF1B,lS1B)
cs.pop()
_(b5ZB,aF1B)
cs.pop()
}
var o6ZB=_v()
_(e4ZB,o6ZB)
if(_oz(z,74,e,s,gg)){o6ZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:19:6")
cs.push("pages/settings/index.wxml:view:19:6")
var tU1B=_n('view')
_rz(z,tU1B,'class',75,e,s,gg)
var eV1B=_oz(z,76,e,s,gg)
_(tU1B,eV1B)
cs.pop()
_(o6ZB,tU1B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:20:6")
var bW1B=_mz(z,'view',['bindtap',77,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:21:8")
var oX1B=_n('view')
_rz(z,oX1B,'class',79,e,s,gg)
var xY1B=_oz(z,80,e,s,gg)
_(oX1B,xY1B)
cs.pop()
_(bW1B,oX1B)
cs.push("pages/settings/index.wxml:view:21:46")
var oZ1B=_n('view')
_rz(z,oZ1B,'class',81,e,s,gg)
cs.push("pages/settings/index.wxml:view:21:74")
var f11B=_n('view')
_rz(z,f11B,'class',82,e,s,gg)
cs.pop()
_(oZ1B,f11B)
var c21B=_oz(z,83,e,s,gg)
_(oZ1B,c21B)
cs.pop()
_(bW1B,oZ1B)
cs.push("pages/settings/index.wxml:image:21:153")
var h31B=_mz(z,'image',['class',84,'src',1],[],e,s,gg)
cs.pop()
_(bW1B,h31B)
cs.pop()
_(e4ZB,bW1B)
var x7ZB=_v()
_(e4ZB,x7ZB)
if(_oz(z,86,e,s,gg)){x7ZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:23:6")
cs.push("pages/settings/index.wxml:view:23:6")
var o41B=_n('view')
_rz(z,o41B,'class',87,e,s,gg)
cs.push("pages/settings/index.wxml:view:24:8")
var c51B=_n('view')
_rz(z,c51B,'class',88,e,s,gg)
var o61B=_oz(z,89,e,s,gg)
_(c51B,o61B)
cs.pop()
_(o41B,c51B)
cs.push("pages/settings/index.wxml:view:25:8")
var l71B=_n('view')
var a81B=_oz(z,90,e,s,gg)
_(l71B,a81B)
cs.pop()
_(o41B,l71B)
cs.push("pages/settings/index.wxml:view:26:8")
var t91B=_n('view')
var e01B=_oz(z,91,e,s,gg)
_(t91B,e01B)
cs.pop()
_(o41B,t91B)
cs.push("pages/settings/index.wxml:view:27:8")
var bA2B=_n('view')
var oB2B=_oz(z,92,e,s,gg)
_(bA2B,oB2B)
cs.pop()
_(o41B,bA2B)
cs.push("pages/settings/index.wxml:view:28:8")
var xC2B=_mz(z,'view',['bindtap',93,'class',1],[],e,s,gg)
var oD2B=_oz(z,95,e,s,gg)
_(xC2B,oD2B)
cs.pop()
_(o41B,xC2B)
cs.pop()
_(x7ZB,o41B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:30:6")
var fE2B=_n('view')
_rz(z,fE2B,'class',96,e,s,gg)
var cF2B=_oz(z,97,e,s,gg)
_(fE2B,cF2B)
cs.pop()
_(e4ZB,fE2B)
b5ZB.wxXCkey=1
o6ZB.wxXCkey=1
x7ZB.wxXCkey=1
cs.pop()
_(xEZB,e4ZB)
cs.push("pages/settings/index.wxml:view:32:4")
var hG2B=_n('view')
_rz(z,hG2B,'class',98,e,s,gg)
cs.push("pages/settings/index.wxml:view:33:6")
var oH2B=_n('view')
_rz(z,oH2B,'class',99,e,s,gg)
cs.push("pages/settings/index.wxml:view:33:27")
var cI2B=_n('view')
_rz(z,cI2B,'class',100,e,s,gg)
var oJ2B=_oz(z,101,e,s,gg)
_(cI2B,oJ2B)
cs.pop()
_(oH2B,cI2B)
cs.push("pages/settings/index.wxml:view:33:65")
var lK2B=_n('view')
_rz(z,lK2B,'class',102,e,s,gg)
cs.push("pages/settings/index.wxml:view:33:83")
var aL2B=_mz(z,'view',['bindtap',103,'class',1,'data-v',2],[],e,s,gg)
var tM2B=_oz(z,106,e,s,gg)
_(aL2B,tM2B)
cs.pop()
_(lK2B,aL2B)
cs.push("pages/settings/index.wxml:view:33:170")
var eN2B=_mz(z,'view',['bindtap',107,'class',1,'data-v',2],[],e,s,gg)
var bO2B=_oz(z,110,e,s,gg)
_(eN2B,bO2B)
cs.pop()
_(lK2B,eN2B)
cs.pop()
_(oH2B,lK2B)
cs.pop()
_(hG2B,oH2B)
cs.pop()
_(xEZB,hG2B)
var oFZB=_v()
_(xEZB,oFZB)
if(_oz(z,111,e,s,gg)){oFZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:35:4")
cs.push("pages/settings/index.wxml:view:35:4")
var oP2B=_n('view')
_rz(z,oP2B,'class',112,e,s,gg)
cs.push("pages/settings/index.wxml:view:36:6")
var oR2B=_n('view')
_rz(z,oR2B,'class',113,e,s,gg)
var fS2B=_oz(z,114,e,s,gg)
_(oR2B,fS2B)
cs.push("pages/settings/index.wxml:text:36:38")
var cT2B=_n('text')
_rz(z,cT2B,'class',115,e,s,gg)
var hU2B=_oz(z,116,e,s,gg)
_(cT2B,hU2B)
cs.pop()
_(oR2B,cT2B)
cs.pop()
_(oP2B,oR2B)
cs.push("pages/settings/index.wxml:view:37:6")
var oV2B=_n('view')
_rz(z,oV2B,'class',117,e,s,gg)
var cW2B=_v()
_(oV2B,cW2B)
cs.push("pages/settings/index.wxml:view:37:36")
var oX2B=function(aZ2B,lY2B,t12B,gg){
cs.push("pages/settings/index.wxml:view:37:36")
var b32B=_n('view')
_rz(z,b32B,'class',120,aZ2B,lY2B,gg)
cs.push("pages/settings/index.wxml:view:37:91")
var o42B=_n('view')
_rz(z,o42B,'class',121,aZ2B,lY2B,gg)
var x52B=_oz(z,122,aZ2B,lY2B,gg)
_(o42B,x52B)
cs.pop()
_(b32B,o42B)
cs.push("pages/settings/index.wxml:view:37:131")
var o62B=_n('view')
_rz(z,o62B,'class',123,aZ2B,lY2B,gg)
var f72B=_oz(z,124,aZ2B,lY2B,gg)
_(o62B,f72B)
cs.pop()
_(b32B,o62B)
cs.pop()
_(t12B,b32B)
return t12B
}
_wp('pages/settings/index.wxml:view:37:36: wx:key="1" does not look like a valid key name.')
cW2B.wxXCkey=2
_2z(z,118,oX2B,e,s,gg,cW2B,'item','index','1')
cs.pop()
cs.pop()
_(oP2B,oV2B)
cs.push("pages/settings/index.wxml:view:38:6")
var c82B=_n('view')
_rz(z,c82B,'class',125,e,s,gg)
cs.push("pages/settings/index.wxml:view:38:33")
var h92B=_mz(z,'view',['bindtap',126,'class',1,'data-v',2],[],e,s,gg)
var o02B=_oz(z,129,e,s,gg)
_(h92B,o02B)
cs.pop()
_(c82B,h92B)
cs.push("pages/settings/index.wxml:view:38:151")
var cA3B=_mz(z,'view',['bindtap',130,'class',1,'data-v',2],[],e,s,gg)
var oB3B=_oz(z,133,e,s,gg)
_(cA3B,oB3B)
cs.pop()
_(c82B,cA3B)
cs.pop()
_(oP2B,c82B)
var lC3B=_v()
_(oP2B,lC3B)
cs.push("pages/settings/index.wxml:view:39:6")
var aD3B=function(eF3B,tE3B,bG3B,gg){
cs.push("pages/settings/index.wxml:view:39:6")
var xI3B=_n('view')
_rz(z,xI3B,'class',136,eF3B,tE3B,gg)
cs.push("pages/settings/index.wxml:view:39:55")
var cL3B=_n('view')
_rz(z,cL3B,'class',137,eF3B,tE3B,gg)
cs.push("pages/settings/index.wxml:text:39:83")
var hM3B=_n('text')
var oN3B=_oz(z,138,eF3B,tE3B,gg)
_(hM3B,oN3B)
cs.pop()
_(cL3B,hM3B)
cs.push("pages/settings/index.wxml:text:39:130")
var cO3B=_n('text')
_rz(z,cO3B,'class',139,eF3B,tE3B,gg)
var oP3B=_oz(z,140,eF3B,tE3B,gg)
_(cO3B,oP3B)
cs.pop()
_(cL3B,cO3B)
cs.pop()
_(xI3B,cL3B)
var oJ3B=_v()
_(xI3B,oJ3B)
if(_oz(z,141,eF3B,tE3B,gg)){oJ3B.wxVkey=1
cs.push("pages/settings/index.wxml:view:39:182")
cs.push("pages/settings/index.wxml:view:39:182")
var lQ3B=_n('view')
_rz(z,lQ3B,'class',142,eF3B,tE3B,gg)
var aR3B=_oz(z,143,eF3B,tE3B,gg)
_(lQ3B,aR3B)
cs.pop()
_(oJ3B,lQ3B)
cs.pop()
}
var fK3B=_v()
_(xI3B,fK3B)
if(_oz(z,144,eF3B,tE3B,gg)){fK3B.wxVkey=1
cs.push("pages/settings/index.wxml:view:39:243")
cs.push("pages/settings/index.wxml:view:39:243")
var tS3B=_n('view')
_rz(z,tS3B,'class',145,eF3B,tE3B,gg)
var eT3B=_oz(z,146,eF3B,tE3B,gg)
_(tS3B,eT3B)
cs.pop()
_(fK3B,tS3B)
cs.pop()
}
oJ3B.wxXCkey=1
fK3B.wxXCkey=1
cs.pop()
_(bG3B,xI3B)
return bG3B
}
lC3B.wxXCkey=2
_2z(z,134,aD3B,e,s,gg,lC3B,'item','index','id')
cs.pop()
var bU3B=_v()
_(oP2B,bU3B)
cs.push("pages/settings/index.wxml:view:40:6")
var oV3B=function(oX3B,xW3B,fY3B,gg){
cs.push("pages/settings/index.wxml:view:40:6")
var h13B=_n('view')
_rz(z,h13B,'class',149,oX3B,xW3B,gg)
var o23B=_oz(z,150,oX3B,xW3B,gg)
_(h13B,o23B)
cs.pop()
_(fY3B,h13B)
return fY3B
}
bU3B.wxXCkey=2
_2z(z,147,oV3B,e,s,gg,bU3B,'item','index','*this')
cs.pop()
cs.push("pages/settings/index.wxml:view:41:6")
var c33B=_mz(z,'view',['bindtap',151,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:text:41:42")
var o43B=_n('text')
var l53B=_oz(z,153,e,s,gg)
_(o43B,l53B)
cs.pop()
_(c33B,o43B)
cs.push("pages/settings/index.wxml:image:41:67")
var a63B=_mz(z,'image',['class',154,'src',1],[],e,s,gg)
cs.pop()
_(c33B,a63B)
cs.pop()
_(oP2B,c33B)
var xQ2B=_v()
_(oP2B,xQ2B)
if(_oz(z,156,e,s,gg)){xQ2B.wxVkey=1
cs.push("pages/settings/index.wxml:view:42:6")
cs.push("pages/settings/index.wxml:view:42:6")
var t73B=_n('view')
_rz(z,t73B,'class',157,e,s,gg)
cs.push("pages/settings/index.wxml:view:42:49")
var e83B=_n('view')
_rz(z,e83B,'class',158,e,s,gg)
var b93B=_oz(z,159,e,s,gg)
_(e83B,b93B)
cs.pop()
_(t73B,e83B)
var o03B=_v()
_(t73B,o03B)
cs.push("pages/settings/index.wxml:view:42:86")
var xA4B=function(fC4B,oB4B,cD4B,gg){
cs.push("pages/settings/index.wxml:view:42:86")
var oF4B=_n('view')
var cG4B=_oz(z,162,fC4B,oB4B,gg)
_(oF4B,cG4B)
cs.pop()
_(cD4B,oF4B)
return cD4B
}
o03B.wxXCkey=2
_2z(z,160,xA4B,e,s,gg,o03B,'item','index','index')
cs.pop()
cs.pop()
_(xQ2B,t73B)
cs.pop()
}
xQ2B.wxXCkey=1
cs.pop()
_(oFZB,oP2B)
cs.pop()
}
var fGZB=_v()
_(xEZB,fGZB)
if(_oz(z,163,e,s,gg)){fGZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:44:4")
cs.push("pages/settings/index.wxml:view:44:4")
var oH4B=_n('view')
_rz(z,oH4B,'class',164,e,s,gg)
cs.push("pages/settings/index.wxml:view:45:6")
var lI4B=_n('view')
_rz(z,lI4B,'class',165,e,s,gg)
var aJ4B=_oz(z,166,e,s,gg)
_(lI4B,aJ4B)
cs.push("pages/settings/index.wxml:text:45:43")
var tK4B=_n('text')
_rz(z,tK4B,'class',167,e,s,gg)
var eL4B=_oz(z,168,e,s,gg)
_(tK4B,eL4B)
cs.pop()
_(lI4B,tK4B)
cs.pop()
_(oH4B,lI4B)
var bM4B=_v()
_(oH4B,bM4B)
cs.push("pages/settings/index.wxml:view:46:6")
var oN4B=function(oP4B,xO4B,fQ4B,gg){
cs.push("pages/settings/index.wxml:view:46:6")
var hS4B=_n('view')
_rz(z,hS4B,'class',171,oP4B,xO4B,gg)
cs.push("pages/settings/index.wxml:view:46:55")
var oT4B=_n('view')
_rz(z,oT4B,'class',172,oP4B,xO4B,gg)
var cU4B=_oz(z,173,oP4B,xO4B,gg)
_(oT4B,cU4B)
cs.pop()
_(hS4B,oT4B)
cs.push("pages/settings/index.wxml:view:46:99")
var oV4B=_n('view')
_rz(z,oV4B,'class',174,oP4B,xO4B,gg)
var lW4B=_oz(z,175,oP4B,xO4B,gg)
_(oV4B,lW4B)
cs.pop()
_(hS4B,oV4B)
cs.push("pages/settings/index.wxml:view:46:137")
var aX4B=_n('view')
_rz(z,aX4B,'class',176,oP4B,xO4B,gg)
var tY4B=_oz(z,177,oP4B,xO4B,gg)
_(aX4B,tY4B)
cs.pop()
_(hS4B,aX4B)
cs.pop()
_(fQ4B,hS4B)
return fQ4B
}
bM4B.wxXCkey=2
_2z(z,169,oN4B,e,s,gg,bM4B,'item','index','id')
cs.pop()
cs.pop()
_(fGZB,oH4B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:48:4")
var eZ4B=_mz(z,'view',['bindtap',178,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:48:63")
var b14B=_n('view')
_rz(z,b14B,'class',181,e,s,gg)
var o24B=_oz(z,182,e,s,gg)
_(b14B,o24B)
cs.pop()
_(eZ4B,b14B)
cs.push("pages/settings/index.wxml:view:48:107")
var x34B=_n('view')
_rz(z,x34B,'class',183,e,s,gg)
var o44B=_oz(z,184,e,s,gg)
_(x34B,o44B)
cs.pop()
_(eZ4B,x34B)
cs.pop()
_(xEZB,eZ4B)
cs.push("pages/settings/index.wxml:view:49:4")
var f54B=_n('view')
_rz(z,f54B,'class',185,e,s,gg)
var c64B=_oz(z,186,e,s,gg)
_(f54B,c64B)
cs.pop()
_(xEZB,f54B)
cs.push("pages/settings/index.wxml:view:50:4")
var h74B=_n('view')
_rz(z,h74B,'class',187,e,s,gg)
cs.pop()
_(xEZB,h74B)
oFZB.wxXCkey=1
fGZB.wxXCkey=1
cs.pop()
_(r,xEZB)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_10()
cs.push("pages/watch/index.wxml:view:1:1")
var c94B=_n('view')
_rz(z,c94B,'class',0,e,s,gg)
cs.push("pages/watch/index.wxml:view:2:4")
var lA5B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:2:76")
var aB5B=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:3:6")
var tC5B=_n('view')
_rz(z,tC5B,'class',5,e,s,gg)
var eD5B=_oz(z,6,e,s,gg)
_(tC5B,eD5B)
cs.pop()
_(aB5B,tC5B)
cs.push("pages/watch/index.wxml:view:3:36")
var bE5B=_n('view')
_rz(z,bE5B,'class',7,e,s,gg)
cs.pop()
_(aB5B,bE5B)
cs.push("pages/watch/index.wxml:view:4:6")
var oF5B=_mz(z,'view',['ariaLabel',8,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:4:68")
var xG5B=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
cs.pop()
_(oF5B,xG5B)
cs.pop()
_(aB5B,oF5B)
cs.push("pages/watch/index.wxml:view:5:6")
var oH5B=_mz(z,'view',['ariaLabel',13,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:5:72")
var fI5B=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(oH5B,fI5B)
cs.pop()
_(aB5B,oH5B)
cs.pop()
_(lA5B,aB5B)
cs.pop()
_(c94B,lA5B)
var o04B=_v()
_(c94B,o04B)
if(_oz(z,18,e,s,gg)){o04B.wxVkey=1
cs.push("pages/watch/index.wxml:view:7:4")
cs.push("pages/watch/index.wxml:view:7:4")
var cJ5B=_n('view')
_rz(z,cJ5B,'class',19,e,s,gg)
var hK5B=_oz(z,20,e,s,gg)
_(cJ5B,hK5B)
cs.pop()
_(o04B,cJ5B)
cs.pop()
}
else if(_oz(z,21,e,s,gg)){o04B.wxVkey=2
cs.push("pages/watch/index.wxml:view:8:4")
cs.push("pages/watch/index.wxml:view:8:4")
var oL5B=_n('view')
_rz(z,oL5B,'class',22,e,s,gg)
cs.push("pages/watch/index.wxml:view:8:44")
var cM5B=_n('view')
_rz(z,cM5B,'class',23,e,s,gg)
var oN5B=_oz(z,24,e,s,gg)
_(cM5B,oN5B)
cs.pop()
_(oL5B,cM5B)
cs.push("pages/watch/index.wxml:view:8:96")
var lO5B=_n('view')
var aP5B=_oz(z,25,e,s,gg)
_(lO5B,aP5B)
cs.pop()
_(oL5B,lO5B)
cs.push("pages/watch/index.wxml:view:9:6")
var tQ5B=_n('view')
_rz(z,tQ5B,'class',26,e,s,gg)
cs.push("pages/watch/index.wxml:view:9:36")
var eR5B=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var bS5B=_oz(z,29,e,s,gg)
_(eR5B,bS5B)
cs.pop()
_(tQ5B,eR5B)
cs.push("pages/watch/index.wxml:view:9:93")
var oT5B=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var xU5B=_oz(z,32,e,s,gg)
_(oT5B,xU5B)
cs.pop()
_(tQ5B,oT5B)
cs.pop()
_(oL5B,tQ5B)
cs.pop()
_(o04B,oL5B)
cs.pop()
}
else{o04B.wxVkey=3
cs.push("pages/watch/index.wxml:block:10:4")
cs.push("pages/watch/index.wxml:scroll-view:11:6")
var cX5B=_mz(z,'scroll-view',['class',33,'enhanced',1,'scrollX',2,'showScrollbar',3],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:12:8")
var hY5B=_n('view')
_rz(z,hY5B,'class',37,e,s,gg)
var oZ5B=_v()
_(hY5B,oZ5B)
cs.push("pages/watch/index.wxml:view:12:27")
var c15B=function(l35B,o25B,a45B,gg){
cs.push("pages/watch/index.wxml:view:12:27")
var e65B=_mz(z,'view',['bindtap',40,'class',1,'data-v',2],[],l35B,o25B,gg)
var b75B=_oz(z,43,l35B,o25B,gg)
_(e65B,b75B)
cs.pop()
_(a45B,e65B)
return a45B
}
oZ5B.wxXCkey=2
_2z(z,38,c15B,e,s,gg,oZ5B,'item','index','id')
cs.pop()
cs.pop()
_(cX5B,hY5B)
cs.pop()
_(o04B,cX5B)
var oV5B=_v()
_(o04B,oV5B)
if(_oz(z,44,e,s,gg)){oV5B.wxVkey=1
cs.push("pages/watch/index.wxml:view:14:6")
cs.push("pages/watch/index.wxml:view:14:6")
var o85B=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:text:14:78")
var x95B=_n('text')
var o05B=_oz(z,47,e,s,gg)
_(x95B,o05B)
cs.pop()
_(o85B,x95B)
cs.push("pages/watch/index.wxml:text:14:118")
var fA6B=_n('text')
_rz(z,fA6B,'class',48,e,s,gg)
var cB6B=_oz(z,49,e,s,gg)
_(fA6B,cB6B)
cs.pop()
_(o85B,fA6B)
cs.pop()
_(oV5B,o85B)
cs.pop()
}
var fW5B=_v()
_(o04B,fW5B)
if(_oz(z,50,e,s,gg)){fW5B.wxVkey=1
cs.push("pages/watch/index.wxml:view:15:6")
cs.push("pages/watch/index.wxml:view:15:6")
var hC6B=_n('view')
_rz(z,hC6B,'class',51,e,s,gg)
var oD6B=_v()
_(hC6B,oD6B)
cs.push("pages/watch/index.wxml:view:16:8")
var cE6B=function(lG6B,oF6B,aH6B,gg){
cs.push("pages/watch/index.wxml:view:16:8")
var eJ6B=_mz(z,'view',['bindtap',54,'class',1,'data-v',2],[],lG6B,oF6B,gg)
cs.push("pages/watch/index.wxml:view:17:10")
var bK6B=_n('view')
_rz(z,bK6B,'class',57,lG6B,oF6B,gg)
var oL6B=_oz(z,58,lG6B,oF6B,gg)
_(bK6B,oL6B)
cs.pop()
_(eJ6B,bK6B)
cs.push("pages/watch/index.wxml:view:18:10")
var xM6B=_n('view')
_rz(z,xM6B,'class',59,lG6B,oF6B,gg)
var oN6B=_oz(z,60,lG6B,oF6B,gg)
_(xM6B,oN6B)
cs.pop()
_(eJ6B,xM6B)
cs.push("pages/watch/index.wxml:view:19:10")
var fO6B=_n('view')
_rz(z,fO6B,'class',61,lG6B,oF6B,gg)
var cP6B=_oz(z,62,lG6B,oF6B,gg)
_(fO6B,cP6B)
cs.pop()
_(eJ6B,fO6B)
cs.pop()
_(aH6B,eJ6B)
return aH6B
}
oD6B.wxXCkey=2
_2z(z,52,cE6B,e,s,gg,oD6B,'item','index','symbol')
cs.pop()
cs.pop()
_(fW5B,hC6B)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:22:6")
var hQ6B=_mz(z,'view',['bindtap',63,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:23:8")
var oR6B=_n('view')
_rz(z,oR6B,'class',65,e,s,gg)
cs.push("pages/watch/index.wxml:view:23:30")
var cS6B=_n('view')
_rz(z,cS6B,'class',66,e,s,gg)
cs.pop()
_(oR6B,cS6B)
var oT6B=_oz(z,67,e,s,gg)
_(oR6B,oT6B)
cs.pop()
_(hQ6B,oR6B)
cs.push("pages/watch/index.wxml:view:24:8")
var lU6B=_n('view')
_rz(z,lU6B,'class',68,e,s,gg)
var aV6B=_oz(z,69,e,s,gg)
_(lU6B,aV6B)
cs.push("pages/watch/index.wxml:image:24:99")
var tW6B=_mz(z,'image',['class',70,'src',1],[],e,s,gg)
cs.pop()
_(lU6B,tW6B)
cs.pop()
_(hQ6B,lU6B)
cs.pop()
_(o04B,hQ6B)
cs.push("pages/watch/index.wxml:view:26:6")
var eX6B=_n('view')
_rz(z,eX6B,'class',72,e,s,gg)
cs.push("pages/watch/index.wxml:view:27:8")
var oZ6B=_n('view')
_rz(z,oZ6B,'class',73,e,s,gg)
cs.push("pages/watch/index.wxml:view:27:36")
var x16B=_n('view')
_rz(z,x16B,'class',74,e,s,gg)
var o26B=_oz(z,75,e,s,gg)
_(x16B,o26B)
cs.push("pages/watch/index.wxml:text:27:74")
var f36B=_n('text')
_rz(z,f36B,'class',76,e,s,gg)
var c46B=_oz(z,77,e,s,gg)
_(f36B,c46B)
cs.pop()
_(x16B,f36B)
cs.pop()
_(oZ6B,x16B)
cs.push("pages/watch/index.wxml:view:28:10")
var h56B=_n('view')
_rz(z,h56B,'class',78,e,s,gg)
var o66B=_oz(z,79,e,s,gg)
_(h56B,o66B)
cs.pop()
_(oZ6B,h56B)
cs.push("pages/watch/index.wxml:view:29:10")
var c76B=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
var o86B=_oz(z,82,e,s,gg)
_(c76B,o86B)
cs.pop()
_(oZ6B,c76B)
cs.push("pages/watch/index.wxml:view:30:10")
var l96B=_mz(z,'view',['bindtap',83,'class',1],[],e,s,gg)
var a06B=_oz(z,85,e,s,gg)
_(l96B,a06B)
cs.push("pages/watch/index.wxml:text:30:57")
var tA7B=_n('text')
_rz(z,tA7B,'class',86,e,s,gg)
var eB7B=_oz(z,87,e,s,gg)
_(tA7B,eB7B)
cs.pop()
_(l96B,tA7B)
cs.pop()
_(oZ6B,l96B)
cs.pop()
_(eX6B,oZ6B)
var bC7B=_v()
_(eX6B,bC7B)
cs.push("pages/watch/index.wxml:view:31:8")
var oD7B=function(oF7B,xE7B,fG7B,gg){
cs.push("pages/watch/index.wxml:view:31:8")
var hI7B=_mz(z,'view',['bindlongpress',90,'bindtap',1,'class',2,'data-v',3],[],oF7B,xE7B,gg)
cs.push("pages/watch/index.wxml:view:32:10")
var oJ7B=_n('view')
_rz(z,oJ7B,'class',94,oF7B,xE7B,gg)
cs.push("pages/watch/index.wxml:view:32:32")
var cK7B=_n('view')
_rz(z,cK7B,'class',95,oF7B,xE7B,gg)
var oL7B=_oz(z,96,oF7B,xE7B,gg)
_(cK7B,oL7B)
cs.pop()
_(oJ7B,cK7B)
cs.push("pages/watch/index.wxml:view:33:12")
var lM7B=_n('view')
_rz(z,lM7B,'class',97,oF7B,xE7B,gg)
cs.push("pages/watch/index.wxml:text:33:33")
var eP7B=_n('text')
_rz(z,eP7B,'class',98,oF7B,xE7B,gg)
var bQ7B=_oz(z,99,oF7B,xE7B,gg)
_(eP7B,bQ7B)
cs.pop()
_(lM7B,eP7B)
cs.push("pages/watch/index.wxml:text:33:90")
var oR7B=_n('text')
_rz(z,oR7B,'class',100,oF7B,xE7B,gg)
var xS7B=_oz(z,101,oF7B,xE7B,gg)
_(oR7B,xS7B)
cs.pop()
_(lM7B,oR7B)
var aN7B=_v()
_(lM7B,aN7B)
if(_oz(z,102,oF7B,xE7B,gg)){aN7B.wxVkey=1
cs.push("pages/watch/index.wxml:image:34:12")
cs.push("pages/watch/index.wxml:image:34:12")
var oT7B=_mz(z,'image',['class',103,'src',1],[],oF7B,xE7B,gg)
cs.pop()
_(aN7B,oT7B)
cs.pop()
}
var tO7B=_v()
_(lM7B,tO7B)
if(_oz(z,105,oF7B,xE7B,gg)){tO7B.wxVkey=1
cs.push("pages/watch/index.wxml:view:34:82")
cs.push("pages/watch/index.wxml:view:34:82")
var fU7B=_n('view')
_rz(z,fU7B,'class',106,oF7B,xE7B,gg)
cs.pop()
_(tO7B,fU7B)
cs.pop()
}
aN7B.wxXCkey=1
tO7B.wxXCkey=1
cs.pop()
_(oJ7B,lM7B)
cs.pop()
_(hI7B,oJ7B)
cs.push("pages/watch/index.wxml:view:35:10")
var cV7B=_n('view')
_rz(z,cV7B,'class',107,oF7B,xE7B,gg)
cs.push("pages/watch/index.wxml:view:35:40")
var hW7B=_n('view')
_rz(z,hW7B,'class',108,oF7B,xE7B,gg)
cs.push("pages/watch/index.wxml:view:35:79")
var oX7B=_n('view')
_rz(z,oX7B,'class',109,oF7B,xE7B,gg)
cs.pop()
_(hW7B,oX7B)
var cY7B=_v()
_(hW7B,cY7B)
cs.push("pages/watch/index.wxml:view:35:105")
var oZ7B=function(a27B,l17B,t37B,gg){
cs.push("pages/watch/index.wxml:view:35:105")
var b57B=_mz(z,'view',['class',113,'style',1],[],a27B,l17B,gg)
cs.pop()
_(t37B,b57B)
return t37B
}
cY7B.wxXCkey=2
_2z(z,111,oZ7B,oF7B,xE7B,gg,cY7B,'seg','index','*this')
cs.pop()
cs.pop()
_(cV7B,hW7B)
cs.pop()
_(hI7B,cV7B)
cs.push("pages/watch/index.wxml:view:36:10")
var o67B=_n('view')
_rz(z,o67B,'class',115,oF7B,xE7B,gg)
var x77B=_oz(z,116,oF7B,xE7B,gg)
_(o67B,x77B)
cs.pop()
_(hI7B,o67B)
cs.push("pages/watch/index.wxml:view:37:10")
var o87B=_n('view')
_rz(z,o87B,'class',117,oF7B,xE7B,gg)
cs.push("pages/watch/index.wxml:view:37:32")
var f97B=_n('view')
_rz(z,f97B,'class',118,oF7B,xE7B,gg)
var c07B=_oz(z,119,oF7B,xE7B,gg)
_(f97B,c07B)
cs.pop()
_(o87B,f97B)
cs.pop()
_(hI7B,o87B)
cs.pop()
_(fG7B,hI7B)
return fG7B
}
bC7B.wxXCkey=2
_2z(z,88,oD7B,e,s,gg,bC7B,'item','index','symbol')
cs.pop()
var bY6B=_v()
_(eX6B,bY6B)
if(_oz(z,120,e,s,gg)){bY6B.wxVkey=1
cs.push("pages/watch/index.wxml:view:39:8")
cs.push("pages/watch/index.wxml:view:39:8")
var hA8B=_n('view')
_rz(z,hA8B,'class',121,e,s,gg)
var oB8B=_oz(z,122,e,s,gg)
_(hA8B,oB8B)
cs.pop()
_(bY6B,hA8B)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:40:8")
var cC8B=_mz(z,'view',['bindtap',123,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:40:64")
var oD8B=_mz(z,'image',['class',125,'src',1],[],e,s,gg)
cs.pop()
_(cC8B,oD8B)
var lE8B=_oz(z,127,e,s,gg)
_(cC8B,lE8B)
cs.pop()
_(eX6B,cC8B)
bY6B.wxXCkey=1
cs.pop()
_(o04B,eX6B)
cs.push("pages/watch/index.wxml:view:42:6")
var aF8B=_n('view')
_rz(z,aF8B,'class',128,e,s,gg)
var tG8B=_oz(z,129,e,s,gg)
_(aF8B,tG8B)
cs.pop()
_(o04B,aF8B)
cs.push("pages/watch/index.wxml:view:43:6")
var eH8B=_n('view')
_rz(z,eH8B,'class',130,e,s,gg)
cs.pop()
_(o04B,eH8B)
oV5B.wxXCkey=1
fW5B.wxXCkey=1
cs.pop()
}
o04B.wxXCkey=1
cs.pop()
_(r,c94B)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
window.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
cs=[]
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(window.__webview_engine_version__)!='undefined'&&window.__webview_engine_version__+1e-6>=0.02+1e-6&&window.__mergeData__)
{
env=window.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(window.__webview_engine_version__)=='undefined'|| window.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(cs, env);
console.log(err)
throw err
}
return root;
}
}
}

;
      return $gwx;
    })({});