window.AegisApp={"pages":["pages/auth/index","pages/watch/index","pages/market/index","pages/portfolio/index","pages/research/index","pages/settings/index","pages/quote/index","pages/groups/index","pages/analysis/index","pages/paper/index"],"window":{"navigationBarTitleText":"Aegis Research","navigationStyle":"custom","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#131722","backgroundColor":"#131722","backgroundTextStyle":"dark"},"tabBar":{"color":"#929AAA","selectedColor":"#FF963B","backgroundColor":"#1B1F2A","borderStyle":"black","list":[{"pagePath":"pages/watch/index","text":"自选","iconPath":"assets/watch.png","selectedIconPath":"assets/watch-on.png"},{"pagePath":"pages/market/index","text":"市场","iconPath":"assets/market.png","selectedIconPath":"assets/market-on.png"},{"pagePath":"pages/portfolio/index","text":"组合","iconPath":"assets/portfolio.png","selectedIconPath":"assets/portfolio-on.png"},{"pagePath":"pages/research/index","text":"研究","iconPath":"assets/research.png","selectedIconPath":"assets/research-on.png"},{"pagePath":"pages/settings/index","text":"我的","iconPath":"assets/settings.png","selectedIconPath":"assets/settings-on.png"}]},"sitemapLocation":"sitemap.json","networkTimeout":{"request":28000,"connectSocket":8000},"style":"v2"};
window.AegisCss={"app":"page{background:#131722;color:#d1d4dc;font:28rpx/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;font-variant-numeric:tabular-nums}\nview,text,image,input,scroll-view,canvas,button,picker{box-sizing:border-box}\n.root{min-height:100vh;background:#131722;--up:#12b99a;--down:#ff5965;--ubg:#089981;--dbg:#f23645;--upfill:rgba(8,153,129,.16);--dnfill:rgba(242,54,69,.16)}\n.root.red{--up:#ff5965;--down:#12b99a;--ubg:#f23645;--dbg:#089981;--upfill:rgba(242,54,69,.16);--dnfill:rgba(8,153,129,.16)}\n.rise{color:var(--up)}.fall{color:var(--down)}.flat{color:#a5adbb}.warn{color:#ffac50}.link{color:#749cff}.amber{color:#ff963b}.ink{color:#eff3fb}\n.row,.between,.center,.tool,.top,.pill,.bubble,.ticker,.toggle,.act,.ghost,.chead,.chip,.bar,.option,.tabs{display:flex;align-items:center}\n.between,.chead,.option{justify-content:space-between}.center,.tool,.act,.ghost,.bubble,.chip,.pill{justify-content:center}\n.grow{flex:1;min-width:0}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.right{text-align:right}.bold{font-weight:600}.small{font-size:24rpx}.muted{color:#929bad}.tiny{font-size:21rpx}.num{font-family:\"DIN Alternate\",\"Segoe UI\",Arial,sans-serif;font-variant-numeric:tabular-nums;font-weight:550}\n.top{position:sticky;top:0;z-index:18;width:100%;background:#1e222d;padding:0 28rpx 10px;align-items:flex-start}\n.bar{flex:1;min-width:0}.h1{font-weight:650;line-height:1.12;font-size:41rpx;color:#f5f6fc}\n.tool{width:68rpx;height:64rpx;flex-shrink:0;border-radius:8rpx}.icon{width:42rpx;height:42rpx;flex:none}.smicon{width:31rpx;height:31rpx;flex:none}\n.tap:active,.tool:active,.option:active,.ghost:active{background:#2b3242}.chip{height:39rpx;padding:0 12rpx;font-size:21rpx;border-radius:5rpx;background:#303747;color:#bbc4d6;white-space:nowrap}\n.panel{background:#1e222d}.band{height:14rpx;background:#131722}.hair{border-bottom:1rpx solid #2a2e39}.pad{padding:25rpx 29rpx}.gap{gap:12rpx}.gap2{gap:22rpx}.section{margin-top:14rpx;background:#1e222d}\n.chead{padding:26rpx 28rpx 20rpx;color:#eff2f9;font-size:32rpx;font-weight:600}.chead .small{font-weight:400}\n.tabs{white-space:nowrap;height:80rpx;gap:38rpx;padding:0 28rpx;font-size:27rpx;background:#1e222d;color:#a2aabd}\n.tabs .tab{position:relative;height:100%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;white-space:nowrap}\n.tab.sel{font-weight:600;color:#f7f8fb}.tab.sel:after{position:absolute;bottom:0;left:calc(50% - 17rpx);width:34rpx;height:6rpx;border-radius:4rpx;background:#ff963b;content:\"\"}\n.scrollbar{white-space:nowrap;overflow:hidden;width:100%;background:#1e222d}.scrollbar .tabs{display:inline-flex;min-width:100%}\n.seg{padding:4rpx;display:flex;align-items:center;border-radius:10rpx;background:#151924;color:#99a3b7;font-size:24rpx}\n.seg .part{flex:1;text-align:center;padding:10rpx 19rpx;border-radius:7rpx;white-space:nowrap}.seg .sel{background:#323a49;color:#f4f5f8;font-weight:550}\n.act,.ghost{height:80rpx;border-radius:10rpx;padding:0 30rpx;font-size:28rpx;font-weight:550;white-space:nowrap}\n.act{background:#2962ff;color:#fff}.act:active{background:#204dcc}.ghost{border:1rpx solid #414b60;background:#242936;color:#dbe0ec}\n.compact{height:56rpx;padding:0 20rpx;font-size:24rpx;border-radius:8rpx}.disabled{opacity:.48}.dot{width:12rpx;height:12rpx;border-radius:50%;background:#e39e4b;display:inline-block;flex:none}\n.dot.ok{background:#0cb292}.dot.off{background:#7e8799}\n.pill{height:38rpx;background:#292f3e;border:1rpx solid #353c4c;border-radius:7rpx;padding:0 12rpx;gap:9rpx;font-size:21rpx;color:#b2bccc;white-space:nowrap}\n.ticker{gap:7rpx;font-size:22rpx;color:#8790a5;line-height:1.15;white-space:nowrap;margin-top:7rpx}.flag{display:inline-flex;align-items:center;justify-content:center;font-size:18rpx;line-height:24rpx;min-width:25rpx;padding:0 3rpx;background:#424e68;color:#e8edf7;border-radius:4rpx}\n.flag.US{color:#c5d7ff;background:#354f7a}.flag.HK{color:#ffca87;background:#704326}.flag.CN{color:#ffc4c9;background:#76323c}.flag.JP,.flag.KR{color:#e1d0fd;background:#574081}\n.spark{width:118rpx;height:45rpx;position:relative;flex:none;overflow:hidden}.spark .line{position:absolute;display:block;height:2.2rpx;background:currentColor;transform-origin:0 50%}\n.spark .base{position:absolute;top:50%;width:100%;border-top:1rpx dashed #394052}\n.option{padding:24rpx 28rpx;min-height:94rpx;border-bottom:1rpx solid #2a2e39;gap:14rpx}\n.label{font-size:24rpx;color:#9ba5b7}.field{min-height:78rpx;color:#e6eaf4;padding:10rpx 18rpx;border:1rpx solid #343d4e;background:#161b26;border-radius:9rpx;font-size:27rpx;width:100%}\n.placeholder{color:#727f96}.hint{font-size:23rpx;line-height:1.65;color:#929daf}.empty{text-align:center;padding:54rpx 32rpx;font-size:26rpx;color:#9da8bb;line-height:1.6}.empty .act,.empty .ghost{display:inline-flex;margin-top:22rpx}.empty .strong{font-size:31rpx;color:#d5dbe8;font-weight:550;margin-bottom:10rpx}\n.footspace{height:44rpx;height:calc(44rpx + env(safe-area-inset-bottom))}.sticky-actions{display:flex;align-items:center;gap:17rpx;position:fixed;bottom:0;left:0;right:0;padding:16rpx 26rpx calc(16rpx + env(safe-area-inset-bottom));background:#1d222d;border-top:1rpx solid #323949;z-index:15}\n.caption{font-size:22rpx;color:#8a96aa;line-height:1.6;padding:20rpx 28rpx}.check{width:36rpx;height:36rpx;border-radius:50%;border:2rpx solid #556077;display:flex;align-items:center;justify-content:center;flex:none}.checked{border-color:#2962ff;background:#2962ff}\n.closebtn{margin-left:-17rpx}.end{padding-bottom:calc(140rpx + env(safe-area-inset-bottom))}\n.numlarge{font-size:52rpx;letter-spacing:-1rpx;line-height:1.16}.loud{font-size:31rpx;font-weight:550}.h2{font-size:30rpx;color:#eef1f8;font-weight:550}\n.warning{font-size:24rpx;color:#f3b275;background:#382d29;border-bottom:1rpx solid #534037;line-height:1.55;padding:15rpx 28rpx}\n","pages/analysis/index":".graph{display:block;width:100%;height:395rpx;background:#181d28}.keys{padding:14rpx 25rpx 0;flex-wrap:wrap}.key{width:33.33%;padding:15rpx 2rpx;gap:7rpx;font-size:22rpx}.key .num{font-weight:400;font-size:21rpx}.key.disabled{text-decoration:line-through}.bands{padding:18rpx 16rpx;text-align:center}.bandcell{font-size:22rpx;line-height:1.9}.bandcell .num{font-size:23rpx;word-wrap:break-word}.chead .part{font-size:22rpx;padding:10rpx 15rpx}.hint.caption{padding-top:0}\n","pages/auth/index":".a-shield{width:48rpx;height:52rpx;margin-right:14rpx}\n.a-brand{font-size:34rpx;font-weight:650;color:#f4f6fc}\n.a-pad{padding:46rpx 38rpx 34rpx;border-top:1rpx solid #2a2e39}\n.a-title{font-size:40rpx;font-weight:650;color:#f6f8fc;line-height:1.3}\n.a-hint{font-size:26rpx;line-height:1.8;color:#aab4c6;margin:20rpx 0 32rpx}\n.wx-entry{font-size:30rpx;height:88rpx;background:#078d5b}\n.a-note,.a-link{font-size:24rpx;text-align:center;margin-top:18rpx;line-height:1.6}\n.a-note:not(.rise):not(.warn){color:#9aa5b8}\n.a-link{min-height:44rpx}\n.a-pad .field{margin:20rpx 0}\n.a-verify{padding:100rpx 48rpx 60rpx;min-height:90vh;text-align:center}\n.a-verify .act{margin-top:44rpx;height:88rpx}\n.a-verify .ghost{margin-top:24rpx}\n.a-large{width:98rpx;height:108rpx;margin-bottom:34rpx}\n.a-code{font-size:76rpx;letter-spacing:9rpx;color:#edf3ff;padding:40rpx 0 12rpx}\n.a-row{min-height:104rpx;padding:12rpx 30rpx}\n.a-spark{width:118rpx;height:44rpx;position:relative;flex-shrink:0}\n.a-spark view{position:absolute;transform-origin:left center;background:currentColor;height:2rpx}\n.a-last{width:164rpx}.a-change{width:130rpx}\n","pages/groups/index":".group{min-height:115rpx;gap:6rpx}.group .tool{font-size:32rpx;color:#acb7c9}.group .check{margin-right:14rpx}.group .tiny{margin-top:6rpx}\n","pages/market/index":".finder{padding:12rpx 30rpx 11rpx}.find{background:#141925;border-radius:38rpx;border:1rpx solid #303748;height:68rpx;padding:0 22rpx;font-size:26rpx}.find input{min-width:0}.exchanges{display:flex;flex-wrap:wrap;padding:10rpx 20rpx}.exchange{width:23%;margin:1%;padding:10rpx;border-radius:8rpx;background:#292e3b;font-size:25rpx;text-align:center}\n.picked{color:#ffb878;background:#49372c}.rank{padding:0 26rpx 28rpx;gap:12rpx}.tile{background:#191e29;border:1rpx solid #2f3542;text-align:center;padding:15rpx 6rpx;border-radius:9rpx}.tile .num{margin:8rpx 0 3rpx}.tile .spark{margin:16rpx auto 10rpx;transform:scaleX(1.42)}.choose{width:59rpx;display:flex;align-items:center;justify-content:center;height:56rpx;border-radius:10rpx;background:#282f3e}.official{margin:8rpx 0 22rpx}.stamp{margin-top:16rpx}.option .label{width:162rpx}.option .field{min-height:64rpx}.groupbox{flex-wrap:wrap;margin-top:17rpx}.groupbox .chip{height:54rpx;font-size:25rpx}\n","pages/paper/index":".paper .badge{display:flex;align-items:center;padding:4rpx 12rpx;border-radius:6rpx;font-size:21rpx;font-weight:550;color:#ffaf66;background:#473329;white-space:nowrap}\n.paper .center{text-align:center;justify-content:center}\n.paper .sharedMode{margin-top:18rpx;padding-top:16rpx;border-top:1rpx solid #333a49;color:#9ea9bc;font-size:24rpx}\n.paper .autoEntry{margin-top:18rpx;padding:19rpx 0 1rpx;border-top:1rpx solid #333a49;font-size:25rpx}\n.paper .autoEntry:active{opacity:.78}\n.paper .autoLight{width:14rpx;height:14rpx;background:#787b86;border-radius:50%;flex-shrink:0}\n.paper .autoLight.active{background:#089981;box-shadow:0 0 0 6rpx rgba(8,153,129,.13)}\n.paper .autoLight.pending{background:#ff9800;box-shadow:none}\n.paper .autoGreen{color:#2bc4a6}\n.paper .autoTitle{font-weight:600;font-size:39rpx;margin-top:24rpx}\n.paper .autoAmount{margin-top:19rpx;font-size:26rpx}\n.paper .autoFacts{border-top:1rpx solid #333a49;margin-top:23rpx;padding-top:10rpx;font-size:26rpx;color:#9ea9bc}\n.paper .autoFacts .between{padding-top:14rpx}\n.paper .autoLog{padding:22rpx 28rpx;line-height:1.72;overflow-wrap:anywhere}\n.paper .autoLog .small{margin:5rpx 0}\n.paper .hint.warn{color:#ffb65c;margin-top:14rpx}\n.paper .autoSummary .hint{margin-top:12rpx}\n.paper .sticky-actions .act.autoStop{background:#ca3544;color:#fff}\n.paper .premium{color:#ffb46f}\n.paper .executionSeg{margin-top:24rpx;font-size:26rpx}\n.paper .executionSeg .part{padding-block:16rpx}\n.paper .executionSeg .sel{background:#2962ff;color:#fff}\n.paper .liveProbe{padding-top:21rpx;font-size:25rpx}\n.paper .liveProbe .hint{margin-top:6rpx;overflow-wrap:anywhere}\n.paper .riskGrid{gap:20rpx;margin:24rpx 0 12rpx;color:#a0acbf;font-size:23rpx}\n.paper .riskGrid .num{font-size:30rpx;line-height:1.7}\n.paper .riskBox{background:#131722;border-radius:9rpx;border:1rpx solid #3b475e;padding:5rpx 14rpx;margin:9rpx 0 3rpx}\n.paper .riskBox .num{color:#f2f5ff;min-height:59rpx;width:0}\n.paper .lossText{color:#ff6572}\n.paper .liveRow{padding:16rpx 28rpx 21rpx}\n.paper .liveRow .between{gap:10rpx;line-height:1.7}\n.paper .liveRow .riskGrid{margin:12rpx 0 0;gap:12rpx}\n.paper .liveRow .riskGrid .num{font-size:26rpx}\n.welcome{padding:34rpx 32rpx 28rpx;background:linear-gradient(122deg,#202837 0%,#1e2430 60%,#29272e 100%);border-top:1rpx solid #2c3443}\n.welcomeLabel{margin:45rpx 0 6rpx}\n.amount{font-size:86rpx;letter-spacing:-2.5rpx;line-height:1.12;color:#f5f6fa;font-weight:650}\n.amount .fraction{font-size:56rpx;letter-spacing:-1rpx}\n.benefit{margin-top:24rpx;gap:19rpx;font-size:24rpx;color:#b2bdce}.benefit view{background:#455065;width:2rpx;height:22rpx}\n.welcome .primary{margin-top:38rpx;color:#261a0f;background:#ff9d44;height:90rpx;font-size:31rpx;font-weight:650;border-radius:11rpx}\n.welcome .primary:active{background:#ed8831}\n.welcome .hint{margin-top:16rpx}\n.paper .chead{display:flex;align-items:center;justify-content:space-between}\n.help{color:#c7d0e0;line-height:1.68;margin:13rpx 0;font-size:26rpx}\n.paper .quoteLine,.paper .pRow{padding:19rpx 28rpx;gap:12rpx;line-height:1.55}\n.qPrice{width:158rpx}.qMove{width:126rpx}.paper .quoteLine .ticker{display:block;font-size:21rpx}\n.paper .quoteLine .spark{margin:0 8rpx}\n.balance{padding:23rpx 29rpx 21rpx}\n.netLabel{margin:32rpx 0 6rpx}.netGain{margin-top:7rpx}\n.paper .numlarge{font-size:61rpx}\n.pairRow{margin-top:32rpx;padding-top:20rpx;border-top:1rpx solid #313846}.metric .num{font-size:30rpx;margin-top:6rpx;overflow-wrap:anywhere}\n.paper .actions{gap:15rpx;margin:29rpx 0 20rpx}\n.action,.sidepick{display:flex;align-items:center;justify-content:center;height:78rpx;font-weight:600;color:#f7faff;letter-spacing:.2rpx;border-radius:10rpx;font-size:28rpx}\n.action:active,.sidepick:active,.per:active{opacity:.8}\n.action.algo{width:249rpx;background:#303c55;color:#bcd3ff;gap:10rpx}\n.paper .buy{background:var(--ubg);color:#fff}.paper .sell{background:var(--dbg);color:#fff}\n.paper .asof{font-size:22rpx}.paper .asof .dot{width:9rpx;height:9rpx;background:#919cb2}\n.done{font-size:24rpx;padding:16rpx 27rpx;color:#a5c4ff;background:#192745}\n.slim{padding:20rpx 28rpx}.valueCol{width:251rpx}.priceCol{width:170rpx}\n.pRow .ticker{font-size:21rpx;gap:13rpx;line-height:1.45}.pRow .small{font-size:24rpx}\n.pRow .subline{margin-top:6rpx;color:#b2bccd}.pRow .hint{font-size:22rpx;margin-top:5rpx}\n.info{padding-top:0}.info .between{padding:9rpx 0}.info .hint{margin-top:15rpx}\n.paper .chooseSeg{margin-top:22rpx}.paper .chooseSeg .part{padding-left:4rpx;padding-right:4rpx}.quoted{font-size:43rpx;line-height:1.46;margin-top:10rpx}\n.actionbar{background:#151924;padding:5rpx;border-radius:12rpx}.sidepick{height:69rpx;color:#a7b0c3}\n.facts{margin-top:25rpx}\n.stepper{background:#151923;border:1rpx solid #394255;border-radius:10rpx;margin:15rpx 0}\n.adjust{display:flex;align-items:center;justify-content:center;width:94rpx;height:87rpx;font-size:39rpx;color:#b0c8fa}\n.amountInput{width:0;text-align:center;min-height:75rpx;font-size:32rpx;font-variant-numeric:tabular-nums;color:#f4f6fd}\n.percs{gap:15rpx;margin:20rpx 0}.per{text-align:center;font-size:25rpx;color:#a9b5c8;border:1rpx solid #394251;border-radius:9rpx;padding:12rpx 3rpx}\n.per.selected{background:#23345a;border-color:#5b8aff;color:#c0d7ff}\n.scopeNote{font-size:23rpx;margin-top:15rpx;line-height:1.54}\n.strategyItem{padding:22rpx 28rpx;gap:21rpx}.strategyItem .small{font-size:23rpx;line-height:1.56;margin-top:6rpx}\n.strategyItem:active{background:#242b39}\n.strategyTag{flex:none;width:73rpx;height:73rpx;display:flex;align-items:center;justify-content:center;font-size:23rpx;font-weight:600;border-radius:14rpx}\n.gold{color:#ffb366;background:#463529}.pink{color:#ff97a2;background:#412934}.blue{color:#99bbff;background:#273959}.teal{color:#62d6bc;background:#193c3a}\n.checkMark{width:18rpx;height:10rpx;border-left:4rpx solid #fff;border-bottom:4rpx solid #fff;transform:rotate(-45deg) translateY(-2rpx)}\n.description{margin:11rpx 0}\n.beforeAfter{margin:27rpx 0}.beforeAfter .num{font-size:40rpx;letter-spacing:-1rpx;line-height:1.6}.arrow{font-size:39rpx;color:#8291ac}\n.paper .sticky-actions .act{height:84rpx}\n.paper .counter{margin-left:9rpx;font-size:23rpx;color:#b8c2d4}\r\n","pages/portfolio/index":".overview{padding:23rpx 30rpx 32rpx}.overview .numlarge{margin:11rpx 0 15rpx;word-break:break-all}.amounts{margin-top:35rpx;gap:10rpx}.amounts .num,.totals .num{margin-top:6rpx;word-break:break-all}.porthead{padding:16rpx 24rpx;font-size:22rpx}.portrow{font-size:24rpx;padding:22rpx 24rpx}.cashcol{width:23%;min-width:0;padding-left:5rpx;word-wrap:break-word}.cashcol .num{font-size:25rpx}.cashcol .small{font-size:21rpx;margin-top:6rpx}.empty-icon{width:76rpx;height:76rpx;margin-bottom:14rpx}.strip{margin:30rpx 28rpx 13rpx;height:19rpx;overflow:hidden;border-radius:8rpx}.piece{height:100%;border-right:2rpx solid #1e222d}.target{width:225rpx}.note{margin-top:13rpx}.orderflag{display:flex;width:40rpx;justify-content:center;padding:7rpx 5rpx;border-radius:6rpx;font-size:22rpx;background:#2a303d;line-height:1.15;word-break:break-all}.orderflag.rise{background:var(--upfill)}.orderflag.fall{background:var(--dnfill)}\n.lineup{padding:20rpx 26rpx}.lineup .field{min-height:65rpx;padding:8rpx 12rpx;font-size:26rpx}.qty{width:165rpx}.cost{width:202rpx}.delete{width:50rpx;height:54rpx}.lineup.label{padding-top:4rpx;padding-bottom:4rpx}.totals{font-size:27rpx}\n.orderflag{width:60rpx;white-space:nowrap;font-size:21rpx}\n.practice-door{padding:21rpx 28rpx;background:#212631;border-top:1rpx solid #303745;border-bottom:1rpx solid #303745;margin-bottom:13rpx}.pd-unit{display:flex;align-items:center;justify-content:center;width:64rpx;height:64rpx;font-size:40rpx;border-radius:18rpx;flex:none;background:#48352a;color:#ffad61}.practice-door .tiny{font-size:22rpx;line-height:1.7}.practice-door .smicon{margin-left:5rpx}\r\n","pages/quote/index":".arrowbtn{width:48rpx}.head{padding:14rpx 25rpx 15rpx}.headline{line-height:1.17;flex-shrink:0;min-width:277rpx}\n.q-price{font-size:56rpx;letter-spacing:-1.2rpx;font-weight:640}.q-ccy{font-size:20rpx;margin-left:6rpx;align-self:flex-end;margin-bottom:9rpx}\n.q-move{gap:17rpx;font-size:26rpx;margin-top:4rpx}.fast{display:flex;flex-wrap:wrap;gap:5rpx 18rpx;flex:1;min-width:0;justify-content:space-between}\n.fast .between{width:calc(50% - 9rpx);white-space:nowrap;font-size:23rpx;gap:4rpx}.fast .muted{font-size:22rpx}\n.q-asof{font-size:21rpx;color:#94a0b5;margin-top:15rpx}.q-asof .row{white-space:nowrap}\n.candles{background:#171c27;border-top:1rpx solid #2a2e39}\n.cycle{padding:0 22rpx;height:74rpx;gap:0;justify-content:space-between;font-size:26rpx;background:#1b202b}\n.cycle .sel{color:#ffac5c}.cycle .sel:after{width:28rpx;left:calc(50% - 14rpx);height:4rpx}\n.legend{height:53rpx;padding:0 10rpx 0 21rpx;color:#b8c2d4;font-size:21rpx;white-space:nowrap}.reading{font-size:19rpx;white-space:normal;line-height:1.12}.expand{width:54rpx;height:50rpx}\n.chart-wrap{position:relative;height:492rpx}.chart-wrap.tall{height:740rpx}.chart{display:block;width:100%;height:100%}\n.chart-wait{position:absolute;inset:0;background:#171c27;flex-direction:column;gap:20rpx;padding:20rpx;text-align:center;font-size:25rpx;color:#9ba6bc}\n.chart-control{height:58rpx;padding:0 17rpx 0 23rpx;font-size:21rpx;border-top:1rpx solid #252b37}.source{gap:14rpx}.stamp{white-space:nowrap}\n.indicator,.ratio{height:57rpx;display:flex;align-items:center;justify-content:center;min-width:58rpx}.indicator{font-size:23rpx;padding:0 9rpx}.ratio{font-size:32rpx;color:#b9c2d3}.separator{width:1rpx;height:24rpx;background:#384155}.indicators{height:63rpx;background:#1b202b;padding:0 12rpx}.tune{margin-left:12rpx}\n.subtabs{height:80rpx;gap:34rpx;font-size:27rpx;padding:0 24rpx}.depth-top{padding:18rpx 27rpx 11rpx}.compare{background:var(--dbg);height:8rpx;width:100%;border-radius:3rpx;margin-top:10rpx;overflow:hidden}\n.compare view{height:100%;background:var(--ubg);border-right:5rpx solid #1e222d}.depth-state{font-size:23rpx;padding:19rpx 27rpx 9rpx;color:#97a2b7}\n.book{padding:4rpx 22rpx 0}.row-book{gap:21rpx;height:54rpx}.row-book .row{flex:1;position:relative;padding:0 6rpx;height:47rpx;font-size:25rpx;isolation:isolate}\n.shade{position:absolute;top:0;bottom:0;z-index:-1}.bid .shade{right:0;background:var(--upfill)}.ask .shade{left:0;background:var(--dnfill)}.tier{font-size:22rpx;color:#91a0b9;width:63rpx}\n.tick-head{padding:17rpx 27rpx}.tick-head .part{padding:5rpx 18rpx}.trades{display:flex;font-size:24rpx;padding:9rpx 27rpx;white-space:nowrap}.trades text{width:25%;text-align:right}.trades text:first-child{width:29%;text-align:left}.trades text:last-child{width:21%}\n.signal-reason{margin:10rpx 0 27rpx}.signal-grid{display:flex;flex-wrap:wrap}.signal-grid>view{width:33.33%;margin:0 0 26rpx}\n.signal-grid .num{margin-top:4rpx;font-size:30rpx}.bottom-options{padding:11rpx 29rpx calc(12rpx + env(safe-area-inset-bottom));gap:20rpx}\n.option-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4rpx;font-size:20rpx;color:#b4bdce;width:92rpx;height:75rpx}.option-link .icon{width:38rpx;height:38rpx}\n.bottom-options .act,.bottom-options .ghost{height:74rpx;font-size:28rpx;margin-left:26rpx}\n.bottom-options{gap:12rpx;padding-left:22rpx;padding-right:22rpx}.bottom-options .option-link{width:95rpx;flex:none;white-space:nowrap}.bottom-options .act,.bottom-options .ghost{margin-left:6rpx;padding:0 12rpx;min-width:0}\r\n","pages/research/index":".targets{padding:0 26rpx;gap:11rpx;flex-wrap:wrap}.target{padding:19rpx 10rpx;min-width:29%;background:#191e29;border:1rpx solid #303747;border-radius:10rpx;text-align:center}.target .num{font-size:37rpx;margin:8rpx 0}.rankline{padding:12rpx 24rpx;font-size:22rpx}.linebody{padding:22rpx 24rpx;font-size:25rpx}.val{width:133rpx;text-align:right;font-size:24rpx}.id{width:40rpx;font-size:23rpx}.status{width:151rpx}.labelstat{display:inline-block;font-size:22rpx;padding:6rpx 10rpx;line-height:1.35;border-radius:6rpx;background:#2d3341}.labelstat.rise{background:var(--upfill)}.labelstat.fall{background:var(--dnfill)}.labelstat.warn{background:#45352c}\n.explain{padding:22rpx 28rpx;font-size:24rpx;background:#171b26}.explain .link{white-space:nowrap;margin-left:12rpx}.details{margin-top:22rpx}.details .tiny{margin-bottom:7rpx}\n.filters{padding:24rpx 26rpx 20rpx}.frame{font-size:24rpx;padding:14rpx 19rpx}.stats{padding:9rpx 30rpx;flex-wrap:wrap}.metric{width:33%;padding-bottom:26rpx}.metric .num{font-size:34rpx;margin-top:5rpx}.titleline{padding:16rpx 28rpx}.readout{padding:16rpx 28rpx 6rpx;font-weight:400;color:#a9b9d1;min-height:60rpx}.navcanvas{display:block;width:100%;height:498rpx;background:#181d28}.heat{width:100%;white-space:nowrap}.matrix{width:1430rpx;padding:2rpx 22rpx;font-size:22rpx;gap:4rpx}.year{width:92rpx;flex:none}.cell{padding:15rpx 0;width:94rpx;flex:none;text-align:center;border-radius:5rpx}.toggle{padding:21rpx;font-size:26rpx}\n","pages/settings/index":".logo{width:99rpx;height:99rpx;border-radius:23rpx}.brand{font-size:41rpx;font-weight:650;color:#eff3fb;letter-spacing:-1rpx;margin-bottom:4rpx}.field{margin:10rpx 0 20rpx;font-size:25rpx}.pair{margin-top:19rpx}.desc{background:#191e29;font-size:24rpx;line-height:1.65;word-break:break-all}.desc view+view{margin-top:13rpx}.counts{padding:10rpx 28rpx 32rpx}.count{text-align:center;border-right:1rpx solid #333a46}.count:last-child{border:none}.count .num{font-size:39rpx}.task{padding:8rpx 28rpx 16rpx}\n","pages/watch/index":".leaders{display:flex;align-items:center;padding:21rpx 12rpx 23rpx}\n.leader{padding:0 18rpx;flex:1;min-width:0;text-align:center;line-height:1.25}.leader+.leader{border-left:1rpx solid #333946}\n.leader-name{color:#c7ccda;font-size:24rpx}.main-price{font-size:36rpx;line-height:1.22;margin:7rpx 0 2rpx;font-weight:620}\n.feedline{height:54rpx;padding:0 27rpx;background:#151a25;color:#95a0b3;font-size:22rpx}.arrow{opacity:.6;width:22rpx;height:22rpx}\n.quotes-row,.cols{padding:0 26rpx}.cols{height:64rpx;color:#969fb2;font-size:23rpx}\n.quotes-row{height:116rpx;position:relative}.quotes-row:after{content:\"\";position:absolute;bottom:0;left:26rpx;right:26rpx;height:1rpx;background:#2c313e}\n.colname{flex:1;min-width:0;padding-right:12rpx}\n.coltrend{width:124rpx;text-align:center;flex:none}\n.colprice{width:165rpx;min-width:0;text-align:right;white-space:nowrap;flex:none}\n.colmove{width:162rpx;text-align:right;flex:none}\n.quotes-row .colprice{font-size:31rpx;font-weight:580}.quotes-row .ticker{font-size:22rpx}.stock{font-size:29rpx;font-weight:550;color:#ecf0f9}.star{width:21rpx;height:21rpx}\n.bubble{height:56rpx;width:142rpx;margin-left:auto;font-size:29rpx;font-weight:600;background:#394253;border-radius:7rpx;color:#f5f7fe}\n.bubble.rise{background:var(--ubg)}.bubble.fall{background:var(--dbg)}.bubble.flat{font-size:24rpx;color:#c1c9d8}\n.watch-add{height:100rpx;color:#a9b9d5;font-size:26rpx}\n"};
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
    const auth=session(),guest=action==='authInfo'||action==='authWechat'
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
  profile,signIn,logout,loginPage,clearAccount,monitor,pause,checkAccount,favorite,fixed:!!cfg.fixed}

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
 data:{...u.flags(),busy:true,enabled:false,preview:false,message:'',error:'',quotes:[],number:'',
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
     this.setData({enabled:status.ready,quotes,day:quotes[0]?.date||'',error:status.reason||''})
     if(net.profile()&&status.ready){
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
   if(!this.data.enabled||!wx.login)return net.notice(!this.data.enabled?'请先完成微信登录配置':'请在微信小程序中使用一键登录')
   this.setData({busy:true,error:'',message:''})
   try{await this.afterLogin(await net.signIn())}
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
  this.setData(u.flags());this.load()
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
   this.setData({...u.flags(),number:profile.number,fixed:net.fixed,url:s.url,paired:!!s.key,key:'',error:''})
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
Z([3,'a-title'])
Z([a,[[2,'?:'],[[7],[3,'scanning']],[1,'登录后确认电脑端访问'],[1,'微信登录']]])
Z([3,'a-hint'])
Z([3,'登录后，自选、持仓、交易记录和量化策略会与 Web 端同步。每位用户可领取一次 '])
Z([3,'ink bold'])
Z([3,'1,000 美元'])
Z([3,'模拟资金。'])
Z([3,'signIn'])
Z([a,[3,'act wx-entry '],[[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'busy']],[[2,'!'],[[7],[3,'enabled']]]],[[7],[3,'preview']]],[1,'disabled'],[1,'']]])
Z([3,'button'])
Z([a,[[2,'?:'],[[7],[3,'busy']],[1,'正在连接…'],[1,'微信一键登录']]])
Z([3,'a-note'])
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
Z([[7],[3,'debug']])
Z([3,'toggle'])
Z([3,'a-link link'])
Z([a,[[2,'?:'],[[7],[3,'pair']],[1,'收起设置'],[1,'网关设置']]])
Z([[7],[3,'pair']])
Z([3,'input'])
Z([3,'field'])
Z([3,'endpoint'])
Z([3,'HTTPS 网关地址'])
Z([[7],[3,'endpoint']])
Z(z[38])
Z(z[39])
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
Z(z[11])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'confirm']],[1,'确认登录 Web 端'],[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'done']],[1,'已确认登录'],[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'cancel']],[1,'已取消登录'],[1,'无法完成登录']]]]])
Z(z[22])
Z([a,[3,'微信账户 '],[[7],[3,'number']]])
Z([[2,'==='],[[7],[3,'phase']],[1,'confirm']])
Z([3,'a-code num'])
Z([a,[[7],[3,'display']]])
Z(z[13])
Z([3,'请核对电脑屏幕上的六位数字。确认后，电脑可查看你的持仓和记录，并可操作模拟交易。'])
Z(z[28])
Z([a,[3,'仅确认本人发起的登录，'],[[7],[3,'ttl']],[3,' 秒后失效。']])
Z([3,'confirm'])
Z([3,'act'])
Z([3,'approve'])
Z([a,[[2,'?:'],[[7],[3,'busy']],[1,'处理中…'],[1,'确认登录']]])
Z(z[66])
Z(z[50])
Z([3,'cancel'])
Z([3,'取消登录'])
Z(z[13])
Z([a,[[2,'||'],[[7],[3,'error']],[[2,'?:'],[[2,'==='],[[7],[3,'phase']],[1,'done']],[1,'请回到电脑继续使用。'],[1,'电脑端未获得访问权限。']]]])
Z([3,'enter'])
Z(z[67])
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
Z([a,[3,'a-change num right '],z[93][2]])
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
Z([3,'模拟'])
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
Z([3,'仅供练习，不可充值、转账或提现。使用同一微信账户登录即可跨设备同步。'])
Z(z[93])
Z([a,[3,'微信账户 '],[[7],[3,'workspace']],[3,' · 可在 Web「账户规则」核对']])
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
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'等待同步'],[1,'Web 与微信共用']],[3,'　·　'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'富途盘中行情'],[[2,'+'],[1,'美股收盘 '],[[7],[3,'asof']]]]])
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
Z([3,'微信账户'])
Z(z[133])
Z([a,z[96][2]])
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
Z([3,'每个微信账户只能领取一次赠金。不可充值、提现、融资或卖空。单边滑点 0.15%，费用 0.08%，美股最小 0.001 股。默认按收盘价模拟。盘中模式仅使用有效的富途实时价，不向券商发出委托。'])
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
Z([a,[3,'原价 '],[[6],[[7],[3,'q']],[3,'localPrice']],[3,' '],[[6],[[7],[3,'q']],[3,'currency']],[3,'　1 '],[[6],[[7],[3,'q']],[3,'currency']],[3,' \x3d '],[[6],[[7],[3,'q']],[3,'rate']],[3,' USD']])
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
Z([3,'Web 与微信共用'])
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
Z([a,z[252][7],z[397][3],[[6],[[7],[3,'item']],[3,'referenceText']],z[249][2],z[249][3]])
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
Z([3,'均价按人民币填写。试算不会改动台账，保存后持仓和现金同步到当前微信账户。'])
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
Z([a,[3,'微信账户 '],[[7],[3,'number']]])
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
cs.push("pages/auth/index.wxml:view:8:6")
var cUC=_n('view')
_rz(z,cUC,'class',11,e,s,gg)
var oVC=_oz(z,12,e,s,gg)
_(cUC,oVC)
cs.pop()
_(fQC,cUC)
cs.push("pages/auth/index.wxml:view:9:6")
var lWC=_n('view')
_rz(z,lWC,'class',13,e,s,gg)
var aXC=_oz(z,14,e,s,gg)
_(lWC,aXC)
cs.push("pages/auth/index.wxml:text:9:135")
var tYC=_n('text')
_rz(z,tYC,'class',15,e,s,gg)
var eZC=_oz(z,16,e,s,gg)
_(tYC,eZC)
cs.pop()
_(lWC,tYC)
var b1C=_oz(z,17,e,s,gg)
_(lWC,b1C)
cs.pop()
_(fQC,lWC)
cs.push("pages/auth/index.wxml:view:10:6")
var o2C=_mz(z,'view',['bindtap',18,'class',1,'role',2],[],e,s,gg)
var x3C=_oz(z,21,e,s,gg)
_(o2C,x3C)
cs.pop()
_(fQC,o2C)
cs.push("pages/auth/index.wxml:view:11:6")
var o4C=_n('view')
_rz(z,o4C,'class',22,e,s,gg)
var f5C=_oz(z,23,e,s,gg)
_(o4C,f5C)
cs.pop()
_(fQC,o4C)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,24,e,s,gg)){cRC.wxVkey=1
cs.push("pages/auth/index.wxml:view:12:6")
cs.push("pages/auth/index.wxml:view:12:6")
var c6C=_n('view')
_rz(z,c6C,'class',25,e,s,gg)
var h7C=_oz(z,26,e,s,gg)
_(c6C,h7C)
cs.pop()
_(cRC,c6C)
cs.pop()
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,27,e,s,gg)){hSC.wxVkey=1
cs.push("pages/auth/index.wxml:view:13:6")
cs.push("pages/auth/index.wxml:view:13:6")
var o8C=_n('view')
_rz(z,o8C,'class',28,e,s,gg)
var c9C=_oz(z,29,e,s,gg)
_(o8C,c9C)
cs.push("pages/auth/index.wxml:text:13:60")
var o0C=_mz(z,'text',['bindtap',30,'class',1],[],e,s,gg)
var lAD=_oz(z,32,e,s,gg)
_(o0C,lAD)
cs.pop()
_(o8C,o0C)
cs.pop()
_(hSC,o8C)
cs.pop()
}
var oTC=_v()
_(fQC,oTC)
if(_oz(z,33,e,s,gg)){oTC.wxVkey=1
cs.push("pages/auth/index.wxml:block:14:6")
cs.push("pages/auth/index.wxml:view:15:8")
var tCD=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
var eDD=_oz(z,36,e,s,gg)
_(tCD,eDD)
cs.pop()
_(oTC,tCD)
var aBD=_v()
_(oTC,aBD)
if(_oz(z,37,e,s,gg)){aBD.wxVkey=1
cs.push("pages/auth/index.wxml:block:16:8")
cs.push("pages/auth/index.wxml:input:17:10")
var bED=_mz(z,'input',['bindinput',38,'class',1,'data-v',2,'placeholder',3,'value',4],[],e,s,gg)
cs.pop()
_(aBD,bED)
cs.push("pages/auth/index.wxml:input:18:10")
var oFD=_mz(z,'input',['bindinput',43,'class',1,'data-v',2,'password',3,'placeholder',4,'value',5],[],e,s,gg)
cs.pop()
_(aBD,oFD)
cs.push("pages/auth/index.wxml:view:19:10")
var xGD=_mz(z,'view',['bindtap',49,'class',1],[],e,s,gg)
var oHD=_oz(z,51,e,s,gg)
_(xGD,oHD)
cs.pop()
_(aBD,xGD)
cs.pop()
}
aBD.wxXCkey=1
cs.pop()
}
cRC.wxXCkey=1
hSC.wxXCkey=1
oTC.wxXCkey=1
cs.pop()
_(aJC,fQC)
cs.pop()
}
else{aJC.wxVkey=2
cs.push("pages/auth/index.wxml:view:23:4")
cs.push("pages/auth/index.wxml:view:23:4")
var fID=_n('view')
_rz(z,fID,'class',52,e,s,gg)
cs.push("pages/auth/index.wxml:image:24:6")
var hKD=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
cs.pop()
_(fID,hKD)
cs.push("pages/auth/index.wxml:view:25:6")
var oLD=_n('view')
_rz(z,oLD,'class',55,e,s,gg)
var cMD=_oz(z,56,e,s,gg)
_(oLD,cMD)
cs.pop()
_(fID,oLD)
cs.push("pages/auth/index.wxml:view:26:6")
var oND=_n('view')
_rz(z,oND,'class',57,e,s,gg)
var lOD=_oz(z,58,e,s,gg)
_(oND,lOD)
cs.pop()
_(fID,oND)
var cJD=_v()
_(fID,cJD)
if(_oz(z,59,e,s,gg)){cJD.wxVkey=1
cs.push("pages/auth/index.wxml:block:27:6")
cs.push("pages/auth/index.wxml:view:28:8")
var aPD=_n('view')
_rz(z,aPD,'class',60,e,s,gg)
var tQD=_oz(z,61,e,s,gg)
_(aPD,tQD)
cs.pop()
_(cJD,aPD)
cs.push("pages/auth/index.wxml:view:29:8")
var eRD=_n('view')
_rz(z,eRD,'class',62,e,s,gg)
var bSD=_oz(z,63,e,s,gg)
_(eRD,bSD)
cs.pop()
_(cJD,eRD)
cs.push("pages/auth/index.wxml:view:30:8")
var oTD=_n('view')
_rz(z,oTD,'class',64,e,s,gg)
var xUD=_oz(z,65,e,s,gg)
_(oTD,xUD)
cs.pop()
_(cJD,oTD)
cs.push("pages/auth/index.wxml:view:31:8")
var oVD=_mz(z,'view',['bindtap',66,'class',1,'data-v',2],[],e,s,gg)
var fWD=_oz(z,69,e,s,gg)
_(oVD,fWD)
cs.pop()
_(cJD,oVD)
cs.push("pages/auth/index.wxml:view:32:8")
var cXD=_mz(z,'view',['bindtap',70,'class',1,'data-v',2],[],e,s,gg)
var hYD=_oz(z,73,e,s,gg)
_(cXD,hYD)
cs.pop()
_(cJD,cXD)
cs.pop()
}
else{cJD.wxVkey=2
cs.push("pages/auth/index.wxml:block:34:6")
cs.push("pages/auth/index.wxml:view:35:8")
var oZD=_n('view')
_rz(z,oZD,'class',74,e,s,gg)
var c1D=_oz(z,75,e,s,gg)
_(oZD,c1D)
cs.pop()
_(cJD,oZD)
cs.push("pages/auth/index.wxml:view:36:8")
var o2D=_mz(z,'view',['bindtap',76,'class',1],[],e,s,gg)
var l3D=_oz(z,78,e,s,gg)
_(o2D,l3D)
cs.pop()
_(cJD,o2D)
cs.pop()
}
cJD.wxXCkey=1
cs.pop()
_(aJC,fID)
cs.pop()
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,79,e,s,gg)){tKC.wxVkey=1
cs.push("pages/auth/index.wxml:view:39:4")
cs.push("pages/auth/index.wxml:view:39:4")
var a4D=_n('view')
_rz(z,a4D,'class',80,e,s,gg)
cs.push("pages/auth/index.wxml:view:40:6")
var t5D=_n('view')
_rz(z,t5D,'class',81,e,s,gg)
var e6D=_oz(z,82,e,s,gg)
_(t5D,e6D)
cs.push("pages/auth/index.wxml:text:40:43")
var b7D=_n('text')
_rz(z,b7D,'class',83,e,s,gg)
var o8D=_oz(z,84,e,s,gg)
_(b7D,o8D)
cs.pop()
_(t5D,b7D)
cs.pop()
_(a4D,t5D)
var x9D=_v()
_(a4D,x9D)
cs.push("pages/auth/index.wxml:view:41:6")
var o0D=function(cBE,fAE,hCE,gg){
cs.push("pages/auth/index.wxml:view:41:6")
var cEE=_n('view')
_rz(z,cEE,'class',87,cBE,fAE,gg)
cs.push("pages/auth/index.wxml:view:42:8")
var oFE=_n('view')
_rz(z,oFE,'class',88,cBE,fAE,gg)
cs.push("pages/auth/index.wxml:view:42:27")
var lGE=_n('view')
_rz(z,lGE,'class',89,cBE,fAE,gg)
var aHE=_oz(z,90,cBE,fAE,gg)
_(lGE,aHE)
cs.pop()
_(oFE,lGE)
cs.push("pages/auth/index.wxml:view:42:71")
var tIE=_n('view')
_rz(z,tIE,'class',91,cBE,fAE,gg)
var eJE=_oz(z,92,cBE,fAE,gg)
_(tIE,eJE)
cs.pop()
_(oFE,tIE)
cs.pop()
_(cEE,oFE)
cs.push("pages/auth/index.wxml:view:43:8")
var bKE=_n('view')
_rz(z,bKE,'class',93,cBE,fAE,gg)
var oLE=_v()
_(bKE,oLE)
cs.push("pages/auth/index.wxml:view:43:44")
var xME=function(fOE,oNE,cPE,gg){
cs.push("pages/auth/index.wxml:view:43:44")
var oRE=_n('view')
_rz(z,oRE,'style',97,fOE,oNE,gg)
cs.pop()
_(cPE,oRE)
return cPE
}
oLE.wxXCkey=2
_2z(z,95,xME,cBE,fAE,gg,oLE,'line','index','index')
cs.pop()
cs.pop()
_(cEE,bKE)
cs.push("pages/auth/index.wxml:view:44:8")
var cSE=_n('view')
_rz(z,cSE,'class',98,cBE,fAE,gg)
var oTE=_oz(z,99,cBE,fAE,gg)
_(cSE,oTE)
cs.pop()
_(cEE,cSE)
cs.push("pages/auth/index.wxml:view:44:60")
var lUE=_n('view')
_rz(z,lUE,'class',100,cBE,fAE,gg)
var aVE=_oz(z,101,cBE,fAE,gg)
_(lUE,aVE)
cs.pop()
_(cEE,lUE)
cs.pop()
_(hCE,cEE)
return hCE
}
x9D.wxXCkey=2
_2z(z,85,o0D,e,s,gg,x9D,'item','index','symbol')
cs.pop()
cs.push("pages/auth/index.wxml:view:46:6")
var tWE=_n('view')
_rz(z,tWE,'class',102,e,s,gg)
var eXE=_oz(z,103,e,s,gg)
_(tWE,eXE)
cs.pop()
_(a4D,tWE)
cs.pop()
_(tKC,a4D)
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
var oZE=_n('view')
_rz(z,oZE,'class',0,e,s,gg)
cs.push("pages/groups/index.wxml:view:2:4")
var c4E=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:view:2:76")
var h5E=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:view:3:6")
var o6E=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:image:3:49")
var c7E=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(o6E,c7E)
cs.pop()
_(h5E,o6E)
cs.push("pages/groups/index.wxml:view:3:100")
var o8E=_n('view')
_rz(z,o8E,'class',9,e,s,gg)
var l9E=_oz(z,10,e,s,gg)
_(o8E,l9E)
cs.pop()
_(h5E,o8E)
cs.pop()
_(c4E,h5E)
cs.pop()
_(oZE,c4E)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,11,e,s,gg)){x1E.wxVkey=1
cs.push("pages/groups/index.wxml:view:5:4")
cs.push("pages/groups/index.wxml:view:5:4")
var a0E=_n('view')
_rz(z,a0E,'class',12,e,s,gg)
var tAF=_oz(z,13,e,s,gg)
_(a0E,tAF)
cs.push("pages/groups/index.wxml:text:5:56")
var eBF=_mz(z,'text',['bindtap',14,'class',1],[],e,s,gg)
var bCF=_oz(z,16,e,s,gg)
_(eBF,bCF)
cs.pop()
_(a0E,eBF)
cs.pop()
_(x1E,a0E)
cs.pop()
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,17,e,s,gg)){o2E.wxVkey=1
cs.push("pages/groups/index.wxml:view:6:4")
cs.push("pages/groups/index.wxml:view:6:4")
var oDF=_n('view')
_rz(z,oDF,'class',18,e,s,gg)
var xEF=_oz(z,19,e,s,gg)
_(oDF,xEF)
cs.pop()
_(o2E,oDF)
cs.pop()
}
else if(_oz(z,20,e,s,gg)){o2E.wxVkey=2
cs.push("pages/groups/index.wxml:block:7:4")
cs.push("pages/groups/index.wxml:view:8:6")
var oFF=_n('view')
_rz(z,oFF,'class',21,e,s,gg)
cs.push("pages/groups/index.wxml:input:9:8")
var fGF=_mz(z,'input',['bindinput',22,'class',1,'confirmType',2,'focus',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(oFF,fGF)
cs.pop()
_(o2E,oFF)
cs.push("pages/groups/index.wxml:view:11:6")
var cHF=_n('view')
_rz(z,cHF,'class',30,e,s,gg)
cs.push("pages/groups/index.wxml:view:11:28")
var hIF=_n('view')
_rz(z,hIF,'class',31,e,s,gg)
var oJF=_oz(z,32,e,s,gg)
_(hIF,oJF)
cs.push("pages/groups/index.wxml:text:11:65")
var cKF=_n('text')
_rz(z,cKF,'class',33,e,s,gg)
var oLF=_oz(z,34,e,s,gg)
_(cKF,oLF)
cs.pop()
_(hIF,cKF)
cs.pop()
_(cHF,hIF)
var lMF=_v()
_(cHF,lMF)
cs.push("pages/groups/index.wxml:view:12:8")
var aNF=function(ePF,tOF,bQF,gg){
cs.push("pages/groups/index.wxml:view:12:8")
var xSF=_mz(z,'view',['bindtap',37,'class',1,'data-v',2],[],ePF,tOF,gg)
cs.push("pages/groups/index.wxml:view:13:10")
var oTF=_n('view')
_rz(z,oTF,'class',40,ePF,tOF,gg)
var fUF=_v()
_(oTF,fUF)
if(_oz(z,41,ePF,tOF,gg)){fUF.wxVkey=1
cs.push("pages/groups/index.wxml:image:13:55")
cs.push("pages/groups/index.wxml:image:13:55")
var cVF=_mz(z,'image',['class',42,'src',1],[],ePF,tOF,gg)
cs.pop()
_(fUF,cVF)
cs.pop()
}
fUF.wxXCkey=1
cs.pop()
_(xSF,oTF)
cs.push("pages/groups/index.wxml:view:14:10")
var hWF=_n('view')
_rz(z,hWF,'class',44,ePF,tOF,gg)
var oXF=_oz(z,45,ePF,tOF,gg)
_(hWF,oXF)
cs.pop()
_(xSF,hWF)
cs.push("pages/groups/index.wxml:view:14:54")
var cYF=_n('view')
_rz(z,cYF,'class',46,ePF,tOF,gg)
cs.push("pages/groups/index.wxml:text:14:75")
var oZF=_n('text')
_rz(z,oZF,'class',47,ePF,tOF,gg)
var l1F=_oz(z,48,ePF,tOF,gg)
_(oZF,l1F)
cs.pop()
_(cYF,oZF)
var a2F=_oz(z,49,ePF,tOF,gg)
_(cYF,a2F)
cs.pop()
_(xSF,cYF)
cs.pop()
_(bQF,xSF)
return bQF
}
lMF.wxXCkey=2
_2z(z,35,aNF,e,s,gg,lMF,'item','index','symbol')
cs.pop()
cs.pop()
_(o2E,cHF)
cs.pop()
}
else{o2E.wxVkey=3
cs.push("pages/groups/index.wxml:block:18:4")
cs.push("pages/groups/index.wxml:view:19:6")
var e4F=_n('view')
_rz(z,e4F,'class',50,e,s,gg)
var b5F=_oz(z,51,e,s,gg)
_(e4F,b5F)
cs.pop()
_(o2E,e4F)
cs.push("pages/groups/index.wxml:view:20:6")
var o6F=_n('view')
_rz(z,o6F,'class',52,e,s,gg)
cs.push("pages/groups/index.wxml:view:21:8")
var x7F=_mz(z,'view',['bindtap',53,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/groups/index.wxml:image:21:61")
var o8F=_mz(z,'image',['class',56,'src',1],[],e,s,gg)
cs.pop()
_(x7F,o8F)
cs.push("pages/groups/index.wxml:view:21:105")
var f9F=_n('view')
_rz(z,f9F,'class',58,e,s,gg)
var c0F=_oz(z,59,e,s,gg)
_(f9F,c0F)
cs.pop()
_(x7F,f9F)
cs.push("pages/groups/index.wxml:text:21:143")
var hAG=_n('text')
var oBG=_oz(z,60,e,s,gg)
_(hAG,oBG)
cs.pop()
_(x7F,hAG)
cs.pop()
_(o6F,x7F)
var cCG=_v()
_(o6F,cCG)
cs.push("pages/groups/index.wxml:view:22:8")
var oDG=function(aFG,lEG,tGG,gg){
cs.push("pages/groups/index.wxml:view:22:8")
var bIG=_mz(z,'view',['bindtap',63,'class',1,'data-v',2],[],aFG,lEG,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,66,aFG,lEG,gg)){oJG.wxVkey=1
cs.push("pages/groups/index.wxml:view:23:10")
cs.push("pages/groups/index.wxml:view:23:10")
var fMG=_n('view')
_rz(z,fMG,'class',67,aFG,lEG,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,68,aFG,lEG,gg)){cNG.wxVkey=1
cs.push("pages/groups/index.wxml:image:23:78")
cs.push("pages/groups/index.wxml:image:23:78")
var hOG=_mz(z,'image',['class',69,'src',1],[],aFG,lEG,gg)
cs.pop()
_(cNG,hOG)
cs.pop()
}
cNG.wxXCkey=1
cs.pop()
_(oJG,fMG)
cs.pop()
}
cs.push("pages/groups/index.wxml:view:24:10")
var oPG=_n('view')
_rz(z,oPG,'class',71,aFG,lEG,gg)
cs.push("pages/groups/index.wxml:view:24:29")
var cQG=_n('view')
_rz(z,cQG,'class',72,aFG,lEG,gg)
var oRG=_oz(z,73,aFG,lEG,gg)
_(cQG,oRG)
cs.pop()
_(oPG,cQG)
cs.push("pages/groups/index.wxml:view:24:73")
var lSG=_n('view')
_rz(z,lSG,'class',74,aFG,lEG,gg)
var aTG=_oz(z,75,aFG,lEG,gg)
_(lSG,aTG)
cs.pop()
_(oPG,lSG)
cs.pop()
_(bIG,oPG)
var xKG=_v()
_(bIG,xKG)
if(_oz(z,76,aFG,lEG,gg)){xKG.wxVkey=1
cs.push("pages/groups/index.wxml:block:25:10")
cs.push("pages/groups/index.wxml:view:25:37")
var tUG=_mz(z,'view',['catchtap',77,'class',1,'data-v',2],[],aFG,lEG,gg)
var eVG=_oz(z,80,aFG,lEG,gg)
_(tUG,eVG)
cs.pop()
_(xKG,tUG)
cs.push("pages/groups/index.wxml:view:25:132")
var bWG=_mz(z,'view',['catchtap',81,'class',1,'data-v',2],[],aFG,lEG,gg)
var oXG=_oz(z,84,aFG,lEG,gg)
_(bWG,oXG)
cs.pop()
_(xKG,bWG)
cs.pop()
}
cs.push("pages/groups/index.wxml:view:26:10")
var xYG=_mz(z,'view',['catchtap',85,'class',1,'data-v',2],[],aFG,lEG,gg)
cs.push("pages/groups/index.wxml:image:26:64")
var oZG=_mz(z,'image',['class',88,'src',1],[],aFG,lEG,gg)
cs.pop()
_(xYG,oZG)
cs.pop()
_(bIG,xYG)
var oLG=_v()
_(bIG,oLG)
if(_oz(z,90,aFG,lEG,gg)){oLG.wxVkey=1
cs.push("pages/groups/index.wxml:view:27:10")
cs.push("pages/groups/index.wxml:view:27:10")
var f1G=_mz(z,'view',['catchtap',91,'class',1,'data-v',2],[],aFG,lEG,gg)
cs.push("pages/groups/index.wxml:image:27:86")
var c2G=_mz(z,'image',['class',94,'src',1],[],aFG,lEG,gg)
cs.pop()
_(f1G,c2G)
cs.pop()
_(oLG,f1G)
cs.pop()
}
oJG.wxXCkey=1
xKG.wxXCkey=1
oLG.wxXCkey=1
cs.pop()
_(tGG,bIG)
return tGG
}
cCG.wxXCkey=2
_2z(z,61,oDG,e,s,gg,cCG,'item','index','name')
cs.pop()
cs.pop()
_(o2E,o6F)
var t3F=_v()
_(o2E,t3F)
if(_oz(z,96,e,s,gg)){t3F.wxVkey=1
cs.push("pages/groups/index.wxml:view:30:6")
cs.push("pages/groups/index.wxml:view:30:6")
var h3G=_n('view')
_rz(z,h3G,'class',97,e,s,gg)
cs.push("pages/groups/index.wxml:view:30:53")
var o4G=_n('view')
_rz(z,o4G,'class',98,e,s,gg)
var c5G=_oz(z,99,e,s,gg)
_(o4G,c5G)
cs.pop()
_(h3G,o4G)
var o6G=_oz(z,100,e,s,gg)
_(h3G,o6G)
cs.pop()
_(t3F,h3G)
cs.pop()
}
t3F.wxXCkey=1
cs.pop()
}
var f3E=_v()
_(oZE,f3E)
if(_oz(z,101,e,s,gg)){f3E.wxVkey=1
cs.push("pages/groups/index.wxml:view:32:4")
cs.push("pages/groups/index.wxml:view:32:4")
var l7G=_n('view')
_rz(z,l7G,'class',102,e,s,gg)
cs.push("pages/groups/index.wxml:view:32:51")
var a8G=_mz(z,'view',['bindtap',103,'class',1],[],e,s,gg)
var t9G=_oz(z,105,e,s,gg)
_(a8G,t9G)
cs.pop()
_(l7G,a8G)
cs.push("pages/groups/index.wxml:view:32:99")
var e0G=_mz(z,'view',['bindtap',106,'class',1],[],e,s,gg)
var bAH=_oz(z,108,e,s,gg)
_(e0G,bAH)
cs.pop()
_(l7G,e0G)
cs.pop()
_(f3E,l7G)
cs.pop()
}
x1E.wxXCkey=1
o2E.wxXCkey=1
f3E.wxXCkey=1
cs.pop()
_(r,oZE)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_4()
cs.push("pages/market/index.wxml:view:1:1")
var xCH=_n('view')
_rz(z,xCH,'class',0,e,s,gg)
cs.push("pages/market/index.wxml:view:2:4")
var fEH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/market/index.wxml:view:2:76")
var cFH=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,5,e,s,gg)){hGH.wxVkey=1
cs.push("pages/market/index.wxml:block:3:6")
cs.push("pages/market/index.wxml:view:3:41")
var oHH=_n('view')
_rz(z,oHH,'class',6,e,s,gg)
var cIH=_oz(z,7,e,s,gg)
_(oHH,cIH)
cs.pop()
_(hGH,oHH)
cs.push("pages/market/index.wxml:view:3:71")
var oJH=_n('view')
_rz(z,oJH,'class',8,e,s,gg)
cs.pop()
_(hGH,oJH)
cs.push("pages/market/index.wxml:view:3:97")
var lKH=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var aLH=_oz(z,11,e,s,gg)
_(lKH,aLH)
cs.push("pages/market/index.wxml:image:3:169")
var tMH=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(lKH,tMH)
cs.pop()
_(hGH,lKH)
cs.pop()
}
else{hGH.wxVkey=2
cs.push("pages/market/index.wxml:block:4:6")
cs.push("pages/market/index.wxml:view:4:21")
var eNH=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:image:4:66")
var bOH=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(eNH,bOH)
cs.pop()
_(hGH,eNH)
cs.push("pages/market/index.wxml:view:4:117")
var oPH=_n('view')
_rz(z,oPH,'class',18,e,s,gg)
var xQH=_oz(z,19,e,s,gg)
_(oPH,xQH)
cs.pop()
_(hGH,oPH)
cs.pop()
}
hGH.wxXCkey=1
cs.pop()
_(fEH,cFH)
cs.pop()
_(xCH,fEH)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,20,e,s,gg)){oDH.wxVkey=1
cs.push("pages/market/index.wxml:block:6:4")
cs.push("pages/market/index.wxml:view:7:6")
var cWH=_n('view')
_rz(z,cWH,'class',21,e,s,gg)
cs.push("pages/market/index.wxml:view:8:8")
var oXH=_n('view')
_rz(z,oXH,'class',22,e,s,gg)
cs.push("pages/market/index.wxml:image:8:40")
var aZH=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
cs.pop()
_(oXH,aZH)
cs.push("pages/market/index.wxml:input:9:10")
var t1H=_mz(z,'input',['bindconfirm',25,'bindinput',1,'class',2,'confirmType',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(oXH,t1H)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,33,e,s,gg)){lYH.wxVkey=1
cs.push("pages/market/index.wxml:image:10:10")
cs.push("pages/market/index.wxml:image:10:10")
var e2H=_mz(z,'image',['bindtap',34,'class',1,'src',2],[],e,s,gg)
cs.pop()
_(lYH,e2H)
cs.pop()
}
lYH.wxXCkey=1
cs.pop()
_(cWH,oXH)
cs.push("pages/market/index.wxml:view:11:15")
var b3H=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var o4H=_oz(z,39,e,s,gg)
_(b3H,o4H)
cs.pop()
_(cWH,b3H)
cs.pop()
_(oDH,cWH)
var oRH=_v()
_(oDH,oRH)
if(_oz(z,40,e,s,gg)){oRH.wxVkey=1
cs.push("pages/market/index.wxml:view:13:6")
cs.push("pages/market/index.wxml:view:13:6")
var x5H=_n('view')
_rz(z,x5H,'class',41,e,s,gg)
var o6H=_v()
_(x5H,o6H)
cs.push("pages/market/index.wxml:view:14:8")
var f7H=function(h9H,c8H,o0H,gg){
cs.push("pages/market/index.wxml:view:14:8")
var oBI=_mz(z,'view',['bindtap',44,'class',1,'data-v',2],[],h9H,c8H,gg)
cs.push("pages/market/index.wxml:view:14:132")
var lCI=_n('view')
_rz(z,lCI,'class',47,h9H,c8H,gg)
var aDI=_oz(z,48,h9H,c8H,gg)
_(lCI,aDI)
cs.pop()
_(oBI,lCI)
cs.push("pages/market/index.wxml:view:14:171")
var tEI=_n('view')
_rz(z,tEI,'class',49,h9H,c8H,gg)
var eFI=_oz(z,50,h9H,c8H,gg)
_(tEI,eFI)
cs.pop()
_(oBI,tEI)
cs.pop()
_(o0H,oBI)
return o0H
}
o6H.wxXCkey=2
_2z(z,42,f7H,e,s,gg,o6H,'item','index','id')
cs.pop()
cs.pop()
_(oRH,x5H)
cs.pop()
}
else{oRH.wxVkey=2
cs.push("pages/market/index.wxml:scroll-view:16:6")
cs.push("pages/market/index.wxml:scroll-view:16:6")
var bGI=_mz(z,'scroll-view',['class',51,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:16:97")
var oHI=_n('view')
_rz(z,oHI,'class',54,e,s,gg)
var xII=_v()
_(oHI,xII)
cs.push("pages/market/index.wxml:view:17:8")
var oJI=function(cLI,fKI,hMI,gg){
cs.push("pages/market/index.wxml:view:17:8")
var cOI=_mz(z,'view',['bindtap',57,'class',1,'data-v',2],[],cLI,fKI,gg)
var oPI=_oz(z,60,cLI,fKI,gg)
_(cOI,oPI)
cs.pop()
_(hMI,cOI)
return hMI
}
xII.wxXCkey=2
_2z(z,55,oJI,e,s,gg,xII,'item','index','id')
cs.pop()
cs.pop()
_(bGI,oHI)
cs.pop()
_(oRH,bGI)
cs.pop()
}
var fSH=_v()
_(oDH,fSH)
if(_oz(z,61,e,s,gg)){fSH.wxVkey=1
cs.push("pages/market/index.wxml:view:19:6")
cs.push("pages/market/index.wxml:view:19:6")
var lQI=_n('view')
_rz(z,lQI,'class',62,e,s,gg)
var aRI=_oz(z,63,e,s,gg)
_(lQI,aRI)
cs.pop()
_(fSH,lQI)
cs.pop()
}
var cTH=_v()
_(oDH,cTH)
if(_oz(z,64,e,s,gg)){cTH.wxVkey=1
cs.push("pages/market/index.wxml:view:20:6")
cs.push("pages/market/index.wxml:view:20:6")
var tSI=_n('view')
_rz(z,tSI,'class',65,e,s,gg)
var eTI=_oz(z,66,e,s,gg)
_(tSI,eTI)
cs.push("pages/market/index.wxml:text:20:58")
var bUI=_mz(z,'text',['bindtap',67,'class',1],[],e,s,gg)
var oVI=_oz(z,69,e,s,gg)
_(bUI,oVI)
cs.pop()
_(tSI,bUI)
var xWI=_oz(z,70,e,s,gg)
_(tSI,xWI)
cs.push("pages/market/index.wxml:text:20:109")
var oXI=_mz(z,'text',['bindtap',71,'class',1],[],e,s,gg)
var fYI=_oz(z,73,e,s,gg)
_(oXI,fYI)
cs.pop()
_(tSI,oXI)
cs.pop()
_(cTH,tSI)
cs.pop()
}
var hUH=_v()
_(oDH,hUH)
if(_oz(z,74,e,s,gg)){hUH.wxVkey=1
cs.push("pages/market/index.wxml:view:21:6")
cs.push("pages/market/index.wxml:view:21:6")
var cZI=_n('view')
_rz(z,cZI,'class',75,e,s,gg)
var h1I=_oz(z,76,e,s,gg)
_(cZI,h1I)
cs.pop()
_(hUH,cZI)
cs.pop()
}
var oVH=_v()
_(oDH,oVH)
if(_oz(z,77,e,s,gg)){oVH.wxVkey=1
cs.push("pages/market/index.wxml:view:22:6")
cs.push("pages/market/index.wxml:view:22:6")
var o2I=_n('view')
_rz(z,o2I,'class',78,e,s,gg)
cs.push("pages/market/index.wxml:view:23:8")
var c3I=_n('view')
_rz(z,c3I,'class',79,e,s,gg)
var o4I=_oz(z,80,e,s,gg)
_(c3I,o4I)
cs.push("pages/market/index.wxml:text:23:43")
var l5I=_n('text')
_rz(z,l5I,'class',81,e,s,gg)
var a6I=_oz(z,82,e,s,gg)
_(l5I,a6I)
cs.pop()
_(c3I,l5I)
cs.pop()
_(o2I,c3I)
cs.push("pages/market/index.wxml:view:24:8")
var t7I=_n('view')
_rz(z,t7I,'class',83,e,s,gg)
var e8I=_v()
_(t7I,e8I)
cs.push("pages/market/index.wxml:view:25:10")
var b9I=function(xAJ,o0I,oBJ,gg){
cs.push("pages/market/index.wxml:view:25:10")
var cDJ=_mz(z,'view',['bindtap',86,'class',1,'data-v',2],[],xAJ,o0I,gg)
cs.push("pages/market/index.wxml:view:26:12")
var hEJ=_n('view')
_rz(z,hEJ,'class',89,xAJ,o0I,gg)
var oFJ=_oz(z,90,xAJ,o0I,gg)
_(hEJ,oFJ)
cs.pop()
_(cDJ,hEJ)
cs.push("pages/market/index.wxml:view:27:12")
var cGJ=_n('view')
_rz(z,cGJ,'class',91,xAJ,o0I,gg)
var oHJ=_oz(z,92,xAJ,o0I,gg)
_(cGJ,oHJ)
cs.pop()
_(cDJ,cGJ)
cs.push("pages/market/index.wxml:view:27:66")
var lIJ=_n('view')
_rz(z,lIJ,'class',93,xAJ,o0I,gg)
var aJJ=_oz(z,94,xAJ,o0I,gg)
_(lIJ,aJJ)
cs.pop()
_(cDJ,lIJ)
cs.push("pages/market/index.wxml:view:28:12")
var tKJ=_n('view')
_rz(z,tKJ,'class',95,xAJ,o0I,gg)
cs.push("pages/market/index.wxml:view:28:46")
var eLJ=_n('view')
_rz(z,eLJ,'class',96,xAJ,o0I,gg)
cs.pop()
_(tKJ,eLJ)
var bMJ=_v()
_(tKJ,bMJ)
cs.push("pages/market/index.wxml:view:28:72")
var oNJ=function(oPJ,xOJ,fQJ,gg){
cs.push("pages/market/index.wxml:view:28:72")
var hSJ=_mz(z,'view',['class',100,'style',1],[],oPJ,xOJ,gg)
cs.pop()
_(fQJ,hSJ)
return fQJ
}
bMJ.wxXCkey=2
_2z(z,98,oNJ,xAJ,o0I,gg,bMJ,'line','index','index')
cs.pop()
cs.pop()
_(cDJ,tKJ)
cs.push("pages/market/index.wxml:view:29:12")
var oTJ=_n('view')
_rz(z,oTJ,'class',102,xAJ,o0I,gg)
var cUJ=_oz(z,103,xAJ,o0I,gg)
_(oTJ,cUJ)
cs.pop()
_(cDJ,oTJ)
cs.pop()
_(oBJ,cDJ)
return oBJ
}
e8I.wxXCkey=2
_2z(z,84,b9I,e,s,gg,e8I,'item','index','symbol')
cs.pop()
cs.pop()
_(o2I,t7I)
cs.pop()
_(oVH,o2I)
cs.pop()
}
cs.push("pages/market/index.wxml:view:33:6")
var oVJ=_n('view')
_rz(z,oVJ,'class',104,e,s,gg)
cs.push("pages/market/index.wxml:view:34:8")
var eZJ=_n('view')
_rz(z,eZJ,'class',105,e,s,gg)
var b1J=_oz(z,106,e,s,gg)
_(eZJ,b1J)
cs.push("pages/market/index.wxml:text:34:88")
var o2J=_n('text')
_rz(z,o2J,'class',107,e,s,gg)
var x3J=_oz(z,108,e,s,gg)
_(o2J,x3J)
cs.pop()
_(eZJ,o2J)
cs.pop()
_(oVJ,eZJ)
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,109,e,s,gg)){lWJ.wxVkey=1
cs.push("pages/market/index.wxml:view:35:8")
cs.push("pages/market/index.wxml:view:35:8")
var o4J=_mz(z,'view',['bindtap',110,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:36:10")
var f5J=_n('view')
_rz(z,f5J,'class',113,e,s,gg)
cs.push("pages/market/index.wxml:view:36:29")
var c6J=_n('view')
_rz(z,c6J,'class',114,e,s,gg)
var h7J=_oz(z,115,e,s,gg)
_(c6J,h7J)
cs.pop()
_(f5J,c6J)
cs.push("pages/market/index.wxml:view:36:68")
var o8J=_n('view')
_rz(z,o8J,'class',116,e,s,gg)
var c9J=_oz(z,117,e,s,gg)
_(o8J,c9J)
cs.pop()
_(f5J,o8J)
cs.pop()
_(o4J,f5J)
cs.push("pages/market/index.wxml:view:36:134")
var o0J=_n('view')
_rz(z,o0J,'class',118,e,s,gg)
var lAK=_oz(z,119,e,s,gg)
_(o0J,lAK)
cs.pop()
_(o4J,o0J)
cs.pop()
_(lWJ,o4J)
cs.pop()
}
var aBK=_v()
_(oVJ,aBK)
cs.push("pages/market/index.wxml:view:37:8")
var tCK=function(bEK,eDK,oFK,gg){
cs.push("pages/market/index.wxml:view:37:8")
var oHK=_mz(z,'view',['bindtap',122,'class',1,'data-v',2],[],bEK,eDK,gg)
cs.push("pages/market/index.wxml:view:38:10")
var cJK=_n('view')
_rz(z,cJK,'class',125,bEK,eDK,gg)
cs.push("pages/market/index.wxml:view:39:12")
var hKK=_n('view')
_rz(z,hKK,'class',126,bEK,eDK,gg)
var oLK=_oz(z,127,bEK,eDK,gg)
_(hKK,oLK)
cs.pop()
_(cJK,hKK)
cs.push("pages/market/index.wxml:view:40:12")
var cMK=_n('view')
_rz(z,cMK,'class',128,bEK,eDK,gg)
cs.push("pages/market/index.wxml:text:40:33")
var lOK=_n('text')
_rz(z,lOK,'class',129,bEK,eDK,gg)
var aPK=_oz(z,130,bEK,eDK,gg)
_(lOK,aPK)
cs.pop()
_(cMK,lOK)
var tQK=_oz(z,131,bEK,eDK,gg)
_(cMK,tQK)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,132,bEK,eDK,gg)){oNK.wxVkey=1
cs.push("pages/market/index.wxml:text:40:123")
cs.push("pages/market/index.wxml:text:40:123")
var eRK=_n('text')
_rz(z,eRK,'class',133,bEK,eDK,gg)
var bSK=_oz(z,134,bEK,eDK,gg)
_(eRK,bSK)
cs.pop()
_(oNK,eRK)
cs.pop()
}
oNK.wxXCkey=1
cs.pop()
_(cJK,cMK)
cs.pop()
_(oHK,cJK)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,135,bEK,eDK,gg)){fIK.wxVkey=1
cs.push("pages/market/index.wxml:view:42:10")
cs.push("pages/market/index.wxml:view:42:10")
var oTK=_n('view')
_rz(z,oTK,'class',136,bEK,eDK,gg)
cs.push("pages/market/index.wxml:text:42:55")
var xUK=_n('text')
_rz(z,xUK,'class',137,bEK,eDK,gg)
var oVK=_oz(z,138,bEK,eDK,gg)
_(xUK,oVK)
cs.pop()
_(oTK,xUK)
cs.push("pages/market/index.wxml:view:42:101")
var fWK=_mz(z,'view',['catchtap',139,'class',1,'data-v',2],[],bEK,eDK,gg)
cs.push("pages/market/index.wxml:image:42:166")
var cXK=_mz(z,'image',['class',142,'src',1],[],bEK,eDK,gg)
cs.pop()
_(fWK,cXK)
cs.pop()
_(oTK,fWK)
cs.pop()
_(fIK,oTK)
cs.pop()
}
else{fIK.wxVkey=2
cs.push("pages/market/index.wxml:view:43:10")
cs.push("pages/market/index.wxml:view:43:10")
var hYK=_n('view')
_rz(z,hYK,'class',144,bEK,eDK,gg)
cs.push("pages/market/index.wxml:text:43:40")
var oZK=_n('text')
_rz(z,oZK,'class',145,bEK,eDK,gg)
var c1K=_oz(z,146,bEK,eDK,gg)
_(oZK,c1K)
cs.pop()
_(hYK,oZK)
cs.push("pages/market/index.wxml:view:43:85")
var o2K=_mz(z,'view',['catchtap',147,'class',1,'data-v',2],[],bEK,eDK,gg)
cs.push("pages/market/index.wxml:image:43:157")
var l3K=_mz(z,'image',['class',150,'src',1],[],bEK,eDK,gg)
cs.pop()
_(o2K,l3K)
cs.pop()
_(hYK,o2K)
cs.pop()
_(fIK,hYK)
cs.pop()
}
fIK.wxXCkey=1
cs.pop()
_(oFK,oHK)
return oFK
}
aBK.wxXCkey=2
_2z(z,120,tCK,e,s,gg,aBK,'item','index','symbol')
cs.pop()
var aXJ=_v()
_(oVJ,aXJ)
if(_oz(z,152,e,s,gg)){aXJ.wxVkey=1
cs.push("pages/market/index.wxml:view:45:8")
cs.push("pages/market/index.wxml:view:45:8")
var a4K=_n('view')
_rz(z,a4K,'class',153,e,s,gg)
var e6K=_oz(z,154,e,s,gg)
_(a4K,e6K)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,155,e,s,gg)){t5K.wxVkey=1
cs.push("pages/market/index.wxml:view:45:162")
cs.push("pages/market/index.wxml:view:45:162")
var b7K=_n('view')
_rz(z,b7K,'class',156,e,s,gg)
var o8K=_oz(z,157,e,s,gg)
_(b7K,o8K)
cs.pop()
_(t5K,b7K)
cs.pop()
}
t5K.wxXCkey=1
cs.pop()
_(aXJ,a4K)
cs.pop()
}
var tYJ=_v()
_(oVJ,tYJ)
if(_oz(z,158,e,s,gg)){tYJ.wxVkey=1
cs.push("pages/market/index.wxml:view:46:8")
cs.push("pages/market/index.wxml:view:46:8")
var x9K=_mz(z,'view',['bindtap',159,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:46:78")
var o0K=_n('text')
_rz(z,o0K,'class',161,e,s,gg)
var fAL=_oz(z,162,e,s,gg)
_(o0K,fAL)
cs.pop()
_(x9K,o0K)
cs.push("pages/market/index.wxml:text:46:136")
var cBL=_n('text')
var hCL=_oz(z,163,e,s,gg)
_(cBL,hCL)
cs.pop()
_(x9K,cBL)
cs.pop()
_(tYJ,x9K)
cs.pop()
}
lWJ.wxXCkey=1
aXJ.wxXCkey=1
tYJ.wxXCkey=1
cs.pop()
_(oDH,oVJ)
cs.push("pages/market/index.wxml:view:48:6")
var oDL=_n('view')
_rz(z,oDL,'class',164,e,s,gg)
var cEL=_oz(z,165,e,s,gg)
_(oDL,cEL)
cs.pop()
_(oDH,oDL)
oRH.wxXCkey=1
fSH.wxXCkey=1
cTH.wxXCkey=1
hUH.wxXCkey=1
oVH.wxXCkey=1
cs.pop()
}
else{oDH.wxVkey=2
cs.push("pages/market/index.wxml:block:50:4")
cs.push("pages/market/index.wxml:view:51:6")
var aHL=_n('view')
_rz(z,aHL,'class',166,e,s,gg)
cs.push("pages/market/index.wxml:view:52:8")
var tIL=_n('view')
_rz(z,tIL,'class',167,e,s,gg)
cs.push("pages/market/index.wxml:text:52:30")
var eJL=_n('text')
_rz(z,eJL,'class',168,e,s,gg)
var bKL=_oz(z,169,e,s,gg)
_(eJL,bKL)
cs.pop()
_(tIL,eJL)
cs.push("pages/market/index.wxml:text:52:97")
var oLL=_n('text')
_rz(z,oLL,'class',170,e,s,gg)
var xML=_oz(z,171,e,s,gg)
_(oLL,xML)
cs.pop()
_(tIL,oLL)
cs.push("pages/market/index.wxml:text:52:141")
var oNL=_n('text')
_rz(z,oNL,'class',172,e,s,gg)
var fOL=_oz(z,173,e,s,gg)
_(oNL,fOL)
cs.pop()
_(tIL,oNL)
cs.pop()
_(aHL,tIL)
cs.push("pages/market/index.wxml:view:53:8")
var cPL=_n('view')
_rz(z,cPL,'class',174,e,s,gg)
var hQL=_oz(z,175,e,s,gg)
_(cPL,hQL)
cs.pop()
_(aHL,cPL)
cs.push("pages/market/index.wxml:view:54:8")
var oRL=_n('view')
_rz(z,oRL,'class',176,e,s,gg)
cs.push("pages/market/index.wxml:view:54:30")
var cSL=_n('view')
_rz(z,cSL,'class',177,e,s,gg)
cs.push("pages/market/index.wxml:text:54:72")
var oTL=_n('text')
_rz(z,oTL,'class',178,e,s,gg)
var lUL=_oz(z,179,e,s,gg)
_(oTL,lUL)
cs.pop()
_(cSL,oTL)
cs.push("pages/market/index.wxml:text:54:124")
var aVL=_n('text')
_rz(z,aVL,'class',180,e,s,gg)
var tWL=_oz(z,181,e,s,gg)
_(aVL,tWL)
cs.pop()
_(cSL,aVL)
cs.push("pages/market/index.wxml:text:54:173")
var eXL=_n('text')
_rz(z,eXL,'class',182,e,s,gg)
var bYL=_oz(z,183,e,s,gg)
_(eXL,bYL)
cs.pop()
_(cSL,eXL)
cs.pop()
_(oRL,cSL)
cs.push("pages/market/index.wxml:view:55:10")
var oZL=_n('view')
_rz(z,oZL,'class',184,e,s,gg)
cs.push("pages/market/index.wxml:view:55:49")
var x1L=_n('view')
_rz(z,x1L,'class',185,e,s,gg)
cs.pop()
_(oZL,x1L)
var o2L=_v()
_(oZL,o2L)
cs.push("pages/market/index.wxml:view:55:75")
var f3L=function(h5L,c4L,o6L,gg){
cs.push("pages/market/index.wxml:view:55:75")
var o8L=_mz(z,'view',['class',188,'style',1],[],h5L,c4L,gg)
cs.pop()
_(o6L,o8L)
return o6L
}
o2L.wxXCkey=2
_2z(z,186,f3L,e,s,gg,o2L,'item','index','index')
cs.pop()
cs.pop()
_(oRL,oZL)
cs.pop()
_(aHL,oRL)
cs.push("pages/market/index.wxml:view:57:8")
var l9L=_n('view')
_rz(z,l9L,'class',190,e,s,gg)
var a0L=_oz(z,191,e,s,gg)
_(l9L,a0L)
cs.pop()
_(aHL,l9L)
cs.pop()
_(oDH,aHL)
cs.push("pages/market/index.wxml:view:59:6")
var tAM=_n('view')
_rz(z,tAM,'class',192,e,s,gg)
cs.push("pages/market/index.wxml:view:60:8")
var bCM=_n('view')
_rz(z,bCM,'class',193,e,s,gg)
cs.push("pages/market/index.wxml:text:60:29")
var oDM=_n('text')
_rz(z,oDM,'class',194,e,s,gg)
var xEM=_oz(z,195,e,s,gg)
_(oDM,xEM)
cs.pop()
_(bCM,oDM)
cs.push("pages/market/index.wxml:input:60:68")
var oFM=_mz(z,'input',['bindinput',196,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(bCM,oFM)
cs.pop()
_(tAM,bCM)
cs.push("pages/market/index.wxml:view:61:8")
var fGM=_n('view')
_rz(z,fGM,'class',201,e,s,gg)
cs.push("pages/market/index.wxml:view:61:29")
var cHM=_n('view')
_rz(z,cHM,'class',202,e,s,gg)
var hIM=_oz(z,203,e,s,gg)
_(cHM,hIM)
cs.pop()
_(fGM,cHM)
cs.push("pages/market/index.wxml:view:61:67")
var oJM=_n('view')
_rz(z,oJM,'class',204,e,s,gg)
cs.push("pages/market/index.wxml:view:61:85")
var cKM=_mz(z,'view',['bindtap',205,'class',1,'data-v',2],[],e,s,gg)
var oLM=_oz(z,208,e,s,gg)
_(cKM,oLM)
cs.pop()
_(oJM,cKM)
cs.push("pages/market/index.wxml:view:61:179")
var lMM=_mz(z,'view',['bindtap',209,'class',1,'data-v',2],[],e,s,gg)
var aNM=_oz(z,212,e,s,gg)
_(lMM,aNM)
cs.pop()
_(oJM,lMM)
cs.pop()
_(fGM,oJM)
cs.pop()
_(tAM,fGM)
cs.push("pages/market/index.wxml:view:62:8")
var tOM=_n('view')
_rz(z,tOM,'class',213,e,s,gg)
cs.push("pages/market/index.wxml:text:62:29")
var ePM=_n('text')
_rz(z,ePM,'class',214,e,s,gg)
var bQM=_oz(z,215,e,s,gg)
_(ePM,bQM)
cs.pop()
_(tOM,ePM)
cs.push("pages/market/index.wxml:input:62:65")
var oRM=_mz(z,'input',['bindinput',216,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(tOM,oRM)
cs.pop()
_(tAM,tOM)
cs.push("pages/market/index.wxml:view:63:8")
var xSM=_n('view')
_rz(z,xSM,'class',221,e,s,gg)
cs.push("pages/market/index.wxml:text:63:29")
var oTM=_n('text')
_rz(z,oTM,'class',222,e,s,gg)
var fUM=_oz(z,223,e,s,gg)
_(oTM,fUM)
cs.pop()
_(xSM,oTM)
cs.push("pages/market/index.wxml:input:63:68")
var cVM=_mz(z,'input',['bindinput',224,'class',1,'data-v',2,'disabled',3,'maxlength',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(xSM,cVM)
cs.pop()
_(tAM,xSM)
cs.push("pages/market/index.wxml:view:64:8")
var hWM=_n('view')
_rz(z,hWM,'class',231,e,s,gg)
cs.push("pages/market/index.wxml:text:64:29")
var oXM=_n('text')
_rz(z,oXM,'class',232,e,s,gg)
var cYM=_oz(z,233,e,s,gg)
_(oXM,cYM)
cs.pop()
_(hWM,oXM)
cs.push("pages/market/index.wxml:input:64:67")
var oZM=_mz(z,'input',['bindinput',234,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(hWM,oZM)
cs.pop()
_(tAM,hWM)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,239,e,s,gg)){eBM.wxVkey=1
cs.push("pages/market/index.wxml:view:65:8")
cs.push("pages/market/index.wxml:view:65:8")
var l1M=_mz(z,'view',['bindtap',240,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:65:83")
var a2M=_n('text')
_rz(z,a2M,'class',242,e,s,gg)
var t3M=_oz(z,243,e,s,gg)
_(a2M,t3M)
cs.pop()
_(l1M,a2M)
cs.push("pages/market/index.wxml:text:65:126")
var e4M=_n('text')
_rz(z,e4M,'class',244,e,s,gg)
var b5M=_oz(z,245,e,s,gg)
_(e4M,b5M)
cs.pop()
_(l1M,e4M)
cs.push("pages/market/index.wxml:view:65:195")
var o6M=_n('view')
_rz(z,o6M,'class',246,e,s,gg)
var x7M=_v()
_(o6M,x7M)
if(_oz(z,247,e,s,gg)){x7M.wxVkey=1
cs.push("pages/market/index.wxml:image:65:251")
cs.push("pages/market/index.wxml:image:65:251")
var o8M=_mz(z,'image',['class',248,'src',1],[],e,s,gg)
cs.pop()
_(x7M,o8M)
cs.pop()
}
x7M.wxXCkey=1
cs.pop()
_(l1M,o6M)
cs.pop()
_(eBM,l1M)
cs.pop()
}
eBM.wxXCkey=1
cs.pop()
_(oDH,tAM)
var oFL=_v()
_(oDH,oFL)
if(_oz(z,250,e,s,gg)){oFL.wxVkey=1
cs.push("pages/market/index.wxml:view:67:6")
cs.push("pages/market/index.wxml:view:67:6")
var f9M=_n('view')
_rz(z,f9M,'class',251,e,s,gg)
cs.push("pages/market/index.wxml:view:67:58")
var c0M=_n('view')
_rz(z,c0M,'class',252,e,s,gg)
var hAN=_oz(z,253,e,s,gg)
_(c0M,hAN)
cs.pop()
_(f9M,c0M)
cs.push("pages/market/index.wxml:view:67:110")
var oBN=_n('view')
_rz(z,oBN,'class',254,e,s,gg)
var cCN=_v()
_(oBN,cCN)
cs.push("pages/market/index.wxml:view:67:141")
var oDN=function(aFN,lEN,tGN,gg){
cs.push("pages/market/index.wxml:view:67:141")
var bIN=_mz(z,'view',['bindtap',257,'class',1,'data-v',2],[],aFN,lEN,gg)
var oJN=_oz(z,260,aFN,lEN,gg)
_(bIN,oJN)
cs.pop()
_(tGN,bIN)
return tGN
}
cCN.wxXCkey=2
_2z(z,255,oDN,e,s,gg,cCN,'item','index','*this')
cs.pop()
cs.pop()
_(f9M,oBN)
cs.pop()
_(oFL,f9M)
cs.pop()
}
cs.push("pages/market/index.wxml:view:68:6")
var xKN=_n('view')
_rz(z,xKN,'class',261,e,s,gg)
var oLN=_oz(z,262,e,s,gg)
_(xKN,oLN)
cs.pop()
_(oDH,xKN)
var lGL=_v()
_(oDH,lGL)
if(_oz(z,263,e,s,gg)){lGL.wxVkey=1
cs.push("pages/market/index.wxml:view:69:6")
cs.push("pages/market/index.wxml:view:69:6")
var fMN=_n('view')
_rz(z,fMN,'class',264,e,s,gg)
var cNN=_oz(z,265,e,s,gg)
_(fMN,cNN)
cs.pop()
_(lGL,fMN)
cs.pop()
}
cs.push("pages/market/index.wxml:view:70:6")
var hON=_n('view')
_rz(z,hON,'class',266,e,s,gg)
var oPN=_v()
_(hON,oPN)
if(_oz(z,267,e,s,gg)){oPN.wxVkey=1
cs.push("pages/market/index.wxml:view:71:8")
cs.push("pages/market/index.wxml:view:71:8")
var cQN=_mz(z,'view',['bindtap',268,'class',1,'data-v',2],[],e,s,gg)
var oRN=_oz(z,271,e,s,gg)
_(cQN,oRN)
cs.pop()
_(oPN,cQN)
cs.pop()
}
cs.push("pages/market/index.wxml:view:72:8")
var lSN=_mz(z,'view',['bindtap',272,'class',1,'data-v',2],[],e,s,gg)
var aTN=_oz(z,275,e,s,gg)
_(lSN,aTN)
cs.pop()
_(hON,lSN)
oPN.wxXCkey=1
cs.pop()
_(oDH,hON)
oFL.wxXCkey=1
lGL.wxXCkey=1
cs.pop()
}
cs.push("pages/market/index.wxml:view:75:4")
var tUN=_n('view')
_rz(z,tUN,'class',276,e,s,gg)
cs.pop()
_(xCH,tUN)
oDH.wxXCkey=1
cs.pop()
_(r,xCH)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_5()
cs.push("pages/paper/index.wxml:view:1:1")
var bWN=_n('view')
_rz(z,bWN,'class',0,e,s,gg)
cs.push("pages/paper/index.wxml:view:2:4")
var c2N=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:2:76")
var h3N=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:3:6")
var c5N=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:3:49")
var o6N=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(c5N,o6N)
cs.pop()
_(h3N,c5N)
cs.push("pages/paper/index.wxml:view:4:6")
var l7N=_n('view')
_rz(z,l7N,'class',9,e,s,gg)
var a8N=_oz(z,10,e,s,gg)
_(l7N,a8N)
cs.pop()
_(h3N,l7N)
cs.push("pages/paper/index.wxml:view:5:6")
var t9N=_n('view')
_rz(z,t9N,'class',11,e,s,gg)
var e0N=_oz(z,12,e,s,gg)
_(t9N,e0N)
cs.pop()
_(h3N,t9N)
var o4N=_v()
_(h3N,o4N)
if(_oz(z,13,e,s,gg)){o4N.wxVkey=1
cs.push("pages/paper/index.wxml:view:6:6")
cs.push("pages/paper/index.wxml:view:6:6")
var bAO=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:6:69")
var oBO=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(bAO,oBO)
cs.pop()
_(o4N,bAO)
cs.pop()
}
o4N.wxXCkey=1
cs.pop()
_(c2N,h3N)
cs.pop()
_(bWN,c2N)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,18,e,s,gg)){oXN.wxVkey=1
cs.push("pages/paper/index.wxml:view:8:4")
cs.push("pages/paper/index.wxml:view:8:4")
var xCO=_n('view')
_rz(z,xCO,'class',19,e,s,gg)
var oDO=_oz(z,20,e,s,gg)
_(xCO,oDO)
cs.pop()
_(oXN,xCO)
cs.pop()
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,21,e,s,gg)){xYN.wxVkey=1
cs.push("pages/paper/index.wxml:view:9:4")
cs.push("pages/paper/index.wxml:view:9:4")
var fEO=_n('view')
_rz(z,fEO,'class',22,e,s,gg)
var cFO=_oz(z,23,e,s,gg)
_(fEO,cFO)
cs.push("pages/paper/index.wxml:text:9:56")
var hGO=_mz(z,'text',['bindtap',24,'class',1],[],e,s,gg)
var oHO=_oz(z,26,e,s,gg)
_(hGO,oHO)
cs.pop()
_(fEO,hGO)
var cIO=_oz(z,27,e,s,gg)
_(fEO,cIO)
cs.push("pages/paper/index.wxml:text:9:108")
var oJO=_mz(z,'text',['bindtap',28,'class',1],[],e,s,gg)
var lKO=_oz(z,30,e,s,gg)
_(oJO,lKO)
cs.pop()
_(fEO,oJO)
cs.pop()
_(xYN,fEO)
cs.pop()
}
var oZN=_v()
_(bWN,oZN)
if(_oz(z,31,e,s,gg)){oZN.wxVkey=1
cs.push("pages/paper/index.wxml:view:10:4")
cs.push("pages/paper/index.wxml:view:10:4")
var aLO=_n('view')
_rz(z,aLO,'class',32,e,s,gg)
var tMO=_oz(z,33,e,s,gg)
_(aLO,tMO)
cs.pop()
_(oZN,aLO)
cs.pop()
}
var f1N=_v()
_(bWN,f1N)
if(_oz(z,34,e,s,gg)){f1N.wxVkey=1
cs.push("pages/paper/index.wxml:view:11:4")
cs.push("pages/paper/index.wxml:view:11:4")
var eNO=_n('view')
_rz(z,eNO,'class',35,e,s,gg)
var bOO=_oz(z,36,e,s,gg)
_(eNO,bOO)
cs.pop()
_(f1N,eNO)
cs.pop()
}
else if(_oz(z,37,e,s,gg)){f1N.wxVkey=2
cs.push("pages/paper/index.wxml:block:12:4")
cs.push("pages/paper/index.wxml:view:13:6")
var oPO=_n('view')
_rz(z,oPO,'class',38,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:8")
var xQO=_n('view')
_rz(z,xQO,'class',39,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:30")
var oRO=_n('view')
_rz(z,oRO,'class',40,e,s,gg)
var fSO=_oz(z,41,e,s,gg)
_(oRO,fSO)
cs.pop()
_(xQO,oRO)
cs.push("pages/paper/index.wxml:view:14:78")
var cTO=_n('view')
_rz(z,cTO,'class',42,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:97")
var hUO=_n('view')
_rz(z,hUO,'class',43,e,s,gg)
cs.pop()
_(cTO,hUO)
var oVO=_oz(z,44,e,s,gg)
_(cTO,oVO)
cs.pop()
_(xQO,cTO)
cs.pop()
_(oPO,xQO)
cs.push("pages/paper/index.wxml:view:15:8")
var cWO=_n('view')
_rz(z,cWO,'class',45,e,s,gg)
var oXO=_oz(z,46,e,s,gg)
_(cWO,oXO)
cs.pop()
_(oPO,cWO)
cs.push("pages/paper/index.wxml:view:16:8")
var lYO=_n('view')
_rz(z,lYO,'class',47,e,s,gg)
var aZO=_oz(z,48,e,s,gg)
_(lYO,aZO)
cs.push("pages/paper/index.wxml:text:16:39")
var t1O=_n('text')
_rz(z,t1O,'class',49,e,s,gg)
var e2O=_oz(z,50,e,s,gg)
_(t1O,e2O)
cs.pop()
_(lYO,t1O)
cs.pop()
_(oPO,lYO)
cs.push("pages/paper/index.wxml:view:17:8")
var b3O=_n('view')
_rz(z,b3O,'class',51,e,s,gg)
cs.push("pages/paper/index.wxml:text:17:34")
var o4O=_n('text')
var x5O=_oz(z,52,e,s,gg)
_(o4O,x5O)
cs.pop()
_(b3O,o4O)
cs.push("pages/paper/index.wxml:view:17:60")
var o6O=_n('view')
cs.pop()
_(b3O,o6O)
cs.push("pages/paper/index.wxml:text:17:73")
var f7O=_n('text')
var c8O=_oz(z,53,e,s,gg)
_(f7O,c8O)
cs.pop()
_(b3O,f7O)
cs.push("pages/paper/index.wxml:view:17:104")
var h9O=_n('view')
cs.pop()
_(b3O,h9O)
cs.push("pages/paper/index.wxml:text:17:117")
var o0O=_n('text')
var cAP=_oz(z,54,e,s,gg)
_(o0O,cAP)
cs.pop()
_(b3O,o0O)
cs.pop()
_(oPO,b3O)
cs.push("pages/paper/index.wxml:view:18:8")
var oBP=_mz(z,'view',['bindtap',55,'class',1],[],e,s,gg)
var lCP=_oz(z,57,e,s,gg)
_(oBP,lCP)
cs.pop()
_(oPO,oBP)
cs.push("pages/paper/index.wxml:view:19:8")
var aDP=_n('view')
_rz(z,aDP,'class',58,e,s,gg)
var tEP=_oz(z,59,e,s,gg)
_(aDP,tEP)
cs.pop()
_(oPO,aDP)
cs.pop()
_(f1N,oPO)
cs.push("pages/paper/index.wxml:view:21:6")
var eFP=_n('view')
_rz(z,eFP,'class',60,e,s,gg)
cs.push("pages/paper/index.wxml:view:21:28")
var bGP=_n('view')
_rz(z,bGP,'class',61,e,s,gg)
var oHP=_oz(z,62,e,s,gg)
_(bGP,oHP)
cs.push("pages/paper/index.wxml:view:21:60")
var xIP=_n('view')
_rz(z,xIP,'class',63,e,s,gg)
var oJP=_oz(z,64,e,s,gg)
_(xIP,oJP)
cs.pop()
_(bGP,xIP)
cs.pop()
_(eFP,bGP)
var fKP=_v()
_(eFP,fKP)
cs.push("pages/paper/index.wxml:view:22:8")
var cLP=function(oNP,hMP,cOP,gg){
cs.push("pages/paper/index.wxml:view:22:8")
var lQP=_mz(z,'view',['bindtap',67,'class',1,'data-v',2],[],oNP,hMP,gg)
cs.push("pages/paper/index.wxml:view:23:10")
var aRP=_n('view')
_rz(z,aRP,'class',70,oNP,hMP,gg)
cs.push("pages/paper/index.wxml:view:23:29")
var tSP=_n('view')
_rz(z,tSP,'class',71,oNP,hMP,gg)
var eTP=_oz(z,72,oNP,hMP,gg)
_(tSP,eTP)
cs.pop()
_(aRP,tSP)
cs.push("pages/paper/index.wxml:view:23:74")
var bUP=_n('view')
_rz(z,bUP,'class',73,oNP,hMP,gg)
var oVP=_oz(z,74,oNP,hMP,gg)
_(bUP,oVP)
cs.pop()
_(aRP,bUP)
cs.pop()
_(lQP,aRP)
cs.push("pages/paper/index.wxml:view:24:10")
var xWP=_n('view')
_rz(z,xWP,'class',75,oNP,hMP,gg)
cs.push("pages/paper/index.wxml:view:24:44")
var oXP=_n('view')
_rz(z,oXP,'class',76,oNP,hMP,gg)
cs.pop()
_(xWP,oXP)
var fYP=_v()
_(xWP,fYP)
cs.push("pages/paper/index.wxml:view:24:70")
var cZP=function(o2P,h1P,c3P,gg){
cs.push("pages/paper/index.wxml:view:24:70")
var l5P=_mz(z,'view',['class',80,'style',1],[],o2P,h1P,gg)
cs.pop()
_(c3P,l5P)
return c3P
}
fYP.wxXCkey=2
_2z(z,78,cZP,oNP,hMP,gg,fYP,'seg','index','index')
cs.pop()
cs.pop()
_(lQP,xWP)
cs.push("pages/paper/index.wxml:view:25:10")
var a6P=_n('view')
_rz(z,a6P,'class',82,oNP,hMP,gg)
var t7P=_oz(z,83,oNP,hMP,gg)
_(a6P,t7P)
cs.pop()
_(lQP,a6P)
cs.push("pages/paper/index.wxml:view:25:60")
var e8P=_n('view')
_rz(z,e8P,'class',84,oNP,hMP,gg)
var b9P=_oz(z,85,oNP,hMP,gg)
_(e8P,b9P)
cs.pop()
_(lQP,e8P)
cs.pop()
_(cOP,lQP)
return cOP
}
fKP.wxXCkey=2
_2z(z,65,cLP,e,s,gg,fKP,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:27:8")
var o0P=_n('view')
_rz(z,o0P,'class',86,e,s,gg)
var xAQ=_oz(z,87,e,s,gg)
_(o0P,xAQ)
cs.pop()
_(eFP,o0P)
cs.pop()
_(f1N,eFP)
cs.push("pages/paper/index.wxml:view:29:6")
var oBQ=_n('view')
_rz(z,oBQ,'class',88,e,s,gg)
cs.push("pages/paper/index.wxml:view:29:32")
var fCQ=_n('view')
_rz(z,fCQ,'class',89,e,s,gg)
var cDQ=_oz(z,90,e,s,gg)
_(fCQ,cDQ)
cs.pop()
_(oBQ,fCQ)
cs.push("pages/paper/index.wxml:view:30:8")
var hEQ=_n('view')
_rz(z,hEQ,'class',91,e,s,gg)
var oFQ=_oz(z,92,e,s,gg)
_(hEQ,oFQ)
cs.pop()
_(oBQ,hEQ)
cs.push("pages/paper/index.wxml:view:31:8")
var cGQ=_n('view')
_rz(z,cGQ,'class',93,e,s,gg)
var oHQ=_oz(z,94,e,s,gg)
_(cGQ,oHQ)
cs.pop()
_(oBQ,cGQ)
cs.push("pages/paper/index.wxml:view:32:8")
var lIQ=_n('view')
_rz(z,lIQ,'class',95,e,s,gg)
var aJQ=_oz(z,96,e,s,gg)
_(lIQ,aJQ)
cs.pop()
_(oBQ,lIQ)
cs.pop()
_(f1N,oBQ)
cs.pop()
}
else if(_oz(z,97,e,s,gg)){f1N.wxVkey=3
cs.push("pages/paper/index.wxml:block:35:4")
cs.push("pages/paper/index.wxml:view:36:6")
var eLQ=_n('view')
_rz(z,eLQ,'class',98,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:8")
var bMQ=_n('view')
_rz(z,bMQ,'class',99,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:30")
var oNQ=_n('view')
_rz(z,oNQ,'class',100,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:52")
var xOQ=_n('view')
_rz(z,xOQ,'class',101,e,s,gg)
var oPQ=_oz(z,102,e,s,gg)
_(xOQ,oPQ)
cs.pop()
_(oNQ,xOQ)
cs.push("pages/paper/index.wxml:view:37:83")
var fQQ=_n('view')
_rz(z,fQQ,'class',103,e,s,gg)
var cRQ=_oz(z,104,e,s,gg)
_(fQQ,cRQ)
cs.pop()
_(oNQ,fQQ)
cs.pop()
_(bMQ,oNQ)
cs.push("pages/paper/index.wxml:view:37:138")
var hSQ=_mz(z,'view',['bindtap',105,'class',1],[],e,s,gg)
var oTQ=_oz(z,107,e,s,gg)
_(hSQ,oTQ)
cs.pop()
_(bMQ,hSQ)
cs.pop()
_(eLQ,bMQ)
cs.push("pages/paper/index.wxml:view:38:8")
var cUQ=_n('view')
_rz(z,cUQ,'class',108,e,s,gg)
var oVQ=_oz(z,109,e,s,gg)
_(cUQ,oVQ)
cs.pop()
_(eLQ,cUQ)
cs.push("pages/paper/index.wxml:view:39:8")
var lWQ=_n('view')
_rz(z,lWQ,'class',110,e,s,gg)
var aXQ=_oz(z,111,e,s,gg)
_(lWQ,aXQ)
cs.pop()
_(eLQ,lWQ)
cs.push("pages/paper/index.wxml:view:40:8")
var tYQ=_n('view')
_rz(z,tYQ,'class',112,e,s,gg)
cs.push("pages/paper/index.wxml:text:40:38")
var eZQ=_n('text')
_rz(z,eZQ,'class',113,e,s,gg)
var b1Q=_oz(z,114,e,s,gg)
_(eZQ,b1Q)
cs.pop()
_(tYQ,eZQ)
cs.push("pages/paper/index.wxml:text:40:77")
var o2Q=_n('text')
_rz(z,o2Q,'class',115,e,s,gg)
var x3Q=_oz(z,116,e,s,gg)
_(o2Q,x3Q)
cs.pop()
_(tYQ,o2Q)
cs.push("pages/paper/index.wxml:text:40:122")
var o4Q=_n('text')
_rz(z,o4Q,'class',117,e,s,gg)
var f5Q=_oz(z,118,e,s,gg)
_(o4Q,f5Q)
cs.pop()
_(tYQ,o4Q)
cs.pop()
_(eLQ,tYQ)
cs.push("pages/paper/index.wxml:view:41:8")
var c6Q=_n('view')
_rz(z,c6Q,'class',119,e,s,gg)
cs.push("pages/paper/index.wxml:view:42:10")
var h7Q=_n('view')
_rz(z,h7Q,'class',120,e,s,gg)
cs.push("pages/paper/index.wxml:view:42:36")
var o8Q=_n('view')
_rz(z,o8Q,'class',121,e,s,gg)
var c9Q=_oz(z,122,e,s,gg)
_(o8Q,c9Q)
cs.pop()
_(h7Q,o8Q)
cs.push("pages/paper/index.wxml:view:42:75")
var o0Q=_n('view')
_rz(z,o0Q,'class',123,e,s,gg)
var lAR=_oz(z,124,e,s,gg)
_(o0Q,lAR)
cs.pop()
_(h7Q,o0Q)
cs.pop()
_(c6Q,h7Q)
cs.push("pages/paper/index.wxml:view:43:10")
var aBR=_n('view')
_rz(z,aBR,'class',125,e,s,gg)
cs.push("pages/paper/index.wxml:view:43:36")
var tCR=_n('view')
_rz(z,tCR,'class',126,e,s,gg)
var eDR=_oz(z,127,e,s,gg)
_(tCR,eDR)
cs.pop()
_(aBR,tCR)
cs.push("pages/paper/index.wxml:view:43:75")
var bER=_n('view')
_rz(z,bER,'class',128,e,s,gg)
var oFR=_oz(z,129,e,s,gg)
_(bER,oFR)
cs.pop()
_(aBR,bER)
cs.pop()
_(c6Q,aBR)
cs.push("pages/paper/index.wxml:view:44:10")
var xGR=_n('view')
_rz(z,xGR,'class',130,e,s,gg)
cs.push("pages/paper/index.wxml:view:44:42")
var oHR=_n('view')
_rz(z,oHR,'class',131,e,s,gg)
var fIR=_oz(z,132,e,s,gg)
_(oHR,fIR)
cs.pop()
_(xGR,oHR)
cs.push("pages/paper/index.wxml:view:44:81")
var cJR=_n('view')
_rz(z,cJR,'class',133,e,s,gg)
var hKR=_oz(z,134,e,s,gg)
_(cJR,hKR)
cs.pop()
_(xGR,cJR)
cs.pop()
_(c6Q,xGR)
cs.pop()
_(eLQ,c6Q)
cs.push("pages/paper/index.wxml:view:46:8")
var oLR=_n('view')
_rz(z,oLR,'class',135,e,s,gg)
cs.push("pages/paper/index.wxml:view:47:10")
var cMR=_mz(z,'view',['bindtap',136,'class',1,'data-v',2],[],e,s,gg)
var oNR=_oz(z,139,e,s,gg)
_(cMR,oNR)
cs.pop()
_(oLR,cMR)
cs.push("pages/paper/index.wxml:view:48:10")
var lOR=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],e,s,gg)
var aPR=_oz(z,143,e,s,gg)
_(lOR,aPR)
cs.pop()
_(oLR,lOR)
cs.push("pages/paper/index.wxml:view:49:10")
var tQR=_mz(z,'view',['bindtap',144,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:49:55")
var eRR=_mz(z,'image',['class',146,'src',1],[],e,s,gg)
cs.pop()
_(tQR,eRR)
var bSR=_oz(z,148,e,s,gg)
_(tQR,bSR)
cs.pop()
_(oLR,tQR)
cs.pop()
_(eLQ,oLR)
cs.push("pages/paper/index.wxml:view:51:8")
var oTR=_n('view')
_rz(z,oTR,'class',149,e,s,gg)
cs.push("pages/paper/index.wxml:view:51:46")
var xUR=_n('view')
_rz(z,xUR,'class',150,e,s,gg)
cs.pop()
_(oTR,xUR)
var oVR=_oz(z,151,e,s,gg)
_(oTR,oVR)
cs.pop()
_(eLQ,oTR)
cs.push("pages/paper/index.wxml:view:52:8")
var fWR=_mz(z,'view',['bindtap',152,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:52:60")
var cXR=_n('text')
var hYR=_oz(z,154,e,s,gg)
_(cXR,hYR)
cs.pop()
_(fWR,cXR)
cs.push("pages/paper/index.wxml:text:52:85")
var oZR=_n('text')
_rz(z,oZR,'class',155,e,s,gg)
var c1R=_oz(z,156,e,s,gg)
_(oZR,c1R)
cs.pop()
_(fWR,oZR)
cs.pop()
_(eLQ,fWR)
cs.push("pages/paper/index.wxml:view:53:8")
var o2R=_mz(z,'view',['bindtap',157,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:54:10")
var l3R=_n('view')
_rz(z,l3R,'class',159,e,s,gg)
cs.push("pages/paper/index.wxml:view:54:32")
var a4R=_n('view')
_rz(z,a4R,'class',160,e,s,gg)
cs.pop()
_(l3R,a4R)
cs.push("pages/paper/index.wxml:text:54:141")
var t5R=_n('text')
_rz(z,t5R,'class',161,e,s,gg)
var e6R=_oz(z,162,e,s,gg)
_(t5R,e6R)
cs.pop()
_(l3R,t5R)
cs.pop()
_(o2R,l3R)
cs.push("pages/paper/index.wxml:view:55:10")
var b7R=_n('view')
_rz(z,b7R,'class',163,e,s,gg)
cs.push("pages/paper/index.wxml:text:55:32")
var o8R=_n('text')
_rz(z,o8R,'class',164,e,s,gg)
var x9R=_oz(z,165,e,s,gg)
_(o8R,x9R)
cs.pop()
_(b7R,o8R)
cs.push("pages/paper/index.wxml:text:55:229")
var o0R=_n('text')
_rz(z,o0R,'class',166,e,s,gg)
var fAS=_oz(z,167,e,s,gg)
_(o0R,fAS)
cs.pop()
_(b7R,o0R)
cs.pop()
_(o2R,b7R)
cs.pop()
_(eLQ,o2R)
cs.pop()
_(f1N,eLQ)
var tKQ=_v()
_(f1N,tKQ)
if(_oz(z,168,e,s,gg)){tKQ.wxVkey=1
cs.push("pages/paper/index.wxml:view:58:6")
cs.push("pages/paper/index.wxml:view:58:6")
var cBS=_n('view')
_rz(z,cBS,'class',169,e,s,gg)
var hCS=_oz(z,170,e,s,gg)
_(cBS,hCS)
cs.push("pages/paper/index.wxml:text:58:53")
var oDS=_mz(z,'text',['bindtap',171,'class',1,'data-v',2],[],e,s,gg)
var cES=_oz(z,174,e,s,gg)
_(oDS,cES)
cs.pop()
_(cBS,oDS)
cs.pop()
_(tKQ,cBS)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:59:6")
var oFS=_n('view')
_rz(z,oFS,'class',175,e,s,gg)
cs.push("pages/paper/index.wxml:view:60:8")
var aHS=_n('view')
_rz(z,aHS,'class',176,e,s,gg)
var tIS=_v()
_(aHS,tIS)
cs.push("pages/paper/index.wxml:view:60:32")
var eJS=function(oLS,bKS,xMS,gg){
cs.push("pages/paper/index.wxml:view:60:32")
var fOS=_mz(z,'view',['bindtap',179,'class',1,'data-v',2],[],oLS,bKS,gg)
var hQS=_oz(z,182,oLS,bKS,gg)
_(fOS,hQS)
var cPS=_v()
_(fOS,cPS)
if(_oz(z,183,oLS,bKS,gg)){cPS.wxVkey=1
cs.push("pages/paper/index.wxml:text:60:164")
cs.push("pages/paper/index.wxml:text:60:164")
var oRS=_n('text')
_rz(z,oRS,'class',184,oLS,bKS,gg)
var cSS=_oz(z,185,oLS,bKS,gg)
_(oRS,cSS)
cs.pop()
_(cPS,oRS)
cs.pop()
}
cPS.wxXCkey=1
cs.pop()
_(xMS,fOS)
return xMS
}
_wp('pages/paper/index.wxml:view:60:32: wx:key="0" does not look like a valid key name.')
tIS.wxXCkey=2
_2z(z,177,eJS,e,s,gg,tIS,'item','index','0')
cs.pop()
cs.pop()
_(oFS,aHS)
var lGS=_v()
_(oFS,lGS)
if(_oz(z,186,e,s,gg)){lGS.wxVkey=1
cs.push("pages/paper/index.wxml:block:61:8")
var oTS=_v()
_(lGS,oTS)
if(_oz(z,187,e,s,gg)){oTS.wxVkey=1
cs.push("pages/paper/index.wxml:view:62:10")
cs.push("pages/paper/index.wxml:view:62:10")
var lUS=_n('view')
_rz(z,lUS,'class',188,e,s,gg)
cs.push("pages/paper/index.wxml:view:63:12")
var aVS=_n('view')
_rz(z,aVS,'class',189,e,s,gg)
var tWS=_oz(z,190,e,s,gg)
_(aVS,tWS)
cs.pop()
_(lUS,aVS)
cs.push("pages/paper/index.wxml:view:64:12")
var eXS=_n('view')
var bYS=_oz(z,191,e,s,gg)
_(eXS,bYS)
cs.pop()
_(lUS,eXS)
cs.push("pages/paper/index.wxml:view:65:12")
var oZS=_mz(z,'view',['bindtap',192,'class',1],[],e,s,gg)
var x1S=_oz(z,194,e,s,gg)
_(oZS,x1S)
cs.pop()
_(lUS,oZS)
cs.pop()
_(oTS,lUS)
cs.pop()
}
else{oTS.wxVkey=2
cs.push("pages/paper/index.wxml:block:67:10")
cs.push("pages/paper/index.wxml:view:68:12")
var o2S=_n('view')
_rz(z,o2S,'class',195,e,s,gg)
cs.push("pages/paper/index.wxml:view:68:46")
var f3S=_n('view')
_rz(z,f3S,'class',196,e,s,gg)
var c4S=_oz(z,197,e,s,gg)
_(f3S,c4S)
cs.pop()
_(o2S,f3S)
cs.push("pages/paper/index.wxml:view:68:87")
var h5S=_n('view')
_rz(z,h5S,'class',198,e,s,gg)
var o6S=_oz(z,199,e,s,gg)
_(h5S,o6S)
cs.pop()
_(o2S,h5S)
cs.push("pages/paper/index.wxml:view:68:138")
var c7S=_n('view')
_rz(z,c7S,'class',200,e,s,gg)
var o8S=_oz(z,201,e,s,gg)
_(c7S,o8S)
cs.pop()
_(o2S,c7S)
cs.pop()
_(oTS,o2S)
var l9S=_v()
_(oTS,l9S)
cs.push("pages/paper/index.wxml:view:69:12")
var a0S=function(eBT,tAT,bCT,gg){
cs.push("pages/paper/index.wxml:view:69:12")
var xET=_mz(z,'view',['bindtap',204,'class',1,'data-v',2],[],eBT,tAT,gg)
cs.push("pages/paper/index.wxml:view:70:14")
var oFT=_n('view')
_rz(z,oFT,'class',207,eBT,tAT,gg)
cs.push("pages/paper/index.wxml:view:70:32")
var fGT=_n('view')
_rz(z,fGT,'class',208,eBT,tAT,gg)
cs.push("pages/paper/index.wxml:view:70:51")
var cHT=_n('view')
_rz(z,cHT,'class',209,eBT,tAT,gg)
var hIT=_oz(z,210,eBT,tAT,gg)
_(cHT,hIT)
cs.pop()
_(fGT,cHT)
cs.push("pages/paper/index.wxml:view:70:96")
var oJT=_n('view')
_rz(z,oJT,'class',211,eBT,tAT,gg)
var cKT=_oz(z,212,eBT,tAT,gg)
_(oJT,cKT)
cs.pop()
_(fGT,oJT)
cs.pop()
_(oFT,fGT)
cs.push("pages/paper/index.wxml:view:71:16")
var oLT=_n('view')
_rz(z,oLT,'class',213,eBT,tAT,gg)
cs.push("pages/paper/index.wxml:view:71:49")
var lMT=_n('view')
var aNT=_oz(z,214,eBT,tAT,gg)
_(lMT,aNT)
cs.pop()
_(oLT,lMT)
cs.push("pages/paper/index.wxml:view:71:75")
var tOT=_n('view')
_rz(z,tOT,'class',215,eBT,tAT,gg)
var ePT=_oz(z,216,eBT,tAT,gg)
_(tOT,ePT)
cs.pop()
_(oLT,tOT)
cs.pop()
_(oFT,oLT)
cs.push("pages/paper/index.wxml:view:72:16")
var bQT=_n('view')
_rz(z,bQT,'class',217,eBT,tAT,gg)
cs.push("pages/paper/index.wxml:view:72:49")
var oRT=_n('view')
var xST=_oz(z,218,eBT,tAT,gg)
_(oRT,xST)
cs.pop()
_(bQT,oRT)
cs.push("pages/paper/index.wxml:view:72:76")
var oTT=_n('view')
_rz(z,oTT,'class',219,eBT,tAT,gg)
var fUT=_oz(z,220,eBT,tAT,gg)
_(oTT,fUT)
cs.pop()
_(bQT,oTT)
cs.pop()
_(oFT,bQT)
cs.pop()
_(xET,oFT)
cs.push("pages/paper/index.wxml:view:74:14")
var cVT=_n('view')
_rz(z,cVT,'class',221,eBT,tAT,gg)
cs.push("pages/paper/index.wxml:view:74:43")
var hWT=_n('view')
_rz(z,hWT,'class',222,eBT,tAT,gg)
var oXT=_oz(z,223,eBT,tAT,gg)
_(hWT,oXT)
cs.pop()
_(cVT,hWT)
cs.push("pages/paper/index.wxml:view:74:87")
var cYT=_n('view')
var oZT=_oz(z,224,eBT,tAT,gg)
_(cYT,oZT)
cs.pop()
_(cVT,cYT)
cs.pop()
_(xET,cVT)
cs.pop()
_(bCT,xET)
return bCT
}
l9S.wxXCkey=2
_2z(z,202,a0S,e,s,gg,l9S,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:76:12")
var l1T=_n('view')
_rz(z,l1T,'class',225,e,s,gg)
var a2T=_oz(z,226,e,s,gg)
_(l1T,a2T)
cs.pop()
_(oTS,l1T)
cs.pop()
}
oTS.wxXCkey=1
cs.pop()
}
else{lGS.wxVkey=2
cs.push("pages/paper/index.wxml:block:79:8")
var t3T=_v()
_(lGS,t3T)
if(_oz(z,227,e,s,gg)){t3T.wxVkey=1
cs.push("pages/paper/index.wxml:view:80:10")
cs.push("pages/paper/index.wxml:view:80:10")
var b5T=_n('view')
_rz(z,b5T,'class',228,e,s,gg)
var o6T=_oz(z,229,e,s,gg)
_(b5T,o6T)
cs.pop()
_(t3T,b5T)
cs.pop()
}
var x7T=_v()
_(lGS,x7T)
cs.push("pages/paper/index.wxml:view:81:10")
var o8T=function(c0T,f9T,hAU,gg){
cs.push("pages/paper/index.wxml:view:81:10")
var cCU=_n('view')
_rz(z,cCU,'class',232,c0T,f9T,gg)
cs.push("pages/paper/index.wxml:view:82:12")
var tGU=_n('view')
_rz(z,tGU,'class',233,c0T,f9T,gg)
cs.push("pages/paper/index.wxml:view:82:34")
var eHU=_n('view')
_rz(z,eHU,'class',234,c0T,f9T,gg)
cs.push("pages/paper/index.wxml:text:82:56")
var bIU=_n('text')
_rz(z,bIU,'class',235,c0T,f9T,gg)
var oJU=_oz(z,236,c0T,f9T,gg)
_(bIU,oJU)
cs.pop()
_(eHU,bIU)
cs.push("pages/paper/index.wxml:text:82:110")
var xKU=_n('text')
_rz(z,xKU,'class',237,c0T,f9T,gg)
var oLU=_oz(z,238,c0T,f9T,gg)
_(xKU,oLU)
cs.pop()
_(eHU,xKU)
cs.pop()
_(tGU,eHU)
cs.push("pages/paper/index.wxml:view:82:157")
var fMU=_n('view')
_rz(z,fMU,'class',239,c0T,f9T,gg)
var cNU=_oz(z,240,c0T,f9T,gg)
_(fMU,cNU)
cs.pop()
_(tGU,fMU)
cs.pop()
_(cCU,tGU)
cs.push("pages/paper/index.wxml:view:83:12")
var hOU=_n('view')
_rz(z,hOU,'class',241,c0T,f9T,gg)
cs.push("pages/paper/index.wxml:view:83:46")
var oPU=_n('view')
var cQU=_oz(z,242,c0T,f9T,gg)
_(oPU,cQU)
cs.pop()
_(hOU,oPU)
cs.push("pages/paper/index.wxml:view:83:91")
var oRU=_n('view')
var lSU=_oz(z,243,c0T,f9T,gg)
_(oRU,lSU)
cs.pop()
_(hOU,oRU)
cs.pop()
_(cCU,hOU)
var oDU=_v()
_(cCU,oDU)
if(_oz(z,244,c0T,f9T,gg)){oDU.wxVkey=1
cs.push("pages/paper/index.wxml:view:84:12")
cs.push("pages/paper/index.wxml:view:84:12")
var aTU=_n('view')
_rz(z,aTU,'class',245,c0T,f9T,gg)
var tUU=_oz(z,246,c0T,f9T,gg)
_(aTU,tUU)
cs.pop()
_(oDU,aTU)
cs.pop()
}
var lEU=_v()
_(cCU,lEU)
if(_oz(z,247,c0T,f9T,gg)){lEU.wxVkey=1
cs.push("pages/paper/index.wxml:view:85:12")
cs.push("pages/paper/index.wxml:view:85:12")
var eVU=_n('view')
_rz(z,eVU,'class',248,c0T,f9T,gg)
var bWU=_oz(z,249,c0T,f9T,gg)
_(eVU,bWU)
cs.pop()
_(lEU,eVU)
cs.pop()
}
var aFU=_v()
_(cCU,aFU)
if(_oz(z,250,c0T,f9T,gg)){aFU.wxVkey=1
cs.push("pages/paper/index.wxml:view:86:12")
cs.push("pages/paper/index.wxml:view:86:12")
var oXU=_n('view')
_rz(z,oXU,'class',251,c0T,f9T,gg)
var xYU=_oz(z,252,c0T,f9T,gg)
_(oXU,xYU)
cs.pop()
_(aFU,oXU)
cs.pop()
}
oDU.wxXCkey=1
lEU.wxXCkey=1
aFU.wxXCkey=1
cs.pop()
_(hAU,cCU)
return hAU
}
x7T.wxXCkey=2
_2z(z,230,o8T,e,s,gg,x7T,'item','index','id')
cs.pop()
var e4T=_v()
_(lGS,e4T)
if(_oz(z,253,e,s,gg)){e4T.wxVkey=1
cs.push("pages/paper/index.wxml:view:88:10")
cs.push("pages/paper/index.wxml:view:88:10")
var oZU=_mz(z,'view',['bindtap',254,'class',1],[],e,s,gg)
var f1U=_oz(z,256,e,s,gg)
_(oZU,f1U)
cs.pop()
_(e4T,oZU)
cs.pop()
}
t3T.wxXCkey=1
e4T.wxXCkey=1
cs.pop()
}
lGS.wxXCkey=1
cs.pop()
_(f1N,oFS)
cs.push("pages/paper/index.wxml:view:91:6")
var c2U=_n('view')
_rz(z,c2U,'class',257,e,s,gg)
cs.push("pages/paper/index.wxml:view:92:8")
var o4U=_mz(z,'view',['bindtap',258,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:92:55")
var c5U=_n('view')
_rz(z,c5U,'class',260,e,s,gg)
var o6U=_oz(z,261,e,s,gg)
_(c5U,o6U)
cs.pop()
_(o4U,c5U)
cs.push("pages/paper/index.wxml:view:92:106")
var l7U=_n('view')
_rz(z,l7U,'class',262,e,s,gg)
var a8U=_oz(z,263,e,s,gg)
_(l7U,a8U)
cs.pop()
_(o4U,l7U)
cs.pop()
_(c2U,o4U)
var h3U=_v()
_(c2U,h3U)
if(_oz(z,264,e,s,gg)){h3U.wxVkey=1
cs.push("pages/paper/index.wxml:view:93:8")
cs.push("pages/paper/index.wxml:view:93:8")
var t9U=_n('view')
_rz(z,t9U,'class',265,e,s,gg)
cs.push("pages/paper/index.wxml:view:94:10")
var e0U=_n('view')
_rz(z,e0U,'class',266,e,s,gg)
cs.push("pages/paper/index.wxml:text:94:32")
var bAV=_n('text')
var oBV=_oz(z,267,e,s,gg)
_(bAV,oBV)
cs.pop()
_(e0U,bAV)
cs.push("pages/paper/index.wxml:text:94:57")
var xCV=_n('text')
_rz(z,xCV,'class',268,e,s,gg)
var oDV=_oz(z,269,e,s,gg)
_(xCV,oDV)
cs.pop()
_(e0U,xCV)
cs.pop()
_(t9U,e0U)
cs.push("pages/paper/index.wxml:view:95:10")
var fEV=_n('view')
_rz(z,fEV,'class',270,e,s,gg)
cs.push("pages/paper/index.wxml:text:95:32")
var cFV=_n('text')
var hGV=_oz(z,271,e,s,gg)
_(cFV,hGV)
cs.pop()
_(fEV,cFV)
cs.push("pages/paper/index.wxml:text:95:57")
var oHV=_n('text')
_rz(z,oHV,'class',272,e,s,gg)
var cIV=_oz(z,273,e,s,gg)
_(oHV,cIV)
cs.pop()
_(fEV,oHV)
cs.pop()
_(t9U,fEV)
cs.push("pages/paper/index.wxml:view:96:10")
var oJV=_n('view')
_rz(z,oJV,'class',274,e,s,gg)
cs.push("pages/paper/index.wxml:text:96:32")
var lKV=_n('text')
var aLV=_oz(z,275,e,s,gg)
_(lKV,aLV)
cs.pop()
_(oJV,lKV)
cs.push("pages/paper/index.wxml:text:96:60")
var tMV=_n('text')
_rz(z,tMV,'class',276,e,s,gg)
var eNV=_oz(z,277,e,s,gg)
_(tMV,eNV)
cs.pop()
_(oJV,tMV)
cs.pop()
_(t9U,oJV)
cs.push("pages/paper/index.wxml:view:97:10")
var bOV=_n('view')
_rz(z,bOV,'class',278,e,s,gg)
cs.push("pages/paper/index.wxml:text:97:32")
var oPV=_n('text')
var xQV=_oz(z,279,e,s,gg)
_(oPV,xQV)
cs.pop()
_(bOV,oPV)
cs.push("pages/paper/index.wxml:text:97:72")
var oRV=_n('text')
_rz(z,oRV,'class',280,e,s,gg)
var fSV=_oz(z,281,e,s,gg)
_(oRV,fSV)
cs.pop()
_(bOV,oRV)
cs.pop()
_(t9U,bOV)
cs.push("pages/paper/index.wxml:view:98:10")
var cTV=_n('view')
_rz(z,cTV,'class',282,e,s,gg)
cs.push("pages/paper/index.wxml:text:98:32")
var hUV=_n('text')
var oVV=_oz(z,283,e,s,gg)
_(hUV,oVV)
cs.pop()
_(cTV,hUV)
cs.push("pages/paper/index.wxml:text:98:75")
var cWV=_n('text')
_rz(z,cWV,'class',284,e,s,gg)
var oXV=_oz(z,285,e,s,gg)
_(cWV,oXV)
cs.pop()
_(cTV,cWV)
cs.pop()
_(t9U,cTV)
cs.push("pages/paper/index.wxml:view:99:10")
var lYV=_n('view')
_rz(z,lYV,'class',286,e,s,gg)
var aZV=_oz(z,287,e,s,gg)
_(lYV,aZV)
cs.pop()
_(t9U,lYV)
cs.pop()
_(h3U,t9U)
cs.pop()
}
h3U.wxXCkey=1
cs.pop()
_(f1N,c2U)
cs.push("pages/paper/index.wxml:view:102:6")
var t1V=_n('view')
_rz(z,t1V,'class',288,e,s,gg)
var e2V=_oz(z,289,e,s,gg)
_(t1V,e2V)
cs.pop()
_(f1N,t1V)
tKQ.wxXCkey=1
cs.pop()
}
else if(_oz(z,290,e,s,gg)){f1N.wxVkey=4
cs.push("pages/paper/index.wxml:block:104:4")
cs.push("pages/paper/index.wxml:view:105:6")
var b3V=_n('view')
_rz(z,b3V,'class',291,e,s,gg)
cs.push("pages/paper/index.wxml:view:106:8")
var o4V=_n('view')
_rz(z,o4V,'class',292,e,s,gg)
cs.push("pages/paper/index.wxml:input:106:30")
var o6V=_mz(z,'input',['bindinput',293,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'value',5],[],e,s,gg)
cs.pop()
_(o4V,o6V)
var x5V=_v()
_(o4V,x5V)
if(_oz(z,299,e,s,gg)){x5V.wxVkey=1
cs.push("pages/paper/index.wxml:view:106:195")
cs.push("pages/paper/index.wxml:view:106:195")
var f7V=_mz(z,'view',['bindtap',300,'class',1],[],e,s,gg)
var c8V=_oz(z,302,e,s,gg)
_(f7V,c8V)
cs.pop()
_(x5V,f7V)
cs.pop()
}
x5V.wxXCkey=1
cs.pop()
_(b3V,o4V)
cs.push("pages/paper/index.wxml:view:107:8")
var h9V=_n('view')
_rz(z,h9V,'class',303,e,s,gg)
var o0V=_v()
_(h9V,o0V)
cs.push("pages/paper/index.wxml:view:107:36")
var cAW=function(lCW,oBW,aDW,gg){
cs.push("pages/paper/index.wxml:view:107:36")
var eFW=_mz(z,'view',['bindtap',306,'class',1,'data-v',2],[],lCW,oBW,gg)
var bGW=_oz(z,309,lCW,oBW,gg)
_(eFW,bGW)
cs.pop()
_(aDW,eFW)
return aDW
}
_wp('pages/paper/index.wxml:view:107:36: wx:key="0" does not look like a valid key name.')
o0V.wxXCkey=2
_2z(z,304,cAW,e,s,gg,o0V,'item','index','0')
cs.pop()
cs.pop()
_(b3V,h9V)
cs.pop()
_(f1N,b3V)
cs.push("pages/paper/index.wxml:view:109:6")
var oHW=_n('view')
_rz(z,oHW,'class',310,e,s,gg)
var xIW=_v()
_(oHW,xIW)
if(_oz(z,311,e,s,gg)){xIW.wxVkey=1
cs.push("pages/paper/index.wxml:view:110:8")
cs.push("pages/paper/index.wxml:view:110:8")
var cLW=_mz(z,'view',['bindtap',312,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:110:64")
var hMW=_n('view')
_rz(z,hMW,'class',314,e,s,gg)
var oNW=_oz(z,315,e,s,gg)
_(hMW,oNW)
cs.pop()
_(cLW,hMW)
cs.push("pages/paper/index.wxml:image:110:158")
var cOW=_mz(z,'image',['class',316,'src',1],[],e,s,gg)
cs.pop()
_(cLW,cOW)
cs.pop()
_(xIW,cLW)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:111:8")
var oPW=_n('view')
_rz(z,oPW,'class',318,e,s,gg)
cs.push("pages/paper/index.wxml:view:111:42")
var lQW=_n('view')
_rz(z,lQW,'class',319,e,s,gg)
var aRW=_oz(z,320,e,s,gg)
_(lQW,aRW)
cs.pop()
_(oPW,lQW)
cs.push("pages/paper/index.wxml:view:111:87")
var tSW=_n('view')
_rz(z,tSW,'class',321,e,s,gg)
var eTW=_oz(z,322,e,s,gg)
_(tSW,eTW)
cs.pop()
_(oPW,tSW)
cs.push("pages/paper/index.wxml:view:111:131")
var bUW=_n('view')
_rz(z,bUW,'class',323,e,s,gg)
var oVW=_oz(z,324,e,s,gg)
_(bUW,oVW)
cs.pop()
_(oPW,bUW)
cs.pop()
_(oHW,oPW)
var xWW=_v()
_(oHW,xWW)
cs.push("pages/paper/index.wxml:view:112:8")
var oXW=function(cZW,fYW,h1W,gg){
cs.push("pages/paper/index.wxml:view:112:8")
var c3W=_mz(z,'view',['bindtap',327,'class',1,'data-v',2],[],cZW,fYW,gg)
cs.push("pages/paper/index.wxml:view:113:10")
var o4W=_n('view')
_rz(z,o4W,'class',330,cZW,fYW,gg)
cs.push("pages/paper/index.wxml:view:113:29")
var l5W=_n('view')
_rz(z,l5W,'class',331,cZW,fYW,gg)
cs.push("pages/paper/index.wxml:text:113:51")
var a6W=_n('text')
_rz(z,a6W,'class',332,cZW,fYW,gg)
var t7W=_oz(z,333,cZW,fYW,gg)
_(a6W,t7W)
cs.pop()
_(l5W,a6W)
cs.push("pages/paper/index.wxml:text:113:108")
var e8W=_n('text')
_rz(z,e8W,'class',334,cZW,fYW,gg)
var b9W=_oz(z,335,cZW,fYW,gg)
_(e8W,b9W)
cs.pop()
_(l5W,e8W)
cs.push("pages/paper/index.wxml:text:113:153")
var o0W=_n('text')
_rz(z,o0W,'class',336,cZW,fYW,gg)
var xAX=_oz(z,337,cZW,fYW,gg)
_(o0W,xAX)
cs.pop()
_(l5W,o0W)
cs.pop()
_(o4W,l5W)
cs.push("pages/paper/index.wxml:view:114:10")
var oBX=_n('view')
_rz(z,oBX,'class',338,cZW,fYW,gg)
var fCX=_oz(z,339,cZW,fYW,gg)
_(oBX,fCX)
cs.pop()
_(o4W,oBX)
cs.pop()
_(c3W,o4W)
cs.push("pages/paper/index.wxml:view:115:10")
var cDX=_n('view')
_rz(z,cDX,'class',340,cZW,fYW,gg)
var hEX=_oz(z,341,cZW,fYW,gg)
_(cDX,hEX)
cs.push("pages/paper/index.wxml:view:115:53")
var oFX=_n('view')
_rz(z,oFX,'class',342,cZW,fYW,gg)
var cGX=_oz(z,343,cZW,fYW,gg)
_(oFX,cGX)
cs.pop()
_(cDX,oFX)
cs.pop()
_(c3W,cDX)
cs.push("pages/paper/index.wxml:view:116:10")
var oHX=_n('view')
_rz(z,oHX,'class',344,cZW,fYW,gg)
var lIX=_oz(z,345,cZW,fYW,gg)
_(oHX,lIX)
cs.pop()
_(c3W,oHX)
cs.pop()
_(h1W,c3W)
return h1W
}
xWW.wxXCkey=2
_2z(z,325,oXW,e,s,gg,xWW,'item','index','symbol')
cs.pop()
var oJW=_v()
_(oHW,oJW)
if(_oz(z,346,e,s,gg)){oJW.wxVkey=1
cs.push("pages/paper/index.wxml:view:118:8")
cs.push("pages/paper/index.wxml:view:118:8")
var aJX=_mz(z,'view',['bindtap',347,'class',1],[],e,s,gg)
var tKX=_oz(z,349,e,s,gg)
_(aJX,tKX)
cs.pop()
_(oJW,aJX)
cs.pop()
}
var fKW=_v()
_(oHW,fKW)
if(_oz(z,350,e,s,gg)){fKW.wxVkey=1
cs.push("pages/paper/index.wxml:view:119:8")
cs.push("pages/paper/index.wxml:view:119:8")
var eLX=_n('view')
_rz(z,eLX,'class',351,e,s,gg)
var oNX=_oz(z,352,e,s,gg)
_(eLX,oNX)
var bMX=_v()
_(eLX,bMX)
if(_oz(z,353,e,s,gg)){bMX.wxVkey=1
cs.push("pages/paper/index.wxml:view:119:144")
cs.push("pages/paper/index.wxml:view:119:144")
var xOX=_mz(z,'view',['bindtap',354,'class',1,'data-v',2],[],e,s,gg)
var oPX=_oz(z,357,e,s,gg)
_(xOX,oPX)
cs.pop()
_(bMX,xOX)
cs.pop()
}
bMX.wxXCkey=1
cs.pop()
_(fKW,eLX)
cs.pop()
}
xIW.wxXCkey=1
oJW.wxXCkey=1
fKW.wxXCkey=1
cs.pop()
_(f1N,oHW)
cs.push("pages/paper/index.wxml:view:121:6")
var fQX=_n('view')
_rz(z,fQX,'class',358,e,s,gg)
var cRX=_oz(z,359,e,s,gg)
_(fQX,cRX)
cs.pop()
_(f1N,fQX)
cs.pop()
}
else if(_oz(z,360,e,s,gg)){f1N.wxVkey=5
cs.push("pages/paper/index.wxml:block:123:4")
cs.push("pages/paper/index.wxml:view:124:6")
var hSX=_n('view')
_rz(z,hSX,'class',361,e,s,gg)
cs.push("pages/paper/index.wxml:view:125:8")
var cUX=_mz(z,'view',['bindtap',362,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:126:10")
var oVX=_n('view')
_rz(z,oVX,'class',364,e,s,gg)
cs.push("pages/paper/index.wxml:view:127:12")
var lWX=_n('view')
_rz(z,lWX,'class',365,e,s,gg)
cs.push("pages/paper/index.wxml:view:127:34")
var aXX=_n('view')
_rz(z,aXX,'class',366,e,s,gg)
var tYX=_oz(z,367,e,s,gg)
_(aXX,tYX)
cs.pop()
_(lWX,aXX)
cs.push("pages/paper/index.wxml:view:127:85")
var eZX=_n('view')
_rz(z,eZX,'class',368,e,s,gg)
var b1X=_oz(z,369,e,s,gg)
_(eZX,b1X)
cs.pop()
_(lWX,eZX)
cs.push("pages/paper/index.wxml:view:127:127")
var o2X=_n('view')
_rz(z,o2X,'class',370,e,s,gg)
var x3X=_oz(z,371,e,s,gg)
_(o2X,x3X)
cs.pop()
_(lWX,o2X)
cs.pop()
_(oVX,lWX)
cs.push("pages/paper/index.wxml:view:128:12")
var o4X=_n('view')
_rz(z,o4X,'class',372,e,s,gg)
var f5X=_oz(z,373,e,s,gg)
_(o4X,f5X)
cs.pop()
_(oVX,o4X)
cs.push("pages/paper/index.wxml:view:129:12")
var c6X=_n('view')
_rz(z,c6X,'class',374,e,s,gg)
cs.push("pages/paper/index.wxml:view:129:41")
var h7X=_n('view')
_rz(z,h7X,'class',375,e,s,gg)
var o8X=_oz(z,376,e,s,gg)
_(h7X,o8X)
cs.pop()
_(c6X,h7X)
cs.push("pages/paper/index.wxml:text:129:79")
var c9X=_n('text')
_rz(z,c9X,'class',377,e,s,gg)
var o0X=_oz(z,378,e,s,gg)
_(c9X,o0X)
cs.pop()
_(c6X,c9X)
cs.pop()
_(oVX,c6X)
cs.pop()
_(cUX,oVX)
cs.push("pages/paper/index.wxml:view:131:10")
var lAY=_n('view')
_rz(z,lAY,'class',379,e,s,gg)
cs.push("pages/paper/index.wxml:view:131:41")
var aBY=_n('view')
_rz(z,aBY,'class',380,e,s,gg)
cs.pop()
_(lAY,aBY)
var tCY=_v()
_(lAY,tCY)
cs.push("pages/paper/index.wxml:view:131:67")
var eDY=function(oFY,bEY,xGY,gg){
cs.push("pages/paper/index.wxml:view:131:67")
var fIY=_mz(z,'view',['class',383,'style',1],[],oFY,bEY,gg)
cs.pop()
_(xGY,fIY)
return xGY
}
tCY.wxXCkey=2
_2z(z,381,eDY,e,s,gg,tCY,'item','index','index')
cs.pop()
cs.pop()
_(cUX,lAY)
cs.push("pages/paper/index.wxml:view:132:10")
var cJY=_n('view')
_rz(z,cJY,'class',385,e,s,gg)
var hKY=_oz(z,386,e,s,gg)
_(cJY,hKY)
cs.pop()
_(cUX,cJY)
cs.pop()
_(hSX,cUX)
cs.push("pages/paper/index.wxml:view:134:10")
var oLY=_n('view')
_rz(z,oLY,'class',387,e,s,gg)
cs.push("pages/paper/index.wxml:view:134:32")
var cMY=_n('view')
_rz(z,cMY,'class',388,e,s,gg)
var oNY=_oz(z,389,e,s,gg)
_(cMY,oNY)
cs.pop()
_(oLY,cMY)
cs.push("pages/paper/index.wxml:view:135:12")
var lOY=_mz(z,'view',['bindtap',390,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:136:14")
var aPY=_mz(z,'image',['class',392,'src',1],[],e,s,gg)
cs.pop()
_(lOY,aPY)
var tQY=_oz(z,394,e,s,gg)
_(lOY,tQY)
cs.pop()
_(oLY,lOY)
cs.pop()
_(hSX,oLY)
var oTX=_v()
_(hSX,oTX)
if(_oz(z,395,e,s,gg)){oTX.wxVkey=1
cs.push("pages/paper/index.wxml:view:139:8")
cs.push("pages/paper/index.wxml:view:139:8")
var eRY=_n('view')
_rz(z,eRY,'class',396,e,s,gg)
var bSY=_oz(z,397,e,s,gg)
_(eRY,bSY)
cs.pop()
_(oTX,eRY)
cs.pop()
}
oTX.wxXCkey=1
cs.pop()
_(f1N,hSX)
cs.push("pages/paper/index.wxml:view:141:6")
var oTY=_n('view')
_rz(z,oTY,'class',398,e,s,gg)
cs.push("pages/paper/index.wxml:view:142:8")
var oVY=_n('view')
_rz(z,oVY,'class',399,e,s,gg)
cs.push("pages/paper/index.wxml:view:143:10")
var fWY=_mz(z,'view',['bindtap',400,'class',1,'data-v',2],[],e,s,gg)
var cXY=_oz(z,403,e,s,gg)
_(fWY,cXY)
cs.pop()
_(oVY,fWY)
cs.push("pages/paper/index.wxml:view:144:10")
var hYY=_mz(z,'view',['bindtap',404,'class',1,'data-v',2],[],e,s,gg)
var oZY=_oz(z,407,e,s,gg)
_(hYY,oZY)
cs.pop()
_(oVY,hYY)
cs.pop()
_(oTY,oVY)
cs.push("pages/paper/index.wxml:view:146:8")
var c1Y=_n('view')
_rz(z,c1Y,'class',408,e,s,gg)
cs.push("pages/paper/index.wxml:view:146:36")
var o2Y=_n('view')
_rz(z,o2Y,'class',409,e,s,gg)
var l3Y=_oz(z,410,e,s,gg)
_(o2Y,l3Y)
cs.pop()
_(c1Y,o2Y)
cs.push("pages/paper/index.wxml:view:146:109")
var a4Y=_n('view')
_rz(z,a4Y,'class',411,e,s,gg)
var t5Y=_oz(z,412,e,s,gg)
_(a4Y,t5Y)
cs.pop()
_(c1Y,a4Y)
cs.pop()
_(oTY,c1Y)
cs.push("pages/paper/index.wxml:view:147:8")
var e6Y=_n('view')
_rz(z,e6Y,'class',413,e,s,gg)
cs.push("pages/paper/index.wxml:view:147:36")
var b7Y=_n('view')
_rz(z,b7Y,'class',414,e,s,gg)
var o8Y=_oz(z,415,e,s,gg)
_(b7Y,o8Y)
cs.pop()
_(e6Y,b7Y)
cs.push("pages/paper/index.wxml:view:147:91")
var x9Y=_n('view')
_rz(z,x9Y,'class',416,e,s,gg)
var o0Y=_oz(z,417,e,s,gg)
_(x9Y,o0Y)
cs.pop()
_(e6Y,x9Y)
cs.pop()
_(oTY,e6Y)
cs.push("pages/paper/index.wxml:view:148:8")
var fAZ=_n('view')
_rz(z,fAZ,'class',418,e,s,gg)
cs.push("pages/paper/index.wxml:view:148:36")
var cBZ=_n('view')
_rz(z,cBZ,'class',419,e,s,gg)
var hCZ=_oz(z,420,e,s,gg)
_(cBZ,hCZ)
cs.pop()
_(fAZ,cBZ)
cs.push("pages/paper/index.wxml:view:148:73")
var oDZ=_mz(z,'view',['bindtap',421,'class',1,'data-v',2],[],e,s,gg)
var cEZ=_oz(z,424,e,s,gg)
_(oDZ,cEZ)
cs.pop()
_(fAZ,oDZ)
cs.pop()
_(oTY,fAZ)
cs.push("pages/paper/index.wxml:view:149:8")
var oFZ=_n('view')
_rz(z,oFZ,'class',425,e,s,gg)
cs.push("pages/paper/index.wxml:view:150:10")
var lGZ=_mz(z,'view',['bindtap',426,'class',1,'data-v',2],[],e,s,gg)
var aHZ=_oz(z,429,e,s,gg)
_(lGZ,aHZ)
cs.pop()
_(oFZ,lGZ)
cs.push("pages/paper/index.wxml:input:151:10")
var tIZ=_mz(z,'input',['bindinput',430,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(oFZ,tIZ)
cs.push("pages/paper/index.wxml:view:152:10")
var eJZ=_mz(z,'view',['bindtap',437,'class',1,'data-v',2],[],e,s,gg)
var bKZ=_oz(z,440,e,s,gg)
_(eJZ,bKZ)
cs.pop()
_(oFZ,eJZ)
cs.pop()
_(oTY,oFZ)
cs.push("pages/paper/index.wxml:view:154:8")
var oLZ=_n('view')
_rz(z,oLZ,'class',441,e,s,gg)
var xMZ=_v()
_(oLZ,xMZ)
cs.push("pages/paper/index.wxml:view:154:32")
var oNZ=function(cPZ,fOZ,hQZ,gg){
cs.push("pages/paper/index.wxml:view:154:32")
var cSZ=_mz(z,'view',['bindtap',444,'class',1,'data-v',2],[],cPZ,fOZ,gg)
var oTZ=_oz(z,447,cPZ,fOZ,gg)
_(cSZ,oTZ)
cs.pop()
_(hQZ,cSZ)
return hQZ
}
xMZ.wxXCkey=2
_2z(z,442,oNZ,e,s,gg,xMZ,'item','index','*this')
cs.pop()
cs.pop()
_(oTY,oLZ)
var xUY=_v()
_(oTY,xUY)
if(_oz(z,448,e,s,gg)){xUY.wxVkey=1
cs.push("pages/paper/index.wxml:view:155:8")
cs.push("pages/paper/index.wxml:view:155:8")
var lUZ=_n('view')
_rz(z,lUZ,'class',449,e,s,gg)
var aVZ=_oz(z,450,e,s,gg)
_(lUZ,aVZ)
cs.pop()
_(xUY,lUZ)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:156:8")
var tWZ=_n('view')
_rz(z,tWZ,'class',451,e,s,gg)
cs.push("pages/paper/index.wxml:view:156:36")
var eXZ=_n('view')
_rz(z,eXZ,'class',452,e,s,gg)
var bYZ=_oz(z,453,e,s,gg)
_(eXZ,bYZ)
cs.pop()
_(tWZ,eXZ)
cs.push("pages/paper/index.wxml:view:156:75")
var oZZ=_n('view')
_rz(z,oZZ,'class',454,e,s,gg)
var x1Z=_oz(z,455,e,s,gg)
_(oZZ,x1Z)
cs.pop()
_(tWZ,oZZ)
cs.pop()
_(oTY,tWZ)
cs.push("pages/paper/index.wxml:view:157:8")
var o2Z=_n('view')
_rz(z,o2Z,'class',456,e,s,gg)
cs.push("pages/paper/index.wxml:text:157:36")
var f3Z=_n('text')
var c4Z=_oz(z,457,e,s,gg)
_(f3Z,c4Z)
cs.pop()
_(o2Z,f3Z)
cs.push("pages/paper/index.wxml:view:157:95")
var h5Z=_n('view')
_rz(z,h5Z,'class',458,e,s,gg)
var o6Z=_oz(z,459,e,s,gg)
_(h5Z,o6Z)
cs.pop()
_(o2Z,h5Z)
cs.pop()
_(oTY,o2Z)
xUY.wxXCkey=1
cs.pop()
_(f1N,oTY)
cs.push("pages/paper/index.wxml:view:159:6")
var c7Z=_n('view')
_rz(z,c7Z,'class',460,e,s,gg)
var o8Z=_oz(z,461,e,s,gg)
_(c7Z,o8Z)
cs.pop()
_(f1N,c7Z)
cs.push("pages/paper/index.wxml:view:160:6")
var l9Z=_n('view')
_rz(z,l9Z,'class',462,e,s,gg)
cs.push("pages/paper/index.wxml:view:160:35")
var a0Z=_mz(z,'view',['bindtap',463,'class',1],[],e,s,gg)
var tA1=_oz(z,465,e,s,gg)
_(a0Z,tA1)
cs.pop()
_(l9Z,a0Z)
cs.pop()
_(f1N,l9Z)
cs.pop()
}
else if(_oz(z,466,e,s,gg)){f1N.wxVkey=6
cs.push("pages/paper/index.wxml:block:162:4")
cs.push("pages/paper/index.wxml:view:163:6")
var xE1=_n('view')
_rz(z,xE1,'class',467,e,s,gg)
cs.push("pages/paper/index.wxml:view:164:8")
var fG1=_n('view')
_rz(z,fG1,'class',468,e,s,gg)
cs.push("pages/paper/index.wxml:view:165:10")
var cH1=_n('view')
_rz(z,cH1,'class',469,e,s,gg)
cs.push("pages/paper/index.wxml:view:165:32")
var hI1=_n('view')
_rz(z,hI1,'class',470,e,s,gg)
cs.pop()
_(cH1,hI1)
cs.push("pages/paper/index.wxml:view:166:12")
var oJ1=_n('view')
_rz(z,oJ1,'class',471,e,s,gg)
var cK1=_oz(z,472,e,s,gg)
_(oJ1,cK1)
cs.pop()
_(cH1,oJ1)
cs.pop()
_(fG1,cH1)
cs.push("pages/paper/index.wxml:view:168:10")
var oL1=_n('view')
_rz(z,oL1,'class',473,e,s,gg)
var lM1=_oz(z,474,e,s,gg)
_(oL1,lM1)
cs.pop()
_(fG1,oL1)
cs.pop()
_(xE1,fG1)
var oF1=_v()
_(xE1,oF1)
if(_oz(z,475,e,s,gg)){oF1.wxVkey=1
cs.push("pages/paper/index.wxml:block:170:8")
cs.push("pages/paper/index.wxml:view:171:10")
var tO1=_n('view')
_rz(z,tO1,'class',476,e,s,gg)
var eP1=_oz(z,477,e,s,gg)
_(tO1,eP1)
cs.pop()
_(oF1,tO1)
cs.push("pages/paper/index.wxml:view:172:10")
var bQ1=_n('view')
_rz(z,bQ1,'class',478,e,s,gg)
var oR1=_oz(z,479,e,s,gg)
_(bQ1,oR1)
cs.pop()
_(oF1,bQ1)
var aN1=_v()
_(oF1,aN1)
if(_oz(z,480,e,s,gg)){aN1.wxVkey=1
cs.push("pages/paper/index.wxml:view:173:10")
cs.push("pages/paper/index.wxml:view:173:10")
var xS1=_n('view')
_rz(z,xS1,'class',481,e,s,gg)
cs.push("pages/paper/index.wxml:view:174:12")
var oT1=_n('view')
_rz(z,oT1,'class',482,e,s,gg)
cs.push("pages/paper/index.wxml:text:174:34")
var fU1=_n('text')
var cV1=_oz(z,483,e,s,gg)
_(fU1,cV1)
cs.pop()
_(oT1,fU1)
cs.push("pages/paper/index.wxml:text:174:59")
var hW1=_n('text')
_rz(z,hW1,'class',484,e,s,gg)
var oX1=_oz(z,485,e,s,gg)
_(hW1,oX1)
cs.pop()
_(oT1,hW1)
cs.pop()
_(xS1,oT1)
cs.push("pages/paper/index.wxml:view:175:12")
var cY1=_n('view')
_rz(z,cY1,'class',486,e,s,gg)
cs.push("pages/paper/index.wxml:text:175:34")
var oZ1=_n('text')
var l11=_oz(z,487,e,s,gg)
_(oZ1,l11)
cs.pop()
_(cY1,oZ1)
cs.push("pages/paper/index.wxml:text:175:59")
var a21=_n('text')
_rz(z,a21,'class',488,e,s,gg)
var t31=_oz(z,489,e,s,gg)
_(a21,t31)
cs.pop()
_(cY1,a21)
cs.pop()
_(xS1,cY1)
cs.push("pages/paper/index.wxml:view:176:12")
var e41=_n('view')
_rz(z,e41,'class',490,e,s,gg)
cs.push("pages/paper/index.wxml:text:176:34")
var b51=_n('text')
var o61=_oz(z,491,e,s,gg)
_(b51,o61)
cs.pop()
_(e41,b51)
cs.push("pages/paper/index.wxml:text:176:62")
var x71=_n('text')
_rz(z,x71,'class',492,e,s,gg)
var o81=_oz(z,493,e,s,gg)
_(x71,o81)
cs.pop()
_(e41,x71)
cs.pop()
_(xS1,e41)
cs.push("pages/paper/index.wxml:view:177:12")
var f91=_n('view')
_rz(z,f91,'class',494,e,s,gg)
cs.push("pages/paper/index.wxml:text:177:34")
var c01=_n('text')
var hA2=_oz(z,495,e,s,gg)
_(c01,hA2)
cs.pop()
_(f91,c01)
cs.push("pages/paper/index.wxml:text:177:59")
var oB2=_n('text')
_rz(z,oB2,'class',496,e,s,gg)
var cC2=_oz(z,497,e,s,gg)
_(oB2,cC2)
cs.pop()
_(f91,oB2)
cs.pop()
_(xS1,f91)
cs.push("pages/paper/index.wxml:view:178:12")
var oD2=_n('view')
_rz(z,oD2,'class',498,e,s,gg)
cs.push("pages/paper/index.wxml:view:179:14")
var lE2=_n('view')
_rz(z,lE2,'class',499,e,s,gg)
cs.push("pages/paper/index.wxml:text:179:33")
var aF2=_n('text')
var tG2=_oz(z,500,e,s,gg)
_(aF2,tG2)
cs.pop()
_(lE2,aF2)
cs.push("pages/paper/index.wxml:view:179:52")
var eH2=_n('view')
_rz(z,eH2,'class',501,e,s,gg)
var bI2=_oz(z,502,e,s,gg)
_(eH2,bI2)
cs.pop()
_(lE2,eH2)
cs.pop()
_(oD2,lE2)
cs.push("pages/paper/index.wxml:view:180:14")
var oJ2=_n('view')
_rz(z,oJ2,'class',503,e,s,gg)
cs.push("pages/paper/index.wxml:text:180:33")
var xK2=_n('text')
var oL2=_oz(z,504,e,s,gg)
_(xK2,oL2)
cs.pop()
_(oJ2,xK2)
cs.push("pages/paper/index.wxml:view:180:52")
var fM2=_n('view')
_rz(z,fM2,'class',505,e,s,gg)
var cN2=_oz(z,506,e,s,gg)
_(fM2,cN2)
cs.pop()
_(oJ2,fM2)
cs.pop()
_(oD2,oJ2)
cs.push("pages/paper/index.wxml:view:181:14")
var hO2=_n('view')
_rz(z,hO2,'class',507,e,s,gg)
cs.push("pages/paper/index.wxml:text:181:33")
var oP2=_n('text')
var cQ2=_oz(z,508,e,s,gg)
_(oP2,cQ2)
cs.pop()
_(hO2,oP2)
cs.push("pages/paper/index.wxml:view:181:58")
var oR2=_n('view')
_rz(z,oR2,'class',509,e,s,gg)
var lS2=_oz(z,510,e,s,gg)
_(oR2,lS2)
cs.pop()
_(hO2,oR2)
cs.pop()
_(oD2,hO2)
cs.pop()
_(xS1,oD2)
cs.pop()
_(aN1,xS1)
cs.pop()
}
else{aN1.wxVkey=2
cs.push("pages/paper/index.wxml:view:184:10")
cs.push("pages/paper/index.wxml:view:184:10")
var aT2=_n('view')
_rz(z,aT2,'class',511,e,s,gg)
cs.push("pages/paper/index.wxml:view:185:12")
var eV2=_n('view')
_rz(z,eV2,'class',512,e,s,gg)
cs.push("pages/paper/index.wxml:text:185:34")
var bW2=_n('text')
var oX2=_oz(z,513,e,s,gg)
_(bW2,oX2)
cs.pop()
_(eV2,bW2)
cs.push("pages/paper/index.wxml:text:185:59")
var xY2=_n('text')
_rz(z,xY2,'class',514,e,s,gg)
var oZ2=_oz(z,515,e,s,gg)
_(xY2,oZ2)
cs.pop()
_(eV2,xY2)
cs.pop()
_(aT2,eV2)
cs.push("pages/paper/index.wxml:view:186:12")
var f12=_n('view')
_rz(z,f12,'class',516,e,s,gg)
cs.push("pages/paper/index.wxml:text:186:34")
var c22=_n('text')
var h32=_oz(z,517,e,s,gg)
_(c22,h32)
cs.pop()
_(f12,c22)
cs.push("pages/paper/index.wxml:text:186:65")
var o42=_n('text')
_rz(z,o42,'class',518,e,s,gg)
var c52=_oz(z,519,e,s,gg)
_(o42,c52)
cs.pop()
_(f12,o42)
cs.pop()
_(aT2,f12)
var tU2=_v()
_(aT2,tU2)
if(_oz(z,520,e,s,gg)){tU2.wxVkey=1
cs.push("pages/paper/index.wxml:view:187:12")
cs.push("pages/paper/index.wxml:view:187:12")
var o62=_n('view')
_rz(z,o62,'class',521,e,s,gg)
cs.push("pages/paper/index.wxml:text:187:57")
var l72=_n('text')
var a82=_oz(z,522,e,s,gg)
_(l72,a82)
cs.pop()
_(o62,l72)
cs.push("pages/paper/index.wxml:text:187:98")
var t92=_n('text')
_rz(z,t92,'class',523,e,s,gg)
var e02=_oz(z,524,e,s,gg)
_(t92,e02)
cs.pop()
_(o62,t92)
cs.pop()
_(tU2,o62)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:188:12")
var bA3=_n('view')
_rz(z,bA3,'class',525,e,s,gg)
cs.push("pages/paper/index.wxml:text:188:34")
var oB3=_n('text')
var xC3=_oz(z,526,e,s,gg)
_(oB3,xC3)
cs.pop()
_(bA3,oB3)
cs.push("pages/paper/index.wxml:text:188:59")
var oD3=_n('text')
_rz(z,oD3,'class',527,e,s,gg)
var fE3=_oz(z,528,e,s,gg)
_(oD3,fE3)
cs.pop()
_(bA3,oD3)
cs.pop()
_(aT2,bA3)
cs.push("pages/paper/index.wxml:view:189:12")
var cF3=_n('view')
_rz(z,cF3,'class',529,e,s,gg)
cs.push("pages/paper/index.wxml:text:189:34")
var hG3=_n('text')
var oH3=_oz(z,530,e,s,gg)
_(hG3,oH3)
cs.pop()
_(cF3,hG3)
cs.push("pages/paper/index.wxml:text:189:59")
var cI3=_n('text')
_rz(z,cI3,'class',531,e,s,gg)
var oJ3=_oz(z,532,e,s,gg)
_(cI3,oJ3)
cs.pop()
_(cF3,cI3)
cs.pop()
_(aT2,cF3)
cs.push("pages/paper/index.wxml:view:190:12")
var lK3=_n('view')
_rz(z,lK3,'class',533,e,s,gg)
cs.push("pages/paper/index.wxml:text:190:34")
var aL3=_n('text')
var tM3=_oz(z,534,e,s,gg)
_(aL3,tM3)
cs.pop()
_(lK3,aL3)
cs.push("pages/paper/index.wxml:text:190:59")
var eN3=_n('text')
_rz(z,eN3,'class',535,e,s,gg)
var bO3=_oz(z,536,e,s,gg)
_(eN3,bO3)
cs.pop()
_(lK3,eN3)
cs.pop()
_(aT2,lK3)
cs.push("pages/paper/index.wxml:view:191:12")
var oP3=_n('view')
_rz(z,oP3,'class',537,e,s,gg)
cs.push("pages/paper/index.wxml:text:191:34")
var xQ3=_n('text')
var oR3=_oz(z,538,e,s,gg)
_(xQ3,oR3)
cs.pop()
_(oP3,xQ3)
cs.push("pages/paper/index.wxml:text:191:59")
var fS3=_n('text')
_rz(z,fS3,'class',539,e,s,gg)
var cT3=_oz(z,540,e,s,gg)
_(fS3,cT3)
cs.pop()
_(oP3,fS3)
cs.pop()
_(aT2,oP3)
tU2.wxXCkey=1
cs.pop()
_(aN1,aT2)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:193:10")
var hU3=_n('view')
_rz(z,hU3,'class',541,e,s,gg)
var oV3=_oz(z,542,e,s,gg)
_(hU3,oV3)
cs.pop()
_(oF1,hU3)
aN1.wxXCkey=1
cs.pop()
}
else{oF1.wxVkey=2
cs.push("pages/paper/index.wxml:block:195:8")
cs.push("pages/paper/index.wxml:view:196:10")
var oX3=_n('view')
_rz(z,oX3,'class',543,e,s,gg)
cs.push("pages/paper/index.wxml:text:196:43")
var lY3=_n('text')
_rz(z,lY3,'class',544,e,s,gg)
var aZ3=_oz(z,545,e,s,gg)
_(lY3,aZ3)
cs.pop()
_(oX3,lY3)
cs.push("pages/paper/index.wxml:text:196:85")
var t13=_n('text')
_rz(z,t13,'class',546,e,s,gg)
var e23=_oz(z,547,e,s,gg)
_(t13,e23)
cs.pop()
_(oX3,t13)
cs.pop()
_(oF1,oX3)
cs.push("pages/paper/index.wxml:view:197:10")
var b33=_n('view')
_rz(z,b33,'class',548,e,s,gg)
cs.push("pages/paper/index.wxml:view:198:12")
var o43=_mz(z,'view',['bindtap',549,'class',1,'data-v',2],[],e,s,gg)
var x53=_oz(z,552,e,s,gg)
_(o43,x53)
cs.pop()
_(b33,o43)
cs.push("pages/paper/index.wxml:view:199:12")
var o63=_mz(z,'view',['bindtap',553,'class',1,'data-v',2],[],e,s,gg)
var f73=_oz(z,556,e,s,gg)
_(o63,f73)
cs.pop()
_(b33,o63)
cs.pop()
_(oF1,b33)
var cW3=_v()
_(oF1,cW3)
if(_oz(z,557,e,s,gg)){cW3.wxVkey=1
cs.push("pages/paper/index.wxml:view:201:10")
cs.push("pages/paper/index.wxml:view:201:10")
var c83=_n('view')
_rz(z,c83,'class',558,e,s,gg)
cs.push("pages/paper/index.wxml:view:202:12")
var h93=_n('view')
_rz(z,h93,'class',559,e,s,gg)
cs.push("pages/paper/index.wxml:view:202:34")
var o03=_n('view')
_rz(z,o03,'class',560,e,s,gg)
cs.push("pages/paper/index.wxml:view:202:56")
var cA4=_n('view')
_rz(z,cA4,'class',561,e,s,gg)
cs.pop()
_(o03,cA4)
cs.push("pages/paper/index.wxml:text:202:117")
var oB4=_n('text')
var lC4=_oz(z,562,e,s,gg)
_(oB4,lC4)
cs.pop()
_(o03,oB4)
cs.pop()
_(h93,o03)
cs.push("pages/paper/index.wxml:view:202:149")
var aD4=_mz(z,'view',['bindtap',563,'class',1],[],e,s,gg)
var tE4=_oz(z,565,e,s,gg)
_(aD4,tE4)
cs.pop()
_(h93,aD4)
cs.pop()
_(c83,h93)
cs.push("pages/paper/index.wxml:view:203:12")
var eF4=_n('view')
_rz(z,eF4,'class',566,e,s,gg)
var bG4=_oz(z,567,e,s,gg)
_(eF4,bG4)
cs.pop()
_(c83,eF4)
cs.pop()
_(cW3,c83)
cs.pop()
}
else{cW3.wxVkey=2
cs.push("pages/paper/index.wxml:view:205:10")
cs.push("pages/paper/index.wxml:view:205:10")
var oH4=_n('view')
_rz(z,oH4,'class',568,e,s,gg)
var xI4=_oz(z,569,e,s,gg)
_(oH4,xI4)
cs.pop()
_(cW3,oH4)
cs.pop()
}
cW3.wxXCkey=1
cs.pop()
}
oF1.wxXCkey=1
cs.pop()
_(f1N,xE1)
var eB1=_v()
_(f1N,eB1)
if(_oz(z,570,e,s,gg)){eB1.wxVkey=1
cs.push("pages/paper/index.wxml:block:208:6")
cs.push("pages/paper/index.wxml:view:209:8")
var fK4=_n('view')
_rz(z,fK4,'class',571,e,s,gg)
cs.push("pages/paper/index.wxml:view:210:10")
var cL4=_n('view')
_rz(z,cL4,'class',572,e,s,gg)
var hM4=_oz(z,573,e,s,gg)
_(cL4,hM4)
cs.pop()
_(fK4,cL4)
var oN4=_v()
_(fK4,oN4)
cs.push("pages/paper/index.wxml:view:211:10")
var cO4=function(lQ4,oP4,aR4,gg){
cs.push("pages/paper/index.wxml:view:211:10")
var eT4=_mz(z,'view',['bindtap',576,'class',1,'data-v',2],[],lQ4,oP4,gg)
cs.push("pages/paper/index.wxml:view:212:12")
var bU4=_n('view')
_rz(z,bU4,'class',579,lQ4,oP4,gg)
var oV4=_oz(z,580,lQ4,oP4,gg)
_(bU4,oV4)
cs.pop()
_(eT4,bU4)
cs.push("pages/paper/index.wxml:view:213:12")
var xW4=_n('view')
_rz(z,xW4,'class',581,lQ4,oP4,gg)
cs.push("pages/paper/index.wxml:view:213:31")
var oX4=_n('view')
_rz(z,oX4,'class',582,lQ4,oP4,gg)
var fY4=_oz(z,583,lQ4,oP4,gg)
_(oX4,fY4)
cs.pop()
_(xW4,oX4)
cs.push("pages/paper/index.wxml:view:213:75")
var cZ4=_n('view')
_rz(z,cZ4,'class',584,lQ4,oP4,gg)
var h14=_oz(z,585,lQ4,oP4,gg)
_(cZ4,h14)
cs.pop()
_(xW4,cZ4)
cs.pop()
_(eT4,xW4)
cs.push("pages/paper/index.wxml:view:214:12")
var o24=_n('view')
_rz(z,o24,'class',586,lQ4,oP4,gg)
var c34=_v()
_(o24,c34)
if(_oz(z,587,lQ4,oP4,gg)){c34.wxVkey=1
cs.push("pages/paper/index.wxml:view:214:77")
cs.push("pages/paper/index.wxml:view:214:77")
var o44=_n('view')
_rz(z,o44,'class',588,lQ4,oP4,gg)
cs.pop()
_(c34,o44)
cs.pop()
}
c34.wxXCkey=1
cs.pop()
_(eT4,o24)
cs.pop()
_(aR4,eT4)
return aR4
}
oN4.wxXCkey=2
_2z(z,574,cO4,e,s,gg,oN4,'item','index','key')
cs.pop()
cs.pop()
_(eB1,fK4)
var oJ4=_v()
_(eB1,oJ4)
if(_oz(z,589,e,s,gg)){oJ4.wxVkey=1
cs.push("pages/paper/index.wxml:view:217:8")
cs.push("pages/paper/index.wxml:view:217:8")
var l54=_n('view')
_rz(z,l54,'class',590,e,s,gg)
cs.push("pages/paper/index.wxml:view:218:10")
var a64=_n('view')
_rz(z,a64,'class',591,e,s,gg)
cs.push("pages/paper/index.wxml:view:218:32")
var t74=_n('view')
_rz(z,t74,'class',592,e,s,gg)
var e84=_oz(z,593,e,s,gg)
_(t74,e84)
cs.pop()
_(a64,t74)
cs.push("pages/paper/index.wxml:text:218:74")
var b94=_n('text')
_rz(z,b94,'class',594,e,s,gg)
var o04=_oz(z,595,e,s,gg)
_(b94,o04)
cs.pop()
_(a64,b94)
cs.pop()
_(l54,a64)
cs.push("pages/paper/index.wxml:view:219:10")
var xA5=_n('view')
_rz(z,xA5,'class',596,e,s,gg)
var oB5=_v()
_(xA5,oB5)
cs.push("pages/paper/index.wxml:view:219:38")
var fC5=function(hE5,cD5,oF5,gg){
cs.push("pages/paper/index.wxml:view:219:38")
var oH5=_mz(z,'view',['bindtap',599,'class',1,'data-v',2],[],hE5,cD5,gg)
var lI5=_oz(z,602,hE5,cD5,gg)
_(oH5,lI5)
cs.pop()
_(oF5,oH5)
return oF5
}
oB5.wxXCkey=2
_2z(z,597,fC5,e,s,gg,oB5,'item','index','*this')
cs.pop()
cs.pop()
_(l54,xA5)
cs.push("pages/paper/index.wxml:view:220:10")
var aJ5=_n('view')
_rz(z,aJ5,'class',603,e,s,gg)
var tK5=_v()
_(aJ5,tK5)
cs.push("pages/paper/index.wxml:view:221:12")
var eL5=function(oN5,bM5,xO5,gg){
cs.push("pages/paper/index.wxml:view:221:12")
var fQ5=_n('view')
_rz(z,fQ5,'class',606,oN5,bM5,gg)
cs.push("pages/paper/index.wxml:view:222:14")
var cR5=_n('view')
var hS5=_oz(z,607,oN5,bM5,gg)
_(cR5,hS5)
cs.pop()
_(fQ5,cR5)
cs.push("pages/paper/index.wxml:view:223:14")
var oT5=_n('view')
_rz(z,oT5,'class',608,oN5,bM5,gg)
cs.push("pages/paper/index.wxml:input:223:40")
var cU5=_mz(z,'input',['ariaLabel',609,'bindinput',1,'class',2,'data-v',3,'maxlength',4,'type',5,'value',6],[],oN5,bM5,gg)
cs.pop()
_(oT5,cU5)
cs.push("pages/paper/index.wxml:text:223:196")
var oV5=_n('text')
var lW5=_oz(z,616,oN5,bM5,gg)
_(oV5,lW5)
cs.pop()
_(oT5,oV5)
cs.pop()
_(fQ5,oT5)
cs.pop()
_(xO5,fQ5)
return xO5
}
_wp('pages/paper/index.wxml:view:221:12: wx:key="0" does not look like a valid key name.')
tK5.wxXCkey=2
_2z(z,604,eL5,e,s,gg,tK5,'item','index','0')
cs.pop()
cs.pop()
_(l54,aJ5)
cs.push("pages/paper/index.wxml:view:226:10")
var aX5=_n('view')
_rz(z,aX5,'class',617,e,s,gg)
var tY5=_oz(z,618,e,s,gg)
_(aX5,tY5)
cs.pop()
_(l54,aX5)
cs.push("pages/paper/index.wxml:view:227:10")
var eZ5=_n('view')
_rz(z,eZ5,'class',619,e,s,gg)
var b15=_oz(z,620,e,s,gg)
_(eZ5,b15)
cs.pop()
_(l54,eZ5)
cs.pop()
_(oJ4,l54)
cs.pop()
}
else{oJ4.wxVkey=2
cs.push("pages/paper/index.wxml:view:229:8")
cs.push("pages/paper/index.wxml:view:229:8")
var o25=_n('view')
_rz(z,o25,'class',621,e,s,gg)
cs.push("pages/paper/index.wxml:view:230:10")
var x35=_n('view')
_rz(z,x35,'class',622,e,s,gg)
cs.push("pages/paper/index.wxml:view:230:32")
var o45=_n('view')
_rz(z,o45,'class',623,e,s,gg)
var f55=_oz(z,624,e,s,gg)
_(o45,f55)
cs.pop()
_(x35,o45)
cs.push("pages/paper/index.wxml:text:230:74")
var c65=_n('text')
_rz(z,c65,'class',625,e,s,gg)
var h75=_oz(z,626,e,s,gg)
_(c65,h75)
cs.pop()
_(x35,c65)
cs.pop()
_(o25,x35)
cs.push("pages/paper/index.wxml:view:231:10")
var o85=_n('view')
_rz(z,o85,'class',627,e,s,gg)
var c95=_v()
_(o85,c95)
cs.push("pages/paper/index.wxml:view:231:38")
var o05=function(aB6,lA6,tC6,gg){
cs.push("pages/paper/index.wxml:view:231:38")
var bE6=_mz(z,'view',['bindtap',630,'class',1,'data-v',2],[],aB6,lA6,gg)
var oF6=_oz(z,633,aB6,lA6,gg)
_(bE6,oF6)
cs.pop()
_(tC6,bE6)
return tC6
}
_wp('pages/paper/index.wxml:view:231:38: wx:key="0" does not look like a valid key name.')
c95.wxXCkey=2
_2z(z,628,o05,e,s,gg,c95,'item','index','0')
cs.pop()
cs.pop()
_(o25,o85)
cs.push("pages/paper/index.wxml:view:232:10")
var xG6=_n('view')
_rz(z,xG6,'class',634,e,s,gg)
var oH6=_oz(z,635,e,s,gg)
_(xG6,oH6)
cs.pop()
_(o25,xG6)
cs.pop()
_(oJ4,o25)
cs.pop()
}
oJ4.wxXCkey=1
cs.pop()
}
var bC1=_v()
_(f1N,bC1)
if(_oz(z,636,e,s,gg)){bC1.wxVkey=1
cs.push("pages/paper/index.wxml:view:235:6")
cs.push("pages/paper/index.wxml:view:235:6")
var fI6=_n('view')
_rz(z,fI6,'class',637,e,s,gg)
cs.push("pages/paper/index.wxml:view:236:8")
var hK6=_n('view')
_rz(z,hK6,'class',638,e,s,gg)
var oL6=_oz(z,639,e,s,gg)
_(hK6,oL6)
cs.push("pages/paper/index.wxml:text:236:40")
var cM6=_n('text')
_rz(z,cM6,'class',640,e,s,gg)
var oN6=_oz(z,641,e,s,gg)
_(cM6,oN6)
cs.pop()
_(hK6,cM6)
cs.pop()
_(fI6,hK6)
var cJ6=_v()
_(fI6,cJ6)
if(_oz(z,642,e,s,gg)){cJ6.wxVkey=1
cs.push("pages/paper/index.wxml:view:237:8")
cs.push("pages/paper/index.wxml:view:237:8")
var lO6=_n('view')
_rz(z,lO6,'class',643,e,s,gg)
var aP6=_oz(z,644,e,s,gg)
_(lO6,aP6)
cs.pop()
_(cJ6,lO6)
cs.pop()
}
var tQ6=_v()
_(fI6,tQ6)
cs.push("pages/paper/index.wxml:view:238:8")
var eR6=function(oT6,bS6,xU6,gg){
cs.push("pages/paper/index.wxml:view:238:8")
var fW6=_n('view')
_rz(z,fW6,'class',647,oT6,bS6,gg)
cs.push("pages/paper/index.wxml:view:239:10")
var oZ6=_n('view')
_rz(z,oZ6,'class',648,oT6,bS6,gg)
cs.push("pages/paper/index.wxml:view:239:32")
var c16=_n('view')
_rz(z,c16,'class',649,oT6,bS6,gg)
cs.push("pages/paper/index.wxml:text:239:54")
var o26=_n('text')
_rz(z,o26,'class',650,oT6,bS6,gg)
var l36=_oz(z,651,oT6,bS6,gg)
_(o26,l36)
cs.pop()
_(c16,o26)
cs.push("pages/paper/index.wxml:text:239:99")
var a46=_n('text')
_rz(z,a46,'class',652,oT6,bS6,gg)
var t56=_oz(z,653,oT6,bS6,gg)
_(a46,t56)
cs.pop()
_(c16,a46)
cs.pop()
_(oZ6,c16)
cs.push("pages/paper/index.wxml:text:239:151")
var e66=_n('text')
_rz(z,e66,'class',654,oT6,bS6,gg)
var b76=_oz(z,655,oT6,bS6,gg)
_(e66,b76)
cs.pop()
_(oZ6,e66)
cs.pop()
_(fW6,oZ6)
cs.push("pages/paper/index.wxml:view:240:10")
var o86=_n('view')
_rz(z,o86,'class',656,oT6,bS6,gg)
cs.push("pages/paper/index.wxml:text:240:32")
var x96=_n('text')
_rz(z,x96,'class',657,oT6,bS6,gg)
var o06=_oz(z,658,oT6,bS6,gg)
_(x96,o06)
cs.pop()
_(o86,x96)
cs.push("pages/paper/index.wxml:text:240:112")
var fA7=_n('text')
_rz(z,fA7,'class',659,oT6,bS6,gg)
var cB7=_oz(z,660,oT6,bS6,gg)
_(fA7,cB7)
cs.pop()
_(o86,fA7)
cs.pop()
_(fW6,o86)
var cX6=_v()
_(fW6,cX6)
if(_oz(z,661,oT6,bS6,gg)){cX6.wxVkey=1
cs.push("pages/paper/index.wxml:view:241:10")
cs.push("pages/paper/index.wxml:view:241:10")
var hC7=_n('view')
_rz(z,hC7,'class',662,oT6,bS6,gg)
cs.push("pages/paper/index.wxml:view:242:12")
var oD7=_n('view')
_rz(z,oD7,'class',663,oT6,bS6,gg)
var cE7=_oz(z,664,oT6,bS6,gg)
_(oD7,cE7)
cs.push("pages/paper/index.wxml:view:242:43")
var oF7=_n('view')
_rz(z,oF7,'class',665,oT6,bS6,gg)
var lG7=_oz(z,666,oT6,bS6,gg)
_(oF7,lG7)
cs.pop()
_(oD7,oF7)
cs.pop()
_(hC7,oD7)
cs.push("pages/paper/index.wxml:view:243:12")
var aH7=_n('view')
_rz(z,aH7,'class',667,oT6,bS6,gg)
var tI7=_oz(z,668,oT6,bS6,gg)
_(aH7,tI7)
cs.push("pages/paper/index.wxml:view:243:40")
var eJ7=_n('view')
_rz(z,eJ7,'class',669,oT6,bS6,gg)
var bK7=_oz(z,670,oT6,bS6,gg)
_(eJ7,bK7)
cs.pop()
_(aH7,eJ7)
cs.pop()
_(hC7,aH7)
cs.push("pages/paper/index.wxml:view:244:12")
var oL7=_n('view')
_rz(z,oL7,'class',671,oT6,bS6,gg)
var xM7=_oz(z,672,oT6,bS6,gg)
_(oL7,xM7)
cs.push("pages/paper/index.wxml:view:244:46")
var oN7=_n('view')
_rz(z,oN7,'class',673,oT6,bS6,gg)
var fO7=_oz(z,674,oT6,bS6,gg)
_(oN7,fO7)
cs.pop()
_(oL7,oN7)
cs.pop()
_(hC7,oL7)
cs.pop()
_(cX6,hC7)
cs.pop()
}
var hY6=_v()
_(fW6,hY6)
if(_oz(z,675,oT6,bS6,gg)){hY6.wxVkey=1
cs.push("pages/paper/index.wxml:view:246:10")
cs.push("pages/paper/index.wxml:view:246:10")
var cP7=_n('view')
_rz(z,cP7,'class',676,oT6,bS6,gg)
var hQ7=_oz(z,677,oT6,bS6,gg)
_(cP7,hQ7)
cs.pop()
_(hY6,cP7)
cs.pop()
}
cX6.wxXCkey=1
hY6.wxXCkey=1
cs.pop()
_(xU6,fW6)
return xU6
}
tQ6.wxXCkey=2
_2z(z,645,eR6,e,s,gg,tQ6,'item','index','symbol')
cs.pop()
cJ6.wxXCkey=1
cs.pop()
_(bC1,fI6)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:249:6")
var oR7=_n('view')
_rz(z,oR7,'class',678,e,s,gg)
cs.push("pages/paper/index.wxml:view:250:8")
var oT7=_n('view')
_rz(z,oT7,'class',679,e,s,gg)
var lU7=_oz(z,680,e,s,gg)
_(oT7,lU7)
cs.pop()
_(oR7,oT7)
cs.push("pages/paper/index.wxml:view:251:8")
var aV7=_n('view')
_rz(z,aV7,'class',681,e,s,gg)
var tW7=_oz(z,682,e,s,gg)
_(aV7,tW7)
cs.pop()
_(oR7,aV7)
var cS7=_v()
_(oR7,cS7)
if(_oz(z,683,e,s,gg)){cS7.wxVkey=1
cs.push("pages/paper/index.wxml:view:252:8")
cs.push("pages/paper/index.wxml:view:252:8")
var eX7=_n('view')
_rz(z,eX7,'class',684,e,s,gg)
var bY7=_oz(z,685,e,s,gg)
_(eX7,bY7)
cs.pop()
_(cS7,eX7)
cs.pop()
}
else{cS7.wxVkey=2
cs.push("pages/paper/index.wxml:view:253:8")
cs.push("pages/paper/index.wxml:view:253:8")
var oZ7=_n('view')
_rz(z,oZ7,'class',686,e,s,gg)
var x17=_oz(z,687,e,s,gg)
_(oZ7,x17)
cs.pop()
_(cS7,oZ7)
cs.pop()
}
cS7.wxXCkey=1
cs.pop()
_(f1N,oR7)
var oD1=_v()
_(f1N,oD1)
if(_oz(z,688,e,s,gg)){oD1.wxVkey=1
cs.push("pages/paper/index.wxml:view:255:6")
cs.push("pages/paper/index.wxml:view:255:6")
var o27=_n('view')
_rz(z,o27,'class',689,e,s,gg)
cs.push("pages/paper/index.wxml:view:256:8")
var f37=_n('view')
_rz(z,f37,'class',690,e,s,gg)
var c47=_oz(z,691,e,s,gg)
_(f37,c47)
cs.push("pages/paper/index.wxml:text:256:40")
var h57=_n('text')
_rz(z,h57,'class',692,e,s,gg)
var o67=_oz(z,693,e,s,gg)
_(h57,o67)
cs.pop()
_(f37,h57)
cs.pop()
_(o27,f37)
var c77=_v()
_(o27,c77)
cs.push("pages/paper/index.wxml:view:257:8")
var o87=function(a07,l97,tA8,gg){
cs.push("pages/paper/index.wxml:view:257:8")
var bC8=_n('view')
_rz(z,bC8,'class',696,a07,l97,gg)
cs.push("pages/paper/index.wxml:view:258:10")
var oD8=_n('view')
_rz(z,oD8,'class',697,a07,l97,gg)
cs.push("pages/paper/index.wxml:view:258:32")
var xE8=_n('view')
_rz(z,xE8,'class',698,a07,l97,gg)
var oF8=_oz(z,699,a07,l97,gg)
_(xE8,oF8)
cs.pop()
_(oD8,xE8)
cs.push("pages/paper/index.wxml:view:258:76")
var fG8=_n('view')
_rz(z,fG8,'class',700,a07,l97,gg)
var cH8=_oz(z,701,a07,l97,gg)
_(fG8,cH8)
cs.pop()
_(oD8,fG8)
cs.pop()
_(bC8,oD8)
cs.push("pages/paper/index.wxml:view:259:10")
var hI8=_n('view')
_rz(z,hI8,'class',702,a07,l97,gg)
var oJ8=_oz(z,703,a07,l97,gg)
_(hI8,oJ8)
cs.pop()
_(bC8,hI8)
cs.push("pages/paper/index.wxml:view:260:10")
var cK8=_n('view')
_rz(z,cK8,'class',704,a07,l97,gg)
var oL8=_oz(z,705,a07,l97,gg)
_(cK8,oL8)
cs.pop()
_(bC8,cK8)
var lM8=_v()
_(bC8,lM8)
cs.push("pages/paper/index.wxml:view:261:10")
var aN8=function(eP8,tO8,bQ8,gg){
cs.push("pages/paper/index.wxml:view:261:10")
var xS8=_n('view')
_rz(z,xS8,'class',709,eP8,tO8,gg)
var oT8=_oz(z,710,eP8,tO8,gg)
_(xS8,oT8)
cs.pop()
_(bQ8,xS8)
return bQ8
}
lM8.wxXCkey=2
_2z(z,707,aN8,a07,l97,gg,lM8,'note','index','*this')
cs.pop()
cs.pop()
_(tA8,bC8)
return tA8
}
c77.wxXCkey=2
_2z(z,694,o87,e,s,gg,c77,'item','index','key')
cs.pop()
cs.pop()
_(oD1,o27)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:264:6")
var fU8=_n('view')
_rz(z,fU8,'class',711,e,s,gg)
var cV8=_v()
_(fU8,cV8)
if(_oz(z,712,e,s,gg)){cV8.wxVkey=1
cs.push("pages/paper/index.wxml:view:265:8")
cs.push("pages/paper/index.wxml:view:265:8")
var hW8=_mz(z,'view',['bindtap',713,'class',1],[],e,s,gg)
var oX8=_oz(z,715,e,s,gg)
_(hW8,oX8)
cs.pop()
_(cV8,hW8)
cs.pop()
}
else{cV8.wxVkey=2
cs.push("pages/paper/index.wxml:view:266:8")
cs.push("pages/paper/index.wxml:view:266:8")
var cY8=_mz(z,'view',['bindtap',716,'class',1],[],e,s,gg)
var oZ8=_oz(z,718,e,s,gg)
_(cY8,oZ8)
cs.pop()
_(cV8,cY8)
cs.pop()
}
cV8.wxXCkey=1
cs.pop()
_(f1N,fU8)
eB1.wxXCkey=1
bC1.wxXCkey=1
oD1.wxXCkey=1
cs.pop()
}
else if(_oz(z,719,e,s,gg)){f1N.wxVkey=7
cs.push("pages/paper/index.wxml:block:269:4")
cs.push("pages/paper/index.wxml:view:270:6")
var l18=_n('view')
_rz(z,l18,'class',720,e,s,gg)
cs.push("pages/paper/index.wxml:view:271:8")
var a28=_n('view')
_rz(z,a28,'class',721,e,s,gg)
cs.push("pages/paper/index.wxml:view:271:30")
var t38=_n('view')
_rz(z,t38,'class',722,e,s,gg)
var e48=_oz(z,723,e,s,gg)
_(t38,e48)
cs.pop()
_(a28,t38)
cs.push("pages/paper/index.wxml:view:271:72")
var b58=_n('view')
_rz(z,b58,'class',724,e,s,gg)
var o68=_oz(z,725,e,s,gg)
_(b58,o68)
cs.pop()
_(a28,b58)
cs.pop()
_(l18,a28)
cs.push("pages/paper/index.wxml:view:272:8")
var x78=_n('view')
_rz(z,x78,'class',726,e,s,gg)
cs.push("pages/paper/index.wxml:view:272:36")
var o88=_mz(z,'view',['bindtap',727,'class',1,'data-v',2],[],e,s,gg)
var f98=_oz(z,730,e,s,gg)
_(o88,f98)
cs.pop()
_(x78,o88)
cs.push("pages/paper/index.wxml:view:272:132")
var c08=_mz(z,'view',['bindtap',731,'class',1,'data-v',2],[],e,s,gg)
var hA9=_oz(z,734,e,s,gg)
_(c08,hA9)
cs.pop()
_(x78,c08)
cs.pop()
_(l18,x78)
cs.push("pages/paper/index.wxml:view:273:8")
var oB9=_n('view')
_rz(z,oB9,'class',735,e,s,gg)
var cC9=_oz(z,736,e,s,gg)
_(oB9,cC9)
cs.pop()
_(l18,oB9)
cs.pop()
_(f1N,l18)
cs.push("pages/paper/index.wxml:view:275:6")
var oD9=_n('view')
_rz(z,oD9,'class',737,e,s,gg)
cs.push("pages/paper/index.wxml:view:276:8")
var lE9=_n('view')
_rz(z,lE9,'class',738,e,s,gg)
var aF9=_oz(z,739,e,s,gg)
_(lE9,aF9)
cs.pop()
_(oD9,lE9)
var tG9=_v()
_(oD9,tG9)
cs.push("pages/paper/index.wxml:view:277:8")
var eH9=function(oJ9,bI9,xK9,gg){
cs.push("pages/paper/index.wxml:view:277:8")
var fM9=_mz(z,'view',['bindtap',742,'class',1,'data-v',2],[],oJ9,bI9,gg)
cs.push("pages/paper/index.wxml:view:278:10")
var cN9=_n('view')
_rz(z,cN9,'class',745,oJ9,bI9,gg)
var hO9=_oz(z,746,oJ9,bI9,gg)
_(cN9,hO9)
cs.pop()
_(fM9,cN9)
cs.push("pages/paper/index.wxml:view:279:10")
var oP9=_n('view')
_rz(z,oP9,'class',747,oJ9,bI9,gg)
cs.push("pages/paper/index.wxml:view:279:29")
var cQ9=_n('view')
_rz(z,cQ9,'class',748,oJ9,bI9,gg)
var oR9=_oz(z,749,oJ9,bI9,gg)
_(cQ9,oR9)
cs.pop()
_(oP9,cQ9)
cs.push("pages/paper/index.wxml:view:279:73")
var lS9=_n('view')
_rz(z,lS9,'class',750,oJ9,bI9,gg)
var aT9=_oz(z,751,oJ9,bI9,gg)
_(lS9,aT9)
cs.pop()
_(oP9,lS9)
cs.pop()
_(fM9,oP9)
cs.push("pages/paper/index.wxml:view:280:10")
var tU9=_n('view')
_rz(z,tU9,'class',752,oJ9,bI9,gg)
var eV9=_v()
_(tU9,eV9)
if(_oz(z,753,oJ9,bI9,gg)){eV9.wxVkey=1
cs.push("pages/paper/index.wxml:view:280:71")
cs.push("pages/paper/index.wxml:view:280:71")
var bW9=_n('view')
_rz(z,bW9,'class',754,oJ9,bI9,gg)
cs.pop()
_(eV9,bW9)
cs.pop()
}
eV9.wxXCkey=1
cs.pop()
_(fM9,tU9)
cs.pop()
_(xK9,fM9)
return xK9
}
tG9.wxXCkey=2
_2z(z,740,eH9,e,s,gg,tG9,'item','index','key')
cs.pop()
cs.pop()
_(f1N,oD9)
cs.push("pages/paper/index.wxml:view:283:6")
var oX9=_n('view')
_rz(z,oX9,'class',755,e,s,gg)
cs.push("pages/paper/index.wxml:view:284:8")
var xY9=_n('view')
_rz(z,xY9,'class',756,e,s,gg)
var oZ9=_oz(z,757,e,s,gg)
_(xY9,oZ9)
cs.pop()
_(oX9,xY9)
cs.push("pages/paper/index.wxml:view:285:8")
var f19=_n('view')
_rz(z,f19,'class',758,e,s,gg)
var c29=_oz(z,759,e,s,gg)
_(f19,c29)
cs.pop()
_(oX9,f19)
cs.push("pages/paper/index.wxml:view:286:8")
var h39=_n('view')
_rz(z,h39,'class',760,e,s,gg)
var o49=_oz(z,761,e,s,gg)
_(h39,o49)
cs.pop()
_(oX9,h39)
cs.push("pages/paper/index.wxml:view:287:8")
var c59=_mz(z,'view',['bindtap',762,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:287:61")
var o69=_n('text')
_rz(z,o69,'class',764,e,s,gg)
var l79=_oz(z,765,e,s,gg)
_(o69,l79)
cs.pop()
_(c59,o69)
cs.push("pages/paper/index.wxml:text:287:103")
var a89=_n('text')
_rz(z,a89,'class',766,e,s,gg)
var t99=_oz(z,767,e,s,gg)
_(a89,t99)
cs.pop()
_(c59,a89)
cs.pop()
_(oX9,c59)
cs.pop()
_(f1N,oX9)
cs.push("pages/paper/index.wxml:view:289:6")
var e09=_n('view')
_rz(z,e09,'class',768,e,s,gg)
cs.push("pages/paper/index.wxml:view:289:35")
var bA0=_mz(z,'view',['bindtap',769,'class',1],[],e,s,gg)
var oB0=_oz(z,771,e,s,gg)
_(bA0,oB0)
cs.pop()
_(e09,bA0)
cs.pop()
_(f1N,e09)
cs.pop()
}
else if(_oz(z,772,e,s,gg)){f1N.wxVkey=8
cs.push("pages/paper/index.wxml:block:291:4")
cs.push("pages/paper/index.wxml:view:292:6")
var cF0=_n('view')
_rz(z,cF0,'class',773,e,s,gg)
cs.push("pages/paper/index.wxml:view:293:8")
var oH0=_n('view')
_rz(z,oH0,'class',774,e,s,gg)
cs.push("pages/paper/index.wxml:view:293:30")
var cI0=_n('view')
_rz(z,cI0,'class',775,e,s,gg)
var oJ0=_oz(z,776,e,s,gg)
_(cI0,oJ0)
cs.pop()
_(oH0,cI0)
cs.push("pages/paper/index.wxml:view:293:77")
var lK0=_n('view')
_rz(z,lK0,'class',777,e,s,gg)
var aL0=_oz(z,778,e,s,gg)
_(lK0,aL0)
cs.pop()
_(oH0,lK0)
cs.pop()
_(cF0,oH0)
var hG0=_v()
_(cF0,hG0)
if(_oz(z,779,e,s,gg)){hG0.wxVkey=1
cs.push("pages/paper/index.wxml:view:294:8")
cs.push("pages/paper/index.wxml:view:294:8")
var tM0=_n('view')
_rz(z,tM0,'class',780,e,s,gg)
var eN0=_oz(z,781,e,s,gg)
_(tM0,eN0)
cs.pop()
_(hG0,tM0)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:295:8")
var bO0=_n('view')
_rz(z,bO0,'class',782,e,s,gg)
cs.push("pages/paper/index.wxml:view:296:10")
var oP0=_n('view')
_rz(z,oP0,'class',783,e,s,gg)
cs.push("pages/paper/index.wxml:view:296:29")
var xQ0=_n('view')
_rz(z,xQ0,'class',784,e,s,gg)
var oR0=_oz(z,785,e,s,gg)
_(xQ0,oR0)
cs.pop()
_(oP0,xQ0)
cs.push("pages/paper/index.wxml:view:296:71")
var fS0=_n('view')
_rz(z,fS0,'class',786,e,s,gg)
var cT0=_oz(z,787,e,s,gg)
_(fS0,cT0)
cs.pop()
_(oP0,fS0)
cs.pop()
_(bO0,oP0)
cs.push("pages/paper/index.wxml:view:297:10")
var hU0=_n('view')
_rz(z,hU0,'class',788,e,s,gg)
var oV0=_oz(z,789,e,s,gg)
_(hU0,oV0)
cs.pop()
_(bO0,hU0)
cs.push("pages/paper/index.wxml:view:298:10")
var cW0=_n('view')
_rz(z,cW0,'class',790,e,s,gg)
cs.push("pages/paper/index.wxml:view:298:35")
var oX0=_n('view')
_rz(z,oX0,'class',791,e,s,gg)
var lY0=_oz(z,792,e,s,gg)
_(oX0,lY0)
cs.pop()
_(cW0,oX0)
cs.push("pages/paper/index.wxml:view:298:77")
var aZ0=_n('view')
_rz(z,aZ0,'class',793,e,s,gg)
var t10=_oz(z,794,e,s,gg)
_(aZ0,t10)
cs.pop()
_(cW0,aZ0)
cs.pop()
_(bO0,cW0)
cs.pop()
_(cF0,bO0)
cs.push("pages/paper/index.wxml:view:300:8")
var e20=_n('view')
_rz(z,e20,'class',795,e,s,gg)
cs.push("pages/paper/index.wxml:text:300:42")
var b30=_n('text')
var o40=_oz(z,796,e,s,gg)
_(b30,o40)
cs.pop()
_(e20,b30)
cs.push("pages/paper/index.wxml:text:300:81")
var x50=_n('text')
var o60=_oz(z,797,e,s,gg)
_(x50,o60)
cs.pop()
_(e20,x50)
cs.pop()
_(cF0,e20)
hG0.wxXCkey=1
cs.pop()
_(f1N,cF0)
var xC0=_v()
_(f1N,xC0)
if(_oz(z,798,e,s,gg)){xC0.wxVkey=1
cs.push("pages/paper/index.wxml:view:302:6")
cs.push("pages/paper/index.wxml:view:302:6")
var f70=_n('view')
_rz(z,f70,'class',799,e,s,gg)
cs.push("pages/paper/index.wxml:view:303:8")
var c80=_n('view')
_rz(z,c80,'class',800,e,s,gg)
var h90=_oz(z,801,e,s,gg)
_(c80,h90)
cs.push("pages/paper/index.wxml:view:303:46")
var o00=_n('view')
_rz(z,o00,'class',802,e,s,gg)
var cAAB=_oz(z,803,e,s,gg)
_(o00,cAAB)
cs.pop()
_(c80,o00)
cs.pop()
_(f70,c80)
var oBAB=_v()
_(f70,oBAB)
cs.push("pages/paper/index.wxml:view:304:8")
var lCAB=function(tEAB,aDAB,eFAB,gg){
cs.push("pages/paper/index.wxml:view:304:8")
var oHAB=_n('view')
_rz(z,oHAB,'class',806,tEAB,aDAB,gg)
cs.push("pages/paper/index.wxml:view:305:10")
var xIAB=_n('view')
_rz(z,xIAB,'class',807,tEAB,aDAB,gg)
cs.push("pages/paper/index.wxml:view:305:32")
var oJAB=_n('view')
_rz(z,oJAB,'class',808,tEAB,aDAB,gg)
cs.push("pages/paper/index.wxml:text:305:54")
var fKAB=_n('text')
_rz(z,fKAB,'class',809,tEAB,aDAB,gg)
var cLAB=_oz(z,810,tEAB,aDAB,gg)
_(fKAB,cLAB)
cs.pop()
_(oJAB,fKAB)
cs.push("pages/paper/index.wxml:text:305:108")
var hMAB=_n('text')
_rz(z,hMAB,'class',811,tEAB,aDAB,gg)
var oNAB=_oz(z,812,tEAB,aDAB,gg)
_(hMAB,oNAB)
cs.pop()
_(oJAB,hMAB)
cs.pop()
_(xIAB,oJAB)
cs.push("pages/paper/index.wxml:view:305:160")
var cOAB=_n('view')
_rz(z,cOAB,'class',813,tEAB,aDAB,gg)
var oPAB=_oz(z,814,tEAB,aDAB,gg)
_(cOAB,oPAB)
cs.pop()
_(xIAB,cOAB)
cs.pop()
_(oHAB,xIAB)
cs.push("pages/paper/index.wxml:view:306:10")
var lQAB=_n('view')
_rz(z,lQAB,'class',815,tEAB,aDAB,gg)
cs.push("pages/paper/index.wxml:text:306:46")
var aRAB=_n('text')
var tSAB=_oz(z,816,tEAB,aDAB,gg)
_(aRAB,tSAB)
cs.pop()
_(lQAB,aRAB)
cs.push("pages/paper/index.wxml:text:306:97")
var eTAB=_n('text')
var bUAB=_oz(z,817,tEAB,aDAB,gg)
_(eTAB,bUAB)
cs.pop()
_(lQAB,eTAB)
cs.pop()
_(oHAB,lQAB)
cs.push("pages/paper/index.wxml:view:307:10")
var oVAB=_n('view')
_rz(z,oVAB,'class',818,tEAB,aDAB,gg)
var xWAB=_oz(z,819,tEAB,aDAB,gg)
_(oVAB,xWAB)
cs.pop()
_(oHAB,oVAB)
cs.pop()
_(eFAB,oHAB)
return eFAB
}
oBAB.wxXCkey=2
_2z(z,804,lCAB,e,s,gg,oBAB,'item','index','symbol')
cs.pop()
cs.pop()
_(xC0,f70)
cs.pop()
}
var oD0=_v()
_(f1N,oD0)
if(_oz(z,820,e,s,gg)){oD0.wxVkey=1
cs.push("pages/paper/index.wxml:view:310:6")
cs.push("pages/paper/index.wxml:view:310:6")
var oXAB=_n('view')
_rz(z,oXAB,'class',821,e,s,gg)
cs.push("pages/paper/index.wxml:view:311:8")
var fYAB=_n('view')
_rz(z,fYAB,'class',822,e,s,gg)
var cZAB=_oz(z,823,e,s,gg)
_(fYAB,cZAB)
cs.pop()
_(oXAB,fYAB)
var h1AB=_v()
_(oXAB,h1AB)
cs.push("pages/paper/index.wxml:view:312:8")
var o2AB=function(o4AB,c3AB,l5AB,gg){
cs.push("pages/paper/index.wxml:view:312:8")
var t7AB=_n('view')
_rz(z,t7AB,'class',826,o4AB,c3AB,gg)
cs.push("pages/paper/index.wxml:text:312:80")
var e8AB=_n('text')
_rz(z,e8AB,'class',827,o4AB,c3AB,gg)
var b9AB=_oz(z,828,o4AB,c3AB,gg)
_(e8AB,b9AB)
cs.pop()
_(t7AB,e8AB)
cs.push("pages/paper/index.wxml:text:312:121")
var o0AB=_n('text')
_rz(z,o0AB,'class',829,o4AB,c3AB,gg)
var xABB=_oz(z,830,o4AB,c3AB,gg)
_(o0AB,xABB)
cs.pop()
_(t7AB,o0AB)
cs.push("pages/paper/index.wxml:text:312:173")
var oBBB=_n('text')
_rz(z,oBBB,'class',831,o4AB,c3AB,gg)
var fCBB=_oz(z,832,o4AB,c3AB,gg)
_(oBBB,fCBB)
cs.pop()
_(t7AB,oBBB)
cs.pop()
_(l5AB,t7AB)
return l5AB
}
h1AB.wxXCkey=2
_2z(z,824,o2AB,e,s,gg,h1AB,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:313:8")
var cDBB=_n('view')
_rz(z,cDBB,'class',833,e,s,gg)
var hEBB=_oz(z,834,e,s,gg)
_(cDBB,hEBB)
cs.pop()
_(oXAB,cDBB)
cs.pop()
_(oD0,oXAB)
cs.pop()
}
var fE0=_v()
_(f1N,fE0)
if(_oz(z,835,e,s,gg)){fE0.wxVkey=1
cs.push("pages/paper/index.wxml:view:315:6")
cs.push("pages/paper/index.wxml:view:315:6")
var oFBB=_n('view')
_rz(z,oFBB,'class',836,e,s,gg)
var cGBB=_v()
_(oFBB,cGBB)
cs.push("pages/paper/index.wxml:view:315:64")
var oHBB=function(aJBB,lIBB,tKBB,gg){
cs.push("pages/paper/index.wxml:view:315:64")
var bMBB=_n('view')
_rz(z,bMBB,'class',839,aJBB,lIBB,gg)
var oNBB=_oz(z,840,aJBB,lIBB,gg)
_(bMBB,oNBB)
cs.pop()
_(tKBB,bMBB)
return tKBB
}
cGBB.wxXCkey=2
_2z(z,837,oHBB,e,s,gg,cGBB,'item','index','*this')
cs.pop()
cs.pop()
_(fE0,oFBB)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:316:6")
var xOBB=_n('view')
_rz(z,xOBB,'class',841,e,s,gg)
var oPBB=_oz(z,842,e,s,gg)
_(xOBB,oPBB)
cs.pop()
_(f1N,xOBB)
cs.push("pages/paper/index.wxml:view:317:6")
var fQBB=_n('view')
_rz(z,fQBB,'class',843,e,s,gg)
cs.push("pages/paper/index.wxml:view:317:35")
var hSBB=_mz(z,'view',['bindtap',844,'class',1],[],e,s,gg)
var oTBB=_oz(z,846,e,s,gg)
_(hSBB,oTBB)
cs.pop()
_(fQBB,hSBB)
var cRBB=_v()
_(fQBB,cRBB)
if(_oz(z,847,e,s,gg)){cRBB.wxVkey=1
cs.push("pages/paper/index.wxml:view:318:8")
cs.push("pages/paper/index.wxml:view:318:8")
var cUBB=_mz(z,'view',['bindtap',848,'class',1],[],e,s,gg)
var oVBB=_oz(z,850,e,s,gg)
_(cUBB,oVBB)
cs.pop()
_(cRBB,cUBB)
cs.pop()
}
cRBB.wxXCkey=1
cs.pop()
_(f1N,fQBB)
xC0.wxXCkey=1
oD0.wxXCkey=1
fE0.wxXCkey=1
cs.pop()
}
cs.push("pages/paper/index.wxml:view:321:4")
var lWBB=_n('view')
_rz(z,lWBB,'class',851,e,s,gg)
cs.pop()
_(bWN,lWBB)
oXN.wxXCkey=1
xYN.wxXCkey=1
oZN.wxXCkey=1
f1N.wxXCkey=1
cs.pop()
_(r,bWN)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_6()
cs.push("pages/portfolio/index.wxml:view:1:1")
var tYBB=_n('view')
_rz(z,tYBB,'class',0,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:4")
var x3BB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:76")
var o4BB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var f5BB=_v()
_(o4BB,f5BB)
if(_oz(z,5,e,s,gg)){f5BB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:3:6")
cs.push("pages/portfolio/index.wxml:view:3:30")
var c6BB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:3:75")
var h7BB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(c6BB,h7BB)
cs.pop()
_(f5BB,c6BB)
cs.push("pages/portfolio/index.wxml:view:3:126")
var o8BB=_n('view')
_rz(z,o8BB,'class',10,e,s,gg)
var c9BB=_oz(z,11,e,s,gg)
_(o8BB,c9BB)
cs.pop()
_(f5BB,o8BB)
cs.pop()
}
else{f5BB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:4:6")
cs.push("pages/portfolio/index.wxml:view:4:21")
var o0BB=_n('view')
_rz(z,o0BB,'class',12,e,s,gg)
var lACB=_oz(z,13,e,s,gg)
_(o0BB,lACB)
cs.pop()
_(f5BB,o0BB)
cs.push("pages/portfolio/index.wxml:view:4:56")
var aBCB=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:4:104")
var tCCB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(aBCB,tCCB)
var eDCB=_oz(z,18,e,s,gg)
_(aBCB,eDCB)
cs.pop()
_(f5BB,aBCB)
cs.pop()
}
f5BB.wxXCkey=1
cs.pop()
_(x3BB,o4BB)
cs.pop()
_(tYBB,x3BB)
var eZBB=_v()
_(tYBB,eZBB)
if(_oz(z,19,e,s,gg)){eZBB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:6:4")
cs.push("pages/portfolio/index.wxml:view:6:4")
var bECB=_n('view')
_rz(z,bECB,'class',20,e,s,gg)
var oFCB=_oz(z,21,e,s,gg)
_(bECB,oFCB)
cs.push("pages/portfolio/index.wxml:text:6:70")
var xGCB=_mz(z,'text',['bindtap',22,'class',1],[],e,s,gg)
var oHCB=_oz(z,24,e,s,gg)
_(xGCB,oHCB)
cs.pop()
_(bECB,xGCB)
cs.pop()
_(eZBB,bECB)
cs.pop()
}
var b1BB=_v()
_(tYBB,b1BB)
if(_oz(z,25,e,s,gg)){b1BB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:7:4")
cs.push("pages/portfolio/index.wxml:view:7:4")
var fICB=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:6")
var cJCB=_n('view')
_rz(z,cJCB,'class',28,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:34")
var hKCB=_n('view')
_rz(z,hKCB,'class',29,e,s,gg)
var oLCB=_oz(z,30,e,s,gg)
_(hKCB,oLCB)
cs.pop()
_(cJCB,hKCB)
cs.push("pages/portfolio/index.wxml:view:8:68")
var cMCB=_n('view')
_rz(z,cMCB,'class',31,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:87")
var oNCB=_n('view')
_rz(z,oNCB,'class',32,e,s,gg)
var lOCB=_oz(z,33,e,s,gg)
_(oNCB,lOCB)
cs.pop()
_(cMCB,oNCB)
cs.push("pages/portfolio/index.wxml:view:8:129")
var aPCB=_n('view')
_rz(z,aPCB,'class',34,e,s,gg)
var tQCB=_oz(z,35,e,s,gg)
_(aPCB,tQCB)
cs.pop()
_(cMCB,aPCB)
cs.pop()
_(cJCB,cMCB)
cs.pop()
_(fICB,cJCB)
cs.push("pages/portfolio/index.wxml:view:9:6")
var eRCB=_n('view')
_rz(z,eRCB,'class',36,e,s,gg)
var bSCB=_oz(z,37,e,s,gg)
_(eRCB,bSCB)
cs.push("pages/portfolio/index.wxml:image:9:43")
var oTCB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
cs.pop()
_(eRCB,oTCB)
cs.pop()
_(fICB,eRCB)
cs.pop()
_(b1BB,fICB)
cs.pop()
}
var o2BB=_v()
_(tYBB,o2BB)
if(_oz(z,40,e,s,gg)){o2BB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:11:4")
cs.push("pages/portfolio/index.wxml:view:11:4")
var xUCB=_n('view')
_rz(z,xUCB,'class',41,e,s,gg)
var oVCB=_oz(z,42,e,s,gg)
_(xUCB,oVCB)
cs.pop()
_(o2BB,xUCB)
cs.pop()
}
else if(_oz(z,43,e,s,gg)){o2BB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:12:4")
var fWCB=_v()
_(o2BB,fWCB)
if(_oz(z,44,e,s,gg)){fWCB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:13:6")
cs.push("pages/portfolio/index.wxml:view:14:8")
var cXCB=_n('view')
_rz(z,cXCB,'class',45,e,s,gg)
cs.push("pages/portfolio/index.wxml:input:15:10")
var hYCB=_mz(z,'input',['bindinput',46,'class',1,'placeholder',2,'placeholderClass',3,'value',4],[],e,s,gg)
cs.pop()
_(cXCB,hYCB)
cs.pop()
_(fWCB,cXCB)
cs.push("pages/portfolio/index.wxml:view:17:8")
var oZCB=_n('view')
_rz(z,oZCB,'class',51,e,s,gg)
var o2CB=_v()
_(oZCB,o2CB)
cs.push("pages/portfolio/index.wxml:view:18:10")
var l3CB=function(t5CB,a4CB,e6CB,gg){
cs.push("pages/portfolio/index.wxml:view:18:10")
var o8CB=_mz(z,'view',['bindtap',54,'class',1,'data-v',2],[],t5CB,a4CB,gg)
cs.push("pages/portfolio/index.wxml:view:19:12")
var x9CB=_n('view')
_rz(z,x9CB,'class',57,t5CB,a4CB,gg)
cs.push("pages/portfolio/index.wxml:view:19:31")
var o0CB=_n('view')
_rz(z,o0CB,'class',58,t5CB,a4CB,gg)
var fADB=_oz(z,59,t5CB,a4CB,gg)
_(o0CB,fADB)
cs.pop()
_(x9CB,o0CB)
cs.push("pages/portfolio/index.wxml:view:19:79")
var cBDB=_n('view')
_rz(z,cBDB,'class',60,t5CB,a4CB,gg)
var hCDB=_oz(z,61,t5CB,a4CB,gg)
_(cBDB,hCDB)
cs.pop()
_(x9CB,cBDB)
cs.pop()
_(o8CB,x9CB)
cs.push("pages/portfolio/index.wxml:text:20:12")
var oDDB=_n('text')
_rz(z,oDDB,'class',62,t5CB,a4CB,gg)
var cEDB=_oz(z,63,t5CB,a4CB,gg)
_(oDDB,cEDB)
cs.pop()
_(o8CB,oDDB)
cs.push("pages/portfolio/index.wxml:image:20:47")
var oFDB=_mz(z,'image',['class',64,'src',1],[],t5CB,a4CB,gg)
cs.pop()
_(o8CB,oFDB)
cs.pop()
_(e6CB,o8CB)
return e6CB
}
o2CB.wxXCkey=2
_2z(z,52,l3CB,e,s,gg,o2CB,'item','index','symbol')
cs.pop()
var c1CB=_v()
_(oZCB,c1CB)
if(_oz(z,66,e,s,gg)){c1CB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:22:10")
cs.push("pages/portfolio/index.wxml:view:22:10")
var lGDB=_n('view')
_rz(z,lGDB,'class',67,e,s,gg)
var aHDB=_oz(z,68,e,s,gg)
_(lGDB,aHDB)
cs.pop()
_(c1CB,lGDB)
cs.pop()
}
c1CB.wxXCkey=1
cs.pop()
_(fWCB,oZCB)
cs.pop()
}
else{fWCB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:25:6")
cs.push("pages/portfolio/index.wxml:view:26:8")
var eJDB=_n('view')
_rz(z,eJDB,'class',69,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:10")
var bKDB=_n('view')
_rz(z,bKDB,'class',70,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:31")
var oLDB=_n('view')
var xMDB=_oz(z,71,e,s,gg)
_(oLDB,xMDB)
cs.pop()
_(bKDB,oLDB)
cs.push("pages/portfolio/index.wxml:view:27:56")
var oNDB=_n('view')
_rz(z,oNDB,'class',72,e,s,gg)
var fODB=_oz(z,73,e,s,gg)
_(oNDB,fODB)
cs.pop()
_(bKDB,oNDB)
cs.push("pages/portfolio/index.wxml:input:27:92")
var cPDB=_mz(z,'input',['bindinput',74,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
cs.pop()
_(bKDB,cPDB)
cs.pop()
_(eJDB,bKDB)
cs.push("pages/portfolio/index.wxml:view:28:10")
var hQDB=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:28:53")
var oRDB=_mz(z,'image',['class',82,'src',1],[],e,s,gg)
cs.pop()
_(hQDB,oRDB)
cs.push("pages/portfolio/index.wxml:view:28:97")
var cSDB=_n('view')
_rz(z,cSDB,'class',84,e,s,gg)
var oTDB=_oz(z,85,e,s,gg)
_(cSDB,oTDB)
cs.pop()
_(hQDB,cSDB)
cs.push("pages/portfolio/index.wxml:text:28:135")
var lUDB=_n('text')
var aVDB=_oz(z,86,e,s,gg)
_(lUDB,aVDB)
cs.pop()
_(hQDB,lUDB)
cs.pop()
_(eJDB,hQDB)
cs.pop()
_(fWCB,eJDB)
var tIDB=_v()
_(fWCB,tIDB)
if(_oz(z,87,e,s,gg)){tIDB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:30:8")
cs.push("pages/portfolio/index.wxml:view:30:8")
var tWDB=_n('view')
_rz(z,tWDB,'class',88,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:10")
var eXDB=_n('view')
_rz(z,eXDB,'class',89,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:50")
var bYDB=_n('view')
_rz(z,bYDB,'class',90,e,s,gg)
var oZDB=_oz(z,91,e,s,gg)
_(bYDB,oZDB)
cs.pop()
_(eXDB,bYDB)
cs.push("pages/portfolio/index.wxml:text:31:82")
var x1DB=_n('text')
_rz(z,x1DB,'class',92,e,s,gg)
var o2DB=_oz(z,93,e,s,gg)
_(x1DB,o2DB)
cs.pop()
_(eXDB,x1DB)
cs.push("pages/portfolio/index.wxml:text:31:119")
var f3DB=_n('text')
_rz(z,f3DB,'class',94,e,s,gg)
var c4DB=_oz(z,95,e,s,gg)
_(f3DB,c4DB)
cs.pop()
_(eXDB,f3DB)
cs.push("pages/portfolio/index.wxml:view:31:163")
var h5DB=_n('view')
_rz(z,h5DB,'class',96,e,s,gg)
cs.pop()
_(eXDB,h5DB)
cs.pop()
_(tWDB,eXDB)
var o6DB=_v()
_(tWDB,o6DB)
cs.push("pages/portfolio/index.wxml:view:32:10")
var c7DB=function(l9DB,o8DB,a0DB,gg){
cs.push("pages/portfolio/index.wxml:view:32:10")
var eBEB=_n('view')
_rz(z,eBEB,'class',99,l9DB,o8DB,gg)
cs.push("pages/portfolio/index.wxml:view:33:12")
var bCEB=_n('view')
_rz(z,bCEB,'class',100,l9DB,o8DB,gg)
cs.push("pages/portfolio/index.wxml:view:33:31")
var oDEB=_n('view')
_rz(z,oDEB,'class',101,l9DB,o8DB,gg)
var xEEB=_oz(z,102,l9DB,o8DB,gg)
_(oDEB,xEEB)
cs.pop()
_(bCEB,oDEB)
cs.push("pages/portfolio/index.wxml:view:33:81")
var oFEB=_n('view')
_rz(z,oFEB,'class',103,l9DB,o8DB,gg)
var fGEB=_oz(z,104,l9DB,o8DB,gg)
_(oFEB,fGEB)
cs.pop()
_(bCEB,oFEB)
cs.pop()
_(eBEB,bCEB)
cs.push("pages/portfolio/index.wxml:input:34:12")
var cHEB=_mz(z,'input',['bindinput',105,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],l9DB,o8DB,gg)
cs.pop()
_(eBEB,cHEB)
cs.push("pages/portfolio/index.wxml:input:35:12")
var hIEB=_mz(z,'input',['bindinput',111,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],l9DB,o8DB,gg)
cs.pop()
_(eBEB,hIEB)
cs.push("pages/portfolio/index.wxml:view:36:12")
var oJEB=_mz(z,'view',['bindtap',117,'class',1,'data-v',2],[],l9DB,o8DB,gg)
cs.push("pages/portfolio/index.wxml:image:36:82")
var cKEB=_mz(z,'image',['class',120,'src',1],[],l9DB,o8DB,gg)
cs.pop()
_(oJEB,cKEB)
cs.pop()
_(eBEB,oJEB)
cs.pop()
_(a0DB,eBEB)
return a0DB
}
o6DB.wxXCkey=2
_2z(z,97,c7DB,e,s,gg,o6DB,'item','index','symbol')
cs.pop()
cs.pop()
_(tIDB,tWDB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:39:8")
var oLEB=_n('view')
_rz(z,oLEB,'class',122,e,s,gg)
var lMEB=_oz(z,123,e,s,gg)
_(oLEB,lMEB)
cs.pop()
_(fWCB,oLEB)
cs.push("pages/portfolio/index.wxml:view:40:8")
var aNEB=_n('view')
_rz(z,aNEB,'class',124,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:40:37")
var tOEB=_mz(z,'view',['bindtap',125,'class',1,'data-v',2],[],e,s,gg)
var ePEB=_oz(z,128,e,s,gg)
_(tOEB,ePEB)
cs.pop()
_(aNEB,tOEB)
cs.push("pages/portfolio/index.wxml:view:40:115")
var bQEB=_mz(z,'view',['bindtap',129,'class',1,'data-v',2],[],e,s,gg)
var oREB=_oz(z,132,e,s,gg)
_(bQEB,oREB)
cs.pop()
_(aNEB,bQEB)
cs.pop()
_(fWCB,aNEB)
tIDB.wxXCkey=1
cs.pop()
}
fWCB.wxXCkey=1
cs.pop()
}
else if(_oz(z,133,e,s,gg)){o2BB.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:43:4")
var xSEB=_v()
_(o2BB,xSEB)
if(_oz(z,134,e,s,gg)){xSEB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:44:6")
cs.push("pages/portfolio/index.wxml:view:44:6")
var hWEB=_n('view')
_rz(z,hWEB,'class',135,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:44:53")
var oXEB=_n('text')
var cYEB=_oz(z,136,e,s,gg)
_(oXEB,cYEB)
cs.pop()
_(hWEB,oXEB)
cs.push("pages/portfolio/index.wxml:text:44:97")
var oZEB=_mz(z,'text',['bindtap',137,'class',1],[],e,s,gg)
var l1EB=_oz(z,139,e,s,gg)
_(oZEB,l1EB)
cs.pop()
_(hWEB,oZEB)
cs.pop()
_(xSEB,hWEB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:45:6")
var a2EB=_n('view')
_rz(z,a2EB,'class',140,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:46:8")
var t3EB=_n('view')
_rz(z,t3EB,'class',141,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:46:42")
var e4EB=_n('text')
var b5EB=_oz(z,142,e,s,gg)
_(e4EB,b5EB)
cs.pop()
_(t3EB,e4EB)
cs.push("pages/portfolio/index.wxml:text:46:96")
var o6EB=_n('text')
var x7EB=_oz(z,143,e,s,gg)
_(o6EB,x7EB)
cs.pop()
_(t3EB,o6EB)
cs.pop()
_(a2EB,t3EB)
cs.push("pages/portfolio/index.wxml:view:47:8")
var o8EB=_n('view')
_rz(z,o8EB,'class',144,e,s,gg)
var f9EB=_oz(z,145,e,s,gg)
_(o8EB,f9EB)
cs.pop()
_(a2EB,o8EB)
cs.push("pages/portfolio/index.wxml:view:48:8")
var c0EB=_n('view')
_rz(z,c0EB,'class',146,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:48:36")
var hAFB=_n('text')
_rz(z,hAFB,'class',147,e,s,gg)
var oBFB=_oz(z,148,e,s,gg)
_(hAFB,oBFB)
cs.pop()
_(c0EB,hAFB)
cs.push("pages/portfolio/index.wxml:text:48:75")
var cCFB=_n('text')
_rz(z,cCFB,'class',149,e,s,gg)
var oDFB=_oz(z,150,e,s,gg)
_(cCFB,oDFB)
cs.pop()
_(c0EB,cCFB)
cs.push("pages/portfolio/index.wxml:text:48:123")
var lEFB=_n('text')
_rz(z,lEFB,'class',151,e,s,gg)
var aFFB=_oz(z,152,e,s,gg)
_(lEFB,aFFB)
cs.pop()
_(c0EB,lEFB)
cs.pop()
_(a2EB,c0EB)
cs.push("pages/portfolio/index.wxml:view:49:8")
var tGFB=_n('view')
_rz(z,tGFB,'class',153,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:10")
var eHFB=_n('view')
_rz(z,eHFB,'class',154,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:29")
var bIFB=_n('view')
_rz(z,bIFB,'class',155,e,s,gg)
var oJFB=_oz(z,156,e,s,gg)
_(bIFB,oJFB)
cs.pop()
_(eHFB,bIFB)
cs.push("pages/portfolio/index.wxml:view:50:68")
var xKFB=_n('view')
_rz(z,xKFB,'class',157,e,s,gg)
var oLFB=_oz(z,158,e,s,gg)
_(xKFB,oLFB)
cs.pop()
_(eHFB,xKFB)
cs.pop()
_(tGFB,eHFB)
cs.push("pages/portfolio/index.wxml:view:51:10")
var fMFB=_n('view')
_rz(z,fMFB,'class',159,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:51:29")
var cNFB=_n('view')
_rz(z,cNFB,'class',160,e,s,gg)
var hOFB=_oz(z,161,e,s,gg)
_(cNFB,hOFB)
cs.pop()
_(fMFB,cNFB)
cs.push("pages/portfolio/index.wxml:view:51:68")
var oPFB=_n('view')
_rz(z,oPFB,'class',162,e,s,gg)
var cQFB=_oz(z,163,e,s,gg)
_(oPFB,cQFB)
cs.pop()
_(fMFB,oPFB)
cs.pop()
_(tGFB,fMFB)
cs.push("pages/portfolio/index.wxml:view:52:10")
var oRFB=_mz(z,'view',['bindtap',164,'class',1],[],e,s,gg)
var lSFB=_oz(z,166,e,s,gg)
_(oRFB,lSFB)
cs.pop()
_(tGFB,oRFB)
cs.pop()
_(a2EB,tGFB)
cs.pop()
_(o2BB,a2EB)
var oTEB=_v()
_(o2BB,oTEB)
if(_oz(z,167,e,s,gg)){oTEB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:55:6")
cs.push("pages/portfolio/index.wxml:view:55:6")
var aTFB=_n('view')
_rz(z,aTFB,'class',168,e,s,gg)
var tUFB=_oz(z,169,e,s,gg)
_(aTFB,tUFB)
cs.pop()
_(oTEB,aTFB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:56:6")
var eVFB=_n('view')
_rz(z,eVFB,'class',170,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:57:8")
var oXFB=_n('view')
_rz(z,oXFB,'class',171,e,s,gg)
var xYFB=_v()
_(oXFB,xYFB)
cs.push("pages/portfolio/index.wxml:view:57:32")
var oZFB=function(c2FB,f1FB,h3FB,gg){
cs.push("pages/portfolio/index.wxml:view:57:32")
var c5FB=_mz(z,'view',['bindtap',174,'class',1,'data-v',2],[],c2FB,f1FB,gg)
var o6FB=_oz(z,177,c2FB,f1FB,gg)
_(c5FB,o6FB)
cs.pop()
_(h3FB,c5FB)
return h3FB
}
_wp('pages/portfolio/index.wxml:view:57:32: wx:key="0" does not look like a valid key name.')
xYFB.wxXCkey=2
_2z(z,172,oZFB,e,s,gg,xYFB,'item','index','0')
cs.pop()
cs.pop()
_(eVFB,oXFB)
var bWFB=_v()
_(eVFB,bWFB)
if(_oz(z,178,e,s,gg)){bWFB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:58:8")
cs.push("pages/portfolio/index.wxml:view:59:10")
var a8FB=_n('view')
_rz(z,a8FB,'class',179,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:59:48")
var t9FB=_n('view')
_rz(z,t9FB,'class',180,e,s,gg)
var e0FB=_oz(z,181,e,s,gg)
_(t9FB,e0FB)
cs.pop()
_(a8FB,t9FB)
cs.push("pages/portfolio/index.wxml:view:59:89")
var bAGB=_n('view')
_rz(z,bAGB,'class',182,e,s,gg)
var oBGB=_oz(z,183,e,s,gg)
_(bAGB,oBGB)
cs.pop()
_(a8FB,bAGB)
cs.push("pages/portfolio/index.wxml:view:59:139")
var xCGB=_n('view')
_rz(z,xCGB,'class',184,e,s,gg)
var oDGB=_oz(z,185,e,s,gg)
_(xCGB,oDGB)
cs.pop()
_(a8FB,xCGB)
cs.push("pages/portfolio/index.wxml:view:59:189")
var fEGB=_n('view')
_rz(z,fEGB,'class',186,e,s,gg)
var cFGB=_oz(z,187,e,s,gg)
_(fEGB,cFGB)
cs.pop()
_(a8FB,fEGB)
cs.pop()
_(bWFB,a8FB)
var hGGB=_v()
_(bWFB,hGGB)
cs.push("pages/portfolio/index.wxml:view:60:10")
var oHGB=function(oJGB,cIGB,lKGB,gg){
cs.push("pages/portfolio/index.wxml:view:60:10")
var tMGB=_mz(z,'view',['bindtap',190,'class',1,'data-v',2],[],oJGB,cIGB,gg)
cs.push("pages/portfolio/index.wxml:view:61:12")
var eNGB=_n('view')
_rz(z,eNGB,'class',193,oJGB,cIGB,gg)
cs.push("pages/portfolio/index.wxml:view:61:31")
var bOGB=_n('view')
_rz(z,bOGB,'class',194,oJGB,cIGB,gg)
var oPGB=_oz(z,195,oJGB,cIGB,gg)
_(bOGB,oPGB)
cs.pop()
_(eNGB,bOGB)
cs.push("pages/portfolio/index.wxml:view:61:79")
var xQGB=_n('view')
_rz(z,xQGB,'class',196,oJGB,cIGB,gg)
var oRGB=_oz(z,197,oJGB,cIGB,gg)
_(xQGB,oRGB)
cs.pop()
_(eNGB,xQGB)
cs.pop()
_(tMGB,eNGB)
cs.push("pages/portfolio/index.wxml:view:62:12")
var fSGB=_n('view')
_rz(z,fSGB,'class',198,oJGB,cIGB,gg)
cs.push("pages/portfolio/index.wxml:view:62:40")
var cTGB=_n('view')
_rz(z,cTGB,'class',199,oJGB,cIGB,gg)
var hUGB=_oz(z,200,oJGB,cIGB,gg)
_(cTGB,hUGB)
cs.pop()
_(fSGB,cTGB)
cs.push("pages/portfolio/index.wxml:view:62:79")
var oVGB=_n('view')
_rz(z,oVGB,'class',201,oJGB,cIGB,gg)
var cWGB=_oz(z,202,oJGB,cIGB,gg)
_(oVGB,cWGB)
cs.pop()
_(fSGB,oVGB)
cs.pop()
_(tMGB,fSGB)
cs.push("pages/portfolio/index.wxml:view:63:12")
var oXGB=_n('view')
_rz(z,oXGB,'class',203,oJGB,cIGB,gg)
cs.push("pages/portfolio/index.wxml:view:63:40")
var lYGB=_n('view')
_rz(z,lYGB,'class',204,oJGB,cIGB,gg)
var aZGB=_oz(z,205,oJGB,cIGB,gg)
_(lYGB,aZGB)
cs.pop()
_(oXGB,lYGB)
cs.push("pages/portfolio/index.wxml:view:63:79")
var t1GB=_n('view')
_rz(z,t1GB,'class',206,oJGB,cIGB,gg)
var e2GB=_oz(z,207,oJGB,cIGB,gg)
_(t1GB,e2GB)
cs.pop()
_(oXGB,t1GB)
cs.pop()
_(tMGB,oXGB)
cs.push("pages/portfolio/index.wxml:view:64:12")
var b3GB=_n('view')
_rz(z,b3GB,'class',208,oJGB,cIGB,gg)
cs.push("pages/portfolio/index.wxml:view:64:54")
var o4GB=_n('view')
_rz(z,o4GB,'class',209,oJGB,cIGB,gg)
var x5GB=_oz(z,210,oJGB,cIGB,gg)
_(o4GB,x5GB)
cs.pop()
_(b3GB,o4GB)
cs.push("pages/portfolio/index.wxml:view:64:91")
var o6GB=_n('view')
_rz(z,o6GB,'class',211,oJGB,cIGB,gg)
var f7GB=_oz(z,212,oJGB,cIGB,gg)
_(o6GB,f7GB)
cs.pop()
_(b3GB,o6GB)
cs.pop()
_(tMGB,b3GB)
cs.pop()
_(lKGB,tMGB)
return lKGB
}
hGGB.wxXCkey=2
_2z(z,188,oHGB,e,s,gg,hGGB,'item','index','symbol')
cs.pop()
var l7FB=_v()
_(bWFB,l7FB)
if(_oz(z,213,e,s,gg)){l7FB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:66:10")
cs.push("pages/portfolio/index.wxml:view:66:10")
var c8GB=_n('view')
_rz(z,c8GB,'class',214,e,s,gg)
cs.push("pages/portfolio/index.wxml:image:66:62")
var h9GB=_mz(z,'image',['class',215,'src',1],[],e,s,gg)
cs.pop()
_(c8GB,h9GB)
cs.push("pages/portfolio/index.wxml:view:66:117")
var o0GB=_n('view')
_rz(z,o0GB,'class',217,e,s,gg)
var cAHB=_oz(z,218,e,s,gg)
_(o0GB,cAHB)
cs.pop()
_(c8GB,o0GB)
var oBHB=_oz(z,219,e,s,gg)
_(c8GB,oBHB)
cs.push("pages/portfolio/index.wxml:view:66:208")
var lCHB=_n('view')
cs.push("pages/portfolio/index.wxml:view:66:214")
var aDHB=_mz(z,'view',['bindtap',220,'class',1],[],e,s,gg)
var tEHB=_oz(z,222,e,s,gg)
_(aDHB,tEHB)
cs.pop()
_(lCHB,aDHB)
cs.pop()
_(c8GB,lCHB)
cs.pop()
_(l7FB,c8GB)
cs.pop()
}
l7FB.wxXCkey=1
cs.pop()
}
else if(_oz(z,223,e,s,gg)){bWFB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:68:8")
cs.push("pages/portfolio/index.wxml:view:69:10")
var bGHB=_n('view')
_rz(z,bGHB,'class',224,e,s,gg)
var oHHB=_v()
_(bGHB,oHHB)
cs.push("pages/portfolio/index.wxml:view:70:12")
var xIHB=function(fKHB,oJHB,cLHB,gg){
cs.push("pages/portfolio/index.wxml:view:70:12")
var oNHB=_n('view')
_rz(z,oNHB,'class',227,fKHB,oJHB,gg)
cs.push("pages/portfolio/index.wxml:view:70:133")
var cOHB=_n('view')
_rz(z,cOHB,'class',228,fKHB,oJHB,gg)
var oPHB=_oz(z,229,fKHB,oJHB,gg)
_(cOHB,oPHB)
cs.pop()
_(oNHB,cOHB)
cs.push("pages/portfolio/index.wxml:view:70:171")
var lQHB=_n('view')
_rz(z,lQHB,'class',230,fKHB,oJHB,gg)
var aRHB=_oz(z,231,fKHB,oJHB,gg)
_(lQHB,aRHB)
cs.pop()
_(oNHB,lQHB)
cs.pop()
_(cLHB,oNHB)
return cLHB
}
_wp('pages/portfolio/index.wxml:view:70:12: wx:key="0" does not look like a valid key name.')
oHHB.wxXCkey=2
_2z(z,225,xIHB,e,s,gg,oHHB,'item','index','0')
cs.pop()
cs.pop()
_(bWFB,bGHB)
cs.push("pages/portfolio/index.wxml:view:72:10")
var tSHB=_n('view')
_rz(z,tSHB,'class',232,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:72:48")
var eTHB=_n('view')
_rz(z,eTHB,'class',233,e,s,gg)
var bUHB=_oz(z,234,e,s,gg)
_(eTHB,bUHB)
cs.pop()
_(tSHB,eTHB)
cs.push("pages/portfolio/index.wxml:view:72:89")
var oVHB=_n('view')
_rz(z,oVHB,'class',235,e,s,gg)
var xWHB=_oz(z,236,e,s,gg)
_(oVHB,xWHB)
cs.pop()
_(tSHB,oVHB)
cs.push("pages/portfolio/index.wxml:view:72:130")
var oXHB=_n('view')
_rz(z,oXHB,'class',237,e,s,gg)
var fYHB=_oz(z,238,e,s,gg)
_(oXHB,fYHB)
cs.pop()
_(tSHB,oXHB)
cs.push("pages/portfolio/index.wxml:view:72:177")
var cZHB=_n('view')
_rz(z,cZHB,'class',239,e,s,gg)
var h1HB=_oz(z,240,e,s,gg)
_(cZHB,h1HB)
cs.pop()
_(tSHB,cZHB)
cs.pop()
_(bWFB,tSHB)
var o2HB=_v()
_(bWFB,o2HB)
cs.push("pages/portfolio/index.wxml:view:73:10")
var c3HB=function(l5HB,o4HB,a6HB,gg){
cs.push("pages/portfolio/index.wxml:view:73:10")
var e8HB=_mz(z,'view',['bindtap',243,'class',1,'data-v',2],[],l5HB,o4HB,gg)
cs.push("pages/portfolio/index.wxml:view:74:12")
var o0HB=_n('view')
_rz(z,o0HB,'class',246,l5HB,o4HB,gg)
cs.push("pages/portfolio/index.wxml:view:75:14")
var xAIB=_n('view')
_rz(z,xAIB,'class',247,l5HB,o4HB,gg)
cs.push("pages/portfolio/index.wxml:view:75:41")
var oBIB=_n('view')
_rz(z,oBIB,'class',248,l5HB,o4HB,gg)
var fCIB=_oz(z,249,l5HB,o4HB,gg)
_(oBIB,fCIB)
cs.pop()
_(xAIB,oBIB)
cs.push("pages/portfolio/index.wxml:view:75:99")
var cDIB=_n('view')
_rz(z,cDIB,'class',250,l5HB,o4HB,gg)
cs.push("pages/portfolio/index.wxml:view:75:118")
var hEIB=_n('view')
_rz(z,hEIB,'class',251,l5HB,o4HB,gg)
var oFIB=_oz(z,252,l5HB,o4HB,gg)
_(hEIB,oFIB)
cs.pop()
_(cDIB,hEIB)
cs.push("pages/portfolio/index.wxml:view:75:162")
var cGIB=_n('view')
_rz(z,cGIB,'class',253,l5HB,o4HB,gg)
var oHIB=_oz(z,254,l5HB,o4HB,gg)
_(cGIB,oHIB)
cs.pop()
_(cDIB,cGIB)
cs.pop()
_(xAIB,cDIB)
cs.pop()
_(o0HB,xAIB)
cs.push("pages/portfolio/index.wxml:view:76:14")
var lIIB=_n('view')
_rz(z,lIIB,'class',255,l5HB,o4HB,gg)
var aJIB=_oz(z,256,l5HB,o4HB,gg)
_(lIIB,aJIB)
cs.pop()
_(o0HB,lIIB)
cs.push("pages/portfolio/index.wxml:view:76:65")
var tKIB=_n('view')
_rz(z,tKIB,'class',257,l5HB,o4HB,gg)
var eLIB=_oz(z,258,l5HB,o4HB,gg)
_(tKIB,eLIB)
cs.pop()
_(o0HB,tKIB)
cs.push("pages/portfolio/index.wxml:view:76:133")
var bMIB=_n('view')
_rz(z,bMIB,'class',259,l5HB,o4HB,gg)
var oNIB=_oz(z,260,l5HB,o4HB,gg)
_(bMIB,oNIB)
cs.pop()
_(o0HB,bMIB)
cs.pop()
_(e8HB,o0HB)
var b9HB=_v()
_(e8HB,b9HB)
if(_oz(z,261,l5HB,o4HB,gg)){b9HB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:78:12")
cs.push("pages/portfolio/index.wxml:view:78:12")
var xOIB=_n('view')
_rz(z,xOIB,'class',262,l5HB,o4HB,gg)
var oPIB=_oz(z,263,l5HB,o4HB,gg)
_(xOIB,oPIB)
cs.pop()
_(b9HB,xOIB)
cs.pop()
}
b9HB.wxXCkey=1
cs.pop()
_(a6HB,e8HB)
return a6HB
}
o2HB.wxXCkey=2
_2z(z,241,c3HB,e,s,gg,o2HB,'item','index','id')
cs.pop()
var eFHB=_v()
_(bWFB,eFHB)
if(_oz(z,264,e,s,gg)){eFHB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:80:10")
cs.push("pages/portfolio/index.wxml:view:80:10")
var fQIB=_n('view')
_rz(z,fQIB,'class',265,e,s,gg)
var cRIB=_oz(z,266,e,s,gg)
_(fQIB,cRIB)
cs.pop()
_(eFHB,fQIB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:81:10")
var hSIB=_n('view')
_rz(z,hSIB,'class',267,e,s,gg)
var oTIB=_oz(z,268,e,s,gg)
_(hSIB,oTIB)
cs.pop()
_(bWFB,hSIB)
eFHB.wxXCkey=1
cs.pop()
}
else{bWFB.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:83:8")
cs.push("pages/portfolio/index.wxml:view:84:10")
var cUIB=_n('view')
_rz(z,cUIB,'class',269,e,s,gg)
var oVIB=_v()
_(cUIB,oVIB)
cs.push("pages/portfolio/index.wxml:view:84:34")
var lWIB=function(tYIB,aXIB,eZIB,gg){
cs.push("pages/portfolio/index.wxml:view:84:34")
var o2IB=_mz(z,'view',['class',272,'style',1],[],tYIB,aXIB,gg)
cs.pop()
_(eZIB,o2IB)
return eZIB
}
oVIB.wxXCkey=2
_2z(z,270,lWIB,e,s,gg,oVIB,'item','index','symbol')
cs.pop()
cs.pop()
_(bWFB,cUIB)
var x3IB=_v()
_(bWFB,x3IB)
cs.push("pages/portfolio/index.wxml:view:85:10")
var o4IB=function(c6IB,f5IB,h7IB,gg){
cs.push("pages/portfolio/index.wxml:view:85:10")
var c9IB=_mz(z,'view',['bindtap',276,'class',1,'data-v',2],[],c6IB,f5IB,gg)
cs.push("pages/portfolio/index.wxml:view:86:12")
var o0IB=_mz(z,'view',['class',279,'style',1],[],c6IB,f5IB,gg)
cs.pop()
_(c9IB,o0IB)
cs.push("pages/portfolio/index.wxml:view:86:71")
var lAJB=_n('view')
_rz(z,lAJB,'class',281,c6IB,f5IB,gg)
var aBJB=_oz(z,282,c6IB,f5IB,gg)
_(lAJB,aBJB)
cs.pop()
_(c9IB,lAJB)
cs.push("pages/portfolio/index.wxml:view:86:115")
var tCJB=_n('view')
_rz(z,tCJB,'class',283,c6IB,f5IB,gg)
var eDJB=_oz(z,284,c6IB,f5IB,gg)
_(tCJB,eDJB)
cs.pop()
_(c9IB,tCJB)
cs.push("pages/portfolio/index.wxml:view:86:150")
var bEJB=_n('view')
_rz(z,bEJB,'class',285,c6IB,f5IB,gg)
var oFJB=_oz(z,286,c6IB,f5IB,gg)
_(bEJB,oFJB)
cs.pop()
_(c9IB,bEJB)
cs.pop()
_(h7IB,c9IB)
return h7IB
}
x3IB.wxXCkey=2
_2z(z,274,o4IB,e,s,gg,x3IB,'item','index','symbol')
cs.pop()
cs.pop()
}
bWFB.wxXCkey=1
cs.pop()
_(o2BB,eVFB)
var fUEB=_v()
_(o2BB,fUEB)
if(_oz(z,287,e,s,gg)){fUEB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:90:6")
cs.push("pages/portfolio/index.wxml:view:90:6")
var xGJB=_n('view')
_rz(z,xGJB,'class',288,e,s,gg)
var oHJB=_oz(z,289,e,s,gg)
_(xGJB,oHJB)
cs.pop()
_(fUEB,xGJB)
cs.pop()
}
var cVEB=_v()
_(o2BB,cVEB)
if(_oz(z,290,e,s,gg)){cVEB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:91:6")
cs.push("pages/portfolio/index.wxml:view:91:6")
var fIJB=_n('view')
_rz(z,fIJB,'class',291,e,s,gg)
var cJJB=_oz(z,292,e,s,gg)
_(fIJB,cJJB)
cs.pop()
_(cVEB,fIJB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:92:6")
var hKJB=_mz(z,'view',['bindtap',293,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:92:54")
var oLJB=_mz(z,'image',['class',295,'src',1],[],e,s,gg)
cs.pop()
_(hKJB,oLJB)
cs.push("pages/portfolio/index.wxml:view:92:100")
var cMJB=_n('view')
_rz(z,cMJB,'class',297,e,s,gg)
var oNJB=_oz(z,298,e,s,gg)
_(cMJB,oNJB)
cs.pop()
_(hKJB,cMJB)
cs.push("pages/portfolio/index.wxml:image:92:144")
var lOJB=_mz(z,'image',['class',299,'src',1],[],e,s,gg)
cs.pop()
_(hKJB,lOJB)
cs.pop()
_(o2BB,hKJB)
cs.push("pages/portfolio/index.wxml:view:93:6")
var aPJB=_n('view')
_rz(z,aPJB,'class',301,e,s,gg)
cs.pop()
_(o2BB,aPJB)
xSEB.wxXCkey=1
oTEB.wxXCkey=1
fUEB.wxXCkey=1
cVEB.wxXCkey=1
cs.pop()
}
eZBB.wxXCkey=1
b1BB.wxXCkey=1
o2BB.wxXCkey=1
cs.pop()
_(r,tYBB)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_7()
cs.push("pages/quote/index.wxml:view:1:1")
var eRJB=_n('view')
_rz(z,eRJB,'class',0,e,s,gg)
cs.push("pages/quote/index.wxml:view:2:4")
var oTJB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:2:76")
var xUJB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:3:6")
var oVJB=_mz(z,'view',['ariaLabel',5,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:3:69")
var fWJB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(oVJB,fWJB)
cs.pop()
_(xUJB,oVJB)
cs.push("pages/quote/index.wxml:view:4:6")
var cXJB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:4:42")
var hYJB=_n('view')
_rz(z,hYJB,'class',12,e,s,gg)
var oZJB=_oz(z,13,e,s,gg)
_(hYJB,oZJB)
cs.pop()
_(cXJB,hYJB)
cs.push("pages/quote/index.wxml:view:4:80")
var c1JB=_n('view')
_rz(z,c1JB,'class',14,e,s,gg)
var o2JB=_oz(z,15,e,s,gg)
_(c1JB,o2JB)
cs.pop()
_(cXJB,c1JB)
cs.pop()
_(xUJB,cXJB)
cs.push("pages/quote/index.wxml:view:5:6")
var l3JB=_mz(z,'view',['ariaLabel',16,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:5:84")
var a4JB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
cs.pop()
_(l3JB,a4JB)
cs.pop()
_(xUJB,l3JB)
cs.push("pages/quote/index.wxml:view:6:6")
var t5JB=_mz(z,'view',['ariaLabel',22,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:6:83")
var e6JB=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
cs.pop()
_(t5JB,e6JB)
cs.pop()
_(xUJB,t5JB)
cs.pop()
_(oTJB,xUJB)
cs.pop()
_(eRJB,oTJB)
var bSJB=_v()
_(eRJB,bSJB)
if(_oz(z,28,e,s,gg)){bSJB.wxVkey=1
cs.push("pages/quote/index.wxml:view:8:4")
cs.push("pages/quote/index.wxml:view:8:4")
var b7JB=_n('view')
_rz(z,b7JB,'class',29,e,s,gg)
var o8JB=_oz(z,30,e,s,gg)
_(b7JB,o8JB)
cs.pop()
_(bSJB,b7JB)
cs.pop()
}
else if(_oz(z,31,e,s,gg)){bSJB.wxVkey=2
cs.push("pages/quote/index.wxml:view:8:63")
cs.push("pages/quote/index.wxml:view:8:63")
var x9JB=_n('view')
_rz(z,x9JB,'class',32,e,s,gg)
var o0JB=_oz(z,33,e,s,gg)
_(x9JB,o0JB)
cs.push("pages/quote/index.wxml:view:8:112")
var fAKB=_n('view')
cs.push("pages/quote/index.wxml:view:8:118")
var cBKB=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
var hCKB=_oz(z,36,e,s,gg)
_(cBKB,hCKB)
cs.pop()
_(fAKB,cBKB)
cs.pop()
_(x9JB,fAKB)
cs.pop()
_(bSJB,x9JB)
cs.pop()
}
else{bSJB.wxVkey=3
cs.push("pages/quote/index.wxml:block:9:4")
cs.push("pages/quote/index.wxml:view:10:6")
var oDKB=_n('view')
_rz(z,oDKB,'class',37,e,s,gg)
cs.push("pages/quote/index.wxml:view:11:8")
var cEKB=_n('view')
_rz(z,cEKB,'class',38,e,s,gg)
cs.push("pages/quote/index.wxml:view:12:10")
var oFKB=_n('view')
_rz(z,oFKB,'class',39,e,s,gg)
cs.push("pages/quote/index.wxml:view:13:12")
var lGKB=_n('view')
_rz(z,lGKB,'class',40,e,s,gg)
cs.push("pages/quote/index.wxml:text:13:30")
var aHKB=_n('text')
_rz(z,aHKB,'class',41,e,s,gg)
var tIKB=_oz(z,42,e,s,gg)
_(aHKB,tIKB)
cs.pop()
_(lGKB,aHKB)
cs.push("pages/quote/index.wxml:text:13:77")
var eJKB=_n('text')
_rz(z,eJKB,'class',43,e,s,gg)
var bKKB=_oz(z,44,e,s,gg)
_(eJKB,bKKB)
cs.pop()
_(lGKB,eJKB)
cs.pop()
_(oFKB,lGKB)
cs.push("pages/quote/index.wxml:view:14:12")
var oLKB=_n('view')
_rz(z,oLKB,'class',45,e,s,gg)
cs.push("pages/quote/index.wxml:text:14:41")
var xMKB=_n('text')
var oNKB=_oz(z,46,e,s,gg)
_(xMKB,oNKB)
cs.pop()
_(oLKB,xMKB)
cs.push("pages/quote/index.wxml:text:14:68")
var fOKB=_n('text')
var cPKB=_oz(z,47,e,s,gg)
_(fOKB,cPKB)
cs.pop()
_(oLKB,fOKB)
cs.pop()
_(oFKB,oLKB)
cs.pop()
_(cEKB,oFKB)
cs.push("pages/quote/index.wxml:view:16:10")
var hQKB=_n('view')
_rz(z,hQKB,'class',48,e,s,gg)
var oRKB=_v()
_(hQKB,oRKB)
cs.push("pages/quote/index.wxml:view:17:12")
var cSKB=function(lUKB,oTKB,aVKB,gg){
cs.push("pages/quote/index.wxml:view:17:12")
var eXKB=_n('view')
_rz(z,eXKB,'class',51,lUKB,oTKB,gg)
cs.push("pages/quote/index.wxml:text:18:14")
var bYKB=_n('text')
_rz(z,bYKB,'class',52,lUKB,oTKB,gg)
var oZKB=_oz(z,53,lUKB,oTKB,gg)
_(bYKB,oZKB)
cs.pop()
_(eXKB,bYKB)
cs.push("pages/quote/index.wxml:text:18:55")
var x1KB=_n('text')
_rz(z,x1KB,'class',54,lUKB,oTKB,gg)
var o2KB=_oz(z,55,lUKB,oTKB,gg)
_(x1KB,o2KB)
cs.pop()
_(eXKB,x1KB)
cs.pop()
_(aVKB,eXKB)
return aVKB
}
oRKB.wxXCkey=2
_2z(z,49,cSKB,e,s,gg,oRKB,'item','index','label')
cs.pop()
cs.pop()
_(cEKB,hQKB)
cs.pop()
_(oDKB,cEKB)
cs.push("pages/quote/index.wxml:view:22:8")
var f3KB=_n('view')
_rz(z,f3KB,'class',56,e,s,gg)
cs.push("pages/quote/index.wxml:view:23:10")
var c4KB=_n('view')
_rz(z,c4KB,'class',57,e,s,gg)
var h5KB=_oz(z,58,e,s,gg)
_(c4KB,h5KB)
cs.pop()
_(f3KB,c4KB)
cs.push("pages/quote/index.wxml:view:24:10")
var o6KB=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:24:51")
var c7KB=_n('view')
_rz(z,c7KB,'class',61,e,s,gg)
cs.pop()
_(o6KB,c7KB)
cs.push("pages/quote/index.wxml:text:24:101")
var o8KB=_n('text')
var l9KB=_oz(z,62,e,s,gg)
_(o8KB,l9KB)
cs.pop()
_(o6KB,o8KB)
cs.pop()
_(f3KB,o6KB)
cs.pop()
_(oDKB,f3KB)
cs.pop()
_(bSJB,oDKB)
cs.push("pages/quote/index.wxml:view:27:6")
var a0KB=_n('view')
_rz(z,a0KB,'class',63,e,s,gg)
cs.push("pages/quote/index.wxml:view:28:8")
var eBLB=_n('view')
_rz(z,eBLB,'class',64,e,s,gg)
var bCLB=_v()
_(eBLB,bCLB)
cs.push("pages/quote/index.wxml:view:29:10")
var oDLB=function(oFLB,xELB,fGLB,gg){
cs.push("pages/quote/index.wxml:view:29:10")
var hILB=_mz(z,'view',['bindtap',67,'class',1,'data-v',2],[],oFLB,xELB,gg)
var oJLB=_oz(z,70,oFLB,xELB,gg)
_(hILB,oJLB)
cs.pop()
_(fGLB,hILB)
return fGLB
}
_wp('pages/quote/index.wxml:view:29:10: wx:key="0" does not look like a valid key name.')
bCLB.wxXCkey=2
_2z(z,65,oDLB,e,s,gg,bCLB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:30:10")
var cKLB=_mz(z,'view',['bindtap',71,'class',1],[],e,s,gg)
var oLLB=_oz(z,73,e,s,gg)
_(cKLB,oLLB)
cs.push("pages/quote/index.wxml:text:30:75")
var lMLB=_n('text')
_rz(z,lMLB,'class',74,e,s,gg)
var aNLB=_oz(z,75,e,s,gg)
_(lMLB,aNLB)
cs.pop()
_(cKLB,lMLB)
cs.pop()
_(eBLB,cKLB)
cs.pop()
_(a0KB,eBLB)
cs.push("pages/quote/index.wxml:view:32:8")
var tOLB=_n('view')
_rz(z,tOLB,'class',76,e,s,gg)
var ePLB=_v()
_(tOLB,ePLB)
if(_oz(z,77,e,s,gg)){ePLB.wxVkey=1
cs.push("pages/quote/index.wxml:view:33:10")
cs.push("pages/quote/index.wxml:view:33:10")
var bQLB=_n('view')
_rz(z,bQLB,'class',78,e,s,gg)
var oRLB=_v()
_(bQLB,oRLB)
cs.push("pages/quote/index.wxml:text:33:58")
var xSLB=function(fULB,oTLB,cVLB,gg){
cs.push("pages/quote/index.wxml:text:33:58")
var oXLB=_n('text')
_rz(z,oXLB,'style',81,fULB,oTLB,gg)
var cYLB=_oz(z,82,fULB,oTLB,gg)
_(oXLB,cYLB)
cs.pop()
_(cVLB,oXLB)
return cVLB
}
oRLB.wxXCkey=2
_2z(z,79,xSLB,e,s,gg,oRLB,'item','index','text')
cs.pop()
cs.pop()
_(ePLB,bQLB)
cs.pop()
}
else{ePLB.wxVkey=2
cs.push("pages/quote/index.wxml:view:34:10")
cs.push("pages/quote/index.wxml:view:34:10")
var oZLB=_n('view')
_rz(z,oZLB,'class',83,e,s,gg)
var l1LB=_oz(z,84,e,s,gg)
_(oZLB,l1LB)
cs.pop()
_(ePLB,oZLB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:35:10")
var a2LB=_mz(z,'view',['ariaLabel',85,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:35:85")
var t3LB=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
cs.pop()
_(a2LB,t3LB)
cs.pop()
_(tOLB,a2LB)
ePLB.wxXCkey=1
cs.pop()
_(a0KB,tOLB)
cs.push("pages/quote/index.wxml:view:37:8")
var e4LB=_n('view')
_rz(z,e4LB,'class',90,e,s,gg)
cs.push("pages/quote/index.wxml:canvas:38:10")
var o6LB=_mz(z,'canvas',['bindtouchcancel',91,'bindtouchend',1,'bindtouchstart',2,'catchtouchmove',3,'class',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(e4LB,o6LB)
var b5LB=_v()
_(e4LB,b5LB)
if(_oz(z,98,e,s,gg)){b5LB.wxVkey=1
cs.push("pages/quote/index.wxml:view:39:10")
cs.push("pages/quote/index.wxml:view:39:10")
var x7LB=_n('view')
_rz(z,x7LB,'class',99,e,s,gg)
cs.push("pages/quote/index.wxml:view:39:78")
var f9LB=_n('view')
var c0LB=_oz(z,100,e,s,gg)
_(f9LB,c0LB)
cs.pop()
_(x7LB,f9LB)
var o8LB=_v()
_(x7LB,o8LB)
if(_oz(z,101,e,s,gg)){o8LB.wxVkey=1
cs.push("pages/quote/index.wxml:view:40:12")
cs.push("pages/quote/index.wxml:view:40:12")
var hAMB=_mz(z,'view',['bindtap',102,'class',1],[],e,s,gg)
var oBMB=_oz(z,104,e,s,gg)
_(hAMB,oBMB)
cs.pop()
_(o8LB,hAMB)
cs.pop()
}
o8LB.wxXCkey=1
cs.pop()
_(b5LB,x7LB)
cs.pop()
}
b5LB.wxXCkey=1
cs.pop()
_(a0KB,e4LB)
cs.push("pages/quote/index.wxml:view:43:8")
var cCMB=_n('view')
_rz(z,cCMB,'class',105,e,s,gg)
cs.push("pages/quote/index.wxml:view:44:10")
var lEMB=_n('view')
_rz(z,lEMB,'class',106,e,s,gg)
cs.push("pages/quote/index.wxml:text:44:75")
var aFMB=_n('text')
_rz(z,aFMB,'class',107,e,s,gg)
var tGMB=_oz(z,108,e,s,gg)
_(aFMB,tGMB)
cs.pop()
_(lEMB,aFMB)
cs.push("pages/quote/index.wxml:text:44:114")
var eHMB=_n('text')
_rz(z,eHMB,'class',109,e,s,gg)
var bIMB=_oz(z,110,e,s,gg)
_(eHMB,bIMB)
cs.pop()
_(lEMB,eHMB)
cs.pop()
_(cCMB,lEMB)
var oDMB=_v()
_(cCMB,oDMB)
if(_oz(z,111,e,s,gg)){oDMB.wxVkey=1
cs.push("pages/quote/index.wxml:view:45:10")
cs.push("pages/quote/index.wxml:view:45:10")
var oJMB=_n('view')
_rz(z,oJMB,'class',112,e,s,gg)
cs.push("pages/quote/index.wxml:view:46:12")
var xKMB=_n('view')
_rz(z,xKMB,'class',113,e,s,gg)
var oLMB=_oz(z,114,e,s,gg)
_(xKMB,oLMB)
cs.pop()
_(oJMB,xKMB)
cs.pop()
_(oDMB,oJMB)
cs.pop()
}
oDMB.wxXCkey=1
cs.pop()
_(a0KB,cCMB)
var tALB=_v()
_(a0KB,tALB)
if(_oz(z,115,e,s,gg)){tALB.wxVkey=1
cs.push("pages/quote/index.wxml:view:49:8")
cs.push("pages/quote/index.wxml:view:49:8")
var fMMB=_n('view')
_rz(z,fMMB,'class',116,e,s,gg)
cs.push("pages/quote/index.wxml:view:50:10")
var hOMB=_mz(z,'view',['bindtap',117,'class',1],[],e,s,gg)
var oPMB=_oz(z,119,e,s,gg)
_(hOMB,oPMB)
cs.pop()
_(fMMB,hOMB)
cs.push("pages/quote/index.wxml:view:51:10")
var cQMB=_mz(z,'view',['bindtap',120,'class',1],[],e,s,gg)
var oRMB=_oz(z,122,e,s,gg)
_(cQMB,oRMB)
cs.pop()
_(fMMB,cQMB)
var cNMB=_v()
_(fMMB,cNMB)
if(_oz(z,123,e,s,gg)){cNMB.wxVkey=1
cs.push("pages/quote/index.wxml:view:52:10")
cs.push("pages/quote/index.wxml:view:52:10")
var lSMB=_mz(z,'view',['bindtap',124,'class',1],[],e,s,gg)
var aTMB=_oz(z,126,e,s,gg)
_(lSMB,aTMB)
cs.pop()
_(cNMB,lSMB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:53:10")
var tUMB=_n('view')
_rz(z,tUMB,'class',127,e,s,gg)
cs.pop()
_(fMMB,tUMB)
cs.push("pages/quote/index.wxml:view:54:10")
var eVMB=_mz(z,'view',['bindtap',128,'class',1,'data-v',2],[],e,s,gg)
var bWMB=_oz(z,131,e,s,gg)
_(eVMB,bWMB)
cs.pop()
_(fMMB,eVMB)
cs.push("pages/quote/index.wxml:view:55:10")
var oXMB=_mz(z,'view',['bindtap',132,'class',1,'data-v',2],[],e,s,gg)
var xYMB=_oz(z,135,e,s,gg)
_(oXMB,xYMB)
cs.pop()
_(fMMB,oXMB)
cs.push("pages/quote/index.wxml:view:56:10")
var oZMB=_n('view')
_rz(z,oZMB,'class',136,e,s,gg)
cs.push("pages/quote/index.wxml:view:57:12")
var f1MB=_mz(z,'view',['bindtap',137,'class',1,'data-v',2],[],e,s,gg)
var c2MB=_oz(z,140,e,s,gg)
_(f1MB,c2MB)
cs.pop()
_(oZMB,f1MB)
cs.push("pages/quote/index.wxml:view:57:71")
var h3MB=_mz(z,'view',['bindtap',141,'class',1,'data-v',2],[],e,s,gg)
var o4MB=_oz(z,144,e,s,gg)
_(h3MB,o4MB)
cs.pop()
_(oZMB,h3MB)
cs.pop()
_(fMMB,oZMB)
cNMB.wxXCkey=1
cs.pop()
_(tALB,fMMB)
cs.pop()
}
tALB.wxXCkey=1
cs.pop()
_(bSJB,a0KB)
cs.push("pages/quote/index.wxml:view:61:6")
var c5MB=_n('view')
_rz(z,c5MB,'class',145,e,s,gg)
cs.push("pages/quote/index.wxml:view:62:8")
var l7MB=_n('view')
_rz(z,l7MB,'class',146,e,s,gg)
var a8MB=_v()
_(l7MB,a8MB)
cs.push("pages/quote/index.wxml:view:63:10")
var t9MB=function(bANB,e0MB,oBNB,gg){
cs.push("pages/quote/index.wxml:view:63:10")
var oDNB=_mz(z,'view',['bindtap',149,'class',1,'data-v',2],[],bANB,e0MB,gg)
var fENB=_oz(z,152,bANB,e0MB,gg)
_(oDNB,fENB)
cs.pop()
_(oBNB,oDNB)
return oBNB
}
_wp('pages/quote/index.wxml:view:63:10: wx:key="0" does not look like a valid key name.')
a8MB.wxXCkey=2
_2z(z,147,t9MB,e,s,gg,a8MB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:64:10")
var cFNB=_n('view')
_rz(z,cFNB,'class',153,e,s,gg)
cs.pop()
_(l7MB,cFNB)
cs.push("pages/quote/index.wxml:view:64:36")
var hGNB=_mz(z,'view',['bindtap',154,'class',1],[],e,s,gg)
var oHNB=_oz(z,156,e,s,gg)
_(hGNB,oHNB)
cs.pop()
_(l7MB,hGNB)
cs.pop()
_(c5MB,l7MB)
var o6MB=_v()
_(c5MB,o6MB)
if(_oz(z,157,e,s,gg)){o6MB.wxVkey=1
cs.push("pages/quote/index.wxml:block:66:8")
var cINB=_v()
_(o6MB,cINB)
if(_oz(z,158,e,s,gg)){cINB.wxVkey=1
cs.push("pages/quote/index.wxml:view:67:10")
cs.push("pages/quote/index.wxml:view:67:10")
var oJNB=_n('view')
_rz(z,oJNB,'class',159,e,s,gg)
cs.push("pages/quote/index.wxml:view:68:12")
var lKNB=_n('view')
_rz(z,lKNB,'class',160,e,s,gg)
cs.push("pages/quote/index.wxml:text:68:40")
var aLNB=_n('text')
_rz(z,aLNB,'class',161,e,s,gg)
var tMNB=_oz(z,162,e,s,gg)
_(aLNB,tMNB)
cs.pop()
_(lKNB,aLNB)
cs.push("pages/quote/index.wxml:text:68:86")
var eNNB=_n('text')
_rz(z,eNNB,'class',163,e,s,gg)
var bONB=_oz(z,164,e,s,gg)
_(eNNB,bONB)
cs.pop()
_(lKNB,eNNB)
cs.push("pages/quote/index.wxml:text:68:144")
var oPNB=_n('text')
_rz(z,oPNB,'class',165,e,s,gg)
var xQNB=_oz(z,166,e,s,gg)
_(oPNB,xQNB)
cs.pop()
_(lKNB,oPNB)
cs.pop()
_(oJNB,lKNB)
cs.push("pages/quote/index.wxml:view:69:12")
var oRNB=_n('view')
_rz(z,oRNB,'class',167,e,s,gg)
cs.push("pages/quote/index.wxml:view:69:34")
var fSNB=_n('view')
_rz(z,fSNB,'style',168,e,s,gg)
cs.pop()
_(oRNB,fSNB)
cs.pop()
_(oJNB,oRNB)
cs.pop()
_(cINB,oJNB)
cs.pop()
}
else{cINB.wxVkey=2
cs.push("pages/quote/index.wxml:view:71:10")
cs.push("pages/quote/index.wxml:view:71:10")
var cTNB=_n('view')
_rz(z,cTNB,'class',169,e,s,gg)
cs.push("pages/quote/index.wxml:view:71:52")
var hUNB=_n('view')
_rz(z,hUNB,'class',170,e,s,gg)
cs.push("pages/quote/index.wxml:view:71:74")
var oVNB=_n('view')
_rz(z,oVNB,'class',171,e,s,gg)
cs.pop()
_(hUNB,oVNB)
cs.push("pages/quote/index.wxml:text:72:12")
var cWNB=_n('text')
var oXNB=_oz(z,172,e,s,gg)
_(cWNB,oXNB)
cs.pop()
_(hUNB,cWNB)
cs.pop()
_(cTNB,hUNB)
cs.push("pages/quote/index.wxml:text:72:89")
var lYNB=_mz(z,'text',['bindtap',173,'class',1],[],e,s,gg)
var aZNB=_oz(z,175,e,s,gg)
_(lYNB,aZNB)
cs.pop()
_(cTNB,lYNB)
cs.pop()
_(cINB,cTNB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:73:10")
var t1NB=_n('view')
_rz(z,t1NB,'class',176,e,s,gg)
var e2NB=_v()
_(t1NB,e2NB)
cs.push("pages/quote/index.wxml:view:74:12")
var b3NB=function(x5NB,o4NB,o6NB,gg){
cs.push("pages/quote/index.wxml:view:74:12")
var c8NB=_n('view')
_rz(z,c8NB,'class',179,x5NB,o4NB,gg)
cs.push("pages/quote/index.wxml:view:75:14")
var h9NB=_n('view')
_rz(z,h9NB,'class',180,x5NB,o4NB,gg)
cs.push("pages/quote/index.wxml:view:75:36")
var o0NB=_mz(z,'view',['class',181,'style',1],[],x5NB,o4NB,gg)
cs.pop()
_(h9NB,o0NB)
cs.push("pages/quote/index.wxml:text:75:95")
var cAOB=_n('text')
_rz(z,cAOB,'class',183,x5NB,o4NB,gg)
var oBOB=_oz(z,184,x5NB,o4NB,gg)
_(cAOB,oBOB)
cs.pop()
_(h9NB,cAOB)
cs.push("pages/quote/index.wxml:text:76:14")
var lCOB=_n('text')
_rz(z,lCOB,'class',185,x5NB,o4NB,gg)
var aDOB=_oz(z,186,x5NB,o4NB,gg)
_(lCOB,aDOB)
cs.pop()
_(h9NB,lCOB)
cs.push("pages/quote/index.wxml:text:76:61")
var tEOB=_n('text')
_rz(z,tEOB,'class',187,x5NB,o4NB,gg)
var eFOB=_oz(z,188,x5NB,o4NB,gg)
_(tEOB,eFOB)
cs.pop()
_(h9NB,tEOB)
cs.pop()
_(c8NB,h9NB)
cs.push("pages/quote/index.wxml:view:77:14")
var bGOB=_n('view')
_rz(z,bGOB,'class',189,x5NB,o4NB,gg)
cs.push("pages/quote/index.wxml:view:77:36")
var oHOB=_mz(z,'view',['class',190,'style',1],[],x5NB,o4NB,gg)
cs.pop()
_(bGOB,oHOB)
cs.push("pages/quote/index.wxml:text:77:95")
var xIOB=_n('text')
_rz(z,xIOB,'class',192,x5NB,o4NB,gg)
var oJOB=_oz(z,193,x5NB,o4NB,gg)
_(xIOB,oJOB)
cs.pop()
_(bGOB,xIOB)
cs.push("pages/quote/index.wxml:text:78:14")
var fKOB=_n('text')
_rz(z,fKOB,'class',194,x5NB,o4NB,gg)
var cLOB=_oz(z,195,x5NB,o4NB,gg)
_(fKOB,cLOB)
cs.pop()
_(bGOB,fKOB)
cs.push("pages/quote/index.wxml:text:78:61")
var hMOB=_n('text')
_rz(z,hMOB,'class',196,x5NB,o4NB,gg)
var oNOB=_oz(z,197,x5NB,o4NB,gg)
_(hMOB,oNOB)
cs.pop()
_(bGOB,hMOB)
cs.pop()
_(c8NB,bGOB)
cs.pop()
_(o6NB,c8NB)
return o6NB
}
e2NB.wxXCkey=2
_2z(z,177,b3NB,e,s,gg,e2NB,'item','index','id')
cs.pop()
cs.pop()
_(o6MB,t1NB)
cs.push("pages/quote/index.wxml:view:81:10")
var cOOB=_n('view')
_rz(z,cOOB,'class',198,e,s,gg)
var oPOB=_oz(z,199,e,s,gg)
_(cOOB,oPOB)
cs.pop()
_(o6MB,cOOB)
cINB.wxXCkey=1
cs.pop()
}
else if(_oz(z,200,e,s,gg)){o6MB.wxVkey=2
cs.push("pages/quote/index.wxml:block:83:8")
cs.push("pages/quote/index.wxml:view:84:10")
var aROB=_n('view')
_rz(z,aROB,'class',201,e,s,gg)
cs.push("pages/quote/index.wxml:text:84:42")
var tSOB=_n('text')
_rz(z,tSOB,'class',202,e,s,gg)
var eTOB=_oz(z,203,e,s,gg)
_(tSOB,eTOB)
cs.pop()
_(aROB,tSOB)
cs.push("pages/quote/index.wxml:view:85:12")
var bUOB=_n('view')
_rz(z,bUOB,'class',204,e,s,gg)
var oVOB=_v()
_(bUOB,oVOB)
cs.push("pages/quote/index.wxml:view:85:30")
var xWOB=function(fYOB,oXOB,cZOB,gg){
cs.push("pages/quote/index.wxml:view:85:30")
var o2OB=_mz(z,'view',['bindtap',207,'class',1,'data-v',2],[],fYOB,oXOB,gg)
var c3OB=_oz(z,210,fYOB,oXOB,gg)
_(o2OB,c3OB)
cs.pop()
_(cZOB,o2OB)
return cZOB
}
_wp('pages/quote/index.wxml:view:85:30: wx:key="0" does not look like a valid key name.')
oVOB.wxXCkey=2
_2z(z,205,xWOB,e,s,gg,oVOB,'item','index','0')
cs.pop()
cs.pop()
_(aROB,bUOB)
cs.pop()
_(o6MB,aROB)
cs.push("pages/quote/index.wxml:view:87:10")
var o4OB=_n('view')
_rz(z,o4OB,'class',211,e,s,gg)
cs.push("pages/quote/index.wxml:text:87:42")
var l5OB=_n('text')
var a6OB=_oz(z,212,e,s,gg)
_(l5OB,a6OB)
cs.pop()
_(o4OB,l5OB)
cs.push("pages/quote/index.wxml:text:87:67")
var t7OB=_n('text')
var e8OB=_oz(z,213,e,s,gg)
_(t7OB,e8OB)
cs.pop()
_(o4OB,t7OB)
cs.push("pages/quote/index.wxml:text:87:89")
var b9OB=_n('text')
var o0OB=_oz(z,214,e,s,gg)
_(b9OB,o0OB)
cs.pop()
_(o4OB,b9OB)
cs.push("pages/quote/index.wxml:text:87:111")
var xAPB=_n('text')
var oBPB=_oz(z,215,e,s,gg)
_(xAPB,oBPB)
cs.pop()
_(o4OB,xAPB)
cs.pop()
_(o6MB,o4OB)
var fCPB=_v()
_(o6MB,fCPB)
cs.push("pages/quote/index.wxml:view:88:10")
var cDPB=function(oFPB,hEPB,cGPB,gg){
cs.push("pages/quote/index.wxml:view:88:10")
var lIPB=_n('view')
_rz(z,lIPB,'class',218,oFPB,hEPB,gg)
cs.push("pages/quote/index.wxml:text:88:67")
var aJPB=_n('text')
_rz(z,aJPB,'class',219,oFPB,hEPB,gg)
var tKPB=_oz(z,220,oFPB,hEPB,gg)
_(aJPB,tKPB)
cs.pop()
_(lIPB,aJPB)
cs.push("pages/quote/index.wxml:text:88:107")
var eLPB=_n('text')
_rz(z,eLPB,'class',221,oFPB,hEPB,gg)
var bMPB=_oz(z,222,oFPB,hEPB,gg)
_(eLPB,bMPB)
cs.pop()
_(lIPB,eLPB)
cs.push("pages/quote/index.wxml:text:88:156")
var oNPB=_n('text')
var xOPB=_oz(z,223,oFPB,hEPB,gg)
_(oNPB,xOPB)
cs.pop()
_(lIPB,oNPB)
cs.push("pages/quote/index.wxml:text:88:184")
var oPPB=_n('text')
_rz(z,oPPB,'class',224,oFPB,hEPB,gg)
var fQPB=_oz(z,225,oFPB,hEPB,gg)
_(oPPB,fQPB)
cs.pop()
_(lIPB,oPPB)
cs.pop()
_(cGPB,lIPB)
return cGPB
}
fCPB.wxXCkey=2
_2z(z,216,cDPB,e,s,gg,fCPB,'item','index','seq')
cs.pop()
var lQOB=_v()
_(o6MB,lQOB)
if(_oz(z,226,e,s,gg)){lQOB.wxVkey=1
cs.push("pages/quote/index.wxml:view:89:10")
cs.push("pages/quote/index.wxml:view:89:10")
var cRPB=_n('view')
_rz(z,cRPB,'class',227,e,s,gg)
cs.push("pages/quote/index.wxml:view:89:56")
var hSPB=_n('view')
_rz(z,hSPB,'class',228,e,s,gg)
var oTPB=_oz(z,229,e,s,gg)
_(hSPB,oTPB)
cs.pop()
_(cRPB,hSPB)
cs.push("pages/quote/index.wxml:view:90:12")
var cUPB=_n('view')
var oVPB=_oz(z,230,e,s,gg)
_(cUPB,oVPB)
cs.pop()
_(cRPB,cUPB)
cs.push("pages/quote/index.wxml:view:90:55")
var lWPB=_mz(z,'view',['bindtap',231,'class',1],[],e,s,gg)
var aXPB=_oz(z,233,e,s,gg)
_(lWPB,aXPB)
cs.pop()
_(cRPB,lWPB)
cs.pop()
_(lQOB,cRPB)
cs.pop()
}
else{lQOB.wxVkey=2
cs.push("pages/quote/index.wxml:view:91:10")
cs.push("pages/quote/index.wxml:view:91:10")
var tYPB=_n('view')
_rz(z,tYPB,'class',234,e,s,gg)
var eZPB=_oz(z,235,e,s,gg)
_(tYPB,eZPB)
cs.pop()
_(lQOB,tYPB)
cs.pop()
}
lQOB.wxXCkey=1
cs.pop()
}
else{o6MB.wxVkey=3
cs.push("pages/quote/index.wxml:block:93:8")
cs.push("pages/quote/index.wxml:view:94:10")
var b1PB=_n('view')
_rz(z,b1PB,'class',236,e,s,gg)
cs.push("pages/quote/index.wxml:view:95:12")
var o2PB=_n('view')
_rz(z,o2PB,'class',237,e,s,gg)
cs.push("pages/quote/index.wxml:text:95:34")
var x3PB=_n('text')
_rz(z,x3PB,'class',238,e,s,gg)
var o4PB=_oz(z,239,e,s,gg)
_(x3PB,o4PB)
cs.pop()
_(o2PB,x3PB)
cs.push("pages/quote/index.wxml:text:95:75")
var f5PB=_n('text')
_rz(z,f5PB,'class',240,e,s,gg)
var c6PB=_oz(z,241,e,s,gg)
_(f5PB,c6PB)
cs.pop()
_(o2PB,f5PB)
cs.pop()
_(b1PB,o2PB)
cs.push("pages/quote/index.wxml:view:96:12")
var h7PB=_n('view')
_rz(z,h7PB,'class',242,e,s,gg)
var o8PB=_oz(z,243,e,s,gg)
_(h7PB,o8PB)
cs.pop()
_(b1PB,h7PB)
cs.push("pages/quote/index.wxml:view:97:12")
var c9PB=_n('view')
_rz(z,c9PB,'class',244,e,s,gg)
var o0PB=_v()
_(c9PB,o0PB)
cs.push("pages/quote/index.wxml:view:97:38")
var lAQB=function(tCQB,aBQB,eDQB,gg){
cs.push("pages/quote/index.wxml:view:97:38")
var oFQB=_n('view')
cs.push("pages/quote/index.wxml:view:97:81")
var xGQB=_n('view')
_rz(z,xGQB,'class',247,tCQB,aBQB,gg)
var oHQB=_oz(z,248,tCQB,aBQB,gg)
_(xGQB,oHQB)
cs.pop()
_(oFQB,xGQB)
cs.push("pages/quote/index.wxml:view:97:124")
var fIQB=_n('view')
_rz(z,fIQB,'class',249,tCQB,aBQB,gg)
var cJQB=_oz(z,250,tCQB,aBQB,gg)
_(fIQB,cJQB)
cs.pop()
_(oFQB,fIQB)
cs.pop()
_(eDQB,oFQB)
return eDQB
}
o0PB.wxXCkey=2
_2z(z,245,lAQB,e,s,gg,o0PB,'item','index','k')
cs.pop()
cs.pop()
_(b1PB,c9PB)
cs.push("pages/quote/index.wxml:view:98:12")
var hKQB=_n('view')
_rz(z,hKQB,'class',251,e,s,gg)
var oLQB=_oz(z,252,e,s,gg)
_(hKQB,oLQB)
cs.pop()
_(b1PB,hKQB)
cs.pop()
_(o6MB,b1PB)
cs.pop()
}
o6MB.wxXCkey=1
cs.pop()
_(bSJB,c5MB)
cs.push("pages/quote/index.wxml:view:102:6")
var cMQB=_n('view')
_rz(z,cMQB,'class',253,e,s,gg)
cs.pop()
_(bSJB,cMQB)
cs.push("pages/quote/index.wxml:view:102:37")
var oNQB=_n('view')
_rz(z,oNQB,'style',254,e,s,gg)
cs.pop()
_(bSJB,oNQB)
cs.push("pages/quote/index.wxml:view:103:6")
var lOQB=_n('view')
_rz(z,lOQB,'class',255,e,s,gg)
cs.push("pages/quote/index.wxml:view:104:8")
var tQQB=_mz(z,'view',['bindtap',256,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:104:49")
var eRQB=_mz(z,'image',['class',258,'src',1],[],e,s,gg)
cs.pop()
_(tQQB,eRQB)
cs.push("pages/quote/index.wxml:text:104:128")
var bSQB=_n('text')
var oTQB=_oz(z,260,e,s,gg)
_(bSQB,oTQB)
cs.pop()
_(tQQB,bSQB)
cs.pop()
_(lOQB,tQQB)
cs.push("pages/quote/index.wxml:view:105:8")
var xUQB=_mz(z,'view',['bindtap',261,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:105:51")
var oVQB=_mz(z,'image',['class',263,'src',1],[],e,s,gg)
cs.pop()
_(xUQB,oVQB)
cs.push("pages/quote/index.wxml:text:105:97")
var fWQB=_n('text')
var cXQB=_oz(z,265,e,s,gg)
_(fWQB,cXQB)
cs.pop()
_(xUQB,fWQB)
cs.pop()
_(lOQB,xUQB)
cs.push("pages/quote/index.wxml:view:106:8")
var hYQB=_mz(z,'view',['bindtap',266,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:106:53")
var oZQB=_mz(z,'image',['class',268,'src',1],[],e,s,gg)
cs.pop()
_(hYQB,oZQB)
cs.push("pages/quote/index.wxml:text:106:98")
var c1QB=_n('text')
var o2QB=_oz(z,270,e,s,gg)
_(c1QB,o2QB)
cs.pop()
_(hYQB,c1QB)
cs.pop()
_(lOQB,hYQB)
cs.push("pages/quote/index.wxml:view:107:8")
var l3QB=_mz(z,'view',['bindtap',271,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:107:53")
var a4QB=_mz(z,'image',['class',273,'src',1],[],e,s,gg)
cs.pop()
_(l3QB,a4QB)
cs.push("pages/quote/index.wxml:text:107:102")
var t5QB=_n('text')
var e6QB=_oz(z,275,e,s,gg)
_(t5QB,e6QB)
cs.pop()
_(l3QB,t5QB)
cs.pop()
_(lOQB,l3QB)
var aPQB=_v()
_(lOQB,aPQB)
if(_oz(z,276,e,s,gg)){aPQB.wxVkey=1
cs.push("pages/quote/index.wxml:view:108:8")
cs.push("pages/quote/index.wxml:view:108:8")
var b7QB=_mz(z,'view',['bindtap',277,'class',1],[],e,s,gg)
var o8QB=_oz(z,279,e,s,gg)
_(b7QB,o8QB)
cs.pop()
_(aPQB,b7QB)
cs.pop()
}
else{aPQB.wxVkey=2
cs.push("pages/quote/index.wxml:view:109:8")
cs.push("pages/quote/index.wxml:view:109:8")
var x9QB=_mz(z,'view',['bindtap',280,'class',1],[],e,s,gg)
var o0QB=_oz(z,282,e,s,gg)
_(x9QB,o0QB)
cs.pop()
_(aPQB,x9QB)
cs.pop()
}
aPQB.wxXCkey=1
cs.pop()
_(bSJB,lOQB)
cs.pop()
}
bSJB.wxXCkey=1
cs.pop()
_(r,eRJB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_8()
cs.push("pages/research/index.wxml:view:1:1")
var cBRB=_n('view')
_rz(z,cBRB,'class',0,e,s,gg)
cs.push("pages/research/index.wxml:view:2:4")
var cERB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:2:76")
var oFRB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:3:6")
var lGRB=_n('view')
_rz(z,lGRB,'class',5,e,s,gg)
var aHRB=_oz(z,6,e,s,gg)
_(lGRB,aHRB)
cs.pop()
_(oFRB,lGRB)
cs.push("pages/research/index.wxml:view:3:41")
var tIRB=_n('view')
_rz(z,tIRB,'class',7,e,s,gg)
var eJRB=_oz(z,8,e,s,gg)
_(tIRB,eJRB)
cs.pop()
_(oFRB,tIRB)
cs.push("pages/research/index.wxml:view:3:80")
var bKRB=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:3:114")
var oLRB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
cs.pop()
_(bKRB,oLRB)
cs.pop()
_(oFRB,bKRB)
cs.pop()
_(cERB,oFRB)
cs.pop()
_(cBRB,cERB)
cs.push("pages/research/index.wxml:view:5:4")
var xMRB=_n('view')
_rz(z,xMRB,'class',13,e,s,gg)
var oNRB=_v()
_(xMRB,oNRB)
cs.push("pages/research/index.wxml:view:5:28")
var fORB=function(hQRB,cPRB,oRRB,gg){
cs.push("pages/research/index.wxml:view:5:28")
var oTRB=_mz(z,'view',['bindtap',16,'class',1,'data-v',2],[],hQRB,cPRB,gg)
var lURB=_oz(z,19,hQRB,cPRB,gg)
_(oTRB,lURB)
cs.pop()
_(oRRB,oTRB)
return oRRB
}
_wp('pages/research/index.wxml:view:5:28: wx:key="0" does not look like a valid key name.')
oNRB.wxXCkey=2
_2z(z,14,fORB,e,s,gg,oNRB,'item','index','0')
cs.pop()
cs.pop()
_(cBRB,xMRB)
var hCRB=_v()
_(cBRB,hCRB)
if(_oz(z,20,e,s,gg)){hCRB.wxVkey=1
cs.push("pages/research/index.wxml:view:6:4")
cs.push("pages/research/index.wxml:view:6:4")
var aVRB=_n('view')
_rz(z,aVRB,'class',21,e,s,gg)
var tWRB=_oz(z,22,e,s,gg)
_(aVRB,tWRB)
cs.push("pages/research/index.wxml:text:6:56")
var eXRB=_mz(z,'text',['bindtap',23,'class',1],[],e,s,gg)
var bYRB=_oz(z,25,e,s,gg)
_(eXRB,bYRB)
cs.pop()
_(aVRB,eXRB)
cs.pop()
_(hCRB,aVRB)
cs.pop()
}
var oDRB=_v()
_(cBRB,oDRB)
if(_oz(z,26,e,s,gg)){oDRB.wxVkey=1
cs.push("pages/research/index.wxml:view:7:4")
cs.push("pages/research/index.wxml:view:7:4")
var oZRB=_n('view')
_rz(z,oZRB,'class',27,e,s,gg)
var x1RB=_oz(z,28,e,s,gg)
_(oZRB,x1RB)
cs.pop()
_(oDRB,oZRB)
cs.pop()
}
else if(_oz(z,29,e,s,gg)){oDRB.wxVkey=2
cs.push("pages/research/index.wxml:block:8:4")
cs.push("pages/research/index.wxml:view:9:6")
var o2RB=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:9:52")
var f3RB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
cs.pop()
_(o2RB,f3RB)
cs.push("pages/research/index.wxml:view:9:104")
var c4RB=_n('view')
_rz(z,c4RB,'class',34,e,s,gg)
var h5RB=_oz(z,35,e,s,gg)
_(c4RB,h5RB)
cs.pop()
_(o2RB,c4RB)
cs.push("pages/research/index.wxml:view:9:162")
var o6RB=_n('view')
_rz(z,o6RB,'class',36,e,s,gg)
var c7RB=_oz(z,37,e,s,gg)
_(o6RB,c7RB)
cs.pop()
_(o2RB,o6RB)
cs.push("pages/research/index.wxml:image:9:207")
var o8RB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
cs.pop()
_(o2RB,o8RB)
cs.pop()
_(oDRB,o2RB)
cs.push("pages/research/index.wxml:view:10:6")
var l9RB=_n('view')
_rz(z,l9RB,'class',40,e,s,gg)
cs.push("pages/research/index.wxml:view:11:8")
var a0RB=_n('view')
_rz(z,a0RB,'class',41,e,s,gg)
var tASB=_oz(z,42,e,s,gg)
_(a0RB,tASB)
cs.push("pages/research/index.wxml:text:11:40")
var eBSB=_mz(z,'text',['bindtap',43,'class',1],[],e,s,gg)
var bCSB=_oz(z,45,e,s,gg)
_(eBSB,bCSB)
cs.pop()
_(a0RB,eBSB)
cs.pop()
_(l9RB,a0RB)
cs.push("pages/research/index.wxml:view:12:8")
var oDSB=_n('view')
_rz(z,oDSB,'class',46,e,s,gg)
var xESB=_v()
_(oDSB,xESB)
cs.push("pages/research/index.wxml:view:12:34")
var oFSB=function(cHSB,fGSB,hISB,gg){
cs.push("pages/research/index.wxml:view:12:34")
var cKSB=_mz(z,'view',['bindtap',49,'class',1,'data-v',2],[],cHSB,fGSB,gg)
cs.push("pages/research/index.wxml:view:13:10")
var oLSB=_n('view')
_rz(z,oLSB,'class',52,cHSB,fGSB,gg)
var lMSB=_oz(z,53,cHSB,fGSB,gg)
_(oLSB,lMSB)
cs.pop()
_(cKSB,oLSB)
cs.push("pages/research/index.wxml:view:13:60")
var aNSB=_n('view')
_rz(z,aNSB,'class',54,cHSB,fGSB,gg)
var tOSB=_oz(z,55,cHSB,fGSB,gg)
_(aNSB,tOSB)
cs.pop()
_(cKSB,aNSB)
cs.push("pages/research/index.wxml:view:13:128")
var ePSB=_n('view')
_rz(z,ePSB,'class',56,cHSB,fGSB,gg)
var bQSB=_oz(z,57,cHSB,fGSB,gg)
_(ePSB,bQSB)
cs.pop()
_(cKSB,ePSB)
cs.pop()
_(hISB,cKSB)
return hISB
}
xESB.wxXCkey=2
_2z(z,47,oFSB,e,s,gg,xESB,'item','index','symbol')
cs.pop()
cs.pop()
_(l9RB,oDSB)
cs.push("pages/research/index.wxml:view:15:8")
var oRSB=_n('view')
_rz(z,oRSB,'class',58,e,s,gg)
var xSSB=_oz(z,59,e,s,gg)
_(oRSB,xSSB)
cs.pop()
_(l9RB,oRSB)
cs.pop()
_(oDRB,l9RB)
cs.push("pages/research/index.wxml:view:17:6")
var oTSB=_n('view')
_rz(z,oTSB,'class',60,e,s,gg)
cs.push("pages/research/index.wxml:view:18:8")
var cVSB=_n('view')
_rz(z,cVSB,'class',61,e,s,gg)
var hWSB=_oz(z,62,e,s,gg)
_(cVSB,hWSB)
cs.push("pages/research/index.wxml:text:18:40")
var oXSB=_n('text')
_rz(z,oXSB,'class',63,e,s,gg)
var cYSB=_oz(z,64,e,s,gg)
_(oXSB,cYSB)
cs.pop()
_(cVSB,oXSB)
cs.pop()
_(oTSB,cVSB)
cs.push("pages/research/index.wxml:view:19:8")
var oZSB=_n('view')
_rz(z,oZSB,'class',65,e,s,gg)
cs.push("pages/research/index.wxml:view:19:46")
var l1SB=_n('view')
_rz(z,l1SB,'class',66,e,s,gg)
var a2SB=_oz(z,67,e,s,gg)
_(l1SB,a2SB)
cs.pop()
_(oZSB,l1SB)
cs.push("pages/research/index.wxml:view:19:78")
var t3SB=_n('view')
_rz(z,t3SB,'class',68,e,s,gg)
var e4SB=_oz(z,69,e,s,gg)
_(t3SB,e4SB)
cs.pop()
_(oZSB,t3SB)
cs.push("pages/research/index.wxml:view:19:109")
var b5SB=_n('view')
_rz(z,b5SB,'class',70,e,s,gg)
var o6SB=_oz(z,71,e,s,gg)
_(b5SB,o6SB)
cs.pop()
_(oZSB,b5SB)
cs.push("pages/research/index.wxml:view:19:147")
var x7SB=_n('view')
_rz(z,x7SB,'class',72,e,s,gg)
var o8SB=_oz(z,73,e,s,gg)
_(x7SB,o8SB)
cs.pop()
_(oZSB,x7SB)
cs.pop()
_(oTSB,oZSB)
var f9SB=_v()
_(oTSB,f9SB)
cs.push("pages/research/index.wxml:view:20:8")
var c0SB=function(oBTB,hATB,cCTB,gg){
cs.push("pages/research/index.wxml:view:20:8")
var lETB=_n('view')
_rz(z,lETB,'class',76,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:21:10")
var tGTB=_mz(z,'view',['bindtap',77,'class',1,'data-v',2],[],oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:22:12")
var eHTB=_n('view')
_rz(z,eHTB,'class',80,oBTB,hATB,gg)
var bITB=_oz(z,81,oBTB,hATB,gg)
_(eHTB,bITB)
cs.pop()
_(tGTB,eHTB)
cs.push("pages/research/index.wxml:view:23:12")
var oJTB=_n('view')
_rz(z,oJTB,'class',82,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:24:14")
var xKTB=_n('view')
_rz(z,xKTB,'class',83,oBTB,hATB,gg)
var oLTB=_oz(z,84,oBTB,hATB,gg)
_(xKTB,oLTB)
cs.pop()
_(oJTB,xKTB)
cs.push("pages/research/index.wxml:view:24:62")
var fMTB=_n('view')
_rz(z,fMTB,'class',85,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:text:24:83")
var cNTB=_n('text')
_rz(z,cNTB,'class',86,oBTB,hATB,gg)
var hOTB=_oz(z,87,oBTB,hATB,gg)
_(cNTB,hOTB)
cs.pop()
_(fMTB,cNTB)
var oPTB=_oz(z,88,oBTB,hATB,gg)
_(fMTB,oPTB)
cs.pop()
_(oJTB,fMTB)
cs.pop()
_(tGTB,oJTB)
cs.push("pages/research/index.wxml:view:26:12")
var cQTB=_n('view')
_rz(z,cQTB,'class',89,oBTB,hATB,gg)
var oRTB=_oz(z,90,oBTB,hATB,gg)
_(cQTB,oRTB)
cs.pop()
_(tGTB,cQTB)
cs.push("pages/research/index.wxml:view:26:69")
var lSTB=_n('view')
_rz(z,lSTB,'class',91,oBTB,hATB,gg)
var aTTB=_oz(z,92,oBTB,hATB,gg)
_(lSTB,aTTB)
cs.pop()
_(tGTB,lSTB)
cs.push("pages/research/index.wxml:view:27:12")
var tUTB=_n('view')
_rz(z,tUTB,'class',93,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:text:27:39")
var eVTB=_n('text')
_rz(z,eVTB,'class',94,oBTB,hATB,gg)
var bWTB=_oz(z,95,oBTB,hATB,gg)
_(eVTB,bWTB)
cs.pop()
_(tUTB,eVTB)
cs.pop()
_(tGTB,tUTB)
cs.pop()
_(lETB,tGTB)
var aFTB=_v()
_(lETB,aFTB)
if(_oz(z,96,oBTB,hATB,gg)){aFTB.wxVkey=1
cs.push("pages/research/index.wxml:view:29:10")
cs.push("pages/research/index.wxml:view:29:10")
var oXTB=_n('view')
_rz(z,oXTB,'class',97,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:30:12")
var xYTB=_n('view')
_rz(z,xYTB,'class',98,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:text:30:34")
var oZTB=_n('text')
var f1TB=_oz(z,99,oBTB,hATB,gg)
_(oZTB,f1TB)
cs.pop()
_(xYTB,oZTB)
cs.push("pages/research/index.wxml:text:30:62")
var c2TB=_mz(z,'text',['bindtap',100,'class',1,'data-v',2],[],oBTB,hATB,gg)
var h3TB=_oz(z,103,oBTB,hATB,gg)
_(c2TB,h3TB)
cs.pop()
_(xYTB,c2TB)
cs.pop()
_(oXTB,xYTB)
cs.push("pages/research/index.wxml:view:31:12")
var o4TB=_n('view')
_rz(z,o4TB,'class',104,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:31:38")
var c5TB=_n('view')
_rz(z,c5TB,'class',105,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:31:57")
var o6TB=_n('view')
_rz(z,o6TB,'class',106,oBTB,hATB,gg)
var l7TB=_oz(z,107,oBTB,hATB,gg)
_(o6TB,l7TB)
cs.pop()
_(c5TB,o6TB)
var a8TB=_oz(z,108,oBTB,hATB,gg)
_(c5TB,a8TB)
cs.pop()
_(o4TB,c5TB)
cs.push("pages/research/index.wxml:view:31:118")
var t9TB=_n('view')
_rz(z,t9TB,'class',109,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:31:137")
var e0TB=_n('view')
_rz(z,e0TB,'class',110,oBTB,hATB,gg)
var bAUB=_oz(z,111,oBTB,hATB,gg)
_(e0TB,bAUB)
cs.pop()
_(t9TB,e0TB)
var oBUB=_oz(z,112,oBTB,hATB,gg)
_(t9TB,oBUB)
cs.pop()
_(o4TB,t9TB)
cs.push("pages/research/index.wxml:view:31:200")
var xCUB=_n('view')
_rz(z,xCUB,'class',113,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:31:219")
var oDUB=_n('view')
_rz(z,oDUB,'class',114,oBTB,hATB,gg)
var fEUB=_oz(z,115,oBTB,hATB,gg)
_(oDUB,fEUB)
cs.pop()
_(xCUB,oDUB)
var cFUB=_oz(z,116,oBTB,hATB,gg)
_(xCUB,cFUB)
cs.pop()
_(o4TB,xCUB)
cs.push("pages/research/index.wxml:view:31:280")
var hGUB=_n('view')
_rz(z,hGUB,'class',117,oBTB,hATB,gg)
cs.push("pages/research/index.wxml:view:31:299")
var oHUB=_n('view')
_rz(z,oHUB,'class',118,oBTB,hATB,gg)
var cIUB=_oz(z,119,oBTB,hATB,gg)
_(oHUB,cIUB)
cs.pop()
_(hGUB,oHUB)
var oJUB=_oz(z,120,oBTB,hATB,gg)
_(hGUB,oJUB)
cs.pop()
_(o4TB,hGUB)
cs.pop()
_(oXTB,o4TB)
cs.pop()
_(aFTB,oXTB)
cs.pop()
}
aFTB.wxXCkey=1
cs.pop()
_(cCTB,lETB)
return cCTB
}
f9SB.wxXCkey=2
_2z(z,74,c0SB,e,s,gg,f9SB,'item','index','symbol')
cs.pop()
var fUSB=_v()
_(oTSB,fUSB)
if(_oz(z,121,e,s,gg)){fUSB.wxVkey=1
cs.push("pages/research/index.wxml:view:34:8")
cs.push("pages/research/index.wxml:view:34:8")
var lKUB=_n('view')
_rz(z,lKUB,'class',122,e,s,gg)
var aLUB=_oz(z,123,e,s,gg)
_(lKUB,aLUB)
cs.pop()
_(fUSB,lKUB)
cs.pop()
}
fUSB.wxXCkey=1
cs.pop()
_(oDRB,oTSB)
cs.push("pages/research/index.wxml:view:36:6")
var tMUB=_n('view')
_rz(z,tMUB,'class',124,e,s,gg)
var eNUB=_oz(z,125,e,s,gg)
_(tMUB,eNUB)
cs.pop()
_(oDRB,tMUB)
cs.pop()
}
else if(_oz(z,126,e,s,gg)){oDRB.wxVkey=3
cs.push("pages/research/index.wxml:block:38:4")
cs.push("pages/research/index.wxml:view:39:6")
var oPUB=_n('view')
_rz(z,oPUB,'class',127,e,s,gg)
cs.push("pages/research/index.wxml:view:40:8")
var xQUB=_n('view')
_rz(z,xQUB,'class',128,e,s,gg)
cs.push("pages/research/index.wxml:view:40:26")
var oRUB=_mz(z,'view',['bindtap',129,'class',1,'data-v',2],[],e,s,gg)
var fSUB=_oz(z,132,e,s,gg)
_(oRUB,fSUB)
cs.pop()
_(xQUB,oRUB)
cs.push("pages/research/index.wxml:view:40:121")
var cTUB=_mz(z,'view',['bindtap',133,'class',1,'data-v',2],[],e,s,gg)
var hUUB=_oz(z,136,e,s,gg)
_(cTUB,hUUB)
cs.pop()
_(xQUB,cTUB)
cs.pop()
_(oPUB,xQUB)
cs.push("pages/research/index.wxml:view:41:8")
var oVUB=_n('view')
_rz(z,oVUB,'class',137,e,s,gg)
cs.pop()
_(oPUB,oVUB)
var cWUB=_v()
_(oPUB,cWUB)
cs.push("pages/research/index.wxml:view:41:34")
var oXUB=function(aZUB,lYUB,t1UB,gg){
cs.push("pages/research/index.wxml:view:41:34")
var b3UB=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],aZUB,lYUB,gg)
var o4UB=_oz(z,143,aZUB,lYUB,gg)
_(b3UB,o4UB)
cs.pop()
_(t1UB,b3UB)
return t1UB
}
_wp('pages/research/index.wxml:view:41:34: wx:key="0" does not look like a valid key name.')
cWUB.wxXCkey=2
_2z(z,138,oXUB,e,s,gg,cWUB,'item','index','0')
cs.pop()
cs.pop()
_(oDRB,oPUB)
var bOUB=_v()
_(oDRB,bOUB)
if(_oz(z,144,e,s,gg)){bOUB.wxVkey=1
cs.push("pages/research/index.wxml:view:43:6")
cs.push("pages/research/index.wxml:view:43:6")
var x5UB=_n('view')
_rz(z,x5UB,'class',145,e,s,gg)
var o6UB=_oz(z,146,e,s,gg)
_(x5UB,o6UB)
cs.pop()
_(bOUB,x5UB)
cs.pop()
}
else if(_oz(z,147,e,s,gg)){bOUB.wxVkey=2
cs.push("pages/research/index.wxml:view:44:6")
cs.push("pages/research/index.wxml:view:44:6")
var f7UB=_n('view')
_rz(z,f7UB,'class',148,e,s,gg)
var c8UB=_oz(z,149,e,s,gg)
_(f7UB,c8UB)
cs.push("pages/research/index.wxml:view:44:63")
var h9UB=_n('view')
cs.push("pages/research/index.wxml:view:44:69")
var o0UB=_mz(z,'view',['bindtap',150,'class',1],[],e,s,gg)
var cAVB=_oz(z,152,e,s,gg)
_(o0UB,cAVB)
cs.pop()
_(h9UB,o0UB)
cs.pop()
_(f7UB,h9UB)
cs.pop()
_(bOUB,f7UB)
cs.pop()
}
else{bOUB.wxVkey=3
cs.push("pages/research/index.wxml:block:45:6")
cs.push("pages/research/index.wxml:view:46:8")
var lCVB=_n('view')
_rz(z,lCVB,'class',153,e,s,gg)
cs.push("pages/research/index.wxml:view:47:10")
var aDVB=_n('view')
_rz(z,aDVB,'class',154,e,s,gg)
var tEVB=_v()
_(aDVB,tEVB)
cs.push("pages/research/index.wxml:view:47:34")
var eFVB=function(oHVB,bGVB,xIVB,gg){
cs.push("pages/research/index.wxml:view:47:34")
var fKVB=_n('view')
_rz(z,fKVB,'class',157,oHVB,bGVB,gg)
cs.push("pages/research/index.wxml:view:48:12")
var cLVB=_n('view')
_rz(z,cLVB,'class',158,oHVB,bGVB,gg)
var hMVB=_oz(z,159,oHVB,bGVB,gg)
_(cLVB,hMVB)
cs.pop()
_(fKVB,cLVB)
cs.push("pages/research/index.wxml:view:48:52")
var oNVB=_n('view')
_rz(z,oNVB,'class',160,oHVB,bGVB,gg)
var cOVB=_oz(z,161,oHVB,bGVB,gg)
_(oNVB,cOVB)
cs.pop()
_(fKVB,oNVB)
cs.pop()
_(xIVB,fKVB)
return xIVB
}
tEVB.wxXCkey=2
_2z(z,155,eFVB,e,s,gg,tEVB,'item','index','name')
cs.pop()
cs.pop()
_(lCVB,aDVB)
cs.push("pages/research/index.wxml:view:50:10")
var oPVB=_n('view')
_rz(z,oPVB,'class',162,e,s,gg)
cs.push("pages/research/index.wxml:view:50:47")
var lQVB=_n('view')
_rz(z,lQVB,'class',163,e,s,gg)
var aRVB=_oz(z,164,e,s,gg)
_(lQVB,aRVB)
cs.pop()
_(oPVB,lQVB)
cs.push("pages/research/index.wxml:text:50:89")
var tSVB=_n('text')
_rz(z,tSVB,'class',165,e,s,gg)
var eTVB=_oz(z,166,e,s,gg)
_(tSVB,eTVB)
cs.pop()
_(oPVB,tSVB)
cs.pop()
_(lCVB,oPVB)
cs.push("pages/research/index.wxml:view:51:10")
var bUVB=_n('view')
_rz(z,bUVB,'class',167,e,s,gg)
var oVVB=_oz(z,168,e,s,gg)
_(bUVB,oVVB)
cs.pop()
_(lCVB,bUVB)
cs.push("pages/research/index.wxml:canvas:52:10")
var xWVB=_mz(z,'canvas',['bindtouchend',169,'bindtouchstart',1,'catchtouchmove',2,'class',3,'disableScroll',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(lCVB,xWVB)
cs.pop()
_(bOUB,lCVB)
cs.push("pages/research/index.wxml:view:54:8")
var oXVB=_n('view')
_rz(z,oXVB,'class',176,e,s,gg)
cs.push("pages/research/index.wxml:view:55:10")
var fYVB=_n('view')
_rz(z,fYVB,'class',177,e,s,gg)
var cZVB=_oz(z,178,e,s,gg)
_(fYVB,cZVB)
cs.push("pages/research/index.wxml:text:55:42")
var h1VB=_n('text')
_rz(z,h1VB,'class',179,e,s,gg)
var o2VB=_oz(z,180,e,s,gg)
_(h1VB,o2VB)
cs.pop()
_(fYVB,h1VB)
cs.pop()
_(oXVB,fYVB)
cs.push("pages/research/index.wxml:scroll-view:56:10")
var c3VB=_mz(z,'scroll-view',['class',181,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/research/index.wxml:view:57:12")
var o4VB=_n('view')
_rz(z,o4VB,'class',184,e,s,gg)
cs.push("pages/research/index.wxml:view:57:43")
var l5VB=_n('view')
_rz(z,l5VB,'class',185,e,s,gg)
var a6VB=_oz(z,186,e,s,gg)
_(l5VB,a6VB)
cs.pop()
_(o4VB,l5VB)
var t7VB=_v()
_(o4VB,t7VB)
cs.push("pages/research/index.wxml:view:57:75")
var e8VB=function(o0VB,b9VB,xAWB,gg){
cs.push("pages/research/index.wxml:view:57:75")
var fCWB=_n('view')
_rz(z,fCWB,'class',189,o0VB,b9VB,gg)
var cDWB=_oz(z,190,o0VB,b9VB,gg)
_(fCWB,cDWB)
cs.pop()
_(xAWB,fCWB)
return xAWB
}
t7VB.wxXCkey=2
_2z(z,187,e8VB,e,s,gg,t7VB,'item','index','*this')
cs.pop()
cs.pop()
_(c3VB,o4VB)
var hEWB=_v()
_(c3VB,hEWB)
cs.push("pages/research/index.wxml:view:58:12")
var oFWB=function(oHWB,cGWB,lIWB,gg){
cs.push("pages/research/index.wxml:view:58:12")
var tKWB=_n('view')
_rz(z,tKWB,'class',193,oHWB,cGWB,gg)
cs.push("pages/research/index.wxml:view:58:71")
var eLWB=_n('view')
_rz(z,eLWB,'class',194,oHWB,cGWB,gg)
var bMWB=_oz(z,195,oHWB,cGWB,gg)
_(eLWB,bMWB)
cs.pop()
_(tKWB,eLWB)
var oNWB=_v()
_(tKWB,oNWB)
cs.push("pages/research/index.wxml:view:58:116")
var xOWB=function(fQWB,oPWB,cRWB,gg){
cs.push("pages/research/index.wxml:view:58:116")
var oTWB=_mz(z,'view',['class',199,'style',1],[],fQWB,oPWB,gg)
var cUWB=_oz(z,201,fQWB,oPWB,gg)
_(oTWB,cUWB)
cs.pop()
_(cRWB,oTWB)
return cRWB
}
oNWB.wxXCkey=2
_2z(z,197,xOWB,oHWB,cGWB,gg,oNWB,'v','index','i')
cs.pop()
cs.pop()
_(lIWB,tKWB)
return lIWB
}
hEWB.wxXCkey=2
_2z(z,191,oFWB,e,s,gg,hEWB,'item','index','year')
cs.pop()
cs.pop()
_(oXVB,c3VB)
cs.push("pages/research/index.wxml:view:60:10")
var oVWB=_n('view')
_rz(z,oVWB,'class',202,e,s,gg)
var lWWB=_oz(z,203,e,s,gg)
_(oVWB,lWWB)
cs.pop()
_(oXVB,oVWB)
cs.pop()
_(bOUB,oXVB)
var oBVB=_v()
_(bOUB,oBVB)
if(_oz(z,204,e,s,gg)){oBVB.wxVkey=1
cs.push("pages/research/index.wxml:view:62:8")
cs.push("pages/research/index.wxml:view:62:8")
var aXWB=_n('view')
_rz(z,aXWB,'class',205,e,s,gg)
cs.push("pages/research/index.wxml:view:63:10")
var eZWB=_n('view')
_rz(z,eZWB,'class',206,e,s,gg)
var b1WB=_oz(z,207,e,s,gg)
_(eZWB,b1WB)
cs.push("pages/research/index.wxml:text:63:47")
var o2WB=_n('text')
_rz(z,o2WB,'class',208,e,s,gg)
var x3WB=_oz(z,209,e,s,gg)
_(o2WB,x3WB)
cs.pop()
_(eZWB,o2WB)
cs.pop()
_(aXWB,eZWB)
var o4WB=_v()
_(aXWB,o4WB)
cs.push("pages/research/index.wxml:block:64:10")
var f5WB=function(h7WB,c6WB,o8WB,gg){
cs.push("pages/research/index.wxml:block:64:10")
var o0WB=_v()
_(o8WB,o0WB)
if(_oz(z,212,h7WB,c6WB,gg)){o0WB.wxVkey=1
cs.push("pages/research/index.wxml:view:64:48")
cs.push("pages/research/index.wxml:view:64:48")
var lAXB=_n('view')
_rz(z,lAXB,'class',213,h7WB,c6WB,gg)
cs.push("pages/research/index.wxml:text:64:104")
var aBXB=_n('text')
_rz(z,aBXB,'class',214,h7WB,c6WB,gg)
var tCXB=_oz(z,215,h7WB,c6WB,gg)
_(aBXB,tCXB)
cs.pop()
_(lAXB,aBXB)
cs.push("pages/research/index.wxml:text:64:141")
var eDXB=_n('text')
_rz(z,eDXB,'class',216,h7WB,c6WB,gg)
var bEXB=_oz(z,217,h7WB,c6WB,gg)
_(eDXB,bEXB)
cs.pop()
_(lAXB,eDXB)
cs.push("pages/research/index.wxml:text:64:181")
var oFXB=_n('text')
_rz(z,oFXB,'class',218,h7WB,c6WB,gg)
var xGXB=_oz(z,219,h7WB,c6WB,gg)
_(oFXB,xGXB)
cs.pop()
_(lAXB,oFXB)
cs.pop()
_(o0WB,lAXB)
cs.pop()
}
o0WB.wxXCkey=1
cs.pop()
return o8WB
}
o4WB.wxXCkey=2
_2z(z,210,f5WB,e,s,gg,o4WB,'item','index','d')
cs.pop()
var tYWB=_v()
_(aXWB,tYWB)
if(_oz(z,220,e,s,gg)){tYWB.wxVkey=1
cs.push("pages/research/index.wxml:view:65:10")
cs.push("pages/research/index.wxml:view:65:10")
var oHXB=_mz(z,'view',['bindtap',221,'class',1],[],e,s,gg)
var fIXB=_oz(z,223,e,s,gg)
_(oHXB,fIXB)
cs.pop()
_(tYWB,oHXB)
cs.pop()
}
tYWB.wxXCkey=1
cs.pop()
_(oBVB,aXWB)
cs.pop()
}
oBVB.wxXCkey=1
cs.pop()
}
bOUB.wxXCkey=1
cs.pop()
}
else{oDRB.wxVkey=4
cs.push("pages/research/index.wxml:block:69:4")
var cJXB=_v()
_(oDRB,cJXB)
if(_oz(z,224,e,s,gg)){cJXB.wxVkey=1
cs.push("pages/research/index.wxml:view:70:6")
cs.push("pages/research/index.wxml:view:70:6")
var hKXB=_n('view')
_rz(z,hKXB,'class',225,e,s,gg)
cs.push("pages/research/index.wxml:view:71:8")
var cMXB=_n('view')
_rz(z,cMXB,'class',226,e,s,gg)
var oNXB=_oz(z,227,e,s,gg)
_(cMXB,oNXB)
cs.push("pages/research/index.wxml:text:71:45")
var lOXB=_mz(z,'text',['bindtap',228,'class',1,'data-v',2],[],e,s,gg)
var aPXB=_oz(z,231,e,s,gg)
_(lOXB,aPXB)
cs.pop()
_(cMXB,lOXB)
cs.pop()
_(hKXB,cMXB)
var tQXB=_v()
_(hKXB,tQXB)
cs.push("pages/research/index.wxml:view:72:8")
var eRXB=function(oTXB,bSXB,xUXB,gg){
cs.push("pages/research/index.wxml:view:72:8")
var fWXB=_n('view')
_rz(z,fWXB,'class',234,oTXB,bSXB,gg)
cs.push("pages/research/index.wxml:text:73:10")
var cXXB=_n('text')
_rz(z,cXXB,'class',235,oTXB,bSXB,gg)
var hYXB=_oz(z,236,oTXB,bSXB,gg)
_(cXXB,hYXB)
cs.pop()
_(fWXB,cXXB)
cs.push("pages/research/index.wxml:input:74:10")
var oZXB=_mz(z,'input',['bindinput',237,'class',1,'data-v',2,'style',3,'type',4,'value',5],[],oTXB,bSXB,gg)
cs.pop()
_(fWXB,oZXB)
cs.push("pages/research/index.wxml:text:75:10")
var c1XB=_n('text')
_rz(z,c1XB,'class',243,oTXB,bSXB,gg)
var o2XB=_oz(z,244,oTXB,bSXB,gg)
_(c1XB,o2XB)
cs.pop()
_(fWXB,c1XB)
cs.pop()
_(xUXB,fWXB)
return xUXB
}
tQXB.wxXCkey=2
_2z(z,232,eRXB,e,s,gg,tQXB,'item','index','key')
cs.pop()
cs.push("pages/research/index.wxml:view:77:8")
var l3XB=_n('view')
_rz(z,l3XB,'class',245,e,s,gg)
var a4XB=_oz(z,246,e,s,gg)
_(l3XB,a4XB)
cs.pop()
_(hKXB,l3XB)
var oLXB=_v()
_(hKXB,oLXB)
if(_oz(z,247,e,s,gg)){oLXB.wxVkey=1
cs.push("pages/research/index.wxml:view:78:8")
cs.push("pages/research/index.wxml:view:78:8")
var t5XB=_n('view')
_rz(z,t5XB,'class',248,e,s,gg)
var e6XB=_oz(z,249,e,s,gg)
_(t5XB,e6XB)
cs.pop()
_(oLXB,t5XB)
cs.pop()
}
cs.push("pages/research/index.wxml:view:79:8")
var b7XB=_n('view')
_rz(z,b7XB,'class',250,e,s,gg)
cs.push("pages/research/index.wxml:view:79:34")
var o8XB=_mz(z,'view',['bindtap',251,'class',1,'data-v',2],[],e,s,gg)
var x9XB=_oz(z,254,e,s,gg)
_(o8XB,x9XB)
cs.pop()
_(b7XB,o8XB)
cs.push("pages/research/index.wxml:view:80:10")
var o0XB=_mz(z,'view',['bindtap',255,'class',1],[],e,s,gg)
var fAYB=_oz(z,257,e,s,gg)
_(o0XB,fAYB)
cs.pop()
_(b7XB,o0XB)
cs.pop()
_(hKXB,b7XB)
oLXB.wxXCkey=1
cs.pop()
_(cJXB,hKXB)
cs.pop()
}
else{cJXB.wxVkey=2
cs.push("pages/research/index.wxml:view:82:6")
cs.push("pages/research/index.wxml:view:82:6")
var cBYB=_n('view')
_rz(z,cBYB,'class',258,e,s,gg)
cs.push("pages/research/index.wxml:view:83:8")
var hCYB=_n('view')
_rz(z,hCYB,'class',259,e,s,gg)
var oDYB=_oz(z,260,e,s,gg)
_(hCYB,oDYB)
cs.push("pages/research/index.wxml:text:83:45")
var cEYB=_mz(z,'text',['bindtap',261,'class',1,'data-v',2],[],e,s,gg)
var oFYB=_oz(z,264,e,s,gg)
_(cEYB,oFYB)
cs.pop()
_(hCYB,cEYB)
cs.pop()
_(cBYB,hCYB)
var lGYB=_v()
_(cBYB,lGYB)
cs.push("pages/research/index.wxml:view:84:8")
var aHYB=function(eJYB,tIYB,bKYB,gg){
cs.push("pages/research/index.wxml:view:84:8")
var xMYB=_n('view')
_rz(z,xMYB,'class',267,eJYB,tIYB,gg)
cs.push("pages/research/index.wxml:view:84:59")
var oNYB=_n('view')
_rz(z,oNYB,'class',268,eJYB,tIYB,gg)
var fOYB=_oz(z,269,eJYB,tIYB,gg)
_(oNYB,fOYB)
cs.pop()
_(xMYB,oNYB)
cs.push("pages/research/index.wxml:view:84:97")
var cPYB=_n('view')
_rz(z,cPYB,'class',270,eJYB,tIYB,gg)
var hQYB=_oz(z,271,eJYB,tIYB,gg)
_(cPYB,hQYB)
cs.pop()
_(xMYB,cPYB)
cs.pop()
_(bKYB,xMYB)
return bKYB
}
_wp('pages/research/index.wxml:view:84:8: wx:key="0" does not look like a valid key name.')
lGYB.wxXCkey=2
_2z(z,265,aHYB,e,s,gg,lGYB,'item','index','0')
cs.pop()
cs.pop()
_(cJXB,cBYB)
cs.pop()
}
cs.push("pages/research/index.wxml:view:86:6")
var oRYB=_n('view')
_rz(z,oRYB,'class',272,e,s,gg)
var cSYB=_oz(z,273,e,s,gg)
_(oRYB,cSYB)
cs.pop()
_(oDRB,oRYB)
cJXB.wxXCkey=1
cs.pop()
}
cs.push("pages/research/index.wxml:view:88:4")
var oTYB=_n('view')
_rz(z,oTYB,'class',274,e,s,gg)
cs.pop()
_(cBRB,oTYB)
hCRB.wxXCkey=1
oDRB.wxXCkey=1
cs.pop()
_(r,cBRB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_9()
cs.push("pages/settings/index.wxml:view:1:1")
var aVYB=_n('view')
_rz(z,aVYB,'class',0,e,s,gg)
cs.push("pages/settings/index.wxml:view:2:4")
var bYYB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:2:76")
var oZYB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:3:6")
var x1YB=_n('view')
_rz(z,x1YB,'class',5,e,s,gg)
var o2YB=_oz(z,6,e,s,gg)
_(x1YB,o2YB)
cs.pop()
_(oZYB,x1YB)
cs.push("pages/settings/index.wxml:view:3:41")
var f3YB=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:3:78")
var c4YB=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
cs.pop()
_(f3YB,c4YB)
cs.pop()
_(oZYB,f3YB)
cs.pop()
_(bYYB,oZYB)
cs.pop()
_(aVYB,bYYB)
cs.push("pages/settings/index.wxml:view:5:4")
var h5YB=_n('view')
_rz(z,h5YB,'class',11,e,s,gg)
cs.push("pages/settings/index.wxml:image:6:6")
var o6YB=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(h5YB,o6YB)
cs.push("pages/settings/index.wxml:view:7:6")
var c7YB=_n('view')
_rz(z,c7YB,'class',14,e,s,gg)
cs.push("pages/settings/index.wxml:view:7:25")
var o8YB=_n('view')
_rz(z,o8YB,'class',15,e,s,gg)
var l9YB=_oz(z,16,e,s,gg)
_(o8YB,l9YB)
cs.pop()
_(c7YB,o8YB)
cs.push("pages/settings/index.wxml:view:7:66")
var a0YB=_n('view')
_rz(z,a0YB,'class',17,e,s,gg)
var tAZB=_oz(z,18,e,s,gg)
_(a0YB,tAZB)
cs.pop()
_(c7YB,a0YB)
cs.pop()
_(h5YB,c7YB)
cs.push("pages/settings/index.wxml:view:8:6")
var eBZB=_mz(z,'view',['bindtap',19,'class',1,'data-v',2],[],e,s,gg)
var bCZB=_oz(z,22,e,s,gg)
_(eBZB,bCZB)
cs.pop()
_(h5YB,eBZB)
cs.pop()
_(aVYB,h5YB)
cs.push("pages/settings/index.wxml:view:10:4")
var oDZB=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:10:52")
var xEZB=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
cs.pop()
_(oDZB,xEZB)
cs.push("pages/settings/index.wxml:view:10:104")
var oFZB=_n('view')
_rz(z,oFZB,'class',27,e,s,gg)
var fGZB=_oz(z,28,e,s,gg)
_(oFZB,fGZB)
cs.pop()
_(oDZB,oFZB)
cs.push("pages/settings/index.wxml:view:10:142")
var cHZB=_n('view')
_rz(z,cHZB,'class',29,e,s,gg)
var hIZB=_oz(z,30,e,s,gg)
_(cHZB,hIZB)
cs.pop()
_(oDZB,cHZB)
cs.push("pages/settings/index.wxml:image:10:187")
var oJZB=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
cs.pop()
_(oDZB,oJZB)
cs.pop()
_(aVYB,oDZB)
cs.push("pages/settings/index.wxml:view:11:4")
var cKZB=_n('view')
_rz(z,cKZB,'class',33,e,s,gg)
cs.push("pages/settings/index.wxml:view:12:6")
var tOZB=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:12:44")
var bQZB=_n('view')
_rz(z,bQZB,'class',36,e,s,gg)
var oRZB=_oz(z,37,e,s,gg)
_(bQZB,oRZB)
cs.pop()
_(tOZB,bQZB)
cs.push("pages/settings/index.wxml:view:12:82")
var xSZB=_n('view')
_rz(z,xSZB,'class',38,e,s,gg)
cs.push("pages/settings/index.wxml:view:12:110")
var oTZB=_n('view')
_rz(z,oTZB,'class',39,e,s,gg)
cs.pop()
_(xSZB,oTZB)
var fUZB=_oz(z,40,e,s,gg)
_(xSZB,fUZB)
cs.pop()
_(tOZB,xSZB)
var ePZB=_v()
_(tOZB,ePZB)
if(_oz(z,41,e,s,gg)){ePZB.wxVkey=1
cs.push("pages/settings/index.wxml:image:12:204")
cs.push("pages/settings/index.wxml:image:12:204")
var cVZB=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
cs.pop()
_(ePZB,cVZB)
cs.pop()
}
ePZB.wxXCkey=1
cs.pop()
_(cKZB,tOZB)
var oLZB=_v()
_(cKZB,oLZB)
if(_oz(z,44,e,s,gg)){oLZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:13:6")
cs.push("pages/settings/index.wxml:view:13:6")
var hWZB=_n('view')
_rz(z,hWZB,'class',45,e,s,gg)
cs.push("pages/settings/index.wxml:view:14:8")
var oXZB=_n('view')
_rz(z,oXZB,'class',46,e,s,gg)
var cYZB=_oz(z,47,e,s,gg)
_(oXZB,cYZB)
cs.pop()
_(hWZB,oXZB)
cs.push("pages/settings/index.wxml:input:14:47")
var oZZB=_mz(z,'input',['bindinput',48,'class',1,'data-v',2,'maxlength',3,'placeholder',4,'value',5],[],e,s,gg)
cs.pop()
_(hWZB,oZZB)
cs.push("pages/settings/index.wxml:view:15:8")
var l1ZB=_n('view')
_rz(z,l1ZB,'class',54,e,s,gg)
var a2ZB=_oz(z,55,e,s,gg)
_(l1ZB,a2ZB)
cs.pop()
_(hWZB,l1ZB)
cs.push("pages/settings/index.wxml:input:15:53")
var t3ZB=_mz(z,'input',['bindinput',56,'class',1,'data-v',2,'maxlength',3,'password',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(hWZB,t3ZB)
cs.push("pages/settings/index.wxml:view:16:8")
var e4ZB=_n('view')
_rz(z,e4ZB,'class',64,e,s,gg)
var b5ZB=_v()
_(e4ZB,b5ZB)
if(_oz(z,65,e,s,gg)){b5ZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:16:31")
cs.push("pages/settings/index.wxml:view:16:31")
var o6ZB=_mz(z,'view',['bindtap',66,'class',1],[],e,s,gg)
var x7ZB=_oz(z,68,e,s,gg)
_(o6ZB,x7ZB)
cs.pop()
_(b5ZB,o6ZB)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:16:100")
var o8ZB=_mz(z,'view',['bindtap',69,'class',1],[],e,s,gg)
var f9ZB=_oz(z,71,e,s,gg)
_(o8ZB,f9ZB)
cs.pop()
_(e4ZB,o8ZB)
b5ZB.wxXCkey=1
cs.pop()
_(hWZB,e4ZB)
cs.push("pages/settings/index.wxml:view:17:8")
var c0ZB=_n('view')
_rz(z,c0ZB,'class',72,e,s,gg)
var hA1B=_oz(z,73,e,s,gg)
_(c0ZB,hA1B)
cs.pop()
_(hWZB,c0ZB)
cs.pop()
_(oLZB,hWZB)
cs.pop()
}
var lMZB=_v()
_(cKZB,lMZB)
if(_oz(z,74,e,s,gg)){lMZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:19:6")
cs.push("pages/settings/index.wxml:view:19:6")
var oB1B=_n('view')
_rz(z,oB1B,'class',75,e,s,gg)
var cC1B=_oz(z,76,e,s,gg)
_(oB1B,cC1B)
cs.pop()
_(lMZB,oB1B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:20:6")
var oD1B=_mz(z,'view',['bindtap',77,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:21:8")
var lE1B=_n('view')
_rz(z,lE1B,'class',79,e,s,gg)
var aF1B=_oz(z,80,e,s,gg)
_(lE1B,aF1B)
cs.pop()
_(oD1B,lE1B)
cs.push("pages/settings/index.wxml:view:21:46")
var tG1B=_n('view')
_rz(z,tG1B,'class',81,e,s,gg)
cs.push("pages/settings/index.wxml:view:21:74")
var eH1B=_n('view')
_rz(z,eH1B,'class',82,e,s,gg)
cs.pop()
_(tG1B,eH1B)
var bI1B=_oz(z,83,e,s,gg)
_(tG1B,bI1B)
cs.pop()
_(oD1B,tG1B)
cs.push("pages/settings/index.wxml:image:21:153")
var oJ1B=_mz(z,'image',['class',84,'src',1],[],e,s,gg)
cs.pop()
_(oD1B,oJ1B)
cs.pop()
_(cKZB,oD1B)
var aNZB=_v()
_(cKZB,aNZB)
if(_oz(z,86,e,s,gg)){aNZB.wxVkey=1
cs.push("pages/settings/index.wxml:view:23:6")
cs.push("pages/settings/index.wxml:view:23:6")
var xK1B=_n('view')
_rz(z,xK1B,'class',87,e,s,gg)
cs.push("pages/settings/index.wxml:view:24:8")
var oL1B=_n('view')
_rz(z,oL1B,'class',88,e,s,gg)
var fM1B=_oz(z,89,e,s,gg)
_(oL1B,fM1B)
cs.pop()
_(xK1B,oL1B)
cs.push("pages/settings/index.wxml:view:25:8")
var cN1B=_n('view')
var hO1B=_oz(z,90,e,s,gg)
_(cN1B,hO1B)
cs.pop()
_(xK1B,cN1B)
cs.push("pages/settings/index.wxml:view:26:8")
var oP1B=_n('view')
var cQ1B=_oz(z,91,e,s,gg)
_(oP1B,cQ1B)
cs.pop()
_(xK1B,oP1B)
cs.push("pages/settings/index.wxml:view:27:8")
var oR1B=_n('view')
var lS1B=_oz(z,92,e,s,gg)
_(oR1B,lS1B)
cs.pop()
_(xK1B,oR1B)
cs.push("pages/settings/index.wxml:view:28:8")
var aT1B=_mz(z,'view',['bindtap',93,'class',1],[],e,s,gg)
var tU1B=_oz(z,95,e,s,gg)
_(aT1B,tU1B)
cs.pop()
_(xK1B,aT1B)
cs.pop()
_(aNZB,xK1B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:30:6")
var eV1B=_n('view')
_rz(z,eV1B,'class',96,e,s,gg)
var bW1B=_oz(z,97,e,s,gg)
_(eV1B,bW1B)
cs.pop()
_(cKZB,eV1B)
oLZB.wxXCkey=1
lMZB.wxXCkey=1
aNZB.wxXCkey=1
cs.pop()
_(aVYB,cKZB)
cs.push("pages/settings/index.wxml:view:32:4")
var oX1B=_n('view')
_rz(z,oX1B,'class',98,e,s,gg)
cs.push("pages/settings/index.wxml:view:33:6")
var xY1B=_n('view')
_rz(z,xY1B,'class',99,e,s,gg)
cs.push("pages/settings/index.wxml:view:33:27")
var oZ1B=_n('view')
_rz(z,oZ1B,'class',100,e,s,gg)
var f11B=_oz(z,101,e,s,gg)
_(oZ1B,f11B)
cs.pop()
_(xY1B,oZ1B)
cs.push("pages/settings/index.wxml:view:33:65")
var c21B=_n('view')
_rz(z,c21B,'class',102,e,s,gg)
cs.push("pages/settings/index.wxml:view:33:83")
var h31B=_mz(z,'view',['bindtap',103,'class',1,'data-v',2],[],e,s,gg)
var o41B=_oz(z,106,e,s,gg)
_(h31B,o41B)
cs.pop()
_(c21B,h31B)
cs.push("pages/settings/index.wxml:view:33:170")
var c51B=_mz(z,'view',['bindtap',107,'class',1,'data-v',2],[],e,s,gg)
var o61B=_oz(z,110,e,s,gg)
_(c51B,o61B)
cs.pop()
_(c21B,c51B)
cs.pop()
_(xY1B,c21B)
cs.pop()
_(oX1B,xY1B)
cs.pop()
_(aVYB,oX1B)
var tWYB=_v()
_(aVYB,tWYB)
if(_oz(z,111,e,s,gg)){tWYB.wxVkey=1
cs.push("pages/settings/index.wxml:view:35:4")
cs.push("pages/settings/index.wxml:view:35:4")
var l71B=_n('view')
_rz(z,l71B,'class',112,e,s,gg)
cs.push("pages/settings/index.wxml:view:36:6")
var t91B=_n('view')
_rz(z,t91B,'class',113,e,s,gg)
var e01B=_oz(z,114,e,s,gg)
_(t91B,e01B)
cs.push("pages/settings/index.wxml:text:36:38")
var bA2B=_n('text')
_rz(z,bA2B,'class',115,e,s,gg)
var oB2B=_oz(z,116,e,s,gg)
_(bA2B,oB2B)
cs.pop()
_(t91B,bA2B)
cs.pop()
_(l71B,t91B)
cs.push("pages/settings/index.wxml:view:37:6")
var xC2B=_n('view')
_rz(z,xC2B,'class',117,e,s,gg)
var oD2B=_v()
_(xC2B,oD2B)
cs.push("pages/settings/index.wxml:view:37:36")
var fE2B=function(hG2B,cF2B,oH2B,gg){
cs.push("pages/settings/index.wxml:view:37:36")
var oJ2B=_n('view')
_rz(z,oJ2B,'class',120,hG2B,cF2B,gg)
cs.push("pages/settings/index.wxml:view:37:91")
var lK2B=_n('view')
_rz(z,lK2B,'class',121,hG2B,cF2B,gg)
var aL2B=_oz(z,122,hG2B,cF2B,gg)
_(lK2B,aL2B)
cs.pop()
_(oJ2B,lK2B)
cs.push("pages/settings/index.wxml:view:37:131")
var tM2B=_n('view')
_rz(z,tM2B,'class',123,hG2B,cF2B,gg)
var eN2B=_oz(z,124,hG2B,cF2B,gg)
_(tM2B,eN2B)
cs.pop()
_(oJ2B,tM2B)
cs.pop()
_(oH2B,oJ2B)
return oH2B
}
_wp('pages/settings/index.wxml:view:37:36: wx:key="1" does not look like a valid key name.')
oD2B.wxXCkey=2
_2z(z,118,fE2B,e,s,gg,oD2B,'item','index','1')
cs.pop()
cs.pop()
_(l71B,xC2B)
cs.push("pages/settings/index.wxml:view:38:6")
var bO2B=_n('view')
_rz(z,bO2B,'class',125,e,s,gg)
cs.push("pages/settings/index.wxml:view:38:33")
var oP2B=_mz(z,'view',['bindtap',126,'class',1,'data-v',2],[],e,s,gg)
var xQ2B=_oz(z,129,e,s,gg)
_(oP2B,xQ2B)
cs.pop()
_(bO2B,oP2B)
cs.push("pages/settings/index.wxml:view:38:151")
var oR2B=_mz(z,'view',['bindtap',130,'class',1,'data-v',2],[],e,s,gg)
var fS2B=_oz(z,133,e,s,gg)
_(oR2B,fS2B)
cs.pop()
_(bO2B,oR2B)
cs.pop()
_(l71B,bO2B)
var cT2B=_v()
_(l71B,cT2B)
cs.push("pages/settings/index.wxml:view:39:6")
var hU2B=function(cW2B,oV2B,oX2B,gg){
cs.push("pages/settings/index.wxml:view:39:6")
var aZ2B=_n('view')
_rz(z,aZ2B,'class',136,cW2B,oV2B,gg)
cs.push("pages/settings/index.wxml:view:39:55")
var b32B=_n('view')
_rz(z,b32B,'class',137,cW2B,oV2B,gg)
cs.push("pages/settings/index.wxml:text:39:83")
var o42B=_n('text')
var x52B=_oz(z,138,cW2B,oV2B,gg)
_(o42B,x52B)
cs.pop()
_(b32B,o42B)
cs.push("pages/settings/index.wxml:text:39:130")
var o62B=_n('text')
_rz(z,o62B,'class',139,cW2B,oV2B,gg)
var f72B=_oz(z,140,cW2B,oV2B,gg)
_(o62B,f72B)
cs.pop()
_(b32B,o62B)
cs.pop()
_(aZ2B,b32B)
var t12B=_v()
_(aZ2B,t12B)
if(_oz(z,141,cW2B,oV2B,gg)){t12B.wxVkey=1
cs.push("pages/settings/index.wxml:view:39:182")
cs.push("pages/settings/index.wxml:view:39:182")
var c82B=_n('view')
_rz(z,c82B,'class',142,cW2B,oV2B,gg)
var h92B=_oz(z,143,cW2B,oV2B,gg)
_(c82B,h92B)
cs.pop()
_(t12B,c82B)
cs.pop()
}
var e22B=_v()
_(aZ2B,e22B)
if(_oz(z,144,cW2B,oV2B,gg)){e22B.wxVkey=1
cs.push("pages/settings/index.wxml:view:39:243")
cs.push("pages/settings/index.wxml:view:39:243")
var o02B=_n('view')
_rz(z,o02B,'class',145,cW2B,oV2B,gg)
var cA3B=_oz(z,146,cW2B,oV2B,gg)
_(o02B,cA3B)
cs.pop()
_(e22B,o02B)
cs.pop()
}
t12B.wxXCkey=1
e22B.wxXCkey=1
cs.pop()
_(oX2B,aZ2B)
return oX2B
}
cT2B.wxXCkey=2
_2z(z,134,hU2B,e,s,gg,cT2B,'item','index','id')
cs.pop()
var oB3B=_v()
_(l71B,oB3B)
cs.push("pages/settings/index.wxml:view:40:6")
var lC3B=function(tE3B,aD3B,eF3B,gg){
cs.push("pages/settings/index.wxml:view:40:6")
var oH3B=_n('view')
_rz(z,oH3B,'class',149,tE3B,aD3B,gg)
var xI3B=_oz(z,150,tE3B,aD3B,gg)
_(oH3B,xI3B)
cs.pop()
_(eF3B,oH3B)
return eF3B
}
oB3B.wxXCkey=2
_2z(z,147,lC3B,e,s,gg,oB3B,'item','index','*this')
cs.pop()
cs.push("pages/settings/index.wxml:view:41:6")
var oJ3B=_mz(z,'view',['bindtap',151,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:text:41:42")
var fK3B=_n('text')
var cL3B=_oz(z,153,e,s,gg)
_(fK3B,cL3B)
cs.pop()
_(oJ3B,fK3B)
cs.push("pages/settings/index.wxml:image:41:67")
var hM3B=_mz(z,'image',['class',154,'src',1],[],e,s,gg)
cs.pop()
_(oJ3B,hM3B)
cs.pop()
_(l71B,oJ3B)
var a81B=_v()
_(l71B,a81B)
if(_oz(z,156,e,s,gg)){a81B.wxVkey=1
cs.push("pages/settings/index.wxml:view:42:6")
cs.push("pages/settings/index.wxml:view:42:6")
var oN3B=_n('view')
_rz(z,oN3B,'class',157,e,s,gg)
cs.push("pages/settings/index.wxml:view:42:49")
var cO3B=_n('view')
_rz(z,cO3B,'class',158,e,s,gg)
var oP3B=_oz(z,159,e,s,gg)
_(cO3B,oP3B)
cs.pop()
_(oN3B,cO3B)
var lQ3B=_v()
_(oN3B,lQ3B)
cs.push("pages/settings/index.wxml:view:42:86")
var aR3B=function(eT3B,tS3B,bU3B,gg){
cs.push("pages/settings/index.wxml:view:42:86")
var xW3B=_n('view')
var oX3B=_oz(z,162,eT3B,tS3B,gg)
_(xW3B,oX3B)
cs.pop()
_(bU3B,xW3B)
return bU3B
}
lQ3B.wxXCkey=2
_2z(z,160,aR3B,e,s,gg,lQ3B,'item','index','index')
cs.pop()
cs.pop()
_(a81B,oN3B)
cs.pop()
}
a81B.wxXCkey=1
cs.pop()
_(tWYB,l71B)
cs.pop()
}
var eXYB=_v()
_(aVYB,eXYB)
if(_oz(z,163,e,s,gg)){eXYB.wxVkey=1
cs.push("pages/settings/index.wxml:view:44:4")
cs.push("pages/settings/index.wxml:view:44:4")
var fY3B=_n('view')
_rz(z,fY3B,'class',164,e,s,gg)
cs.push("pages/settings/index.wxml:view:45:6")
var cZ3B=_n('view')
_rz(z,cZ3B,'class',165,e,s,gg)
var h13B=_oz(z,166,e,s,gg)
_(cZ3B,h13B)
cs.push("pages/settings/index.wxml:text:45:43")
var o23B=_n('text')
_rz(z,o23B,'class',167,e,s,gg)
var c33B=_oz(z,168,e,s,gg)
_(o23B,c33B)
cs.pop()
_(cZ3B,o23B)
cs.pop()
_(fY3B,cZ3B)
var o43B=_v()
_(fY3B,o43B)
cs.push("pages/settings/index.wxml:view:46:6")
var l53B=function(t73B,a63B,e83B,gg){
cs.push("pages/settings/index.wxml:view:46:6")
var o03B=_n('view')
_rz(z,o03B,'class',171,t73B,a63B,gg)
cs.push("pages/settings/index.wxml:view:46:55")
var xA4B=_n('view')
_rz(z,xA4B,'class',172,t73B,a63B,gg)
var oB4B=_oz(z,173,t73B,a63B,gg)
_(xA4B,oB4B)
cs.pop()
_(o03B,xA4B)
cs.push("pages/settings/index.wxml:view:46:99")
var fC4B=_n('view')
_rz(z,fC4B,'class',174,t73B,a63B,gg)
var cD4B=_oz(z,175,t73B,a63B,gg)
_(fC4B,cD4B)
cs.pop()
_(o03B,fC4B)
cs.push("pages/settings/index.wxml:view:46:137")
var hE4B=_n('view')
_rz(z,hE4B,'class',176,t73B,a63B,gg)
var oF4B=_oz(z,177,t73B,a63B,gg)
_(hE4B,oF4B)
cs.pop()
_(o03B,hE4B)
cs.pop()
_(e83B,o03B)
return e83B
}
o43B.wxXCkey=2
_2z(z,169,l53B,e,s,gg,o43B,'item','index','id')
cs.pop()
cs.pop()
_(eXYB,fY3B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:48:4")
var cG4B=_mz(z,'view',['bindtap',178,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:48:63")
var oH4B=_n('view')
_rz(z,oH4B,'class',181,e,s,gg)
var lI4B=_oz(z,182,e,s,gg)
_(oH4B,lI4B)
cs.pop()
_(cG4B,oH4B)
cs.push("pages/settings/index.wxml:view:48:107")
var aJ4B=_n('view')
_rz(z,aJ4B,'class',183,e,s,gg)
var tK4B=_oz(z,184,e,s,gg)
_(aJ4B,tK4B)
cs.pop()
_(cG4B,aJ4B)
cs.pop()
_(aVYB,cG4B)
cs.push("pages/settings/index.wxml:view:49:4")
var eL4B=_n('view')
_rz(z,eL4B,'class',185,e,s,gg)
var bM4B=_oz(z,186,e,s,gg)
_(eL4B,bM4B)
cs.pop()
_(aVYB,eL4B)
cs.push("pages/settings/index.wxml:view:50:4")
var oN4B=_n('view')
_rz(z,oN4B,'class',187,e,s,gg)
cs.pop()
_(aVYB,oN4B)
tWYB.wxXCkey=1
eXYB.wxXCkey=1
cs.pop()
_(r,aVYB)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_10()
cs.push("pages/watch/index.wxml:view:1:1")
var oP4B=_n('view')
_rz(z,oP4B,'class',0,e,s,gg)
cs.push("pages/watch/index.wxml:view:2:4")
var cR4B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:2:76")
var hS4B=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:3:6")
var oT4B=_n('view')
_rz(z,oT4B,'class',5,e,s,gg)
var cU4B=_oz(z,6,e,s,gg)
_(oT4B,cU4B)
cs.pop()
_(hS4B,oT4B)
cs.push("pages/watch/index.wxml:view:3:36")
var oV4B=_n('view')
_rz(z,oV4B,'class',7,e,s,gg)
cs.pop()
_(hS4B,oV4B)
cs.push("pages/watch/index.wxml:view:4:6")
var lW4B=_mz(z,'view',['ariaLabel',8,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:4:68")
var aX4B=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
cs.pop()
_(lW4B,aX4B)
cs.pop()
_(hS4B,lW4B)
cs.push("pages/watch/index.wxml:view:5:6")
var tY4B=_mz(z,'view',['ariaLabel',13,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:5:72")
var eZ4B=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(tY4B,eZ4B)
cs.pop()
_(hS4B,tY4B)
cs.pop()
_(cR4B,hS4B)
cs.pop()
_(oP4B,cR4B)
var fQ4B=_v()
_(oP4B,fQ4B)
if(_oz(z,18,e,s,gg)){fQ4B.wxVkey=1
cs.push("pages/watch/index.wxml:view:7:4")
cs.push("pages/watch/index.wxml:view:7:4")
var b14B=_n('view')
_rz(z,b14B,'class',19,e,s,gg)
var o24B=_oz(z,20,e,s,gg)
_(b14B,o24B)
cs.pop()
_(fQ4B,b14B)
cs.pop()
}
else if(_oz(z,21,e,s,gg)){fQ4B.wxVkey=2
cs.push("pages/watch/index.wxml:view:8:4")
cs.push("pages/watch/index.wxml:view:8:4")
var x34B=_n('view')
_rz(z,x34B,'class',22,e,s,gg)
cs.push("pages/watch/index.wxml:view:8:44")
var o44B=_n('view')
_rz(z,o44B,'class',23,e,s,gg)
var f54B=_oz(z,24,e,s,gg)
_(o44B,f54B)
cs.pop()
_(x34B,o44B)
cs.push("pages/watch/index.wxml:view:8:96")
var c64B=_n('view')
var h74B=_oz(z,25,e,s,gg)
_(c64B,h74B)
cs.pop()
_(x34B,c64B)
cs.push("pages/watch/index.wxml:view:9:6")
var o84B=_n('view')
_rz(z,o84B,'class',26,e,s,gg)
cs.push("pages/watch/index.wxml:view:9:36")
var c94B=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var o04B=_oz(z,29,e,s,gg)
_(c94B,o04B)
cs.pop()
_(o84B,c94B)
cs.push("pages/watch/index.wxml:view:9:93")
var lA5B=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var aB5B=_oz(z,32,e,s,gg)
_(lA5B,aB5B)
cs.pop()
_(o84B,lA5B)
cs.pop()
_(x34B,o84B)
cs.pop()
_(fQ4B,x34B)
cs.pop()
}
else{fQ4B.wxVkey=3
cs.push("pages/watch/index.wxml:block:10:4")
cs.push("pages/watch/index.wxml:scroll-view:11:6")
var bE5B=_mz(z,'scroll-view',['class',33,'enhanced',1,'scrollX',2,'showScrollbar',3],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:12:8")
var oF5B=_n('view')
_rz(z,oF5B,'class',37,e,s,gg)
var xG5B=_v()
_(oF5B,xG5B)
cs.push("pages/watch/index.wxml:view:12:27")
var oH5B=function(cJ5B,fI5B,hK5B,gg){
cs.push("pages/watch/index.wxml:view:12:27")
var cM5B=_mz(z,'view',['bindtap',40,'class',1,'data-v',2],[],cJ5B,fI5B,gg)
var oN5B=_oz(z,43,cJ5B,fI5B,gg)
_(cM5B,oN5B)
cs.pop()
_(hK5B,cM5B)
return hK5B
}
xG5B.wxXCkey=2
_2z(z,38,oH5B,e,s,gg,xG5B,'item','index','id')
cs.pop()
cs.pop()
_(bE5B,oF5B)
cs.pop()
_(fQ4B,bE5B)
var tC5B=_v()
_(fQ4B,tC5B)
if(_oz(z,44,e,s,gg)){tC5B.wxVkey=1
cs.push("pages/watch/index.wxml:view:14:6")
cs.push("pages/watch/index.wxml:view:14:6")
var lO5B=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:text:14:78")
var aP5B=_n('text')
var tQ5B=_oz(z,47,e,s,gg)
_(aP5B,tQ5B)
cs.pop()
_(lO5B,aP5B)
cs.push("pages/watch/index.wxml:text:14:118")
var eR5B=_n('text')
_rz(z,eR5B,'class',48,e,s,gg)
var bS5B=_oz(z,49,e,s,gg)
_(eR5B,bS5B)
cs.pop()
_(lO5B,eR5B)
cs.pop()
_(tC5B,lO5B)
cs.pop()
}
var eD5B=_v()
_(fQ4B,eD5B)
if(_oz(z,50,e,s,gg)){eD5B.wxVkey=1
cs.push("pages/watch/index.wxml:view:15:6")
cs.push("pages/watch/index.wxml:view:15:6")
var oT5B=_n('view')
_rz(z,oT5B,'class',51,e,s,gg)
var xU5B=_v()
_(oT5B,xU5B)
cs.push("pages/watch/index.wxml:view:16:8")
var oV5B=function(cX5B,fW5B,hY5B,gg){
cs.push("pages/watch/index.wxml:view:16:8")
var c15B=_mz(z,'view',['bindtap',54,'class',1,'data-v',2],[],cX5B,fW5B,gg)
cs.push("pages/watch/index.wxml:view:17:10")
var o25B=_n('view')
_rz(z,o25B,'class',57,cX5B,fW5B,gg)
var l35B=_oz(z,58,cX5B,fW5B,gg)
_(o25B,l35B)
cs.pop()
_(c15B,o25B)
cs.push("pages/watch/index.wxml:view:18:10")
var a45B=_n('view')
_rz(z,a45B,'class',59,cX5B,fW5B,gg)
var t55B=_oz(z,60,cX5B,fW5B,gg)
_(a45B,t55B)
cs.pop()
_(c15B,a45B)
cs.push("pages/watch/index.wxml:view:19:10")
var e65B=_n('view')
_rz(z,e65B,'class',61,cX5B,fW5B,gg)
var b75B=_oz(z,62,cX5B,fW5B,gg)
_(e65B,b75B)
cs.pop()
_(c15B,e65B)
cs.pop()
_(hY5B,c15B)
return hY5B
}
xU5B.wxXCkey=2
_2z(z,52,oV5B,e,s,gg,xU5B,'item','index','symbol')
cs.pop()
cs.pop()
_(eD5B,oT5B)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:22:6")
var o85B=_mz(z,'view',['bindtap',63,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:23:8")
var x95B=_n('view')
_rz(z,x95B,'class',65,e,s,gg)
cs.push("pages/watch/index.wxml:view:23:30")
var o05B=_n('view')
_rz(z,o05B,'class',66,e,s,gg)
cs.pop()
_(x95B,o05B)
var fA6B=_oz(z,67,e,s,gg)
_(x95B,fA6B)
cs.pop()
_(o85B,x95B)
cs.push("pages/watch/index.wxml:view:24:8")
var cB6B=_n('view')
_rz(z,cB6B,'class',68,e,s,gg)
var hC6B=_oz(z,69,e,s,gg)
_(cB6B,hC6B)
cs.push("pages/watch/index.wxml:image:24:99")
var oD6B=_mz(z,'image',['class',70,'src',1],[],e,s,gg)
cs.pop()
_(cB6B,oD6B)
cs.pop()
_(o85B,cB6B)
cs.pop()
_(fQ4B,o85B)
cs.push("pages/watch/index.wxml:view:26:6")
var cE6B=_n('view')
_rz(z,cE6B,'class',72,e,s,gg)
cs.push("pages/watch/index.wxml:view:27:8")
var lG6B=_n('view')
_rz(z,lG6B,'class',73,e,s,gg)
cs.push("pages/watch/index.wxml:view:27:36")
var aH6B=_n('view')
_rz(z,aH6B,'class',74,e,s,gg)
var tI6B=_oz(z,75,e,s,gg)
_(aH6B,tI6B)
cs.push("pages/watch/index.wxml:text:27:74")
var eJ6B=_n('text')
_rz(z,eJ6B,'class',76,e,s,gg)
var bK6B=_oz(z,77,e,s,gg)
_(eJ6B,bK6B)
cs.pop()
_(aH6B,eJ6B)
cs.pop()
_(lG6B,aH6B)
cs.push("pages/watch/index.wxml:view:28:10")
var oL6B=_n('view')
_rz(z,oL6B,'class',78,e,s,gg)
var xM6B=_oz(z,79,e,s,gg)
_(oL6B,xM6B)
cs.pop()
_(lG6B,oL6B)
cs.push("pages/watch/index.wxml:view:29:10")
var oN6B=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
var fO6B=_oz(z,82,e,s,gg)
_(oN6B,fO6B)
cs.pop()
_(lG6B,oN6B)
cs.push("pages/watch/index.wxml:view:30:10")
var cP6B=_mz(z,'view',['bindtap',83,'class',1],[],e,s,gg)
var hQ6B=_oz(z,85,e,s,gg)
_(cP6B,hQ6B)
cs.push("pages/watch/index.wxml:text:30:57")
var oR6B=_n('text')
_rz(z,oR6B,'class',86,e,s,gg)
var cS6B=_oz(z,87,e,s,gg)
_(oR6B,cS6B)
cs.pop()
_(cP6B,oR6B)
cs.pop()
_(lG6B,cP6B)
cs.pop()
_(cE6B,lG6B)
var oT6B=_v()
_(cE6B,oT6B)
cs.push("pages/watch/index.wxml:view:31:8")
var lU6B=function(tW6B,aV6B,eX6B,gg){
cs.push("pages/watch/index.wxml:view:31:8")
var oZ6B=_mz(z,'view',['bindlongpress',90,'bindtap',1,'class',2,'data-v',3],[],tW6B,aV6B,gg)
cs.push("pages/watch/index.wxml:view:32:10")
var x16B=_n('view')
_rz(z,x16B,'class',94,tW6B,aV6B,gg)
cs.push("pages/watch/index.wxml:view:32:32")
var o26B=_n('view')
_rz(z,o26B,'class',95,tW6B,aV6B,gg)
var f36B=_oz(z,96,tW6B,aV6B,gg)
_(o26B,f36B)
cs.pop()
_(x16B,o26B)
cs.push("pages/watch/index.wxml:view:33:12")
var c46B=_n('view')
_rz(z,c46B,'class',97,tW6B,aV6B,gg)
cs.push("pages/watch/index.wxml:text:33:33")
var c76B=_n('text')
_rz(z,c76B,'class',98,tW6B,aV6B,gg)
var o86B=_oz(z,99,tW6B,aV6B,gg)
_(c76B,o86B)
cs.pop()
_(c46B,c76B)
cs.push("pages/watch/index.wxml:text:33:90")
var l96B=_n('text')
_rz(z,l96B,'class',100,tW6B,aV6B,gg)
var a06B=_oz(z,101,tW6B,aV6B,gg)
_(l96B,a06B)
cs.pop()
_(c46B,l96B)
var h56B=_v()
_(c46B,h56B)
if(_oz(z,102,tW6B,aV6B,gg)){h56B.wxVkey=1
cs.push("pages/watch/index.wxml:image:34:12")
cs.push("pages/watch/index.wxml:image:34:12")
var tA7B=_mz(z,'image',['class',103,'src',1],[],tW6B,aV6B,gg)
cs.pop()
_(h56B,tA7B)
cs.pop()
}
var o66B=_v()
_(c46B,o66B)
if(_oz(z,105,tW6B,aV6B,gg)){o66B.wxVkey=1
cs.push("pages/watch/index.wxml:view:34:82")
cs.push("pages/watch/index.wxml:view:34:82")
var eB7B=_n('view')
_rz(z,eB7B,'class',106,tW6B,aV6B,gg)
cs.pop()
_(o66B,eB7B)
cs.pop()
}
h56B.wxXCkey=1
o66B.wxXCkey=1
cs.pop()
_(x16B,c46B)
cs.pop()
_(oZ6B,x16B)
cs.push("pages/watch/index.wxml:view:35:10")
var bC7B=_n('view')
_rz(z,bC7B,'class',107,tW6B,aV6B,gg)
cs.push("pages/watch/index.wxml:view:35:40")
var oD7B=_n('view')
_rz(z,oD7B,'class',108,tW6B,aV6B,gg)
cs.push("pages/watch/index.wxml:view:35:79")
var xE7B=_n('view')
_rz(z,xE7B,'class',109,tW6B,aV6B,gg)
cs.pop()
_(oD7B,xE7B)
var oF7B=_v()
_(oD7B,oF7B)
cs.push("pages/watch/index.wxml:view:35:105")
var fG7B=function(hI7B,cH7B,oJ7B,gg){
cs.push("pages/watch/index.wxml:view:35:105")
var oL7B=_mz(z,'view',['class',113,'style',1],[],hI7B,cH7B,gg)
cs.pop()
_(oJ7B,oL7B)
return oJ7B
}
oF7B.wxXCkey=2
_2z(z,111,fG7B,tW6B,aV6B,gg,oF7B,'seg','index','*this')
cs.pop()
cs.pop()
_(bC7B,oD7B)
cs.pop()
_(oZ6B,bC7B)
cs.push("pages/watch/index.wxml:view:36:10")
var lM7B=_n('view')
_rz(z,lM7B,'class',115,tW6B,aV6B,gg)
var aN7B=_oz(z,116,tW6B,aV6B,gg)
_(lM7B,aN7B)
cs.pop()
_(oZ6B,lM7B)
cs.push("pages/watch/index.wxml:view:37:10")
var tO7B=_n('view')
_rz(z,tO7B,'class',117,tW6B,aV6B,gg)
cs.push("pages/watch/index.wxml:view:37:32")
var eP7B=_n('view')
_rz(z,eP7B,'class',118,tW6B,aV6B,gg)
var bQ7B=_oz(z,119,tW6B,aV6B,gg)
_(eP7B,bQ7B)
cs.pop()
_(tO7B,eP7B)
cs.pop()
_(oZ6B,tO7B)
cs.pop()
_(eX6B,oZ6B)
return eX6B
}
oT6B.wxXCkey=2
_2z(z,88,lU6B,e,s,gg,oT6B,'item','index','symbol')
cs.pop()
var oF6B=_v()
_(cE6B,oF6B)
if(_oz(z,120,e,s,gg)){oF6B.wxVkey=1
cs.push("pages/watch/index.wxml:view:39:8")
cs.push("pages/watch/index.wxml:view:39:8")
var oR7B=_n('view')
_rz(z,oR7B,'class',121,e,s,gg)
var xS7B=_oz(z,122,e,s,gg)
_(oR7B,xS7B)
cs.pop()
_(oF6B,oR7B)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:40:8")
var oT7B=_mz(z,'view',['bindtap',123,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:40:64")
var fU7B=_mz(z,'image',['class',125,'src',1],[],e,s,gg)
cs.pop()
_(oT7B,fU7B)
var cV7B=_oz(z,127,e,s,gg)
_(oT7B,cV7B)
cs.pop()
_(cE6B,oT7B)
oF6B.wxXCkey=1
cs.pop()
_(fQ4B,cE6B)
cs.push("pages/watch/index.wxml:view:42:6")
var hW7B=_n('view')
_rz(z,hW7B,'class',128,e,s,gg)
var oX7B=_oz(z,129,e,s,gg)
_(hW7B,oX7B)
cs.pop()
_(fQ4B,hW7B)
cs.push("pages/watch/index.wxml:view:43:6")
var cY7B=_n('view')
_rz(z,cY7B,'class',130,e,s,gg)
cs.pop()
_(fQ4B,cY7B)
tC5B.wxXCkey=1
eD5B.wxXCkey=1
cs.pop()
}
fQ4B.wxXCkey=1
cs.pop()
_(r,oP4B)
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