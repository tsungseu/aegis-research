window.AegisApp={"pages":["pages/auth/index","pages/watch/index","pages/market/index","pages/portfolio/index","pages/research/index","pages/settings/index","pages/quote/index","pages/groups/index","pages/analysis/index","pages/paper/index","pages/lab/index"],"window":{"navigationBarTitleText":"Aegis Research","navigationStyle":"custom","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#131722","backgroundColor":"#131722","backgroundTextStyle":"dark"},"tabBar":{"color":"#929AAA","selectedColor":"#FF963B","backgroundColor":"#1B1F2A","borderStyle":"black","list":[{"pagePath":"pages/watch/index","text":"自选","iconPath":"assets/watch.png","selectedIconPath":"assets/watch-on.png"},{"pagePath":"pages/market/index","text":"市场","iconPath":"assets/market.png","selectedIconPath":"assets/market-on.png"},{"pagePath":"pages/portfolio/index","text":"组合","iconPath":"assets/portfolio.png","selectedIconPath":"assets/portfolio-on.png"},{"pagePath":"pages/research/index","text":"研究","iconPath":"assets/research.png","selectedIconPath":"assets/research-on.png"},{"pagePath":"pages/settings/index","text":"我的","iconPath":"assets/settings.png","selectedIconPath":"assets/settings-on.png"}]},"sitemapLocation":"sitemap.json","networkTimeout":{"request":28000,"connectSocket":8000},"style":"v2"};
window.AegisCss={"app":"page{background:#131722;color:#d1d4dc;font:28rpx/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;font-variant-numeric:tabular-nums}\nview,text,image,input,scroll-view,canvas,button,picker{box-sizing:border-box}\n.labLink{color:#8AB1FF;font-size:24rpx;padding:13rpx 12rpx;white-space:nowrap}\n.labStrip{display:flex;align-items:center;background:#1E222D;border-bottom:1px solid #2A2E39;color:#8CB1FF;font-size:25rpx}\n.labStrip view{flex:1;text-align:center;line-height:86rpx;white-space:nowrap}\n.root{min-height:100vh;background:#131722;--up:#12b99a;--down:#ff5965;--ubg:#089981;--dbg:#f23645;--upfill:rgba(8,153,129,.16);--dnfill:rgba(242,54,69,.16)}\n.root.red{--up:#ff5965;--down:#12b99a;--ubg:#f23645;--dbg:#089981;--upfill:rgba(242,54,69,.16);--dnfill:rgba(8,153,129,.16)}\n.rise{color:var(--up)}.fall{color:var(--down)}.flat{color:#a5adbb}.warn{color:#ffac50}.link{color:#749cff}.amber{color:#ff963b}.ink{color:#eff3fb}\n.row,.between,.center,.tool,.top,.pill,.bubble,.ticker,.toggle,.act,.ghost,.chead,.chip,.bar,.option,.tabs{display:flex;align-items:center}\n.between,.chead,.option{justify-content:space-between}.center,.tool,.act,.ghost,.bubble,.chip,.pill{justify-content:center}\n.grow{flex:1;min-width:0}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.right{text-align:right}.bold{font-weight:600}.small{font-size:24rpx}.muted{color:#929bad}.tiny{font-size:21rpx}.num{font-family:\"DIN Alternate\",\"Segoe UI\",Arial,sans-serif;font-variant-numeric:tabular-nums;font-weight:550}\n.top{position:sticky;top:0;z-index:18;width:100%;background:#1e222d;padding:0 28rpx 10px;align-items:flex-start}\n.bar{flex:1;min-width:0}.h1{font-weight:650;line-height:1.12;font-size:41rpx;color:#f5f6fc}\n.tool{width:68rpx;height:64rpx;flex-shrink:0;border-radius:8rpx}.icon{width:42rpx;height:42rpx;flex:none}.smicon{width:31rpx;height:31rpx;flex:none}\n.tap:active,.tool:active,.option:active,.ghost:active{background:#2b3242}.chip{height:39rpx;padding:0 12rpx;font-size:21rpx;border-radius:5rpx;background:#303747;color:#bbc4d6;white-space:nowrap}\n.panel{background:#1e222d}.band{height:14rpx;background:#131722}.hair{border-bottom:1rpx solid #2a2e39}.pad{padding:25rpx 29rpx}.gap{gap:12rpx}.gap2{gap:22rpx}.section{margin-top:14rpx;background:#1e222d}\n.chead{padding:26rpx 28rpx 20rpx;color:#eff2f9;font-size:32rpx;font-weight:600}.chead .small{font-weight:400}\n.tabs{white-space:nowrap;height:80rpx;gap:38rpx;padding:0 28rpx;font-size:27rpx;background:#1e222d;color:#a2aabd}\n.tabs .tab{position:relative;height:100%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;white-space:nowrap}\n.tab.sel{font-weight:600;color:#f7f8fb}.tab.sel:after{position:absolute;bottom:0;left:calc(50% - 17rpx);width:34rpx;height:6rpx;border-radius:4rpx;background:#ff963b;content:\"\"}\n.scrollbar{white-space:nowrap;overflow:hidden;width:100%;background:#1e222d}.scrollbar .tabs{display:inline-flex;min-width:100%}\n.seg{padding:4rpx;display:flex;align-items:center;border-radius:10rpx;background:#151924;color:#99a3b7;font-size:24rpx}\n.seg .part{flex:1;text-align:center;padding:10rpx 19rpx;border-radius:7rpx;white-space:nowrap}.seg .sel{background:#323a49;color:#f4f5f8;font-weight:550}\n.act,.ghost{height:80rpx;border-radius:10rpx;padding:0 30rpx;font-size:28rpx;font-weight:550;white-space:nowrap}\n.act{background:#2962ff;color:#fff}.act:active{background:#204dcc}.ghost{border:1rpx solid #414b60;background:#242936;color:#dbe0ec}\n.compact{height:56rpx;padding:0 20rpx;font-size:24rpx;border-radius:8rpx}.disabled{opacity:.48}.dot{width:12rpx;height:12rpx;border-radius:50%;background:#e39e4b;display:inline-block;flex:none}\n.dot.ok{background:#0cb292}.dot.off{background:#7e8799}\n.pill{height:38rpx;background:#292f3e;border:1rpx solid #353c4c;border-radius:7rpx;padding:0 12rpx;gap:9rpx;font-size:21rpx;color:#b2bccc;white-space:nowrap}\n.ticker{gap:7rpx;font-size:22rpx;color:#8790a5;line-height:1.15;white-space:nowrap;margin-top:7rpx}.flag{display:inline-flex;align-items:center;justify-content:center;font-size:18rpx;line-height:24rpx;min-width:25rpx;padding:0 3rpx;background:#424e68;color:#e8edf7;border-radius:4rpx}\n.flag.US{color:#c5d7ff;background:#354f7a}.flag.HK{color:#ffca87;background:#704326}.flag.CN{color:#ffc4c9;background:#76323c}.flag.JP,.flag.KR{color:#e1d0fd;background:#574081}\n.spark{width:118rpx;height:45rpx;position:relative;flex:none;overflow:hidden}.spark .line{position:absolute;display:block;height:2.2rpx;background:currentColor;transform-origin:0 50%}\n.spark .base{position:absolute;top:50%;width:100%;border-top:1rpx dashed #394052}\n.option{padding:24rpx 28rpx;min-height:94rpx;border-bottom:1rpx solid #2a2e39;gap:14rpx}\n.label{font-size:24rpx;color:#9ba5b7}.field{min-height:78rpx;color:#e6eaf4;padding:10rpx 18rpx;border:1rpx solid #343d4e;background:#161b26;border-radius:9rpx;font-size:27rpx;width:100%}\n.placeholder{color:#727f96}.hint{font-size:23rpx;line-height:1.65;color:#929daf}.empty{text-align:center;padding:54rpx 32rpx;font-size:26rpx;color:#9da8bb;line-height:1.6}.empty .act,.empty .ghost{display:inline-flex;margin-top:22rpx}.empty .strong{font-size:31rpx;color:#d5dbe8;font-weight:550;margin-bottom:10rpx}\n.footspace{height:44rpx;height:calc(44rpx + env(safe-area-inset-bottom))}.sticky-actions{display:flex;align-items:center;gap:17rpx;position:fixed;bottom:0;left:0;right:0;padding:16rpx 26rpx calc(16rpx + env(safe-area-inset-bottom));background:#1d222d;border-top:1rpx solid #323949;z-index:15}\n.caption{font-size:22rpx;color:#8a96aa;line-height:1.6;padding:20rpx 28rpx}.check{width:36rpx;height:36rpx;border-radius:50%;border:2rpx solid #556077;display:flex;align-items:center;justify-content:center;flex:none}.checked{border-color:#2962ff;background:#2962ff}\n.closebtn{margin-left:-17rpx}.end{padding-bottom:calc(140rpx + env(safe-area-inset-bottom))}\n.numlarge{font-size:52rpx;letter-spacing:-1rpx;line-height:1.16}.loud{font-size:31rpx;font-weight:550}.h2{font-size:30rpx;color:#eef1f8;font-weight:550}\n.warning{font-size:24rpx;color:#f3b275;background:#382d29;border-bottom:1rpx solid #534037;line-height:1.55;padding:15rpx 28rpx}\n","pages/analysis/index":".graph{display:block;width:100%;height:395rpx;background:#181d28}.keys{padding:14rpx 25rpx 0;flex-wrap:wrap}.key{width:33.33%;padding:15rpx 2rpx;gap:7rpx;font-size:22rpx}.key .num{font-weight:400;font-size:21rpx}.key.disabled{text-decoration:line-through}.bands{padding:18rpx 16rpx;text-align:center}.bandcell{font-size:22rpx;line-height:1.9}.bandcell .num{font-size:23rpx;word-wrap:break-word}.chead .part{font-size:22rpx;padding:10rpx 15rpx}.hint.caption{padding-top:0}\n","pages/auth/index":".a-shield{width:48rpx;height:52rpx;margin-right:14rpx}\n.a-brand{font-size:34rpx;font-weight:650;color:#f4f6fc}\n.a-pad{padding:46rpx 38rpx 34rpx;border-top:1rpx solid #2a2e39}\n.a-title{font-size:40rpx;font-weight:650;color:#f6f8fc;line-height:1.3}\n.a-hint{font-size:26rpx;line-height:1.8;color:#aab4c6;margin:20rpx 0 32rpx}\n.wx-entry{font-size:30rpx;height:88rpx;background:#078d5b}\n.a-wallet{background:#171c29;padding:28rpx 32rpx;color:#a8b6cf;font-size:25rpx;border:1rpx solid #343e54;border-radius:12rpx;margin-bottom:30rpx}\n.a-wallet .between{display:flex;justify-content:space-between}\n.a-unit{color:#8db4ff;letter-spacing:1px;font-size:22rpx}\n.a-usd{font-size:64rpx;color:#f4f7ff;font-weight:600;margin-top:10rpx;line-height:1.25}\n.a-usd text{font-size:42rpx;color:#b1c2df}\n.a-enter{background:#2962ff;height:88rpx;font-size:30rpx;font-weight:600}\n.a-note,.a-link{font-size:24rpx;text-align:center;margin-top:18rpx;line-height:1.6}\n.a-note:not(.rise):not(.warn){color:#9aa5b8}\n.a-link{min-height:44rpx}\n.a-pad .field{margin:20rpx 0}\n.a-verify{padding:100rpx 48rpx 60rpx;min-height:90vh;text-align:center}\n.a-verify .act{margin-top:44rpx;height:88rpx}\n.a-verify .ghost{margin-top:24rpx}\n.a-large{width:98rpx;height:108rpx;margin-bottom:34rpx}\n.a-code{font-size:76rpx;letter-spacing:9rpx;color:#edf3ff;padding:40rpx 0 12rpx}\n.a-row{min-height:104rpx;padding:12rpx 30rpx}\n.a-spark{width:118rpx;height:44rpx;position:relative;flex-shrink:0}\n.a-spark view{position:absolute;transform-origin:left center;background:currentColor;height:2rpx}\n.a-last{width:164rpx}.a-change{width:130rpx}\n","pages/groups/index":".group{min-height:115rpx;gap:6rpx}.group .tool{font-size:32rpx;color:#acb7c9}.group .check{margin-right:14rpx}.group .tiny{margin-top:6rpx}\n","pages/lab/index":".lab{padding-bottom:calc(148rpx + env(safe-area-inset-bottom));font-size:28rpx;overflow-wrap:anywhere}\n.labtop{border-bottom:1px solid #2a2e39;padding-left:14rpx}\n.goback{font-size:60rpx;width:62rpx;text-align:center;line-height:70rpx;color:#dae0ef}\n.caption{font-weight:620;color:#f3f5fa;font-size:34rpx}\n.flag{color:#94b9ff;background:#263552;padding:6rpx 13rpx;font-size:21rpx;white-space:nowrap;border-radius:6rpx}\n.lab .tab.sel:after{background:#5388ff;width:50rpx;left:calc(50% - 25rpx)}\n.lab .tabs{border-bottom:1px solid #2a2e39;gap:34rpx;font-size:28rpx}\n.box,.choices{margin:14rpx 0 0;background:#1e222d;padding:12rpx 26rpx;border-top:1px solid #2a2e39;border-bottom:1px solid #2a2e39}\n.waiting{color:#9da7b9;text-align:center;padding:25vh 0}\n.lab .pos{color:var(--up)}.lab .neg{color:var(--down)}.lab .blue,.lnk{color:#86acff}\n.lab .warm{color:#ffab49}.lab .risk{color:#ff777c;border-color:#68303e;background:#341f2a}\n.warning,.pair,.formrow,.choice,.labfoot,.ops,.switches,.meters,.figures,.months{display:flex;align-items:center}\n.warning{background:#38242b;color:#ff9297;padding:20rpx 26rpx;font-size:26rpx}\n.lnk{margin-left:24rpx;flex-shrink:0}\n.sub{font-weight:600;font-size:31rpx;color:#edf1fb;padding:13rpx 0 15rpx}\n.explain,.description{font-size:24rpx;color:#9ca8bc;line-height:1.55}.explain{padding:10rpx 0}\n.item,.formrow,.choice{padding:18rpx 0;border-bottom:1px solid #2a2e39}\n.item:last-child,.formrow:last-child,.choice:last-child{border-bottom:none}\n.pair,.choice,.formrow{justify-content:space-between;gap:16rpx;min-height:42rpx}\n.choice{min-height:90rpx}.choice text:last-child,.arrow{color:#778399;font-size:34rpx}\n.k{min-width:25%;font-weight:500;color:#dce1ea}\n.v{margin-left:auto;text-align:right;max-width:65%;font-variant-numeric:tabular-nums}\n.description{margin-top:5rpx}\n.meters,.figures,.months,.ops,.switches{flex-wrap:wrap}\n.meter{padding:11rpx 0 14rpx;width:50%;min-width:0;font-size:24rpx;color:#9da9bf}\n.meter text{font-size:34rpx;color:#eff3fa;display:block;margin-top:4rpx}\n.formrow{min-height:90rpx;font-size:27rpx}.opt{max-width:61%;margin-left:auto;text-align:right;color:#f0f4fc}\n.edit,.area{box-sizing:border-box;border-radius:7rpx;background:#141923;border:1px solid #303847;color:#eff3fa;padding:0 16rpx;height:74rpx;text-align:right;min-width:0;flex:1;width:0;font-size:28rpx;outline-color:#2962ff}\n.multiline{display:block}.area{display:block;margin-top:12rpx;width:100%;height:146rpx;text-align:left;line-height:1.45;padding:16rpx}\n.knob{font-size:24rpx;padding:10rpx 20rpx;border-radius:20rpx;color:#a3adbd;background:#2a313f}\n.knob.on{color:#cce2ff;background:#1d448d}\n.ops,.switches,.labfoot{gap:12rpx;padding:12rpx 0}\n.cmd{display:flex;align-items:center;justify-content:center;border-radius:8rpx;background:#2a3140;min-height:76rpx;padding:12rpx 16rpx;font-size:26rpx;line-height:1.25;text-align:center;font-weight:520;color:#dce2ef;flex:1 0 auto;max-width:100%;border:1px solid transparent}\n.switches{background:#151924;gap:2rpx;padding:5rpx;margin:10rpx 0;border-radius:9rpx}\n.switches .cmd{padding:12rpx 9rpx;font-size:24rpx;min-height:63rpx;color:#aab4c5;background:transparent;border:none}\n.switches .selected{background:#303e57;color:#bcd3ff}\n.lab .primary{background:#2962ff;color:#fff}.lab .buy{background:var(--ubg);color:#fff}.lab .sell{background:var(--dbg);color:#fff}.lab .disabled{opacity:.45}\n.labfoot{position:fixed;z-index:16;bottom:0;left:0;right:0;padding:14rpx 22rpx calc(14rpx + env(safe-area-inset-bottom));background:#1e222d;border-top:1px solid #343b49}\n.labfoot .cmd{min-height:85rpx;font-size:27rpx;padding:12rpx;flex-shrink:1}\n.quote{padding-top:4rpx}.sym{font-size:40rpx;margin-right:20rpx;color:#edf2fc}\n.star{font-size:43rpx;width:64rpx;text-align:right}.qp{font-size:56rpx;font-weight:600;line-height:1.15}.qp text{font-size:32rpx;margin-left:20rpx}\n.figure{width:100%}.grid .figure{width:50%}.legend{font-size:22rpx;color:#98a5bc;padding:12rpx 4rpx 4rpx}.legend text{font-weight:600;color:#dae3f6}\n.graph{display:block;width:100%;height:426rpx;background:#171c27}.grid .graph{height:292rpx}\n.hint{position:fixed;z-index:20;bottom:calc(115rpx + env(safe-area-inset-bottom));left:25rpx;right:25rpx;background:#26334b;border:1px solid #455881;color:#e3eaf6;padding:10rpx;font-size:23rpx;text-align:center}\n.gauge{height:9rpx;border-radius:8rpx;background:#2d3542;margin:14rpx 0;overflow:hidden}.gauge view{height:100%;background:#2962ff}\n.cell{width:24%;margin:.5%;padding:11rpx 3rpx;text-align:center;background:#2a3140;font-size:22rpx}.cell.pos{background:var(--upfill)}.cell.neg{background:var(--dnfill)}\n","pages/market/index":".finder{padding:12rpx 30rpx 11rpx}.find{background:#141925;border-radius:38rpx;border:1rpx solid #303748;height:68rpx;padding:0 22rpx;font-size:26rpx}.find input{min-width:0}.exchanges{display:flex;flex-wrap:wrap;padding:10rpx 20rpx}.exchange{width:23%;margin:1%;padding:10rpx;border-radius:8rpx;background:#292e3b;font-size:25rpx;text-align:center}\n.picked{color:#ffb878;background:#49372c}.rank{padding:0 26rpx 28rpx;gap:12rpx}.tile{background:#191e29;border:1rpx solid #2f3542;text-align:center;padding:15rpx 6rpx;border-radius:9rpx}.tile .num{margin:8rpx 0 3rpx}.tile .spark{margin:16rpx auto 10rpx;transform:scaleX(1.42)}.choose{width:59rpx;display:flex;align-items:center;justify-content:center;height:56rpx;border-radius:10rpx;background:#282f3e}.official{margin:8rpx 0 22rpx}.stamp{margin-top:16rpx}.option .label{width:162rpx}.option .field{min-height:64rpx}.groupbox{flex-wrap:wrap;margin-top:17rpx}.groupbox .chip{height:54rpx;font-size:25rpx}\n","pages/paper/index":".paper .badge{display:flex;align-items:center;padding:4rpx 12rpx;border-radius:6rpx;font-size:21rpx;font-weight:550;color:#ffaf66;background:#473329;white-space:nowrap}\n.paper .center{text-align:center;justify-content:center}\n.paper .sharedMode{margin-top:18rpx;padding-top:16rpx;border-top:1rpx solid #333a49;color:#9ea9bc;font-size:24rpx}\n.paper .autoEntry{margin-top:18rpx;padding:19rpx 0 1rpx;border-top:1rpx solid #333a49;font-size:25rpx}\n.paper .autoEntry:active{opacity:.78}\n.paper .autoLight{width:14rpx;height:14rpx;background:#787b86;border-radius:50%;flex-shrink:0}\n.paper .autoLight.active{background:#089981;box-shadow:0 0 0 6rpx rgba(8,153,129,.13)}\n.paper .autoLight.pending{background:#ff9800;box-shadow:none}\n.paper .autoGreen{color:#2bc4a6}\n.paper .autoTitle{font-weight:600;font-size:39rpx;margin-top:24rpx}\n.paper .autoAmount{margin-top:19rpx;font-size:26rpx}\n.paper .autoFacts{border-top:1rpx solid #333a49;margin-top:23rpx;padding-top:10rpx;font-size:26rpx;color:#9ea9bc}\n.paper .autoFacts .between{padding-top:14rpx}\n.paper .autoLog{padding:22rpx 28rpx;line-height:1.72;overflow-wrap:anywhere}\n.paper .autoLog .small{margin:5rpx 0}\n.paper .hint.warn{color:#ffb65c;margin-top:14rpx}\n.paper .autoSummary .hint{margin-top:12rpx}\n.paper .sticky-actions .act.autoStop{background:#ca3544;color:#fff}\n.paper .premium{color:#ffb46f}\n.paper .executionSeg{margin-top:24rpx;font-size:26rpx}\n.paper .executionSeg .part{padding-block:16rpx}\n.paper .executionSeg .sel{background:#2962ff;color:#fff}\n.paper .liveProbe{padding-top:21rpx;font-size:25rpx}\n.paper .liveProbe .hint{margin-top:6rpx;overflow-wrap:anywhere}\n.paper .riskGrid{gap:20rpx;margin:24rpx 0 12rpx;color:#a0acbf;font-size:23rpx}\n.paper .riskGrid .num{font-size:30rpx;line-height:1.7}\n.paper .riskBox{background:#131722;border-radius:9rpx;border:1rpx solid #3b475e;padding:5rpx 14rpx;margin:9rpx 0 3rpx}\n.paper .riskBox .num{color:#f2f5ff;min-height:59rpx;width:0}\n.paper .lossText{color:#ff6572}\n.paper .liveRow{padding:16rpx 28rpx 21rpx}\n.paper .liveRow .between{gap:10rpx;line-height:1.7}\n.paper .liveRow .riskGrid{margin:12rpx 0 0;gap:12rpx}\n.paper .liveRow .riskGrid .num{font-size:26rpx}\n.welcome{padding:34rpx 32rpx 28rpx;background:linear-gradient(122deg,#202837 0%,#1e2430 60%,#29272e 100%);border-top:1rpx solid #2c3443}\n.welcomeLabel{margin:45rpx 0 6rpx}\n.amount{font-size:86rpx;letter-spacing:-2.5rpx;line-height:1.12;color:#f5f6fa;font-weight:650}\n.amount .fraction{font-size:56rpx;letter-spacing:-1rpx}\n.benefit{margin-top:24rpx;gap:19rpx;font-size:24rpx;color:#b2bdce}.benefit view{background:#455065;width:2rpx;height:22rpx}\n.welcome .primary{margin-top:38rpx;color:#261a0f;background:#ff9d44;height:90rpx;font-size:31rpx;font-weight:650;border-radius:11rpx}\n.welcome .primary:active{background:#ed8831}\n.welcome .hint{margin-top:16rpx}\n.paper .chead{display:flex;align-items:center;justify-content:space-between}\n.help{color:#c7d0e0;line-height:1.68;margin:13rpx 0;font-size:26rpx}\n.paper .quoteLine,.paper .pRow{padding:19rpx 28rpx;gap:12rpx;line-height:1.55}\n.qPrice{width:158rpx}.qMove{width:126rpx}.paper .quoteLine .ticker{display:block;font-size:21rpx}\n.paper .quoteLine .spark{margin:0 8rpx}\n.balance{padding:23rpx 29rpx 21rpx}\n.netLabel{margin:32rpx 0 6rpx}.netGain{margin-top:7rpx}\n.paper .numlarge{font-size:61rpx}\n.pairRow{margin-top:32rpx;padding-top:20rpx;border-top:1rpx solid #313846}.metric .num{font-size:30rpx;margin-top:6rpx;overflow-wrap:anywhere}\n.paper .actions{gap:15rpx;margin:29rpx 0 20rpx}\n.action,.sidepick{display:flex;align-items:center;justify-content:center;height:78rpx;font-weight:600;color:#f7faff;letter-spacing:.2rpx;border-radius:10rpx;font-size:28rpx}\n.action:active,.sidepick:active,.per:active{opacity:.8}\n.action.algo{width:249rpx;background:#303c55;color:#bcd3ff;gap:10rpx}\n.paper .buy{background:var(--ubg);color:#fff}.paper .sell{background:var(--dbg);color:#fff}\n.paper .asof{font-size:22rpx}.paper .asof .dot{width:9rpx;height:9rpx;background:#919cb2}\n.done{font-size:24rpx;padding:16rpx 27rpx;color:#a5c4ff;background:#192745}\n.slim{padding:20rpx 28rpx}.valueCol{width:251rpx}.priceCol{width:170rpx}\n.pRow .ticker{font-size:21rpx;gap:13rpx;line-height:1.45}.pRow .small{font-size:24rpx}\n.pRow .subline{margin-top:6rpx;color:#b2bccd}.pRow .hint{font-size:22rpx;margin-top:5rpx}\n.info{padding-top:0}.info .between{padding:9rpx 0}.info .hint{margin-top:15rpx}\n.paper .chooseSeg{margin-top:22rpx}.paper .chooseSeg .part{padding-left:4rpx;padding-right:4rpx}.quoted{font-size:43rpx;line-height:1.46;margin-top:10rpx}\n.actionbar{background:#151924;padding:5rpx;border-radius:12rpx}.sidepick{height:69rpx;color:#a7b0c3}\n.facts{margin-top:25rpx}\n.stepper{background:#151923;border:1rpx solid #394255;border-radius:10rpx;margin:15rpx 0}\n.adjust{display:flex;align-items:center;justify-content:center;width:94rpx;height:87rpx;font-size:39rpx;color:#b0c8fa}\n.amountInput{width:0;text-align:center;min-height:75rpx;font-size:32rpx;font-variant-numeric:tabular-nums;color:#f4f6fd}\n.percs{gap:15rpx;margin:20rpx 0}.per{text-align:center;font-size:25rpx;color:#a9b5c8;border:1rpx solid #394251;border-radius:9rpx;padding:12rpx 3rpx}\n.per.selected{background:#23345a;border-color:#5b8aff;color:#c0d7ff}\n.scopeNote{font-size:23rpx;margin-top:15rpx;line-height:1.54}\n.strategyItem{padding:22rpx 28rpx;gap:21rpx}.strategyItem .small{font-size:23rpx;line-height:1.56;margin-top:6rpx}\n.strategyItem:active{background:#242b39}\n.strategyTag{flex:none;width:73rpx;height:73rpx;display:flex;align-items:center;justify-content:center;font-size:23rpx;font-weight:600;border-radius:14rpx}\n.gold{color:#ffb366;background:#463529}.pink{color:#ff97a2;background:#412934}.blue{color:#99bbff;background:#273959}.teal{color:#62d6bc;background:#193c3a}\n.checkMark{width:18rpx;height:10rpx;border-left:4rpx solid #fff;border-bottom:4rpx solid #fff;transform:rotate(-45deg) translateY(-2rpx)}\n.description{margin:11rpx 0}\n.beforeAfter{margin:27rpx 0}.beforeAfter .num{font-size:40rpx;letter-spacing:-1rpx;line-height:1.6}.arrow{font-size:39rpx;color:#8291ac}\n.paper .sticky-actions .act{height:84rpx}\n.paper .counter{margin-left:9rpx;font-size:23rpx;color:#b8c2d4}\r\n","pages/portfolio/index":".overview{padding:23rpx 30rpx 32rpx}.overview .numlarge{margin:11rpx 0 15rpx;word-break:break-all}.amounts{margin-top:35rpx;gap:10rpx}.amounts .num,.totals .num{margin-top:6rpx;word-break:break-all}.porthead{padding:16rpx 24rpx;font-size:22rpx}.portrow{font-size:24rpx;padding:22rpx 24rpx}.cashcol{width:23%;min-width:0;padding-left:5rpx;word-wrap:break-word}.cashcol .num{font-size:25rpx}.cashcol .small{font-size:21rpx;margin-top:6rpx}.empty-icon{width:76rpx;height:76rpx;margin-bottom:14rpx}.strip{margin:30rpx 28rpx 13rpx;height:19rpx;overflow:hidden;border-radius:8rpx}.piece{height:100%;border-right:2rpx solid #1e222d}.target{width:225rpx}.note{margin-top:13rpx}.orderflag{display:flex;width:40rpx;justify-content:center;padding:7rpx 5rpx;border-radius:6rpx;font-size:22rpx;background:#2a303d;line-height:1.15;word-break:break-all}.orderflag.rise{background:var(--upfill)}.orderflag.fall{background:var(--dnfill)}\n.lineup{padding:20rpx 26rpx}.lineup .field{min-height:65rpx;padding:8rpx 12rpx;font-size:26rpx}.qty{width:165rpx}.cost{width:202rpx}.delete{width:50rpx;height:54rpx}.lineup.label{padding-top:4rpx;padding-bottom:4rpx}.totals{font-size:27rpx}\n.orderflag{width:60rpx;white-space:nowrap;font-size:21rpx}\n.practice-door{padding:21rpx 28rpx;background:#212631;border-top:1rpx solid #303745;border-bottom:1rpx solid #303745;margin-bottom:13rpx}.pd-unit{display:flex;align-items:center;justify-content:center;width:64rpx;height:64rpx;font-size:40rpx;border-radius:18rpx;flex:none;background:#48352a;color:#ffad61}.practice-door .tiny{font-size:22rpx;line-height:1.7}.practice-door .smicon{margin-left:5rpx}\r\n","pages/quote/index":".arrowbtn{width:48rpx}.head{padding:14rpx 25rpx 15rpx}.headline{line-height:1.17;flex-shrink:0;min-width:277rpx}\n.q-price{font-size:56rpx;letter-spacing:-1.2rpx;font-weight:640}.q-ccy{font-size:20rpx;margin-left:6rpx;align-self:flex-end;margin-bottom:9rpx}\n.q-move{gap:17rpx;font-size:26rpx;margin-top:4rpx}.fast{display:flex;flex-wrap:wrap;gap:5rpx 18rpx;flex:1;min-width:0;justify-content:space-between}\n.fast .between{width:calc(50% - 9rpx);white-space:nowrap;font-size:23rpx;gap:4rpx}.fast .muted{font-size:22rpx}\n.q-asof{font-size:21rpx;color:#94a0b5;margin-top:15rpx}.q-asof .row{white-space:nowrap}\n.candles{background:#171c27;border-top:1rpx solid #2a2e39}\n.cycle{padding:0 22rpx;height:74rpx;gap:0;justify-content:space-between;font-size:26rpx;background:#1b202b}\n.cycle .sel{color:#ffac5c}.cycle .sel:after{width:28rpx;left:calc(50% - 14rpx);height:4rpx}\n.legend{height:53rpx;padding:0 10rpx 0 21rpx;color:#b8c2d4;font-size:21rpx;white-space:nowrap}.reading{font-size:19rpx;white-space:normal;line-height:1.12}.expand{width:54rpx;height:50rpx}\n.chart-wrap{position:relative;height:492rpx}.chart-wrap.tall{height:740rpx}.chart{display:block;width:100%;height:100%}\n.chart-wait{position:absolute;inset:0;background:#171c27;flex-direction:column;gap:20rpx;padding:20rpx;text-align:center;font-size:25rpx;color:#9ba6bc}\n.chart-control{height:58rpx;padding:0 17rpx 0 23rpx;font-size:21rpx;border-top:1rpx solid #252b37}.source{gap:14rpx}.stamp{white-space:nowrap}\n.indicator,.ratio{height:57rpx;display:flex;align-items:center;justify-content:center;min-width:58rpx}.indicator{font-size:23rpx;padding:0 9rpx}.ratio{font-size:32rpx;color:#b9c2d3}.separator{width:1rpx;height:24rpx;background:#384155}.indicators{height:63rpx;background:#1b202b;padding:0 12rpx}.tune{margin-left:12rpx}\n.subtabs{height:80rpx;gap:34rpx;font-size:27rpx;padding:0 24rpx}.depth-top{padding:18rpx 27rpx 11rpx}.compare{background:var(--dbg);height:8rpx;width:100%;border-radius:3rpx;margin-top:10rpx;overflow:hidden}\n.compare view{height:100%;background:var(--ubg);border-right:5rpx solid #1e222d}.depth-state{font-size:23rpx;padding:19rpx 27rpx 9rpx;color:#97a2b7}\n.book{padding:4rpx 22rpx 0}.row-book{gap:21rpx;height:54rpx}.row-book .row{flex:1;position:relative;padding:0 6rpx;height:47rpx;font-size:25rpx;isolation:isolate}\n.shade{position:absolute;top:0;bottom:0;z-index:-1}.bid .shade{right:0;background:var(--upfill)}.ask .shade{left:0;background:var(--dnfill)}.tier{font-size:22rpx;color:#91a0b9;width:63rpx}\n.tick-head{padding:17rpx 27rpx}.tick-head .part{padding:5rpx 18rpx}.trades{display:flex;font-size:24rpx;padding:9rpx 27rpx;white-space:nowrap}.trades text{width:25%;text-align:right}.trades text:first-child{width:29%;text-align:left}.trades text:last-child{width:21%}\n.signal-reason{margin:10rpx 0 27rpx}.signal-grid{display:flex;flex-wrap:wrap}.signal-grid>view{width:33.33%;margin:0 0 26rpx}\n.signal-grid .num{margin-top:4rpx;font-size:30rpx}.bottom-options{padding:11rpx 29rpx calc(12rpx + env(safe-area-inset-bottom));gap:20rpx}\n.option-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4rpx;font-size:20rpx;color:#b4bdce;width:92rpx;height:75rpx}.option-link .icon{width:38rpx;height:38rpx}\n.bottom-options .act,.bottom-options .ghost{height:74rpx;font-size:28rpx;margin-left:26rpx}\n.bottom-options{gap:12rpx;padding-left:22rpx;padding-right:22rpx}.bottom-options .option-link{width:95rpx;flex:none;white-space:nowrap}.bottom-options .act,.bottom-options .ghost{margin-left:6rpx;padding:0 12rpx;min-width:0}\r\n","pages/research/index":".targets{padding:0 26rpx;gap:11rpx;flex-wrap:wrap}.target{padding:19rpx 10rpx;min-width:29%;background:#191e29;border:1rpx solid #303747;border-radius:10rpx;text-align:center}.target .num{font-size:37rpx;margin:8rpx 0}.rankline{padding:12rpx 24rpx;font-size:22rpx}.linebody{padding:22rpx 24rpx;font-size:25rpx}.val{width:133rpx;text-align:right;font-size:24rpx}.id{width:40rpx;font-size:23rpx}.status{width:151rpx}.labelstat{display:inline-block;font-size:22rpx;padding:6rpx 10rpx;line-height:1.35;border-radius:6rpx;background:#2d3341}.labelstat.rise{background:var(--upfill)}.labelstat.fall{background:var(--dnfill)}.labelstat.warn{background:#45352c}\n.explain{padding:22rpx 28rpx;font-size:24rpx;background:#171b26}.explain .link{white-space:nowrap;margin-left:12rpx}.details{margin-top:22rpx}.details .tiny{margin-bottom:7rpx}\n.filters{padding:24rpx 26rpx 20rpx}.frame{font-size:24rpx;padding:14rpx 19rpx}.stats{padding:9rpx 30rpx;flex-wrap:wrap}.metric{width:33%;padding-bottom:26rpx}.metric .num{font-size:34rpx;margin-top:5rpx}.titleline{padding:16rpx 28rpx}.readout{padding:16rpx 28rpx 6rpx;font-weight:400;color:#a9b9d1;min-height:60rpx}.navcanvas{display:block;width:100%;height:498rpx;background:#181d28}.heat{width:100%;white-space:nowrap}.matrix{width:1430rpx;padding:2rpx 22rpx;font-size:22rpx;gap:4rpx}.year{width:92rpx;flex:none}.cell{padding:15rpx 0;width:94rpx;flex:none;text-align:center;border-radius:5rpx}.toggle{padding:21rpx;font-size:26rpx}\n","pages/settings/index":".logo{width:99rpx;height:99rpx;border-radius:23rpx}.brand{font-size:41rpx;font-weight:650;color:#eff3fb;letter-spacing:-1rpx;margin-bottom:4rpx}.field{margin:10rpx 0 20rpx;font-size:25rpx}.pair{margin-top:19rpx}.desc{background:#191e29;font-size:24rpx;line-height:1.65;word-break:break-all}.desc view+view{margin-top:13rpx}.counts{padding:10rpx 28rpx 32rpx}.count{text-align:center;border-right:1rpx solid #333a46}.count:last-child{border:none}.count .num{font-size:39rpx}.task{padding:8rpx 28rpx 16rpx}\n","pages/watch/index":".leaders{display:flex;align-items:center;padding:21rpx 12rpx 23rpx}\n.leader{padding:0 18rpx;flex:1;min-width:0;text-align:center;line-height:1.25}.leader+.leader{border-left:1rpx solid #333946}\n.leader-name{color:#c7ccda;font-size:24rpx}.main-price{font-size:36rpx;line-height:1.22;margin:7rpx 0 2rpx;font-weight:620}\n.feedline{height:54rpx;padding:0 27rpx;background:#151a25;color:#95a0b3;font-size:22rpx}.arrow{opacity:.6;width:22rpx;height:22rpx}\n.quotes-row,.cols{padding:0 26rpx}.cols{height:64rpx;color:#969fb2;font-size:23rpx}\n.quotes-row{height:116rpx;position:relative}.quotes-row:after{content:\"\";position:absolute;bottom:0;left:26rpx;right:26rpx;height:1rpx;background:#2c313e}\n.colname{flex:1;min-width:0;padding-right:12rpx}\n.coltrend{width:124rpx;text-align:center;flex:none}\n.colprice{width:165rpx;min-width:0;text-align:right;white-space:nowrap;flex:none}\n.colmove{width:162rpx;text-align:right;flex:none}\n.quotes-row .colprice{font-size:31rpx;font-weight:580}.quotes-row .ticker{font-size:22rpx}.stock{font-size:29rpx;font-weight:550;color:#ecf0f9}.star{width:21rpx;height:21rpx}\n.bubble{height:56rpx;width:142rpx;margin-left:auto;font-size:29rpx;font-weight:600;background:#394253;border-radius:7rpx;color:#f5f7fe}\n.bubble.rise{background:var(--ubg)}.bubble.fall{background:var(--dbg)}.bubble.flat{font-size:24rpx;color:#c1c9d8}\n.watch-add{height:100rpx;color:#a9b9d5;font-size:26rpx}\n"};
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
  const compact=w<225&&!rt
  const top=compact?17:10,bottom=Math.round(h*.685),volTop=bottom+(compact?3:12),volBase=h-21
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
    if(compact||(!rt&&i===0))continue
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
    if(compact){
      label(fmt(rows[n-1][4]),right,8,rows[n-1][4]>=rows[n-1][1]?colors.up:colors.down,'right',11)
      label('收',left,8,colors.text,'left',10)
    }else pivots.forEach((p,i)=>{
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
  }else if(!compact)label('VOL '+u.qty(maxv),left+1,volTop+3,colors.text)
  if(rt&&tm.labels.length)tm.labels.forEach(([slot,s],i)=>label(s,left+pw*slot/tm.max,h-8,colors.text,i===0?'left':i===tm.labels.length-1?'right':'center'))
  else [0,Math.floor(n/2),n-1].forEach((v,i)=>{
    if((n<3||compact)&&i===1)return
    const t=rows[v][0]
    const date=compact?(t.length>10&&rows[0][0].slice(0,10)===rows[n-1][0].slice(0,10)?t.slice(11,16):t.slice(5,10)):(t.length>10?t.slice(5,16):t.slice(2,10))
    label(date,left+i*pw/2,h-8,colors.text,['left','center','right'][i])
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
 return {...a,nav:money(a.equity),pnl:change(a.profit),pct:u.pct(a.ret),tone:u.side(a.profit),available:money(a.available??a.cash),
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
"utils/workbench":function(module,exports,require){
/* Shared, UI-independent state machine for the two Aegis clients. */
const pages=[['board','行情交易','candles'],['orders','委托成交','order'],['editor','策略工坊','sliders'],
 ['test','历史回测','research'],['audit','决策复盘','list'],['replay','行情演练','play'],['data','行情数据','database']]
const periods=[['line','分时'],['1','1分'],['3','3分'],['5','5分'],['15','15分'],['30','30分'],['60','60分'],['1d','日K']]
const comparisons=[['gt','大于'],['gte','不低于'],['lt','小于'],['lte','不高于'],['eq','等于']]
const policies=[['risk_first','风控优先'],['manual_first','手动优先'],['auto_manage','量化完全接管']]
const methods=[['template','模板分配'],['inverse_vol','反波动率'],['equal','等权']]
const cadences=[['weekly','每周末'],['monthly','每月末'],['daily','每日'],['schedule','按策略周期']]
const jobNames={researchCheck:'检查区间',researchStart:'历史回测',marketSync:'同步行情',samplePrepare:'准备样本'}
const jobStates={queued:'已排队',running:'运行中',done:'已完成',failed:'未完成',cancelled:'已取消',cancelling:'正在取消'}
const sections=[['trades','逐笔成交'],['orders','历史委托'],['risks','风控事件'],['decisions','筛选记录'],['curve','净值明细'],['intraday','盘中净值']]
const active=x=>x&&['queued','running','cancelling'].includes(x.status)
const copy=x=>JSON.parse(JSON.stringify(x))
const num=(n,p=2)=>n===null||n===undefined||n===''||!Number.isFinite(+n)?'—':(+n).toLocaleString('en-US',{minimumFractionDigits:p,maximumFractionDigits:p})
const money=(n,p=2)=>n==null?'—':'$'+num(n,p)
const percent=(n,p=2)=>n==null?'—':(n>0?'+':'')+num(n*100,p)+'%'
const sign=n=>n>0?'pos':n<0?'neg':''
const symList=s=>[...new Set(String(s||'').toUpperCase().trim().split(/[,，、\s]+/).filter(Boolean))]
const rowKey=x=>x.strategyId||x.groupId||x.id
const vmGet=(obj,path)=>path.split('.').reduce((o,k)=>o==null?undefined:o[k],obj)
const newId=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)+'-'+Math.random().toString(36).slice(2,9)
const getName=(list,key)=>(list.find(x=>String(x[0])===String(key))||[])[1]||String(key||'')
const plain=o=>Object.keys(o).reduce((r,k)=>{if(o[k]!==''&&o[k]!=null)r[k]=o[k];return r},{})
const allInputs=[
 ['rank.window','动量窗口','日',1],['allocate.top','入选上限','只 / 组',1],['allocate.capBp','单只上限','%',100],
 ['allocate.stocksBp','个股预算','%',100],['exit.atrDays','ATR 窗口','日',1],['exit.atrFactor','吊灯倍数','倍',1],
 ['exit.maBreakDays','连续破均线','日',1],['exit.stopBps','盘中止损','%',100],['exit.takeBps','盘中止盈','%',100],
 ['exit.trailBps','移动止损','% · 0 关闭',100]]
const sampleChoices=['mixed','global'].map(template=>({rules:{template,schema:2,baseFilter:false,allocate:{method:'equal'}}}))
const initialOrder=()=>({side:'buy',type:'limit',qty:'',limit:''})
const trialLabel=x=>x.version?'v'+x.version:'模板'
const ruleName={pool:'名单',where:'条件',rank:'排序',allocate:'仓位',exit:'风控',schedule:'周期',
 template:'模板',currency:'币种',baseFilter:'基础筛选',all:'全部',any:'任一',field:'指标',window:'窗口',order:'方向',
 method:'方法',top:'入选数',capBp:'仓位上限 / bp',stocksBp:'个股预算 / bp',stopBps:'止损 / bp',
 takeBps:'止盈 / bp',trailBps:'移动止损 / bp',atrDays:'ATR 周期',atrFactor:'吊灯倍数',maBreakDays:'破均天数',
 interval:'交易日',minutes:'分钟',execution:'检查方式',members:'证券',type:'类型',groupId:'分组'}
const fieldTitle=path=>String(path).split('.').map(k=>ruleName[k]||k).join(' / ')
const shapeDiff=x=>typeof x==='object'?JSON.stringify(x):String(x??'—')
const previewList=x=>x.slice().sort((a,b)=>(b.weight||0)-(a.weight||0)||(a.rank||9999)-(b.rank||9999))
function definedAmount(v){
 if(String(v).trim()===''||!Number.isFinite(+v))throw Error('请核对数值，不能留空。')
 return +v
}
class Workbench {
 constructor(api,paint,notify){
  this.api=api;this.paint=paint;this.notify=notify;this.client=newId();this.v=0;this.gone=false
  this.tab='board';this.ready=false;this.busy=false;this.online=true;this.error='';this.selected='QQQ'
  this.boardGroup='all';this.period='1d';this.grid=false;this.search='';this.order=initialOrder()
  this.alert={price:'',direction:'above'};this.sheet='';this.group={name:'',members:[],revision:0};this.searchGroup=''
  this.historySection='orders';this.events=[];this.eventFilter={symbol:'',day:'',source:'',orderId:''};this.hasMore=false
  this.editorStep='filters';this.policy='risk_first';this.conditions=[];this.logic='all';this.fixed=''
  this.auditFilter={day:'',symbol:'',strategyId:'',version:'',result:'',decisionId:''};this.auditRows=[]
  this.reportIndex=0;this.reportSection='trades';this.lines=[];this.job=null;this.jobs=[]
  this.replay={active:false};this.replayChoice='etf';this.scenario='touch';this.replaySymbol='QQQ'
  this.test={period:'1d',start:'',end:'',symbols:'',scope:'all',cadence:'weekly',capital:'1000',minutes:'15',benchmark:'SPY',participation:'1',sample:false}
  this.importSpec={symbol:'QQQ',period:'1m',zone:'America/New_York',label:'start',adjust:'raw',replace:false}
  this.syncSpec={symbols:'AAPL, QQQ, 510300.SH, SPY, CNY=X',source:'free',period:'both',start:'',end:'',replace:false}
  this.archives=[];this.bars=[];this.stream={};this.activeTimers=true;this.selectedRound=null;this.loaded=false;this.groupId=''
 }
 async boot(tab='board',symbol=''){
  this.gone=false;this.tab=pages.some(x=>x[0]===tab)?tab:'board'
  if(symbol)this.selected=symbol
  try{
   const d=await this.api('labBundle',{initial:true})
   if(this.gone)return
   this.ingest(d)
   this.test.start=d.ranges.start||'';this.test.end=d.ranges.end||''
   if(d.ranges.missingDaily?.length)this.test.scope='us'
   this.syncSpec.start=d.sample.start||this.test.start;this.syncSpec.end=d.sample.end||this.test.end
   this.template('etf')
   this.ready=true;this.paint('init')
   await this.visit(this.tab)
  }catch(e){this.fail(e)}
  this.timer()
 }
 ingest(d){
  this.d={...this.d,...d};this.auto=d.auto;this.online=true;this.lastSync=Date.now()
  if(d.schema){
   this.schema=d.schema;this.securities=d.schema.securities;this.instruments={}
   for(const s of this.securities)this.instruments[s.symbol]=s
   if(!this.instruments[this.selected])this.selected=this.securities[0].symbol
  }
  this.stopUnknown=false
  if(!this.policyChanged)this.policy=d.auto.policy&&d.auto.enabled?d.auto.policy:'risk_first'
 }
 async refresh(initial=false){
  const prev=this.d?.marketRev,v=this.v
  const d=await this.api('labBundle',{initial,marketRev:prev||''})
  if(!this.gone&&v===this.v){
   this.ingest(d)
   if(this.tab==='board'&&prev!==d.marketRev)await this.charts()
  }
 }
 fail(e){
  if(this.gone)return
  this.error=e.message||String(e)
  if(/响应|未连接到|连接中断|离线|断开|无法连接|网络异常|Network|超时|无法访问|断线|未确认/.test(this.error))this.online=false
  this.paint('error')
 }
 timer(){
  clearTimeout(this.t)
  if(this.gone)return
  this.t=setTimeout(async()=>{
   if(!this.gone&&this.activeTimers&&!this.busy&&this.ready){
    try{await this.poll()}catch(e){this.fail(e)}
   }
   this.timer()
  },this.tab==='replay'&&this.replay.status==='playing'?480:1050)
 }
 async poll(){
  const v=this.v
  if(this.tab==='replay'){
   const r=await this.api('replayState',this.past?{sessionId:this.replay.sessionId}:{})
   if(this.gone||this.busy||v!==this.v)return
   if(r.sessionId!==this.replay.sessionId||r.status!==this.replay.status||r.revision!==this.replay.revision||
      r.cursor!==this.replay.cursor||r.accountRev!==this.replay.accountRev||!this.online){
    if(!this.online)this.error=''
    this.online=true;this.setReplay(r);this.paint('replay')
   }
   return
  }
  if((this.tab==='test'||this.tab==='data')&&active(this.job)){
   const status=await this.api('jobStatus',{jobId:this.job.jobId})
   if(this.gone||this.busy||v!==this.v)return
   this.job=status
   if(!active(status))await this.jobDone(status)
   this.paint('job')
  }
  if(this.tab==='board'&&!this.sheet)await this.watch(v)
  const d=await this.api('labStatus')
  if(this.gone||this.busy||v!==this.v)return
  if(!this.online){this.error='';this.online=true;this.stopUnknown=false;this.paint('reconnect')}
  if(d.marketRev!==this.d.marketRev||d.revision!==this.d.revision||d.accountRev!==this.d.accountRev||d.auto.epoch!==this.auto.epoch||
     d.auto.phase!==this.auto.phase||d.auto.updated!==this.auto.updated||String(d.favorites)!==String(this.d.favorites)){
   await this.refresh()
   if(this.tab==='audit'&&!this.selectedRound&&!this.auditOffset)await this.audit()
   if(this.tab==='orders'&&this.hasFilter)await this.orderHistory()
   if(this.tab==='test'||this.tab==='data'){
    const prior=this.job
    await this.listJobs()
    if(this.job&&active(prior)&&!active(this.job)&&prior.jobId===this.job.jobId)await this.jobDone(this.job)
    this.d.sample=await this.api('sampleInfo')
    if(this.tab==='data')await this.inventory()
   }
   if(!this.gone&&v===this.v)this.paint('update')
  }
  this.lastSync=Date.now()
 }
 leave(){this.gone=true;this.v++;clearTimeout(this.t);this.release()}
 release(){
  if(this.watching){this.api('quoteRelease',{client:this.client}).catch(()=>{});this.watching=false}
 }
 async visit(tab){
  const v=++this.v
  if(this.tab==='board'&&tab!=='board')this.release()
  if(tab==='replay'&&this.tab!==tab||this.tab==='replay'&&tab!==this.tab){
   this.order=initialOrder();this.selectedRound=null;this.roundRows=[];this.roundNext=null
  }
  this.tab=tab;this.sheet='';this.error='';this.confirmation=null
  this.paint('section')
  if(tab==='board'){
   this.stream={};await this.refresh()
   if(this.gone||v!==this.v)return
   await this.charts()
   if(!this.gone&&v===this.v)await this.watch(v)
  }
  if(tab==='orders'){this.hasFilter=false;this.eventFilter={symbol:'',day:'',source:'',orderId:''};await this.refresh()}
  if(tab==='test'||tab==='data'){
   await this.listJobs()
   this.d.sample=await this.api('sampleInfo')
   if(tab==='data')await this.inventory()
  }
  if(tab==='audit'&&!this.selectedRound)await this.audit()
  if(tab==='replay'){this.past=false;this.setReplay(await this.api('replayState'))}
  this.paint('loaded')
 }
 set(key,value){
  const keys=key.split('.'),k=keys.pop()
  const o=keys.reduce((a,b)=>a[b],this)
  o[k]=value
  if(/^(r\.|conditions\.|logic|name|fixed|binding)/.test(key)){this.changed=true;this.trial=null}
  if(key==='policy')this.policyChanged=true
  if(key.startsWith('order.'))this.confirmation=null
 }
 get inReplay(){return this.tab==='replay'}
 get symbol(){return this.inReplay?this.replaySymbol:this.selected}
 get quote(){return this.inReplay?(this.replay.marks||[]).find(x=>x.symbol===this.symbol)||{}:this.instruments[this.selected]||{}}
 get choices(){return this.schema.templates.map(x=>[x.rules.template,x.name]).concat(
  this.d.strategies.filter(d=>d.latest).map(d=>[d.strategyId,d.name+' · v'+d.latest]))}
 get position(){
  const rows=this.inReplay?this.replay.positions:this.d.account.positions
  return (rows||[]).find(x=>x.symbol===this.symbol)||{}
 }
 shown(){
  const g=this.boardGroup,search=this.search.toUpperCase().trim(),group=this.d.groups.find(x=>x.groupId===g)
  let symbols=group?group.members:g==='fav'?this.d.favorites:g==='held'?this.d.account.positions.map(x=>x.symbol):
   [...new Set(['QQQ','AAPL','SPY','NVDA','GLD','510300.SH','MSFT','3033.HK',...this.securities.map(s=>s.symbol)])]
  return symbols.map(s=>this.instruments[s]).filter(s=>s&&(!['stock','etf'].includes(g)||s.kind===g)&&
   (!search||(s.symbol+' '+s.name+' '+s.market).toUpperCase().includes(search)))
 }
 async watch(v){
  const names=this.shown().map(q=>q.symbol),symbol=this.selected,interval=Number(this.period)||1
  this.watching=true
  const snap=await this.api('quoteSnapshot',{client:this.client,symbol,interval,symbols:names})
  if(v!==this.v||this.gone||this.tab!=='board'||snap.symbol!==this.selected||snap.interval!==interval)return
  for(const f of snap.fired||[])this.notify(f.symbol+' '+(f.direction==='above'?'上穿 ':'下穿 ')+f.threshold)
  if(JSON.stringify(snap)!==JSON.stringify(this.stream)){this.stream=snap;this.paint('quote')}
 }
 async charts(){
  const v=this.v
  const names=[...new Set([this.selected,...this.shown().map(q=>q.symbol)])].slice(0,this.grid?4:1)
  const reply=await this.api('labBars',{symbols:names,period:this.period,sample:true})
  if(!this.gone&&v===this.v){this.bars=reply.items;this.paint('chart')}
 }
 async select(symbol){
  const v=++this.v
  this.order=initialOrder();this.confirmation=null;this.sheet='';this.alert.price=''
  if(this.inReplay){this.replaySymbol=symbol;return}
  this.selected=symbol;this.bars=[];this.stream={}
  this.paint('select')
  await this.charts()
  if(!this.gone&&v===this.v)await this.watch(v)
 }
 template(mode){
  const t=this.schema.templates.find(x=>x.rules.template===mode)||this.schema.templates[0]
  this.openRules({name:t.name,rules:copy(t.rules),latest:0,revision:0})
 }
 openRules(s){
  this.edited=s;this.r=copy(s.rules);this.name=s.name;this.conditions=[]
  this.logic=Object.keys(this.r.where)[0]
  const sets=this.r.where[this.logic]
  this.conditions=sets.map(x=>{
   const field=x.field||'close',base=this.schema.fields[field]
   return {field,op:x.op||'gt',ref:x.ref||'',kind:x.ref?'ref':'number',
    value:String(x.valueBp!=null?x.valueBp/100:(x.value||0)*(base[1]==='%'?100:1))}
  })
  this.advanced=sets.some(x=>x.any||x.all)
  this.fixed=(this.r.pool.members||[]).join(', ')
  this.binding=this.r.pool.groupId||'fixed';this.trial=null;this.diffs=[];this.changed=false
  this.grantId=s.latest?s.strategyId:this.r.template
  this.compareBase=Math.max(1,(s.latest||1)-1)
 }
 ruleSet(){
  const r=copy(this.r)
  r.pool=this.binding==='fixed'?{type:'fixed',members:symList(this.fixed)}:{type:'follow',groupId:this.binding}
  if(!this.advanced){
   r.where={[this.logic]:this.conditions.map(c=>{
    const e={field:c.field,op:c.op}
    if(c.kind==='ref')e.ref=c.ref
    else if(this.schema.fields[c.field][1]==='%')e.valueBp=Math.round(definedAmount(c.value)*1e8)/1e6
    else e.value=definedAmount(c.value)
    return e
   })}
  }
  for(const [key,label,unit,scale] of allInputs){
   const [part,k]=key.split('.')
   const v=definedAmount(r[part][k])
   r[part][k]=k==='atrFactor'?String(v):v
  }
  r.schedule.minutes=Number(r.schedule.minutes);r.schedule.interval=Number(r.schedule.interval)
  return r
 }
 changeRule(action,i){
  if(action==='addRule')this.conditions.push({field:'return_20d',op:'gt',value:'0',kind:'number',ref:''})
  else if(action==='dropRule')this.conditions.splice(i,1)
  else{
   const j=i+(action==='ruleUp'?-1:1)
   if(j>=0&&j<this.conditions.length)this.conditions.splice(j,0,this.conditions.splice(i,1)[0])
  }
  this.changed=true;this.trial=null
 }
 choice(id){
  const item=this.d.strategies.find(x=>x.strategyId===id)
  if(item&&item.latest)return {strategyId:id,version:item.latest}
  if(!this.schema.templates.some(x=>x.rules.template===id))throw Error('请先发布策略版本。')
  return {template:id}
 }
 async edit(id,version){
  const s=await this.api('strategyGet',plain({strategyId:id,version}))
  this.openRules(s);this.sheet=''
 }
 async saveDraft(asNew=false){
  const data={name:this.name.trim(),rules:this.ruleSet(),baseRev:asNew?0:this.edited.revision}
  if(!asNew&&this.edited.strategyId)data.strategyId=this.edited.strategyId
  try{
   const s=await this.write('strategyDraftSave',data)
   this.openRules(s);await this.refresh();this.notify(asNew?'已另存草稿':'草稿已保存')
  }catch(e){
   if(data.strategyId&&/另一端|变化/.test(e.message)){
    this.conflict=await this.api('strategyGet',{strategyId:data.strategyId})
    this.sheet='conflict'
   }
   throw e
  }
 }
 async publish(){
  if(!this.edited.strategyId||this.changed)await this.saveDraft()
  const s=await this.write('strategyPublish',{strategyId:this.edited.strategyId,baseRev:this.edited.revision})
  await this.edit(s.strategyId);await this.refresh();this.notify('已发布 v'+s.latest+' · 未改变运行授权')
 }
 async compare(){
  if(!this.edited.latest)throw Error('请先发布第一个版本。')
  const data=await this.api('strategyDiff',{strategyId:this.edited.strategyId,left:+this.compareBase,rules:this.ruleSet()})
  this.diffs=data.changes
  if(!this.diffs.length)this.notify('与所选版本参数一致')
  this.sheet='diff'
 }
 async groupEdit(id){
  this.searchGroup='';this.group=id?copy(this.d.groups.find(x=>x.groupId===id)):{name:'',members:[],revision:0}
  this.sheet='group'
 }
 members(){
  const search=this.searchGroup.trim().toUpperCase(),filtered=this.securities.filter(s=>
   !this.group.members.includes(s.symbol)&&(!search||(s.symbol+' '+s.name).toUpperCase().includes(search)))
  return filtered.slice(0,40)
 }
 async groupSave(del){
  const g=this.group
  const args=plain({groupId:g.groupId,baseRev:g.revision})
  if(!del)Object.assign(args,{members:g.members,name:g.name})
  const next=await this.write(del?'watchGroupDelete':'watchGroupSave',args)
  this.boardGroup=del?'all':next.groupId
  await this.refresh();this.sheet='';this.notify(del?'已删除分组，持仓不变':'分组已同步')
 }

 async write(op,args={},id){return this.api(op,{...args,requestId:id||newId()})}
 scope(){return this.inReplay&&this.replay.active?{sessionId:this.replay.sessionId}:{}}
 async previewOrder(){
  if(!this.online)throw Error('服务已断开，请恢复后重新核对。')
  if(this.inReplay&&!this.replay.active)throw Error('请先启动演练。')
  const args={...this.scope(),symbol:this.symbol,type:this.order.type,side:this.order.side,qty:String(this.order.qty).trim()}
  if(this.order.type==='limit')args.limit=String(this.order.limit).trim()
  this.confirmation=await this.api('orderPreview',args)
  this.confirmId=newId();this.sheet='order'
 }
 async submitOrder(){
  const p=this.confirmation
  if(!p||p.symbol!==this.symbol)throw Error('预览无效，请重新核对。')
  const result=await this.write('orderSubmit',{...this.scope(),previewId:p.previewId,accountRev:p.accountRev},this.confirmId)
  this.order=initialOrder();this.confirmation=null;this.sheet=''
  await this.afterOrder()
  this.notify(result.status+' · '+result.symbol)
 }
 async afterOrder(){
  if(this.inReplay)this.setReplay(await this.api('replayState',this.scope()))
  else{await this.refresh();if(this.tab==='orders'&&this.hasFilter)await this.orderHistory()}
 }
 async orderHistory(more=false){
  if(!['orders','fills'].includes(this.historySection))return
  const filters=plain({...this.eventFilter,symbol:this.eventFilter.symbol.toUpperCase().trim()})
  const page=await this.api(this.historySection==='orders'?'orderList':'fillList',{...filters,...(more?{before:this.hasMore}:{})})
  this.events=more?this.events.concat(page.items):page.items;this.hasFilter=true;this.hasMore=page.before
 }
 get orderRows(){
  if(this.inReplay)return this.replay.orders||[]
  if(this.tab==='orders'&&this.hasFilter)return this.events
  return this.d[this.historySection]||[]
 }
 async cancel(id){
  const o=[...this.orderRows,...(this.d.orders||[])].find(x=>x.orderId===id)
  if(!o)throw Error('委托已更新，请刷新。')
  const result=await this.write('orderCancel',{...this.scope(),orderId:o.orderId,orderRev:o.orderRev})
  this.sheet='';await this.afterOrder();this.notify('已撤未成交部分 · '+result.symbol)
 }
 async previewGrant(){
  this.grant=await this.api('autoPreview',{choice:this.choice(this.grantId),policy:this.policy})
  this.confirmId=newId();this.sheet='grant'
 }
 async applyGrant(){
  const result=await this.write('autoApply',{previewId:this.grant.previewId},this.confirmId)
  this.sheet='';this.policyChanged=false;this.auto=result.auto
  await this.refresh();this.notify('已确认授权 · '+getName(policies,result.auto.policy))
 }
 async stop(){
  let info
  try{
   info=await this.write('autoStop')
   if(!info?.acknowledged||info.auto?.enabled!==false)throw Error('未获停机回执')
  }catch(e){this.stopUnknown=true;throw Error('关闭未确认，重连后请核对授权状态。')}
  this.auto=info.auto;this.stopUnknown=false;this.sheet='';this.notify('已关闭自动交易，手动委托和持仓保留')
  await this.refresh()
 }
 async audit(more=false){
  const filters=plain({...this.auditFilter})
  if(filters.version)filters.version=Number(filters.version)
  if(filters.symbol)filters.symbol=filters.symbol.trim().toUpperCase()
  this.auditCandidate=Boolean(filters.symbol||filters.result)
  const r=await this.api(this.auditCandidate?'candidateList':'decisionList',
   {...filters,...(more?{cursor:this.auditNext}:{}),limit:40})
  this.auditRows=more?this.auditRows.concat(r.items):r.items;this.auditNext=r.cursor;this.auditOffset=more?this.auditRows.length:0
  this.selectedRound=null
 }
 async round(id,more=false){
  const base=this.inReplay?this.scope():{}
  if(!more)this.selectedRound=await this.api('decisionGet',{...base,decisionId:id})
  const page=await this.api('candidateList',{...base,decisionId:id,limit:50,...(more?{cursor:this.roundNext}:{})})
  this.roundRows=more?this.roundRows.concat(page.items):page.items
  this.roundNext=page.cursor
  if(this.inReplay)this.sheet='round'
 }
 async inventory(){
  const out=await this.api('marketInventory',{})
  this.archives=out.items
 }
 async listJobs(){
  const rows=await this.api('jobList')
  this.jobs=rows.items
  this.job=this.jobs.find(j=>active(j))||this.jobs.find(j=>j.jobId===this.job?.jobId)||this.jobs[0]||null
 }
 async startJob(op,args){
  this.job=await this.write(op,args)
  this.jobs=[this.job,...this.jobs.filter(x=>x.jobId!==this.job.jobId)]
  this.paint('job')
 }
 async jobDone(j){
  this.jobs=this.jobs.map(k=>k.jobId===j.jobId?j:k)
  if(j.status==='done'&&j.type==='researchStart')await this.reportOpen(j.jobId)
  if(j.status==='done'&&j.type==='samplePrepare'){
   this.d.sample=await this.api('sampleInfo');this.notify('已核验两个完整交易日')
  }
  if(j.type==='marketSync'){
   await this.inventory()
   this.d.ranges=await this.api('researchRanges')
  }
 }
 get historyChoices(){return this.archivedChoices?[['archived','报告原策略与名单']]:[]}
 async reportOpen(id,restoreInputs=false){
  this.report=await this.api('researchReport',{jobId:id})
  this.reportId=id;this.reportIndex=0;this.reportSection='trades'
  if(restoreInputs){
   const r=this.report
   this.archivedChoices=r.results.map(z=>({rules:{...z.definition.rules,pool:{type:'fixed',members:z.definition.pool.members}}}))
   Object.assign(this.test,{period:r.period,capital:String(r.capital||r.results[0].metrics.capital),
    start:r.start,end:r.end,cadence:r.cadence,scope:'archived',symbols:(r.requestedSymbols||[]).join(', '),
    sample:r.sample,minutes:String(r.minutes||15),benchmark:r.benchmark,participation:String(r.cost.participationBp/100)})
  }
  await this.reportRead()
 }
 async reportRead(offset=0,section=this.reportSection,decision){
  const r=await this.api('researchReport',plain({jobId:this.reportId,index:+this.reportIndex,section,offset,decision,limit:50}))
  if(section==='candidates'){
   this.reportCandidates=offset?(this.reportCandidates||[]).concat(r.items):r.items
   this.reportCandidateNext=r.next;this.reportDecision=decision;this.sheet='reportCandidates'
  }else{
   this.lines=offset?this.lines.concat(r.items):r.items
   this.reportNext=r.next;this.reportSection=section
  }
 }
 testExample(mode){
  if(mode==='daily'){
   Object.assign(this.test,{period:'1d',sample:false,scope:this.d.ranges.missingDaily?.length?'us':'all',symbols:'',start:this.d.ranges.start||'',end:this.d.ranges.end||''})
  }else{
   const s=this.d.sample
   if(!s.ready)throw Error('请在行情数据页先准备真实样本。')
   Object.assign(this.test,{period:'1m',start:s.start,end:s.end,scope:'simple',symbols:s.symbols.join(', '),sample:true})
  }
 }
 testParams(){
  const p=this.test
  let choices
  if(p.scope==='all'||p.scope==='us')choices=this.schema.templates.filter(t=>p.scope==='all'||t.rules.template!=='global').map(t=>({template:t.rules.template}))
  else if(p.scope==='current')choices=[{rules:this.ruleSet()}]
  else if(p.scope==='simple')choices=sampleChoices
  else if(p.scope==='archived'&&this.archivedChoices)choices=this.archivedChoices
  else choices=[this.choice(p.scope)]
  return {period:p.period,start:p.start,end:p.end,choices,symbols:symList(p.symbols),cadence:p.cadence,
    capital:definedAmount(p.capital),minutes:+p.minutes,benchmark:p.benchmark.trim().toUpperCase(),
    participationBp:Math.round(definedAmount(p.participation)*100),sample:p.sample===true,
    ...(p.sample?{sampleId:this.d.sample.sampleId}:{})}
 }
 async upload(file,read){
  const u=await this.api('importStart',{name:file.name,size:file.size})
  this.uploadId=u.uploadId;this.uploadPercent=0;this.importPreview=null
  for(let i=0;i<file.size;){
   const value=await read(i,Math.min(i+u.chunkBytes,file.size))
   if(this.gone)return
   const r=await this.api('importChunk',{uploadId:this.uploadId,offset:i,data:value})
   i=r.offset;this.uploadPercent=Math.round(i/file.size*100);this.paint('progress')
  }
  this.uploadName=file.name;await this.verifyFile()
 }
 async verifyFile(){
  const {replace,...params}=this.importSpec
  this.importPreview=await this.api('importPreview',{...params,uploadId:this.uploadId})
  this.sheet='file'
 }
 async commitFile(){
  await this.api('importCommit',{uploadId:this.uploadId,previewId:this.importPreview.previewId,replace:this.importSpec.replace===true})
  this.sheet='';this.importPreview=null;this.uploadId='';this.uploadName='';this.notify('已发布行情版本')
  await this.inventory()
 }
 setReplay(r){
  if(this.replay.sessionId!==r.sessionId){this.order=initialOrder();this.sheet='';this.past=false;this.replaySymbol='QQQ'}
  this.replay=r
  if(r.active&&!r.symbols.includes(this.replaySymbol))this.replaySymbol=r.symbols[0]
 }
 async openReplay(source){
  const options={source,scenario:this.scenario,choice:this.choice(this.replayChoice)}
  if(source==='history'&&this.replayInputs?.report){
   delete options.choice
   options.report=this.replayInputs.report
  }else if(source==='history'){
   const p=this.replayInputs||this.d.sample
   if(!p.ready&&!this.replayInputs)throw Error('请先准备历史分钟样本，或从分钟回测选择回放。')
   Object.assign(options,{symbols:p.symbols,sample:p.sample!==false,start:p.start,end:p.end})
   if(options.sample)options.sampleId=this.d.sample.sampleId
  }
  if(this.replay.active){
   const current=this.past?await this.api('replayState'):this.replay
   options.previousId=current.sessionId;options.baseRev=current.revision
  }
  this.setReplay(await this.write('replayStart',options))
  this.replayInputs=null;this.order={...initialOrder(),...source==='builtin'?{qty:'4',limit:'50'}:{}}
 }
 async control(action,extra={}){
  const {sessionId,revision}=this.replay
  this.setReplay(await this.write('replayControl',{sessionId,baseRev:revision,action,...extra}))
 }
 async playHistory(day){
  const r=this.report
  if(r.period!=='1m')throw Error('请选择分钟报告。')
  this.replayInputs={start:day||r.start,end:day||r.end,symbols:r.symbols,sample:r.sample,
   name:r.results[this.reportIndex].name,report:{jobId:this.reportId,index:this.reportIndex,day:day||''}}
  this.replayChoice=r.results[this.reportIndex].definition.rules.template
  await this.visit('replay');this.sheet='startHistory'
 }
 async run(action,value='',extra){
  const navigate=['select','period','tab']
  const pending=this.busy
  if(pending&&navigate.includes(action)&&navigate.includes(this.running)){
   this.queued=[action,value,extra]
   this.v++
   this.bars=[];this.stream={};this.order=initialOrder();this.confirmation=null
   this.paint('select')
   return
  }
  if(pending&&action!=='dismiss'&&action!=='stop'&&action!=='close')return
  if(!pending)this.running=action
  this.error='';this.busy=true
  this.paint('busy')
  try{await this.dispatch(action,value,extra)}
  catch(e){this.fail(e)}
  finally{
   if(!pending){
    this.busy=false;this.running=''
    const next=this.queued;this.queued=null
    if(!this.gone&&next)await this.run(...next)
   }
   if(!this.gone)this.paint('done')
  }
 }

 async dispatch(action,value,extra){
  const i=Number(value),order=this.order
  switch(action){
   case 'tab':return this.visit(value)
   case 'sync':
    if(!this.ready)return this.boot(this.tab)
    await this.refresh(true);return this.visit(this.tab)
   case 'dismiss':this.error='';return
   case 'close':if(this.sheet==='startHistory')this.replayInputs=null;this.sheet='';this.confirmation=null;return
   case 'sheet':this.sheet=value;return
   case 'select':return this.select(value)
   case 'change':this.set(value,extra);return
   case 'groupFilter':this.boardGroup=value;this.search='';return
   case 'period':{
    const v=++this.v;this.period=value;this.stream={};this.bars=[];this.paint('chart')
    await this.charts()
    if(!this.gone&&v===this.v)await this.watch(v)
    return
   }
   case 'grid':this.grid=!this.grid;return this.charts()
   case 'star':{
    const s=value||this.selected
    const reply=await this.api('favorite',{symbol:s,selected:!this.d.favorites.includes(s)})
    this.d.favorites=reply.favorites;return
   }
   case 'find':{
    const s=this.search.toUpperCase().trim()
    if(!this.instruments[s]){await this.api('paperFind',{symbol:s});await this.refresh(true)}
    this.boardGroup='all';this.search='';return this.select(s)
   }
   case 'editGroup':return this.groupEdit(value)
   case 'saveGroup':return this.groupSave(false)
   case 'deleteGroup':return this.groupSave(true)
   case 'groupAdd':if(!this.group.members.includes(value))this.group.members.push(value);return
   case 'groupRemove':this.group.members.splice(i,1);return
   case 'groupUp':case 'groupDown':{
    const j=i+(action==='groupUp'?-1:1),a=this.group.members
    if(j>=0&&j<a.length)a.splice(j,0,a.splice(i,1)[0]);return
   }
   case 'alertSave':case 'alertDelete':{
    const resp=await this.write(action,action==='alertSave'?{symbol:this.selected,...this.alert}:{id:value})
    this.d.alerts=resp.items;this.alert.price='';return
   }
   case 'claim':await this.api('paperClaim');return this.refresh()
   case 'buy':case 'sell':order.side=action;return
   case 'limit':case 'market':order.type=action;return
   case 'previewOrder':return this.previewOrder()
   case 'submitOrder':return this.submitOrder()
   case 'cancel':return this.cancel(value)
   case 'orderSection':this.historySection=value;this.hasFilter=false;this.events=[];this.hasMore=false;return
   case 'orderHistory':return this.orderHistory(value==='more')
   case 'orderDetail':this.orderDetail=(await this.api('orderList',{...this.scope(),orderId:value})).items[0];this.sheet='orderDetail';return
   case 'trade':await this.visit('board');if(value)await this.select(value);this.sheet='trade';return
   case 'template':return this.template(value)
   case 'edit':return this.edit(value)
   case 'historyVersion':{
    const s=await this.api('strategyGet',{strategyId:this.edited.strategyId,version:i})
    this.openRules({...s,strategyId:'',revision:0,latest:0,name:s.name+' · v'+i+' 副本'});this.changed=true;return
   }
   case 'bind':this.binding=value;this.changed=true;this.trial=null;return
   case 'freeze':{
    const g=this.d.groups.find(x=>x.groupId===value)
    if(!g)throw Error('请选择有效分组。')
    this.fixed=g.members.join(', ');this.binding='fixed';this.changed=true;this.trial=null;return
   }
   case 'addRule':case 'dropRule':case 'ruleUp':case 'ruleDown':return this.changeRule(action,i)
   case 'preview':this.trial=await this.api('strategyPreview',{rules:this.ruleSet()});this.editorStep='results';return
   case 'save':return this.saveDraft()
   case 'copy':this.sheet='';return this.saveDraft(true)
   case 'publish':return this.publish()
   case 'compare':return this.compare()
   case 'reloadDraft':return this.edit(this.edited.strategyId)
   case 'autoSettings':
    this.grantId=value||this.auto.strategyId||this.grantId||'etf'
    this.sheet='autoSettings';return
   case 'previewGrant':return this.previewGrant()
   case 'applyGrant':return this.applyGrant()
   case 'stop':return this.stop()
   case 'audit':return this.audit(value==='more')
   case 'round':return this.round(value)
   case 'openRound':await this.visit('audit');return this.round(value)
   case 'roundMore':return this.round(this.selectedRound.decision.id,true)
   case 'auditBack':this.selectedRound=null;return
   case 'candidate':{
    const rows=({audit:this.roundRows,trial:this.trial?.candidates,report:this.reportCandidates})[value.split(':')[0]]
    this.priorSheet=this.sheet;this.detail=rows[Number(value.split(':')[1])];this.sheet='candidate';return
   }
   case 'priorSheet':this.sheet=this.priorSheet||'';return
   case 'testExample':return this.testExample(value)
   case 'testDraft':this.test.scope='current';return this.visit('test')
   case 'testRange':{
    const d=new Date(this.test.end+'T00:00:00Z')
    if(!Number.isFinite(d.getTime()))throw Error('请先设置结束日。')
    d.setUTCFullYear(d.getUTCFullYear()-i);this.test.start=d.toISOString().slice(0,10);return
   }
   case 'researchStart':case 'researchCheck':return this.startJob(action,this.testParams())
   case 'samplePrepare':return this.startJob(action,{})
   case 'dailySetup':{
    const d=this.d.ranges,start=new Date(d.start+'T00:00:00Z')
    start.setUTCDate(start.getUTCDate()-170)
    Object.assign(this.syncSpec,{symbols:(d.missingDaily||[]).join(', '),period:'1d',source:'free',replace:false,
       start:start.toISOString().slice(0,10),end:d.end})
    return this.visit('data')
   }
   case 'marketSync':{
    const {symbols,period,...params}=this.syncSpec
    return this.startJob(action,{...params,symbols:symList(symbols),periods:period==='both'?['1d','1m']:[period]})
   }
   case 'jobCancel':this.job=await this.write('jobCancel',{jobId:value||this.job.jobId});return
   case 'jobRetry':return this.startJob('jobRetry',{jobId:value||this.job.jobId})
   case 'job':{
    this.job=await this.api('jobStatus',{jobId:value})
    this.jobs=this.jobs.map(j=>j.jobId===value?this.job:j)
    if(this.job.status==='done'&&this.job.type==='researchStart'){
     if(this.tab!=='test')await this.visit('test')
     return this.reportOpen(value,true)
    }
    return
   }
   case 'reportIndex':this.reportIndex=i;return this.reportRead()
   case 'reportSection':return this.reportRead(0,value)
   case 'reportMore':return this.reportRead(this.reportNext)
   case 'reportDetails':return this.reportRead(0,'candidates',i)
   case 'candidateMore':return this.reportRead(this.reportCandidateNext,'candidates',this.reportDecision)
   case 'upload':return this.upload(value,extra)
   case 'verifyFile':return this.verifyFile()
   case 'commitFile':return this.commitFile()
   case 'playHistory':return this.playHistory(value)
   case 'start':this.sheet='';return this.openReplay(value)
   case 'play':case 'pause':return this.control(action)
   case 'speed':return this.control('speed',{speed:i})
   case 'step':return this.control('step',{count:i||1})
   case 'replayAuto':this.sheet='';return this.control('auto',{mode:value,policy:this.replayPolicy||this.replay.policy})
   case 'sessions':this.sessions=(await this.api('replayList')).items;this.sheet='sessions';return
   case 'past':this.setReplay(await this.api('replayState',{sessionId:value}));this.past=true;this.sheet='';return
   case 'current':this.past=false;this.setReplay(await this.api('replayState'));return
   default:throw Error('当前操作不可用，请刷新。')
  }
 }
}
module.exports={Workbench,pages,periods,policies,methods,cadences,comparisons,allInputs,jobNames,jobStates,sections,active,
 num,money,percent,sign,symList,vmGet,getName,fieldTitle,shapeDiff,previewList,trialLabel}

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
"pages/lab/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),chart=require('../../utils/chart')
const {Workbench,pages,getName,vmGet,num}=require('../../utils/workbench')
const {render}=require('./views')
const jump=(scrollTop=0)=>wx.pageScrollTo({scrollTop,duration:0})
const stamp=v=>typeof v==='number'?new Date(v*1000).toISOString().slice(0,19).replace('T',' '):String(v).replace('T',' ')
function trace(ctx,w,h,rows,cross){
 const {line,label,trace}=chart.tools(ctx)
 const values=rows.map(x=>x[1]),hi=Math.max(...values),lo=Math.min(...values),gap=hi-lo||1
 const x=i=>8+i*(w-16)/Math.max(rows.length-1,1),y=v=>hi===lo?h/2:18+(h-51)*(hi-v)/gap
 for(let j=0;j<4;j++){
  const value=hi-gap*j/3
  if(hi===lo&&j)continue
  line(8,y(value),w-8,y(value),'#30394a')
  label(num(value,3),8,y(value)-7,'#a8b1c1')
 }
 const dots=values.map((v,i)=>[x(i),y(v)])
 trace(dots,'#548dff',1.6,h-24)
 const i=u.finite(cross)?u.cap(Math.round((cross-8)/(w-16)*(rows.length-1)),0,rows.length-1):rows.length-1
 if(u.finite(cross))line(x(i),4,x(i),h-22,'#b7c7da',1,[3,3])
 ctx.fillStyle='#8ab4ff';ctx.beginPath();ctx.arc(x(i),y(values[i]),3,0,Math.PI*2);ctx.fill()
 label(stamp(rows[0][0]).slice(11),8,h-9,'#a8b1c1')
 label(stamp(rows[rows.length-1][0]).slice(11),w-8,h-9,'#a8b1c1','right')
 return rows[i]
}
function clear(){
 return {blocks:[],actions:[],tab:'',sheet:'',ready:false,error:'',online:true,picking:false,busy:false,caption:'量化工作台',indication:''}
}
Page({
 data:{...u.flags(),...clear(),tabs:pages},
 onLoad(opts){this.opts=opts||{};this.scroll=0;this.memo={}},
 onShow(){
  this._hidden=false
  const workspace=net.app().workspace||0
  if(this.space!==workspace||!this.m){
   this.m?.leave();this.space=workspace;this.picker=null;this.memo={}
   this.setData({...u.flags(),...clear()})
   const m=new Workbench((op,args)=>net.request(op,args),kind=>{if(this.m===m)this.paint(kind)},msg=>{if(!this._hidden)net.notice(msg)})
   this.m=m
   m.boot(this.opts.tab,this.opts.symbol)
  }else{
   this.m.activeTimers=true;this.m.timer()
   if(this.m.ready)this.m.poll().catch(e=>this.m.fail(e))
   this.paint('show')
  }
 },
 onHide(){if(this.m){this.m.activeTimers=false;this.m.release()}net.stop(this)},
 onUnload(){this.m?.leave();net.stop(this)},
 onPullDownRefresh(){this.m.run('sync').finally(()=>wx.stopPullDownRefresh())},
 onPageScroll(e){this.scroll=e.scrollTop},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 paint(kind){
  const m=this.m
  if(this._hidden||!m||m.gone||this.picker)return
  if(kind==='busy'){this.setData({busy:true});return}
  const view=render(m)
  this.view=view
  const caption=m.sheet?(view.blocks[0]?.title||'详情'):getName(pages,m.tab)
  if(m.sheet&&view.blocks.length&&view.blocks[0].title===caption&&caption.length<=8)view.blocks[0].title=''
  const key=m.tab+(m.sheet?'/'+m.sheet:m.tab==='editor'?'/'+m.editorStep:m.tab==='audit'&&m.selectedRound?'/decision':'')
  const change=this.last!==key
  if(change){
   if(this.last)this.memo[this.last]=this.scroll
   this.last=key
  }
  const data={blocks:view.blocks,actions:view.actions,picking:false,busy:m.busy,tab:m.tab,sheet:m.sheet,
   error:m.error||'',caption,ready:m.ready,online:m.online,local:!!net.profile()?.local}
  this.setData(data,()=>{
   if(change)jump(!m.sheet&&kind!=='section'?this.memo[key]||0:0)
   if(kind==='select')jump()
   this.draw()
  })
 },
 draw(id,cross){
  if(!this.view||this._hidden||this.picker)return
  const view=this.view
  for(const [key,s] of Object.entries(view.charts)){
   if(id&&key!==id&&!this.m.grid)continue
   chart.canvas(this,key,(ctx,w,h)=>{
    if(this.view!==view||this._hidden)return
    if(!s.rows.length){chart.tools(ctx).label('暂无对应周期行情',w/2,h/2,'#909bb0','center');return}
    let hit
    if(s.kind==='nav')hit=chart.curve(ctx,w,h,s.rows,this.data.red,cross)
    else if(s.kind==='line')hit=trace(ctx,w,h,s.rows,cross)
    else {
     const bars=s.rows.slice(-Math.max(24,Math.floor(w/4))).map(x=>[stamp(x[0]),...x.slice(1)])
     hit=chart.draw(ctx,w,h,{bars,red:this.data.red,market:s.market,kind:'candle',maLines:chart.averages(bars),cross})?.row
    }
    if(id===key&&hit&&u.finite(cross)){
     const text=stamp(hit[0])+(hit.length>4?' 开 '+num(hit[1],3)+' 高 '+num(hit[2],3)+' 低 '+num(hit[3],3)+' 收 '+num(hit[4],3):' · '+num(hit[1],4))
     this.setData({indication:text})
    }
   })
  }
 },
 cross(e){const x=e.touches?.[0]?.x??e.detail?.x;if(u.finite(x))this.draw(e.currentTarget.dataset.id,x)},
 release(){this.setData({indication:''});this.draw()},
 back(){
  if(this.picker){this.endPick();return}
  const m=this.m
  if(m.sheet)m.run(m.sheet==='candidate'?'priorSheet':'close')
  else if(m.selectedRound&&m.tab==='audit')m.run('auditBack')
  else u.back()
 },
 pick(e){
  const {i,j}=e.currentTarget.dataset
  const r=this.view.blocks[i].rows[j]
  this.picker=r;this.beforePick=this.scroll
  this.setData({picking:true,caption:r.title,options:r.options.map((x,index)=>({title:x[1],index,active:String(vmGet(this.m,r.key))===String(x[0])}))},()=>jump())
 },
 endPick(){
  this.picker=null;this.paint('choice');jump(this.beforePick||0)
 },
 entry(e){
  const {key,scale}=e.currentTarget.dataset
  let value=e.detail.value
  if(key.startsWith('r.')&&value!=='')value=Math.round(+value*+scale*1e6)/1e6
  this.m.set(key,value)
  if(['search','searchGroup','order.limit','order.qty'].includes(key))this.paint('entry')
 },
 async command(e){
  const m=this.m,{op,v,disabled}=e.currentTarget.dataset
  if(!op||disabled||!m)return
  if(op==='choose'){
   const r=this.picker
   if(!r)return
   m.set(r.key,r.options[+v][0])
   if(r.key==='boardGroup')m.search=''
   this.endPick()
   if(r.key==='boardGroup'&&m.grid)await m.charts().catch(e=>m.fail(e))
   return
  }
  if(op==='toggle'){m.set(v,!vmGet(m,v));this.paint('choice');return}
  if(op==='editorStep'){m.editorStep=v;this.paint('choice');return}
  if(op==='resolution'){m.test.period=v;if(v==='1d')m.test.sample=false;this.paint('choice');return}
  if(op==='template')m.sheet=''
  if(op==='applyFilter'||op==='clearFilter'){
   if(op==='clearFilter')m.eventFilter={day:'',symbol:'',source:'',orderId:''}
   m.sheet='';await m.run('orderHistory');return
  }
  if(op==='tab'&&v===m.tab&&!m.sheet)return jump()
  await m.run(op==='way'?v:op,v??'')
  if(m.error)jump()
 }
})

},
"pages/lab/views":function(module,exports,require){
/* Presentation model for native WXML rows. All rules and mutations use the shared workbench. */
const {pages,periods,policies,methods,cadences,comparisons,allInputs,jobNames,jobStates,sections,active,
 num,money,percent,sign,symList,vmGet,getName,fieldTitle,shapeDiff,previewList}=require('../../utils/workbench')
const a=(op,title,v='',tone='',disabled=false)=>({op,title,v,tone,disabled})
const buttons=(...items)=>({kind:'actions',items:items.filter(Boolean)})
const row=(title,value='',note='',tone='',op='',v='')=>({kind:'pair',title,value,note,tone,op,v})
const note=(value,tone='')=>({kind:'note',value,tone})
const card=(title,...rows)=>({title,rows:rows.flat().filter(Boolean)})
const metrics=(...items)=>({kind:'metrics',items})
const field=(key,title,value,placeholder='',type='text',scale=1)=>({kind:'field',key,title,value:String(value??''),placeholder,type,scale})
const pick=(key,title,value,options)=>({kind:'pick',key,title,value:getName(options,value)||'选择',options})
const toggle=(key,title,value)=>({kind:'toggle',key,title,value:!!value})
const seg=(op,items,on)=>({kind:'seg',items:items.map(([v,title])=>({op,title,v,tone:String(v)===String(on)?'selected':''}))})
const chart=(id,currency,title)=>({kind:'chart',id,currency,title})
const stamp=s=>String(s||'—').replace('T',' ').slice(0,19)
const utc=s=>new Date(s*1000).toISOString().slice(0,19).replace('T',' ')
const short=s=>String(s||'—').slice(0,9)
const side=s=>s==='buy'?'买入':'卖出'
const title=(key,list)=>getName(list,key)
const info=x=>x==null?'依据不足':typeof x==='number'?String(+x.toFixed(6)):String(x)
const status=x=>x.state==='open'||x.state==='partial'
const version=s=>s.version?'v'+s.version:'模板'
const C=()=>({blocks:[],actions:[],charts:{}})
const add=(c,...els)=>{c.blocks.push(...els.filter(Boolean))}
function positions(rows){return rows.length?rows.map(s=>row(s.symbol+' · '+s.qty+' 股',money(s.marketValue),'可卖 '+(s.availableQty??s.qty)+' · 均价 '+money(s.avg,4)+' · 持仓盈亏 '+money(s.pnl,4),sign(s.pnl))):note('暂无持仓。')}
function trades(rows){return rows.length?rows.map(f=>row(f.symbol+' · '+side(f.side)+' '+f.qty,money(f.price,4),
 stamp(f.quoteAt||f.day)+' · '+f.origin+' · 费用 '+money(f.fee,6)+' · 滑点 '+money(f.slip,6),
 f.side==='buy'?'pos':'neg','orderDetail',f.orderId)):note('暂无成交。')}
function pending(rows){
 return rows.length?rows.map(o=>[
  row(o.symbol+' · '+side(o.side)+' '+o.qty,o.status,(o.type==='limit'?o.limit+' '+o.currency:'市价')+' · 成交 '+o.filledQty+' / 剩余 '+o.remaining/1000,
    status(o)?'warm':'','orderDetail',o.orderId),
  status(o)&&buttons(a('orderDetail','详情',o.orderId),a('cancel','撤余量',o.orderId,'risk'))
 ]).flat().filter(Boolean):note('暂无委托。确认模拟下单后，可在这里撤销未成交部分。')
}
function candidates(rows,source){
 return rows?.length?rows.map((x,i)=>row(x.symbol+(x.rank?' · 第 '+x.rank+' 名':''),x.result,
  (x.weight?'目标 '+percent(x.weight)+' · ':'')+(x.reason||'')+(x.execution?' · '+x.execution:''),x.weight?'pos':'','candidate',source+':'+i)):note('本轮只有持仓检查，没有选股。')
}
function funds(m){
 const r=m.replay,d=m.d.account
 if(m.inReplay)return card('独立演练账户 · USD',metrics(['净值',money(r.nav)],['可用资金',money(r.availableUsdMicros/1e6,6)],
  ['冻结',money(r.reservedUsdMicros/1e6,6)],['累计费用',money(r.fees,6)]))
 if(!d.active)return card('美元模拟账户',note('每人一次，两个终端共用一个账户。'),buttons(a('claim','领取 $1,000','','primary')))
 return card('日常模拟账户 · USD',metrics(['总资产',money(d.equity)],['可用资金',money(d.available,4)],
  ['委托冻结',money(d.reserved,4)],['累计盈亏',money(d.profit),sign(d.profit)]))
}
function order(m,c){
 const q=m.quote,o=m.order,r=m.replay,p=m.position,buy=o.side==='buy',a1=m.d.account
 const frozen=(r.orders||[]).filter(x=>x.symbol===m.symbol).reduce((s,x)=>s+(x.frozenQty||0),0)
 const value=buy?money(m.inReplay?r.availableUsdMicros/1e6:a1.available,6):num(m.inReplay?Math.max(0,(p.qty||0)-frozen):p.availableQty||0,3)
 const px=o.type==='limit'?+o.limit:q.local,total=px*o.qty*q.rate*(o.type==='market'?(buy?1.0015:.9985):1)
 const valid=m.inReplay?r.active&&!r.readonly&&r.connected:a1.active
 add(c,card((m.inReplay?'演练委托':'模拟下单')+' · '+m.symbol,
  seg('way',[['buy','买入'],['sell','卖出']],o.side),seg('way',[['limit','限价 · DAY'],['market','市价']],o.type),
  row(buy?'可用美元':'可卖份额',value,'参考 '+num(q.local,4)+' '+(q.currency||'')+' · '+stamp(q.quoteAt||q.day)),
  o.type==='limit'&&field('order.limit','原币限价',o.limit,'输入价格','digit'),
  field('order.qty','股数 / 份额',o.qty,'最小 '+(q.step||1)/1000,'digit'),
  row(buy?'预计占用':'预计到账',total?money(total*(buy?1.0008:.9992),4):'—','费用 0.08% · 滑点 0.15%'),
  note(m.inReplay?'使用下一有效事件模拟成交。':o.type==='limit'?'需要有效的 OpenD 实时报价才能撮合。':'以预览中所示的报价来源模拟成交。')))
 c.actions=[a('close','返回'),a('previewOrder','预览'+(buy?'买入':'卖出'),'',buy?'buy':'sell',!valid||!q.price||!m.online)]
}
function board(m,c){
 const q=m.quote,s=m.stream,live=s.quotes?.[m.symbol],valid=s.valid?.[m.symbol]?.fresh
 const g=m.d.groups.find(x=>x.groupId===m.boardGroup)
 const rows=m.shown()
 add(c,card('',{kind:'quote',title:q.symbol,value:num(live?.last??q.local,q.market==='US'?2:3),
  caption:q.name,move:percent(live?.delta??q.move),tone:sign(live?.delta??q.move),star:m.d.favorites.includes(m.symbol)},
  note([q.market,q.currency,live?(valid?'OpenD 实时':'OpenD 参考')+' '+live.time:q.source+' '+(q.day||'待同步')].join(' · ')),
  seg('period',periods,m.period),{kind:'charts',grid:m.grid,items:m.bars.map((b,i)=>{
    const id='price'+i,realtime=!m.grid&&s.symbol===m.symbol&&s.connected&&m.period!=='1d'
    const points=m.period==='line'&&realtime?s.points:[]
    const bars=m.period!=='line'&&realtime&&s.bars?.length?s.bars:b.bars
    const onAir=points?.length||bars===s.bars
    const place=({'Asia/Shanghai':'上海','America/New_York':'纽约','Asia/Hong_Kong':'香港'})[b.zone]||''
    const source=(onAir?'富途 OpenD':b.source)+(m.period==='1d'?'':(' · '+place+(m.grid||onAir?'':' '+(b.day||''))))
    const local=onAir?bars:bars.map((x,k)=>b.localTimes?.[k]?[b.localTimes[k],...x.slice(1)]:x)
    c.charts[id]={kind:m.period==='line'?'line':'candles',market:m.instruments[b.symbol]?.market,rows:points?.length?points.map(x=>[x[0],x[1]]):local.map(x=>m.period==='line'?[x[0],x[4]]:x)}
    return {id,symbol:b.symbol,source,ready:!!c.charts[id].rows?.length}
   })},buttons(a('grid',m.grid?'单图':'四图同列'),a('sheet','价格提醒','alerts'),a('sheet','五档逐笔','book')),
   note((s.detail||'检查 OpenD')+(s.unsubscribed?.length?' · '+s.unsubscribed.length+' 只未覆盖':''),s.connected?'':'warm')),
   card('自选分组',pick('boardGroup','当前分组',m.boardGroup,[['all','全部证券'],['fav','我的星标'],['held','持仓'],['stock','美股个股'],['etf','ETF'],...m.d.groups.map(g=>[g.groupId,g.name])]),
    field('search','查找证券',m.search,'代码或名称'),
    buttons(a('editGroup','新建分组'),g&&a('editGroup','编辑分组',g.groupId),m.search&&a('find','验证美股代码')),
    rows.slice(0,45).map(z=>row(z.symbol+' · '+z.market,num(s.quotes?.[z.symbol]?.last??z.local,z.market==='US'?2:3),
      z.name+' · '+z.currency+' · '+percent(z.move),sign(z.move),'select',z.symbol)),rows.length>45&&note('显示前 45 只，可按代码或名称精确搜索。')))
 c.actions=[a('sheet','自选','selectSecurity'),a('tab','委托','orders'),a('sheet','模拟下单','trade','primary')]
}
function account(m,c){
 const x=m.d.account,o=m.auto,tab=m.historySection,f=m.eventFilter
 add(c,funds(m),card('自动交易 · '+(m.stopUnknown?'关闭未确认':o.enabled?'已授权':'已关闭'),
   row(o.title||'未选择',o.version?'v'+o.version:o.enabled?'模板':'',o.message,o.enabled?'pos':''),
   o.enabled&&row(getName(policies,o.policy),o.execution==='live'?o.minutes+' 分钟':o.interval+' 交易日',
      '授权代次 '+o.epoch+' · '+stamp(o.updated)+(o.retryAt?' · 重试 '+stamp(o.retryAt):'')),
   buttons(a('autoSettings','授权设置',o.strategyId||'etf'),o.enabled&&a('stop','关闭自动交易','','risk'))))
 const records=tab==='orders'?pending(m.orderRows):tab==='fills'?trades(m.orderRows):tab==='positions'?positions(x.positions):
  [row('已实现 / 未实现',money(x.realized,4)+' / '+money(x.unrealized,4)),row('账本差额',(m.d.pnl.differenceMicros??'—')+' 微美元'),
   ...(m.d.pnl.items||[]).map(t=>row(t.name,money(t.realized,6),'其中汇兑 '+(t.fxMissing?'依据不足':money(t.fx,6))+' · 费用 '+money(t.fees,6)+' · 滑点 '+money(t.slip,6))),
   note('按卖出执行来源归因。汇兑按卖出时汇率重估原币买入金额，已计入盈亏。成交价已含滑点。'),
   ...(x.curve||[]).slice(-30).reverse().map(t=>row(t[0]+' 净值',money(t[1],6)))]
 add(c,card('模拟账本',seg('orderSection',[['orders','委托'],['fills','成交'],['positions','持仓'],['pnl','收益归因']],tab),
  ['orders','fills'].includes(tab)&&buttons(a('sheet','按日期、证券、来源或订单号筛选','orderFilter')),records,
  (m.hasMore||(!m.hasFilter&&['orders','fills'].includes(tab)&&m.orderRows.length>=(tab==='orders'?40:30)))&&buttons(a('orderHistory','继续查看',m.hasFilter?'more':''))))
 c.actions=[a('tab','行情交易','board','primary'),a('tab','决策复盘','audit'),a('tab','独立演练','replay')]
}
function editor(m,c){
 const r=m.r,ed=m.edited,fields=Object.entries(m.schema.fields).map(([k,v])=>[k,v[0]])
 add(c,card('',seg('editorStep',[['filters','名单条件'],['settings','调仓风控'],['results','试算'],['versions','版本']],m.editorStep),
  row(m.name||'未命名',m.changed?'未保存':ed.latest?'v'+ed.latest:'新草稿','基于 '+getName(m.choices,r.template)+' · '+r.currency+' 信号','blue','sheet','recipes')))
 if(m.editorStep==='filters'){
  add(c,card('策略与名单',buttons(a('sheet','模板与我的策略','recipes'),a('editGroup','新建分组')),
    field('name','策略名称',m.name,'输入名称'),pick('binding','名单类型',m.binding,[['fixed','固定名单'],...m.d.groups.map(g=>[g.groupId,'跟随 · '+g.name])]),
    m.binding==='fixed'?{...field('fixed','证券代码',m.fixed,'逗号或空格分隔'),multiline:true}:buttons(a('freeze','转为固定名单',m.binding)),
    toggle('r.baseFilter','保留模板基础筛选',r.baseFilter)),
   card('附加条件',pick('logic','匹配规则',m.logic,[['all','全部满足'],['any','任一满足']]),
    !m.conditions.length&&note('可使用指标与数值或同单位指标比较。'),
    m.advanced?note('已保留多层条件组。'):buttons(a('addRule','＋ 添加条件','','blue'))))
  if(!m.advanced)m.conditions.forEach((x,i)=>{
   const k='conditions.'+i+'.',unit=m.schema.fields[x.field][1]
   add(c,card('条件 '+(i+1),pick(k+'field','指标',x.field,fields),pick(k+'op','比较',x.op,comparisons),
    pick(k+'kind','比较目标',x.kind,[['number','数值'],['ref','指标']]),
    x.kind==='ref'?pick(k+'ref','参考指标',x.ref,fields.filter(y=>m.schema.fields[y[0]][1]===unit)):field(k+'value','数值 · '+unit,x.value,'可含负号'),
    buttons(a('ruleUp','上移',i,'',i===0),a('ruleDown','下移',i,'',i===m.conditions.length-1),a('dropRule','删除',i,'risk'))))
  })
 }
 if(m.editorStep==='settings'){
  const params=allInputs.filter(([k])=>k!=='allocate.stocksBp'||r.template==='mixed').map(([k,label,unit,n])=>{
   const v=vmGet(r,k)
   return field('r.'+k,label+' · '+unit,v===''?'':v/n,'数值','digit',n)
  })
  add(c,card('排序与配仓',pick('r.rank.field','排序指标',r.rank.field,fields.filter(x=>m.schema.rank.includes(x[0]))),
    pick('r.rank.order','排序方向',r.rank.order,[['desc','从高到低'],['asc','从低到高']]),pick('r.allocate.method','配仓方式',r.allocate.method,methods),
    params.slice(0,r.template==='mixed'?4:3)),
   card('保护与调仓',params.slice(r.template==='mixed'?4:3),pick('r.schedule.execution','执行方式',r.schedule.execution,[['close','收盘'],['live','盘中 OpenD']]),
    pick('r.schedule.interval','收盘周期',r.schedule.interval,[1,5,20].map(x=>[x,x+' 交易日'])),
    pick('r.schedule.minutes','盘中周期',r.schedule.minutes,[5,15,30].map(x=>[x,x+' 分钟']))))
 }
 if(m.editorStep==='results'){
  const p=m.trial
  add(c,p?card('试算结果 · 不写入账户',metrics(['候选 / 入选',p.candidates.length+' / '+p.targets.length],['现金权重',percent(p.cashWeight)],['预估费用',money(p.fees,4)],['预估滑点',money(p.slip,4)]),
   p.notes.length&&note(p.notes.join(' · ')),buttons(a('testDraft','以当前条件回测')),candidates(p.candidates,'trial')):card('等待试算',note('使用最新可用行情评估完整名单。')))
 }
 if(m.editorStep==='versions'){
  add(c,card('版本管理',row('草稿修订',ed.revision||'尚未保存'),buttons(a('copy','另存草稿'),a('publish','发布版本','','primary')),
    ed.latest&&pick('compareBase','比较基准',m.compareBase,Array.from({length:ed.latest},(_,i)=>[ed.latest-i,'v'+(ed.latest-i)])),
    ed.latest&&buttons(a('compare','与当前比较'),a('historyVersion','以此版本另建',m.compareBase)),
    note('保存草稿与发布版本均不会改变当前自动授权。'),
    buttons(a('autoSettings',ed.latest?'授权已发布版本 v'+ed.latest:'管理自动交易',ed.latest?ed.strategyId:m.auto.strategyId||r.template,'primary')),
    m.auto.enabled&&buttons(a('stop','关闭自动交易','','risk'))))
 }
 c.actions=[a('save','保存草稿'),a('preview','试算候选','','primary'),a('editorStep','版本与启用','versions')]
}
const when=x=>typeof x==='number'&&x?utc(x):stamp(x)
function jobs(m,c){
 const j=m.job
 if(j)add(c,card(jobNames[j.type]+' · '+jobStates[j.status],
  {kind:'progress',progress:j.progress},note(j.message+(j.count?' · '+j.count+' 条':''),j.status==='failed'?'neg':''),
  j.coverage&&note(j.coverage.start+' 至 '+j.coverage.end+' · '+j.coverage.count+' 条'),
  (j.errors||[]).map(e=>note(e.symbol+' · '+e.message,'warm')),
  active(j)?buttons(a('jobCancel','取消任务',j.jobId,'risk')):['failed','cancelled'].includes(j.status)?
    buttons(a('jobRetry','重试',j.jobId),a('tab','查看行情数据','data')):j.type==='researchStart'&&buttons(a('job','打开报告',j.jobId,'blue'))))
 if(m.jobs.length)add(c,card('近期任务',m.jobs.slice(0,15).map(z=>row(jobNames[z.type]+' · '+(z.period||'数据'),jobStates[z.status],
  utc(z.created)+' UTC',z.status==='failed'?'neg':'','job',z.jobId))))
}
function research(m,c){
 const p=m.test,minute=p.period==='1m',r=m.report
 const scopes=[['all','四个模板比较'],['us','美股三模板比较'],['current','工坊当前条件'],['simple','示例 · 两组等权'],...m.historyChoices,...m.choices]
 add(c,card('研究条件 · 资金独立',
   seg('resolution',[['1d','日线全面回测'],['1m','连续分钟']],p.period),
   buttons(a('testExample','日线共同区间','daily'),a('testExample','真实分钟样本','minute')),
   pick('test.scope','策略选择',p.scope,scopes),p.scope==='simple'&&note('两组等权示例关闭基础趋势筛选，保留风控。','warm'),
   !minute&&!!m.d.ranges.missingDaily?.length&&row('跨市场模板','填入补数清单','尚缺 '+m.d.ranges.missingDaily.length+' 项日线或汇率，可先运行美股三模板。','warm','dailySetup'),
   {...field('test.symbols','指定名单',p.symbols,minute?'必填，多只用逗号分隔':'留空使用策略名单'),multiline:true},
   minute?toggle('test.sample','使用已核实的公共样本',p.sample):seg('testRange',[[1,'近 1 年'],[3,'近 3 年'],[5,'近 5 年']],''),
   field('test.start','开始日',p.start,'YYYY-MM-DD'),field('test.end','结束日',p.end,'YYYY-MM-DD'),
   field('test.capital','本金 USD',p.capital,'1000','digit'),field('test.benchmark','基准',p.benchmark,'SPY'),
   minute?pick('test.minutes','盘中检查',p.minutes,[5,15,30].map(x=>[x,x+' 分钟'])):pick('test.cadence','调仓周期',p.cadence,cadences),
   field('test.participation','参与率上限 %',p.participation,'1','digit'),note('费率 0.08% · 单边滑点 0.15% · 最早按下一有效开盘价执行')))
 if(r){
  const z=r.results[m.reportIndex],v=z.metrics,sec=m.reportSection,mins=r.period==='1m'
  const series=mins&&z.intraday?.length?z.intraday:z.curve
  c.charts.labNav={kind:'nav',rows:series.map(b=>[b.day,b.nav/(r.capital||z.curve[0].nav),-b.drawdown])}
  add(c,card('策略对比 · '+r.count+' 根'+(mins?'分钟':'日线'),
    note(r.start+' 至 '+r.end+' · 当前名单回看历史'),
    r.results.map((x,i)=>row(x.name+(x.version?' v'+x.version:'')+(x.comparable?'':' · 受限'),percent(x.metrics.totalReturn),
      '期末 '+money(x.metrics.final)+' · 最大回撤 '+percent(-x.metrics.maxDrawdown)+' · 成交 '+x.metrics.trades+' 笔',
      i===m.reportIndex?'blue':sign(x.metrics.totalReturn),'reportIndex',i)),buttons(a('sheet','查看数据版本','manifest'),mins&&a('playHistory','回放本段','','primary'))),
   card(z.name+' · 净值与回撤',chart('labNav','USD','组合净值 · 归一化'),metrics(['年化收益',percent(v.annual)],['基准 '+r.benchmark,percent(v.benchmark)],
    ['换手',percent(v.turnover)],['风控',v.riskEvents+' 次'],['费用',money(v.fees,4)],['滑点',money(v.slip,4)]),
    note('年化按 365.25 日复利，短区间外推波动大。换手按成交额合计除以平均净值。'),
    {kind:'months',items:v.monthly.map(t=>({title:t.month,value:percent(t.change),tone:sign(t.change)}))},
    r.limitations.map(x=>note(x,'warm'))))
  const detail=m.lines.map(t=>{
   if(sec==='trades')return row(t.symbol+' · '+side(t.side)+' '+t.qty,money(t.price,5),when(t.time)+' · '+t.why+' · 费 '+money(t.fee,5)+' · 滑点 '+money(t.slip,5),t.side==='buy'?'pos':'neg',mins?'playHistory':'',t.day)
   if(sec==='orders')return row(t.symbol+' · '+side(t.side)+' '+t.qty,t.state,'信号 '+t.signalDay+' · 最早成交 '+t.day+' · 已成交 '+t.filled+' · '+t.orderId)
   if(sec==='risks')return row(t.day+' · '+(t.symbol||'组合'),t.reason,'保护线 '+num(t.stop,4),'warm',mins?'playHistory':'',t.day)
   if(sec==='decisions')return row(t.day+' · '+(t.kind==='rotation'?'调仓':'保护'),t.count+' 只候选','名单 '+short(t.poolId)+' · 净值 '+money(t.nav),'',t.count?'reportDetails':'',t.id)
   return row(utc(t.ts),money(t.nav,4),'回撤 '+percent(-t.drawdown)+' · 现金 '+money(t.cash)+' · 基准 '+money(t.benchmark))
  })
  add(c,card('回测明细',seg('reportSection',sections.filter(s=>s[0]!=='intraday'||mins),sec),detail.length?detail:note('这段区间暂无对应记录。'),m.reportNext&&buttons(a('reportMore','更多记录'))))
 }
 jobs(m,c)
 c.actions=[a('researchCheck','检查覆盖'),a('researchStart','运行回测','','primary',!!active(m.job))]
}
function round(m,c){
 const d=m.selectedRound,r=d.decision
 add(c,card(r.day+' · '+(r.trigger||r.kind),row(r.source||r.strategy,version(r),'名单 '+(r.pool?.poolId||'—')+' · 决策 '+r.id),
  metrics(['候选 / 入选',r.count+' / '+r.selected],['关联委托',d.orders.length],['交易前',money(r.cashBefore)],['交易后',money(r.cashAfter)]),
  note((r.notes||[]).join(' · ')||'点选标的查看当时的条件与行情。'),candidates(m.roundRows,'audit'),m.roundNext&&buttons(a('roundMore','更多候选'))),
  card('关联委托',pending(d.orders)))
 c.actions=[a(m.inReplay?'close':'auditBack','返回列表')]
}
function audit(m,c){
 if(m.selectedRound)return round(m,c)
 const f=m.auditFilter
 add(c,card('查询全部决策',field('auditFilter.day','日期',f.day,'YYYY-MM-DD'),field('auditFilter.symbol','证券代码',f.symbol,'全部证券'),
   pick('auditFilter.strategyId','策略',f.strategyId,[['','所有策略'],...m.choices]),field('auditFilter.version','版本号',f.version,'所有版本','number'),
   field('auditFilter.result','结果',f.result,'如入选'),field('auditFilter.decisionId','决策编号',f.decisionId,'完整编号或留空')),
  card(m.auditCandidate?'候选记录':'检查记录',m.auditRows.length?m.auditRows.map(x=>m.auditCandidate?
    row(x.symbol+' · '+x.day,x.result,(x.reason||'')+' · '+(x.execution||'当时未记录')+' · '+short(x.decisionId),'','round',x.decisionId):
    row(x.day+' · '+(x.trigger||x.kind),x.count+' 选 '+x.selected,(x.source||x.strategy)+' · '+version(x)+' · '+short(x.pool?.poolId),'','round',x.id)):
    note('还没有相符的记录。每轮模拟调仓都会保留完整候选。'),m.auditNext&&buttons(a('audit','继续查看','more'))))
 c.actions=[a('tab','查看委托','orders'),a('audit','查询','','primary')]
}
function dataPage(m,c){
 const s=m.syncSpec,x=m.d.sample
 add(c,card('真实历史样本',x.ready?row('已校验',x.start+' 至 '+x.end,x.symbols.join(' / ')+' · '+x.sources.join(' / '),'pos'):note(x.message),
    x.ready?buttons(a('tab','历史回测','test'),a('tab','进入演练','replay')):buttons(a('samplePrepare','准备真实样本','','primary'))),
   card('增量更新',{...field('syncSpec.symbols','证券与汇率',s.symbols,'逗号分隔'),multiline:true},
    pick('syncSpec.source','数据源',s.source,[['free','免费 · 自动选择'],['yahoo','Yahoo Finance'],['sina','新浪财经'],['opend','富途 OpenD · 需权限']]),
    pick('syncSpec.period','数据周期',s.period,[['both','日线与分钟'],['1d','日线'],['1m','分钟']]),
    field('syncSpec.start','开始日',s.start,'YYYY-MM-DD'),field('syncSpec.end','结束日',s.end,'YYYY-MM-DD'),
    toggle('syncSpec.replace','允许切换来源并保留旧版本',s.replace)))
 jobs(m,c)
 add(c,card('个人行情归档',note('Web 端导入的 CSV 或 Parquet 验证后会同步到这里。'),
  m.archives.length?m.archives.map(x=>row(x.symbol+' · '+x.period,x.rows+' 条',x.provider+' · '+x.start+' 至 '+x.end+' · '+x.zone+' · 缺口 '+x.gaps+' · '+short(x.id),x.gaps?'warm':'')):note('暂无个人归档。')))
 c.actions=[a('sync','刷新'),a('marketSync','补齐历史数据','','primary',!!active(m.job))]
}
function scenes(m,c){
 const r=m.replay,s=m.replayInputs||m.d.sample
 if(m.replayInputs?.report){
  add(c,card('从报告回放',row(s.name,s.start+' 至 '+s.end,s.symbols.join(' / ')),
   note('沿用报告的策略、名单、行情版本和成交参与率。演练使用独立示例资金，自动交易默认关闭。'),
   buttons(a('start','从历史开盘开始','history','primary'))))
  return
 }
 add(c,card('新建演练 · 独立账户',pick('replayChoice','策略',m.replayChoice,m.choices),
   pick('scenario','内置场景',m.scenario,[['touch','触价分笔 · 断线与止损'],['drawdown','组合回撤 · 急跌清仓']]),
   note('初始资金 $1,000。挂 4 股 QQQ，限价 50 美元，推进一个事件可检查分笔成交和剩余冻结。'),
   buttons(a('start',r.active?'重开内置场景':'启动离线演练','builtin','primary'))),
  card('真实历史回放',note(s.ready||m.replayInputs?s.start+' 至 '+s.end+' · '+s.symbols.join(' / '):'需要先核验分钟历史。'),
   s.ready||m.replayInputs?buttons(a('start','从历史开盘开始','history','blue')):buttons(a('tab','准备样本','data')),
   note('两端共用场景与时钟。仅显示已发生的事件。休市间隔压缩为一分钟。重开会将上一场景归档为只读，不改变日常模拟账户。','warm')))
}
function replay(m,c){
 const r=m.replay
 if(!r.active)return scenes(m,c)
 const ro=r.readonly,playing=r.status==='playing',symbol=m.symbol
 c.charts.replay={kind:'line',rows:r.trails[symbol]||[]}
 add(c,card((r.source==='builtin'?'内置演练':'真实回放')+' · '+(ro?r.status==='ended'?'已结束':'已归档':playing?'播放中':'已暂停'),
  row(utc(r.clock)+' UTC',r.cursor+1+' / '+r.length,r.message,!r.connected?'neg':'warm'),
  !ro&&seg('speed',[1,5,20,60].map(x=>[x,x+'×']),r.speed),
  buttons(m.past&&a('current','回到当前'),a('sessions','历史记录'),a('sheet','重开场景','scenes'))),
  funds(m),card('回放行情',seg('select',r.symbols.map(s=>[s,s]),symbol),row(symbol,num(m.quote.local,4)+' '+(m.quote.currency||''),r.connected?'已连接':'事件流断开',r.connected?'':'neg'),
    chart('replay',m.quote.currency,'价格 · UTC')),
  card('演练委托',pending(r.orders)),card('演练风控',row(r.name,r.auto==='off'?'已关闭':r.auto==='protect'?'仅保护':'自动调仓'),
   !ro&&pick('replayPolicy','冲突处理',m.replayPolicy||r.policy,policies),
   !ro&&(r.auto==='off'?buttons(a('replayAuto','开启持仓保护','protect'),a('replayAuto','开启自动调仓','strategy','primary')):
    buttons(a('replayAuto','关闭演练自动交易','off','risk')))),
  card('持仓',positions(r.positions)),card('成交',trades(r.fills)),
  card('事件记录 · UTC',r.logs.length?r.logs.map(l=>row(utc(l.ts).slice(11)+' '+(l.symbol||''),'',l.reason)):note('推进一个事件后查看记录。')))
 c.actions=ro?[a('sheet','重新开始','scenes','primary')]:[a(playing?'pause':'play',playing?'暂停':'继续'),a('step','单步','1'),a('step','+20','20'),a('sheet','模拟下单','trade','primary')]
}

function overlay(m,c){
 const close=a('close','返回'),g=m.group,s=m.stream,f=m.eventFilter
 c.actions=[close]
 const submit=(op,title,tone='primary')=>{c.actions=[close,a(op,title,'',tone)]}
 switch(m.sheet){
 case 'trade':return order(m,c)
 case 'selectSecurity':
  add(c,card('选择证券',field('search','代码 / 名称',m.search,'搜索当前分组'),
    m.shown().slice(0,60).map(q=>row(q.symbol,num(q.local,3),q.name+' · '+q.market,'','select',q.symbol)),
    buttons(a('find','验证美股代码'))));break
 case 'group':
  add(c,card('混合自选分组',field('group.name','分组名称',g.name,'最多 40 字'),
    g.groupId&&buttons(a('sheet','删除分组','deleteGroup','risk'))),
   card('组内证券 · '+g.members.length,g.members.length?g.members.map((symbol,i)=>[
    row(symbol,m.instruments[symbol]?.name),buttons(a('groupUp','上移',i,'',i===0),a('groupDown','下移',i,'',i===g.members.length-1),a('groupRemove','移除',i,'risk'))]).flat():note('在下方点选股票或 ETF。')),
   card('添加证券',field('searchGroup','查找',m.searchGroup,'代码或名称'),
    m.members().map(q=>row(q.symbol,'＋ 加入',q.name+' · '+(q.kind==='stock'?'股票':'ETF')+' · '+q.currency,'blue','groupAdd',q.symbol))))
  submit('saveGroup','保存分组');break
 case 'deleteGroup':
  add(c,card('删除 '+g.name,note('跟随此分组的策略将暂停常规调仓，现有持仓继续接受保护。','warm')))
  submit('deleteGroup','确认删除','risk');break
 case 'alerts':
  add(c,card('价格提醒 · '+m.symbol,pick('alert.direction','触发方向',m.alert.direction,[['above','向上突破'],['below','向下跌破']]),
   field('alert.price','原币价格',m.alert.price,'输入触发价','digit'),buttons(a('alertSave','添加提醒','','primary')),
   note('看盘期间按有效 OpenD 报价检查。持续越线只提醒一次。')),
   card('已设提醒',m.d.alerts.length?m.d.alerts.map(x=>[row(x.symbol+' · '+(x.direction==='above'?'上穿':'下穿')+' '+x.price,x.count+' 次',when(x.last)),
    buttons(a('alertDelete','删除',x.id,'risk'))]).flat():note('暂无提醒。')));break
 case 'book':{
  const book=s.book||{},ticks=s.ticks||[],issues=s.issues||{}
  const ladder=(rows,ask)=>rows.slice(0,5).map((t,i)=>row((ask?'卖':'买')+(i+1)+' · '+num(t[0],3),num(t[1],0),'',ask?'neg':'pos'))
  const levels=ladder(book.asks||[],true).reverse().concat(ladder(book.bids||[],false))
  add(c,card('五档盘口 · '+m.symbol,levels.length?levels:note(issues.ORDER_BOOK||'暂无深度，请检查 OpenD 与行情权限。','warm'),
    note('富途 OpenD · '+when(book.askAt||book.bidAt))),
   card('逐笔成交',ticks.length?ticks.slice(0,50).map(x=>row(String(x[0]).slice(11,19)+' · '+num(x[1],3),num(x[2],0),x[3]==='BUY'?'主动买入':x[3]==='SELL'?'主动卖出':'中性',x[3]==='BUY'?'pos':x[3]==='SELL'?'neg':'')):
    note(issues.TICKER||'等待有权限的实时成交推送。','warm')))
  break
 }
 case 'recipes':
  add(c,card('从模板开始',m.schema.templates.map(t=>row(t.name,'使用',t.rules.currency+' · '+t.rules.pool.members.length+' 只','','template',t.rules.template))),
    card('我的策略',m.d.strategies.length?m.d.strategies.map(x=>row(x.name,x.latest?'v'+x.latest:'草稿','草稿修订 '+x.revision,'','edit',x.strategyId)):note('暂无自定义策略。')))
  break
 case 'diff':
  add(c,card('与 v'+m.compareBase+' 比较',m.diffs.length?m.diffs.map(x=>row(fieldTitle(x.field),'',shapeDiff(x.before)+' → '+shapeDiff(x.after))):note('当前编辑与所选版本一致。')));break
 case 'conflict':{
  const local=m.ruleSet()
  add(c,card('另一端已保存新版',row('本端修改',m.name+' · 修订 '+m.edited.revision),
   row('服务端草稿',m.conflict.name+' · 修订 '+m.conflict.revision),
   Object.keys(local).filter(k=>JSON.stringify(local[k])!==JSON.stringify(m.conflict.rules[k])).map(k=>row(fieldTitle(k),'','本端 '+shapeDiff(local[k])+' / 另一端 '+shapeDiff(m.conflict.rules[k]))),
   note('修改仍保留在本端。重新载入将覆盖本端编辑。','warm')))
  c.actions=[close,a('reloadDraft','重新载入'),a('copy','另存本端草稿','','primary')];break
 }
 case 'manifest':{
  const r=m.report
  add(c,card('数据版本与假设',row('成交参与率',percent(r.cost.participationBp/1e4),'数据版本 '+r.versions),
    r.manifest.map(x=>row(x.symbol+' · '+x.period,x.rows+' 条',x.provider+' · '+x.start+' 至 '+x.end+' · '+short(x.digest)))))
  break
 }
 case 'candidate':{
  const x=m.detail
  add(c,card(x.symbol+' · '+x.result,note(x.reason),row('行情日',x.day||'当时未记录',x.source||'当时未记录'),
    row('价格',num(x.price,5)+' '+(x.currency||'')),row('排名变化',(x.rawRank||'未评估')+' → '+(x.rank||'未评估')),
    row('原始 / 调整后得分',num(x.score,5)+' / '+num(x.adjusted,5)),row('同源比较',x.groupCheck||'当时未记录'),
    x.signalClose!=null&&row('信号收盘价',num(x.signalClose,6)+' '+x.signalCurrency),
    x.livePrice!=null&&row('盘中实测',money(x.livePrice,6),when(x.liveAt)),
    x.available!=null&&row('可用现金',money(x.available,6),'原持仓 '+num(x.heldQty,3)+' 股 / 份'),
    x.execution&&row('执行结果',x.execution),
    (x.orders||[]).map(o=>row('委托 '+short(o.orderId),o.status,'成交 '+num(o.filled,3)+' 股 / 份','','orderDetail',o.orderId))),
   card('条件明细',x.facts?.length?x.facts.map(t=>row(t.label||t.ruleId,t.status||'—',info(t.observed)+' '+getName(comparisons,t.op)+' '+info(t.threshold))):note('无更多条件明细。')))
  c.actions=[a('priorSheet','返回')];break
 }
 case 'reportCandidates':
  add(c,card('当轮全部候选',candidates(m.reportCandidates,'report'),m.reportCandidateNext&&buttons(a('candidateMore','更多候选'))));break
 case 'orderFilter':
  add(c,card('委托与成交筛选',field('eventFilter.day','交易日',f.day,'YYYY-MM-DD'),field('eventFilter.symbol','证券',f.symbol,'代码'),
   pick('eventFilter.source','来源',f.source,[['','全部来源'],['manual','手动'],['auto','量化']]),field('eventFilter.orderId','订单号',f.orderId,'完整订单号')))
  c.actions=[close,a('clearFilter','清空条件'),a('applyFilter','查询','','primary')];break
 case 'order':{
  const p=m.confirmation
  if(!p)break
  add(c,card((m.inReplay?'确认演练':'确认模拟')+' · '+side(p.side)+' '+p.symbol,
   row(p.name,p.type==='limit'?'限价 · DAY':'市价'),row('委托数量',num(p.qty,3)+' 股 / 份'),
   row('原币参考价',num(p.reference,6)+' '+p.currency),row('委托价格',p.limit?p.limit+' '+p.currency:'市价'),
   row('折算率',num(p.rate,7)+' USD'),row('美元参考价',money(p.usd,6)),
   row('预计费用',money(p.estimateFee,6)),row(p.side==='buy'?'预计占用':'预计冻结份额',p.side==='buy'?money(p.expectedHold,6):num(p.expectedUnits,3),'','warm'),
   p.type==='limit'&&row('有效交易日',p.day,p.market+' 当地收市前'),
   row('行情来源',p.source,when(p.quoteTime)),note((p.warning||'')+(m.inReplay?' 仅在下一有效事件撮合。':m.auto.enabled?' 已授权自动交易 · '+getName(policies,m.auto.policy):''),'warm')))
  c.actions=[a('sheet','修改委托','trade'),a('submitOrder','确认'+(m.inReplay?'演练':'模拟')+side(p.side),'',p.side,!m.online)];break
 }
 case 'orderDetail':{
  const o=m.orderDetail
  if(!o){add(c,card('委托详情',note('委托记录不存在。')));break}
  add(c,card('委托详情 · '+o.symbol,row('订单号',o.orderId),row('当前状态',o.status,o.reason),row('来源',o.origin),
   row('委托 / 已成交',num(o.qty,3)+' / '+num(o.filledQty,3)),row('决策编号',o.decisionId||'手动委托'),
   (o.events||[]).map(t=>row(when(t.time),t.reason,'成交 '+num(t.filled,3)+' · 冻结 '+money((t.reserved||0)/1e6,6)))))
  for(const f of o.fills||[])add(c,card('分笔成交 · '+when(f.time),
   row('执行来源',f.automatic?'自动交易':'手动交易',(f.origin||'当时未记录')+(f.strategyVersion?' · v'+f.strategyVersion:'')),
   row('行情依据',f.quoteSource||'当时未记录',when(f.quoteAt||f.day)),
   row('原币参考价',num(f.raw,6)+' '+f.currency,'折算率 '+num(f.rate,9)+' · 美元参考价 '+money(f.reference,6)),
   row('含滑点成交价',money(f.price,6),num(f.qty,3)+' 股 / 份 · 费用 '+money(f.fee,6)),
   row('现金变动',money(f.delta,6),'余额 '+money(f.cash,6)),
   f.side==='sell'&&row('建仓来源',(f.entrySources||[]).join('、')||'当时未记录'),
   f.side==='sell'&&row('已实现盈亏',money(f.realized,6),'结转成本 '+money(f.basis,6)+' · 其中汇兑 '+(f.fx==null?'依据不足':money(f.fx,6)))))
  if(o.decisionId)c.actions.push(a(m.inReplay?'round':'openRound','对应决策',o.decisionId,'primary'))
  if(status(o))c.actions.push(a('cancel','撤余量',o.orderId,'risk'))
  break
 }
 case 'autoSettings':
  add(c,card('日常账户 · 自动交易',row('当前授权',m.auto.enabled?m.auto.title+' · '+getName(policies,m.auto.policy):'已关闭'),
    pick('grantId','策略版本',m.grantId,m.choices),pick('policy','冲突处理',m.policy,policies),
    note('风控优先仅在强退时撤冲突余单。手动优先保留手动挂单，可能无法全部退出。量化完全接管可以撤销冲突余量。'),
    note('授权覆盖全部现金与手动持仓。启用后无需逐笔确认。可在策略工坊设置版本和频率。','warm')))
  submit('previewGrant','预览授权影响');break
 case 'grant':{
  const p=m.grant,t=p.schedule
  add(c,card('确认自动交易授权',row('策略',p.name+' · '+version(p)),
   row('范围','全部现金与 '+p.positions+' 只持仓'),row(p.pool.type==='fixed'?'固定名单':'跟随 · '+p.pool.name,p.valid+' / '+p.pool.members.length+' 只适用'),
   row('接管方式',p.policyName),row('检查频率',t.execution==='live'?'OpenD · '+t.minutes+' 分钟':'收盘 · '+t.interval+' 交易日'),
   row('可用资金',money(p.funds.availableUsdMicros/1e6,4)),row('可能释放',money(p.potentialReleaseMicros/1e6,4)),
   p.conflicts.map(o=>row(o.symbol+' · '+side(o.side),o.remaining+' 股','冻结 '+money(o.reservedUsdMicros/1e6,4))),
   note(p.warning+' 启用后自动模拟下单，切换本身不额外调仓。','warm'),
   note(t.execution==='live'?'需要有效 OpenD 权限与报价。断线暂停对应证券。':'收盘后检查，请保持本地服务运行。')))
  submit('applyGrant','确认启用自动交易');break
 }
 case 'round':return round(m,c)
 case 'scenes':case 'startHistory':return scenes(m,c)
 case 'sessions':
  add(c,card('演练历史',m.sessions.map(x=>row(when(x.created),x.source==='builtin'?'内置':'历史',(x.cursor+1)+' / '+x.length+' · '+short(x.sessionId),'','past',x.sessionId))));break
 }
}
function render(m){
 const c=C()
 if(!m.ready)return c
 if(m.sheet)overlay(m,c)
 else ({board,orders:account,editor,test:research,audit,replay,data:dataPage})[m.tab](m,c)
 return c
}
module.exports={render}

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
 lab(e){const tab=e.currentTarget.dataset.tab||'orders';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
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
  },this.data.offline?3000:1050)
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
 lab(e){const tab=e.currentTarget.dataset.tab||'board';wx.navigateTo({url:'/pages/lab/index?tab='+tab+'&symbol='+encodeURIComponent(this.id)})},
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
 lab(e){const tab=e.currentTarget.dataset.tab||'editor';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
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
 lab(e){const tab=e.currentTarget.dataset.tab||'data';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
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
 lab(e){const tab=e.currentTarget.dataset.tab||'board';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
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
Z([a,[3,'root lab '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top labtop'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'返回'])
Z([3,'back'])
Z([3,'goback tap'])
Z([3,'‹'])
Z([3,'caption clip grow'])
Z([a,[[7],[3,'caption']]])
Z([[2,'!'],[[7],[3,'picking']]])
Z([3,'command'])
Z([a,[3,'flag '],[[2,'?:'],[[7],[3,'online']],[1,''],[1,'warm']],[3,' tap']])
Z([3,'sync'])
Z([a,[[2,'?:'],[[7],[3,'busy']],[1,'同步中'],[[2,'?:'],[[2,'!'],[[7],[3,'online']]],[1,'重连'],[[2,'?:'],[[7],[3,'local']],[1,'本地模拟'],[1,'模拟']]]]])
Z([[7],[3,'picking']])
Z([3,'choices'])
Z([[7],[3,'options']])
Z([3,'index'])
Z(z[12])
Z([a,[3,'choice tap '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'active']],[1,'blue'],[1,'']]])
Z([3,'choose'])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'active']],[1,'✓'],[1,'›']]])
Z([[2,'!'],[[7],[3,'sheet']]])
Z([3,'scrollbar'])
Z([1,true])
Z([a,[3,'item-'],[[7],[3,'tab']]])
Z([1,false])
Z([3,'tabs'])
Z([[7],[3,'tabs']])
Z([3,'*this'])
Z(z[12])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([3,'tab'])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,z[29][1],z[37]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([3,'grow'])
Z([a,[[7],[3,'error']]])
Z(z[12])
Z([3,'lnk'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'ready']],[[7],[3,'online']]],[1,'dismiss'],[1,'sync']])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'ready']],[[7],[3,'online']]],[1,'关闭'],[1,'重试']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'ready']]],[[2,'!'],[[7],[3,'error']]]])
Z([3,'waiting'])
Z([3,'正在读取交易工作台…'])
Z([3,'i'])
Z([3,'b'])
Z([[7],[3,'blocks']])
Z(z[19])
Z([3,'box'])
Z([[6],[[7],[3,'b']],[3,'title']])
Z([3,'sub'])
Z([a,[[6],[[7],[3,'b']],[3,'title']]])
Z([3,'j'])
Z([3,'r'])
Z([[6],[[7],[3,'b']],[3,'rows']])
Z(z[19])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'note']])
Z([a,[3,'explain '],[[6],[[7],[3,'r']],[3,'tone']]])
Z([a,[[6],[[7],[3,'r']],[3,'value']]])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'pair']])
Z(z[12])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'r']],[3,'op']],[1,'tap'],[1,'']]])
Z([[6],[[7],[3,'r']],[3,'op']])
Z([[6],[[7],[3,'r']],[3,'v']])
Z([3,'pair'])
Z([3,'k'])
Z([a,[[6],[[7],[3,'r']],[3,'title']]])
Z([a,[3,'v '],z[64][2]])
Z([a,z[65][1]])
Z(z[69])
Z([3,'arrow'])
Z([3,'›'])
Z([[6],[[7],[3,'r']],[3,'note']])
Z([3,'description'])
Z([a,[[6],[[7],[3,'r']],[3,'note']]])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'metrics']])
Z([3,'meters'])
Z([[6],[[7],[3,'r']],[3,'items']])
Z(z[19])
Z([3,'meter'])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z([a,[3,'num '],[[6],[[7],[3,'item']],[1,2]]])
Z([a,z[39][1]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'actions']],[[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'seg']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'seg']],[1,'switches'],[1,'ops']])
Z(z[84])
Z(z[19])
Z(z[12])
Z([a,[3,'cmd tap '],[[6],[[7],[3,'item']],[3,'tone']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disabled']],[1,'disabled'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z([[6],[[7],[3,'item']],[3,'op']])
Z([[6],[[7],[3,'item']],[3,'v']])
Z([3,'button'])
Z([a,z[24][1]])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'field']])
Z([a,[3,'formrow '],[[2,'?:'],[[6],[[7],[3,'r']],[3,'multiline']],[1,'multiline'],[1,'']]])
Z([a,z[73][1]])
Z([[6],[[7],[3,'r']],[3,'multiline']])
Z([3,'entry'])
Z([3,'edit area'])
Z([[6],[[7],[3,'r']],[3,'key']])
Z([[6],[[7],[3,'r']],[3,'scale']])
Z([3,'12000'])
Z([[6],[[7],[3,'r']],[3,'placeholder']])
Z([[6],[[7],[3,'r']],[3,'value']])
Z(z[105])
Z([3,'edit'])
Z(z[107])
Z(z[108])
Z([3,'160'])
Z(z[110])
Z([[6],[[7],[3,'r']],[3,'type']])
Z(z[111])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'pick']])
Z([3,'pick'])
Z([3,'formrow tap'])
Z([[7],[3,'i']])
Z([[7],[3,'j']])
Z(z[107])
Z([a,z[73][1]])
Z([3,'opt'])
Z([a,z[65][1]])
Z(z[77])
Z(z[78])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'toggle']])
Z(z[12])
Z(z[122])
Z([3,'toggle'])
Z(z[107])
Z(z[42])
Z([a,z[73][1]])
Z([a,[3,'knob '],[[2,'?:'],[[6],[[7],[3,'r']],[3,'value']],[1,'on'],[1,'']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'r']],[3,'value']],[1,'已开'],[1,'关闭']]])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'quote']])
Z([3,'quote'])
Z([3,'row'])
Z([3,'num sym'])
Z([a,z[73][1]])
Z([3,'grow clip muted'])
Z([a,[[6],[[7],[3,'r']],[3,'caption']]])
Z(z[12])
Z([a,[3,'star tap '],[[2,'?:'],[[6],[[7],[3,'r']],[3,'star']],[1,'warm'],[1,'']]])
Z([3,'star'])
Z([a,[[2,'?:'],[[6],[[7],[3,'r']],[3,'star']],[1,'★'],[1,'☆']]])
Z([a,[3,'qp num '],z[64][2]])
Z([a,z[65][1]])
Z([a,[[6],[[7],[3,'r']],[3,'move']]])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'charts']])
Z([a,[3,'figures '],[[2,'?:'],[[6],[[7],[3,'r']],[3,'grid']],[1,'grid'],[1,'']]])
Z(z[84])
Z([3,'id'])
Z([3,'figure'])
Z([3,'legend'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'source']]])
Z([3,'release'])
Z(z[162])
Z([3,'cross'])
Z(z[164])
Z([3,'graph'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z(z[167])
Z([3,'2d'])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'chart']])
Z(z[162])
Z(z[162])
Z(z[164])
Z(z[164])
Z(z[166])
Z([[6],[[7],[3,'r']],[3,'id']])
Z(z[176])
Z(z[169])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'progress']])
Z([3,'gauge'])
Z([a,[3,'width:'],[[6],[[7],[3,'r']],[3,'progress']],[3,'%']])
Z([[2,'==='],[[6],[[7],[3,'r']],[3,'kind']],[1,'months']])
Z([3,'months'])
Z(z[84])
Z([3,'title'])
Z([a,[3,'cell '],z[95][2]])
Z([a,z[24][1]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([[7],[3,'indication']])
Z([3,'hint'])
Z([a,[[7],[3,'indication']]])
Z([[6],[[7],[3,'actions']],[3,'length']])
Z([3,'labfoot'])
Z([[7],[3,'actions']])
Z(z[19])
Z(z[12])
Z([a,z[95][1],z[95][2],z[95][3],z[95][4]])
Z(z[96])
Z(z[97])
Z(z[98])
Z(z[99])
Z([a,z[24][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_4);return __WXML_GLOBAL__.ops_cached.$gwx_4
}
function gz$gwx_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_5)return __WXML_GLOBAL__.ops_cached.$gwx_5
__WXML_GLOBAL__.ops_cached.$gwx_5=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx_5);return __WXML_GLOBAL__.ops_cached.$gwx_5
}
function gz$gwx_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_6)return __WXML_GLOBAL__.ops_cached.$gwx_6
__WXML_GLOBAL__.ops_cached.$gwx_6=[];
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
Z([[2,'==='],[[7],[3,'place']],[1,'home']])
Z([3,'lab'])
Z([3,'labLink'])
Z([3,'orders'])
Z([3,'量化'])
Z([3,'badge'])
Z([a,[[2,'?:'],[[7],[3,'local']],[1,'本地测试'],[1,'模拟']]])
Z(z[11])
Z([3,'reload'])
Z([3,'tool'])
Z([3,'smicon'])
Z([3,'/assets/refresh.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'place']],[1,'home']],[[6],[[7],[3,'a']],[3,'active']]])
Z([3,'labStrip'])
Z(z[12])
Z([3,'board'])
Z([3,'限价交易'])
Z(z[12])
Z(z[14])
Z([3,'委托查询'])
Z(z[12])
Z([3,'editor'])
Z([3,'策略工坊'])
Z(z[12])
Z([3,'replay'])
Z([3,'行情演练'])
Z([[7],[3,'offline']])
Z([3,'warning'])
Z([a,[3,'同步中断，正在重连。'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'后台可能仍在执行，请恢复连接后核对。'],[1,'暂时无法核对交易状态。']]])
Z([[7],[3,'error']])
Z(z[38])
Z([a,[[7],[3,'error']],[3,'　']])
Z(z[19])
Z([3,'link'])
Z([3,'刷新'])
Z(z[42][2])
Z([3,'settings'])
Z(z[44])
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
Z([a,[3,'qMove num right '],z[94][2]])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z(z[51])
Z([a,[3,'可查 '],[[7],[3,'total']],[3,' 只证券，迷你图显示最近 24 个交易日的走势。开通后可更新收盘行情。']])
Z([3,'section pad'])
Z([3,'h2'])
Z([3,'模拟交易规则'])
Z([3,'help'])
Z([3,'支持手动买卖、量化调仓和自动交易。自动交易默认关闭，仅使用模拟资金。'])
Z([3,'hint'])
Z([3,'仅供练习，不可充值、转账或提现。使用同一账户登录即可双端同步。'])
Z(z[112])
Z([a,[[2,'?:'],[[7],[3,'local']],[1,'本地测试账号'],[1,'微信账户']],[3,' '],[[7],[3,'workspace']],[3,' · 可在 Web「账户规则」核对']])
Z(z[23])
Z([3,'panel balance'])
Z(z[58])
Z([3,'row gap'])
Z([3,'flag US'])
Z([3,'US'])
Z(z[90])
Z(z[60])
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
Z([a,z[134][1],z[134][2]])
Z([a,[[6],[[7],[3,'a']],[3,'pct']]])
Z([3,'row pairRow'])
Z([3,'grow metric'])
Z(z[132])
Z([3,'可用现金'])
Z([3,'num ink'])
Z([a,[[6],[[7],[3,'a']],[3,'available']]])
Z(z[139])
Z(z[132])
Z([3,'持仓市值'])
Z(z[142])
Z([a,[[6],[[7],[3,'a']],[3,'held']]])
Z([3,'grow metric right'])
Z(z[132])
Z([3,'持仓盈亏'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'a']],[3,'open']]])
Z([3,'row actions'])
Z([3,'choose'])
Z([3,'action grow buy'])
Z([3,'buy'])
Z([3,'买入'])
Z(z[155])
Z([3,'action grow sell'])
Z([3,'sell'])
Z([3,'卖出'])
Z([3,'strategy'])
Z([3,'action algo'])
Z(z[21])
Z([3,'/assets/signal.png'])
Z([3,'量化策略'])
Z([3,'row gap muted tiny asof'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'offline']],[1,''],[1,'ok']]])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'等待同步'],[[2,'?:'],[[7],[3,'local']],[1,'本地双端共用'],[1,'Web 与微信共用']]],[3,'　·　'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'富途盘中行情'],[[2,'+'],[1,'美股收盘 '],[[7],[3,'asof']]]]])
Z(z[163])
Z([3,'between sharedMode'])
Z(z[167])
Z([3,'ink'])
Z([a,[[6],[[7],[3,'strategy']],[3,'title']],z[170][2],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'全账户自动'],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'全账户调仓'],[1,'只用现金']]],[3,' ›']])
Z([3,'automation'])
Z([3,'between autoEntry'])
Z(z[119])
Z([a,[3,'autoLight '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'!'],[[7],[3,'offline']]]],[1,'active'],[1,'']],z[0][3],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'auto']],[3,'pending']],[[7],[3,'offline']]],[1,'pending'],[1,'']]])
Z([3,'ink bold'])
Z([3,'自动交易'])
Z(z[119])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'auto']],[3,'pending']],[[7],[3,'offline']]],[1,'premium'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'autoGreen'],[1,'link']]])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'待同步'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'盘中 · '],[1,'已开启 · ']],[[6],[[7],[3,'auto']],[3,'phaseText']]],[1,'未开启']]]])
Z([3,'muted'])
Z([3,'›'])
Z([[7],[3,'last']])
Z([3,'done'])
Z([a,[[7],[3,'last']],z[42][2]])
Z(z[79])
Z(z[44])
Z([3,'trades'])
Z([3,'查看成交'])
Z(z[79])
Z([3,'tabs hair'])
Z([[7],[3,'sections']])
Z([3,'0'])
Z(z[79])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'section']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([3,'counter'])
Z([a,[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z([[2,'==='],[[7],[3,'section']],[1,'positions']])
Z([[2,'!'],[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z(z[54])
Z([3,'strong'])
Z([3,'还没有模拟持仓'])
Z([3,'选择股票或 ETF，也可以先预览量化调仓。'])
Z(z[163])
Z([3,'ghost compact'])
Z([3,'选择策略'])
Z([3,'row slim hair label'])
Z(z[89])
Z([3,'标的 / 股数'])
Z([3,'priceCol right'])
Z([3,'现价 / 成本'])
Z([3,'valueCol right'])
Z([3,'市值 / 盈亏'])
Z([[6],[[7],[3,'a']],[3,'positions']])
Z(z[85])
Z(z[86])
Z([3,'hair pRow tap'])
Z(z[88])
Z([3,'row'])
Z(z[89])
Z(z[90])
Z([a,z[91][1]])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'quantity']],[3,' 股']])
Z([3,'priceCol num right'])
Z([a,[[6],[[7],[3,'item']],[3,'mark']]])
Z(z[230])
Z([a,[[6],[[7],[3,'item']],[3,'avgText']]])
Z([3,'valueCol num right'])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([a,z[94][2],[3,' small']])
Z([a,[[6],[[7],[3,'item']],[3,'pnlText']],z[42][2],[[6],[[7],[3,'item']],[3,'pct']]])
Z([3,'between ticker'])
Z([3,'grow clip'])
Z([a,z[93][1]])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'frozen']],[1,'估值冻结 · '],[1,'']],[[6],[[7],[3,'item']],[3,'day']]])
Z(z[51])
Z([3,'点持仓可买卖。现价、成本按美元折算，成本含模拟买入费用。'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'section']],[1,'trades']],[[2,'!'],[[6],[[7],[3,'trades']],[3,'length']]]])
Z(z[54])
Z([3,'暂无成交'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'section']],[1,'history']],[[6],[[7],[3,'a']],[3,'history']],[[7],[3,'trades']]])
Z([3,'id'])
Z([3,'hair pRow'])
Z(z[58])
Z(z[119])
Z([a,[3,'bold '],z[94][2]])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z(z[174])
Z([a,z[91][1]])
Z(z[152])
Z([a,[[6],[[7],[3,'item']],[3,'effect']]])
Z([3,'between small muted'])
Z([a,[[6],[[7],[3,'item']],[3,'stamp']],z[42][2],[[6],[[7],[3,'item']],[3,'source']]])
Z([a,[3,'余 '],[[6],[[7],[3,'item']],[3,'cashText']]])
Z([[6],[[7],[3,'item']],[3,'origin']])
Z([3,'tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'origin']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'scope']],[1,'all']],[1,' · 全账户调仓'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'scope']],[1,'cash']],[1,' · 只用现金'],[1,'']]]])
Z([[6],[[7],[3,'item']],[3,'automatic']])
Z(z[264])
Z([a,[[6],[[7],[3,'item']],[3,'trigger']],[3,' · '],[[6],[[7],[3,'item']],[3,'why']]])
Z([[6],[[7],[3,'item']],[3,'priceText']])
Z([3,'small subline'])
Z([a,z[231][1],[3,' 股 × '],[[6],[[7],[3,'item']],[3,'priceText']],[3,' · 模拟费 '],[[6],[[7],[3,'item']],[3,'fees']],[3,' · 行情 '],[[6],[[7],[3,'item']],[3,'when']]])
Z([[7],[3,'remaining']])
Z([3,'older'])
Z([3,'caption center link'])
Z([3,'查看更多记录'])
Z(z[79])
Z([3,'rules'])
Z([3,'between slim tap'])
Z(z[90])
Z([3,'账户明细与规则'])
Z(z[125])
Z([a,[[2,'?:'],[[7],[3,'showRules']],[1,'收起'],[1,'展开']]])
Z([[7],[3,'showRules']])
Z([3,'pad info'])
Z(z[58])
Z([a,z[115][1]])
Z(z[152])
Z([a,z[115][3]])
Z(z[58])
Z([3,'开户赠金'])
Z(z[152])
Z([3,'$1,000.00'])
Z(z[58])
Z([3,'已实现盈亏'])
Z(z[152])
Z([a,[[6],[[7],[3,'a']],[3,'closed']]])
Z(z[58])
Z([3,'累计模拟费用与滑点'])
Z(z[152])
Z([a,[[6],[[7],[3,'a']],[3,'feesText']]])
Z(z[58])
Z([3,'按已记录高点计算回撤'])
Z(z[152])
Z([a,[[6],[[7],[3,'a']],[3,'draw']]])
Z(z[112])
Z([3,'每个账户只能领取一次赠金。不可充值、提现、融资或卖空。单边滑点 0.15%，费用 0.08%，美股最小 0.001 股。默认按收盘价模拟。盘中模式仅使用有效的富途实时价，不向券商发出委托。'])
Z(z[51])
Z([a,[[2,'||'],[[6],[[7],[3,'job']],[3,'message']],[1,'跨市场 ETF 和汇率在「我的」更新。各证券按其标注日期估值。']]])
Z([[2,'==='],[[7],[3,'place']],[1,'choose']])
Z([3,'panel pad'])
Z(z[119])
Z([3,'query'])
Z([3,'field grow'])
Z([3,'44'])
Z([3,'搜索股票、ETF 代码或公司名称'])
Z([3,'placeholder'])
Z([[7],[3,'query']])
Z(z[317])
Z([3,'reset'])
Z(z[125])
Z([3,'清空'])
Z([3,'seg chooseSeg'])
Z([[7],[3,'filters']])
Z(z[197])
Z([3,'filter'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'filter']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[200])
Z([a,z[201][1]])
Z([3,'panel'])
Z([[7],[3,'canFind']])
Z([3,'find'])
Z([3,'option'])
Z([3,'link grow'])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在核验…'],[[2,'+'],[1,'联网查找美股代码 '],[[7],[3,'query']]]]])
Z(z[21])
Z([3,'/assets/forward.png'])
Z(z[214])
Z(z[89])
Z([a,[3,'证券 · '],[[7],[3,'count']]])
Z([3,'qPrice right'])
Z([3,'折算 USD'])
Z([3,'qMove right'])
Z([3,'涨跌幅'])
Z([[7],[3,'choices']])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[89])
Z(z[119])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'market']]])
Z(z[180])
Z([a,z[91][1]])
Z([3,'muted tiny'])
Z([a,[[6],[[7],[3,'item']],[3,'kindName']]])
Z(z[92])
Z([a,z[93][1]])
Z([3,'qPrice right num'])
Z([a,z[102][1]])
Z([a,[3,'ticker right '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'live']],[1,'autoGreen'],[1,'']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'live']],[[6],[[7],[3,'item']],[3,'when']],[[6],[[7],[3,'item']],[3,'day']]]])
Z([a,[3,'qMove right num '],z[94][2]])
Z([a,z[104][1]])
Z([[7],[3,'more']])
Z([3,'showMore'])
Z(z[274])
Z([3,'显示更多'])
Z([[2,'!'],[[6],[[7],[3,'choices']],[3,'length']]])
Z(z[54])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'filter']],[1,'held']],[1,'暂无可卖持仓'],[1,'没有匹配的证券，试试完整代码。']]])
Z([[2,'==='],[[7],[3,'filter']],[1,'held']])
Z(z[155])
Z(z[44])
Z(z[157])
Z([3,'选择买入标的'])
Z(z[51])
Z([3,'美股支持完整代码联网核验，其他市场使用电脑端已有日线和汇率的 ETF。模拟报价均以美元显示。'])
Z([[2,'==='],[[7],[3,'place']],[1,'trade']])
Z(z[310])
Z(z[155])
Z([3,'row gap2'])
Z(z[89])
Z(z[119])
Z([a,z[351][1],[[6],[[7],[3,'q']],[3,'market']]])
Z([a,[[6],[[7],[3,'q']],[3,'market']]])
Z([3,'ink loud'])
Z([a,[[6],[[7],[3,'q']],[3,'symbol']]])
Z(z[82])
Z([a,[[6],[[7],[3,'q']],[3,'kindName']]])
Z([3,'muted small clip'])
Z([a,[[6],[[7],[3,'q']],[3,'name']]])
Z([3,'row gap quoted'])
Z([3,'ink num'])
Z([a,[[6],[[7],[3,'q']],[3,'usd']]])
Z([a,[3,'num small '],[[6],[[7],[3,'q']],[3,'tone']]])
Z([a,[[6],[[7],[3,'q']],[3,'delta']]])
Z([a,z[94][1],z[396][2]])
Z(z[95])
Z([[6],[[7],[3,'q']],[3,'spark']])
Z(z[98])
Z(z[99])
Z([[7],[3,'item']])
Z(z[125])
Z([3,'切换'])
Z(z[58])
Z(z[112])
Z([a,[[6],[[7],[3,'q']],[3,'source']],z[268][2],[[6],[[7],[3,'q']],[3,'when']],[3,' · USD']])
Z([3,'favorite'])
Z([a,[3,'row small gap '],[[2,'?:'],[[7],[3,'starred']],[1,'amber'],[1,'muted']]])
Z(z[21])
Z([[2,'?:'],[[7],[3,'starred']],[1,'/assets/watch-on.png'],[1,'/assets/watch.png']])
Z([a,[[2,'?:'],[[7],[3,'starred']],[1,'已星标'],[1,'星标']],[3,'\n          ']])
Z([[2,'!=='],[[6],[[7],[3,'q']],[3,'currency']],[1,'USD']])
Z(z[112])
Z([a,[3,'原价 '],[[6],[[7],[3,'q']],[3,'localPrice']],z[115][2],[[6],[[7],[3,'q']],[3,'currency']],[3,'　1 '],[[6],[[7],[3,'q']],[3,'currency']],[3,' \x3d '],[[6],[[7],[3,'q']],[3,'rate']],[3,' USD']])
Z(z[107])
Z([3,'row actionbar'])
Z([3,'direction'])
Z([a,[3,'grow sidepick '],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'buy'],[1,'']]])
Z(z[157])
Z(z[158])
Z(z[419])
Z([a,z[420][1],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'sell']],[1,'sell'],[1,'']]])
Z(z[161])
Z(z[162])
Z([3,'between facts'])
Z(z[132])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'可用现金'],[1,'当前持仓']]])
Z(z[394])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[[6],[[7],[3,'a']],[3,'available']],[[2,'+'],[[6],[[7],[3,'q']],[3,'held']],[1,' 股']]]])
Z(z[427])
Z(z[132])
Z([3,'模拟成交价 · 含滑点'])
Z(z[394])
Z([a,[[6],[[7],[3,'calc']],[3,'price']]])
Z(z[427])
Z(z[174])
Z([3,'交易股数'])
Z([3,'portion'])
Z(z[125])
Z([3,'100'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[[2,'+'],[1,'最多可买 '],[[6],[[7],[3,'q']],[3,'limit']]],[[2,'+'],[1,'可卖 '],[[6],[[7],[3,'q']],[3,'held']]]],z[231][2]])
Z([3,'row stepper'])
Z([3,'adjust'])
Z(z[445])
Z([3,'-1'])
Z([3,'−'])
Z([3,'type'])
Z([3,'grow amountInput'])
Z([3,'13'])
Z([a,[3,'最小 '],[[6],[[7],[3,'q']],[3,'unit']],[3,' 股']])
Z(z[316])
Z([3,'digit'])
Z([[7],[3,'amount']])
Z(z[445])
Z(z[445])
Z([3,'1'])
Z([3,'＋'])
Z([3,'row percs'])
Z([[4],[[5],[[5],[[5],[[5],[1,25]],[1,50]],[1,75]],[1,100]]])
Z([3,'*this'])
Z(z[440])
Z([a,[3,'per grow '],[[2,'?:'],[[2,'==='],[[7],[3,'percent']],[[7],[3,'item']]],[1,'selected'],[1,'']]])
Z(z[403])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'item']],[1,100]],[1,'全部'],[[2,'+'],[[7],[3,'item']],[1,'%']]]])
Z([[2,'||'],[[6],[[7],[3,'calc']],[3,'error']],[[2,'&&'],[[6],[[7],[3,'q']],[3,'note']],[[2,'==='],[[7],[3,'side']],[1,'buy']]]])
Z([3,'warn small'])
Z([a,[[2,'||'],[[6],[[7],[3,'calc']],[3,'error']],[[6],[[7],[3,'q']],[3,'note']]]])
Z(z[427])
Z(z[132])
Z([3,'预估费用'])
Z(z[152])
Z([a,[[6],[[7],[3,'calc']],[3,'fee']]])
Z(z[427])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'预计扣款'],[1,'预计到账']]])
Z([3,'num ink loud'])
Z([a,[[6],[[7],[3,'calc']],[3,'total']]])
Z(z[51])
Z([a,[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'按有效的富途实时报价模拟，含手动持仓在内均由自动策略管理。'],[1,'最近一次收盘价为模拟参考价。']],[3,'每边计入 0.15% 滑点和 0.08% 费用。仅使用虚拟现金，不支持融资和卖空。']])
Z([3,'sticky-actions'])
Z([3,'preview'])
Z([a,[3,'act grow '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'amount']]],[[6],[[7],[3,'calc']],[3,'error']]],[[7],[3,'sending']]],[1,'disabled'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在计算…'],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'预览模拟买入'],[1,'预览模拟卖出']]]])
Z([[2,'==='],[[7],[3,'place']],[1,'auto']])
Z([3,'panel pad autoSummary'])
Z(z[58])
Z(z[119])
Z([a,z[179][1],z[179][2],z[0][3],z[179][4]])
Z(z[90])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'待同步'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'+'],[1,'已开启 · '],[[6],[[7],[3,'auto']],[3,'phaseText']]],[1,'自动交易已关闭']]]])
Z(z[355])
Z([a,[[2,'?:'],[[7],[3,'local']],[1,'本地双端共用'],[1,'Web 与微信共用']]])
Z([[6],[[7],[3,'auto']],[3,'enabled']])
Z([3,'autoTitle ink'])
Z([a,[[6],[[7],[3,'auto']],[3,'title']]])
Z([a,[3,'hint '],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'pending']],[1,'warn'],[1,'']]])
Z([a,[[6],[[7],[3,'auto']],[3,'message']]])
Z([[6],[[7],[3,'auto']],[3,'intraday']])
Z([3,'autoFacts'])
Z(z[58])
Z([3,'富途 OpenD'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'connected']],[1,'autoGreen'],[1,'premium']])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'connected']],[1,'已连接'],[1,'未连接']]])
Z(z[58])
Z([3,'调仓间隔'])
Z(z[174])
Z([a,[3,'每 '],[[6],[[7],[3,'auto']],[3,'minutes']],[3,' 分钟']])
Z(z[58])
Z([3,'选股信号日'])
Z(z[394])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'signalDay']],[1,'—']]])
Z(z[58])
Z([3,'止盈止损'])
Z(z[174])
Z([3,'随有效报价检查'])
Z([3,'riskGrid row'])
Z(z[89])
Z([3,'止盈'])
Z([3,'num autoGreen'])
Z([a,[3,'+'],[[6],[[7],[3,'risk']],[3,'takeBps']],[3,'%']])
Z(z[89])
Z([3,'止损'])
Z([3,'num lossText'])
Z([a,z[448],[[6],[[7],[3,'risk']],[3,'stopBps']],z[521][3]])
Z(z[89])
Z([3,'移动止损'])
Z([3,'num premium'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'risk']],[3,'trailBps']],[1,'0']],[1,'关闭'],[[2,'+'],[[2,'+'],[1,'−'],[[6],[[7],[3,'risk']],[3,'trailBps']]],[1,'%']]]])
Z(z[500])
Z(z[58])
Z([3,'调仓周期'])
Z(z[174])
Z([a,z[508][1],[[6],[[7],[3,'auto']],[3,'interval']],[3,' 个交易日']])
Z(z[58])
Z([3,'上次成功检查'])
Z(z[394])
Z([a,[[2,'||'],[[6],[[7],[3,'auto']],[3,'lastDay']],[1,'待首次执行']]])
Z([[6],[[7],[3,'auto']],[3,'retry']])
Z(z[58])
Z([3,'下次重试 · 北京时间'])
Z(z[394])
Z([a,[[6],[[7],[3,'auto']],[3,'retry']]])
Z(z[58])
Z([3,'上次调仓'])
Z(z[394])
Z([a,[[2,'||'],[[6],[[7],[3,'auto']],[3,'rebalanceDay']],[1,'—']]])
Z(z[58])
Z([3,'下次调仓'])
Z(z[174])
Z([a,[[2,'?:'],[[6],[[7],[3,'auto']],[3,'remaining']],[[2,'+'],[[6],[[7],[3,'auto']],[3,'remaining']],[1,' 个交易日后']],[1,'下个可用收盘']]])
Z(z[58])
Z([3,'止损检查'])
Z(z[174])
Z([3,'美东 16:20 后'])
Z(z[58])
Z([3,'开启来源'])
Z(z[174])
Z([a,[[6],[[7],[3,'auto']],[3,'operator']]])
Z(z[112])
Z([3,'自动交易管理全账户。关闭后保留现有持仓，切换策略或周期需重新开启。'])
Z([3,'between autoAmount'])
Z(z[185])
Z([3,'模拟总资产'])
Z([3,'num bold ink'])
Z([a,z[130][1]])
Z([3,'seg executionSeg'])
Z([3,'executionPick'])
Z([a,z[326][1],[[2,'?:'],[[2,'==='],[[7],[3,'execution']],[1,'close']],[1,'sel'],[1,'']]])
Z([3,'close'])
Z([3,'收盘调仓'])
Z(z[568])
Z([a,z[326][1],[[2,'?:'],[[2,'==='],[[7],[3,'execution']],[1,'live']],[1,'sel'],[1,'']]])
Z([3,'live'])
Z([3,'盘中实时'])
Z([[2,'==='],[[7],[3,'execution']],[1,'live']])
Z([3,'liveProbe'])
Z(z[58])
Z(z[119])
Z([a,z[179][1],[[2,'?:'],[[7],[3,'linkOK']],[1,'active'],[1,'pending']]])
Z(z[502])
Z([3,'probe'])
Z(z[44])
Z([a,[[2,'?:'],[[7],[3,'probing']],[1,'检查中…'],[1,'检查连接']]])
Z([a,z[497][1],[[2,'?:'],[[7],[3,'linkOK']],[1,''],[1,'warn']]])
Z([a,[[2,'||'],[[7],[3,'probed']],[1,'请在电脑上启动并登录 OpenD']]])
Z(z[112])
Z([3,'按收盘日线自动买卖和止损。启用后不再逐笔确认，两端均可关闭。'])
Z([[2,'!'],[[6],[[7],[3,'auto']],[3,'enabled']]])
Z(z[79])
Z(z[80])
Z(z[213])
Z([[7],[3,'options']])
Z([3,'key'])
Z([3,'autoPick'])
Z([3,'strategyItem row hair'])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([a,[3,'strategyTag '],z[94][2]])
Z([a,z[255][1]])
Z(z[89])
Z(z[180])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z(z[230])
Z([a,[[6],[[7],[3,'item']],[3,'caption']]])
Z([a,[3,'check '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'autoStrategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]],[1,'checked'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'autoStrategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]])
Z([3,'checkMark'])
Z(z[576])
Z([3,'section pad liveRisk'])
Z(z[58])
Z(z[90])
Z(z[506])
Z(z[264])
Z([3,'止盈止损随报价检查'])
Z(z[322])
Z([[7],[3,'minutesList']])
Z(z[462])
Z([3,'minutePick'])
Z([a,z[326][1],[[2,'?:'],[[2,'==='],[[7],[3,'minutes']],[[7],[3,'item']]],[1,'sel'],[1,'']]])
Z(z[403])
Z([a,[[7],[3,'item']],z[508][3]])
Z(z[517])
Z([[7],[3,'riskFields']])
Z(z[197])
Z(z[89])
Z([a,z[201][1]])
Z([3,'row riskBox'])
Z([a,[[6],[[7],[3,'item']],[1,1]],[3,'百分比']])
Z([3,'riskInput'])
Z([3,'grow num'])
Z(z[200])
Z([3,'6'])
Z(z[454])
Z([[6],[[7],[3,'risk']],[[6],[[7],[3,'item']],[1,0]]])
Z(z[521][3])
Z(z[112])
Z([3,'止盈止损按成本计算，移动止损跟踪持仓高点，填 0 关闭。'])
Z([3,'hint warn'])
Z([3,'管理全账户，包含手动持仓。开启后无需逐笔确认。'])
Z(z[107])
Z(z[58])
Z(z[90])
Z(z[532])
Z(z[264])
Z([3,'每日收盘检查止损'])
Z(z[322])
Z([[7],[3,'periods']])
Z(z[197])
Z([3,'frequency'])
Z([a,z[326][1],[[2,'?:'],[[2,'==='],[[7],[3,'interval']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[200])
Z([a,z[201][1]])
Z(z[638])
Z([3,'按全账户调仓，包括手动买入的持仓。手动策略的“只用现金”限制不适用于自动交易。'])
Z(z[499])
Z(z[79])
Z(z[80])
Z([3,'盘中监控'])
Z(z[264])
Z([3,'当地行情时间 · USD'])
Z([[2,'!'],[[6],[[6],[[7],[3,'auto']],[3,'rows']],[3,'length']]])
Z([3,'pad hint'])
Z([3,'等待有效报价。请保持电脑服务和富途 OpenD 在线。'])
Z([[6],[[7],[3,'auto']],[3,'rows']])
Z(z[85])
Z([3,'liveRow hair'])
Z(z[58])
Z(z[119])
Z(z[90])
Z([a,z[91][1]])
Z(z[355])
Z([a,[[6],[[7],[3,'item']],[3,'role']]])
Z([3,'num loud'])
Z([a,z[233][1]])
Z(z[58])
Z([a,[3,'tiny '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'eligible']],[1,'autoGreen'],[1,'premium']]])
Z([a,[[6],[[7],[3,'item']],[3,'state']]])
Z([3,'num tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z([[6],[[7],[3,'item']],[3,'qty']])
Z([3,'row riskGrid'])
Z(z[89])
Z([3,'持仓股数'])
Z(z[142])
Z([a,z[231][1]])
Z(z[89])
Z([3,'止盈价'])
Z(z[520])
Z([a,[[6],[[7],[3,'item']],[3,'target']]])
Z(z[89])
Z([3,'生效止损价'])
Z(z[524])
Z([a,[[6],[[7],[3,'item']],[3,'floor']]])
Z([[6],[[7],[3,'item']],[3,'stopType']])
Z(z[112])
Z([a,[[6],[[7],[3,'item']],[3,'stopType']]])
Z(z[107])
Z(z[90])
Z([a,[[6],[[7],[3,'autoStrategy']],[3,'title']],[3,' · 执行规则']])
Z([3,'hint description'])
Z([a,[[6],[[7],[3,'autoStrategy']],[3,'detail']]])
Z(z[576])
Z(z[112])
Z([3,'日线选股，仅在连续交易时段模拟成交。入选标的回到昨收及以上才增持，止盈止损退出后当天不自动买回。请保持本地服务与 OpenD 在线。休市、停牌、无权限、行情过期或断线时无法执行止损，恢复后自动继续，成交价可能偏离触发线。'])
Z(z[112])
Z([3,'保持电脑和本地服务运行。每个美股交易日 16:20（美东）起检查收盘，先卖后买。数据不足时暂缓，服务重启后按原设置继续。'])
Z([[6],[[6],[[7],[3,'auto']],[3,'history']],[3,'length']])
Z(z[79])
Z(z[80])
Z([3,'运行记录'])
Z(z[355])
Z([3,'最近 12 条 · 北京时间'])
Z([[6],[[7],[3,'auto']],[3,'history']])
Z(z[594])
Z([3,'autoLog hair'])
Z(z[58])
Z(z[90])
Z([a,z[255][1]])
Z([3,'tiny muted num'])
Z([a,z[261][1]])
Z([a,[3,'small '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'label']],[1,'暂缓执行']],[1,'warn'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'message']]])
Z(z[355])
Z([a,z[602][1],z[268][2],z[265][1],[[2,'?:'],[[6],[[7],[3,'item']],[3,'day']],[[2,'+'],[1,' · '],[[6],[[7],[3,'item']],[3,'day']]],[1,'']]])
Z([3,'note'])
Z([[6],[[7],[3,'item']],[3,'notes']])
Z(z[462])
Z(z[355])
Z([a,[[7],[3,'note']]])
Z(z[481])
Z(z[494])
Z([3,'autoStop'])
Z([a,[3,'act grow autoStop '],[[2,'?:'],[[7],[3,'sending']],[1,'disabled'],[1,'']]])
Z([3,'关闭自动交易'])
Z([3,'autoStart'])
Z([a,z[483][1],[[2,'?:'],[[2,'||'],[[7],[3,'sending']],[[7],[3,'offline']]],[1,'disabled'],[1,'']]])
Z([3,'开启自动交易'])
Z([[2,'==='],[[7],[3,'place']],[1,'strategy']])
Z(z[310])
Z(z[58])
Z(z[180])
Z([3,'资金范围'])
Z(z[152])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'cash']],[[6],[[7],[3,'a']],[3,'available']],[[6],[[7],[3,'a']],[3,'nav']]]])
Z(z[322])
Z([3,'scope'])
Z([a,z[326][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'cash']],[1,'sel'],[1,'']]])
Z([3,'cash'])
Z([3,'只用现金'])
Z(z[746])
Z([a,z[326][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'sel'],[1,'']]])
Z([3,'all'])
Z([3,'全账户调仓'])
Z([a,[3,'scopeNote '],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'warn'],[1,'muted']]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'按总资产重配，将列出需要卖出的持仓，含手动买入的证券。'],[1,'仅使用可用现金增持，不卖出现有持仓。']]])
Z(z[79])
Z(z[80])
Z([3,'选择量化策略'])
Z(z[593])
Z(z[594])
Z([3,'strategyPick'])
Z(z[596])
Z(z[597])
Z([a,z[598][1],z[94][2]])
Z([a,z[255][1]])
Z(z[89])
Z(z[180])
Z([a,z[602][1]])
Z(z[230])
Z([a,z[604][1]])
Z([a,z[605][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'strategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]],[1,'checked'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'strategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]])
Z(z[607])
Z(z[107])
Z(z[90])
Z([a,z[175][1],z[699][2]])
Z(z[700])
Z([a,[[6],[[7],[3,'strategy']],[3,'detail']]])
Z(z[112])
Z([3,'手动执行前需要确认，每笔增持至少 $1。策略和资金范围会同步到 Web。'])
Z(z[176])
Z(z[177])
Z(z[90])
Z(z[181])
Z(z[44])
Z([3,'设置自动调仓和止损 ›'])
Z(z[481])
Z(z[482])
Z([a,z[483][1],z[733][2]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'策略计算中…'],[1,'生成调仓清单']]])
Z([[2,'==='],[[7],[3,'place']],[1,'review']])
Z(z[310])
Z(z[58])
Z(z[59])
Z([a,[[6],[[7],[3,'review']],[3,'source']]])
Z(z[82])
Z([a,[3,'卖出 '],[[6],[[7],[3,'review']],[3,'sells']],[3,'　买入 '],[[6],[[7],[3,'review']],[3,'buys']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'review']],[3,'targets']],[3,'length']],[[2,'!=='],[[6],[[7],[3,'review']],[3,'source']],[1,'手动交易']]])
Z([a,z[497][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'warn'],[1,'']]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'全账户调仓 · 包含手动持仓'],[1,'只用现金 · 保留现有持仓']]])
Z([3,'row beforeAfter'])
Z(z[89])
Z(z[132])
Z([3,'交易前现金'])
Z(z[142])
Z([a,[[6],[[7],[3,'review']],[3,'start']]])
Z([3,'arrow'])
Z([3,'→'])
Z([3,'grow right'])
Z(z[132])
Z([3,'交易后现金'])
Z(z[142])
Z([a,[[6],[[7],[3,'review']],[3,'end']]])
Z(z[260])
Z([a,[3,'费用 '],[[6],[[7],[3,'review']],[3,'feesText']]])
Z([a,[3,'已计滑点 '],[[6],[[7],[3,'review']],[3,'slipText']]])
Z([[6],[[6],[[7],[3,'review']],[3,'orders']],[3,'length']])
Z(z[79])
Z(z[80])
Z([3,'模拟交易清单'])
Z(z[230])
Z([3,'先卖后买 · USD'])
Z([[6],[[7],[3,'review']],[3,'orders']])
Z(z[85])
Z([3,'pRow hair'])
Z(z[58])
Z(z[119])
Z([a,z[254][1],z[94][2]])
Z([a,z[255][1]])
Z(z[90])
Z([a,z[91][1]])
Z(z[142])
Z([a,z[262][2]])
Z([3,'between small subline'])
Z([a,z[231][1],z[271][2],[[6],[[7],[3,'item']],[3,'fill']]])
Z([a,z[815][1],[[6],[[7],[3,'item']],[3,'feeText']]])
Z(z[112])
Z([a,z[271][7],z[115][2],[[6],[[7],[3,'item']],[3,'referenceText']],z[268][2],z[268][3]])
Z([[6],[[6],[[7],[3,'review']],[3,'targets']],[3,'length']])
Z(z[107])
Z(z[90])
Z([3,'策略目标'])
Z([[6],[[7],[3,'review']],[3,'targets']])
Z(z[85])
Z(z[427])
Z(z[89])
Z([a,z[91][1]])
Z([3,'num priceCol right'])
Z([a,z[239][3]])
Z([3,'num valueCol right'])
Z([a,z[237][1]])
Z(z[112])
Z([3,'目标权重按所选资金范围计算，实际股数以清单为准。'])
Z([[6],[[6],[[7],[3,'review']],[3,'notes']],[3,'length']])
Z(z[107])
Z([[6],[[7],[3,'review']],[3,'notes']])
Z(z[462])
Z(z[112])
Z([a,z[621][1]])
Z(z[51])
Z([a,[[2,'?:'],[[6],[[7],[3,'review']],[3,'live']],[1,'采用富途实时价模拟，价格变化需重新预览。'],[1,'采用标注日期的收盘价模拟成交。']],[3,'确认仅改变模拟余额和持仓，不会向券商发出委托。']])
Z(z[481])
Z(z[5])
Z([3,'ghost'])
Z([3,'返回修改'])
Z(z[817])
Z([3,'confirm'])
Z([a,z[483][1],z[733][2]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'记账中…'],[1,'确认模拟成交']]])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_6);return __WXML_GLOBAL__.ops_cached.$gwx_6
}
function gz$gwx_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_7)return __WXML_GLOBAL__.ops_cached.$gwx_7
__WXML_GLOBAL__.ops_cached.$gwx_7=[];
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
Z([3,'lab'])
Z([3,'labLink'])
Z([3,'委托'])
Z([3,'上一只'])
Z([3,'step'])
Z([3,'tool arrowbtn'])
Z([3,'-1'])
Z([3,'smicon'])
Z(z[9])
Z([3,'下一只'])
Z(z[20])
Z(z[21])
Z([3,'1'])
Z(z[23])
Z([3,'/assets/forward.png'])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'读取行情…'])
Z([[7],[3,'error']])
Z(z[32])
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
Z(z[37])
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
Z([a,z[71][1],[[2,'?:'],[[7],[3,'moreActive']],[1,'sel'],[1,'']]])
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
Z(z[23])
Z([3,'/assets/expand.png'])
Z([a,[3,'chart-wrap '],[[2,'?:'],[[7],[3,'expanded']],[1,'tall'],[1,'']]])
Z([3,'touchEnd'])
Z(z[94])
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
Z(z[38])
Z([a,[[2,'?:'],[[7],[3,'chartError']],[1,'重试'],[1,'查看历史分钟']]])
Z([3,'chart-control between'])
Z([a,[3,'row source grow '],[[2,'?:'],[[2,'==='],[[7],[3,'src']],[1,'history']],[1,'warn'],[1,'muted']]])
Z(z[60])
Z([a,[[7],[3,'chartNote']]])
Z([3,'stamp'])
Z([a,[[7],[3,'stamp']]])
Z([[2,'!=='],[[7],[3,'cycle']],[1,'rt']])
Z([3,'row tune'])
Z([a,[3,'clip '],[[2,'?:'],[[7],[3,'stopNow']],[1,'amber'],[1,'muted']]])
Z([a,[[2,'||'],[[7],[3,'stopNow']],[[7],[3,'zoom']]]])
Z(z[114])
Z([3,'chart-control between indicators'])
Z([3,'toggleMA'])
Z([a,[3,'indicator '],[[2,'?:'],[[7],[3,'ma']],[1,'amber'],[1,'muted']]])
Z([3,'MA'])
Z([3,'toggleBoll'])
Z([a,z[121][1],[[2,'?:'],[[7],[3,'boll']],[1,'amber'],[1,'muted']]])
Z([3,'BOLL'])
Z([[2,'==='],[[7],[3,'cycle']],[1,'D']])
Z([3,'toggleStop'])
Z([a,z[121][1],[[2,'?:'],[[7],[3,'stop']],[1,'amber'],[1,'muted']]])
Z([3,'止损'])
Z([3,'separator'])
Z([3,'oscillator'])
Z([a,z[121][1],[[2,'?:'],[[2,'!'],[[7],[3,'osc']]],[1,'amber'],[1,'muted']]])
Z([3,'VOL'])
Z([3,'VOL'])
Z(z[131])
Z([a,z[121][1],[[2,'?:'],[[7],[3,'osc']],[1,'amber'],[1,'muted']]])
Z([3,'MACD'])
Z([3,'MACD'])
Z(z[43])
Z([3,'scale'])
Z([3,'ratio'])
Z([3,'1.3'])
Z([3,'−'])
Z(z[140])
Z(z[141])
Z([3,'0.75'])
Z([3,'＋'])
Z([3,'section lower'])
Z([3,'tabs hair subtabs'])
Z([[7],[3,'tabs']])
Z(z[69])
Z([3,'tab'])
Z([a,z[71][1],[[2,'?:'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[72])
Z([a,z[73][1]])
Z(z[11])
Z(z[37])
Z([3,'tiny muted'])
Z([3,'行情权限 ›'])
Z([[2,'==='],[[7],[3,'tab']],[1,'book']])
Z([[6],[[7],[3,'level']],[3,'ready']])
Z([3,'depth-top'])
Z([3,'between small'])
Z([3,'rise'])
Z([a,[3,'买盘 '],[[6],[[7],[3,'level']],[3,'pct']]])
Z(z[158])
Z([a,[[6],[[7],[3,'level']],[3,'count']],[3,' 档 · 份']])
Z([3,'fall'])
Z([a,[[6],[[7],[3,'level']],[3,'inverse']],[3,' 卖盘']])
Z([3,'compare'])
Z([a,[3,'width:'],[[6],[[7],[3,'level']],[3,'ratio']],[3,'%']])
Z([3,'depth-state between'])
Z(z[63])
Z([a,z[64][1],z[64][2]])
Z([a,[[2,'||'],[[7],[3,'issueBook']],[[2,'?:'],[[7],[3,'connected']],[1,'等待买卖盘数据'],[[7],[3,'status']]]]])
Z(z[37])
Z([3,'link'])
Z([3,'连接说明 ›'])
Z([3,'book'])
Z([[6],[[7],[3,'level']],[3,'rows']])
Z([3,'id'])
Z([3,'between row-book'])
Z([3,'row bid'])
Z([3,'shade'])
Z([a,z[171][1],[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'width']],z[171][3]])
Z([3,'tier'])
Z([a,[3,'买'],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'num rise grow'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'p']]])
Z([3,'num'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'v']]])
Z([3,'row ask'])
Z(z[184])
Z([a,z[171][1],[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'width']],z[171][3]])
Z(z[186])
Z([a,[3,'卖'],z[187][2]])
Z([3,'num fall grow'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'p']]])
Z(z[190])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'v']]])
Z([3,'caption'])
Z([a,[[2,'?:'],[[6],[[7],[3,'level']],[3,'ready']],[[2,'+'],[[2,'||'],[[6],[[7],[3,'level']],[3,'time']],[1,'时间以行情源为准']],[1,'　委托量按份显示']],[1,'仅展示富途实际返回的档位，空缺以 — 表示。']]])
Z([[2,'==='],[[7],[3,'tab']],[1,'ticks']])
Z([3,'between tick-head'])
Z([3,'muted tiny'])
Z([a,[[2,'?:'],[[6],[[7],[3,'ticks']],[3,'length']],[[2,'+'],[[2,'+'],[1,'最近 '],[[6],[[7],[3,'ticks']],[3,'length']]],[1,' 笔']],[1,'成交方向']]])
Z([3,'seg'])
Z([[7],[3,'filters']])
Z(z[69])
Z([3,'filter'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[1,0]],[[7],[3,'dir']]],[1,'sel'],[1,'']]])
Z(z[72])
Z([a,z[73][1]])
Z([3,'trades muted hair'])
Z([3,'当地时间'])
Z([3,'成交价'])
Z([3,'成交量'])
Z([3,'方向'])
Z([[7],[3,'ticks']])
Z([3,'seq'])
Z([3,'trades num'])
Z(z[55])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z(z[57][2])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([a,[[6],[[7],[3,'item']],[3,'volume']]])
Z(z[57][2])
Z([a,z[56][1]])
Z([[2,'!'],[[6],[[7],[3,'ticks']],[3,'length']]])
Z(z[32])
Z([3,'h2'])
Z([a,[[2,'||'],[[7],[3,'issueTape']],[[2,'?:'],[[7],[3,'connected']],[1,'暂无匹配成交'],[[7],[3,'status']]]]])
Z([3,'需要富途逐笔行情权限'])
Z(z[37])
Z(z[38])
Z([3,'查看连接'])
Z(z[201])
Z([a,[[6],[[6],[[7],[3,'ticks']],[1,0]],[3,'day']],[3,' · 交易所当地时间，主动买卖方向以行情源为准。']])
Z([3,'pad'])
Z(z[54])
Z(z[231])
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
Z(z[190])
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
Z(z[260])
Z(z[8])
Z([3,'/assets/folder.png'])
Z([3,'分组'])
Z([3,'analysis'])
Z(z[260])
Z(z[8])
Z([3,'/assets/chart.png'])
Z([3,'分析'])
Z([3,'practice'])
Z(z[260])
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
Z([3,'研究'])
Z([3,'tiny muted'])
Z([a,[[7],[3,'day']]])
Z([3,'load'])
Z([3,'tool'])
Z([3,'smicon'])
Z([3,'/assets/refresh.png'])
Z([3,'labStrip'])
Z([3,'lab'])
Z([3,'editor'])
Z([3,'策略工坊'])
Z(z[14])
Z([3,'test'])
Z([3,'分钟回测'])
Z(z[14])
Z([3,'audit'])
Z([3,'决策复盘'])
Z(z[14])
Z([3,'replay'])
Z([3,'行情演练'])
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
Z(z[40])
Z([a,[3,'CNY 收盘信号 · '],[[7],[3,'holding']],[3,' 只持仓参与换仓缓冲']])
Z([3,'section'])
Z(z[54])
Z([3,'动量排名'])
Z([3,'small muted'])
Z([3,'含缓冲得分'])
Z([3,'rankline label hair row'])
Z([3,'grow'])
Z([3,'标的'])
Z([3,'val'])
Z([3,'得分'])
Z(z[81])
Z([a,[[7],[3,'ma']],[3,' 偏离']])
Z([3,'status right'])
Z([3,'状态'])
Z([[7],[3,'rows']])
Z(z[61])
Z([3,'hair'])
Z([3,'toggle'])
Z([3,'rankline linebody row tap'])
Z(z[64])
Z([a,[3,'id num '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'item']],[3,'id']],[1,4]],[1,'amber'],[1,'muted']]])
Z([a,[[6],[[7],[3,'item']],[3,'id']]])
Z(z[79])
Z([3,'bold clip ink'])
Z([a,z[66][1]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([a,z[70][2]])
Z([a,[3,'val num '],[[6],[[7],[3,'item']],[3,'tone']]])
Z([a,[[6],[[7],[3,'item']],[3,'score']]])
Z([3,'val num'])
Z([a,[[6],[[7],[3,'item']],[3,'ma']]])
Z(z[85])
Z([a,[3,'labelstat '],[[6],[[7],[3,'item']],[3,'style']]])
Z([a,[[6],[[7],[3,'item']],[3,'status']]])
Z([[2,'==='],[[7],[3,'active']],[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'explain'])
Z([3,'between'])
Z([a,[[6],[[7],[3,'item']],[3,'reason']]])
Z(z[62])
Z(z[37])
Z(z[64])
Z([3,'报价 ›'])
Z([3,'row details'])
Z(z[79])
Z(z[7])
Z([3,'止损 ¥'])
Z([a,[[6],[[7],[3,'item']],[3,'stop']]])
Z(z[79])
Z(z[7])
Z([3,'年化波动'])
Z([a,[[6],[[7],[3,'item']],[3,'vol']]])
Z(z[79])
Z(z[7])
Z([3,'溢价'])
Z([a,[[6],[[7],[3,'item']],[3,'premium']]])
Z(z[79])
Z(z[7])
Z([3,'目标'])
Z([a,z[68][1]])
Z([[2,'!'],[[6],[[7],[3,'rows']],[3,'length']]])
Z(z[40])
Z([3,'暂无信号，请先在「我的」同步日线与汇率。'])
Z(z[40])
Z([3,'点一行展开止损价、波动率与诊断原因。缺少有效盘中估值的 QDII 暂停买入。'])
Z([[2,'==='],[[7],[3,'mode']],[1,'test']])
Z([3,'panel row filters'])
Z([3,'seg'])
Z([3,'frequency'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'freq']],[1,'W-FRI']],[1,'sel'],[1,'']]])
Z([3,'W-FRI'])
Z([3,'周频'])
Z(z[142])
Z([a,z[143][1],[[2,'?:'],[[2,'==='],[[7],[3,'freq']],[1,'ME']],[1,'sel'],[1,'']]])
Z([3,'ME'])
Z([3,'月频'])
Z(z[79])
Z([[7],[3,'choices']])
Z(z[28])
Z([3,'window'])
Z([a,[3,'frame '],[[2,'?:'],[[2,'==='],[[7],[3,'years']],[[6],[[7],[3,'item']],[1,0]]],[1,'amber bold'],[1,'']]])
Z(z[31])
Z([a,z[32][1]])
Z([[7],[3,'calculating']])
Z([3,'empty'])
Z([3,'正在按实际交易日回测…'])
Z([[7],[3,'testError']])
Z(z[158])
Z([a,[[7],[3,'testError']]])
Z([3,'run'])
Z([3,'ghost compact'])
Z([3,'重新计算'])
Z(z[53])
Z([3,'row stats'])
Z([[7],[3,'metrics']])
Z([3,'name'])
Z([3,'metric'])
Z([3,'label'])
Z([a,z[66][1]])
Z([a,z[67][1],[[6],[[7],[3,'item']],[3,'side']]])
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
Z(z[183])
Z([3,'navcanvas'])
Z([1,true])
Z([3,'returns'])
Z([3,'2d'])
Z(z[73])
Z(z[54])
Z([3,'月度收益'])
Z(z[171])
Z([3,'单位 %　·　左右滑动'])
Z([3,'heat'])
Z(z[186])
Z([1,false])
Z([3,'matrix row label'])
Z([3,'year'])
Z([3,'年份'])
Z([[7],[3,'monthHeaders']])
Z([3,'*this'])
Z([3,'cell'])
Z([a,[[7],[3,'item']]])
Z([[7],[3,'months']])
Z(z[198])
Z([3,'matrix row'])
Z([3,'year muted'])
Z([a,[[6],[[7],[3,'item']],[3,'year']]])
Z([3,'v'])
Z([[6],[[7],[3,'item']],[3,'cells']])
Z([3,'i'])
Z([a,[3,'cell num '],[[2,'?:'],[[6],[[7],[3,'v']],[3,'valid']],[1,'ink'],[1,'muted']]])
Z([a,[3,'background:'],[[6],[[7],[3,'v']],[3,'bg']]])
Z([a,[[6],[[7],[3,'v']],[3,'txt']]])
Z(z[40])
Z([3,'收益包含换手费用。历史无逐日 IOPV 时跳过溢价判断。部分年份的全年值仅覆盖样本区间。'])
Z([[6],[[7],[3,'events']],[3,'length']])
Z(z[73])
Z([3,'chead hair'])
Z([3,'风险事件'])
Z(z[171])
Z([a,[3,'共 '],[[6],[[7],[3,'events']],[3,'length']],[3,' 次']])
Z([[7],[3,'events']])
Z([3,'d'])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,4]],[[7],[3,'showAll']]])
Z([3,'option small'])
Z([3,'muted'])
Z([a,[[6],[[7],[3,'item']],[3,'d']]])
Z(z[79])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([3,'num'])
Z([a,[3,'风险回撤 '],[[6],[[7],[3,'item']],[3,'p']]])
Z([[2,'>'],[[6],[[7],[3,'events']],[3,'length']],[1,4]])
Z([3,'more'])
Z([3,'center link toggle'])
Z([a,[[2,'?:'],[[7],[3,'showAll']],[1,'收起'],[1,'展开全部']]])
Z([[7],[3,'showParams']])
Z(z[53])
Z(z[219])
Z([3,'轮动参数'])
Z([3,'params'])
Z(z[57])
Z(z[182])
Z([3,'恢复默认'])
Z([[7],[3,'params']])
Z([3,'key'])
Z([3,'option'])
Z(z[79])
Z([a,z[66][1]])
Z([3,'changeParam'])
Z([3,'field right'])
Z([[7],[3,'index']])
Z([3,'width:162rpx'])
Z([3,'digit'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'unit']]])
Z(z[40])
Z([3,'保存后将同步到 Web 端。修改前请先关闭自动交易。'])
Z([[7],[3,'paramError']])
Z(z[34])
Z([a,[[7],[3,'paramError']]])
Z([3,'pad row gap'])
Z(z[241])
Z([3,'ghost'])
Z([3,'cancel'])
Z([3,'取消'])
Z([3,'saveParams'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'saving']],[1,'保存中…'],[1,'保存并同步']]])
Z(z[53])
Z(z[219])
Z(z[240])
Z(z[241])
Z(z[57])
Z([3,'edit'])
Z([3,'编辑参数'])
Z([[7],[3,'rules']])
Z(z[28])
Z(z[247])
Z(z[227])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z(z[231])
Z([a,z[32][1]])
Z(z[40])
Z([3,'回测按实际周末或月末交易日换仓，非调仓日也检查止损。冷静期结束后重设风控高点。当前信号只基于日线及本地持仓，不会向券商提交委托。'])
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
Z([3,'lab'])
Z(z[24])
Z(z[9])
Z([3,'/assets/research-on.png'])
Z(z[14])
Z([3,'行情数据'])
Z([3,'link small'])
Z([3,'覆盖与任务'])
Z(z[31])
Z(z[32])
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
Z(z[56])
Z([3,'网关配对密钥'])
Z(z[58])
Z(z[59])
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
Z(z[45])
Z(z[14])
Z([3,'富途行情'])
Z([3,'small row gap'])
Z([a,z[49][1],[[2,'?:'],[[6],[[7],[3,'opend']],[3,'connected']],[1,'ok'],[1,'off']]])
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
Z(z[43])
Z(z[45])
Z(z[14])
Z([3,'涨跌颜色'])
Z([3,'seg'])
Z([3,'theme'])
Z([a,[3,'part '],[[2,'?:'],[[2,'!'],[[7],[3,'red']]],[1,'sel'],[1,'']]])
Z([3,'green'])
Z([3,'绿涨红跌'])
Z(z[113])
Z([a,z[114][1],[[2,'?:'],[[7],[3,'red']],[1,'sel'],[1,'']]])
Z([3,'red'])
Z([3,'红涨绿跌'])
Z([[7],[3,'storage']])
Z(z[43])
Z([3,'chead'])
Z([3,'本地数仓'])
Z(z[56])
Z([a,[3,'日线 '],[[7],[3,'today']]])
Z([3,'row counts hair'])
Z([[7],[3,'stats']])
Z([3,'1'])
Z([3,'count grow'])
Z([3,'num ink'])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z(z[56])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([3,'row pad gap2'])
Z([3,'job'])
Z([3,'ghost grow compact'])
Z([3,'premium'])
Z([a,[[2,'?:'],[[7],[3,'pricing']],[1,'刷新中…'],[1,'刷新 QDII 溢价']]])
Z(z[136])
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
Z(z[85])
Z([a,[[7],[3,'item']]])
Z([3,'logs'])
Z(z[45])
Z([3,'更新记录'])
Z(z[31])
Z([[2,'?:'],[[7],[3,'logging']],[1,'/assets/down.png'],[1,'/assets/forward.png']])
Z([[7],[3,'logging']])
Z([3,'pad desc'])
Z(z[56])
Z([a,[[7],[3,'update']]])
Z([[7],[3,'log']])
Z([3,'index'])
Z([a,z[160][1]])
Z([[2,'&&'],[[7],[3,'storage']],[[6],[[7],[3,'fx']],[3,'length']]])
Z(z[43])
Z([3,'chead hair'])
Z([3,'折算汇率'])
Z(z[56])
Z([3,'本地历史'])
Z([[7],[3,'fx']])
Z(z[145])
Z(z[45])
Z([3,'grow bold'])
Z([a,z[148][1]])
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
})(__WXML_GLOBAL__.ops_cached.$gwx_10);return __WXML_GLOBAL__.ops_cached.$gwx_10
}
function gz$gwx_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_11)return __WXML_GLOBAL__.ops_cached.$gwx_11
__WXML_GLOBAL__.ops_cached.$gwx_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'h1'])
Z([3,'自选'])
Z([3,'grow'])
Z([3,'lab'])
Z([3,'labLink'])
Z([3,'混合自选'])
Z([3,'编辑自选'])
Z([3,'manage'])
Z([3,'tool'])
Z([3,'icon'])
Z([3,'/assets/edit.png'])
Z([3,'搜索全球 ETF'])
Z([3,'market'])
Z(z[13])
Z(z[14])
Z([3,'/assets/search.png'])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'正在读取自选…'])
Z([[7],[3,'error']])
Z(z[22])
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
Z(z[37])
Z([1,false])
Z([3,'tabs'])
Z([[7],[3,'groups']])
Z([3,'id'])
Z([3,'switchGroup'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'group']],[[6],[[7],[3,'item']],[3,'id']]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([[7],[3,'emptyStore']])
Z(z[33])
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
Z([a,[3,'num small '],z[62][2]])
Z([a,[[6],[[7],[3,'item']],[3,'percent']]])
Z(z[33])
Z([3,'between feedline tap'])
Z([3,'row gap'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[7],[3,'live']]])
Z(z[68])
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
Z(z[56])
Z([3,'favorite'])
Z(z[57])
Z([3,'row quotes-row tap'])
Z(z[59])
Z(z[77])
Z([3,'clip stock'])
Z([a,z[61][1]])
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
Z([a,[3,'colprice num '],z[62][2]])
Z([a,z[63][1]])
Z(z[87])
Z([a,[3,'bubble num '],z[62][2]])
Z([a,z[65][1]])
Z([[2,'!'],[[7],[3,'count']]])
Z(z[22])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'group']],[1,'fav']],[1,'长按自选行即可设为星标'],[1,'此分组暂无标的']]])
Z(z[17])
Z([3,'watch-add center gap tap'])
Z([3,'smicon'])
Z([3,'/assets/add.png'])
Z([3,'添加全球 ETF'])
Z([3,'caption center'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'cny']],[1,'人民币按日线汇率折算'],[1,'走势为最近 36 个交易日']],[3,'　·　长按设星标']])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_11);return __WXML_GLOBAL__.ops_cached.$gwx_11
}
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['pages/analysis/index.wxml','pages/auth/index.wxml','pages/groups/index.wxml','pages/lab/index.wxml','pages/market/index.wxml','pages/paper/index.wxml','pages/portfolio/index.wxml','pages/quote/index.wxml','pages/research/index.wxml','pages/settings/index.wxml','pages/watch/index.wxml'];d_[x[0]]={}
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
cs.push("pages/lab/index.wxml:view:1:1")
var oVH=_n('view')
_rz(z,oVH,'class',0,e,s,gg)
cs.push("pages/lab/index.wxml:view:2:3")
var oXH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/lab/index.wxml:view:3:4")
var lYH=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/lab/index.wxml:view:4:5")
var t1H=_mz(z,'view',['ariaLabel',5,'bindtap',1,'class',2],[],e,s,gg)
var e2H=_oz(z,8,e,s,gg)
_(t1H,e2H)
cs.pop()
_(lYH,t1H)
cs.push("pages/lab/index.wxml:view:5:5")
var b3H=_n('view')
_rz(z,b3H,'class',9,e,s,gg)
var o4H=_oz(z,10,e,s,gg)
_(b3H,o4H)
cs.pop()
_(lYH,b3H)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,11,e,s,gg)){aZH.wxVkey=1
cs.push("pages/lab/index.wxml:view:6:5")
cs.push("pages/lab/index.wxml:view:6:5")
var x5H=_mz(z,'view',['bindtap',12,'class',1,'data-op',2],[],e,s,gg)
var o6H=_oz(z,15,e,s,gg)
_(x5H,o6H)
cs.pop()
_(aZH,x5H)
cs.pop()
}
aZH.wxXCkey=1
cs.pop()
_(oXH,lYH)
cs.pop()
_(oVH,oXH)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,16,e,s,gg)){cWH.wxVkey=1
cs.push("pages/lab/index.wxml:view:9:3")
cs.push("pages/lab/index.wxml:view:9:3")
var f7H=_n('view')
_rz(z,f7H,'class',17,e,s,gg)
var c8H=_v()
_(f7H,c8H)
cs.push("pages/lab/index.wxml:view:10:4")
var h9H=function(cAI,o0H,oBI,gg){
cs.push("pages/lab/index.wxml:view:10:4")
var aDI=_mz(z,'view',['bindtap',20,'class',1,'data-op',2,'data-v',3],[],cAI,o0H,gg)
cs.push("pages/lab/index.wxml:text:10:150")
var tEI=_n('text')
var eFI=_oz(z,24,cAI,o0H,gg)
_(tEI,eFI)
cs.pop()
_(aDI,tEI)
cs.push("pages/lab/index.wxml:text:10:177")
var bGI=_n('text')
var oHI=_oz(z,25,cAI,o0H,gg)
_(bGI,oHI)
cs.pop()
_(aDI,bGI)
cs.pop()
_(oBI,aDI)
return oBI
}
c8H.wxXCkey=2
_2z(z,18,h9H,e,s,gg,c8H,'item','index','index')
cs.pop()
cs.pop()
_(cWH,f7H)
cs.pop()
}
else{cWH.wxVkey=2
cs.push("pages/lab/index.wxml:block:12:3")
var xII=_v()
_(cWH,xII)
if(_oz(z,26,e,s,gg)){xII.wxVkey=1
cs.push("pages/lab/index.wxml:scroll-view:13:4")
cs.push("pages/lab/index.wxml:scroll-view:13:4")
var oNI=_mz(z,'scroll-view',['scrollX',-1,'class',27,'enhanced',1,'scrollIntoView',2,'showScrollbar',3],[],e,s,gg)
cs.push("pages/lab/index.wxml:view:14:5")
var cOI=_n('view')
_rz(z,cOI,'class',31,e,s,gg)
var oPI=_v()
_(cOI,oPI)
cs.push("pages/lab/index.wxml:view:14:24")
var lQI=function(tSI,aRI,eTI,gg){
cs.push("pages/lab/index.wxml:view:14:24")
var oVI=_mz(z,'view',['bindtap',34,'class',1,'data-op',2,'data-v',3,'id',4],[],tSI,aRI,gg)
var xWI=_oz(z,39,tSI,aRI,gg)
_(oVI,xWI)
cs.pop()
_(eTI,oVI)
return eTI
}
oPI.wxXCkey=2
_2z(z,32,lQI,e,s,gg,oPI,'item','index','*this')
cs.pop()
cs.pop()
_(oNI,cOI)
cs.pop()
_(xII,oNI)
cs.pop()
}
var oJI=_v()
_(cWH,oJI)
if(_oz(z,40,e,s,gg)){oJI.wxVkey=1
cs.push("pages/lab/index.wxml:view:16:4")
cs.push("pages/lab/index.wxml:view:16:4")
var oXI=_n('view')
_rz(z,oXI,'class',41,e,s,gg)
cs.push("pages/lab/index.wxml:text:16:44")
var fYI=_n('text')
_rz(z,fYI,'class',42,e,s,gg)
var cZI=_oz(z,43,e,s,gg)
_(fYI,cZI)
cs.pop()
_(oXI,fYI)
cs.push("pages/lab/index.wxml:view:16:79")
var h1I=_mz(z,'view',['bindtap',44,'class',1,'data-op',2],[],e,s,gg)
var o2I=_oz(z,47,e,s,gg)
_(h1I,o2I)
cs.pop()
_(oXI,h1I)
cs.pop()
_(oJI,oXI)
cs.pop()
}
var fKI=_v()
_(cWH,fKI)
if(_oz(z,48,e,s,gg)){fKI.wxVkey=1
cs.push("pages/lab/index.wxml:view:17:4")
cs.push("pages/lab/index.wxml:view:17:4")
var c3I=_n('view')
_rz(z,c3I,'class',49,e,s,gg)
var o4I=_oz(z,50,e,s,gg)
_(c3I,o4I)
cs.pop()
_(fKI,c3I)
cs.pop()
}
var l5I=_v()
_(cWH,l5I)
cs.push("pages/lab/index.wxml:view:18:4")
var a6I=function(e8I,t7I,b9I,gg){
cs.push("pages/lab/index.wxml:view:18:4")
var xAJ=_n('view')
_rz(z,xAJ,'class',55,e8I,t7I,gg)
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,56,e8I,t7I,gg)){oBJ.wxVkey=1
cs.push("pages/lab/index.wxml:view:19:5")
cs.push("pages/lab/index.wxml:view:19:5")
var fCJ=_n('view')
_rz(z,fCJ,'class',57,e8I,t7I,gg)
var cDJ=_oz(z,58,e8I,t7I,gg)
_(fCJ,cDJ)
cs.pop()
_(oBJ,fCJ)
cs.pop()
}
var hEJ=_v()
_(xAJ,hEJ)
cs.push("pages/lab/index.wxml:block:20:5")
var oFJ=function(oHJ,cGJ,lIJ,gg){
cs.push("pages/lab/index.wxml:block:20:5")
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,63,oHJ,cGJ,gg)){tKJ.wxVkey=1
cs.push("pages/lab/index.wxml:view:21:6")
cs.push("pages/lab/index.wxml:view:21:6")
var eLJ=_n('view')
_rz(z,eLJ,'class',64,oHJ,cGJ,gg)
var bMJ=_oz(z,65,oHJ,cGJ,gg)
_(eLJ,bMJ)
cs.pop()
_(tKJ,eLJ)
cs.pop()
}
else if(_oz(z,66,oHJ,cGJ,gg)){tKJ.wxVkey=2
cs.push("pages/lab/index.wxml:view:22:6")
cs.push("pages/lab/index.wxml:view:22:6")
var oNJ=_mz(z,'view',['bindtap',67,'class',1,'data-op',2,'data-v',3],[],oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:view:23:7")
var oPJ=_n('view')
_rz(z,oPJ,'class',71,oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:text:23:26")
var cRJ=_n('text')
_rz(z,cRJ,'class',72,oHJ,cGJ,gg)
var hSJ=_oz(z,73,oHJ,cGJ,gg)
_(cRJ,hSJ)
cs.pop()
_(oPJ,cRJ)
cs.push("pages/lab/index.wxml:text:23:60")
var oTJ=_n('text')
_rz(z,oTJ,'class',74,oHJ,cGJ,gg)
var cUJ=_oz(z,75,oHJ,cGJ,gg)
_(oTJ,cUJ)
cs.pop()
_(oPJ,oTJ)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,76,oHJ,cGJ,gg)){fQJ.wxVkey=1
cs.push("pages/lab/index.wxml:text:23:105")
cs.push("pages/lab/index.wxml:text:23:105")
var oVJ=_n('text')
_rz(z,oVJ,'class',77,oHJ,cGJ,gg)
var lWJ=_oz(z,78,oHJ,cGJ,gg)
_(oVJ,lWJ)
cs.pop()
_(fQJ,oVJ)
cs.pop()
}
fQJ.wxXCkey=1
cs.pop()
_(oNJ,oPJ)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,79,oHJ,cGJ,gg)){xOJ.wxVkey=1
cs.push("pages/lab/index.wxml:view:24:7")
cs.push("pages/lab/index.wxml:view:24:7")
var aXJ=_n('view')
_rz(z,aXJ,'class',80,oHJ,cGJ,gg)
var tYJ=_oz(z,81,oHJ,cGJ,gg)
_(aXJ,tYJ)
cs.pop()
_(xOJ,aXJ)
cs.pop()
}
xOJ.wxXCkey=1
cs.pop()
_(tKJ,oNJ)
cs.pop()
}
else if(_oz(z,82,oHJ,cGJ,gg)){tKJ.wxVkey=3
cs.push("pages/lab/index.wxml:view:26:6")
cs.push("pages/lab/index.wxml:view:26:6")
var eZJ=_n('view')
_rz(z,eZJ,'class',83,oHJ,cGJ,gg)
var b1J=_v()
_(eZJ,b1J)
cs.push("pages/lab/index.wxml:view:27:7")
var o2J=function(o4J,x3J,f5J,gg){
cs.push("pages/lab/index.wxml:view:27:7")
var h7J=_n('view')
_rz(z,h7J,'class',86,o4J,x3J,gg)
cs.push("pages/lab/index.wxml:view:27:63")
var o8J=_n('view')
var c9J=_oz(z,87,o4J,x3J,gg)
_(o8J,c9J)
cs.pop()
_(h7J,o8J)
cs.push("pages/lab/index.wxml:text:27:87")
var o0J=_n('text')
_rz(z,o0J,'class',88,o4J,x3J,gg)
var lAK=_oz(z,89,o4J,x3J,gg)
_(o0J,lAK)
cs.pop()
_(h7J,o0J)
cs.pop()
_(f5J,h7J)
return f5J
}
b1J.wxXCkey=2
_2z(z,84,o2J,oHJ,cGJ,gg,b1J,'item','index','index')
cs.pop()
cs.pop()
_(tKJ,eZJ)
cs.pop()
}
else if(_oz(z,90,oHJ,cGJ,gg)){tKJ.wxVkey=4
cs.push("pages/lab/index.wxml:view:29:6")
cs.push("pages/lab/index.wxml:view:29:6")
var aBK=_n('view')
_rz(z,aBK,'class',91,oHJ,cGJ,gg)
var tCK=_v()
_(aBK,tCK)
cs.push("pages/lab/index.wxml:view:30:7")
var eDK=function(oFK,bEK,xGK,gg){
cs.push("pages/lab/index.wxml:view:30:7")
var fIK=_mz(z,'view',['bindtap',94,'class',1,'data-disabled',2,'data-op',3,'data-v',4,'role',5],[],oFK,bEK,gg)
var cJK=_oz(z,100,oFK,bEK,gg)
_(fIK,cJK)
cs.pop()
_(xGK,fIK)
return xGK
}
tCK.wxXCkey=2
_2z(z,92,eDK,oHJ,cGJ,gg,tCK,'item','index','index')
cs.pop()
cs.pop()
_(tKJ,aBK)
cs.pop()
}
else if(_oz(z,101,oHJ,cGJ,gg)){tKJ.wxVkey=5
cs.push("pages/lab/index.wxml:view:32:6")
cs.push("pages/lab/index.wxml:view:32:6")
var hKK=_n('view')
_rz(z,hKK,'class',102,oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:text:33:7")
var cMK=_n('text')
var oNK=_oz(z,103,oHJ,cGJ,gg)
_(cMK,oNK)
cs.pop()
_(hKK,cMK)
var oLK=_v()
_(hKK,oLK)
if(_oz(z,104,oHJ,cGJ,gg)){oLK.wxVkey=1
cs.push("pages/lab/index.wxml:textarea:34:7")
cs.push("pages/lab/index.wxml:textarea:34:7")
var lOK=_mz(z,'textarea',['bindinput',105,'class',1,'data-key',2,'data-scale',3,'maxlength',4,'placeholder',5,'value',6],[],oHJ,cGJ,gg)
cs.pop()
_(oLK,lOK)
cs.pop()
}
else{oLK.wxVkey=2
cs.push("pages/lab/index.wxml:input:35:7")
cs.push("pages/lab/index.wxml:input:35:7")
var aPK=_mz(z,'input',['bindinput',112,'class',1,'data-key',2,'data-scale',3,'maxlength',4,'placeholder',5,'type',6,'value',7],[],oHJ,cGJ,gg)
cs.pop()
_(oLK,aPK)
cs.pop()
}
oLK.wxXCkey=1
cs.pop()
_(tKJ,hKK)
cs.pop()
}
else if(_oz(z,120,oHJ,cGJ,gg)){tKJ.wxVkey=6
cs.push("pages/lab/index.wxml:view:37:6")
cs.push("pages/lab/index.wxml:view:37:6")
var tQK=_mz(z,'view',['bindtap',121,'class',1,'data-i',2,'data-j',3,'data-key',4],[],oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:text:38:7")
var eRK=_n('text')
var bSK=_oz(z,126,oHJ,cGJ,gg)
_(eRK,bSK)
cs.pop()
_(tQK,eRK)
cs.push("pages/lab/index.wxml:text:38:31")
var oTK=_n('text')
_rz(z,oTK,'class',127,oHJ,cGJ,gg)
var xUK=_oz(z,128,oHJ,cGJ,gg)
_(oTK,xUK)
cs.pop()
_(tQK,oTK)
cs.push("pages/lab/index.wxml:text:38:67")
var oVK=_n('text')
_rz(z,oVK,'class',129,oHJ,cGJ,gg)
var fWK=_oz(z,130,oHJ,cGJ,gg)
_(oVK,fWK)
cs.pop()
_(tQK,oVK)
cs.pop()
_(tKJ,tQK)
cs.pop()
}
else if(_oz(z,131,oHJ,cGJ,gg)){tKJ.wxVkey=7
cs.push("pages/lab/index.wxml:view:40:6")
cs.push("pages/lab/index.wxml:view:40:6")
var cXK=_mz(z,'view',['bindtap',132,'class',1,'data-op',2,'data-v',3],[],oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:text:41:7")
var hYK=_n('text')
_rz(z,hYK,'class',136,oHJ,cGJ,gg)
var oZK=_oz(z,137,oHJ,cGJ,gg)
_(hYK,oZK)
cs.pop()
_(cXK,hYK)
cs.push("pages/lab/index.wxml:text:41:44")
var c1K=_n('text')
_rz(z,c1K,'class',138,oHJ,cGJ,gg)
var o2K=_oz(z,139,oHJ,cGJ,gg)
_(c1K,o2K)
cs.pop()
_(cXK,c1K)
cs.pop()
_(tKJ,cXK)
cs.pop()
}
else if(_oz(z,140,oHJ,cGJ,gg)){tKJ.wxVkey=8
cs.push("pages/lab/index.wxml:view:43:6")
cs.push("pages/lab/index.wxml:view:43:6")
var l3K=_n('view')
_rz(z,l3K,'class',141,oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:view:44:7")
var a4K=_n('view')
_rz(z,a4K,'class',142,oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:text:44:25")
var t5K=_n('text')
_rz(z,t5K,'class',143,oHJ,cGJ,gg)
var e6K=_oz(z,144,oHJ,cGJ,gg)
_(t5K,e6K)
cs.pop()
_(a4K,t5K)
cs.push("pages/lab/index.wxml:text:44:65")
var b7K=_n('text')
_rz(z,b7K,'class',145,oHJ,cGJ,gg)
var o8K=_oz(z,146,oHJ,cGJ,gg)
_(b7K,o8K)
cs.pop()
_(a4K,b7K)
cs.push("pages/lab/index.wxml:view:45:8")
var x9K=_mz(z,'view',['bindtap',147,'class',1,'data-op',2],[],oHJ,cGJ,gg)
var o0K=_oz(z,150,oHJ,cGJ,gg)
_(x9K,o0K)
cs.pop()
_(a4K,x9K)
cs.pop()
_(l3K,a4K)
cs.push("pages/lab/index.wxml:view:47:7")
var fAL=_n('view')
_rz(z,fAL,'class',151,oHJ,cGJ,gg)
var cBL=_oz(z,152,oHJ,cGJ,gg)
_(fAL,cBL)
cs.push("pages/lab/index.wxml:text:47:50")
var hCL=_n('text')
var oDL=_oz(z,153,oHJ,cGJ,gg)
_(hCL,oDL)
cs.pop()
_(fAL,hCL)
cs.pop()
_(l3K,fAL)
cs.pop()
_(tKJ,l3K)
cs.pop()
}
else if(_oz(z,154,oHJ,cGJ,gg)){tKJ.wxVkey=9
cs.push("pages/lab/index.wxml:view:49:6")
cs.push("pages/lab/index.wxml:view:49:6")
var cEL=_n('view')
_rz(z,cEL,'class',155,oHJ,cGJ,gg)
var oFL=_v()
_(cEL,oFL)
cs.push("pages/lab/index.wxml:view:50:7")
var lGL=function(tIL,aHL,eJL,gg){
cs.push("pages/lab/index.wxml:view:50:7")
var oLL=_n('view')
_rz(z,oLL,'class',158,tIL,aHL,gg)
cs.push("pages/lab/index.wxml:view:51:8")
var xML=_n('view')
_rz(z,xML,'class',159,tIL,aHL,gg)
cs.push("pages/lab/index.wxml:text:51:29")
var oNL=_n('text')
var fOL=_oz(z,160,tIL,aHL,gg)
_(oNL,fOL)
cs.pop()
_(xML,oNL)
var cPL=_oz(z,161,tIL,aHL,gg)
_(xML,cPL)
cs.pop()
_(oLL,xML)
cs.push("pages/lab/index.wxml:canvas:52:8")
var hQL=_mz(z,'canvas',['bindtouchcancel',162,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'class',4,'data-id',5,'id',6,'type',7],[],tIL,aHL,gg)
cs.pop()
_(oLL,hQL)
cs.pop()
_(eJL,oLL)
return eJL
}
oFL.wxXCkey=2
_2z(z,156,lGL,oHJ,cGJ,gg,oFL,'item','index','id')
cs.pop()
cs.pop()
_(tKJ,cEL)
cs.pop()
}
else if(_oz(z,170,oHJ,cGJ,gg)){tKJ.wxVkey=10
cs.push("pages/lab/index.wxml:canvas:55:6")
cs.push("pages/lab/index.wxml:canvas:55:6")
var oRL=_mz(z,'canvas',['bindtouchcancel',171,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'class',4,'data-id',5,'id',6,'type',7],[],oHJ,cGJ,gg)
cs.pop()
_(tKJ,oRL)
cs.pop()
}
else if(_oz(z,179,oHJ,cGJ,gg)){tKJ.wxVkey=11
cs.push("pages/lab/index.wxml:view:56:6")
cs.push("pages/lab/index.wxml:view:56:6")
var cSL=_n('view')
_rz(z,cSL,'class',180,oHJ,cGJ,gg)
cs.push("pages/lab/index.wxml:view:56:60")
var oTL=_n('view')
_rz(z,oTL,'style',181,oHJ,cGJ,gg)
cs.pop()
_(cSL,oTL)
cs.pop()
_(tKJ,cSL)
cs.pop()
}
else if(_oz(z,182,oHJ,cGJ,gg)){tKJ.wxVkey=12
cs.push("pages/lab/index.wxml:view:57:6")
cs.push("pages/lab/index.wxml:view:57:6")
var lUL=_n('view')
_rz(z,lUL,'class',183,oHJ,cGJ,gg)
var aVL=_v()
_(lUL,aVL)
cs.push("pages/lab/index.wxml:view:58:7")
var tWL=function(bYL,eXL,oZL,gg){
cs.push("pages/lab/index.wxml:view:58:7")
var o2L=_n('view')
_rz(z,o2L,'class',186,bYL,eXL,gg)
var f3L=_oz(z,187,bYL,eXL,gg)
_(o2L,f3L)
cs.push("pages/lab/index.wxml:view:58:90")
var c4L=_n('view')
_rz(z,c4L,'class',188,bYL,eXL,gg)
var h5L=_oz(z,189,bYL,eXL,gg)
_(c4L,h5L)
cs.pop()
_(o2L,c4L)
cs.pop()
_(oZL,o2L)
return oZL
}
aVL.wxXCkey=2
_2z(z,184,tWL,oHJ,cGJ,gg,aVL,'item','index','title')
cs.pop()
cs.pop()
_(tKJ,lUL)
cs.pop()
}
tKJ.wxXCkey=1
cs.pop()
return lIJ
}
hEJ.wxXCkey=2
_2z(z,61,oFJ,e8I,t7I,gg,hEJ,'r','j','index')
cs.pop()
oBJ.wxXCkey=1
cs.pop()
_(b9I,xAJ)
return b9I
}
l5I.wxXCkey=2
_2z(z,53,a6I,e,s,gg,l5I,'b','i','index')
cs.pop()
var cLI=_v()
_(cWH,cLI)
if(_oz(z,190,e,s,gg)){cLI.wxVkey=1
cs.push("pages/lab/index.wxml:view:62:4")
cs.push("pages/lab/index.wxml:view:62:4")
var o6L=_n('view')
_rz(z,o6L,'class',191,e,s,gg)
var c7L=_oz(z,192,e,s,gg)
_(o6L,c7L)
cs.pop()
_(cLI,o6L)
cs.pop()
}
var hMI=_v()
_(cWH,hMI)
if(_oz(z,193,e,s,gg)){hMI.wxVkey=1
cs.push("pages/lab/index.wxml:view:63:4")
cs.push("pages/lab/index.wxml:view:63:4")
var o8L=_n('view')
_rz(z,o8L,'class',194,e,s,gg)
var l9L=_v()
_(o8L,l9L)
cs.push("pages/lab/index.wxml:view:64:5")
var a0L=function(eBM,tAM,bCM,gg){
cs.push("pages/lab/index.wxml:view:64:5")
var xEM=_mz(z,'view',['bindtap',197,'class',1,'data-disabled',2,'data-op',3,'data-v',4,'role',5],[],eBM,tAM,gg)
var oFM=_oz(z,203,eBM,tAM,gg)
_(xEM,oFM)
cs.pop()
_(bCM,xEM)
return bCM
}
l9L.wxXCkey=2
_2z(z,195,a0L,e,s,gg,l9L,'item','index','index')
cs.pop()
cs.pop()
_(hMI,o8L)
cs.pop()
}
xII.wxXCkey=1
oJI.wxXCkey=1
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
cs.pop()
}
cWH.wxXCkey=1
cs.pop()
_(r,oVH)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_5()
cs.push("pages/market/index.wxml:view:1:1")
var cHM=_n('view')
_rz(z,cHM,'class',0,e,s,gg)
cs.push("pages/market/index.wxml:view:2:4")
var oJM=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/market/index.wxml:view:2:76")
var cKM=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oLM=_v()
_(cKM,oLM)
if(_oz(z,5,e,s,gg)){oLM.wxVkey=1
cs.push("pages/market/index.wxml:block:3:6")
cs.push("pages/market/index.wxml:view:3:41")
var lMM=_n('view')
_rz(z,lMM,'class',6,e,s,gg)
var aNM=_oz(z,7,e,s,gg)
_(lMM,aNM)
cs.pop()
_(oLM,lMM)
cs.push("pages/market/index.wxml:view:3:71")
var tOM=_n('view')
_rz(z,tOM,'class',8,e,s,gg)
cs.pop()
_(oLM,tOM)
cs.push("pages/market/index.wxml:view:3:97")
var ePM=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var bQM=_oz(z,11,e,s,gg)
_(ePM,bQM)
cs.push("pages/market/index.wxml:image:3:169")
var oRM=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(ePM,oRM)
cs.pop()
_(oLM,ePM)
cs.pop()
}
else{oLM.wxVkey=2
cs.push("pages/market/index.wxml:block:4:6")
cs.push("pages/market/index.wxml:view:4:21")
var xSM=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:image:4:66")
var oTM=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(xSM,oTM)
cs.pop()
_(oLM,xSM)
cs.push("pages/market/index.wxml:view:4:117")
var fUM=_n('view')
_rz(z,fUM,'class',18,e,s,gg)
var cVM=_oz(z,19,e,s,gg)
_(fUM,cVM)
cs.pop()
_(oLM,fUM)
cs.pop()
}
oLM.wxXCkey=1
cs.pop()
_(oJM,cKM)
cs.pop()
_(cHM,oJM)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,20,e,s,gg)){hIM.wxVkey=1
cs.push("pages/market/index.wxml:block:6:4")
cs.push("pages/market/index.wxml:view:7:6")
var a2M=_n('view')
_rz(z,a2M,'class',21,e,s,gg)
cs.push("pages/market/index.wxml:view:8:8")
var t3M=_n('view')
_rz(z,t3M,'class',22,e,s,gg)
cs.push("pages/market/index.wxml:image:8:40")
var b5M=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
cs.pop()
_(t3M,b5M)
cs.push("pages/market/index.wxml:input:9:10")
var o6M=_mz(z,'input',['bindconfirm',25,'bindinput',1,'class',2,'confirmType',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(t3M,o6M)
var e4M=_v()
_(t3M,e4M)
if(_oz(z,33,e,s,gg)){e4M.wxVkey=1
cs.push("pages/market/index.wxml:image:10:10")
cs.push("pages/market/index.wxml:image:10:10")
var x7M=_mz(z,'image',['bindtap',34,'class',1,'src',2],[],e,s,gg)
cs.pop()
_(e4M,x7M)
cs.pop()
}
e4M.wxXCkey=1
cs.pop()
_(a2M,t3M)
cs.push("pages/market/index.wxml:view:11:15")
var o8M=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var f9M=_oz(z,39,e,s,gg)
_(o8M,f9M)
cs.pop()
_(a2M,o8M)
cs.pop()
_(hIM,a2M)
var hWM=_v()
_(hIM,hWM)
if(_oz(z,40,e,s,gg)){hWM.wxVkey=1
cs.push("pages/market/index.wxml:view:13:6")
cs.push("pages/market/index.wxml:view:13:6")
var c0M=_n('view')
_rz(z,c0M,'class',41,e,s,gg)
var hAN=_v()
_(c0M,hAN)
cs.push("pages/market/index.wxml:view:14:8")
var oBN=function(oDN,cCN,lEN,gg){
cs.push("pages/market/index.wxml:view:14:8")
var tGN=_mz(z,'view',['bindtap',44,'class',1,'data-v',2],[],oDN,cCN,gg)
cs.push("pages/market/index.wxml:view:14:132")
var eHN=_n('view')
_rz(z,eHN,'class',47,oDN,cCN,gg)
var bIN=_oz(z,48,oDN,cCN,gg)
_(eHN,bIN)
cs.pop()
_(tGN,eHN)
cs.push("pages/market/index.wxml:view:14:171")
var oJN=_n('view')
_rz(z,oJN,'class',49,oDN,cCN,gg)
var xKN=_oz(z,50,oDN,cCN,gg)
_(oJN,xKN)
cs.pop()
_(tGN,oJN)
cs.pop()
_(lEN,tGN)
return lEN
}
hAN.wxXCkey=2
_2z(z,42,oBN,e,s,gg,hAN,'item','index','id')
cs.pop()
cs.pop()
_(hWM,c0M)
cs.pop()
}
else{hWM.wxVkey=2
cs.push("pages/market/index.wxml:scroll-view:16:6")
cs.push("pages/market/index.wxml:scroll-view:16:6")
var oLN=_mz(z,'scroll-view',['class',51,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:16:97")
var fMN=_n('view')
_rz(z,fMN,'class',54,e,s,gg)
var cNN=_v()
_(fMN,cNN)
cs.push("pages/market/index.wxml:view:17:8")
var hON=function(cQN,oPN,oRN,gg){
cs.push("pages/market/index.wxml:view:17:8")
var aTN=_mz(z,'view',['bindtap',57,'class',1,'data-v',2],[],cQN,oPN,gg)
var tUN=_oz(z,60,cQN,oPN,gg)
_(aTN,tUN)
cs.pop()
_(oRN,aTN)
return oRN
}
cNN.wxXCkey=2
_2z(z,55,hON,e,s,gg,cNN,'item','index','id')
cs.pop()
cs.pop()
_(oLN,fMN)
cs.pop()
_(hWM,oLN)
cs.pop()
}
var oXM=_v()
_(hIM,oXM)
if(_oz(z,61,e,s,gg)){oXM.wxVkey=1
cs.push("pages/market/index.wxml:view:19:6")
cs.push("pages/market/index.wxml:view:19:6")
var eVN=_n('view')
_rz(z,eVN,'class',62,e,s,gg)
var bWN=_oz(z,63,e,s,gg)
_(eVN,bWN)
cs.pop()
_(oXM,eVN)
cs.pop()
}
var cYM=_v()
_(hIM,cYM)
if(_oz(z,64,e,s,gg)){cYM.wxVkey=1
cs.push("pages/market/index.wxml:view:20:6")
cs.push("pages/market/index.wxml:view:20:6")
var oXN=_n('view')
_rz(z,oXN,'class',65,e,s,gg)
var xYN=_oz(z,66,e,s,gg)
_(oXN,xYN)
cs.push("pages/market/index.wxml:text:20:58")
var oZN=_mz(z,'text',['bindtap',67,'class',1],[],e,s,gg)
var f1N=_oz(z,69,e,s,gg)
_(oZN,f1N)
cs.pop()
_(oXN,oZN)
var c2N=_oz(z,70,e,s,gg)
_(oXN,c2N)
cs.push("pages/market/index.wxml:text:20:109")
var h3N=_mz(z,'text',['bindtap',71,'class',1],[],e,s,gg)
var o4N=_oz(z,73,e,s,gg)
_(h3N,o4N)
cs.pop()
_(oXN,h3N)
cs.pop()
_(cYM,oXN)
cs.pop()
}
var oZM=_v()
_(hIM,oZM)
if(_oz(z,74,e,s,gg)){oZM.wxVkey=1
cs.push("pages/market/index.wxml:view:21:6")
cs.push("pages/market/index.wxml:view:21:6")
var c5N=_n('view')
_rz(z,c5N,'class',75,e,s,gg)
var o6N=_oz(z,76,e,s,gg)
_(c5N,o6N)
cs.pop()
_(oZM,c5N)
cs.pop()
}
var l1M=_v()
_(hIM,l1M)
if(_oz(z,77,e,s,gg)){l1M.wxVkey=1
cs.push("pages/market/index.wxml:view:22:6")
cs.push("pages/market/index.wxml:view:22:6")
var l7N=_n('view')
_rz(z,l7N,'class',78,e,s,gg)
cs.push("pages/market/index.wxml:view:23:8")
var a8N=_n('view')
_rz(z,a8N,'class',79,e,s,gg)
var t9N=_oz(z,80,e,s,gg)
_(a8N,t9N)
cs.push("pages/market/index.wxml:text:23:43")
var e0N=_n('text')
_rz(z,e0N,'class',81,e,s,gg)
var bAO=_oz(z,82,e,s,gg)
_(e0N,bAO)
cs.pop()
_(a8N,e0N)
cs.pop()
_(l7N,a8N)
cs.push("pages/market/index.wxml:view:24:8")
var oBO=_n('view')
_rz(z,oBO,'class',83,e,s,gg)
var xCO=_v()
_(oBO,xCO)
cs.push("pages/market/index.wxml:view:25:10")
var oDO=function(cFO,fEO,hGO,gg){
cs.push("pages/market/index.wxml:view:25:10")
var cIO=_mz(z,'view',['bindtap',86,'class',1,'data-v',2],[],cFO,fEO,gg)
cs.push("pages/market/index.wxml:view:26:12")
var oJO=_n('view')
_rz(z,oJO,'class',89,cFO,fEO,gg)
var lKO=_oz(z,90,cFO,fEO,gg)
_(oJO,lKO)
cs.pop()
_(cIO,oJO)
cs.push("pages/market/index.wxml:view:27:12")
var aLO=_n('view')
_rz(z,aLO,'class',91,cFO,fEO,gg)
var tMO=_oz(z,92,cFO,fEO,gg)
_(aLO,tMO)
cs.pop()
_(cIO,aLO)
cs.push("pages/market/index.wxml:view:27:66")
var eNO=_n('view')
_rz(z,eNO,'class',93,cFO,fEO,gg)
var bOO=_oz(z,94,cFO,fEO,gg)
_(eNO,bOO)
cs.pop()
_(cIO,eNO)
cs.push("pages/market/index.wxml:view:28:12")
var oPO=_n('view')
_rz(z,oPO,'class',95,cFO,fEO,gg)
cs.push("pages/market/index.wxml:view:28:46")
var xQO=_n('view')
_rz(z,xQO,'class',96,cFO,fEO,gg)
cs.pop()
_(oPO,xQO)
var oRO=_v()
_(oPO,oRO)
cs.push("pages/market/index.wxml:view:28:72")
var fSO=function(hUO,cTO,oVO,gg){
cs.push("pages/market/index.wxml:view:28:72")
var oXO=_mz(z,'view',['class',100,'style',1],[],hUO,cTO,gg)
cs.pop()
_(oVO,oXO)
return oVO
}
oRO.wxXCkey=2
_2z(z,98,fSO,cFO,fEO,gg,oRO,'line','index','index')
cs.pop()
cs.pop()
_(cIO,oPO)
cs.push("pages/market/index.wxml:view:29:12")
var lYO=_n('view')
_rz(z,lYO,'class',102,cFO,fEO,gg)
var aZO=_oz(z,103,cFO,fEO,gg)
_(lYO,aZO)
cs.pop()
_(cIO,lYO)
cs.pop()
_(hGO,cIO)
return hGO
}
xCO.wxXCkey=2
_2z(z,84,oDO,e,s,gg,xCO,'item','index','symbol')
cs.pop()
cs.pop()
_(l7N,oBO)
cs.pop()
_(l1M,l7N)
cs.pop()
}
cs.push("pages/market/index.wxml:view:33:6")
var t1O=_n('view')
_rz(z,t1O,'class',104,e,s,gg)
cs.push("pages/market/index.wxml:view:34:8")
var x5O=_n('view')
_rz(z,x5O,'class',105,e,s,gg)
var o6O=_oz(z,106,e,s,gg)
_(x5O,o6O)
cs.push("pages/market/index.wxml:text:34:88")
var f7O=_n('text')
_rz(z,f7O,'class',107,e,s,gg)
var c8O=_oz(z,108,e,s,gg)
_(f7O,c8O)
cs.pop()
_(x5O,f7O)
cs.pop()
_(t1O,x5O)
var e2O=_v()
_(t1O,e2O)
if(_oz(z,109,e,s,gg)){e2O.wxVkey=1
cs.push("pages/market/index.wxml:view:35:8")
cs.push("pages/market/index.wxml:view:35:8")
var h9O=_mz(z,'view',['bindtap',110,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:36:10")
var o0O=_n('view')
_rz(z,o0O,'class',113,e,s,gg)
cs.push("pages/market/index.wxml:view:36:29")
var cAP=_n('view')
_rz(z,cAP,'class',114,e,s,gg)
var oBP=_oz(z,115,e,s,gg)
_(cAP,oBP)
cs.pop()
_(o0O,cAP)
cs.push("pages/market/index.wxml:view:36:68")
var lCP=_n('view')
_rz(z,lCP,'class',116,e,s,gg)
var aDP=_oz(z,117,e,s,gg)
_(lCP,aDP)
cs.pop()
_(o0O,lCP)
cs.pop()
_(h9O,o0O)
cs.push("pages/market/index.wxml:view:36:134")
var tEP=_n('view')
_rz(z,tEP,'class',118,e,s,gg)
var eFP=_oz(z,119,e,s,gg)
_(tEP,eFP)
cs.pop()
_(h9O,tEP)
cs.pop()
_(e2O,h9O)
cs.pop()
}
var bGP=_v()
_(t1O,bGP)
cs.push("pages/market/index.wxml:view:37:8")
var oHP=function(oJP,xIP,fKP,gg){
cs.push("pages/market/index.wxml:view:37:8")
var hMP=_mz(z,'view',['bindtap',122,'class',1,'data-v',2],[],oJP,xIP,gg)
cs.push("pages/market/index.wxml:view:38:10")
var cOP=_n('view')
_rz(z,cOP,'class',125,oJP,xIP,gg)
cs.push("pages/market/index.wxml:view:39:12")
var oPP=_n('view')
_rz(z,oPP,'class',126,oJP,xIP,gg)
var lQP=_oz(z,127,oJP,xIP,gg)
_(oPP,lQP)
cs.pop()
_(cOP,oPP)
cs.push("pages/market/index.wxml:view:40:12")
var aRP=_n('view')
_rz(z,aRP,'class',128,oJP,xIP,gg)
cs.push("pages/market/index.wxml:text:40:33")
var eTP=_n('text')
_rz(z,eTP,'class',129,oJP,xIP,gg)
var bUP=_oz(z,130,oJP,xIP,gg)
_(eTP,bUP)
cs.pop()
_(aRP,eTP)
var oVP=_oz(z,131,oJP,xIP,gg)
_(aRP,oVP)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,132,oJP,xIP,gg)){tSP.wxVkey=1
cs.push("pages/market/index.wxml:text:40:123")
cs.push("pages/market/index.wxml:text:40:123")
var xWP=_n('text')
_rz(z,xWP,'class',133,oJP,xIP,gg)
var oXP=_oz(z,134,oJP,xIP,gg)
_(xWP,oXP)
cs.pop()
_(tSP,xWP)
cs.pop()
}
tSP.wxXCkey=1
cs.pop()
_(cOP,aRP)
cs.pop()
_(hMP,cOP)
var oNP=_v()
_(hMP,oNP)
if(_oz(z,135,oJP,xIP,gg)){oNP.wxVkey=1
cs.push("pages/market/index.wxml:view:42:10")
cs.push("pages/market/index.wxml:view:42:10")
var fYP=_n('view')
_rz(z,fYP,'class',136,oJP,xIP,gg)
cs.push("pages/market/index.wxml:text:42:55")
var cZP=_n('text')
_rz(z,cZP,'class',137,oJP,xIP,gg)
var h1P=_oz(z,138,oJP,xIP,gg)
_(cZP,h1P)
cs.pop()
_(fYP,cZP)
cs.push("pages/market/index.wxml:view:42:101")
var o2P=_mz(z,'view',['catchtap',139,'class',1,'data-v',2],[],oJP,xIP,gg)
cs.push("pages/market/index.wxml:image:42:166")
var c3P=_mz(z,'image',['class',142,'src',1],[],oJP,xIP,gg)
cs.pop()
_(o2P,c3P)
cs.pop()
_(fYP,o2P)
cs.pop()
_(oNP,fYP)
cs.pop()
}
else{oNP.wxVkey=2
cs.push("pages/market/index.wxml:view:43:10")
cs.push("pages/market/index.wxml:view:43:10")
var o4P=_n('view')
_rz(z,o4P,'class',144,oJP,xIP,gg)
cs.push("pages/market/index.wxml:text:43:40")
var l5P=_n('text')
_rz(z,l5P,'class',145,oJP,xIP,gg)
var a6P=_oz(z,146,oJP,xIP,gg)
_(l5P,a6P)
cs.pop()
_(o4P,l5P)
cs.push("pages/market/index.wxml:view:43:85")
var t7P=_mz(z,'view',['catchtap',147,'class',1,'data-v',2],[],oJP,xIP,gg)
cs.push("pages/market/index.wxml:image:43:157")
var e8P=_mz(z,'image',['class',150,'src',1],[],oJP,xIP,gg)
cs.pop()
_(t7P,e8P)
cs.pop()
_(o4P,t7P)
cs.pop()
_(oNP,o4P)
cs.pop()
}
oNP.wxXCkey=1
cs.pop()
_(fKP,hMP)
return fKP
}
bGP.wxXCkey=2
_2z(z,120,oHP,e,s,gg,bGP,'item','index','symbol')
cs.pop()
var b3O=_v()
_(t1O,b3O)
if(_oz(z,152,e,s,gg)){b3O.wxVkey=1
cs.push("pages/market/index.wxml:view:45:8")
cs.push("pages/market/index.wxml:view:45:8")
var b9P=_n('view')
_rz(z,b9P,'class',153,e,s,gg)
var xAQ=_oz(z,154,e,s,gg)
_(b9P,xAQ)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,155,e,s,gg)){o0P.wxVkey=1
cs.push("pages/market/index.wxml:view:45:162")
cs.push("pages/market/index.wxml:view:45:162")
var oBQ=_n('view')
_rz(z,oBQ,'class',156,e,s,gg)
var fCQ=_oz(z,157,e,s,gg)
_(oBQ,fCQ)
cs.pop()
_(o0P,oBQ)
cs.pop()
}
o0P.wxXCkey=1
cs.pop()
_(b3O,b9P)
cs.pop()
}
var o4O=_v()
_(t1O,o4O)
if(_oz(z,158,e,s,gg)){o4O.wxVkey=1
cs.push("pages/market/index.wxml:view:46:8")
cs.push("pages/market/index.wxml:view:46:8")
var cDQ=_mz(z,'view',['bindtap',159,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:46:78")
var hEQ=_n('text')
_rz(z,hEQ,'class',161,e,s,gg)
var oFQ=_oz(z,162,e,s,gg)
_(hEQ,oFQ)
cs.pop()
_(cDQ,hEQ)
cs.push("pages/market/index.wxml:text:46:136")
var cGQ=_n('text')
var oHQ=_oz(z,163,e,s,gg)
_(cGQ,oHQ)
cs.pop()
_(cDQ,cGQ)
cs.pop()
_(o4O,cDQ)
cs.pop()
}
e2O.wxXCkey=1
b3O.wxXCkey=1
o4O.wxXCkey=1
cs.pop()
_(hIM,t1O)
cs.push("pages/market/index.wxml:view:48:6")
var lIQ=_n('view')
_rz(z,lIQ,'class',164,e,s,gg)
var aJQ=_oz(z,165,e,s,gg)
_(lIQ,aJQ)
cs.pop()
_(hIM,lIQ)
hWM.wxXCkey=1
oXM.wxXCkey=1
cYM.wxXCkey=1
oZM.wxXCkey=1
l1M.wxXCkey=1
cs.pop()
}
else{hIM.wxVkey=2
cs.push("pages/market/index.wxml:block:50:4")
cs.push("pages/market/index.wxml:view:51:6")
var bMQ=_n('view')
_rz(z,bMQ,'class',166,e,s,gg)
cs.push("pages/market/index.wxml:view:52:8")
var oNQ=_n('view')
_rz(z,oNQ,'class',167,e,s,gg)
cs.push("pages/market/index.wxml:text:52:30")
var xOQ=_n('text')
_rz(z,xOQ,'class',168,e,s,gg)
var oPQ=_oz(z,169,e,s,gg)
_(xOQ,oPQ)
cs.pop()
_(oNQ,xOQ)
cs.push("pages/market/index.wxml:text:52:97")
var fQQ=_n('text')
_rz(z,fQQ,'class',170,e,s,gg)
var cRQ=_oz(z,171,e,s,gg)
_(fQQ,cRQ)
cs.pop()
_(oNQ,fQQ)
cs.push("pages/market/index.wxml:text:52:141")
var hSQ=_n('text')
_rz(z,hSQ,'class',172,e,s,gg)
var oTQ=_oz(z,173,e,s,gg)
_(hSQ,oTQ)
cs.pop()
_(oNQ,hSQ)
cs.pop()
_(bMQ,oNQ)
cs.push("pages/market/index.wxml:view:53:8")
var cUQ=_n('view')
_rz(z,cUQ,'class',174,e,s,gg)
var oVQ=_oz(z,175,e,s,gg)
_(cUQ,oVQ)
cs.pop()
_(bMQ,cUQ)
cs.push("pages/market/index.wxml:view:54:8")
var lWQ=_n('view')
_rz(z,lWQ,'class',176,e,s,gg)
cs.push("pages/market/index.wxml:view:54:30")
var aXQ=_n('view')
_rz(z,aXQ,'class',177,e,s,gg)
cs.push("pages/market/index.wxml:text:54:72")
var tYQ=_n('text')
_rz(z,tYQ,'class',178,e,s,gg)
var eZQ=_oz(z,179,e,s,gg)
_(tYQ,eZQ)
cs.pop()
_(aXQ,tYQ)
cs.push("pages/market/index.wxml:text:54:124")
var b1Q=_n('text')
_rz(z,b1Q,'class',180,e,s,gg)
var o2Q=_oz(z,181,e,s,gg)
_(b1Q,o2Q)
cs.pop()
_(aXQ,b1Q)
cs.push("pages/market/index.wxml:text:54:173")
var x3Q=_n('text')
_rz(z,x3Q,'class',182,e,s,gg)
var o4Q=_oz(z,183,e,s,gg)
_(x3Q,o4Q)
cs.pop()
_(aXQ,x3Q)
cs.pop()
_(lWQ,aXQ)
cs.push("pages/market/index.wxml:view:55:10")
var f5Q=_n('view')
_rz(z,f5Q,'class',184,e,s,gg)
cs.push("pages/market/index.wxml:view:55:49")
var c6Q=_n('view')
_rz(z,c6Q,'class',185,e,s,gg)
cs.pop()
_(f5Q,c6Q)
var h7Q=_v()
_(f5Q,h7Q)
cs.push("pages/market/index.wxml:view:55:75")
var o8Q=function(o0Q,c9Q,lAR,gg){
cs.push("pages/market/index.wxml:view:55:75")
var tCR=_mz(z,'view',['class',188,'style',1],[],o0Q,c9Q,gg)
cs.pop()
_(lAR,tCR)
return lAR
}
h7Q.wxXCkey=2
_2z(z,186,o8Q,e,s,gg,h7Q,'item','index','index')
cs.pop()
cs.pop()
_(lWQ,f5Q)
cs.pop()
_(bMQ,lWQ)
cs.push("pages/market/index.wxml:view:57:8")
var eDR=_n('view')
_rz(z,eDR,'class',190,e,s,gg)
var bER=_oz(z,191,e,s,gg)
_(eDR,bER)
cs.pop()
_(bMQ,eDR)
cs.pop()
_(hIM,bMQ)
cs.push("pages/market/index.wxml:view:59:6")
var oFR=_n('view')
_rz(z,oFR,'class',192,e,s,gg)
cs.push("pages/market/index.wxml:view:60:8")
var oHR=_n('view')
_rz(z,oHR,'class',193,e,s,gg)
cs.push("pages/market/index.wxml:text:60:29")
var fIR=_n('text')
_rz(z,fIR,'class',194,e,s,gg)
var cJR=_oz(z,195,e,s,gg)
_(fIR,cJR)
cs.pop()
_(oHR,fIR)
cs.push("pages/market/index.wxml:input:60:68")
var hKR=_mz(z,'input',['bindinput',196,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(oHR,hKR)
cs.pop()
_(oFR,oHR)
cs.push("pages/market/index.wxml:view:61:8")
var oLR=_n('view')
_rz(z,oLR,'class',201,e,s,gg)
cs.push("pages/market/index.wxml:view:61:29")
var cMR=_n('view')
_rz(z,cMR,'class',202,e,s,gg)
var oNR=_oz(z,203,e,s,gg)
_(cMR,oNR)
cs.pop()
_(oLR,cMR)
cs.push("pages/market/index.wxml:view:61:67")
var lOR=_n('view')
_rz(z,lOR,'class',204,e,s,gg)
cs.push("pages/market/index.wxml:view:61:85")
var aPR=_mz(z,'view',['bindtap',205,'class',1,'data-v',2],[],e,s,gg)
var tQR=_oz(z,208,e,s,gg)
_(aPR,tQR)
cs.pop()
_(lOR,aPR)
cs.push("pages/market/index.wxml:view:61:179")
var eRR=_mz(z,'view',['bindtap',209,'class',1,'data-v',2],[],e,s,gg)
var bSR=_oz(z,212,e,s,gg)
_(eRR,bSR)
cs.pop()
_(lOR,eRR)
cs.pop()
_(oLR,lOR)
cs.pop()
_(oFR,oLR)
cs.push("pages/market/index.wxml:view:62:8")
var oTR=_n('view')
_rz(z,oTR,'class',213,e,s,gg)
cs.push("pages/market/index.wxml:text:62:29")
var xUR=_n('text')
_rz(z,xUR,'class',214,e,s,gg)
var oVR=_oz(z,215,e,s,gg)
_(xUR,oVR)
cs.pop()
_(oTR,xUR)
cs.push("pages/market/index.wxml:input:62:65")
var fWR=_mz(z,'input',['bindinput',216,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(oTR,fWR)
cs.pop()
_(oFR,oTR)
cs.push("pages/market/index.wxml:view:63:8")
var cXR=_n('view')
_rz(z,cXR,'class',221,e,s,gg)
cs.push("pages/market/index.wxml:text:63:29")
var hYR=_n('text')
_rz(z,hYR,'class',222,e,s,gg)
var oZR=_oz(z,223,e,s,gg)
_(hYR,oZR)
cs.pop()
_(cXR,hYR)
cs.push("pages/market/index.wxml:input:63:68")
var c1R=_mz(z,'input',['bindinput',224,'class',1,'data-v',2,'disabled',3,'maxlength',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(cXR,c1R)
cs.pop()
_(oFR,cXR)
cs.push("pages/market/index.wxml:view:64:8")
var o2R=_n('view')
_rz(z,o2R,'class',231,e,s,gg)
cs.push("pages/market/index.wxml:text:64:29")
var l3R=_n('text')
_rz(z,l3R,'class',232,e,s,gg)
var a4R=_oz(z,233,e,s,gg)
_(l3R,a4R)
cs.pop()
_(o2R,l3R)
cs.push("pages/market/index.wxml:input:64:67")
var t5R=_mz(z,'input',['bindinput',234,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(o2R,t5R)
cs.pop()
_(oFR,o2R)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,239,e,s,gg)){xGR.wxVkey=1
cs.push("pages/market/index.wxml:view:65:8")
cs.push("pages/market/index.wxml:view:65:8")
var e6R=_mz(z,'view',['bindtap',240,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:65:83")
var b7R=_n('text')
_rz(z,b7R,'class',242,e,s,gg)
var o8R=_oz(z,243,e,s,gg)
_(b7R,o8R)
cs.pop()
_(e6R,b7R)
cs.push("pages/market/index.wxml:text:65:126")
var x9R=_n('text')
_rz(z,x9R,'class',244,e,s,gg)
var o0R=_oz(z,245,e,s,gg)
_(x9R,o0R)
cs.pop()
_(e6R,x9R)
cs.push("pages/market/index.wxml:view:65:195")
var fAS=_n('view')
_rz(z,fAS,'class',246,e,s,gg)
var cBS=_v()
_(fAS,cBS)
if(_oz(z,247,e,s,gg)){cBS.wxVkey=1
cs.push("pages/market/index.wxml:image:65:251")
cs.push("pages/market/index.wxml:image:65:251")
var hCS=_mz(z,'image',['class',248,'src',1],[],e,s,gg)
cs.pop()
_(cBS,hCS)
cs.pop()
}
cBS.wxXCkey=1
cs.pop()
_(e6R,fAS)
cs.pop()
_(xGR,e6R)
cs.pop()
}
xGR.wxXCkey=1
cs.pop()
_(hIM,oFR)
var tKQ=_v()
_(hIM,tKQ)
if(_oz(z,250,e,s,gg)){tKQ.wxVkey=1
cs.push("pages/market/index.wxml:view:67:6")
cs.push("pages/market/index.wxml:view:67:6")
var oDS=_n('view')
_rz(z,oDS,'class',251,e,s,gg)
cs.push("pages/market/index.wxml:view:67:58")
var cES=_n('view')
_rz(z,cES,'class',252,e,s,gg)
var oFS=_oz(z,253,e,s,gg)
_(cES,oFS)
cs.pop()
_(oDS,cES)
cs.push("pages/market/index.wxml:view:67:110")
var lGS=_n('view')
_rz(z,lGS,'class',254,e,s,gg)
var aHS=_v()
_(lGS,aHS)
cs.push("pages/market/index.wxml:view:67:141")
var tIS=function(bKS,eJS,oLS,gg){
cs.push("pages/market/index.wxml:view:67:141")
var oNS=_mz(z,'view',['bindtap',257,'class',1,'data-v',2],[],bKS,eJS,gg)
var fOS=_oz(z,260,bKS,eJS,gg)
_(oNS,fOS)
cs.pop()
_(oLS,oNS)
return oLS
}
aHS.wxXCkey=2
_2z(z,255,tIS,e,s,gg,aHS,'item','index','*this')
cs.pop()
cs.pop()
_(oDS,lGS)
cs.pop()
_(tKQ,oDS)
cs.pop()
}
cs.push("pages/market/index.wxml:view:68:6")
var cPS=_n('view')
_rz(z,cPS,'class',261,e,s,gg)
var hQS=_oz(z,262,e,s,gg)
_(cPS,hQS)
cs.pop()
_(hIM,cPS)
var eLQ=_v()
_(hIM,eLQ)
if(_oz(z,263,e,s,gg)){eLQ.wxVkey=1
cs.push("pages/market/index.wxml:view:69:6")
cs.push("pages/market/index.wxml:view:69:6")
var oRS=_n('view')
_rz(z,oRS,'class',264,e,s,gg)
var cSS=_oz(z,265,e,s,gg)
_(oRS,cSS)
cs.pop()
_(eLQ,oRS)
cs.pop()
}
cs.push("pages/market/index.wxml:view:70:6")
var oTS=_n('view')
_rz(z,oTS,'class',266,e,s,gg)
var lUS=_v()
_(oTS,lUS)
if(_oz(z,267,e,s,gg)){lUS.wxVkey=1
cs.push("pages/market/index.wxml:view:71:8")
cs.push("pages/market/index.wxml:view:71:8")
var aVS=_mz(z,'view',['bindtap',268,'class',1,'data-v',2],[],e,s,gg)
var tWS=_oz(z,271,e,s,gg)
_(aVS,tWS)
cs.pop()
_(lUS,aVS)
cs.pop()
}
cs.push("pages/market/index.wxml:view:72:8")
var eXS=_mz(z,'view',['bindtap',272,'class',1,'data-v',2],[],e,s,gg)
var bYS=_oz(z,275,e,s,gg)
_(eXS,bYS)
cs.pop()
_(oTS,eXS)
lUS.wxXCkey=1
cs.pop()
_(hIM,oTS)
tKQ.wxXCkey=1
eLQ.wxXCkey=1
cs.pop()
}
cs.push("pages/market/index.wxml:view:75:4")
var oZS=_n('view')
_rz(z,oZS,'class',276,e,s,gg)
cs.pop()
_(cHM,oZS)
hIM.wxXCkey=1
cs.pop()
_(r,cHM)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_6()
cs.push("pages/paper/index.wxml:view:1:1")
var o2S=_n('view')
_rz(z,o2S,'class',0,e,s,gg)
cs.push("pages/paper/index.wxml:view:2:4")
var o8S=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:2:76")
var l9S=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:3:6")
var eBT=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:3:49")
var bCT=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(eBT,bCT)
cs.pop()
_(l9S,eBT)
cs.push("pages/paper/index.wxml:view:4:6")
var oDT=_n('view')
_rz(z,oDT,'class',9,e,s,gg)
var xET=_oz(z,10,e,s,gg)
_(oDT,xET)
cs.pop()
_(l9S,oDT)
var a0S=_v()
_(l9S,a0S)
if(_oz(z,11,e,s,gg)){a0S.wxVkey=1
cs.push("pages/paper/index.wxml:view:5:6")
cs.push("pages/paper/index.wxml:view:5:6")
var oFT=_mz(z,'view',['bindtap',12,'class',1,'data-tab',2],[],e,s,gg)
var fGT=_oz(z,15,e,s,gg)
_(oFT,fGT)
cs.pop()
_(a0S,oFT)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:6:6")
var cHT=_n('view')
_rz(z,cHT,'class',16,e,s,gg)
var hIT=_oz(z,17,e,s,gg)
_(cHT,hIT)
cs.pop()
_(l9S,cHT)
var tAT=_v()
_(l9S,tAT)
if(_oz(z,18,e,s,gg)){tAT.wxVkey=1
cs.push("pages/paper/index.wxml:view:7:6")
cs.push("pages/paper/index.wxml:view:7:6")
var oJT=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:7:69")
var cKT=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
cs.pop()
_(oJT,cKT)
cs.pop()
_(tAT,oJT)
cs.pop()
}
a0S.wxXCkey=1
tAT.wxXCkey=1
cs.pop()
_(o8S,l9S)
cs.pop()
_(o2S,o8S)
var f3S=_v()
_(o2S,f3S)
if(_oz(z,23,e,s,gg)){f3S.wxVkey=1
cs.push("pages/paper/index.wxml:view:9:4")
cs.push("pages/paper/index.wxml:view:9:4")
var oLT=_n('view')
_rz(z,oLT,'class',24,e,s,gg)
cs.push("pages/paper/index.wxml:view:10:6")
var lMT=_mz(z,'view',['bindtap',25,'data-tab',1],[],e,s,gg)
var aNT=_oz(z,27,e,s,gg)
_(lMT,aNT)
cs.pop()
_(oLT,lMT)
cs.push("pages/paper/index.wxml:view:11:6")
var tOT=_mz(z,'view',['bindtap',28,'data-tab',1],[],e,s,gg)
var ePT=_oz(z,30,e,s,gg)
_(tOT,ePT)
cs.pop()
_(oLT,tOT)
cs.push("pages/paper/index.wxml:view:12:6")
var bQT=_mz(z,'view',['bindtap',31,'data-tab',1],[],e,s,gg)
var oRT=_oz(z,33,e,s,gg)
_(bQT,oRT)
cs.pop()
_(oLT,bQT)
cs.push("pages/paper/index.wxml:view:13:6")
var xST=_mz(z,'view',['bindtap',34,'data-tab',1],[],e,s,gg)
var oTT=_oz(z,36,e,s,gg)
_(xST,oTT)
cs.pop()
_(oLT,xST)
cs.pop()
_(f3S,oLT)
cs.pop()
}
var c4S=_v()
_(o2S,c4S)
if(_oz(z,37,e,s,gg)){c4S.wxVkey=1
cs.push("pages/paper/index.wxml:view:15:4")
cs.push("pages/paper/index.wxml:view:15:4")
var fUT=_n('view')
_rz(z,fUT,'class',38,e,s,gg)
var cVT=_oz(z,39,e,s,gg)
_(fUT,cVT)
cs.pop()
_(c4S,fUT)
cs.pop()
}
var h5S=_v()
_(o2S,h5S)
if(_oz(z,40,e,s,gg)){h5S.wxVkey=1
cs.push("pages/paper/index.wxml:view:16:4")
cs.push("pages/paper/index.wxml:view:16:4")
var hWT=_n('view')
_rz(z,hWT,'class',41,e,s,gg)
var oXT=_oz(z,42,e,s,gg)
_(hWT,oXT)
cs.push("pages/paper/index.wxml:text:16:56")
var cYT=_mz(z,'text',['bindtap',43,'class',1],[],e,s,gg)
var oZT=_oz(z,45,e,s,gg)
_(cYT,oZT)
cs.pop()
_(hWT,cYT)
var l1T=_oz(z,46,e,s,gg)
_(hWT,l1T)
cs.push("pages/paper/index.wxml:text:16:108")
var a2T=_mz(z,'text',['bindtap',47,'class',1],[],e,s,gg)
var t3T=_oz(z,49,e,s,gg)
_(a2T,t3T)
cs.pop()
_(hWT,a2T)
cs.pop()
_(h5S,hWT)
cs.pop()
}
var o6S=_v()
_(o2S,o6S)
if(_oz(z,50,e,s,gg)){o6S.wxVkey=1
cs.push("pages/paper/index.wxml:view:17:4")
cs.push("pages/paper/index.wxml:view:17:4")
var e4T=_n('view')
_rz(z,e4T,'class',51,e,s,gg)
var b5T=_oz(z,52,e,s,gg)
_(e4T,b5T)
cs.pop()
_(o6S,e4T)
cs.pop()
}
var c7S=_v()
_(o2S,c7S)
if(_oz(z,53,e,s,gg)){c7S.wxVkey=1
cs.push("pages/paper/index.wxml:view:18:4")
cs.push("pages/paper/index.wxml:view:18:4")
var o6T=_n('view')
_rz(z,o6T,'class',54,e,s,gg)
var x7T=_oz(z,55,e,s,gg)
_(o6T,x7T)
cs.pop()
_(c7S,o6T)
cs.pop()
}
else if(_oz(z,56,e,s,gg)){c7S.wxVkey=2
cs.push("pages/paper/index.wxml:block:19:4")
cs.push("pages/paper/index.wxml:view:20:6")
var o8T=_n('view')
_rz(z,o8T,'class',57,e,s,gg)
cs.push("pages/paper/index.wxml:view:21:8")
var f9T=_n('view')
_rz(z,f9T,'class',58,e,s,gg)
cs.push("pages/paper/index.wxml:view:21:30")
var c0T=_n('view')
_rz(z,c0T,'class',59,e,s,gg)
var hAU=_oz(z,60,e,s,gg)
_(c0T,hAU)
cs.pop()
_(f9T,c0T)
cs.push("pages/paper/index.wxml:view:21:78")
var oBU=_n('view')
_rz(z,oBU,'class',61,e,s,gg)
cs.push("pages/paper/index.wxml:view:21:97")
var cCU=_n('view')
_rz(z,cCU,'class',62,e,s,gg)
cs.pop()
_(oBU,cCU)
var oDU=_oz(z,63,e,s,gg)
_(oBU,oDU)
cs.pop()
_(f9T,oBU)
cs.pop()
_(o8T,f9T)
cs.push("pages/paper/index.wxml:view:22:8")
var lEU=_n('view')
_rz(z,lEU,'class',64,e,s,gg)
var aFU=_oz(z,65,e,s,gg)
_(lEU,aFU)
cs.pop()
_(o8T,lEU)
cs.push("pages/paper/index.wxml:view:23:8")
var tGU=_n('view')
_rz(z,tGU,'class',66,e,s,gg)
var eHU=_oz(z,67,e,s,gg)
_(tGU,eHU)
cs.push("pages/paper/index.wxml:text:23:39")
var bIU=_n('text')
_rz(z,bIU,'class',68,e,s,gg)
var oJU=_oz(z,69,e,s,gg)
_(bIU,oJU)
cs.pop()
_(tGU,bIU)
cs.pop()
_(o8T,tGU)
cs.push("pages/paper/index.wxml:view:24:8")
var xKU=_n('view')
_rz(z,xKU,'class',70,e,s,gg)
cs.push("pages/paper/index.wxml:text:24:34")
var oLU=_n('text')
var fMU=_oz(z,71,e,s,gg)
_(oLU,fMU)
cs.pop()
_(xKU,oLU)
cs.push("pages/paper/index.wxml:view:24:60")
var cNU=_n('view')
cs.pop()
_(xKU,cNU)
cs.push("pages/paper/index.wxml:text:24:73")
var hOU=_n('text')
var oPU=_oz(z,72,e,s,gg)
_(hOU,oPU)
cs.pop()
_(xKU,hOU)
cs.push("pages/paper/index.wxml:view:24:104")
var cQU=_n('view')
cs.pop()
_(xKU,cQU)
cs.push("pages/paper/index.wxml:text:24:117")
var oRU=_n('text')
var lSU=_oz(z,73,e,s,gg)
_(oRU,lSU)
cs.pop()
_(xKU,oRU)
cs.pop()
_(o8T,xKU)
cs.push("pages/paper/index.wxml:view:25:8")
var aTU=_mz(z,'view',['bindtap',74,'class',1],[],e,s,gg)
var tUU=_oz(z,76,e,s,gg)
_(aTU,tUU)
cs.pop()
_(o8T,aTU)
cs.push("pages/paper/index.wxml:view:26:8")
var eVU=_n('view')
_rz(z,eVU,'class',77,e,s,gg)
var bWU=_oz(z,78,e,s,gg)
_(eVU,bWU)
cs.pop()
_(o8T,eVU)
cs.pop()
_(c7S,o8T)
cs.push("pages/paper/index.wxml:view:28:6")
var oXU=_n('view')
_rz(z,oXU,'class',79,e,s,gg)
cs.push("pages/paper/index.wxml:view:28:28")
var xYU=_n('view')
_rz(z,xYU,'class',80,e,s,gg)
var oZU=_oz(z,81,e,s,gg)
_(xYU,oZU)
cs.push("pages/paper/index.wxml:view:28:60")
var f1U=_n('view')
_rz(z,f1U,'class',82,e,s,gg)
var c2U=_oz(z,83,e,s,gg)
_(f1U,c2U)
cs.pop()
_(xYU,f1U)
cs.pop()
_(oXU,xYU)
var h3U=_v()
_(oXU,h3U)
cs.push("pages/paper/index.wxml:view:29:8")
var o4U=function(o6U,c5U,l7U,gg){
cs.push("pages/paper/index.wxml:view:29:8")
var t9U=_mz(z,'view',['bindtap',86,'class',1,'data-v',2],[],o6U,c5U,gg)
cs.push("pages/paper/index.wxml:view:30:10")
var e0U=_n('view')
_rz(z,e0U,'class',89,o6U,c5U,gg)
cs.push("pages/paper/index.wxml:view:30:29")
var bAV=_n('view')
_rz(z,bAV,'class',90,o6U,c5U,gg)
var oBV=_oz(z,91,o6U,c5U,gg)
_(bAV,oBV)
cs.pop()
_(e0U,bAV)
cs.push("pages/paper/index.wxml:view:30:74")
var xCV=_n('view')
_rz(z,xCV,'class',92,o6U,c5U,gg)
var oDV=_oz(z,93,o6U,c5U,gg)
_(xCV,oDV)
cs.pop()
_(e0U,xCV)
cs.pop()
_(t9U,e0U)
cs.push("pages/paper/index.wxml:view:31:10")
var fEV=_n('view')
_rz(z,fEV,'class',94,o6U,c5U,gg)
cs.push("pages/paper/index.wxml:view:31:44")
var cFV=_n('view')
_rz(z,cFV,'class',95,o6U,c5U,gg)
cs.pop()
_(fEV,cFV)
var hGV=_v()
_(fEV,hGV)
cs.push("pages/paper/index.wxml:view:31:70")
var oHV=function(oJV,cIV,lKV,gg){
cs.push("pages/paper/index.wxml:view:31:70")
var tMV=_mz(z,'view',['class',99,'style',1],[],oJV,cIV,gg)
cs.pop()
_(lKV,tMV)
return lKV
}
hGV.wxXCkey=2
_2z(z,97,oHV,o6U,c5U,gg,hGV,'seg','index','index')
cs.pop()
cs.pop()
_(t9U,fEV)
cs.push("pages/paper/index.wxml:view:32:10")
var eNV=_n('view')
_rz(z,eNV,'class',101,o6U,c5U,gg)
var bOV=_oz(z,102,o6U,c5U,gg)
_(eNV,bOV)
cs.pop()
_(t9U,eNV)
cs.push("pages/paper/index.wxml:view:32:60")
var oPV=_n('view')
_rz(z,oPV,'class',103,o6U,c5U,gg)
var xQV=_oz(z,104,o6U,c5U,gg)
_(oPV,xQV)
cs.pop()
_(t9U,oPV)
cs.pop()
_(l7U,t9U)
return l7U
}
h3U.wxXCkey=2
_2z(z,84,o4U,e,s,gg,h3U,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:34:8")
var oRV=_n('view')
_rz(z,oRV,'class',105,e,s,gg)
var fSV=_oz(z,106,e,s,gg)
_(oRV,fSV)
cs.pop()
_(oXU,oRV)
cs.pop()
_(c7S,oXU)
cs.push("pages/paper/index.wxml:view:36:6")
var cTV=_n('view')
_rz(z,cTV,'class',107,e,s,gg)
cs.push("pages/paper/index.wxml:view:36:32")
var hUV=_n('view')
_rz(z,hUV,'class',108,e,s,gg)
var oVV=_oz(z,109,e,s,gg)
_(hUV,oVV)
cs.pop()
_(cTV,hUV)
cs.push("pages/paper/index.wxml:view:37:8")
var cWV=_n('view')
_rz(z,cWV,'class',110,e,s,gg)
var oXV=_oz(z,111,e,s,gg)
_(cWV,oXV)
cs.pop()
_(cTV,cWV)
cs.push("pages/paper/index.wxml:view:38:8")
var lYV=_n('view')
_rz(z,lYV,'class',112,e,s,gg)
var aZV=_oz(z,113,e,s,gg)
_(lYV,aZV)
cs.pop()
_(cTV,lYV)
cs.push("pages/paper/index.wxml:view:39:8")
var t1V=_n('view')
_rz(z,t1V,'class',114,e,s,gg)
var e2V=_oz(z,115,e,s,gg)
_(t1V,e2V)
cs.pop()
_(cTV,t1V)
cs.pop()
_(c7S,cTV)
cs.pop()
}
else if(_oz(z,116,e,s,gg)){c7S.wxVkey=3
cs.push("pages/paper/index.wxml:block:42:4")
cs.push("pages/paper/index.wxml:view:43:6")
var o4V=_n('view')
_rz(z,o4V,'class',117,e,s,gg)
cs.push("pages/paper/index.wxml:view:44:8")
var x5V=_n('view')
_rz(z,x5V,'class',118,e,s,gg)
cs.push("pages/paper/index.wxml:view:44:30")
var o6V=_n('view')
_rz(z,o6V,'class',119,e,s,gg)
cs.push("pages/paper/index.wxml:view:44:52")
var f7V=_n('view')
_rz(z,f7V,'class',120,e,s,gg)
var c8V=_oz(z,121,e,s,gg)
_(f7V,c8V)
cs.pop()
_(o6V,f7V)
cs.push("pages/paper/index.wxml:view:44:83")
var h9V=_n('view')
_rz(z,h9V,'class',122,e,s,gg)
var o0V=_oz(z,123,e,s,gg)
_(h9V,o0V)
cs.pop()
_(o6V,h9V)
cs.pop()
_(x5V,o6V)
cs.push("pages/paper/index.wxml:view:44:138")
var cAW=_mz(z,'view',['bindtap',124,'class',1],[],e,s,gg)
var oBW=_oz(z,126,e,s,gg)
_(cAW,oBW)
cs.pop()
_(x5V,cAW)
cs.pop()
_(o4V,x5V)
cs.push("pages/paper/index.wxml:view:45:8")
var lCW=_n('view')
_rz(z,lCW,'class',127,e,s,gg)
var aDW=_oz(z,128,e,s,gg)
_(lCW,aDW)
cs.pop()
_(o4V,lCW)
cs.push("pages/paper/index.wxml:view:46:8")
var tEW=_n('view')
_rz(z,tEW,'class',129,e,s,gg)
var eFW=_oz(z,130,e,s,gg)
_(tEW,eFW)
cs.pop()
_(o4V,tEW)
cs.push("pages/paper/index.wxml:view:47:8")
var bGW=_n('view')
_rz(z,bGW,'class',131,e,s,gg)
cs.push("pages/paper/index.wxml:text:47:38")
var oHW=_n('text')
_rz(z,oHW,'class',132,e,s,gg)
var xIW=_oz(z,133,e,s,gg)
_(oHW,xIW)
cs.pop()
_(bGW,oHW)
cs.push("pages/paper/index.wxml:text:47:77")
var oJW=_n('text')
_rz(z,oJW,'class',134,e,s,gg)
var fKW=_oz(z,135,e,s,gg)
_(oJW,fKW)
cs.pop()
_(bGW,oJW)
cs.push("pages/paper/index.wxml:text:47:122")
var cLW=_n('text')
_rz(z,cLW,'class',136,e,s,gg)
var hMW=_oz(z,137,e,s,gg)
_(cLW,hMW)
cs.pop()
_(bGW,cLW)
cs.pop()
_(o4V,bGW)
cs.push("pages/paper/index.wxml:view:48:8")
var oNW=_n('view')
_rz(z,oNW,'class',138,e,s,gg)
cs.push("pages/paper/index.wxml:view:49:10")
var cOW=_n('view')
_rz(z,cOW,'class',139,e,s,gg)
cs.push("pages/paper/index.wxml:view:49:36")
var oPW=_n('view')
_rz(z,oPW,'class',140,e,s,gg)
var lQW=_oz(z,141,e,s,gg)
_(oPW,lQW)
cs.pop()
_(cOW,oPW)
cs.push("pages/paper/index.wxml:view:49:75")
var aRW=_n('view')
_rz(z,aRW,'class',142,e,s,gg)
var tSW=_oz(z,143,e,s,gg)
_(aRW,tSW)
cs.pop()
_(cOW,aRW)
cs.pop()
_(oNW,cOW)
cs.push("pages/paper/index.wxml:view:50:10")
var eTW=_n('view')
_rz(z,eTW,'class',144,e,s,gg)
cs.push("pages/paper/index.wxml:view:50:36")
var bUW=_n('view')
_rz(z,bUW,'class',145,e,s,gg)
var oVW=_oz(z,146,e,s,gg)
_(bUW,oVW)
cs.pop()
_(eTW,bUW)
cs.push("pages/paper/index.wxml:view:50:75")
var xWW=_n('view')
_rz(z,xWW,'class',147,e,s,gg)
var oXW=_oz(z,148,e,s,gg)
_(xWW,oXW)
cs.pop()
_(eTW,xWW)
cs.pop()
_(oNW,eTW)
cs.push("pages/paper/index.wxml:view:51:10")
var fYW=_n('view')
_rz(z,fYW,'class',149,e,s,gg)
cs.push("pages/paper/index.wxml:view:51:42")
var cZW=_n('view')
_rz(z,cZW,'class',150,e,s,gg)
var h1W=_oz(z,151,e,s,gg)
_(cZW,h1W)
cs.pop()
_(fYW,cZW)
cs.push("pages/paper/index.wxml:view:51:81")
var o2W=_n('view')
_rz(z,o2W,'class',152,e,s,gg)
var c3W=_oz(z,153,e,s,gg)
_(o2W,c3W)
cs.pop()
_(fYW,o2W)
cs.pop()
_(oNW,fYW)
cs.pop()
_(o4V,oNW)
cs.push("pages/paper/index.wxml:view:53:8")
var o4W=_n('view')
_rz(z,o4W,'class',154,e,s,gg)
cs.push("pages/paper/index.wxml:view:54:10")
var l5W=_mz(z,'view',['bindtap',155,'class',1,'data-v',2],[],e,s,gg)
var a6W=_oz(z,158,e,s,gg)
_(l5W,a6W)
cs.pop()
_(o4W,l5W)
cs.push("pages/paper/index.wxml:view:55:10")
var t7W=_mz(z,'view',['bindtap',159,'class',1,'data-v',2],[],e,s,gg)
var e8W=_oz(z,162,e,s,gg)
_(t7W,e8W)
cs.pop()
_(o4W,t7W)
cs.push("pages/paper/index.wxml:view:56:10")
var b9W=_mz(z,'view',['bindtap',163,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:56:55")
var o0W=_mz(z,'image',['class',165,'src',1],[],e,s,gg)
cs.pop()
_(b9W,o0W)
var xAX=_oz(z,167,e,s,gg)
_(b9W,xAX)
cs.pop()
_(o4W,b9W)
cs.pop()
_(o4V,o4W)
cs.push("pages/paper/index.wxml:view:58:8")
var oBX=_n('view')
_rz(z,oBX,'class',168,e,s,gg)
cs.push("pages/paper/index.wxml:view:58:46")
var fCX=_n('view')
_rz(z,fCX,'class',169,e,s,gg)
cs.pop()
_(oBX,fCX)
var cDX=_oz(z,170,e,s,gg)
_(oBX,cDX)
cs.pop()
_(o4V,oBX)
cs.push("pages/paper/index.wxml:view:59:8")
var hEX=_mz(z,'view',['bindtap',171,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:59:60")
var oFX=_n('text')
var cGX=_oz(z,173,e,s,gg)
_(oFX,cGX)
cs.pop()
_(hEX,oFX)
cs.push("pages/paper/index.wxml:text:59:85")
var oHX=_n('text')
_rz(z,oHX,'class',174,e,s,gg)
var lIX=_oz(z,175,e,s,gg)
_(oHX,lIX)
cs.pop()
_(hEX,oHX)
cs.pop()
_(o4V,hEX)
cs.push("pages/paper/index.wxml:view:60:8")
var aJX=_mz(z,'view',['bindtap',176,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:61:10")
var tKX=_n('view')
_rz(z,tKX,'class',178,e,s,gg)
cs.push("pages/paper/index.wxml:view:61:32")
var eLX=_n('view')
_rz(z,eLX,'class',179,e,s,gg)
cs.pop()
_(tKX,eLX)
cs.push("pages/paper/index.wxml:text:61:141")
var bMX=_n('text')
_rz(z,bMX,'class',180,e,s,gg)
var oNX=_oz(z,181,e,s,gg)
_(bMX,oNX)
cs.pop()
_(tKX,bMX)
cs.pop()
_(aJX,tKX)
cs.push("pages/paper/index.wxml:view:62:10")
var xOX=_n('view')
_rz(z,xOX,'class',182,e,s,gg)
cs.push("pages/paper/index.wxml:text:62:32")
var oPX=_n('text')
_rz(z,oPX,'class',183,e,s,gg)
var fQX=_oz(z,184,e,s,gg)
_(oPX,fQX)
cs.pop()
_(xOX,oPX)
cs.push("pages/paper/index.wxml:text:62:229")
var cRX=_n('text')
_rz(z,cRX,'class',185,e,s,gg)
var hSX=_oz(z,186,e,s,gg)
_(cRX,hSX)
cs.pop()
_(xOX,cRX)
cs.pop()
_(aJX,xOX)
cs.pop()
_(o4V,aJX)
cs.pop()
_(c7S,o4V)
var b3V=_v()
_(c7S,b3V)
if(_oz(z,187,e,s,gg)){b3V.wxVkey=1
cs.push("pages/paper/index.wxml:view:65:6")
cs.push("pages/paper/index.wxml:view:65:6")
var oTX=_n('view')
_rz(z,oTX,'class',188,e,s,gg)
var cUX=_oz(z,189,e,s,gg)
_(oTX,cUX)
cs.push("pages/paper/index.wxml:text:65:53")
var oVX=_mz(z,'text',['bindtap',190,'class',1,'data-v',2],[],e,s,gg)
var lWX=_oz(z,193,e,s,gg)
_(oVX,lWX)
cs.pop()
_(oTX,oVX)
cs.pop()
_(b3V,oTX)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:66:6")
var aXX=_n('view')
_rz(z,aXX,'class',194,e,s,gg)
cs.push("pages/paper/index.wxml:view:67:8")
var eZX=_n('view')
_rz(z,eZX,'class',195,e,s,gg)
var b1X=_v()
_(eZX,b1X)
cs.push("pages/paper/index.wxml:view:67:32")
var o2X=function(o4X,x3X,f5X,gg){
cs.push("pages/paper/index.wxml:view:67:32")
var h7X=_mz(z,'view',['bindtap',198,'class',1,'data-v',2],[],o4X,x3X,gg)
var c9X=_oz(z,201,o4X,x3X,gg)
_(h7X,c9X)
var o8X=_v()
_(h7X,o8X)
if(_oz(z,202,o4X,x3X,gg)){o8X.wxVkey=1
cs.push("pages/paper/index.wxml:text:67:164")
cs.push("pages/paper/index.wxml:text:67:164")
var o0X=_n('text')
_rz(z,o0X,'class',203,o4X,x3X,gg)
var lAY=_oz(z,204,o4X,x3X,gg)
_(o0X,lAY)
cs.pop()
_(o8X,o0X)
cs.pop()
}
o8X.wxXCkey=1
cs.pop()
_(f5X,h7X)
return f5X
}
_wp('pages/paper/index.wxml:view:67:32: wx:key="0" does not look like a valid key name.')
b1X.wxXCkey=2
_2z(z,196,o2X,e,s,gg,b1X,'item','index','0')
cs.pop()
cs.pop()
_(aXX,eZX)
var tYX=_v()
_(aXX,tYX)
if(_oz(z,205,e,s,gg)){tYX.wxVkey=1
cs.push("pages/paper/index.wxml:block:68:8")
var aBY=_v()
_(tYX,aBY)
if(_oz(z,206,e,s,gg)){aBY.wxVkey=1
cs.push("pages/paper/index.wxml:view:69:10")
cs.push("pages/paper/index.wxml:view:69:10")
var tCY=_n('view')
_rz(z,tCY,'class',207,e,s,gg)
cs.push("pages/paper/index.wxml:view:70:12")
var eDY=_n('view')
_rz(z,eDY,'class',208,e,s,gg)
var bEY=_oz(z,209,e,s,gg)
_(eDY,bEY)
cs.pop()
_(tCY,eDY)
cs.push("pages/paper/index.wxml:view:71:12")
var oFY=_n('view')
var xGY=_oz(z,210,e,s,gg)
_(oFY,xGY)
cs.pop()
_(tCY,oFY)
cs.push("pages/paper/index.wxml:view:72:12")
var oHY=_mz(z,'view',['bindtap',211,'class',1],[],e,s,gg)
var fIY=_oz(z,213,e,s,gg)
_(oHY,fIY)
cs.pop()
_(tCY,oHY)
cs.pop()
_(aBY,tCY)
cs.pop()
}
else{aBY.wxVkey=2
cs.push("pages/paper/index.wxml:block:74:10")
cs.push("pages/paper/index.wxml:view:75:12")
var cJY=_n('view')
_rz(z,cJY,'class',214,e,s,gg)
cs.push("pages/paper/index.wxml:view:75:46")
var hKY=_n('view')
_rz(z,hKY,'class',215,e,s,gg)
var oLY=_oz(z,216,e,s,gg)
_(hKY,oLY)
cs.pop()
_(cJY,hKY)
cs.push("pages/paper/index.wxml:view:75:87")
var cMY=_n('view')
_rz(z,cMY,'class',217,e,s,gg)
var oNY=_oz(z,218,e,s,gg)
_(cMY,oNY)
cs.pop()
_(cJY,cMY)
cs.push("pages/paper/index.wxml:view:75:138")
var lOY=_n('view')
_rz(z,lOY,'class',219,e,s,gg)
var aPY=_oz(z,220,e,s,gg)
_(lOY,aPY)
cs.pop()
_(cJY,lOY)
cs.pop()
_(aBY,cJY)
var tQY=_v()
_(aBY,tQY)
cs.push("pages/paper/index.wxml:view:76:12")
var eRY=function(oTY,bSY,xUY,gg){
cs.push("pages/paper/index.wxml:view:76:12")
var fWY=_mz(z,'view',['bindtap',223,'class',1,'data-v',2],[],oTY,bSY,gg)
cs.push("pages/paper/index.wxml:view:77:14")
var cXY=_n('view')
_rz(z,cXY,'class',226,oTY,bSY,gg)
cs.push("pages/paper/index.wxml:view:77:32")
var hYY=_n('view')
_rz(z,hYY,'class',227,oTY,bSY,gg)
cs.push("pages/paper/index.wxml:view:77:51")
var oZY=_n('view')
_rz(z,oZY,'class',228,oTY,bSY,gg)
var c1Y=_oz(z,229,oTY,bSY,gg)
_(oZY,c1Y)
cs.pop()
_(hYY,oZY)
cs.push("pages/paper/index.wxml:view:77:96")
var o2Y=_n('view')
_rz(z,o2Y,'class',230,oTY,bSY,gg)
var l3Y=_oz(z,231,oTY,bSY,gg)
_(o2Y,l3Y)
cs.pop()
_(hYY,o2Y)
cs.pop()
_(cXY,hYY)
cs.push("pages/paper/index.wxml:view:78:16")
var a4Y=_n('view')
_rz(z,a4Y,'class',232,oTY,bSY,gg)
cs.push("pages/paper/index.wxml:view:78:49")
var t5Y=_n('view')
var e6Y=_oz(z,233,oTY,bSY,gg)
_(t5Y,e6Y)
cs.pop()
_(a4Y,t5Y)
cs.push("pages/paper/index.wxml:view:78:75")
var b7Y=_n('view')
_rz(z,b7Y,'class',234,oTY,bSY,gg)
var o8Y=_oz(z,235,oTY,bSY,gg)
_(b7Y,o8Y)
cs.pop()
_(a4Y,b7Y)
cs.pop()
_(cXY,a4Y)
cs.push("pages/paper/index.wxml:view:79:16")
var x9Y=_n('view')
_rz(z,x9Y,'class',236,oTY,bSY,gg)
cs.push("pages/paper/index.wxml:view:79:49")
var o0Y=_n('view')
var fAZ=_oz(z,237,oTY,bSY,gg)
_(o0Y,fAZ)
cs.pop()
_(x9Y,o0Y)
cs.push("pages/paper/index.wxml:view:79:76")
var cBZ=_n('view')
_rz(z,cBZ,'class',238,oTY,bSY,gg)
var hCZ=_oz(z,239,oTY,bSY,gg)
_(cBZ,hCZ)
cs.pop()
_(x9Y,cBZ)
cs.pop()
_(cXY,x9Y)
cs.pop()
_(fWY,cXY)
cs.push("pages/paper/index.wxml:view:81:14")
var oDZ=_n('view')
_rz(z,oDZ,'class',240,oTY,bSY,gg)
cs.push("pages/paper/index.wxml:view:81:43")
var cEZ=_n('view')
_rz(z,cEZ,'class',241,oTY,bSY,gg)
var oFZ=_oz(z,242,oTY,bSY,gg)
_(cEZ,oFZ)
cs.pop()
_(oDZ,cEZ)
cs.push("pages/paper/index.wxml:view:81:87")
var lGZ=_n('view')
var aHZ=_oz(z,243,oTY,bSY,gg)
_(lGZ,aHZ)
cs.pop()
_(oDZ,lGZ)
cs.pop()
_(fWY,oDZ)
cs.pop()
_(xUY,fWY)
return xUY
}
tQY.wxXCkey=2
_2z(z,221,eRY,e,s,gg,tQY,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:83:12")
var tIZ=_n('view')
_rz(z,tIZ,'class',244,e,s,gg)
var eJZ=_oz(z,245,e,s,gg)
_(tIZ,eJZ)
cs.pop()
_(aBY,tIZ)
cs.pop()
}
aBY.wxXCkey=1
cs.pop()
}
else{tYX.wxVkey=2
cs.push("pages/paper/index.wxml:block:86:8")
var bKZ=_v()
_(tYX,bKZ)
if(_oz(z,246,e,s,gg)){bKZ.wxVkey=1
cs.push("pages/paper/index.wxml:view:87:10")
cs.push("pages/paper/index.wxml:view:87:10")
var xMZ=_n('view')
_rz(z,xMZ,'class',247,e,s,gg)
var oNZ=_oz(z,248,e,s,gg)
_(xMZ,oNZ)
cs.pop()
_(bKZ,xMZ)
cs.pop()
}
var fOZ=_v()
_(tYX,fOZ)
cs.push("pages/paper/index.wxml:view:88:10")
var cPZ=function(oRZ,hQZ,cSZ,gg){
cs.push("pages/paper/index.wxml:view:88:10")
var lUZ=_n('view')
_rz(z,lUZ,'class',251,oRZ,hQZ,gg)
cs.push("pages/paper/index.wxml:view:89:12")
var bYZ=_n('view')
_rz(z,bYZ,'class',252,oRZ,hQZ,gg)
cs.push("pages/paper/index.wxml:view:89:34")
var oZZ=_n('view')
_rz(z,oZZ,'class',253,oRZ,hQZ,gg)
cs.push("pages/paper/index.wxml:text:89:56")
var x1Z=_n('text')
_rz(z,x1Z,'class',254,oRZ,hQZ,gg)
var o2Z=_oz(z,255,oRZ,hQZ,gg)
_(x1Z,o2Z)
cs.pop()
_(oZZ,x1Z)
cs.push("pages/paper/index.wxml:text:89:110")
var f3Z=_n('text')
_rz(z,f3Z,'class',256,oRZ,hQZ,gg)
var c4Z=_oz(z,257,oRZ,hQZ,gg)
_(f3Z,c4Z)
cs.pop()
_(oZZ,f3Z)
cs.pop()
_(bYZ,oZZ)
cs.push("pages/paper/index.wxml:view:89:157")
var h5Z=_n('view')
_rz(z,h5Z,'class',258,oRZ,hQZ,gg)
var o6Z=_oz(z,259,oRZ,hQZ,gg)
_(h5Z,o6Z)
cs.pop()
_(bYZ,h5Z)
cs.pop()
_(lUZ,bYZ)
cs.push("pages/paper/index.wxml:view:90:12")
var c7Z=_n('view')
_rz(z,c7Z,'class',260,oRZ,hQZ,gg)
cs.push("pages/paper/index.wxml:view:90:46")
var o8Z=_n('view')
var l9Z=_oz(z,261,oRZ,hQZ,gg)
_(o8Z,l9Z)
cs.pop()
_(c7Z,o8Z)
cs.push("pages/paper/index.wxml:view:90:91")
var a0Z=_n('view')
var tA1=_oz(z,262,oRZ,hQZ,gg)
_(a0Z,tA1)
cs.pop()
_(c7Z,a0Z)
cs.pop()
_(lUZ,c7Z)
var aVZ=_v()
_(lUZ,aVZ)
if(_oz(z,263,oRZ,hQZ,gg)){aVZ.wxVkey=1
cs.push("pages/paper/index.wxml:view:91:12")
cs.push("pages/paper/index.wxml:view:91:12")
var eB1=_n('view')
_rz(z,eB1,'class',264,oRZ,hQZ,gg)
var bC1=_oz(z,265,oRZ,hQZ,gg)
_(eB1,bC1)
cs.pop()
_(aVZ,eB1)
cs.pop()
}
var tWZ=_v()
_(lUZ,tWZ)
if(_oz(z,266,oRZ,hQZ,gg)){tWZ.wxVkey=1
cs.push("pages/paper/index.wxml:view:92:12")
cs.push("pages/paper/index.wxml:view:92:12")
var oD1=_n('view')
_rz(z,oD1,'class',267,oRZ,hQZ,gg)
var xE1=_oz(z,268,oRZ,hQZ,gg)
_(oD1,xE1)
cs.pop()
_(tWZ,oD1)
cs.pop()
}
var eXZ=_v()
_(lUZ,eXZ)
if(_oz(z,269,oRZ,hQZ,gg)){eXZ.wxVkey=1
cs.push("pages/paper/index.wxml:view:93:12")
cs.push("pages/paper/index.wxml:view:93:12")
var oF1=_n('view')
_rz(z,oF1,'class',270,oRZ,hQZ,gg)
var fG1=_oz(z,271,oRZ,hQZ,gg)
_(oF1,fG1)
cs.pop()
_(eXZ,oF1)
cs.pop()
}
aVZ.wxXCkey=1
tWZ.wxXCkey=1
eXZ.wxXCkey=1
cs.pop()
_(cSZ,lUZ)
return cSZ
}
fOZ.wxXCkey=2
_2z(z,249,cPZ,e,s,gg,fOZ,'item','index','id')
cs.pop()
var oLZ=_v()
_(tYX,oLZ)
if(_oz(z,272,e,s,gg)){oLZ.wxVkey=1
cs.push("pages/paper/index.wxml:view:95:10")
cs.push("pages/paper/index.wxml:view:95:10")
var cH1=_mz(z,'view',['bindtap',273,'class',1],[],e,s,gg)
var hI1=_oz(z,275,e,s,gg)
_(cH1,hI1)
cs.pop()
_(oLZ,cH1)
cs.pop()
}
bKZ.wxXCkey=1
oLZ.wxXCkey=1
cs.pop()
}
tYX.wxXCkey=1
cs.pop()
_(c7S,aXX)
cs.push("pages/paper/index.wxml:view:98:6")
var oJ1=_n('view')
_rz(z,oJ1,'class',276,e,s,gg)
cs.push("pages/paper/index.wxml:view:99:8")
var oL1=_mz(z,'view',['bindtap',277,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:99:55")
var lM1=_n('view')
_rz(z,lM1,'class',279,e,s,gg)
var aN1=_oz(z,280,e,s,gg)
_(lM1,aN1)
cs.pop()
_(oL1,lM1)
cs.push("pages/paper/index.wxml:view:99:106")
var tO1=_n('view')
_rz(z,tO1,'class',281,e,s,gg)
var eP1=_oz(z,282,e,s,gg)
_(tO1,eP1)
cs.pop()
_(oL1,tO1)
cs.pop()
_(oJ1,oL1)
var cK1=_v()
_(oJ1,cK1)
if(_oz(z,283,e,s,gg)){cK1.wxVkey=1
cs.push("pages/paper/index.wxml:view:100:8")
cs.push("pages/paper/index.wxml:view:100:8")
var bQ1=_n('view')
_rz(z,bQ1,'class',284,e,s,gg)
cs.push("pages/paper/index.wxml:view:101:10")
var oR1=_n('view')
_rz(z,oR1,'class',285,e,s,gg)
cs.push("pages/paper/index.wxml:text:101:32")
var xS1=_n('text')
var oT1=_oz(z,286,e,s,gg)
_(xS1,oT1)
cs.pop()
_(oR1,xS1)
cs.push("pages/paper/index.wxml:text:101:90")
var fU1=_n('text')
_rz(z,fU1,'class',287,e,s,gg)
var cV1=_oz(z,288,e,s,gg)
_(fU1,cV1)
cs.pop()
_(oR1,fU1)
cs.pop()
_(bQ1,oR1)
cs.push("pages/paper/index.wxml:view:102:10")
var hW1=_n('view')
_rz(z,hW1,'class',289,e,s,gg)
cs.push("pages/paper/index.wxml:text:102:32")
var oX1=_n('text')
var cY1=_oz(z,290,e,s,gg)
_(oX1,cY1)
cs.pop()
_(hW1,oX1)
cs.push("pages/paper/index.wxml:text:102:57")
var oZ1=_n('text')
_rz(z,oZ1,'class',291,e,s,gg)
var l11=_oz(z,292,e,s,gg)
_(oZ1,l11)
cs.pop()
_(hW1,oZ1)
cs.pop()
_(bQ1,hW1)
cs.push("pages/paper/index.wxml:view:103:10")
var a21=_n('view')
_rz(z,a21,'class',293,e,s,gg)
cs.push("pages/paper/index.wxml:text:103:32")
var t31=_n('text')
var e41=_oz(z,294,e,s,gg)
_(t31,e41)
cs.pop()
_(a21,t31)
cs.push("pages/paper/index.wxml:text:103:60")
var b51=_n('text')
_rz(z,b51,'class',295,e,s,gg)
var o61=_oz(z,296,e,s,gg)
_(b51,o61)
cs.pop()
_(a21,b51)
cs.pop()
_(bQ1,a21)
cs.push("pages/paper/index.wxml:view:104:10")
var x71=_n('view')
_rz(z,x71,'class',297,e,s,gg)
cs.push("pages/paper/index.wxml:text:104:32")
var o81=_n('text')
var f91=_oz(z,298,e,s,gg)
_(o81,f91)
cs.pop()
_(x71,o81)
cs.push("pages/paper/index.wxml:text:104:72")
var c01=_n('text')
_rz(z,c01,'class',299,e,s,gg)
var hA2=_oz(z,300,e,s,gg)
_(c01,hA2)
cs.pop()
_(x71,c01)
cs.pop()
_(bQ1,x71)
cs.push("pages/paper/index.wxml:view:105:10")
var oB2=_n('view')
_rz(z,oB2,'class',301,e,s,gg)
cs.push("pages/paper/index.wxml:text:105:32")
var cC2=_n('text')
var oD2=_oz(z,302,e,s,gg)
_(cC2,oD2)
cs.pop()
_(oB2,cC2)
cs.push("pages/paper/index.wxml:text:105:75")
var lE2=_n('text')
_rz(z,lE2,'class',303,e,s,gg)
var aF2=_oz(z,304,e,s,gg)
_(lE2,aF2)
cs.pop()
_(oB2,lE2)
cs.pop()
_(bQ1,oB2)
cs.push("pages/paper/index.wxml:view:106:10")
var tG2=_n('view')
_rz(z,tG2,'class',305,e,s,gg)
var eH2=_oz(z,306,e,s,gg)
_(tG2,eH2)
cs.pop()
_(bQ1,tG2)
cs.pop()
_(cK1,bQ1)
cs.pop()
}
cK1.wxXCkey=1
cs.pop()
_(c7S,oJ1)
cs.push("pages/paper/index.wxml:view:109:6")
var bI2=_n('view')
_rz(z,bI2,'class',307,e,s,gg)
var oJ2=_oz(z,308,e,s,gg)
_(bI2,oJ2)
cs.pop()
_(c7S,bI2)
b3V.wxXCkey=1
cs.pop()
}
else if(_oz(z,309,e,s,gg)){c7S.wxVkey=4
cs.push("pages/paper/index.wxml:block:111:4")
cs.push("pages/paper/index.wxml:view:112:6")
var xK2=_n('view')
_rz(z,xK2,'class',310,e,s,gg)
cs.push("pages/paper/index.wxml:view:113:8")
var oL2=_n('view')
_rz(z,oL2,'class',311,e,s,gg)
cs.push("pages/paper/index.wxml:input:113:30")
var cN2=_mz(z,'input',['bindinput',312,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'value',5],[],e,s,gg)
cs.pop()
_(oL2,cN2)
var fM2=_v()
_(oL2,fM2)
if(_oz(z,318,e,s,gg)){fM2.wxVkey=1
cs.push("pages/paper/index.wxml:view:113:195")
cs.push("pages/paper/index.wxml:view:113:195")
var hO2=_mz(z,'view',['bindtap',319,'class',1],[],e,s,gg)
var oP2=_oz(z,321,e,s,gg)
_(hO2,oP2)
cs.pop()
_(fM2,hO2)
cs.pop()
}
fM2.wxXCkey=1
cs.pop()
_(xK2,oL2)
cs.push("pages/paper/index.wxml:view:114:8")
var cQ2=_n('view')
_rz(z,cQ2,'class',322,e,s,gg)
var oR2=_v()
_(cQ2,oR2)
cs.push("pages/paper/index.wxml:view:114:36")
var lS2=function(tU2,aT2,eV2,gg){
cs.push("pages/paper/index.wxml:view:114:36")
var oX2=_mz(z,'view',['bindtap',325,'class',1,'data-v',2],[],tU2,aT2,gg)
var xY2=_oz(z,328,tU2,aT2,gg)
_(oX2,xY2)
cs.pop()
_(eV2,oX2)
return eV2
}
_wp('pages/paper/index.wxml:view:114:36: wx:key="0" does not look like a valid key name.')
oR2.wxXCkey=2
_2z(z,323,lS2,e,s,gg,oR2,'item','index','0')
cs.pop()
cs.pop()
_(xK2,cQ2)
cs.pop()
_(c7S,xK2)
cs.push("pages/paper/index.wxml:view:116:6")
var oZ2=_n('view')
_rz(z,oZ2,'class',329,e,s,gg)
var f12=_v()
_(oZ2,f12)
if(_oz(z,330,e,s,gg)){f12.wxVkey=1
cs.push("pages/paper/index.wxml:view:117:8")
cs.push("pages/paper/index.wxml:view:117:8")
var o42=_mz(z,'view',['bindtap',331,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:117:64")
var c52=_n('view')
_rz(z,c52,'class',333,e,s,gg)
var o62=_oz(z,334,e,s,gg)
_(c52,o62)
cs.pop()
_(o42,c52)
cs.push("pages/paper/index.wxml:image:117:158")
var l72=_mz(z,'image',['class',335,'src',1],[],e,s,gg)
cs.pop()
_(o42,l72)
cs.pop()
_(f12,o42)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:118:8")
var a82=_n('view')
_rz(z,a82,'class',337,e,s,gg)
cs.push("pages/paper/index.wxml:view:118:42")
var t92=_n('view')
_rz(z,t92,'class',338,e,s,gg)
var e02=_oz(z,339,e,s,gg)
_(t92,e02)
cs.pop()
_(a82,t92)
cs.push("pages/paper/index.wxml:view:118:87")
var bA3=_n('view')
_rz(z,bA3,'class',340,e,s,gg)
var oB3=_oz(z,341,e,s,gg)
_(bA3,oB3)
cs.pop()
_(a82,bA3)
cs.push("pages/paper/index.wxml:view:118:131")
var xC3=_n('view')
_rz(z,xC3,'class',342,e,s,gg)
var oD3=_oz(z,343,e,s,gg)
_(xC3,oD3)
cs.pop()
_(a82,xC3)
cs.pop()
_(oZ2,a82)
var fE3=_v()
_(oZ2,fE3)
cs.push("pages/paper/index.wxml:view:119:8")
var cF3=function(oH3,hG3,cI3,gg){
cs.push("pages/paper/index.wxml:view:119:8")
var lK3=_mz(z,'view',['bindtap',346,'class',1,'data-v',2],[],oH3,hG3,gg)
cs.push("pages/paper/index.wxml:view:120:10")
var aL3=_n('view')
_rz(z,aL3,'class',349,oH3,hG3,gg)
cs.push("pages/paper/index.wxml:view:120:29")
var tM3=_n('view')
_rz(z,tM3,'class',350,oH3,hG3,gg)
cs.push("pages/paper/index.wxml:text:120:51")
var eN3=_n('text')
_rz(z,eN3,'class',351,oH3,hG3,gg)
var bO3=_oz(z,352,oH3,hG3,gg)
_(eN3,bO3)
cs.pop()
_(tM3,eN3)
cs.push("pages/paper/index.wxml:text:120:108")
var oP3=_n('text')
_rz(z,oP3,'class',353,oH3,hG3,gg)
var xQ3=_oz(z,354,oH3,hG3,gg)
_(oP3,xQ3)
cs.pop()
_(tM3,oP3)
cs.push("pages/paper/index.wxml:text:120:153")
var oR3=_n('text')
_rz(z,oR3,'class',355,oH3,hG3,gg)
var fS3=_oz(z,356,oH3,hG3,gg)
_(oR3,fS3)
cs.pop()
_(tM3,oR3)
cs.pop()
_(aL3,tM3)
cs.push("pages/paper/index.wxml:view:121:10")
var cT3=_n('view')
_rz(z,cT3,'class',357,oH3,hG3,gg)
var hU3=_oz(z,358,oH3,hG3,gg)
_(cT3,hU3)
cs.pop()
_(aL3,cT3)
cs.pop()
_(lK3,aL3)
cs.push("pages/paper/index.wxml:view:122:10")
var oV3=_n('view')
_rz(z,oV3,'class',359,oH3,hG3,gg)
var cW3=_oz(z,360,oH3,hG3,gg)
_(oV3,cW3)
cs.push("pages/paper/index.wxml:view:122:53")
var oX3=_n('view')
_rz(z,oX3,'class',361,oH3,hG3,gg)
var lY3=_oz(z,362,oH3,hG3,gg)
_(oX3,lY3)
cs.pop()
_(oV3,oX3)
cs.pop()
_(lK3,oV3)
cs.push("pages/paper/index.wxml:view:123:10")
var aZ3=_n('view')
_rz(z,aZ3,'class',363,oH3,hG3,gg)
var t13=_oz(z,364,oH3,hG3,gg)
_(aZ3,t13)
cs.pop()
_(lK3,aZ3)
cs.pop()
_(cI3,lK3)
return cI3
}
fE3.wxXCkey=2
_2z(z,344,cF3,e,s,gg,fE3,'item','index','symbol')
cs.pop()
var c22=_v()
_(oZ2,c22)
if(_oz(z,365,e,s,gg)){c22.wxVkey=1
cs.push("pages/paper/index.wxml:view:125:8")
cs.push("pages/paper/index.wxml:view:125:8")
var e23=_mz(z,'view',['bindtap',366,'class',1],[],e,s,gg)
var b33=_oz(z,368,e,s,gg)
_(e23,b33)
cs.pop()
_(c22,e23)
cs.pop()
}
var h32=_v()
_(oZ2,h32)
if(_oz(z,369,e,s,gg)){h32.wxVkey=1
cs.push("pages/paper/index.wxml:view:126:8")
cs.push("pages/paper/index.wxml:view:126:8")
var o43=_n('view')
_rz(z,o43,'class',370,e,s,gg)
var o63=_oz(z,371,e,s,gg)
_(o43,o63)
var x53=_v()
_(o43,x53)
if(_oz(z,372,e,s,gg)){x53.wxVkey=1
cs.push("pages/paper/index.wxml:view:126:144")
cs.push("pages/paper/index.wxml:view:126:144")
var f73=_mz(z,'view',['bindtap',373,'class',1,'data-v',2],[],e,s,gg)
var c83=_oz(z,376,e,s,gg)
_(f73,c83)
cs.pop()
_(x53,f73)
cs.pop()
}
x53.wxXCkey=1
cs.pop()
_(h32,o43)
cs.pop()
}
f12.wxXCkey=1
c22.wxXCkey=1
h32.wxXCkey=1
cs.pop()
_(c7S,oZ2)
cs.push("pages/paper/index.wxml:view:128:6")
var h93=_n('view')
_rz(z,h93,'class',377,e,s,gg)
var o03=_oz(z,378,e,s,gg)
_(h93,o03)
cs.pop()
_(c7S,h93)
cs.pop()
}
else if(_oz(z,379,e,s,gg)){c7S.wxVkey=5
cs.push("pages/paper/index.wxml:block:130:4")
cs.push("pages/paper/index.wxml:view:131:6")
var cA4=_n('view')
_rz(z,cA4,'class',380,e,s,gg)
cs.push("pages/paper/index.wxml:view:132:8")
var lC4=_mz(z,'view',['bindtap',381,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:133:10")
var aD4=_n('view')
_rz(z,aD4,'class',383,e,s,gg)
cs.push("pages/paper/index.wxml:view:134:12")
var tE4=_n('view')
_rz(z,tE4,'class',384,e,s,gg)
cs.push("pages/paper/index.wxml:view:134:34")
var eF4=_n('view')
_rz(z,eF4,'class',385,e,s,gg)
var bG4=_oz(z,386,e,s,gg)
_(eF4,bG4)
cs.pop()
_(tE4,eF4)
cs.push("pages/paper/index.wxml:view:134:85")
var oH4=_n('view')
_rz(z,oH4,'class',387,e,s,gg)
var xI4=_oz(z,388,e,s,gg)
_(oH4,xI4)
cs.pop()
_(tE4,oH4)
cs.push("pages/paper/index.wxml:view:134:127")
var oJ4=_n('view')
_rz(z,oJ4,'class',389,e,s,gg)
var fK4=_oz(z,390,e,s,gg)
_(oJ4,fK4)
cs.pop()
_(tE4,oJ4)
cs.pop()
_(aD4,tE4)
cs.push("pages/paper/index.wxml:view:135:12")
var cL4=_n('view')
_rz(z,cL4,'class',391,e,s,gg)
var hM4=_oz(z,392,e,s,gg)
_(cL4,hM4)
cs.pop()
_(aD4,cL4)
cs.push("pages/paper/index.wxml:view:136:12")
var oN4=_n('view')
_rz(z,oN4,'class',393,e,s,gg)
cs.push("pages/paper/index.wxml:view:136:41")
var cO4=_n('view')
_rz(z,cO4,'class',394,e,s,gg)
var oP4=_oz(z,395,e,s,gg)
_(cO4,oP4)
cs.pop()
_(oN4,cO4)
cs.push("pages/paper/index.wxml:text:136:79")
var lQ4=_n('text')
_rz(z,lQ4,'class',396,e,s,gg)
var aR4=_oz(z,397,e,s,gg)
_(lQ4,aR4)
cs.pop()
_(oN4,lQ4)
cs.pop()
_(aD4,oN4)
cs.pop()
_(lC4,aD4)
cs.push("pages/paper/index.wxml:view:138:10")
var tS4=_n('view')
_rz(z,tS4,'class',398,e,s,gg)
cs.push("pages/paper/index.wxml:view:138:41")
var eT4=_n('view')
_rz(z,eT4,'class',399,e,s,gg)
cs.pop()
_(tS4,eT4)
var bU4=_v()
_(tS4,bU4)
cs.push("pages/paper/index.wxml:view:138:67")
var oV4=function(oX4,xW4,fY4,gg){
cs.push("pages/paper/index.wxml:view:138:67")
var h14=_mz(z,'view',['class',402,'style',1],[],oX4,xW4,gg)
cs.pop()
_(fY4,h14)
return fY4
}
bU4.wxXCkey=2
_2z(z,400,oV4,e,s,gg,bU4,'item','index','index')
cs.pop()
cs.pop()
_(lC4,tS4)
cs.push("pages/paper/index.wxml:view:139:10")
var o24=_n('view')
_rz(z,o24,'class',404,e,s,gg)
var c34=_oz(z,405,e,s,gg)
_(o24,c34)
cs.pop()
_(lC4,o24)
cs.pop()
_(cA4,lC4)
cs.push("pages/paper/index.wxml:view:141:10")
var o44=_n('view')
_rz(z,o44,'class',406,e,s,gg)
cs.push("pages/paper/index.wxml:view:141:32")
var l54=_n('view')
_rz(z,l54,'class',407,e,s,gg)
var a64=_oz(z,408,e,s,gg)
_(l54,a64)
cs.pop()
_(o44,l54)
cs.push("pages/paper/index.wxml:view:142:12")
var t74=_mz(z,'view',['bindtap',409,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:143:14")
var e84=_mz(z,'image',['class',411,'src',1],[],e,s,gg)
cs.pop()
_(t74,e84)
var b94=_oz(z,413,e,s,gg)
_(t74,b94)
cs.pop()
_(o44,t74)
cs.pop()
_(cA4,o44)
var oB4=_v()
_(cA4,oB4)
if(_oz(z,414,e,s,gg)){oB4.wxVkey=1
cs.push("pages/paper/index.wxml:view:146:8")
cs.push("pages/paper/index.wxml:view:146:8")
var o04=_n('view')
_rz(z,o04,'class',415,e,s,gg)
var xA5=_oz(z,416,e,s,gg)
_(o04,xA5)
cs.pop()
_(oB4,o04)
cs.pop()
}
oB4.wxXCkey=1
cs.pop()
_(c7S,cA4)
cs.push("pages/paper/index.wxml:view:148:6")
var oB5=_n('view')
_rz(z,oB5,'class',417,e,s,gg)
cs.push("pages/paper/index.wxml:view:149:8")
var cD5=_n('view')
_rz(z,cD5,'class',418,e,s,gg)
cs.push("pages/paper/index.wxml:view:150:10")
var hE5=_mz(z,'view',['bindtap',419,'class',1,'data-v',2],[],e,s,gg)
var oF5=_oz(z,422,e,s,gg)
_(hE5,oF5)
cs.pop()
_(cD5,hE5)
cs.push("pages/paper/index.wxml:view:151:10")
var cG5=_mz(z,'view',['bindtap',423,'class',1,'data-v',2],[],e,s,gg)
var oH5=_oz(z,426,e,s,gg)
_(cG5,oH5)
cs.pop()
_(cD5,cG5)
cs.pop()
_(oB5,cD5)
cs.push("pages/paper/index.wxml:view:153:8")
var lI5=_n('view')
_rz(z,lI5,'class',427,e,s,gg)
cs.push("pages/paper/index.wxml:view:153:36")
var aJ5=_n('view')
_rz(z,aJ5,'class',428,e,s,gg)
var tK5=_oz(z,429,e,s,gg)
_(aJ5,tK5)
cs.pop()
_(lI5,aJ5)
cs.push("pages/paper/index.wxml:view:153:109")
var eL5=_n('view')
_rz(z,eL5,'class',430,e,s,gg)
var bM5=_oz(z,431,e,s,gg)
_(eL5,bM5)
cs.pop()
_(lI5,eL5)
cs.pop()
_(oB5,lI5)
cs.push("pages/paper/index.wxml:view:154:8")
var oN5=_n('view')
_rz(z,oN5,'class',432,e,s,gg)
cs.push("pages/paper/index.wxml:view:154:36")
var xO5=_n('view')
_rz(z,xO5,'class',433,e,s,gg)
var oP5=_oz(z,434,e,s,gg)
_(xO5,oP5)
cs.pop()
_(oN5,xO5)
cs.push("pages/paper/index.wxml:view:154:91")
var fQ5=_n('view')
_rz(z,fQ5,'class',435,e,s,gg)
var cR5=_oz(z,436,e,s,gg)
_(fQ5,cR5)
cs.pop()
_(oN5,fQ5)
cs.pop()
_(oB5,oN5)
cs.push("pages/paper/index.wxml:view:155:8")
var hS5=_n('view')
_rz(z,hS5,'class',437,e,s,gg)
cs.push("pages/paper/index.wxml:view:155:36")
var oT5=_n('view')
_rz(z,oT5,'class',438,e,s,gg)
var cU5=_oz(z,439,e,s,gg)
_(oT5,cU5)
cs.pop()
_(hS5,oT5)
cs.push("pages/paper/index.wxml:view:155:73")
var oV5=_mz(z,'view',['bindtap',440,'class',1,'data-v',2],[],e,s,gg)
var lW5=_oz(z,443,e,s,gg)
_(oV5,lW5)
cs.pop()
_(hS5,oV5)
cs.pop()
_(oB5,hS5)
cs.push("pages/paper/index.wxml:view:156:8")
var aX5=_n('view')
_rz(z,aX5,'class',444,e,s,gg)
cs.push("pages/paper/index.wxml:view:157:10")
var tY5=_mz(z,'view',['bindtap',445,'class',1,'data-v',2],[],e,s,gg)
var eZ5=_oz(z,448,e,s,gg)
_(tY5,eZ5)
cs.pop()
_(aX5,tY5)
cs.push("pages/paper/index.wxml:input:158:10")
var b15=_mz(z,'input',['bindinput',449,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(aX5,b15)
cs.push("pages/paper/index.wxml:view:159:10")
var o25=_mz(z,'view',['bindtap',456,'class',1,'data-v',2],[],e,s,gg)
var x35=_oz(z,459,e,s,gg)
_(o25,x35)
cs.pop()
_(aX5,o25)
cs.pop()
_(oB5,aX5)
cs.push("pages/paper/index.wxml:view:161:8")
var o45=_n('view')
_rz(z,o45,'class',460,e,s,gg)
var f55=_v()
_(o45,f55)
cs.push("pages/paper/index.wxml:view:161:32")
var c65=function(o85,h75,c95,gg){
cs.push("pages/paper/index.wxml:view:161:32")
var lA6=_mz(z,'view',['bindtap',463,'class',1,'data-v',2],[],o85,h75,gg)
var aB6=_oz(z,466,o85,h75,gg)
_(lA6,aB6)
cs.pop()
_(c95,lA6)
return c95
}
f55.wxXCkey=2
_2z(z,461,c65,e,s,gg,f55,'item','index','*this')
cs.pop()
cs.pop()
_(oB5,o45)
var fC5=_v()
_(oB5,fC5)
if(_oz(z,467,e,s,gg)){fC5.wxVkey=1
cs.push("pages/paper/index.wxml:view:162:8")
cs.push("pages/paper/index.wxml:view:162:8")
var tC6=_n('view')
_rz(z,tC6,'class',468,e,s,gg)
var eD6=_oz(z,469,e,s,gg)
_(tC6,eD6)
cs.pop()
_(fC5,tC6)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:163:8")
var bE6=_n('view')
_rz(z,bE6,'class',470,e,s,gg)
cs.push("pages/paper/index.wxml:view:163:36")
var oF6=_n('view')
_rz(z,oF6,'class',471,e,s,gg)
var xG6=_oz(z,472,e,s,gg)
_(oF6,xG6)
cs.pop()
_(bE6,oF6)
cs.push("pages/paper/index.wxml:view:163:75")
var oH6=_n('view')
_rz(z,oH6,'class',473,e,s,gg)
var fI6=_oz(z,474,e,s,gg)
_(oH6,fI6)
cs.pop()
_(bE6,oH6)
cs.pop()
_(oB5,bE6)
cs.push("pages/paper/index.wxml:view:164:8")
var cJ6=_n('view')
_rz(z,cJ6,'class',475,e,s,gg)
cs.push("pages/paper/index.wxml:text:164:36")
var hK6=_n('text')
var oL6=_oz(z,476,e,s,gg)
_(hK6,oL6)
cs.pop()
_(cJ6,hK6)
cs.push("pages/paper/index.wxml:view:164:95")
var cM6=_n('view')
_rz(z,cM6,'class',477,e,s,gg)
var oN6=_oz(z,478,e,s,gg)
_(cM6,oN6)
cs.pop()
_(cJ6,cM6)
cs.pop()
_(oB5,cJ6)
fC5.wxXCkey=1
cs.pop()
_(c7S,oB5)
cs.push("pages/paper/index.wxml:view:166:6")
var lO6=_n('view')
_rz(z,lO6,'class',479,e,s,gg)
var aP6=_oz(z,480,e,s,gg)
_(lO6,aP6)
cs.pop()
_(c7S,lO6)
cs.push("pages/paper/index.wxml:view:167:6")
var tQ6=_n('view')
_rz(z,tQ6,'class',481,e,s,gg)
cs.push("pages/paper/index.wxml:view:167:35")
var eR6=_mz(z,'view',['bindtap',482,'class',1],[],e,s,gg)
var bS6=_oz(z,484,e,s,gg)
_(eR6,bS6)
cs.pop()
_(tQ6,eR6)
cs.pop()
_(c7S,tQ6)
cs.pop()
}
else if(_oz(z,485,e,s,gg)){c7S.wxVkey=6
cs.push("pages/paper/index.wxml:block:169:4")
cs.push("pages/paper/index.wxml:view:170:6")
var fW6=_n('view')
_rz(z,fW6,'class',486,e,s,gg)
cs.push("pages/paper/index.wxml:view:171:8")
var hY6=_n('view')
_rz(z,hY6,'class',487,e,s,gg)
cs.push("pages/paper/index.wxml:view:172:10")
var oZ6=_n('view')
_rz(z,oZ6,'class',488,e,s,gg)
cs.push("pages/paper/index.wxml:view:172:32")
var c16=_n('view')
_rz(z,c16,'class',489,e,s,gg)
cs.pop()
_(oZ6,c16)
cs.push("pages/paper/index.wxml:view:173:12")
var o26=_n('view')
_rz(z,o26,'class',490,e,s,gg)
var l36=_oz(z,491,e,s,gg)
_(o26,l36)
cs.pop()
_(oZ6,o26)
cs.pop()
_(hY6,oZ6)
cs.push("pages/paper/index.wxml:view:175:10")
var a46=_n('view')
_rz(z,a46,'class',492,e,s,gg)
var t56=_oz(z,493,e,s,gg)
_(a46,t56)
cs.pop()
_(hY6,a46)
cs.pop()
_(fW6,hY6)
var cX6=_v()
_(fW6,cX6)
if(_oz(z,494,e,s,gg)){cX6.wxVkey=1
cs.push("pages/paper/index.wxml:block:177:8")
cs.push("pages/paper/index.wxml:view:178:10")
var b76=_n('view')
_rz(z,b76,'class',495,e,s,gg)
var o86=_oz(z,496,e,s,gg)
_(b76,o86)
cs.pop()
_(cX6,b76)
cs.push("pages/paper/index.wxml:view:179:10")
var x96=_n('view')
_rz(z,x96,'class',497,e,s,gg)
var o06=_oz(z,498,e,s,gg)
_(x96,o06)
cs.pop()
_(cX6,x96)
var e66=_v()
_(cX6,e66)
if(_oz(z,499,e,s,gg)){e66.wxVkey=1
cs.push("pages/paper/index.wxml:view:180:10")
cs.push("pages/paper/index.wxml:view:180:10")
var fA7=_n('view')
_rz(z,fA7,'class',500,e,s,gg)
cs.push("pages/paper/index.wxml:view:181:12")
var cB7=_n('view')
_rz(z,cB7,'class',501,e,s,gg)
cs.push("pages/paper/index.wxml:text:181:34")
var hC7=_n('text')
var oD7=_oz(z,502,e,s,gg)
_(hC7,oD7)
cs.pop()
_(cB7,hC7)
cs.push("pages/paper/index.wxml:text:181:59")
var cE7=_n('text')
_rz(z,cE7,'class',503,e,s,gg)
var oF7=_oz(z,504,e,s,gg)
_(cE7,oF7)
cs.pop()
_(cB7,cE7)
cs.pop()
_(fA7,cB7)
cs.push("pages/paper/index.wxml:view:182:12")
var lG7=_n('view')
_rz(z,lG7,'class',505,e,s,gg)
cs.push("pages/paper/index.wxml:text:182:34")
var aH7=_n('text')
var tI7=_oz(z,506,e,s,gg)
_(aH7,tI7)
cs.pop()
_(lG7,aH7)
cs.push("pages/paper/index.wxml:text:182:59")
var eJ7=_n('text')
_rz(z,eJ7,'class',507,e,s,gg)
var bK7=_oz(z,508,e,s,gg)
_(eJ7,bK7)
cs.pop()
_(lG7,eJ7)
cs.pop()
_(fA7,lG7)
cs.push("pages/paper/index.wxml:view:183:12")
var oL7=_n('view')
_rz(z,oL7,'class',509,e,s,gg)
cs.push("pages/paper/index.wxml:text:183:34")
var xM7=_n('text')
var oN7=_oz(z,510,e,s,gg)
_(xM7,oN7)
cs.pop()
_(oL7,xM7)
cs.push("pages/paper/index.wxml:text:183:62")
var fO7=_n('text')
_rz(z,fO7,'class',511,e,s,gg)
var cP7=_oz(z,512,e,s,gg)
_(fO7,cP7)
cs.pop()
_(oL7,fO7)
cs.pop()
_(fA7,oL7)
cs.push("pages/paper/index.wxml:view:184:12")
var hQ7=_n('view')
_rz(z,hQ7,'class',513,e,s,gg)
cs.push("pages/paper/index.wxml:text:184:34")
var oR7=_n('text')
var cS7=_oz(z,514,e,s,gg)
_(oR7,cS7)
cs.pop()
_(hQ7,oR7)
cs.push("pages/paper/index.wxml:text:184:59")
var oT7=_n('text')
_rz(z,oT7,'class',515,e,s,gg)
var lU7=_oz(z,516,e,s,gg)
_(oT7,lU7)
cs.pop()
_(hQ7,oT7)
cs.pop()
_(fA7,hQ7)
cs.push("pages/paper/index.wxml:view:185:12")
var aV7=_n('view')
_rz(z,aV7,'class',517,e,s,gg)
cs.push("pages/paper/index.wxml:view:186:14")
var tW7=_n('view')
_rz(z,tW7,'class',518,e,s,gg)
cs.push("pages/paper/index.wxml:text:186:33")
var eX7=_n('text')
var bY7=_oz(z,519,e,s,gg)
_(eX7,bY7)
cs.pop()
_(tW7,eX7)
cs.push("pages/paper/index.wxml:view:186:52")
var oZ7=_n('view')
_rz(z,oZ7,'class',520,e,s,gg)
var x17=_oz(z,521,e,s,gg)
_(oZ7,x17)
cs.pop()
_(tW7,oZ7)
cs.pop()
_(aV7,tW7)
cs.push("pages/paper/index.wxml:view:187:14")
var o27=_n('view')
_rz(z,o27,'class',522,e,s,gg)
cs.push("pages/paper/index.wxml:text:187:33")
var f37=_n('text')
var c47=_oz(z,523,e,s,gg)
_(f37,c47)
cs.pop()
_(o27,f37)
cs.push("pages/paper/index.wxml:view:187:52")
var h57=_n('view')
_rz(z,h57,'class',524,e,s,gg)
var o67=_oz(z,525,e,s,gg)
_(h57,o67)
cs.pop()
_(o27,h57)
cs.pop()
_(aV7,o27)
cs.push("pages/paper/index.wxml:view:188:14")
var c77=_n('view')
_rz(z,c77,'class',526,e,s,gg)
cs.push("pages/paper/index.wxml:text:188:33")
var o87=_n('text')
var l97=_oz(z,527,e,s,gg)
_(o87,l97)
cs.pop()
_(c77,o87)
cs.push("pages/paper/index.wxml:view:188:58")
var a07=_n('view')
_rz(z,a07,'class',528,e,s,gg)
var tA8=_oz(z,529,e,s,gg)
_(a07,tA8)
cs.pop()
_(c77,a07)
cs.pop()
_(aV7,c77)
cs.pop()
_(fA7,aV7)
cs.pop()
_(e66,fA7)
cs.pop()
}
else{e66.wxVkey=2
cs.push("pages/paper/index.wxml:view:191:10")
cs.push("pages/paper/index.wxml:view:191:10")
var eB8=_n('view')
_rz(z,eB8,'class',530,e,s,gg)
cs.push("pages/paper/index.wxml:view:192:12")
var oD8=_n('view')
_rz(z,oD8,'class',531,e,s,gg)
cs.push("pages/paper/index.wxml:text:192:34")
var xE8=_n('text')
var oF8=_oz(z,532,e,s,gg)
_(xE8,oF8)
cs.pop()
_(oD8,xE8)
cs.push("pages/paper/index.wxml:text:192:59")
var fG8=_n('text')
_rz(z,fG8,'class',533,e,s,gg)
var cH8=_oz(z,534,e,s,gg)
_(fG8,cH8)
cs.pop()
_(oD8,fG8)
cs.pop()
_(eB8,oD8)
cs.push("pages/paper/index.wxml:view:193:12")
var hI8=_n('view')
_rz(z,hI8,'class',535,e,s,gg)
cs.push("pages/paper/index.wxml:text:193:34")
var oJ8=_n('text')
var cK8=_oz(z,536,e,s,gg)
_(oJ8,cK8)
cs.pop()
_(hI8,oJ8)
cs.push("pages/paper/index.wxml:text:193:65")
var oL8=_n('text')
_rz(z,oL8,'class',537,e,s,gg)
var lM8=_oz(z,538,e,s,gg)
_(oL8,lM8)
cs.pop()
_(hI8,oL8)
cs.pop()
_(eB8,hI8)
var bC8=_v()
_(eB8,bC8)
if(_oz(z,539,e,s,gg)){bC8.wxVkey=1
cs.push("pages/paper/index.wxml:view:194:12")
cs.push("pages/paper/index.wxml:view:194:12")
var aN8=_n('view')
_rz(z,aN8,'class',540,e,s,gg)
cs.push("pages/paper/index.wxml:text:194:57")
var tO8=_n('text')
var eP8=_oz(z,541,e,s,gg)
_(tO8,eP8)
cs.pop()
_(aN8,tO8)
cs.push("pages/paper/index.wxml:text:194:98")
var bQ8=_n('text')
_rz(z,bQ8,'class',542,e,s,gg)
var oR8=_oz(z,543,e,s,gg)
_(bQ8,oR8)
cs.pop()
_(aN8,bQ8)
cs.pop()
_(bC8,aN8)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:195:12")
var xS8=_n('view')
_rz(z,xS8,'class',544,e,s,gg)
cs.push("pages/paper/index.wxml:text:195:34")
var oT8=_n('text')
var fU8=_oz(z,545,e,s,gg)
_(oT8,fU8)
cs.pop()
_(xS8,oT8)
cs.push("pages/paper/index.wxml:text:195:59")
var cV8=_n('text')
_rz(z,cV8,'class',546,e,s,gg)
var hW8=_oz(z,547,e,s,gg)
_(cV8,hW8)
cs.pop()
_(xS8,cV8)
cs.pop()
_(eB8,xS8)
cs.push("pages/paper/index.wxml:view:196:12")
var oX8=_n('view')
_rz(z,oX8,'class',548,e,s,gg)
cs.push("pages/paper/index.wxml:text:196:34")
var cY8=_n('text')
var oZ8=_oz(z,549,e,s,gg)
_(cY8,oZ8)
cs.pop()
_(oX8,cY8)
cs.push("pages/paper/index.wxml:text:196:59")
var l18=_n('text')
_rz(z,l18,'class',550,e,s,gg)
var a28=_oz(z,551,e,s,gg)
_(l18,a28)
cs.pop()
_(oX8,l18)
cs.pop()
_(eB8,oX8)
cs.push("pages/paper/index.wxml:view:197:12")
var t38=_n('view')
_rz(z,t38,'class',552,e,s,gg)
cs.push("pages/paper/index.wxml:text:197:34")
var e48=_n('text')
var b58=_oz(z,553,e,s,gg)
_(e48,b58)
cs.pop()
_(t38,e48)
cs.push("pages/paper/index.wxml:text:197:59")
var o68=_n('text')
_rz(z,o68,'class',554,e,s,gg)
var x78=_oz(z,555,e,s,gg)
_(o68,x78)
cs.pop()
_(t38,o68)
cs.pop()
_(eB8,t38)
cs.push("pages/paper/index.wxml:view:198:12")
var o88=_n('view')
_rz(z,o88,'class',556,e,s,gg)
cs.push("pages/paper/index.wxml:text:198:34")
var f98=_n('text')
var c08=_oz(z,557,e,s,gg)
_(f98,c08)
cs.pop()
_(o88,f98)
cs.push("pages/paper/index.wxml:text:198:59")
var hA9=_n('text')
_rz(z,hA9,'class',558,e,s,gg)
var oB9=_oz(z,559,e,s,gg)
_(hA9,oB9)
cs.pop()
_(o88,hA9)
cs.pop()
_(eB8,o88)
bC8.wxXCkey=1
cs.pop()
_(e66,eB8)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:200:10")
var cC9=_n('view')
_rz(z,cC9,'class',560,e,s,gg)
var oD9=_oz(z,561,e,s,gg)
_(cC9,oD9)
cs.pop()
_(cX6,cC9)
e66.wxXCkey=1
cs.pop()
}
else{cX6.wxVkey=2
cs.push("pages/paper/index.wxml:block:202:8")
cs.push("pages/paper/index.wxml:view:203:10")
var aF9=_n('view')
_rz(z,aF9,'class',562,e,s,gg)
cs.push("pages/paper/index.wxml:text:203:43")
var tG9=_n('text')
_rz(z,tG9,'class',563,e,s,gg)
var eH9=_oz(z,564,e,s,gg)
_(tG9,eH9)
cs.pop()
_(aF9,tG9)
cs.push("pages/paper/index.wxml:text:203:85")
var bI9=_n('text')
_rz(z,bI9,'class',565,e,s,gg)
var oJ9=_oz(z,566,e,s,gg)
_(bI9,oJ9)
cs.pop()
_(aF9,bI9)
cs.pop()
_(cX6,aF9)
cs.push("pages/paper/index.wxml:view:204:10")
var xK9=_n('view')
_rz(z,xK9,'class',567,e,s,gg)
cs.push("pages/paper/index.wxml:view:205:12")
var oL9=_mz(z,'view',['bindtap',568,'class',1,'data-v',2],[],e,s,gg)
var fM9=_oz(z,571,e,s,gg)
_(oL9,fM9)
cs.pop()
_(xK9,oL9)
cs.push("pages/paper/index.wxml:view:206:12")
var cN9=_mz(z,'view',['bindtap',572,'class',1,'data-v',2],[],e,s,gg)
var hO9=_oz(z,575,e,s,gg)
_(cN9,hO9)
cs.pop()
_(xK9,cN9)
cs.pop()
_(cX6,xK9)
var lE9=_v()
_(cX6,lE9)
if(_oz(z,576,e,s,gg)){lE9.wxVkey=1
cs.push("pages/paper/index.wxml:view:208:10")
cs.push("pages/paper/index.wxml:view:208:10")
var oP9=_n('view')
_rz(z,oP9,'class',577,e,s,gg)
cs.push("pages/paper/index.wxml:view:209:12")
var cQ9=_n('view')
_rz(z,cQ9,'class',578,e,s,gg)
cs.push("pages/paper/index.wxml:view:209:34")
var oR9=_n('view')
_rz(z,oR9,'class',579,e,s,gg)
cs.push("pages/paper/index.wxml:view:209:56")
var lS9=_n('view')
_rz(z,lS9,'class',580,e,s,gg)
cs.pop()
_(oR9,lS9)
cs.push("pages/paper/index.wxml:text:209:117")
var aT9=_n('text')
var tU9=_oz(z,581,e,s,gg)
_(aT9,tU9)
cs.pop()
_(oR9,aT9)
cs.pop()
_(cQ9,oR9)
cs.push("pages/paper/index.wxml:view:209:149")
var eV9=_mz(z,'view',['bindtap',582,'class',1],[],e,s,gg)
var bW9=_oz(z,584,e,s,gg)
_(eV9,bW9)
cs.pop()
_(cQ9,eV9)
cs.pop()
_(oP9,cQ9)
cs.push("pages/paper/index.wxml:view:210:12")
var oX9=_n('view')
_rz(z,oX9,'class',585,e,s,gg)
var xY9=_oz(z,586,e,s,gg)
_(oX9,xY9)
cs.pop()
_(oP9,oX9)
cs.pop()
_(lE9,oP9)
cs.pop()
}
else{lE9.wxVkey=2
cs.push("pages/paper/index.wxml:view:212:10")
cs.push("pages/paper/index.wxml:view:212:10")
var oZ9=_n('view')
_rz(z,oZ9,'class',587,e,s,gg)
var f19=_oz(z,588,e,s,gg)
_(oZ9,f19)
cs.pop()
_(lE9,oZ9)
cs.pop()
}
lE9.wxXCkey=1
cs.pop()
}
cX6.wxXCkey=1
cs.pop()
_(c7S,fW6)
var oT6=_v()
_(c7S,oT6)
if(_oz(z,589,e,s,gg)){oT6.wxVkey=1
cs.push("pages/paper/index.wxml:block:215:6")
cs.push("pages/paper/index.wxml:view:216:8")
var h39=_n('view')
_rz(z,h39,'class',590,e,s,gg)
cs.push("pages/paper/index.wxml:view:217:10")
var o49=_n('view')
_rz(z,o49,'class',591,e,s,gg)
var c59=_oz(z,592,e,s,gg)
_(o49,c59)
cs.pop()
_(h39,o49)
var o69=_v()
_(h39,o69)
cs.push("pages/paper/index.wxml:view:218:10")
var l79=function(t99,a89,e09,gg){
cs.push("pages/paper/index.wxml:view:218:10")
var oB0=_mz(z,'view',['bindtap',595,'class',1,'data-v',2],[],t99,a89,gg)
cs.push("pages/paper/index.wxml:view:219:12")
var xC0=_n('view')
_rz(z,xC0,'class',598,t99,a89,gg)
var oD0=_oz(z,599,t99,a89,gg)
_(xC0,oD0)
cs.pop()
_(oB0,xC0)
cs.push("pages/paper/index.wxml:view:220:12")
var fE0=_n('view')
_rz(z,fE0,'class',600,t99,a89,gg)
cs.push("pages/paper/index.wxml:view:220:31")
var cF0=_n('view')
_rz(z,cF0,'class',601,t99,a89,gg)
var hG0=_oz(z,602,t99,a89,gg)
_(cF0,hG0)
cs.pop()
_(fE0,cF0)
cs.push("pages/paper/index.wxml:view:220:75")
var oH0=_n('view')
_rz(z,oH0,'class',603,t99,a89,gg)
var cI0=_oz(z,604,t99,a89,gg)
_(oH0,cI0)
cs.pop()
_(fE0,oH0)
cs.pop()
_(oB0,fE0)
cs.push("pages/paper/index.wxml:view:221:12")
var oJ0=_n('view')
_rz(z,oJ0,'class',605,t99,a89,gg)
var lK0=_v()
_(oJ0,lK0)
if(_oz(z,606,t99,a89,gg)){lK0.wxVkey=1
cs.push("pages/paper/index.wxml:view:221:77")
cs.push("pages/paper/index.wxml:view:221:77")
var aL0=_n('view')
_rz(z,aL0,'class',607,t99,a89,gg)
cs.pop()
_(lK0,aL0)
cs.pop()
}
lK0.wxXCkey=1
cs.pop()
_(oB0,oJ0)
cs.pop()
_(e09,oB0)
return e09
}
o69.wxXCkey=2
_2z(z,593,l79,e,s,gg,o69,'item','index','key')
cs.pop()
cs.pop()
_(oT6,h39)
var c29=_v()
_(oT6,c29)
if(_oz(z,608,e,s,gg)){c29.wxVkey=1
cs.push("pages/paper/index.wxml:view:224:8")
cs.push("pages/paper/index.wxml:view:224:8")
var tM0=_n('view')
_rz(z,tM0,'class',609,e,s,gg)
cs.push("pages/paper/index.wxml:view:225:10")
var eN0=_n('view')
_rz(z,eN0,'class',610,e,s,gg)
cs.push("pages/paper/index.wxml:view:225:32")
var bO0=_n('view')
_rz(z,bO0,'class',611,e,s,gg)
var oP0=_oz(z,612,e,s,gg)
_(bO0,oP0)
cs.pop()
_(eN0,bO0)
cs.push("pages/paper/index.wxml:text:225:74")
var xQ0=_n('text')
_rz(z,xQ0,'class',613,e,s,gg)
var oR0=_oz(z,614,e,s,gg)
_(xQ0,oR0)
cs.pop()
_(eN0,xQ0)
cs.pop()
_(tM0,eN0)
cs.push("pages/paper/index.wxml:view:226:10")
var fS0=_n('view')
_rz(z,fS0,'class',615,e,s,gg)
var cT0=_v()
_(fS0,cT0)
cs.push("pages/paper/index.wxml:view:226:38")
var hU0=function(cW0,oV0,oX0,gg){
cs.push("pages/paper/index.wxml:view:226:38")
var aZ0=_mz(z,'view',['bindtap',618,'class',1,'data-v',2],[],cW0,oV0,gg)
var t10=_oz(z,621,cW0,oV0,gg)
_(aZ0,t10)
cs.pop()
_(oX0,aZ0)
return oX0
}
cT0.wxXCkey=2
_2z(z,616,hU0,e,s,gg,cT0,'item','index','*this')
cs.pop()
cs.pop()
_(tM0,fS0)
cs.push("pages/paper/index.wxml:view:227:10")
var e20=_n('view')
_rz(z,e20,'class',622,e,s,gg)
var b30=_v()
_(e20,b30)
cs.push("pages/paper/index.wxml:view:228:12")
var o40=function(o60,x50,f70,gg){
cs.push("pages/paper/index.wxml:view:228:12")
var h90=_n('view')
_rz(z,h90,'class',625,o60,x50,gg)
cs.push("pages/paper/index.wxml:view:229:14")
var o00=_n('view')
var cAAB=_oz(z,626,o60,x50,gg)
_(o00,cAAB)
cs.pop()
_(h90,o00)
cs.push("pages/paper/index.wxml:view:230:14")
var oBAB=_n('view')
_rz(z,oBAB,'class',627,o60,x50,gg)
cs.push("pages/paper/index.wxml:input:230:40")
var lCAB=_mz(z,'input',['ariaLabel',628,'bindinput',1,'class',2,'data-v',3,'maxlength',4,'type',5,'value',6],[],o60,x50,gg)
cs.pop()
_(oBAB,lCAB)
cs.push("pages/paper/index.wxml:text:230:196")
var aDAB=_n('text')
var tEAB=_oz(z,635,o60,x50,gg)
_(aDAB,tEAB)
cs.pop()
_(oBAB,aDAB)
cs.pop()
_(h90,oBAB)
cs.pop()
_(f70,h90)
return f70
}
_wp('pages/paper/index.wxml:view:228:12: wx:key="0" does not look like a valid key name.')
b30.wxXCkey=2
_2z(z,623,o40,e,s,gg,b30,'item','index','0')
cs.pop()
cs.pop()
_(tM0,e20)
cs.push("pages/paper/index.wxml:view:233:10")
var eFAB=_n('view')
_rz(z,eFAB,'class',636,e,s,gg)
var bGAB=_oz(z,637,e,s,gg)
_(eFAB,bGAB)
cs.pop()
_(tM0,eFAB)
cs.push("pages/paper/index.wxml:view:234:10")
var oHAB=_n('view')
_rz(z,oHAB,'class',638,e,s,gg)
var xIAB=_oz(z,639,e,s,gg)
_(oHAB,xIAB)
cs.pop()
_(tM0,oHAB)
cs.pop()
_(c29,tM0)
cs.pop()
}
else{c29.wxVkey=2
cs.push("pages/paper/index.wxml:view:236:8")
cs.push("pages/paper/index.wxml:view:236:8")
var oJAB=_n('view')
_rz(z,oJAB,'class',640,e,s,gg)
cs.push("pages/paper/index.wxml:view:237:10")
var fKAB=_n('view')
_rz(z,fKAB,'class',641,e,s,gg)
cs.push("pages/paper/index.wxml:view:237:32")
var cLAB=_n('view')
_rz(z,cLAB,'class',642,e,s,gg)
var hMAB=_oz(z,643,e,s,gg)
_(cLAB,hMAB)
cs.pop()
_(fKAB,cLAB)
cs.push("pages/paper/index.wxml:text:237:74")
var oNAB=_n('text')
_rz(z,oNAB,'class',644,e,s,gg)
var cOAB=_oz(z,645,e,s,gg)
_(oNAB,cOAB)
cs.pop()
_(fKAB,oNAB)
cs.pop()
_(oJAB,fKAB)
cs.push("pages/paper/index.wxml:view:238:10")
var oPAB=_n('view')
_rz(z,oPAB,'class',646,e,s,gg)
var lQAB=_v()
_(oPAB,lQAB)
cs.push("pages/paper/index.wxml:view:238:38")
var aRAB=function(eTAB,tSAB,bUAB,gg){
cs.push("pages/paper/index.wxml:view:238:38")
var xWAB=_mz(z,'view',['bindtap',649,'class',1,'data-v',2],[],eTAB,tSAB,gg)
var oXAB=_oz(z,652,eTAB,tSAB,gg)
_(xWAB,oXAB)
cs.pop()
_(bUAB,xWAB)
return bUAB
}
_wp('pages/paper/index.wxml:view:238:38: wx:key="0" does not look like a valid key name.')
lQAB.wxXCkey=2
_2z(z,647,aRAB,e,s,gg,lQAB,'item','index','0')
cs.pop()
cs.pop()
_(oJAB,oPAB)
cs.push("pages/paper/index.wxml:view:239:10")
var fYAB=_n('view')
_rz(z,fYAB,'class',653,e,s,gg)
var cZAB=_oz(z,654,e,s,gg)
_(fYAB,cZAB)
cs.pop()
_(oJAB,fYAB)
cs.pop()
_(c29,oJAB)
cs.pop()
}
c29.wxXCkey=1
cs.pop()
}
var xU6=_v()
_(c7S,xU6)
if(_oz(z,655,e,s,gg)){xU6.wxVkey=1
cs.push("pages/paper/index.wxml:view:242:6")
cs.push("pages/paper/index.wxml:view:242:6")
var h1AB=_n('view')
_rz(z,h1AB,'class',656,e,s,gg)
cs.push("pages/paper/index.wxml:view:243:8")
var c3AB=_n('view')
_rz(z,c3AB,'class',657,e,s,gg)
var o4AB=_oz(z,658,e,s,gg)
_(c3AB,o4AB)
cs.push("pages/paper/index.wxml:text:243:40")
var l5AB=_n('text')
_rz(z,l5AB,'class',659,e,s,gg)
var a6AB=_oz(z,660,e,s,gg)
_(l5AB,a6AB)
cs.pop()
_(c3AB,l5AB)
cs.pop()
_(h1AB,c3AB)
var o2AB=_v()
_(h1AB,o2AB)
if(_oz(z,661,e,s,gg)){o2AB.wxVkey=1
cs.push("pages/paper/index.wxml:view:244:8")
cs.push("pages/paper/index.wxml:view:244:8")
var t7AB=_n('view')
_rz(z,t7AB,'class',662,e,s,gg)
var e8AB=_oz(z,663,e,s,gg)
_(t7AB,e8AB)
cs.pop()
_(o2AB,t7AB)
cs.pop()
}
var b9AB=_v()
_(h1AB,b9AB)
cs.push("pages/paper/index.wxml:view:245:8")
var o0AB=function(oBBB,xABB,fCBB,gg){
cs.push("pages/paper/index.wxml:view:245:8")
var hEBB=_n('view')
_rz(z,hEBB,'class',666,oBBB,xABB,gg)
cs.push("pages/paper/index.wxml:view:246:10")
var oHBB=_n('view')
_rz(z,oHBB,'class',667,oBBB,xABB,gg)
cs.push("pages/paper/index.wxml:view:246:32")
var lIBB=_n('view')
_rz(z,lIBB,'class',668,oBBB,xABB,gg)
cs.push("pages/paper/index.wxml:text:246:54")
var aJBB=_n('text')
_rz(z,aJBB,'class',669,oBBB,xABB,gg)
var tKBB=_oz(z,670,oBBB,xABB,gg)
_(aJBB,tKBB)
cs.pop()
_(lIBB,aJBB)
cs.push("pages/paper/index.wxml:text:246:99")
var eLBB=_n('text')
_rz(z,eLBB,'class',671,oBBB,xABB,gg)
var bMBB=_oz(z,672,oBBB,xABB,gg)
_(eLBB,bMBB)
cs.pop()
_(lIBB,eLBB)
cs.pop()
_(oHBB,lIBB)
cs.push("pages/paper/index.wxml:text:246:151")
var oNBB=_n('text')
_rz(z,oNBB,'class',673,oBBB,xABB,gg)
var xOBB=_oz(z,674,oBBB,xABB,gg)
_(oNBB,xOBB)
cs.pop()
_(oHBB,oNBB)
cs.pop()
_(hEBB,oHBB)
cs.push("pages/paper/index.wxml:view:247:10")
var oPBB=_n('view')
_rz(z,oPBB,'class',675,oBBB,xABB,gg)
cs.push("pages/paper/index.wxml:text:247:32")
var fQBB=_n('text')
_rz(z,fQBB,'class',676,oBBB,xABB,gg)
var cRBB=_oz(z,677,oBBB,xABB,gg)
_(fQBB,cRBB)
cs.pop()
_(oPBB,fQBB)
cs.push("pages/paper/index.wxml:text:247:112")
var hSBB=_n('text')
_rz(z,hSBB,'class',678,oBBB,xABB,gg)
var oTBB=_oz(z,679,oBBB,xABB,gg)
_(hSBB,oTBB)
cs.pop()
_(oPBB,hSBB)
cs.pop()
_(hEBB,oPBB)
var oFBB=_v()
_(hEBB,oFBB)
if(_oz(z,680,oBBB,xABB,gg)){oFBB.wxVkey=1
cs.push("pages/paper/index.wxml:view:248:10")
cs.push("pages/paper/index.wxml:view:248:10")
var cUBB=_n('view')
_rz(z,cUBB,'class',681,oBBB,xABB,gg)
cs.push("pages/paper/index.wxml:view:249:12")
var oVBB=_n('view')
_rz(z,oVBB,'class',682,oBBB,xABB,gg)
var lWBB=_oz(z,683,oBBB,xABB,gg)
_(oVBB,lWBB)
cs.push("pages/paper/index.wxml:view:249:43")
var aXBB=_n('view')
_rz(z,aXBB,'class',684,oBBB,xABB,gg)
var tYBB=_oz(z,685,oBBB,xABB,gg)
_(aXBB,tYBB)
cs.pop()
_(oVBB,aXBB)
cs.pop()
_(cUBB,oVBB)
cs.push("pages/paper/index.wxml:view:250:12")
var eZBB=_n('view')
_rz(z,eZBB,'class',686,oBBB,xABB,gg)
var b1BB=_oz(z,687,oBBB,xABB,gg)
_(eZBB,b1BB)
cs.push("pages/paper/index.wxml:view:250:40")
var o2BB=_n('view')
_rz(z,o2BB,'class',688,oBBB,xABB,gg)
var x3BB=_oz(z,689,oBBB,xABB,gg)
_(o2BB,x3BB)
cs.pop()
_(eZBB,o2BB)
cs.pop()
_(cUBB,eZBB)
cs.push("pages/paper/index.wxml:view:251:12")
var o4BB=_n('view')
_rz(z,o4BB,'class',690,oBBB,xABB,gg)
var f5BB=_oz(z,691,oBBB,xABB,gg)
_(o4BB,f5BB)
cs.push("pages/paper/index.wxml:view:251:46")
var c6BB=_n('view')
_rz(z,c6BB,'class',692,oBBB,xABB,gg)
var h7BB=_oz(z,693,oBBB,xABB,gg)
_(c6BB,h7BB)
cs.pop()
_(o4BB,c6BB)
cs.pop()
_(cUBB,o4BB)
cs.pop()
_(oFBB,cUBB)
cs.pop()
}
var cGBB=_v()
_(hEBB,cGBB)
if(_oz(z,694,oBBB,xABB,gg)){cGBB.wxVkey=1
cs.push("pages/paper/index.wxml:view:253:10")
cs.push("pages/paper/index.wxml:view:253:10")
var o8BB=_n('view')
_rz(z,o8BB,'class',695,oBBB,xABB,gg)
var c9BB=_oz(z,696,oBBB,xABB,gg)
_(o8BB,c9BB)
cs.pop()
_(cGBB,o8BB)
cs.pop()
}
oFBB.wxXCkey=1
cGBB.wxXCkey=1
cs.pop()
_(fCBB,hEBB)
return fCBB
}
b9AB.wxXCkey=2
_2z(z,664,o0AB,e,s,gg,b9AB,'item','index','symbol')
cs.pop()
o2AB.wxXCkey=1
cs.pop()
_(xU6,h1AB)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:256:6")
var o0BB=_n('view')
_rz(z,o0BB,'class',697,e,s,gg)
cs.push("pages/paper/index.wxml:view:257:8")
var aBCB=_n('view')
_rz(z,aBCB,'class',698,e,s,gg)
var tCCB=_oz(z,699,e,s,gg)
_(aBCB,tCCB)
cs.pop()
_(o0BB,aBCB)
cs.push("pages/paper/index.wxml:view:258:8")
var eDCB=_n('view')
_rz(z,eDCB,'class',700,e,s,gg)
var bECB=_oz(z,701,e,s,gg)
_(eDCB,bECB)
cs.pop()
_(o0BB,eDCB)
var lACB=_v()
_(o0BB,lACB)
if(_oz(z,702,e,s,gg)){lACB.wxVkey=1
cs.push("pages/paper/index.wxml:view:259:8")
cs.push("pages/paper/index.wxml:view:259:8")
var oFCB=_n('view')
_rz(z,oFCB,'class',703,e,s,gg)
var xGCB=_oz(z,704,e,s,gg)
_(oFCB,xGCB)
cs.pop()
_(lACB,oFCB)
cs.pop()
}
else{lACB.wxVkey=2
cs.push("pages/paper/index.wxml:view:260:8")
cs.push("pages/paper/index.wxml:view:260:8")
var oHCB=_n('view')
_rz(z,oHCB,'class',705,e,s,gg)
var fICB=_oz(z,706,e,s,gg)
_(oHCB,fICB)
cs.pop()
_(lACB,oHCB)
cs.pop()
}
lACB.wxXCkey=1
cs.pop()
_(c7S,o0BB)
var oV6=_v()
_(c7S,oV6)
if(_oz(z,707,e,s,gg)){oV6.wxVkey=1
cs.push("pages/paper/index.wxml:view:262:6")
cs.push("pages/paper/index.wxml:view:262:6")
var cJCB=_n('view')
_rz(z,cJCB,'class',708,e,s,gg)
cs.push("pages/paper/index.wxml:view:263:8")
var hKCB=_n('view')
_rz(z,hKCB,'class',709,e,s,gg)
var oLCB=_oz(z,710,e,s,gg)
_(hKCB,oLCB)
cs.push("pages/paper/index.wxml:text:263:40")
var cMCB=_n('text')
_rz(z,cMCB,'class',711,e,s,gg)
var oNCB=_oz(z,712,e,s,gg)
_(cMCB,oNCB)
cs.pop()
_(hKCB,cMCB)
cs.pop()
_(cJCB,hKCB)
var lOCB=_v()
_(cJCB,lOCB)
cs.push("pages/paper/index.wxml:view:264:8")
var aPCB=function(eRCB,tQCB,bSCB,gg){
cs.push("pages/paper/index.wxml:view:264:8")
var xUCB=_n('view')
_rz(z,xUCB,'class',715,eRCB,tQCB,gg)
cs.push("pages/paper/index.wxml:view:265:10")
var oVCB=_n('view')
_rz(z,oVCB,'class',716,eRCB,tQCB,gg)
cs.push("pages/paper/index.wxml:view:265:32")
var fWCB=_n('view')
_rz(z,fWCB,'class',717,eRCB,tQCB,gg)
var cXCB=_oz(z,718,eRCB,tQCB,gg)
_(fWCB,cXCB)
cs.pop()
_(oVCB,fWCB)
cs.push("pages/paper/index.wxml:view:265:76")
var hYCB=_n('view')
_rz(z,hYCB,'class',719,eRCB,tQCB,gg)
var oZCB=_oz(z,720,eRCB,tQCB,gg)
_(hYCB,oZCB)
cs.pop()
_(oVCB,hYCB)
cs.pop()
_(xUCB,oVCB)
cs.push("pages/paper/index.wxml:view:266:10")
var c1CB=_n('view')
_rz(z,c1CB,'class',721,eRCB,tQCB,gg)
var o2CB=_oz(z,722,eRCB,tQCB,gg)
_(c1CB,o2CB)
cs.pop()
_(xUCB,c1CB)
cs.push("pages/paper/index.wxml:view:267:10")
var l3CB=_n('view')
_rz(z,l3CB,'class',723,eRCB,tQCB,gg)
var a4CB=_oz(z,724,eRCB,tQCB,gg)
_(l3CB,a4CB)
cs.pop()
_(xUCB,l3CB)
var t5CB=_v()
_(xUCB,t5CB)
cs.push("pages/paper/index.wxml:view:268:10")
var e6CB=function(o8CB,b7CB,x9CB,gg){
cs.push("pages/paper/index.wxml:view:268:10")
var fADB=_n('view')
_rz(z,fADB,'class',728,o8CB,b7CB,gg)
var cBDB=_oz(z,729,o8CB,b7CB,gg)
_(fADB,cBDB)
cs.pop()
_(x9CB,fADB)
return x9CB
}
t5CB.wxXCkey=2
_2z(z,726,e6CB,eRCB,tQCB,gg,t5CB,'note','index','*this')
cs.pop()
cs.pop()
_(bSCB,xUCB)
return bSCB
}
lOCB.wxXCkey=2
_2z(z,713,aPCB,e,s,gg,lOCB,'item','index','key')
cs.pop()
cs.pop()
_(oV6,cJCB)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:271:6")
var hCDB=_n('view')
_rz(z,hCDB,'class',730,e,s,gg)
var oDDB=_v()
_(hCDB,oDDB)
if(_oz(z,731,e,s,gg)){oDDB.wxVkey=1
cs.push("pages/paper/index.wxml:view:272:8")
cs.push("pages/paper/index.wxml:view:272:8")
var cEDB=_mz(z,'view',['bindtap',732,'class',1],[],e,s,gg)
var oFDB=_oz(z,734,e,s,gg)
_(cEDB,oFDB)
cs.pop()
_(oDDB,cEDB)
cs.pop()
}
else{oDDB.wxVkey=2
cs.push("pages/paper/index.wxml:view:273:8")
cs.push("pages/paper/index.wxml:view:273:8")
var lGDB=_mz(z,'view',['bindtap',735,'class',1],[],e,s,gg)
var aHDB=_oz(z,737,e,s,gg)
_(lGDB,aHDB)
cs.pop()
_(oDDB,lGDB)
cs.pop()
}
oDDB.wxXCkey=1
cs.pop()
_(c7S,hCDB)
oT6.wxXCkey=1
xU6.wxXCkey=1
oV6.wxXCkey=1
cs.pop()
}
else if(_oz(z,738,e,s,gg)){c7S.wxVkey=7
cs.push("pages/paper/index.wxml:block:276:4")
cs.push("pages/paper/index.wxml:view:277:6")
var tIDB=_n('view')
_rz(z,tIDB,'class',739,e,s,gg)
cs.push("pages/paper/index.wxml:view:278:8")
var eJDB=_n('view')
_rz(z,eJDB,'class',740,e,s,gg)
cs.push("pages/paper/index.wxml:view:278:30")
var bKDB=_n('view')
_rz(z,bKDB,'class',741,e,s,gg)
var oLDB=_oz(z,742,e,s,gg)
_(bKDB,oLDB)
cs.pop()
_(eJDB,bKDB)
cs.push("pages/paper/index.wxml:view:278:72")
var xMDB=_n('view')
_rz(z,xMDB,'class',743,e,s,gg)
var oNDB=_oz(z,744,e,s,gg)
_(xMDB,oNDB)
cs.pop()
_(eJDB,xMDB)
cs.pop()
_(tIDB,eJDB)
cs.push("pages/paper/index.wxml:view:279:8")
var fODB=_n('view')
_rz(z,fODB,'class',745,e,s,gg)
cs.push("pages/paper/index.wxml:view:279:36")
var cPDB=_mz(z,'view',['bindtap',746,'class',1,'data-v',2],[],e,s,gg)
var hQDB=_oz(z,749,e,s,gg)
_(cPDB,hQDB)
cs.pop()
_(fODB,cPDB)
cs.push("pages/paper/index.wxml:view:279:132")
var oRDB=_mz(z,'view',['bindtap',750,'class',1,'data-v',2],[],e,s,gg)
var cSDB=_oz(z,753,e,s,gg)
_(oRDB,cSDB)
cs.pop()
_(fODB,oRDB)
cs.pop()
_(tIDB,fODB)
cs.push("pages/paper/index.wxml:view:280:8")
var oTDB=_n('view')
_rz(z,oTDB,'class',754,e,s,gg)
var lUDB=_oz(z,755,e,s,gg)
_(oTDB,lUDB)
cs.pop()
_(tIDB,oTDB)
cs.pop()
_(c7S,tIDB)
cs.push("pages/paper/index.wxml:view:282:6")
var aVDB=_n('view')
_rz(z,aVDB,'class',756,e,s,gg)
cs.push("pages/paper/index.wxml:view:283:8")
var tWDB=_n('view')
_rz(z,tWDB,'class',757,e,s,gg)
var eXDB=_oz(z,758,e,s,gg)
_(tWDB,eXDB)
cs.pop()
_(aVDB,tWDB)
var bYDB=_v()
_(aVDB,bYDB)
cs.push("pages/paper/index.wxml:view:284:8")
var oZDB=function(o2DB,x1DB,f3DB,gg){
cs.push("pages/paper/index.wxml:view:284:8")
var h5DB=_mz(z,'view',['bindtap',761,'class',1,'data-v',2],[],o2DB,x1DB,gg)
cs.push("pages/paper/index.wxml:view:285:10")
var o6DB=_n('view')
_rz(z,o6DB,'class',764,o2DB,x1DB,gg)
var c7DB=_oz(z,765,o2DB,x1DB,gg)
_(o6DB,c7DB)
cs.pop()
_(h5DB,o6DB)
cs.push("pages/paper/index.wxml:view:286:10")
var o8DB=_n('view')
_rz(z,o8DB,'class',766,o2DB,x1DB,gg)
cs.push("pages/paper/index.wxml:view:286:29")
var l9DB=_n('view')
_rz(z,l9DB,'class',767,o2DB,x1DB,gg)
var a0DB=_oz(z,768,o2DB,x1DB,gg)
_(l9DB,a0DB)
cs.pop()
_(o8DB,l9DB)
cs.push("pages/paper/index.wxml:view:286:73")
var tAEB=_n('view')
_rz(z,tAEB,'class',769,o2DB,x1DB,gg)
var eBEB=_oz(z,770,o2DB,x1DB,gg)
_(tAEB,eBEB)
cs.pop()
_(o8DB,tAEB)
cs.pop()
_(h5DB,o8DB)
cs.push("pages/paper/index.wxml:view:287:10")
var bCEB=_n('view')
_rz(z,bCEB,'class',771,o2DB,x1DB,gg)
var oDEB=_v()
_(bCEB,oDEB)
if(_oz(z,772,o2DB,x1DB,gg)){oDEB.wxVkey=1
cs.push("pages/paper/index.wxml:view:287:71")
cs.push("pages/paper/index.wxml:view:287:71")
var xEEB=_n('view')
_rz(z,xEEB,'class',773,o2DB,x1DB,gg)
cs.pop()
_(oDEB,xEEB)
cs.pop()
}
oDEB.wxXCkey=1
cs.pop()
_(h5DB,bCEB)
cs.pop()
_(f3DB,h5DB)
return f3DB
}
bYDB.wxXCkey=2
_2z(z,759,oZDB,e,s,gg,bYDB,'item','index','key')
cs.pop()
cs.pop()
_(c7S,aVDB)
cs.push("pages/paper/index.wxml:view:290:6")
var oFEB=_n('view')
_rz(z,oFEB,'class',774,e,s,gg)
cs.push("pages/paper/index.wxml:view:291:8")
var fGEB=_n('view')
_rz(z,fGEB,'class',775,e,s,gg)
var cHEB=_oz(z,776,e,s,gg)
_(fGEB,cHEB)
cs.pop()
_(oFEB,fGEB)
cs.push("pages/paper/index.wxml:view:292:8")
var hIEB=_n('view')
_rz(z,hIEB,'class',777,e,s,gg)
var oJEB=_oz(z,778,e,s,gg)
_(hIEB,oJEB)
cs.pop()
_(oFEB,hIEB)
cs.push("pages/paper/index.wxml:view:293:8")
var cKEB=_n('view')
_rz(z,cKEB,'class',779,e,s,gg)
var oLEB=_oz(z,780,e,s,gg)
_(cKEB,oLEB)
cs.pop()
_(oFEB,cKEB)
cs.push("pages/paper/index.wxml:view:294:8")
var lMEB=_mz(z,'view',['bindtap',781,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:294:61")
var aNEB=_n('text')
_rz(z,aNEB,'class',783,e,s,gg)
var tOEB=_oz(z,784,e,s,gg)
_(aNEB,tOEB)
cs.pop()
_(lMEB,aNEB)
cs.push("pages/paper/index.wxml:text:294:103")
var ePEB=_n('text')
_rz(z,ePEB,'class',785,e,s,gg)
var bQEB=_oz(z,786,e,s,gg)
_(ePEB,bQEB)
cs.pop()
_(lMEB,ePEB)
cs.pop()
_(oFEB,lMEB)
cs.pop()
_(c7S,oFEB)
cs.push("pages/paper/index.wxml:view:296:6")
var oREB=_n('view')
_rz(z,oREB,'class',787,e,s,gg)
cs.push("pages/paper/index.wxml:view:296:35")
var xSEB=_mz(z,'view',['bindtap',788,'class',1],[],e,s,gg)
var oTEB=_oz(z,790,e,s,gg)
_(xSEB,oTEB)
cs.pop()
_(oREB,xSEB)
cs.pop()
_(c7S,oREB)
cs.pop()
}
else if(_oz(z,791,e,s,gg)){c7S.wxVkey=8
cs.push("pages/paper/index.wxml:block:298:4")
cs.push("pages/paper/index.wxml:view:299:6")
var oXEB=_n('view')
_rz(z,oXEB,'class',792,e,s,gg)
cs.push("pages/paper/index.wxml:view:300:8")
var oZEB=_n('view')
_rz(z,oZEB,'class',793,e,s,gg)
cs.push("pages/paper/index.wxml:view:300:30")
var l1EB=_n('view')
_rz(z,l1EB,'class',794,e,s,gg)
var a2EB=_oz(z,795,e,s,gg)
_(l1EB,a2EB)
cs.pop()
_(oZEB,l1EB)
cs.push("pages/paper/index.wxml:view:300:77")
var t3EB=_n('view')
_rz(z,t3EB,'class',796,e,s,gg)
var e4EB=_oz(z,797,e,s,gg)
_(t3EB,e4EB)
cs.pop()
_(oZEB,t3EB)
cs.pop()
_(oXEB,oZEB)
var cYEB=_v()
_(oXEB,cYEB)
if(_oz(z,798,e,s,gg)){cYEB.wxVkey=1
cs.push("pages/paper/index.wxml:view:301:8")
cs.push("pages/paper/index.wxml:view:301:8")
var b5EB=_n('view')
_rz(z,b5EB,'class',799,e,s,gg)
var o6EB=_oz(z,800,e,s,gg)
_(b5EB,o6EB)
cs.pop()
_(cYEB,b5EB)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:302:8")
var x7EB=_n('view')
_rz(z,x7EB,'class',801,e,s,gg)
cs.push("pages/paper/index.wxml:view:303:10")
var o8EB=_n('view')
_rz(z,o8EB,'class',802,e,s,gg)
cs.push("pages/paper/index.wxml:view:303:29")
var f9EB=_n('view')
_rz(z,f9EB,'class',803,e,s,gg)
var c0EB=_oz(z,804,e,s,gg)
_(f9EB,c0EB)
cs.pop()
_(o8EB,f9EB)
cs.push("pages/paper/index.wxml:view:303:71")
var hAFB=_n('view')
_rz(z,hAFB,'class',805,e,s,gg)
var oBFB=_oz(z,806,e,s,gg)
_(hAFB,oBFB)
cs.pop()
_(o8EB,hAFB)
cs.pop()
_(x7EB,o8EB)
cs.push("pages/paper/index.wxml:view:304:10")
var cCFB=_n('view')
_rz(z,cCFB,'class',807,e,s,gg)
var oDFB=_oz(z,808,e,s,gg)
_(cCFB,oDFB)
cs.pop()
_(x7EB,cCFB)
cs.push("pages/paper/index.wxml:view:305:10")
var lEFB=_n('view')
_rz(z,lEFB,'class',809,e,s,gg)
cs.push("pages/paper/index.wxml:view:305:35")
var aFFB=_n('view')
_rz(z,aFFB,'class',810,e,s,gg)
var tGFB=_oz(z,811,e,s,gg)
_(aFFB,tGFB)
cs.pop()
_(lEFB,aFFB)
cs.push("pages/paper/index.wxml:view:305:77")
var eHFB=_n('view')
_rz(z,eHFB,'class',812,e,s,gg)
var bIFB=_oz(z,813,e,s,gg)
_(eHFB,bIFB)
cs.pop()
_(lEFB,eHFB)
cs.pop()
_(x7EB,lEFB)
cs.pop()
_(oXEB,x7EB)
cs.push("pages/paper/index.wxml:view:307:8")
var oJFB=_n('view')
_rz(z,oJFB,'class',814,e,s,gg)
cs.push("pages/paper/index.wxml:text:307:42")
var xKFB=_n('text')
var oLFB=_oz(z,815,e,s,gg)
_(xKFB,oLFB)
cs.pop()
_(oJFB,xKFB)
cs.push("pages/paper/index.wxml:text:307:81")
var fMFB=_n('text')
var cNFB=_oz(z,816,e,s,gg)
_(fMFB,cNFB)
cs.pop()
_(oJFB,fMFB)
cs.pop()
_(oXEB,oJFB)
cYEB.wxXCkey=1
cs.pop()
_(c7S,oXEB)
var fUEB=_v()
_(c7S,fUEB)
if(_oz(z,817,e,s,gg)){fUEB.wxVkey=1
cs.push("pages/paper/index.wxml:view:309:6")
cs.push("pages/paper/index.wxml:view:309:6")
var hOFB=_n('view')
_rz(z,hOFB,'class',818,e,s,gg)
cs.push("pages/paper/index.wxml:view:310:8")
var oPFB=_n('view')
_rz(z,oPFB,'class',819,e,s,gg)
var cQFB=_oz(z,820,e,s,gg)
_(oPFB,cQFB)
cs.push("pages/paper/index.wxml:view:310:46")
var oRFB=_n('view')
_rz(z,oRFB,'class',821,e,s,gg)
var lSFB=_oz(z,822,e,s,gg)
_(oRFB,lSFB)
cs.pop()
_(oPFB,oRFB)
cs.pop()
_(hOFB,oPFB)
var aTFB=_v()
_(hOFB,aTFB)
cs.push("pages/paper/index.wxml:view:311:8")
var tUFB=function(bWFB,eVFB,oXFB,gg){
cs.push("pages/paper/index.wxml:view:311:8")
var oZFB=_n('view')
_rz(z,oZFB,'class',825,bWFB,eVFB,gg)
cs.push("pages/paper/index.wxml:view:312:10")
var f1FB=_n('view')
_rz(z,f1FB,'class',826,bWFB,eVFB,gg)
cs.push("pages/paper/index.wxml:view:312:32")
var c2FB=_n('view')
_rz(z,c2FB,'class',827,bWFB,eVFB,gg)
cs.push("pages/paper/index.wxml:text:312:54")
var h3FB=_n('text')
_rz(z,h3FB,'class',828,bWFB,eVFB,gg)
var o4FB=_oz(z,829,bWFB,eVFB,gg)
_(h3FB,o4FB)
cs.pop()
_(c2FB,h3FB)
cs.push("pages/paper/index.wxml:text:312:108")
var c5FB=_n('text')
_rz(z,c5FB,'class',830,bWFB,eVFB,gg)
var o6FB=_oz(z,831,bWFB,eVFB,gg)
_(c5FB,o6FB)
cs.pop()
_(c2FB,c5FB)
cs.pop()
_(f1FB,c2FB)
cs.push("pages/paper/index.wxml:view:312:160")
var l7FB=_n('view')
_rz(z,l7FB,'class',832,bWFB,eVFB,gg)
var a8FB=_oz(z,833,bWFB,eVFB,gg)
_(l7FB,a8FB)
cs.pop()
_(f1FB,l7FB)
cs.pop()
_(oZFB,f1FB)
cs.push("pages/paper/index.wxml:view:313:10")
var t9FB=_n('view')
_rz(z,t9FB,'class',834,bWFB,eVFB,gg)
cs.push("pages/paper/index.wxml:text:313:46")
var e0FB=_n('text')
var bAGB=_oz(z,835,bWFB,eVFB,gg)
_(e0FB,bAGB)
cs.pop()
_(t9FB,e0FB)
cs.push("pages/paper/index.wxml:text:313:97")
var oBGB=_n('text')
var xCGB=_oz(z,836,bWFB,eVFB,gg)
_(oBGB,xCGB)
cs.pop()
_(t9FB,oBGB)
cs.pop()
_(oZFB,t9FB)
cs.push("pages/paper/index.wxml:view:314:10")
var oDGB=_n('view')
_rz(z,oDGB,'class',837,bWFB,eVFB,gg)
var fEGB=_oz(z,838,bWFB,eVFB,gg)
_(oDGB,fEGB)
cs.pop()
_(oZFB,oDGB)
cs.pop()
_(oXFB,oZFB)
return oXFB
}
aTFB.wxXCkey=2
_2z(z,823,tUFB,e,s,gg,aTFB,'item','index','symbol')
cs.pop()
cs.pop()
_(fUEB,hOFB)
cs.pop()
}
var cVEB=_v()
_(c7S,cVEB)
if(_oz(z,839,e,s,gg)){cVEB.wxVkey=1
cs.push("pages/paper/index.wxml:view:317:6")
cs.push("pages/paper/index.wxml:view:317:6")
var cFGB=_n('view')
_rz(z,cFGB,'class',840,e,s,gg)
cs.push("pages/paper/index.wxml:view:318:8")
var hGGB=_n('view')
_rz(z,hGGB,'class',841,e,s,gg)
var oHGB=_oz(z,842,e,s,gg)
_(hGGB,oHGB)
cs.pop()
_(cFGB,hGGB)
var cIGB=_v()
_(cFGB,cIGB)
cs.push("pages/paper/index.wxml:view:319:8")
var oJGB=function(aLGB,lKGB,tMGB,gg){
cs.push("pages/paper/index.wxml:view:319:8")
var bOGB=_n('view')
_rz(z,bOGB,'class',845,aLGB,lKGB,gg)
cs.push("pages/paper/index.wxml:text:319:80")
var oPGB=_n('text')
_rz(z,oPGB,'class',846,aLGB,lKGB,gg)
var xQGB=_oz(z,847,aLGB,lKGB,gg)
_(oPGB,xQGB)
cs.pop()
_(bOGB,oPGB)
cs.push("pages/paper/index.wxml:text:319:121")
var oRGB=_n('text')
_rz(z,oRGB,'class',848,aLGB,lKGB,gg)
var fSGB=_oz(z,849,aLGB,lKGB,gg)
_(oRGB,fSGB)
cs.pop()
_(bOGB,oRGB)
cs.push("pages/paper/index.wxml:text:319:173")
var cTGB=_n('text')
_rz(z,cTGB,'class',850,aLGB,lKGB,gg)
var hUGB=_oz(z,851,aLGB,lKGB,gg)
_(cTGB,hUGB)
cs.pop()
_(bOGB,cTGB)
cs.pop()
_(tMGB,bOGB)
return tMGB
}
cIGB.wxXCkey=2
_2z(z,843,oJGB,e,s,gg,cIGB,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:320:8")
var oVGB=_n('view')
_rz(z,oVGB,'class',852,e,s,gg)
var cWGB=_oz(z,853,e,s,gg)
_(oVGB,cWGB)
cs.pop()
_(cFGB,oVGB)
cs.pop()
_(cVEB,cFGB)
cs.pop()
}
var hWEB=_v()
_(c7S,hWEB)
if(_oz(z,854,e,s,gg)){hWEB.wxVkey=1
cs.push("pages/paper/index.wxml:view:322:6")
cs.push("pages/paper/index.wxml:view:322:6")
var oXGB=_n('view')
_rz(z,oXGB,'class',855,e,s,gg)
var lYGB=_v()
_(oXGB,lYGB)
cs.push("pages/paper/index.wxml:view:322:64")
var aZGB=function(e2GB,t1GB,b3GB,gg){
cs.push("pages/paper/index.wxml:view:322:64")
var x5GB=_n('view')
_rz(z,x5GB,'class',858,e2GB,t1GB,gg)
var o6GB=_oz(z,859,e2GB,t1GB,gg)
_(x5GB,o6GB)
cs.pop()
_(b3GB,x5GB)
return b3GB
}
lYGB.wxXCkey=2
_2z(z,856,aZGB,e,s,gg,lYGB,'item','index','*this')
cs.pop()
cs.pop()
_(hWEB,oXGB)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:323:6")
var f7GB=_n('view')
_rz(z,f7GB,'class',860,e,s,gg)
var c8GB=_oz(z,861,e,s,gg)
_(f7GB,c8GB)
cs.pop()
_(c7S,f7GB)
cs.push("pages/paper/index.wxml:view:324:6")
var h9GB=_n('view')
_rz(z,h9GB,'class',862,e,s,gg)
cs.push("pages/paper/index.wxml:view:324:35")
var cAHB=_mz(z,'view',['bindtap',863,'class',1],[],e,s,gg)
var oBHB=_oz(z,865,e,s,gg)
_(cAHB,oBHB)
cs.pop()
_(h9GB,cAHB)
var o0GB=_v()
_(h9GB,o0GB)
if(_oz(z,866,e,s,gg)){o0GB.wxVkey=1
cs.push("pages/paper/index.wxml:view:325:8")
cs.push("pages/paper/index.wxml:view:325:8")
var lCHB=_mz(z,'view',['bindtap',867,'class',1],[],e,s,gg)
var aDHB=_oz(z,869,e,s,gg)
_(lCHB,aDHB)
cs.pop()
_(o0GB,lCHB)
cs.pop()
}
o0GB.wxXCkey=1
cs.pop()
_(c7S,h9GB)
fUEB.wxXCkey=1
cVEB.wxXCkey=1
hWEB.wxXCkey=1
cs.pop()
}
cs.push("pages/paper/index.wxml:view:328:4")
var tEHB=_n('view')
_rz(z,tEHB,'class',870,e,s,gg)
cs.pop()
_(o2S,tEHB)
f3S.wxXCkey=1
c4S.wxXCkey=1
h5S.wxXCkey=1
o6S.wxXCkey=1
c7S.wxXCkey=1
cs.pop()
_(r,o2S)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_7()
cs.push("pages/portfolio/index.wxml:view:1:1")
var bGHB=_n('view')
_rz(z,bGHB,'class',0,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:4")
var fKHB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:76")
var cLHB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var hMHB=_v()
_(cLHB,hMHB)
if(_oz(z,5,e,s,gg)){hMHB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:3:6")
cs.push("pages/portfolio/index.wxml:view:3:30")
var oNHB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:3:75")
var cOHB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(oNHB,cOHB)
cs.pop()
_(hMHB,oNHB)
cs.push("pages/portfolio/index.wxml:view:3:126")
var oPHB=_n('view')
_rz(z,oPHB,'class',10,e,s,gg)
var lQHB=_oz(z,11,e,s,gg)
_(oPHB,lQHB)
cs.pop()
_(hMHB,oPHB)
cs.pop()
}
else{hMHB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:4:6")
cs.push("pages/portfolio/index.wxml:view:4:21")
var aRHB=_n('view')
_rz(z,aRHB,'class',12,e,s,gg)
var tSHB=_oz(z,13,e,s,gg)
_(aRHB,tSHB)
cs.pop()
_(hMHB,aRHB)
cs.push("pages/portfolio/index.wxml:view:4:56")
var eTHB=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:4:104")
var bUHB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(eTHB,bUHB)
var oVHB=_oz(z,18,e,s,gg)
_(eTHB,oVHB)
cs.pop()
_(hMHB,eTHB)
cs.pop()
}
hMHB.wxXCkey=1
cs.pop()
_(fKHB,cLHB)
cs.pop()
_(bGHB,fKHB)
var oHHB=_v()
_(bGHB,oHHB)
if(_oz(z,19,e,s,gg)){oHHB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:6:4")
cs.push("pages/portfolio/index.wxml:view:6:4")
var xWHB=_n('view')
_rz(z,xWHB,'class',20,e,s,gg)
var oXHB=_oz(z,21,e,s,gg)
_(xWHB,oXHB)
cs.push("pages/portfolio/index.wxml:text:6:70")
var fYHB=_mz(z,'text',['bindtap',22,'class',1],[],e,s,gg)
var cZHB=_oz(z,24,e,s,gg)
_(fYHB,cZHB)
cs.pop()
_(xWHB,fYHB)
cs.pop()
_(oHHB,xWHB)
cs.pop()
}
var xIHB=_v()
_(bGHB,xIHB)
if(_oz(z,25,e,s,gg)){xIHB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:7:4")
cs.push("pages/portfolio/index.wxml:view:7:4")
var h1HB=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:6")
var o2HB=_n('view')
_rz(z,o2HB,'class',28,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:34")
var c3HB=_n('view')
_rz(z,c3HB,'class',29,e,s,gg)
var o4HB=_oz(z,30,e,s,gg)
_(c3HB,o4HB)
cs.pop()
_(o2HB,c3HB)
cs.push("pages/portfolio/index.wxml:view:8:68")
var l5HB=_n('view')
_rz(z,l5HB,'class',31,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:87")
var a6HB=_n('view')
_rz(z,a6HB,'class',32,e,s,gg)
var t7HB=_oz(z,33,e,s,gg)
_(a6HB,t7HB)
cs.pop()
_(l5HB,a6HB)
cs.push("pages/portfolio/index.wxml:view:8:129")
var e8HB=_n('view')
_rz(z,e8HB,'class',34,e,s,gg)
var b9HB=_oz(z,35,e,s,gg)
_(e8HB,b9HB)
cs.pop()
_(l5HB,e8HB)
cs.pop()
_(o2HB,l5HB)
cs.pop()
_(h1HB,o2HB)
cs.push("pages/portfolio/index.wxml:view:9:6")
var o0HB=_n('view')
_rz(z,o0HB,'class',36,e,s,gg)
var xAIB=_oz(z,37,e,s,gg)
_(o0HB,xAIB)
cs.push("pages/portfolio/index.wxml:image:9:43")
var oBIB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
cs.pop()
_(o0HB,oBIB)
cs.pop()
_(h1HB,o0HB)
cs.pop()
_(xIHB,h1HB)
cs.pop()
}
var oJHB=_v()
_(bGHB,oJHB)
if(_oz(z,40,e,s,gg)){oJHB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:11:4")
cs.push("pages/portfolio/index.wxml:view:11:4")
var fCIB=_n('view')
_rz(z,fCIB,'class',41,e,s,gg)
var cDIB=_oz(z,42,e,s,gg)
_(fCIB,cDIB)
cs.pop()
_(oJHB,fCIB)
cs.pop()
}
else if(_oz(z,43,e,s,gg)){oJHB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:12:4")
var hEIB=_v()
_(oJHB,hEIB)
if(_oz(z,44,e,s,gg)){hEIB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:13:6")
cs.push("pages/portfolio/index.wxml:view:14:8")
var oFIB=_n('view')
_rz(z,oFIB,'class',45,e,s,gg)
cs.push("pages/portfolio/index.wxml:input:15:10")
var cGIB=_mz(z,'input',['bindinput',46,'class',1,'placeholder',2,'placeholderClass',3,'value',4],[],e,s,gg)
cs.pop()
_(oFIB,cGIB)
cs.pop()
_(hEIB,oFIB)
cs.push("pages/portfolio/index.wxml:view:17:8")
var oHIB=_n('view')
_rz(z,oHIB,'class',51,e,s,gg)
var aJIB=_v()
_(oHIB,aJIB)
cs.push("pages/portfolio/index.wxml:view:18:10")
var tKIB=function(bMIB,eLIB,oNIB,gg){
cs.push("pages/portfolio/index.wxml:view:18:10")
var oPIB=_mz(z,'view',['bindtap',54,'class',1,'data-v',2],[],bMIB,eLIB,gg)
cs.push("pages/portfolio/index.wxml:view:19:12")
var fQIB=_n('view')
_rz(z,fQIB,'class',57,bMIB,eLIB,gg)
cs.push("pages/portfolio/index.wxml:view:19:31")
var cRIB=_n('view')
_rz(z,cRIB,'class',58,bMIB,eLIB,gg)
var hSIB=_oz(z,59,bMIB,eLIB,gg)
_(cRIB,hSIB)
cs.pop()
_(fQIB,cRIB)
cs.push("pages/portfolio/index.wxml:view:19:79")
var oTIB=_n('view')
_rz(z,oTIB,'class',60,bMIB,eLIB,gg)
var cUIB=_oz(z,61,bMIB,eLIB,gg)
_(oTIB,cUIB)
cs.pop()
_(fQIB,oTIB)
cs.pop()
_(oPIB,fQIB)
cs.push("pages/portfolio/index.wxml:text:20:12")
var oVIB=_n('text')
_rz(z,oVIB,'class',62,bMIB,eLIB,gg)
var lWIB=_oz(z,63,bMIB,eLIB,gg)
_(oVIB,lWIB)
cs.pop()
_(oPIB,oVIB)
cs.push("pages/portfolio/index.wxml:image:20:47")
var aXIB=_mz(z,'image',['class',64,'src',1],[],bMIB,eLIB,gg)
cs.pop()
_(oPIB,aXIB)
cs.pop()
_(oNIB,oPIB)
return oNIB
}
aJIB.wxXCkey=2
_2z(z,52,tKIB,e,s,gg,aJIB,'item','index','symbol')
cs.pop()
var lIIB=_v()
_(oHIB,lIIB)
if(_oz(z,66,e,s,gg)){lIIB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:22:10")
cs.push("pages/portfolio/index.wxml:view:22:10")
var tYIB=_n('view')
_rz(z,tYIB,'class',67,e,s,gg)
var eZIB=_oz(z,68,e,s,gg)
_(tYIB,eZIB)
cs.pop()
_(lIIB,tYIB)
cs.pop()
}
lIIB.wxXCkey=1
cs.pop()
_(hEIB,oHIB)
cs.pop()
}
else{hEIB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:25:6")
cs.push("pages/portfolio/index.wxml:view:26:8")
var o2IB=_n('view')
_rz(z,o2IB,'class',69,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:10")
var x3IB=_n('view')
_rz(z,x3IB,'class',70,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:31")
var o4IB=_n('view')
var f5IB=_oz(z,71,e,s,gg)
_(o4IB,f5IB)
cs.pop()
_(x3IB,o4IB)
cs.push("pages/portfolio/index.wxml:view:27:56")
var c6IB=_n('view')
_rz(z,c6IB,'class',72,e,s,gg)
var h7IB=_oz(z,73,e,s,gg)
_(c6IB,h7IB)
cs.pop()
_(x3IB,c6IB)
cs.push("pages/portfolio/index.wxml:input:27:92")
var o8IB=_mz(z,'input',['bindinput',74,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
cs.pop()
_(x3IB,o8IB)
cs.pop()
_(o2IB,x3IB)
cs.push("pages/portfolio/index.wxml:view:28:10")
var c9IB=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:28:53")
var o0IB=_mz(z,'image',['class',82,'src',1],[],e,s,gg)
cs.pop()
_(c9IB,o0IB)
cs.push("pages/portfolio/index.wxml:view:28:97")
var lAJB=_n('view')
_rz(z,lAJB,'class',84,e,s,gg)
var aBJB=_oz(z,85,e,s,gg)
_(lAJB,aBJB)
cs.pop()
_(c9IB,lAJB)
cs.push("pages/portfolio/index.wxml:text:28:135")
var tCJB=_n('text')
var eDJB=_oz(z,86,e,s,gg)
_(tCJB,eDJB)
cs.pop()
_(c9IB,tCJB)
cs.pop()
_(o2IB,c9IB)
cs.pop()
_(hEIB,o2IB)
var b1IB=_v()
_(hEIB,b1IB)
if(_oz(z,87,e,s,gg)){b1IB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:30:8")
cs.push("pages/portfolio/index.wxml:view:30:8")
var bEJB=_n('view')
_rz(z,bEJB,'class',88,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:10")
var oFJB=_n('view')
_rz(z,oFJB,'class',89,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:50")
var xGJB=_n('view')
_rz(z,xGJB,'class',90,e,s,gg)
var oHJB=_oz(z,91,e,s,gg)
_(xGJB,oHJB)
cs.pop()
_(oFJB,xGJB)
cs.push("pages/portfolio/index.wxml:text:31:82")
var fIJB=_n('text')
_rz(z,fIJB,'class',92,e,s,gg)
var cJJB=_oz(z,93,e,s,gg)
_(fIJB,cJJB)
cs.pop()
_(oFJB,fIJB)
cs.push("pages/portfolio/index.wxml:text:31:119")
var hKJB=_n('text')
_rz(z,hKJB,'class',94,e,s,gg)
var oLJB=_oz(z,95,e,s,gg)
_(hKJB,oLJB)
cs.pop()
_(oFJB,hKJB)
cs.push("pages/portfolio/index.wxml:view:31:163")
var cMJB=_n('view')
_rz(z,cMJB,'class',96,e,s,gg)
cs.pop()
_(oFJB,cMJB)
cs.pop()
_(bEJB,oFJB)
var oNJB=_v()
_(bEJB,oNJB)
cs.push("pages/portfolio/index.wxml:view:32:10")
var lOJB=function(tQJB,aPJB,eRJB,gg){
cs.push("pages/portfolio/index.wxml:view:32:10")
var oTJB=_n('view')
_rz(z,oTJB,'class',99,tQJB,aPJB,gg)
cs.push("pages/portfolio/index.wxml:view:33:12")
var xUJB=_n('view')
_rz(z,xUJB,'class',100,tQJB,aPJB,gg)
cs.push("pages/portfolio/index.wxml:view:33:31")
var oVJB=_n('view')
_rz(z,oVJB,'class',101,tQJB,aPJB,gg)
var fWJB=_oz(z,102,tQJB,aPJB,gg)
_(oVJB,fWJB)
cs.pop()
_(xUJB,oVJB)
cs.push("pages/portfolio/index.wxml:view:33:81")
var cXJB=_n('view')
_rz(z,cXJB,'class',103,tQJB,aPJB,gg)
var hYJB=_oz(z,104,tQJB,aPJB,gg)
_(cXJB,hYJB)
cs.pop()
_(xUJB,cXJB)
cs.pop()
_(oTJB,xUJB)
cs.push("pages/portfolio/index.wxml:input:34:12")
var oZJB=_mz(z,'input',['bindinput',105,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],tQJB,aPJB,gg)
cs.pop()
_(oTJB,oZJB)
cs.push("pages/portfolio/index.wxml:input:35:12")
var c1JB=_mz(z,'input',['bindinput',111,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],tQJB,aPJB,gg)
cs.pop()
_(oTJB,c1JB)
cs.push("pages/portfolio/index.wxml:view:36:12")
var o2JB=_mz(z,'view',['bindtap',117,'class',1,'data-v',2],[],tQJB,aPJB,gg)
cs.push("pages/portfolio/index.wxml:image:36:82")
var l3JB=_mz(z,'image',['class',120,'src',1],[],tQJB,aPJB,gg)
cs.pop()
_(o2JB,l3JB)
cs.pop()
_(oTJB,o2JB)
cs.pop()
_(eRJB,oTJB)
return eRJB
}
oNJB.wxXCkey=2
_2z(z,97,lOJB,e,s,gg,oNJB,'item','index','symbol')
cs.pop()
cs.pop()
_(b1IB,bEJB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:39:8")
var a4JB=_n('view')
_rz(z,a4JB,'class',122,e,s,gg)
var t5JB=_oz(z,123,e,s,gg)
_(a4JB,t5JB)
cs.pop()
_(hEIB,a4JB)
cs.push("pages/portfolio/index.wxml:view:40:8")
var e6JB=_n('view')
_rz(z,e6JB,'class',124,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:40:37")
var b7JB=_mz(z,'view',['bindtap',125,'class',1,'data-v',2],[],e,s,gg)
var o8JB=_oz(z,128,e,s,gg)
_(b7JB,o8JB)
cs.pop()
_(e6JB,b7JB)
cs.push("pages/portfolio/index.wxml:view:40:115")
var x9JB=_mz(z,'view',['bindtap',129,'class',1,'data-v',2],[],e,s,gg)
var o0JB=_oz(z,132,e,s,gg)
_(x9JB,o0JB)
cs.pop()
_(e6JB,x9JB)
cs.pop()
_(hEIB,e6JB)
b1IB.wxXCkey=1
cs.pop()
}
hEIB.wxXCkey=1
cs.pop()
}
else if(_oz(z,133,e,s,gg)){oJHB.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:43:4")
var fAKB=_v()
_(oJHB,fAKB)
if(_oz(z,134,e,s,gg)){fAKB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:44:6")
cs.push("pages/portfolio/index.wxml:view:44:6")
var cEKB=_n('view')
_rz(z,cEKB,'class',135,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:44:53")
var oFKB=_n('text')
var lGKB=_oz(z,136,e,s,gg)
_(oFKB,lGKB)
cs.pop()
_(cEKB,oFKB)
cs.push("pages/portfolio/index.wxml:text:44:97")
var aHKB=_mz(z,'text',['bindtap',137,'class',1],[],e,s,gg)
var tIKB=_oz(z,139,e,s,gg)
_(aHKB,tIKB)
cs.pop()
_(cEKB,aHKB)
cs.pop()
_(fAKB,cEKB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:45:6")
var eJKB=_n('view')
_rz(z,eJKB,'class',140,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:46:8")
var bKKB=_n('view')
_rz(z,bKKB,'class',141,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:46:42")
var oLKB=_n('text')
var xMKB=_oz(z,142,e,s,gg)
_(oLKB,xMKB)
cs.pop()
_(bKKB,oLKB)
cs.push("pages/portfolio/index.wxml:text:46:96")
var oNKB=_n('text')
var fOKB=_oz(z,143,e,s,gg)
_(oNKB,fOKB)
cs.pop()
_(bKKB,oNKB)
cs.pop()
_(eJKB,bKKB)
cs.push("pages/portfolio/index.wxml:view:47:8")
var cPKB=_n('view')
_rz(z,cPKB,'class',144,e,s,gg)
var hQKB=_oz(z,145,e,s,gg)
_(cPKB,hQKB)
cs.pop()
_(eJKB,cPKB)
cs.push("pages/portfolio/index.wxml:view:48:8")
var oRKB=_n('view')
_rz(z,oRKB,'class',146,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:48:36")
var cSKB=_n('text')
_rz(z,cSKB,'class',147,e,s,gg)
var oTKB=_oz(z,148,e,s,gg)
_(cSKB,oTKB)
cs.pop()
_(oRKB,cSKB)
cs.push("pages/portfolio/index.wxml:text:48:75")
var lUKB=_n('text')
_rz(z,lUKB,'class',149,e,s,gg)
var aVKB=_oz(z,150,e,s,gg)
_(lUKB,aVKB)
cs.pop()
_(oRKB,lUKB)
cs.push("pages/portfolio/index.wxml:text:48:123")
var tWKB=_n('text')
_rz(z,tWKB,'class',151,e,s,gg)
var eXKB=_oz(z,152,e,s,gg)
_(tWKB,eXKB)
cs.pop()
_(oRKB,tWKB)
cs.pop()
_(eJKB,oRKB)
cs.push("pages/portfolio/index.wxml:view:49:8")
var bYKB=_n('view')
_rz(z,bYKB,'class',153,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:10")
var oZKB=_n('view')
_rz(z,oZKB,'class',154,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:29")
var x1KB=_n('view')
_rz(z,x1KB,'class',155,e,s,gg)
var o2KB=_oz(z,156,e,s,gg)
_(x1KB,o2KB)
cs.pop()
_(oZKB,x1KB)
cs.push("pages/portfolio/index.wxml:view:50:68")
var f3KB=_n('view')
_rz(z,f3KB,'class',157,e,s,gg)
var c4KB=_oz(z,158,e,s,gg)
_(f3KB,c4KB)
cs.pop()
_(oZKB,f3KB)
cs.pop()
_(bYKB,oZKB)
cs.push("pages/portfolio/index.wxml:view:51:10")
var h5KB=_n('view')
_rz(z,h5KB,'class',159,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:51:29")
var o6KB=_n('view')
_rz(z,o6KB,'class',160,e,s,gg)
var c7KB=_oz(z,161,e,s,gg)
_(o6KB,c7KB)
cs.pop()
_(h5KB,o6KB)
cs.push("pages/portfolio/index.wxml:view:51:68")
var o8KB=_n('view')
_rz(z,o8KB,'class',162,e,s,gg)
var l9KB=_oz(z,163,e,s,gg)
_(o8KB,l9KB)
cs.pop()
_(h5KB,o8KB)
cs.pop()
_(bYKB,h5KB)
cs.push("pages/portfolio/index.wxml:view:52:10")
var a0KB=_mz(z,'view',['bindtap',164,'class',1],[],e,s,gg)
var tALB=_oz(z,166,e,s,gg)
_(a0KB,tALB)
cs.pop()
_(bYKB,a0KB)
cs.pop()
_(eJKB,bYKB)
cs.pop()
_(oJHB,eJKB)
var cBKB=_v()
_(oJHB,cBKB)
if(_oz(z,167,e,s,gg)){cBKB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:55:6")
cs.push("pages/portfolio/index.wxml:view:55:6")
var eBLB=_n('view')
_rz(z,eBLB,'class',168,e,s,gg)
var bCLB=_oz(z,169,e,s,gg)
_(eBLB,bCLB)
cs.pop()
_(cBKB,eBLB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:56:6")
var oDLB=_n('view')
_rz(z,oDLB,'class',170,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:57:8")
var oFLB=_n('view')
_rz(z,oFLB,'class',171,e,s,gg)
var fGLB=_v()
_(oFLB,fGLB)
cs.push("pages/portfolio/index.wxml:view:57:32")
var cHLB=function(oJLB,hILB,cKLB,gg){
cs.push("pages/portfolio/index.wxml:view:57:32")
var lMLB=_mz(z,'view',['bindtap',174,'class',1,'data-v',2],[],oJLB,hILB,gg)
var aNLB=_oz(z,177,oJLB,hILB,gg)
_(lMLB,aNLB)
cs.pop()
_(cKLB,lMLB)
return cKLB
}
_wp('pages/portfolio/index.wxml:view:57:32: wx:key="0" does not look like a valid key name.')
fGLB.wxXCkey=2
_2z(z,172,cHLB,e,s,gg,fGLB,'item','index','0')
cs.pop()
cs.pop()
_(oDLB,oFLB)
var xELB=_v()
_(oDLB,xELB)
if(_oz(z,178,e,s,gg)){xELB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:58:8")
cs.push("pages/portfolio/index.wxml:view:59:10")
var ePLB=_n('view')
_rz(z,ePLB,'class',179,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:59:48")
var bQLB=_n('view')
_rz(z,bQLB,'class',180,e,s,gg)
var oRLB=_oz(z,181,e,s,gg)
_(bQLB,oRLB)
cs.pop()
_(ePLB,bQLB)
cs.push("pages/portfolio/index.wxml:view:59:89")
var xSLB=_n('view')
_rz(z,xSLB,'class',182,e,s,gg)
var oTLB=_oz(z,183,e,s,gg)
_(xSLB,oTLB)
cs.pop()
_(ePLB,xSLB)
cs.push("pages/portfolio/index.wxml:view:59:139")
var fULB=_n('view')
_rz(z,fULB,'class',184,e,s,gg)
var cVLB=_oz(z,185,e,s,gg)
_(fULB,cVLB)
cs.pop()
_(ePLB,fULB)
cs.push("pages/portfolio/index.wxml:view:59:189")
var hWLB=_n('view')
_rz(z,hWLB,'class',186,e,s,gg)
var oXLB=_oz(z,187,e,s,gg)
_(hWLB,oXLB)
cs.pop()
_(ePLB,hWLB)
cs.pop()
_(xELB,ePLB)
var cYLB=_v()
_(xELB,cYLB)
cs.push("pages/portfolio/index.wxml:view:60:10")
var oZLB=function(a2LB,l1LB,t3LB,gg){
cs.push("pages/portfolio/index.wxml:view:60:10")
var b5LB=_mz(z,'view',['bindtap',190,'class',1,'data-v',2],[],a2LB,l1LB,gg)
cs.push("pages/portfolio/index.wxml:view:61:12")
var o6LB=_n('view')
_rz(z,o6LB,'class',193,a2LB,l1LB,gg)
cs.push("pages/portfolio/index.wxml:view:61:31")
var x7LB=_n('view')
_rz(z,x7LB,'class',194,a2LB,l1LB,gg)
var o8LB=_oz(z,195,a2LB,l1LB,gg)
_(x7LB,o8LB)
cs.pop()
_(o6LB,x7LB)
cs.push("pages/portfolio/index.wxml:view:61:79")
var f9LB=_n('view')
_rz(z,f9LB,'class',196,a2LB,l1LB,gg)
var c0LB=_oz(z,197,a2LB,l1LB,gg)
_(f9LB,c0LB)
cs.pop()
_(o6LB,f9LB)
cs.pop()
_(b5LB,o6LB)
cs.push("pages/portfolio/index.wxml:view:62:12")
var hAMB=_n('view')
_rz(z,hAMB,'class',198,a2LB,l1LB,gg)
cs.push("pages/portfolio/index.wxml:view:62:40")
var oBMB=_n('view')
_rz(z,oBMB,'class',199,a2LB,l1LB,gg)
var cCMB=_oz(z,200,a2LB,l1LB,gg)
_(oBMB,cCMB)
cs.pop()
_(hAMB,oBMB)
cs.push("pages/portfolio/index.wxml:view:62:79")
var oDMB=_n('view')
_rz(z,oDMB,'class',201,a2LB,l1LB,gg)
var lEMB=_oz(z,202,a2LB,l1LB,gg)
_(oDMB,lEMB)
cs.pop()
_(hAMB,oDMB)
cs.pop()
_(b5LB,hAMB)
cs.push("pages/portfolio/index.wxml:view:63:12")
var aFMB=_n('view')
_rz(z,aFMB,'class',203,a2LB,l1LB,gg)
cs.push("pages/portfolio/index.wxml:view:63:40")
var tGMB=_n('view')
_rz(z,tGMB,'class',204,a2LB,l1LB,gg)
var eHMB=_oz(z,205,a2LB,l1LB,gg)
_(tGMB,eHMB)
cs.pop()
_(aFMB,tGMB)
cs.push("pages/portfolio/index.wxml:view:63:79")
var bIMB=_n('view')
_rz(z,bIMB,'class',206,a2LB,l1LB,gg)
var oJMB=_oz(z,207,a2LB,l1LB,gg)
_(bIMB,oJMB)
cs.pop()
_(aFMB,bIMB)
cs.pop()
_(b5LB,aFMB)
cs.push("pages/portfolio/index.wxml:view:64:12")
var xKMB=_n('view')
_rz(z,xKMB,'class',208,a2LB,l1LB,gg)
cs.push("pages/portfolio/index.wxml:view:64:54")
var oLMB=_n('view')
_rz(z,oLMB,'class',209,a2LB,l1LB,gg)
var fMMB=_oz(z,210,a2LB,l1LB,gg)
_(oLMB,fMMB)
cs.pop()
_(xKMB,oLMB)
cs.push("pages/portfolio/index.wxml:view:64:91")
var cNMB=_n('view')
_rz(z,cNMB,'class',211,a2LB,l1LB,gg)
var hOMB=_oz(z,212,a2LB,l1LB,gg)
_(cNMB,hOMB)
cs.pop()
_(xKMB,cNMB)
cs.pop()
_(b5LB,xKMB)
cs.pop()
_(t3LB,b5LB)
return t3LB
}
cYLB.wxXCkey=2
_2z(z,188,oZLB,e,s,gg,cYLB,'item','index','symbol')
cs.pop()
var tOLB=_v()
_(xELB,tOLB)
if(_oz(z,213,e,s,gg)){tOLB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:66:10")
cs.push("pages/portfolio/index.wxml:view:66:10")
var oPMB=_n('view')
_rz(z,oPMB,'class',214,e,s,gg)
cs.push("pages/portfolio/index.wxml:image:66:62")
var cQMB=_mz(z,'image',['class',215,'src',1],[],e,s,gg)
cs.pop()
_(oPMB,cQMB)
cs.push("pages/portfolio/index.wxml:view:66:117")
var oRMB=_n('view')
_rz(z,oRMB,'class',217,e,s,gg)
var lSMB=_oz(z,218,e,s,gg)
_(oRMB,lSMB)
cs.pop()
_(oPMB,oRMB)
var aTMB=_oz(z,219,e,s,gg)
_(oPMB,aTMB)
cs.push("pages/portfolio/index.wxml:view:66:208")
var tUMB=_n('view')
cs.push("pages/portfolio/index.wxml:view:66:214")
var eVMB=_mz(z,'view',['bindtap',220,'class',1],[],e,s,gg)
var bWMB=_oz(z,222,e,s,gg)
_(eVMB,bWMB)
cs.pop()
_(tUMB,eVMB)
cs.pop()
_(oPMB,tUMB)
cs.pop()
_(tOLB,oPMB)
cs.pop()
}
tOLB.wxXCkey=1
cs.pop()
}
else if(_oz(z,223,e,s,gg)){xELB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:68:8")
cs.push("pages/portfolio/index.wxml:view:69:10")
var xYMB=_n('view')
_rz(z,xYMB,'class',224,e,s,gg)
var oZMB=_v()
_(xYMB,oZMB)
cs.push("pages/portfolio/index.wxml:view:70:12")
var f1MB=function(h3MB,c2MB,o4MB,gg){
cs.push("pages/portfolio/index.wxml:view:70:12")
var o6MB=_n('view')
_rz(z,o6MB,'class',227,h3MB,c2MB,gg)
cs.push("pages/portfolio/index.wxml:view:70:133")
var l7MB=_n('view')
_rz(z,l7MB,'class',228,h3MB,c2MB,gg)
var a8MB=_oz(z,229,h3MB,c2MB,gg)
_(l7MB,a8MB)
cs.pop()
_(o6MB,l7MB)
cs.push("pages/portfolio/index.wxml:view:70:171")
var t9MB=_n('view')
_rz(z,t9MB,'class',230,h3MB,c2MB,gg)
var e0MB=_oz(z,231,h3MB,c2MB,gg)
_(t9MB,e0MB)
cs.pop()
_(o6MB,t9MB)
cs.pop()
_(o4MB,o6MB)
return o4MB
}
_wp('pages/portfolio/index.wxml:view:70:12: wx:key="0" does not look like a valid key name.')
oZMB.wxXCkey=2
_2z(z,225,f1MB,e,s,gg,oZMB,'item','index','0')
cs.pop()
cs.pop()
_(xELB,xYMB)
cs.push("pages/portfolio/index.wxml:view:72:10")
var bANB=_n('view')
_rz(z,bANB,'class',232,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:72:48")
var oBNB=_n('view')
_rz(z,oBNB,'class',233,e,s,gg)
var xCNB=_oz(z,234,e,s,gg)
_(oBNB,xCNB)
cs.pop()
_(bANB,oBNB)
cs.push("pages/portfolio/index.wxml:view:72:89")
var oDNB=_n('view')
_rz(z,oDNB,'class',235,e,s,gg)
var fENB=_oz(z,236,e,s,gg)
_(oDNB,fENB)
cs.pop()
_(bANB,oDNB)
cs.push("pages/portfolio/index.wxml:view:72:130")
var cFNB=_n('view')
_rz(z,cFNB,'class',237,e,s,gg)
var hGNB=_oz(z,238,e,s,gg)
_(cFNB,hGNB)
cs.pop()
_(bANB,cFNB)
cs.push("pages/portfolio/index.wxml:view:72:177")
var oHNB=_n('view')
_rz(z,oHNB,'class',239,e,s,gg)
var cINB=_oz(z,240,e,s,gg)
_(oHNB,cINB)
cs.pop()
_(bANB,oHNB)
cs.pop()
_(xELB,bANB)
var oJNB=_v()
_(xELB,oJNB)
cs.push("pages/portfolio/index.wxml:view:73:10")
var lKNB=function(tMNB,aLNB,eNNB,gg){
cs.push("pages/portfolio/index.wxml:view:73:10")
var oPNB=_mz(z,'view',['bindtap',243,'class',1,'data-v',2],[],tMNB,aLNB,gg)
cs.push("pages/portfolio/index.wxml:view:74:12")
var oRNB=_n('view')
_rz(z,oRNB,'class',246,tMNB,aLNB,gg)
cs.push("pages/portfolio/index.wxml:view:75:14")
var fSNB=_n('view')
_rz(z,fSNB,'class',247,tMNB,aLNB,gg)
cs.push("pages/portfolio/index.wxml:view:75:41")
var cTNB=_n('view')
_rz(z,cTNB,'class',248,tMNB,aLNB,gg)
var hUNB=_oz(z,249,tMNB,aLNB,gg)
_(cTNB,hUNB)
cs.pop()
_(fSNB,cTNB)
cs.push("pages/portfolio/index.wxml:view:75:99")
var oVNB=_n('view')
_rz(z,oVNB,'class',250,tMNB,aLNB,gg)
cs.push("pages/portfolio/index.wxml:view:75:118")
var cWNB=_n('view')
_rz(z,cWNB,'class',251,tMNB,aLNB,gg)
var oXNB=_oz(z,252,tMNB,aLNB,gg)
_(cWNB,oXNB)
cs.pop()
_(oVNB,cWNB)
cs.push("pages/portfolio/index.wxml:view:75:162")
var lYNB=_n('view')
_rz(z,lYNB,'class',253,tMNB,aLNB,gg)
var aZNB=_oz(z,254,tMNB,aLNB,gg)
_(lYNB,aZNB)
cs.pop()
_(oVNB,lYNB)
cs.pop()
_(fSNB,oVNB)
cs.pop()
_(oRNB,fSNB)
cs.push("pages/portfolio/index.wxml:view:76:14")
var t1NB=_n('view')
_rz(z,t1NB,'class',255,tMNB,aLNB,gg)
var e2NB=_oz(z,256,tMNB,aLNB,gg)
_(t1NB,e2NB)
cs.pop()
_(oRNB,t1NB)
cs.push("pages/portfolio/index.wxml:view:76:65")
var b3NB=_n('view')
_rz(z,b3NB,'class',257,tMNB,aLNB,gg)
var o4NB=_oz(z,258,tMNB,aLNB,gg)
_(b3NB,o4NB)
cs.pop()
_(oRNB,b3NB)
cs.push("pages/portfolio/index.wxml:view:76:133")
var x5NB=_n('view')
_rz(z,x5NB,'class',259,tMNB,aLNB,gg)
var o6NB=_oz(z,260,tMNB,aLNB,gg)
_(x5NB,o6NB)
cs.pop()
_(oRNB,x5NB)
cs.pop()
_(oPNB,oRNB)
var xQNB=_v()
_(oPNB,xQNB)
if(_oz(z,261,tMNB,aLNB,gg)){xQNB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:78:12")
cs.push("pages/portfolio/index.wxml:view:78:12")
var f7NB=_n('view')
_rz(z,f7NB,'class',262,tMNB,aLNB,gg)
var c8NB=_oz(z,263,tMNB,aLNB,gg)
_(f7NB,c8NB)
cs.pop()
_(xQNB,f7NB)
cs.pop()
}
xQNB.wxXCkey=1
cs.pop()
_(eNNB,oPNB)
return eNNB
}
oJNB.wxXCkey=2
_2z(z,241,lKNB,e,s,gg,oJNB,'item','index','id')
cs.pop()
var oXMB=_v()
_(xELB,oXMB)
if(_oz(z,264,e,s,gg)){oXMB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:80:10")
cs.push("pages/portfolio/index.wxml:view:80:10")
var h9NB=_n('view')
_rz(z,h9NB,'class',265,e,s,gg)
var o0NB=_oz(z,266,e,s,gg)
_(h9NB,o0NB)
cs.pop()
_(oXMB,h9NB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:81:10")
var cAOB=_n('view')
_rz(z,cAOB,'class',267,e,s,gg)
var oBOB=_oz(z,268,e,s,gg)
_(cAOB,oBOB)
cs.pop()
_(xELB,cAOB)
oXMB.wxXCkey=1
cs.pop()
}
else{xELB.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:83:8")
cs.push("pages/portfolio/index.wxml:view:84:10")
var lCOB=_n('view')
_rz(z,lCOB,'class',269,e,s,gg)
var aDOB=_v()
_(lCOB,aDOB)
cs.push("pages/portfolio/index.wxml:view:84:34")
var tEOB=function(bGOB,eFOB,oHOB,gg){
cs.push("pages/portfolio/index.wxml:view:84:34")
var oJOB=_mz(z,'view',['class',272,'style',1],[],bGOB,eFOB,gg)
cs.pop()
_(oHOB,oJOB)
return oHOB
}
aDOB.wxXCkey=2
_2z(z,270,tEOB,e,s,gg,aDOB,'item','index','symbol')
cs.pop()
cs.pop()
_(xELB,lCOB)
var fKOB=_v()
_(xELB,fKOB)
cs.push("pages/portfolio/index.wxml:view:85:10")
var cLOB=function(oNOB,hMOB,cOOB,gg){
cs.push("pages/portfolio/index.wxml:view:85:10")
var lQOB=_mz(z,'view',['bindtap',276,'class',1,'data-v',2],[],oNOB,hMOB,gg)
cs.push("pages/portfolio/index.wxml:view:86:12")
var aROB=_mz(z,'view',['class',279,'style',1],[],oNOB,hMOB,gg)
cs.pop()
_(lQOB,aROB)
cs.push("pages/portfolio/index.wxml:view:86:71")
var tSOB=_n('view')
_rz(z,tSOB,'class',281,oNOB,hMOB,gg)
var eTOB=_oz(z,282,oNOB,hMOB,gg)
_(tSOB,eTOB)
cs.pop()
_(lQOB,tSOB)
cs.push("pages/portfolio/index.wxml:view:86:115")
var bUOB=_n('view')
_rz(z,bUOB,'class',283,oNOB,hMOB,gg)
var oVOB=_oz(z,284,oNOB,hMOB,gg)
_(bUOB,oVOB)
cs.pop()
_(lQOB,bUOB)
cs.push("pages/portfolio/index.wxml:view:86:150")
var xWOB=_n('view')
_rz(z,xWOB,'class',285,oNOB,hMOB,gg)
var oXOB=_oz(z,286,oNOB,hMOB,gg)
_(xWOB,oXOB)
cs.pop()
_(lQOB,xWOB)
cs.pop()
_(cOOB,lQOB)
return cOOB
}
fKOB.wxXCkey=2
_2z(z,274,cLOB,e,s,gg,fKOB,'item','index','symbol')
cs.pop()
cs.pop()
}
xELB.wxXCkey=1
cs.pop()
_(oJHB,oDLB)
var hCKB=_v()
_(oJHB,hCKB)
if(_oz(z,287,e,s,gg)){hCKB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:90:6")
cs.push("pages/portfolio/index.wxml:view:90:6")
var fYOB=_n('view')
_rz(z,fYOB,'class',288,e,s,gg)
var cZOB=_oz(z,289,e,s,gg)
_(fYOB,cZOB)
cs.pop()
_(hCKB,fYOB)
cs.pop()
}
var oDKB=_v()
_(oJHB,oDKB)
if(_oz(z,290,e,s,gg)){oDKB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:91:6")
cs.push("pages/portfolio/index.wxml:view:91:6")
var h1OB=_n('view')
_rz(z,h1OB,'class',291,e,s,gg)
var o2OB=_oz(z,292,e,s,gg)
_(h1OB,o2OB)
cs.pop()
_(oDKB,h1OB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:92:6")
var c3OB=_mz(z,'view',['bindtap',293,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:92:54")
var o4OB=_mz(z,'image',['class',295,'src',1],[],e,s,gg)
cs.pop()
_(c3OB,o4OB)
cs.push("pages/portfolio/index.wxml:view:92:100")
var l5OB=_n('view')
_rz(z,l5OB,'class',297,e,s,gg)
var a6OB=_oz(z,298,e,s,gg)
_(l5OB,a6OB)
cs.pop()
_(c3OB,l5OB)
cs.push("pages/portfolio/index.wxml:image:92:144")
var t7OB=_mz(z,'image',['class',299,'src',1],[],e,s,gg)
cs.pop()
_(c3OB,t7OB)
cs.pop()
_(oJHB,c3OB)
cs.push("pages/portfolio/index.wxml:view:93:6")
var e8OB=_n('view')
_rz(z,e8OB,'class',301,e,s,gg)
cs.pop()
_(oJHB,e8OB)
fAKB.wxXCkey=1
cBKB.wxXCkey=1
hCKB.wxXCkey=1
oDKB.wxXCkey=1
cs.pop()
}
oHHB.wxXCkey=1
xIHB.wxXCkey=1
oJHB.wxXCkey=1
cs.pop()
_(r,bGHB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_8()
cs.push("pages/quote/index.wxml:view:1:1")
var o0OB=_n('view')
_rz(z,o0OB,'class',0,e,s,gg)
cs.push("pages/quote/index.wxml:view:2:4")
var oBPB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:2:76")
var fCPB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:3:6")
var cDPB=_mz(z,'view',['ariaLabel',5,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:3:69")
var hEPB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(cDPB,hEPB)
cs.pop()
_(fCPB,cDPB)
cs.push("pages/quote/index.wxml:view:4:6")
var oFPB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:4:42")
var cGPB=_n('view')
_rz(z,cGPB,'class',12,e,s,gg)
var oHPB=_oz(z,13,e,s,gg)
_(cGPB,oHPB)
cs.pop()
_(oFPB,cGPB)
cs.push("pages/quote/index.wxml:view:4:80")
var lIPB=_n('view')
_rz(z,lIPB,'class',14,e,s,gg)
var aJPB=_oz(z,15,e,s,gg)
_(lIPB,aJPB)
cs.pop()
_(oFPB,lIPB)
cs.pop()
_(fCPB,oFPB)
cs.push("pages/quote/index.wxml:view:5:6")
var tKPB=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var eLPB=_oz(z,18,e,s,gg)
_(tKPB,eLPB)
cs.pop()
_(fCPB,tKPB)
cs.push("pages/quote/index.wxml:view:6:6")
var bMPB=_mz(z,'view',['ariaLabel',19,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:6:84")
var oNPB=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
cs.pop()
_(bMPB,oNPB)
cs.pop()
_(fCPB,bMPB)
cs.push("pages/quote/index.wxml:view:7:6")
var xOPB=_mz(z,'view',['ariaLabel',25,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:7:83")
var oPPB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
cs.pop()
_(xOPB,oPPB)
cs.pop()
_(fCPB,xOPB)
cs.pop()
_(oBPB,fCPB)
cs.pop()
_(o0OB,oBPB)
var xAPB=_v()
_(o0OB,xAPB)
if(_oz(z,31,e,s,gg)){xAPB.wxVkey=1
cs.push("pages/quote/index.wxml:view:9:4")
cs.push("pages/quote/index.wxml:view:9:4")
var fQPB=_n('view')
_rz(z,fQPB,'class',32,e,s,gg)
var cRPB=_oz(z,33,e,s,gg)
_(fQPB,cRPB)
cs.pop()
_(xAPB,fQPB)
cs.pop()
}
else if(_oz(z,34,e,s,gg)){xAPB.wxVkey=2
cs.push("pages/quote/index.wxml:view:9:63")
cs.push("pages/quote/index.wxml:view:9:63")
var hSPB=_n('view')
_rz(z,hSPB,'class',35,e,s,gg)
var oTPB=_oz(z,36,e,s,gg)
_(hSPB,oTPB)
cs.push("pages/quote/index.wxml:view:9:112")
var cUPB=_n('view')
cs.push("pages/quote/index.wxml:view:9:118")
var oVPB=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var lWPB=_oz(z,39,e,s,gg)
_(oVPB,lWPB)
cs.pop()
_(cUPB,oVPB)
cs.pop()
_(hSPB,cUPB)
cs.pop()
_(xAPB,hSPB)
cs.pop()
}
else{xAPB.wxVkey=3
cs.push("pages/quote/index.wxml:block:10:4")
cs.push("pages/quote/index.wxml:view:11:6")
var aXPB=_n('view')
_rz(z,aXPB,'class',40,e,s,gg)
cs.push("pages/quote/index.wxml:view:12:8")
var tYPB=_n('view')
_rz(z,tYPB,'class',41,e,s,gg)
cs.push("pages/quote/index.wxml:view:13:10")
var eZPB=_n('view')
_rz(z,eZPB,'class',42,e,s,gg)
cs.push("pages/quote/index.wxml:view:14:12")
var b1PB=_n('view')
_rz(z,b1PB,'class',43,e,s,gg)
cs.push("pages/quote/index.wxml:text:14:30")
var o2PB=_n('text')
_rz(z,o2PB,'class',44,e,s,gg)
var x3PB=_oz(z,45,e,s,gg)
_(o2PB,x3PB)
cs.pop()
_(b1PB,o2PB)
cs.push("pages/quote/index.wxml:text:14:77")
var o4PB=_n('text')
_rz(z,o4PB,'class',46,e,s,gg)
var f5PB=_oz(z,47,e,s,gg)
_(o4PB,f5PB)
cs.pop()
_(b1PB,o4PB)
cs.pop()
_(eZPB,b1PB)
cs.push("pages/quote/index.wxml:view:15:12")
var c6PB=_n('view')
_rz(z,c6PB,'class',48,e,s,gg)
cs.push("pages/quote/index.wxml:text:15:41")
var h7PB=_n('text')
var o8PB=_oz(z,49,e,s,gg)
_(h7PB,o8PB)
cs.pop()
_(c6PB,h7PB)
cs.push("pages/quote/index.wxml:text:15:68")
var c9PB=_n('text')
var o0PB=_oz(z,50,e,s,gg)
_(c9PB,o0PB)
cs.pop()
_(c6PB,c9PB)
cs.pop()
_(eZPB,c6PB)
cs.pop()
_(tYPB,eZPB)
cs.push("pages/quote/index.wxml:view:17:10")
var lAQB=_n('view')
_rz(z,lAQB,'class',51,e,s,gg)
var aBQB=_v()
_(lAQB,aBQB)
cs.push("pages/quote/index.wxml:view:18:12")
var tCQB=function(bEQB,eDQB,oFQB,gg){
cs.push("pages/quote/index.wxml:view:18:12")
var oHQB=_n('view')
_rz(z,oHQB,'class',54,bEQB,eDQB,gg)
cs.push("pages/quote/index.wxml:text:19:14")
var fIQB=_n('text')
_rz(z,fIQB,'class',55,bEQB,eDQB,gg)
var cJQB=_oz(z,56,bEQB,eDQB,gg)
_(fIQB,cJQB)
cs.pop()
_(oHQB,fIQB)
cs.push("pages/quote/index.wxml:text:19:55")
var hKQB=_n('text')
_rz(z,hKQB,'class',57,bEQB,eDQB,gg)
var oLQB=_oz(z,58,bEQB,eDQB,gg)
_(hKQB,oLQB)
cs.pop()
_(oHQB,hKQB)
cs.pop()
_(oFQB,oHQB)
return oFQB
}
aBQB.wxXCkey=2
_2z(z,52,tCQB,e,s,gg,aBQB,'item','index','label')
cs.pop()
cs.pop()
_(tYPB,lAQB)
cs.pop()
_(aXPB,tYPB)
cs.push("pages/quote/index.wxml:view:23:8")
var cMQB=_n('view')
_rz(z,cMQB,'class',59,e,s,gg)
cs.push("pages/quote/index.wxml:view:24:10")
var oNQB=_n('view')
_rz(z,oNQB,'class',60,e,s,gg)
var lOQB=_oz(z,61,e,s,gg)
_(oNQB,lOQB)
cs.pop()
_(cMQB,oNQB)
cs.push("pages/quote/index.wxml:view:25:10")
var aPQB=_mz(z,'view',['bindtap',62,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:25:51")
var tQQB=_n('view')
_rz(z,tQQB,'class',64,e,s,gg)
cs.pop()
_(aPQB,tQQB)
cs.push("pages/quote/index.wxml:text:25:101")
var eRQB=_n('text')
var bSQB=_oz(z,65,e,s,gg)
_(eRQB,bSQB)
cs.pop()
_(aPQB,eRQB)
cs.pop()
_(cMQB,aPQB)
cs.pop()
_(aXPB,cMQB)
cs.pop()
_(xAPB,aXPB)
cs.push("pages/quote/index.wxml:view:28:6")
var oTQB=_n('view')
_rz(z,oTQB,'class',66,e,s,gg)
cs.push("pages/quote/index.wxml:view:29:8")
var oVQB=_n('view')
_rz(z,oVQB,'class',67,e,s,gg)
var fWQB=_v()
_(oVQB,fWQB)
cs.push("pages/quote/index.wxml:view:30:10")
var cXQB=function(oZQB,hYQB,c1QB,gg){
cs.push("pages/quote/index.wxml:view:30:10")
var l3QB=_mz(z,'view',['bindtap',70,'class',1,'data-v',2],[],oZQB,hYQB,gg)
var a4QB=_oz(z,73,oZQB,hYQB,gg)
_(l3QB,a4QB)
cs.pop()
_(c1QB,l3QB)
return c1QB
}
_wp('pages/quote/index.wxml:view:30:10: wx:key="0" does not look like a valid key name.')
fWQB.wxXCkey=2
_2z(z,68,cXQB,e,s,gg,fWQB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:31:10")
var t5QB=_mz(z,'view',['bindtap',74,'class',1],[],e,s,gg)
var e6QB=_oz(z,76,e,s,gg)
_(t5QB,e6QB)
cs.push("pages/quote/index.wxml:text:31:75")
var b7QB=_n('text')
_rz(z,b7QB,'class',77,e,s,gg)
var o8QB=_oz(z,78,e,s,gg)
_(b7QB,o8QB)
cs.pop()
_(t5QB,b7QB)
cs.pop()
_(oVQB,t5QB)
cs.pop()
_(oTQB,oVQB)
cs.push("pages/quote/index.wxml:view:33:8")
var x9QB=_n('view')
_rz(z,x9QB,'class',79,e,s,gg)
var o0QB=_v()
_(x9QB,o0QB)
if(_oz(z,80,e,s,gg)){o0QB.wxVkey=1
cs.push("pages/quote/index.wxml:view:34:10")
cs.push("pages/quote/index.wxml:view:34:10")
var fARB=_n('view')
_rz(z,fARB,'class',81,e,s,gg)
var cBRB=_v()
_(fARB,cBRB)
cs.push("pages/quote/index.wxml:text:34:58")
var hCRB=function(cERB,oDRB,oFRB,gg){
cs.push("pages/quote/index.wxml:text:34:58")
var aHRB=_n('text')
_rz(z,aHRB,'style',84,cERB,oDRB,gg)
var tIRB=_oz(z,85,cERB,oDRB,gg)
_(aHRB,tIRB)
cs.pop()
_(oFRB,aHRB)
return oFRB
}
cBRB.wxXCkey=2
_2z(z,82,hCRB,e,s,gg,cBRB,'item','index','text')
cs.pop()
cs.pop()
_(o0QB,fARB)
cs.pop()
}
else{o0QB.wxVkey=2
cs.push("pages/quote/index.wxml:view:35:10")
cs.push("pages/quote/index.wxml:view:35:10")
var eJRB=_n('view')
_rz(z,eJRB,'class',86,e,s,gg)
var bKRB=_oz(z,87,e,s,gg)
_(eJRB,bKRB)
cs.pop()
_(o0QB,eJRB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:36:10")
var oLRB=_mz(z,'view',['ariaLabel',88,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:36:85")
var xMRB=_mz(z,'image',['class',91,'src',1],[],e,s,gg)
cs.pop()
_(oLRB,xMRB)
cs.pop()
_(x9QB,oLRB)
o0QB.wxXCkey=1
cs.pop()
_(oTQB,x9QB)
cs.push("pages/quote/index.wxml:view:38:8")
var oNRB=_n('view')
_rz(z,oNRB,'class',93,e,s,gg)
cs.push("pages/quote/index.wxml:canvas:39:10")
var cPRB=_mz(z,'canvas',['bindtouchcancel',94,'bindtouchend',1,'bindtouchstart',2,'catchtouchmove',3,'class',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(oNRB,cPRB)
var fORB=_v()
_(oNRB,fORB)
if(_oz(z,101,e,s,gg)){fORB.wxVkey=1
cs.push("pages/quote/index.wxml:view:40:10")
cs.push("pages/quote/index.wxml:view:40:10")
var hQRB=_n('view')
_rz(z,hQRB,'class',102,e,s,gg)
cs.push("pages/quote/index.wxml:view:40:78")
var cSRB=_n('view')
var oTRB=_oz(z,103,e,s,gg)
_(cSRB,oTRB)
cs.pop()
_(hQRB,cSRB)
var oRRB=_v()
_(hQRB,oRRB)
if(_oz(z,104,e,s,gg)){oRRB.wxVkey=1
cs.push("pages/quote/index.wxml:view:41:12")
cs.push("pages/quote/index.wxml:view:41:12")
var lURB=_mz(z,'view',['bindtap',105,'class',1],[],e,s,gg)
var aVRB=_oz(z,107,e,s,gg)
_(lURB,aVRB)
cs.pop()
_(oRRB,lURB)
cs.pop()
}
oRRB.wxXCkey=1
cs.pop()
_(fORB,hQRB)
cs.pop()
}
fORB.wxXCkey=1
cs.pop()
_(oTQB,oNRB)
cs.push("pages/quote/index.wxml:view:44:8")
var tWRB=_n('view')
_rz(z,tWRB,'class',108,e,s,gg)
cs.push("pages/quote/index.wxml:view:45:10")
var bYRB=_n('view')
_rz(z,bYRB,'class',109,e,s,gg)
cs.push("pages/quote/index.wxml:text:45:75")
var oZRB=_n('text')
_rz(z,oZRB,'class',110,e,s,gg)
var x1RB=_oz(z,111,e,s,gg)
_(oZRB,x1RB)
cs.pop()
_(bYRB,oZRB)
cs.push("pages/quote/index.wxml:text:45:114")
var o2RB=_n('text')
_rz(z,o2RB,'class',112,e,s,gg)
var f3RB=_oz(z,113,e,s,gg)
_(o2RB,f3RB)
cs.pop()
_(bYRB,o2RB)
cs.pop()
_(tWRB,bYRB)
var eXRB=_v()
_(tWRB,eXRB)
if(_oz(z,114,e,s,gg)){eXRB.wxVkey=1
cs.push("pages/quote/index.wxml:view:46:10")
cs.push("pages/quote/index.wxml:view:46:10")
var c4RB=_n('view')
_rz(z,c4RB,'class',115,e,s,gg)
cs.push("pages/quote/index.wxml:view:47:12")
var h5RB=_n('view')
_rz(z,h5RB,'class',116,e,s,gg)
var o6RB=_oz(z,117,e,s,gg)
_(h5RB,o6RB)
cs.pop()
_(c4RB,h5RB)
cs.pop()
_(eXRB,c4RB)
cs.pop()
}
eXRB.wxXCkey=1
cs.pop()
_(oTQB,tWRB)
var xUQB=_v()
_(oTQB,xUQB)
if(_oz(z,118,e,s,gg)){xUQB.wxVkey=1
cs.push("pages/quote/index.wxml:view:50:8")
cs.push("pages/quote/index.wxml:view:50:8")
var c7RB=_n('view')
_rz(z,c7RB,'class',119,e,s,gg)
cs.push("pages/quote/index.wxml:view:51:10")
var l9RB=_mz(z,'view',['bindtap',120,'class',1],[],e,s,gg)
var a0RB=_oz(z,122,e,s,gg)
_(l9RB,a0RB)
cs.pop()
_(c7RB,l9RB)
cs.push("pages/quote/index.wxml:view:52:10")
var tASB=_mz(z,'view',['bindtap',123,'class',1],[],e,s,gg)
var eBSB=_oz(z,125,e,s,gg)
_(tASB,eBSB)
cs.pop()
_(c7RB,tASB)
var o8RB=_v()
_(c7RB,o8RB)
if(_oz(z,126,e,s,gg)){o8RB.wxVkey=1
cs.push("pages/quote/index.wxml:view:53:10")
cs.push("pages/quote/index.wxml:view:53:10")
var bCSB=_mz(z,'view',['bindtap',127,'class',1],[],e,s,gg)
var oDSB=_oz(z,129,e,s,gg)
_(bCSB,oDSB)
cs.pop()
_(o8RB,bCSB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:54:10")
var xESB=_n('view')
_rz(z,xESB,'class',130,e,s,gg)
cs.pop()
_(c7RB,xESB)
cs.push("pages/quote/index.wxml:view:55:10")
var oFSB=_mz(z,'view',['bindtap',131,'class',1,'data-v',2],[],e,s,gg)
var fGSB=_oz(z,134,e,s,gg)
_(oFSB,fGSB)
cs.pop()
_(c7RB,oFSB)
cs.push("pages/quote/index.wxml:view:56:10")
var cHSB=_mz(z,'view',['bindtap',135,'class',1,'data-v',2],[],e,s,gg)
var hISB=_oz(z,138,e,s,gg)
_(cHSB,hISB)
cs.pop()
_(c7RB,cHSB)
cs.push("pages/quote/index.wxml:view:57:10")
var oJSB=_n('view')
_rz(z,oJSB,'class',139,e,s,gg)
cs.push("pages/quote/index.wxml:view:58:12")
var cKSB=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],e,s,gg)
var oLSB=_oz(z,143,e,s,gg)
_(cKSB,oLSB)
cs.pop()
_(oJSB,cKSB)
cs.push("pages/quote/index.wxml:view:58:71")
var lMSB=_mz(z,'view',['bindtap',144,'class',1,'data-v',2],[],e,s,gg)
var aNSB=_oz(z,147,e,s,gg)
_(lMSB,aNSB)
cs.pop()
_(oJSB,lMSB)
cs.pop()
_(c7RB,oJSB)
o8RB.wxXCkey=1
cs.pop()
_(xUQB,c7RB)
cs.pop()
}
xUQB.wxXCkey=1
cs.pop()
_(xAPB,oTQB)
cs.push("pages/quote/index.wxml:view:62:6")
var tOSB=_n('view')
_rz(z,tOSB,'class',148,e,s,gg)
cs.push("pages/quote/index.wxml:view:63:8")
var bQSB=_n('view')
_rz(z,bQSB,'class',149,e,s,gg)
var oRSB=_v()
_(bQSB,oRSB)
cs.push("pages/quote/index.wxml:view:64:10")
var xSSB=function(fUSB,oTSB,cVSB,gg){
cs.push("pages/quote/index.wxml:view:64:10")
var oXSB=_mz(z,'view',['bindtap',152,'class',1,'data-v',2],[],fUSB,oTSB,gg)
var cYSB=_oz(z,155,fUSB,oTSB,gg)
_(oXSB,cYSB)
cs.pop()
_(cVSB,oXSB)
return cVSB
}
_wp('pages/quote/index.wxml:view:64:10: wx:key="0" does not look like a valid key name.')
oRSB.wxXCkey=2
_2z(z,150,xSSB,e,s,gg,oRSB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:65:10")
var oZSB=_n('view')
_rz(z,oZSB,'class',156,e,s,gg)
cs.pop()
_(bQSB,oZSB)
cs.push("pages/quote/index.wxml:view:65:36")
var l1SB=_mz(z,'view',['bindtap',157,'class',1],[],e,s,gg)
var a2SB=_oz(z,159,e,s,gg)
_(l1SB,a2SB)
cs.pop()
_(bQSB,l1SB)
cs.pop()
_(tOSB,bQSB)
var ePSB=_v()
_(tOSB,ePSB)
if(_oz(z,160,e,s,gg)){ePSB.wxVkey=1
cs.push("pages/quote/index.wxml:block:67:8")
var t3SB=_v()
_(ePSB,t3SB)
if(_oz(z,161,e,s,gg)){t3SB.wxVkey=1
cs.push("pages/quote/index.wxml:view:68:10")
cs.push("pages/quote/index.wxml:view:68:10")
var e4SB=_n('view')
_rz(z,e4SB,'class',162,e,s,gg)
cs.push("pages/quote/index.wxml:view:69:12")
var b5SB=_n('view')
_rz(z,b5SB,'class',163,e,s,gg)
cs.push("pages/quote/index.wxml:text:69:40")
var o6SB=_n('text')
_rz(z,o6SB,'class',164,e,s,gg)
var x7SB=_oz(z,165,e,s,gg)
_(o6SB,x7SB)
cs.pop()
_(b5SB,o6SB)
cs.push("pages/quote/index.wxml:text:69:86")
var o8SB=_n('text')
_rz(z,o8SB,'class',166,e,s,gg)
var f9SB=_oz(z,167,e,s,gg)
_(o8SB,f9SB)
cs.pop()
_(b5SB,o8SB)
cs.push("pages/quote/index.wxml:text:69:144")
var c0SB=_n('text')
_rz(z,c0SB,'class',168,e,s,gg)
var hATB=_oz(z,169,e,s,gg)
_(c0SB,hATB)
cs.pop()
_(b5SB,c0SB)
cs.pop()
_(e4SB,b5SB)
cs.push("pages/quote/index.wxml:view:70:12")
var oBTB=_n('view')
_rz(z,oBTB,'class',170,e,s,gg)
cs.push("pages/quote/index.wxml:view:70:34")
var cCTB=_n('view')
_rz(z,cCTB,'style',171,e,s,gg)
cs.pop()
_(oBTB,cCTB)
cs.pop()
_(e4SB,oBTB)
cs.pop()
_(t3SB,e4SB)
cs.pop()
}
else{t3SB.wxVkey=2
cs.push("pages/quote/index.wxml:view:72:10")
cs.push("pages/quote/index.wxml:view:72:10")
var oDTB=_n('view')
_rz(z,oDTB,'class',172,e,s,gg)
cs.push("pages/quote/index.wxml:view:72:52")
var lETB=_n('view')
_rz(z,lETB,'class',173,e,s,gg)
cs.push("pages/quote/index.wxml:view:72:74")
var aFTB=_n('view')
_rz(z,aFTB,'class',174,e,s,gg)
cs.pop()
_(lETB,aFTB)
cs.push("pages/quote/index.wxml:text:73:12")
var tGTB=_n('text')
var eHTB=_oz(z,175,e,s,gg)
_(tGTB,eHTB)
cs.pop()
_(lETB,tGTB)
cs.pop()
_(oDTB,lETB)
cs.push("pages/quote/index.wxml:text:73:89")
var bITB=_mz(z,'text',['bindtap',176,'class',1],[],e,s,gg)
var oJTB=_oz(z,178,e,s,gg)
_(bITB,oJTB)
cs.pop()
_(oDTB,bITB)
cs.pop()
_(t3SB,oDTB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:74:10")
var xKTB=_n('view')
_rz(z,xKTB,'class',179,e,s,gg)
var oLTB=_v()
_(xKTB,oLTB)
cs.push("pages/quote/index.wxml:view:75:12")
var fMTB=function(hOTB,cNTB,oPTB,gg){
cs.push("pages/quote/index.wxml:view:75:12")
var oRTB=_n('view')
_rz(z,oRTB,'class',182,hOTB,cNTB,gg)
cs.push("pages/quote/index.wxml:view:76:14")
var lSTB=_n('view')
_rz(z,lSTB,'class',183,hOTB,cNTB,gg)
cs.push("pages/quote/index.wxml:view:76:36")
var aTTB=_mz(z,'view',['class',184,'style',1],[],hOTB,cNTB,gg)
cs.pop()
_(lSTB,aTTB)
cs.push("pages/quote/index.wxml:text:76:95")
var tUTB=_n('text')
_rz(z,tUTB,'class',186,hOTB,cNTB,gg)
var eVTB=_oz(z,187,hOTB,cNTB,gg)
_(tUTB,eVTB)
cs.pop()
_(lSTB,tUTB)
cs.push("pages/quote/index.wxml:text:77:14")
var bWTB=_n('text')
_rz(z,bWTB,'class',188,hOTB,cNTB,gg)
var oXTB=_oz(z,189,hOTB,cNTB,gg)
_(bWTB,oXTB)
cs.pop()
_(lSTB,bWTB)
cs.push("pages/quote/index.wxml:text:77:61")
var xYTB=_n('text')
_rz(z,xYTB,'class',190,hOTB,cNTB,gg)
var oZTB=_oz(z,191,hOTB,cNTB,gg)
_(xYTB,oZTB)
cs.pop()
_(lSTB,xYTB)
cs.pop()
_(oRTB,lSTB)
cs.push("pages/quote/index.wxml:view:78:14")
var f1TB=_n('view')
_rz(z,f1TB,'class',192,hOTB,cNTB,gg)
cs.push("pages/quote/index.wxml:view:78:36")
var c2TB=_mz(z,'view',['class',193,'style',1],[],hOTB,cNTB,gg)
cs.pop()
_(f1TB,c2TB)
cs.push("pages/quote/index.wxml:text:78:95")
var h3TB=_n('text')
_rz(z,h3TB,'class',195,hOTB,cNTB,gg)
var o4TB=_oz(z,196,hOTB,cNTB,gg)
_(h3TB,o4TB)
cs.pop()
_(f1TB,h3TB)
cs.push("pages/quote/index.wxml:text:79:14")
var c5TB=_n('text')
_rz(z,c5TB,'class',197,hOTB,cNTB,gg)
var o6TB=_oz(z,198,hOTB,cNTB,gg)
_(c5TB,o6TB)
cs.pop()
_(f1TB,c5TB)
cs.push("pages/quote/index.wxml:text:79:61")
var l7TB=_n('text')
_rz(z,l7TB,'class',199,hOTB,cNTB,gg)
var a8TB=_oz(z,200,hOTB,cNTB,gg)
_(l7TB,a8TB)
cs.pop()
_(f1TB,l7TB)
cs.pop()
_(oRTB,f1TB)
cs.pop()
_(oPTB,oRTB)
return oPTB
}
oLTB.wxXCkey=2
_2z(z,180,fMTB,e,s,gg,oLTB,'item','index','id')
cs.pop()
cs.pop()
_(ePSB,xKTB)
cs.push("pages/quote/index.wxml:view:82:10")
var t9TB=_n('view')
_rz(z,t9TB,'class',201,e,s,gg)
var e0TB=_oz(z,202,e,s,gg)
_(t9TB,e0TB)
cs.pop()
_(ePSB,t9TB)
t3SB.wxXCkey=1
cs.pop()
}
else if(_oz(z,203,e,s,gg)){ePSB.wxVkey=2
cs.push("pages/quote/index.wxml:block:84:8")
cs.push("pages/quote/index.wxml:view:85:10")
var oBUB=_n('view')
_rz(z,oBUB,'class',204,e,s,gg)
cs.push("pages/quote/index.wxml:text:85:42")
var xCUB=_n('text')
_rz(z,xCUB,'class',205,e,s,gg)
var oDUB=_oz(z,206,e,s,gg)
_(xCUB,oDUB)
cs.pop()
_(oBUB,xCUB)
cs.push("pages/quote/index.wxml:view:86:12")
var fEUB=_n('view')
_rz(z,fEUB,'class',207,e,s,gg)
var cFUB=_v()
_(fEUB,cFUB)
cs.push("pages/quote/index.wxml:view:86:30")
var hGUB=function(cIUB,oHUB,oJUB,gg){
cs.push("pages/quote/index.wxml:view:86:30")
var aLUB=_mz(z,'view',['bindtap',210,'class',1,'data-v',2],[],cIUB,oHUB,gg)
var tMUB=_oz(z,213,cIUB,oHUB,gg)
_(aLUB,tMUB)
cs.pop()
_(oJUB,aLUB)
return oJUB
}
_wp('pages/quote/index.wxml:view:86:30: wx:key="0" does not look like a valid key name.')
cFUB.wxXCkey=2
_2z(z,208,hGUB,e,s,gg,cFUB,'item','index','0')
cs.pop()
cs.pop()
_(oBUB,fEUB)
cs.pop()
_(ePSB,oBUB)
cs.push("pages/quote/index.wxml:view:88:10")
var eNUB=_n('view')
_rz(z,eNUB,'class',214,e,s,gg)
cs.push("pages/quote/index.wxml:text:88:42")
var bOUB=_n('text')
var oPUB=_oz(z,215,e,s,gg)
_(bOUB,oPUB)
cs.pop()
_(eNUB,bOUB)
cs.push("pages/quote/index.wxml:text:88:67")
var xQUB=_n('text')
var oRUB=_oz(z,216,e,s,gg)
_(xQUB,oRUB)
cs.pop()
_(eNUB,xQUB)
cs.push("pages/quote/index.wxml:text:88:89")
var fSUB=_n('text')
var cTUB=_oz(z,217,e,s,gg)
_(fSUB,cTUB)
cs.pop()
_(eNUB,fSUB)
cs.push("pages/quote/index.wxml:text:88:111")
var hUUB=_n('text')
var oVUB=_oz(z,218,e,s,gg)
_(hUUB,oVUB)
cs.pop()
_(eNUB,hUUB)
cs.pop()
_(ePSB,eNUB)
var cWUB=_v()
_(ePSB,cWUB)
cs.push("pages/quote/index.wxml:view:89:10")
var oXUB=function(aZUB,lYUB,t1UB,gg){
cs.push("pages/quote/index.wxml:view:89:10")
var b3UB=_n('view')
_rz(z,b3UB,'class',221,aZUB,lYUB,gg)
cs.push("pages/quote/index.wxml:text:89:67")
var o4UB=_n('text')
_rz(z,o4UB,'class',222,aZUB,lYUB,gg)
var x5UB=_oz(z,223,aZUB,lYUB,gg)
_(o4UB,x5UB)
cs.pop()
_(b3UB,o4UB)
cs.push("pages/quote/index.wxml:text:89:107")
var o6UB=_n('text')
_rz(z,o6UB,'class',224,aZUB,lYUB,gg)
var f7UB=_oz(z,225,aZUB,lYUB,gg)
_(o6UB,f7UB)
cs.pop()
_(b3UB,o6UB)
cs.push("pages/quote/index.wxml:text:89:156")
var c8UB=_n('text')
var h9UB=_oz(z,226,aZUB,lYUB,gg)
_(c8UB,h9UB)
cs.pop()
_(b3UB,c8UB)
cs.push("pages/quote/index.wxml:text:89:184")
var o0UB=_n('text')
_rz(z,o0UB,'class',227,aZUB,lYUB,gg)
var cAVB=_oz(z,228,aZUB,lYUB,gg)
_(o0UB,cAVB)
cs.pop()
_(b3UB,o0UB)
cs.pop()
_(t1UB,b3UB)
return t1UB
}
cWUB.wxXCkey=2
_2z(z,219,oXUB,e,s,gg,cWUB,'item','index','seq')
cs.pop()
var bAUB=_v()
_(ePSB,bAUB)
if(_oz(z,229,e,s,gg)){bAUB.wxVkey=1
cs.push("pages/quote/index.wxml:view:90:10")
cs.push("pages/quote/index.wxml:view:90:10")
var oBVB=_n('view')
_rz(z,oBVB,'class',230,e,s,gg)
cs.push("pages/quote/index.wxml:view:90:56")
var lCVB=_n('view')
_rz(z,lCVB,'class',231,e,s,gg)
var aDVB=_oz(z,232,e,s,gg)
_(lCVB,aDVB)
cs.pop()
_(oBVB,lCVB)
cs.push("pages/quote/index.wxml:view:91:12")
var tEVB=_n('view')
var eFVB=_oz(z,233,e,s,gg)
_(tEVB,eFVB)
cs.pop()
_(oBVB,tEVB)
cs.push("pages/quote/index.wxml:view:91:55")
var bGVB=_mz(z,'view',['bindtap',234,'class',1],[],e,s,gg)
var oHVB=_oz(z,236,e,s,gg)
_(bGVB,oHVB)
cs.pop()
_(oBVB,bGVB)
cs.pop()
_(bAUB,oBVB)
cs.pop()
}
else{bAUB.wxVkey=2
cs.push("pages/quote/index.wxml:view:92:10")
cs.push("pages/quote/index.wxml:view:92:10")
var xIVB=_n('view')
_rz(z,xIVB,'class',237,e,s,gg)
var oJVB=_oz(z,238,e,s,gg)
_(xIVB,oJVB)
cs.pop()
_(bAUB,xIVB)
cs.pop()
}
bAUB.wxXCkey=1
cs.pop()
}
else{ePSB.wxVkey=3
cs.push("pages/quote/index.wxml:block:94:8")
cs.push("pages/quote/index.wxml:view:95:10")
var fKVB=_n('view')
_rz(z,fKVB,'class',239,e,s,gg)
cs.push("pages/quote/index.wxml:view:96:12")
var cLVB=_n('view')
_rz(z,cLVB,'class',240,e,s,gg)
cs.push("pages/quote/index.wxml:text:96:34")
var hMVB=_n('text')
_rz(z,hMVB,'class',241,e,s,gg)
var oNVB=_oz(z,242,e,s,gg)
_(hMVB,oNVB)
cs.pop()
_(cLVB,hMVB)
cs.push("pages/quote/index.wxml:text:96:75")
var cOVB=_n('text')
_rz(z,cOVB,'class',243,e,s,gg)
var oPVB=_oz(z,244,e,s,gg)
_(cOVB,oPVB)
cs.pop()
_(cLVB,cOVB)
cs.pop()
_(fKVB,cLVB)
cs.push("pages/quote/index.wxml:view:97:12")
var lQVB=_n('view')
_rz(z,lQVB,'class',245,e,s,gg)
var aRVB=_oz(z,246,e,s,gg)
_(lQVB,aRVB)
cs.pop()
_(fKVB,lQVB)
cs.push("pages/quote/index.wxml:view:98:12")
var tSVB=_n('view')
_rz(z,tSVB,'class',247,e,s,gg)
var eTVB=_v()
_(tSVB,eTVB)
cs.push("pages/quote/index.wxml:view:98:38")
var bUVB=function(xWVB,oVVB,oXVB,gg){
cs.push("pages/quote/index.wxml:view:98:38")
var cZVB=_n('view')
cs.push("pages/quote/index.wxml:view:98:81")
var h1VB=_n('view')
_rz(z,h1VB,'class',250,xWVB,oVVB,gg)
var o2VB=_oz(z,251,xWVB,oVVB,gg)
_(h1VB,o2VB)
cs.pop()
_(cZVB,h1VB)
cs.push("pages/quote/index.wxml:view:98:124")
var c3VB=_n('view')
_rz(z,c3VB,'class',252,xWVB,oVVB,gg)
var o4VB=_oz(z,253,xWVB,oVVB,gg)
_(c3VB,o4VB)
cs.pop()
_(cZVB,c3VB)
cs.pop()
_(oXVB,cZVB)
return oXVB
}
eTVB.wxXCkey=2
_2z(z,248,bUVB,e,s,gg,eTVB,'item','index','k')
cs.pop()
cs.pop()
_(fKVB,tSVB)
cs.push("pages/quote/index.wxml:view:99:12")
var l5VB=_n('view')
_rz(z,l5VB,'class',254,e,s,gg)
var a6VB=_oz(z,255,e,s,gg)
_(l5VB,a6VB)
cs.pop()
_(fKVB,l5VB)
cs.pop()
_(ePSB,fKVB)
cs.pop()
}
ePSB.wxXCkey=1
cs.pop()
_(xAPB,tOSB)
cs.push("pages/quote/index.wxml:view:103:6")
var t7VB=_n('view')
_rz(z,t7VB,'class',256,e,s,gg)
cs.pop()
_(xAPB,t7VB)
cs.push("pages/quote/index.wxml:view:103:37")
var e8VB=_n('view')
_rz(z,e8VB,'style',257,e,s,gg)
cs.pop()
_(xAPB,e8VB)
cs.push("pages/quote/index.wxml:view:104:6")
var b9VB=_n('view')
_rz(z,b9VB,'class',258,e,s,gg)
cs.push("pages/quote/index.wxml:view:105:8")
var xAWB=_mz(z,'view',['bindtap',259,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:105:49")
var oBWB=_mz(z,'image',['class',261,'src',1],[],e,s,gg)
cs.pop()
_(xAWB,oBWB)
cs.push("pages/quote/index.wxml:text:105:128")
var fCWB=_n('text')
var cDWB=_oz(z,263,e,s,gg)
_(fCWB,cDWB)
cs.pop()
_(xAWB,fCWB)
cs.pop()
_(b9VB,xAWB)
cs.push("pages/quote/index.wxml:view:106:8")
var hEWB=_mz(z,'view',['bindtap',264,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:106:51")
var oFWB=_mz(z,'image',['class',266,'src',1],[],e,s,gg)
cs.pop()
_(hEWB,oFWB)
cs.push("pages/quote/index.wxml:text:106:97")
var cGWB=_n('text')
var oHWB=_oz(z,268,e,s,gg)
_(cGWB,oHWB)
cs.pop()
_(hEWB,cGWB)
cs.pop()
_(b9VB,hEWB)
cs.push("pages/quote/index.wxml:view:107:8")
var lIWB=_mz(z,'view',['bindtap',269,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:107:53")
var aJWB=_mz(z,'image',['class',271,'src',1],[],e,s,gg)
cs.pop()
_(lIWB,aJWB)
cs.push("pages/quote/index.wxml:text:107:98")
var tKWB=_n('text')
var eLWB=_oz(z,273,e,s,gg)
_(tKWB,eLWB)
cs.pop()
_(lIWB,tKWB)
cs.pop()
_(b9VB,lIWB)
cs.push("pages/quote/index.wxml:view:108:8")
var bMWB=_mz(z,'view',['bindtap',274,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:108:53")
var oNWB=_mz(z,'image',['class',276,'src',1],[],e,s,gg)
cs.pop()
_(bMWB,oNWB)
cs.push("pages/quote/index.wxml:text:108:102")
var xOWB=_n('text')
var oPWB=_oz(z,278,e,s,gg)
_(xOWB,oPWB)
cs.pop()
_(bMWB,xOWB)
cs.pop()
_(b9VB,bMWB)
var o0VB=_v()
_(b9VB,o0VB)
if(_oz(z,279,e,s,gg)){o0VB.wxVkey=1
cs.push("pages/quote/index.wxml:view:109:8")
cs.push("pages/quote/index.wxml:view:109:8")
var fQWB=_mz(z,'view',['bindtap',280,'class',1],[],e,s,gg)
var cRWB=_oz(z,282,e,s,gg)
_(fQWB,cRWB)
cs.pop()
_(o0VB,fQWB)
cs.pop()
}
else{o0VB.wxVkey=2
cs.push("pages/quote/index.wxml:view:110:8")
cs.push("pages/quote/index.wxml:view:110:8")
var hSWB=_mz(z,'view',['bindtap',283,'class',1],[],e,s,gg)
var oTWB=_oz(z,285,e,s,gg)
_(hSWB,oTWB)
cs.pop()
_(o0VB,hSWB)
cs.pop()
}
o0VB.wxXCkey=1
cs.pop()
_(xAPB,b9VB)
cs.pop()
}
xAPB.wxXCkey=1
cs.pop()
_(r,o0OB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_9()
cs.push("pages/research/index.wxml:view:1:1")
var oVWB=_n('view')
_rz(z,oVWB,'class',0,e,s,gg)
cs.push("pages/research/index.wxml:view:2:4")
var tYWB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:2:76")
var eZWB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:3:6")
var b1WB=_n('view')
_rz(z,b1WB,'class',5,e,s,gg)
var o2WB=_oz(z,6,e,s,gg)
_(b1WB,o2WB)
cs.pop()
_(eZWB,b1WB)
cs.push("pages/research/index.wxml:view:3:41")
var x3WB=_n('view')
_rz(z,x3WB,'class',7,e,s,gg)
var o4WB=_oz(z,8,e,s,gg)
_(x3WB,o4WB)
cs.pop()
_(eZWB,x3WB)
cs.push("pages/research/index.wxml:view:3:80")
var f5WB=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:3:114")
var c6WB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
cs.pop()
_(f5WB,c6WB)
cs.pop()
_(eZWB,f5WB)
cs.pop()
_(tYWB,eZWB)
cs.pop()
_(oVWB,tYWB)
cs.push("pages/research/index.wxml:view:5:4")
var h7WB=_n('view')
_rz(z,h7WB,'class',13,e,s,gg)
cs.push("pages/research/index.wxml:view:6:6")
var o8WB=_mz(z,'view',['bindtap',14,'data-tab',1],[],e,s,gg)
var c9WB=_oz(z,16,e,s,gg)
_(o8WB,c9WB)
cs.pop()
_(h7WB,o8WB)
cs.push("pages/research/index.wxml:view:6:63")
var o0WB=_mz(z,'view',['bindtap',17,'data-tab',1],[],e,s,gg)
var lAXB=_oz(z,19,e,s,gg)
_(o0WB,lAXB)
cs.pop()
_(h7WB,o0WB)
cs.push("pages/research/index.wxml:view:7:6")
var aBXB=_mz(z,'view',['bindtap',20,'data-tab',1],[],e,s,gg)
var tCXB=_oz(z,22,e,s,gg)
_(aBXB,tCXB)
cs.pop()
_(h7WB,aBXB)
cs.push("pages/research/index.wxml:view:7:62")
var eDXB=_mz(z,'view',['bindtap',23,'data-tab',1],[],e,s,gg)
var bEXB=_oz(z,25,e,s,gg)
_(eDXB,bEXB)
cs.pop()
_(h7WB,eDXB)
cs.pop()
_(oVWB,h7WB)
cs.push("pages/research/index.wxml:view:9:4")
var oFXB=_n('view')
_rz(z,oFXB,'class',26,e,s,gg)
var xGXB=_v()
_(oFXB,xGXB)
cs.push("pages/research/index.wxml:view:9:28")
var oHXB=function(cJXB,fIXB,hKXB,gg){
cs.push("pages/research/index.wxml:view:9:28")
var cMXB=_mz(z,'view',['bindtap',29,'class',1,'data-v',2],[],cJXB,fIXB,gg)
var oNXB=_oz(z,32,cJXB,fIXB,gg)
_(cMXB,oNXB)
cs.pop()
_(hKXB,cMXB)
return hKXB
}
_wp('pages/research/index.wxml:view:9:28: wx:key="0" does not look like a valid key name.')
xGXB.wxXCkey=2
_2z(z,27,oHXB,e,s,gg,xGXB,'item','index','0')
cs.pop()
cs.pop()
_(oVWB,oFXB)
var lWWB=_v()
_(oVWB,lWWB)
if(_oz(z,33,e,s,gg)){lWWB.wxVkey=1
cs.push("pages/research/index.wxml:view:10:4")
cs.push("pages/research/index.wxml:view:10:4")
var lOXB=_n('view')
_rz(z,lOXB,'class',34,e,s,gg)
var aPXB=_oz(z,35,e,s,gg)
_(lOXB,aPXB)
cs.push("pages/research/index.wxml:text:10:56")
var tQXB=_mz(z,'text',['bindtap',36,'class',1],[],e,s,gg)
var eRXB=_oz(z,38,e,s,gg)
_(tQXB,eRXB)
cs.pop()
_(lOXB,tQXB)
cs.pop()
_(lWWB,lOXB)
cs.pop()
}
var aXWB=_v()
_(oVWB,aXWB)
if(_oz(z,39,e,s,gg)){aXWB.wxVkey=1
cs.push("pages/research/index.wxml:view:11:4")
cs.push("pages/research/index.wxml:view:11:4")
var bSXB=_n('view')
_rz(z,bSXB,'class',40,e,s,gg)
var oTXB=_oz(z,41,e,s,gg)
_(bSXB,oTXB)
cs.pop()
_(aXWB,bSXB)
cs.pop()
}
else if(_oz(z,42,e,s,gg)){aXWB.wxVkey=2
cs.push("pages/research/index.wxml:block:12:4")
cs.push("pages/research/index.wxml:view:13:6")
var xUXB=_mz(z,'view',['bindtap',43,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:13:52")
var oVXB=_mz(z,'image',['class',45,'src',1],[],e,s,gg)
cs.pop()
_(xUXB,oVXB)
cs.push("pages/research/index.wxml:view:13:104")
var fWXB=_n('view')
_rz(z,fWXB,'class',47,e,s,gg)
var cXXB=_oz(z,48,e,s,gg)
_(fWXB,cXXB)
cs.pop()
_(xUXB,fWXB)
cs.push("pages/research/index.wxml:view:13:162")
var hYXB=_n('view')
_rz(z,hYXB,'class',49,e,s,gg)
var oZXB=_oz(z,50,e,s,gg)
_(hYXB,oZXB)
cs.pop()
_(xUXB,hYXB)
cs.push("pages/research/index.wxml:image:13:207")
var c1XB=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
cs.pop()
_(xUXB,c1XB)
cs.pop()
_(aXWB,xUXB)
cs.push("pages/research/index.wxml:view:14:6")
var o2XB=_n('view')
_rz(z,o2XB,'class',53,e,s,gg)
cs.push("pages/research/index.wxml:view:15:8")
var l3XB=_n('view')
_rz(z,l3XB,'class',54,e,s,gg)
var a4XB=_oz(z,55,e,s,gg)
_(l3XB,a4XB)
cs.push("pages/research/index.wxml:text:15:40")
var t5XB=_mz(z,'text',['bindtap',56,'class',1],[],e,s,gg)
var e6XB=_oz(z,58,e,s,gg)
_(t5XB,e6XB)
cs.pop()
_(l3XB,t5XB)
cs.pop()
_(o2XB,l3XB)
cs.push("pages/research/index.wxml:view:16:8")
var b7XB=_n('view')
_rz(z,b7XB,'class',59,e,s,gg)
var o8XB=_v()
_(b7XB,o8XB)
cs.push("pages/research/index.wxml:view:16:34")
var x9XB=function(fAYB,o0XB,cBYB,gg){
cs.push("pages/research/index.wxml:view:16:34")
var oDYB=_mz(z,'view',['bindtap',62,'class',1,'data-v',2],[],fAYB,o0XB,gg)
cs.push("pages/research/index.wxml:view:17:10")
var cEYB=_n('view')
_rz(z,cEYB,'class',65,fAYB,o0XB,gg)
var oFYB=_oz(z,66,fAYB,o0XB,gg)
_(cEYB,oFYB)
cs.pop()
_(oDYB,cEYB)
cs.push("pages/research/index.wxml:view:17:60")
var lGYB=_n('view')
_rz(z,lGYB,'class',67,fAYB,o0XB,gg)
var aHYB=_oz(z,68,fAYB,o0XB,gg)
_(lGYB,aHYB)
cs.pop()
_(oDYB,lGYB)
cs.push("pages/research/index.wxml:view:17:128")
var tIYB=_n('view')
_rz(z,tIYB,'class',69,fAYB,o0XB,gg)
var eJYB=_oz(z,70,fAYB,o0XB,gg)
_(tIYB,eJYB)
cs.pop()
_(oDYB,tIYB)
cs.pop()
_(cBYB,oDYB)
return cBYB
}
o8XB.wxXCkey=2
_2z(z,60,x9XB,e,s,gg,o8XB,'item','index','symbol')
cs.pop()
cs.pop()
_(o2XB,b7XB)
cs.push("pages/research/index.wxml:view:19:8")
var bKYB=_n('view')
_rz(z,bKYB,'class',71,e,s,gg)
var oLYB=_oz(z,72,e,s,gg)
_(bKYB,oLYB)
cs.pop()
_(o2XB,bKYB)
cs.pop()
_(aXWB,o2XB)
cs.push("pages/research/index.wxml:view:21:6")
var xMYB=_n('view')
_rz(z,xMYB,'class',73,e,s,gg)
cs.push("pages/research/index.wxml:view:22:8")
var fOYB=_n('view')
_rz(z,fOYB,'class',74,e,s,gg)
var cPYB=_oz(z,75,e,s,gg)
_(fOYB,cPYB)
cs.push("pages/research/index.wxml:text:22:40")
var hQYB=_n('text')
_rz(z,hQYB,'class',76,e,s,gg)
var oRYB=_oz(z,77,e,s,gg)
_(hQYB,oRYB)
cs.pop()
_(fOYB,hQYB)
cs.pop()
_(xMYB,fOYB)
cs.push("pages/research/index.wxml:view:23:8")
var cSYB=_n('view')
_rz(z,cSYB,'class',78,e,s,gg)
cs.push("pages/research/index.wxml:view:23:46")
var oTYB=_n('view')
_rz(z,oTYB,'class',79,e,s,gg)
var lUYB=_oz(z,80,e,s,gg)
_(oTYB,lUYB)
cs.pop()
_(cSYB,oTYB)
cs.push("pages/research/index.wxml:view:23:78")
var aVYB=_n('view')
_rz(z,aVYB,'class',81,e,s,gg)
var tWYB=_oz(z,82,e,s,gg)
_(aVYB,tWYB)
cs.pop()
_(cSYB,aVYB)
cs.push("pages/research/index.wxml:view:23:109")
var eXYB=_n('view')
_rz(z,eXYB,'class',83,e,s,gg)
var bYYB=_oz(z,84,e,s,gg)
_(eXYB,bYYB)
cs.pop()
_(cSYB,eXYB)
cs.push("pages/research/index.wxml:view:23:147")
var oZYB=_n('view')
_rz(z,oZYB,'class',85,e,s,gg)
var x1YB=_oz(z,86,e,s,gg)
_(oZYB,x1YB)
cs.pop()
_(cSYB,oZYB)
cs.pop()
_(xMYB,cSYB)
var o2YB=_v()
_(xMYB,o2YB)
cs.push("pages/research/index.wxml:view:24:8")
var f3YB=function(h5YB,c4YB,o6YB,gg){
cs.push("pages/research/index.wxml:view:24:8")
var o8YB=_n('view')
_rz(z,o8YB,'class',89,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:25:10")
var a0YB=_mz(z,'view',['bindtap',90,'class',1,'data-v',2],[],h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:26:12")
var tAZB=_n('view')
_rz(z,tAZB,'class',93,h5YB,c4YB,gg)
var eBZB=_oz(z,94,h5YB,c4YB,gg)
_(tAZB,eBZB)
cs.pop()
_(a0YB,tAZB)
cs.push("pages/research/index.wxml:view:27:12")
var bCZB=_n('view')
_rz(z,bCZB,'class',95,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:28:14")
var oDZB=_n('view')
_rz(z,oDZB,'class',96,h5YB,c4YB,gg)
var xEZB=_oz(z,97,h5YB,c4YB,gg)
_(oDZB,xEZB)
cs.pop()
_(bCZB,oDZB)
cs.push("pages/research/index.wxml:view:28:62")
var oFZB=_n('view')
_rz(z,oFZB,'class',98,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:text:28:83")
var fGZB=_n('text')
_rz(z,fGZB,'class',99,h5YB,c4YB,gg)
var cHZB=_oz(z,100,h5YB,c4YB,gg)
_(fGZB,cHZB)
cs.pop()
_(oFZB,fGZB)
var hIZB=_oz(z,101,h5YB,c4YB,gg)
_(oFZB,hIZB)
cs.pop()
_(bCZB,oFZB)
cs.pop()
_(a0YB,bCZB)
cs.push("pages/research/index.wxml:view:30:12")
var oJZB=_n('view')
_rz(z,oJZB,'class',102,h5YB,c4YB,gg)
var cKZB=_oz(z,103,h5YB,c4YB,gg)
_(oJZB,cKZB)
cs.pop()
_(a0YB,oJZB)
cs.push("pages/research/index.wxml:view:30:69")
var oLZB=_n('view')
_rz(z,oLZB,'class',104,h5YB,c4YB,gg)
var lMZB=_oz(z,105,h5YB,c4YB,gg)
_(oLZB,lMZB)
cs.pop()
_(a0YB,oLZB)
cs.push("pages/research/index.wxml:view:31:12")
var aNZB=_n('view')
_rz(z,aNZB,'class',106,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:text:31:39")
var tOZB=_n('text')
_rz(z,tOZB,'class',107,h5YB,c4YB,gg)
var ePZB=_oz(z,108,h5YB,c4YB,gg)
_(tOZB,ePZB)
cs.pop()
_(aNZB,tOZB)
cs.pop()
_(a0YB,aNZB)
cs.pop()
_(o8YB,a0YB)
var l9YB=_v()
_(o8YB,l9YB)
if(_oz(z,109,h5YB,c4YB,gg)){l9YB.wxVkey=1
cs.push("pages/research/index.wxml:view:33:10")
cs.push("pages/research/index.wxml:view:33:10")
var bQZB=_n('view')
_rz(z,bQZB,'class',110,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:34:12")
var oRZB=_n('view')
_rz(z,oRZB,'class',111,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:text:34:34")
var xSZB=_n('text')
var oTZB=_oz(z,112,h5YB,c4YB,gg)
_(xSZB,oTZB)
cs.pop()
_(oRZB,xSZB)
cs.push("pages/research/index.wxml:text:34:62")
var fUZB=_mz(z,'text',['bindtap',113,'class',1,'data-v',2],[],h5YB,c4YB,gg)
var cVZB=_oz(z,116,h5YB,c4YB,gg)
_(fUZB,cVZB)
cs.pop()
_(oRZB,fUZB)
cs.pop()
_(bQZB,oRZB)
cs.push("pages/research/index.wxml:view:35:12")
var hWZB=_n('view')
_rz(z,hWZB,'class',117,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:35:38")
var oXZB=_n('view')
_rz(z,oXZB,'class',118,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:35:57")
var cYZB=_n('view')
_rz(z,cYZB,'class',119,h5YB,c4YB,gg)
var oZZB=_oz(z,120,h5YB,c4YB,gg)
_(cYZB,oZZB)
cs.pop()
_(oXZB,cYZB)
var l1ZB=_oz(z,121,h5YB,c4YB,gg)
_(oXZB,l1ZB)
cs.pop()
_(hWZB,oXZB)
cs.push("pages/research/index.wxml:view:35:118")
var a2ZB=_n('view')
_rz(z,a2ZB,'class',122,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:35:137")
var t3ZB=_n('view')
_rz(z,t3ZB,'class',123,h5YB,c4YB,gg)
var e4ZB=_oz(z,124,h5YB,c4YB,gg)
_(t3ZB,e4ZB)
cs.pop()
_(a2ZB,t3ZB)
var b5ZB=_oz(z,125,h5YB,c4YB,gg)
_(a2ZB,b5ZB)
cs.pop()
_(hWZB,a2ZB)
cs.push("pages/research/index.wxml:view:35:200")
var o6ZB=_n('view')
_rz(z,o6ZB,'class',126,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:35:219")
var x7ZB=_n('view')
_rz(z,x7ZB,'class',127,h5YB,c4YB,gg)
var o8ZB=_oz(z,128,h5YB,c4YB,gg)
_(x7ZB,o8ZB)
cs.pop()
_(o6ZB,x7ZB)
var f9ZB=_oz(z,129,h5YB,c4YB,gg)
_(o6ZB,f9ZB)
cs.pop()
_(hWZB,o6ZB)
cs.push("pages/research/index.wxml:view:35:280")
var c0ZB=_n('view')
_rz(z,c0ZB,'class',130,h5YB,c4YB,gg)
cs.push("pages/research/index.wxml:view:35:299")
var hA1B=_n('view')
_rz(z,hA1B,'class',131,h5YB,c4YB,gg)
var oB1B=_oz(z,132,h5YB,c4YB,gg)
_(hA1B,oB1B)
cs.pop()
_(c0ZB,hA1B)
var cC1B=_oz(z,133,h5YB,c4YB,gg)
_(c0ZB,cC1B)
cs.pop()
_(hWZB,c0ZB)
cs.pop()
_(bQZB,hWZB)
cs.pop()
_(l9YB,bQZB)
cs.pop()
}
l9YB.wxXCkey=1
cs.pop()
_(o6YB,o8YB)
return o6YB
}
o2YB.wxXCkey=2
_2z(z,87,f3YB,e,s,gg,o2YB,'item','index','symbol')
cs.pop()
var oNYB=_v()
_(xMYB,oNYB)
if(_oz(z,134,e,s,gg)){oNYB.wxVkey=1
cs.push("pages/research/index.wxml:view:38:8")
cs.push("pages/research/index.wxml:view:38:8")
var oD1B=_n('view')
_rz(z,oD1B,'class',135,e,s,gg)
var lE1B=_oz(z,136,e,s,gg)
_(oD1B,lE1B)
cs.pop()
_(oNYB,oD1B)
cs.pop()
}
oNYB.wxXCkey=1
cs.pop()
_(aXWB,xMYB)
cs.push("pages/research/index.wxml:view:40:6")
var aF1B=_n('view')
_rz(z,aF1B,'class',137,e,s,gg)
var tG1B=_oz(z,138,e,s,gg)
_(aF1B,tG1B)
cs.pop()
_(aXWB,aF1B)
cs.pop()
}
else if(_oz(z,139,e,s,gg)){aXWB.wxVkey=3
cs.push("pages/research/index.wxml:block:42:4")
cs.push("pages/research/index.wxml:view:43:6")
var bI1B=_n('view')
_rz(z,bI1B,'class',140,e,s,gg)
cs.push("pages/research/index.wxml:view:44:8")
var oJ1B=_n('view')
_rz(z,oJ1B,'class',141,e,s,gg)
cs.push("pages/research/index.wxml:view:44:26")
var xK1B=_mz(z,'view',['bindtap',142,'class',1,'data-v',2],[],e,s,gg)
var oL1B=_oz(z,145,e,s,gg)
_(xK1B,oL1B)
cs.pop()
_(oJ1B,xK1B)
cs.push("pages/research/index.wxml:view:44:121")
var fM1B=_mz(z,'view',['bindtap',146,'class',1,'data-v',2],[],e,s,gg)
var cN1B=_oz(z,149,e,s,gg)
_(fM1B,cN1B)
cs.pop()
_(oJ1B,fM1B)
cs.pop()
_(bI1B,oJ1B)
cs.push("pages/research/index.wxml:view:45:8")
var hO1B=_n('view')
_rz(z,hO1B,'class',150,e,s,gg)
cs.pop()
_(bI1B,hO1B)
var oP1B=_v()
_(bI1B,oP1B)
cs.push("pages/research/index.wxml:view:45:34")
var cQ1B=function(lS1B,oR1B,aT1B,gg){
cs.push("pages/research/index.wxml:view:45:34")
var eV1B=_mz(z,'view',['bindtap',153,'class',1,'data-v',2],[],lS1B,oR1B,gg)
var bW1B=_oz(z,156,lS1B,oR1B,gg)
_(eV1B,bW1B)
cs.pop()
_(aT1B,eV1B)
return aT1B
}
_wp('pages/research/index.wxml:view:45:34: wx:key="0" does not look like a valid key name.')
oP1B.wxXCkey=2
_2z(z,151,cQ1B,e,s,gg,oP1B,'item','index','0')
cs.pop()
cs.pop()
_(aXWB,bI1B)
var eH1B=_v()
_(aXWB,eH1B)
if(_oz(z,157,e,s,gg)){eH1B.wxVkey=1
cs.push("pages/research/index.wxml:view:47:6")
cs.push("pages/research/index.wxml:view:47:6")
var oX1B=_n('view')
_rz(z,oX1B,'class',158,e,s,gg)
var xY1B=_oz(z,159,e,s,gg)
_(oX1B,xY1B)
cs.pop()
_(eH1B,oX1B)
cs.pop()
}
else if(_oz(z,160,e,s,gg)){eH1B.wxVkey=2
cs.push("pages/research/index.wxml:view:48:6")
cs.push("pages/research/index.wxml:view:48:6")
var oZ1B=_n('view')
_rz(z,oZ1B,'class',161,e,s,gg)
var f11B=_oz(z,162,e,s,gg)
_(oZ1B,f11B)
cs.push("pages/research/index.wxml:view:48:63")
var c21B=_n('view')
cs.push("pages/research/index.wxml:view:48:69")
var h31B=_mz(z,'view',['bindtap',163,'class',1],[],e,s,gg)
var o41B=_oz(z,165,e,s,gg)
_(h31B,o41B)
cs.pop()
_(c21B,h31B)
cs.pop()
_(oZ1B,c21B)
cs.pop()
_(eH1B,oZ1B)
cs.pop()
}
else{eH1B.wxVkey=3
cs.push("pages/research/index.wxml:block:49:6")
cs.push("pages/research/index.wxml:view:50:8")
var o61B=_n('view')
_rz(z,o61B,'class',166,e,s,gg)
cs.push("pages/research/index.wxml:view:51:10")
var l71B=_n('view')
_rz(z,l71B,'class',167,e,s,gg)
var a81B=_v()
_(l71B,a81B)
cs.push("pages/research/index.wxml:view:51:34")
var t91B=function(bA2B,e01B,oB2B,gg){
cs.push("pages/research/index.wxml:view:51:34")
var oD2B=_n('view')
_rz(z,oD2B,'class',170,bA2B,e01B,gg)
cs.push("pages/research/index.wxml:view:52:12")
var fE2B=_n('view')
_rz(z,fE2B,'class',171,bA2B,e01B,gg)
var cF2B=_oz(z,172,bA2B,e01B,gg)
_(fE2B,cF2B)
cs.pop()
_(oD2B,fE2B)
cs.push("pages/research/index.wxml:view:52:52")
var hG2B=_n('view')
_rz(z,hG2B,'class',173,bA2B,e01B,gg)
var oH2B=_oz(z,174,bA2B,e01B,gg)
_(hG2B,oH2B)
cs.pop()
_(oD2B,hG2B)
cs.pop()
_(oB2B,oD2B)
return oB2B
}
a81B.wxXCkey=2
_2z(z,168,t91B,e,s,gg,a81B,'item','index','name')
cs.pop()
cs.pop()
_(o61B,l71B)
cs.push("pages/research/index.wxml:view:54:10")
var cI2B=_n('view')
_rz(z,cI2B,'class',175,e,s,gg)
cs.push("pages/research/index.wxml:view:54:47")
var oJ2B=_n('view')
_rz(z,oJ2B,'class',176,e,s,gg)
var lK2B=_oz(z,177,e,s,gg)
_(oJ2B,lK2B)
cs.pop()
_(cI2B,oJ2B)
cs.push("pages/research/index.wxml:text:54:89")
var aL2B=_n('text')
_rz(z,aL2B,'class',178,e,s,gg)
var tM2B=_oz(z,179,e,s,gg)
_(aL2B,tM2B)
cs.pop()
_(cI2B,aL2B)
cs.pop()
_(o61B,cI2B)
cs.push("pages/research/index.wxml:view:55:10")
var eN2B=_n('view')
_rz(z,eN2B,'class',180,e,s,gg)
var bO2B=_oz(z,181,e,s,gg)
_(eN2B,bO2B)
cs.pop()
_(o61B,eN2B)
cs.push("pages/research/index.wxml:canvas:56:10")
var oP2B=_mz(z,'canvas',['bindtouchend',182,'bindtouchstart',1,'catchtouchmove',2,'class',3,'disableScroll',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(o61B,oP2B)
cs.pop()
_(eH1B,o61B)
cs.push("pages/research/index.wxml:view:58:8")
var xQ2B=_n('view')
_rz(z,xQ2B,'class',189,e,s,gg)
cs.push("pages/research/index.wxml:view:59:10")
var oR2B=_n('view')
_rz(z,oR2B,'class',190,e,s,gg)
var fS2B=_oz(z,191,e,s,gg)
_(oR2B,fS2B)
cs.push("pages/research/index.wxml:text:59:42")
var cT2B=_n('text')
_rz(z,cT2B,'class',192,e,s,gg)
var hU2B=_oz(z,193,e,s,gg)
_(cT2B,hU2B)
cs.pop()
_(oR2B,cT2B)
cs.pop()
_(xQ2B,oR2B)
cs.push("pages/research/index.wxml:scroll-view:60:10")
var oV2B=_mz(z,'scroll-view',['class',194,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/research/index.wxml:view:61:12")
var cW2B=_n('view')
_rz(z,cW2B,'class',197,e,s,gg)
cs.push("pages/research/index.wxml:view:61:43")
var oX2B=_n('view')
_rz(z,oX2B,'class',198,e,s,gg)
var lY2B=_oz(z,199,e,s,gg)
_(oX2B,lY2B)
cs.pop()
_(cW2B,oX2B)
var aZ2B=_v()
_(cW2B,aZ2B)
cs.push("pages/research/index.wxml:view:61:75")
var t12B=function(b32B,e22B,o42B,gg){
cs.push("pages/research/index.wxml:view:61:75")
var o62B=_n('view')
_rz(z,o62B,'class',202,b32B,e22B,gg)
var f72B=_oz(z,203,b32B,e22B,gg)
_(o62B,f72B)
cs.pop()
_(o42B,o62B)
return o42B
}
aZ2B.wxXCkey=2
_2z(z,200,t12B,e,s,gg,aZ2B,'item','index','*this')
cs.pop()
cs.pop()
_(oV2B,cW2B)
var c82B=_v()
_(oV2B,c82B)
cs.push("pages/research/index.wxml:view:62:12")
var h92B=function(cA3B,o02B,oB3B,gg){
cs.push("pages/research/index.wxml:view:62:12")
var aD3B=_n('view')
_rz(z,aD3B,'class',206,cA3B,o02B,gg)
cs.push("pages/research/index.wxml:view:62:71")
var tE3B=_n('view')
_rz(z,tE3B,'class',207,cA3B,o02B,gg)
var eF3B=_oz(z,208,cA3B,o02B,gg)
_(tE3B,eF3B)
cs.pop()
_(aD3B,tE3B)
var bG3B=_v()
_(aD3B,bG3B)
cs.push("pages/research/index.wxml:view:62:116")
var oH3B=function(oJ3B,xI3B,fK3B,gg){
cs.push("pages/research/index.wxml:view:62:116")
var hM3B=_mz(z,'view',['class',212,'style',1],[],oJ3B,xI3B,gg)
var oN3B=_oz(z,214,oJ3B,xI3B,gg)
_(hM3B,oN3B)
cs.pop()
_(fK3B,hM3B)
return fK3B
}
bG3B.wxXCkey=2
_2z(z,210,oH3B,cA3B,o02B,gg,bG3B,'v','index','i')
cs.pop()
cs.pop()
_(oB3B,aD3B)
return oB3B
}
c82B.wxXCkey=2
_2z(z,204,h92B,e,s,gg,c82B,'item','index','year')
cs.pop()
cs.pop()
_(xQ2B,oV2B)
cs.push("pages/research/index.wxml:view:64:10")
var cO3B=_n('view')
_rz(z,cO3B,'class',215,e,s,gg)
var oP3B=_oz(z,216,e,s,gg)
_(cO3B,oP3B)
cs.pop()
_(xQ2B,cO3B)
cs.pop()
_(eH1B,xQ2B)
var c51B=_v()
_(eH1B,c51B)
if(_oz(z,217,e,s,gg)){c51B.wxVkey=1
cs.push("pages/research/index.wxml:view:66:8")
cs.push("pages/research/index.wxml:view:66:8")
var lQ3B=_n('view')
_rz(z,lQ3B,'class',218,e,s,gg)
cs.push("pages/research/index.wxml:view:67:10")
var tS3B=_n('view')
_rz(z,tS3B,'class',219,e,s,gg)
var eT3B=_oz(z,220,e,s,gg)
_(tS3B,eT3B)
cs.push("pages/research/index.wxml:text:67:47")
var bU3B=_n('text')
_rz(z,bU3B,'class',221,e,s,gg)
var oV3B=_oz(z,222,e,s,gg)
_(bU3B,oV3B)
cs.pop()
_(tS3B,bU3B)
cs.pop()
_(lQ3B,tS3B)
var xW3B=_v()
_(lQ3B,xW3B)
cs.push("pages/research/index.wxml:block:68:10")
var oX3B=function(cZ3B,fY3B,h13B,gg){
cs.push("pages/research/index.wxml:block:68:10")
var c33B=_v()
_(h13B,c33B)
if(_oz(z,225,cZ3B,fY3B,gg)){c33B.wxVkey=1
cs.push("pages/research/index.wxml:view:68:48")
cs.push("pages/research/index.wxml:view:68:48")
var o43B=_n('view')
_rz(z,o43B,'class',226,cZ3B,fY3B,gg)
cs.push("pages/research/index.wxml:text:68:104")
var l53B=_n('text')
_rz(z,l53B,'class',227,cZ3B,fY3B,gg)
var a63B=_oz(z,228,cZ3B,fY3B,gg)
_(l53B,a63B)
cs.pop()
_(o43B,l53B)
cs.push("pages/research/index.wxml:text:68:141")
var t73B=_n('text')
_rz(z,t73B,'class',229,cZ3B,fY3B,gg)
var e83B=_oz(z,230,cZ3B,fY3B,gg)
_(t73B,e83B)
cs.pop()
_(o43B,t73B)
cs.push("pages/research/index.wxml:text:68:181")
var b93B=_n('text')
_rz(z,b93B,'class',231,cZ3B,fY3B,gg)
var o03B=_oz(z,232,cZ3B,fY3B,gg)
_(b93B,o03B)
cs.pop()
_(o43B,b93B)
cs.pop()
_(c33B,o43B)
cs.pop()
}
c33B.wxXCkey=1
cs.pop()
return h13B
}
xW3B.wxXCkey=2
_2z(z,223,oX3B,e,s,gg,xW3B,'item','index','d')
cs.pop()
var aR3B=_v()
_(lQ3B,aR3B)
if(_oz(z,233,e,s,gg)){aR3B.wxVkey=1
cs.push("pages/research/index.wxml:view:69:10")
cs.push("pages/research/index.wxml:view:69:10")
var xA4B=_mz(z,'view',['bindtap',234,'class',1],[],e,s,gg)
var oB4B=_oz(z,236,e,s,gg)
_(xA4B,oB4B)
cs.pop()
_(aR3B,xA4B)
cs.pop()
}
aR3B.wxXCkey=1
cs.pop()
_(c51B,lQ3B)
cs.pop()
}
c51B.wxXCkey=1
cs.pop()
}
eH1B.wxXCkey=1
cs.pop()
}
else{aXWB.wxVkey=4
cs.push("pages/research/index.wxml:block:73:4")
var fC4B=_v()
_(aXWB,fC4B)
if(_oz(z,237,e,s,gg)){fC4B.wxVkey=1
cs.push("pages/research/index.wxml:view:74:6")
cs.push("pages/research/index.wxml:view:74:6")
var cD4B=_n('view')
_rz(z,cD4B,'class',238,e,s,gg)
cs.push("pages/research/index.wxml:view:75:8")
var oF4B=_n('view')
_rz(z,oF4B,'class',239,e,s,gg)
var cG4B=_oz(z,240,e,s,gg)
_(oF4B,cG4B)
cs.push("pages/research/index.wxml:text:75:45")
var oH4B=_mz(z,'text',['bindtap',241,'class',1,'data-v',2],[],e,s,gg)
var lI4B=_oz(z,244,e,s,gg)
_(oH4B,lI4B)
cs.pop()
_(oF4B,oH4B)
cs.pop()
_(cD4B,oF4B)
var aJ4B=_v()
_(cD4B,aJ4B)
cs.push("pages/research/index.wxml:view:76:8")
var tK4B=function(bM4B,eL4B,oN4B,gg){
cs.push("pages/research/index.wxml:view:76:8")
var oP4B=_n('view')
_rz(z,oP4B,'class',247,bM4B,eL4B,gg)
cs.push("pages/research/index.wxml:text:77:10")
var fQ4B=_n('text')
_rz(z,fQ4B,'class',248,bM4B,eL4B,gg)
var cR4B=_oz(z,249,bM4B,eL4B,gg)
_(fQ4B,cR4B)
cs.pop()
_(oP4B,fQ4B)
cs.push("pages/research/index.wxml:input:78:10")
var hS4B=_mz(z,'input',['bindinput',250,'class',1,'data-v',2,'style',3,'type',4,'value',5],[],bM4B,eL4B,gg)
cs.pop()
_(oP4B,hS4B)
cs.push("pages/research/index.wxml:text:79:10")
var oT4B=_n('text')
_rz(z,oT4B,'class',256,bM4B,eL4B,gg)
var cU4B=_oz(z,257,bM4B,eL4B,gg)
_(oT4B,cU4B)
cs.pop()
_(oP4B,oT4B)
cs.pop()
_(oN4B,oP4B)
return oN4B
}
aJ4B.wxXCkey=2
_2z(z,245,tK4B,e,s,gg,aJ4B,'item','index','key')
cs.pop()
cs.push("pages/research/index.wxml:view:81:8")
var oV4B=_n('view')
_rz(z,oV4B,'class',258,e,s,gg)
var lW4B=_oz(z,259,e,s,gg)
_(oV4B,lW4B)
cs.pop()
_(cD4B,oV4B)
var hE4B=_v()
_(cD4B,hE4B)
if(_oz(z,260,e,s,gg)){hE4B.wxVkey=1
cs.push("pages/research/index.wxml:view:82:8")
cs.push("pages/research/index.wxml:view:82:8")
var aX4B=_n('view')
_rz(z,aX4B,'class',261,e,s,gg)
var tY4B=_oz(z,262,e,s,gg)
_(aX4B,tY4B)
cs.pop()
_(hE4B,aX4B)
cs.pop()
}
cs.push("pages/research/index.wxml:view:83:8")
var eZ4B=_n('view')
_rz(z,eZ4B,'class',263,e,s,gg)
cs.push("pages/research/index.wxml:view:83:34")
var b14B=_mz(z,'view',['bindtap',264,'class',1,'data-v',2],[],e,s,gg)
var o24B=_oz(z,267,e,s,gg)
_(b14B,o24B)
cs.pop()
_(eZ4B,b14B)
cs.push("pages/research/index.wxml:view:84:10")
var x34B=_mz(z,'view',['bindtap',268,'class',1],[],e,s,gg)
var o44B=_oz(z,270,e,s,gg)
_(x34B,o44B)
cs.pop()
_(eZ4B,x34B)
cs.pop()
_(cD4B,eZ4B)
hE4B.wxXCkey=1
cs.pop()
_(fC4B,cD4B)
cs.pop()
}
else{fC4B.wxVkey=2
cs.push("pages/research/index.wxml:view:86:6")
cs.push("pages/research/index.wxml:view:86:6")
var f54B=_n('view')
_rz(z,f54B,'class',271,e,s,gg)
cs.push("pages/research/index.wxml:view:87:8")
var c64B=_n('view')
_rz(z,c64B,'class',272,e,s,gg)
var h74B=_oz(z,273,e,s,gg)
_(c64B,h74B)
cs.push("pages/research/index.wxml:text:87:45")
var o84B=_mz(z,'text',['bindtap',274,'class',1,'data-v',2],[],e,s,gg)
var c94B=_oz(z,277,e,s,gg)
_(o84B,c94B)
cs.pop()
_(c64B,o84B)
cs.pop()
_(f54B,c64B)
var o04B=_v()
_(f54B,o04B)
cs.push("pages/research/index.wxml:view:88:8")
var lA5B=function(tC5B,aB5B,eD5B,gg){
cs.push("pages/research/index.wxml:view:88:8")
var oF5B=_n('view')
_rz(z,oF5B,'class',280,tC5B,aB5B,gg)
cs.push("pages/research/index.wxml:view:88:59")
var xG5B=_n('view')
_rz(z,xG5B,'class',281,tC5B,aB5B,gg)
var oH5B=_oz(z,282,tC5B,aB5B,gg)
_(xG5B,oH5B)
cs.pop()
_(oF5B,xG5B)
cs.push("pages/research/index.wxml:view:88:97")
var fI5B=_n('view')
_rz(z,fI5B,'class',283,tC5B,aB5B,gg)
var cJ5B=_oz(z,284,tC5B,aB5B,gg)
_(fI5B,cJ5B)
cs.pop()
_(oF5B,fI5B)
cs.pop()
_(eD5B,oF5B)
return eD5B
}
_wp('pages/research/index.wxml:view:88:8: wx:key="0" does not look like a valid key name.')
o04B.wxXCkey=2
_2z(z,278,lA5B,e,s,gg,o04B,'item','index','0')
cs.pop()
cs.pop()
_(fC4B,f54B)
cs.pop()
}
cs.push("pages/research/index.wxml:view:90:6")
var hK5B=_n('view')
_rz(z,hK5B,'class',285,e,s,gg)
var oL5B=_oz(z,286,e,s,gg)
_(hK5B,oL5B)
cs.pop()
_(aXWB,hK5B)
fC4B.wxXCkey=1
cs.pop()
}
cs.push("pages/research/index.wxml:view:92:4")
var cM5B=_n('view')
_rz(z,cM5B,'class',287,e,s,gg)
cs.pop()
_(oVWB,cM5B)
lWWB.wxXCkey=1
aXWB.wxXCkey=1
cs.pop()
_(r,oVWB)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_10()
cs.push("pages/settings/index.wxml:view:1:1")
var lO5B=_n('view')
_rz(z,lO5B,'class',0,e,s,gg)
cs.push("pages/settings/index.wxml:view:2:4")
var eR5B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:2:76")
var bS5B=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:3:6")
var oT5B=_n('view')
_rz(z,oT5B,'class',5,e,s,gg)
var xU5B=_oz(z,6,e,s,gg)
_(oT5B,xU5B)
cs.pop()
_(bS5B,oT5B)
cs.push("pages/settings/index.wxml:view:3:41")
var oV5B=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:3:78")
var fW5B=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
cs.pop()
_(oV5B,fW5B)
cs.pop()
_(bS5B,oV5B)
cs.pop()
_(eR5B,bS5B)
cs.pop()
_(lO5B,eR5B)
cs.push("pages/settings/index.wxml:view:5:4")
var cX5B=_n('view')
_rz(z,cX5B,'class',11,e,s,gg)
cs.push("pages/settings/index.wxml:image:6:6")
var hY5B=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(cX5B,hY5B)
cs.push("pages/settings/index.wxml:view:7:6")
var oZ5B=_n('view')
_rz(z,oZ5B,'class',14,e,s,gg)
cs.push("pages/settings/index.wxml:view:7:25")
var c15B=_n('view')
_rz(z,c15B,'class',15,e,s,gg)
var o25B=_oz(z,16,e,s,gg)
_(c15B,o25B)
cs.pop()
_(oZ5B,c15B)
cs.push("pages/settings/index.wxml:view:7:66")
var l35B=_n('view')
_rz(z,l35B,'class',17,e,s,gg)
var a45B=_oz(z,18,e,s,gg)
_(l35B,a45B)
cs.pop()
_(oZ5B,l35B)
cs.pop()
_(cX5B,oZ5B)
cs.push("pages/settings/index.wxml:view:8:6")
var t55B=_mz(z,'view',['bindtap',19,'class',1,'data-v',2],[],e,s,gg)
var e65B=_oz(z,22,e,s,gg)
_(t55B,e65B)
cs.pop()
_(cX5B,t55B)
cs.pop()
_(lO5B,cX5B)
cs.push("pages/settings/index.wxml:view:10:4")
var b75B=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:10:52")
var o85B=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
cs.pop()
_(b75B,o85B)
cs.push("pages/settings/index.wxml:view:10:104")
var x95B=_n('view')
_rz(z,x95B,'class',27,e,s,gg)
var o05B=_oz(z,28,e,s,gg)
_(x95B,o05B)
cs.pop()
_(b75B,x95B)
cs.push("pages/settings/index.wxml:view:10:142")
var fA6B=_n('view')
_rz(z,fA6B,'class',29,e,s,gg)
var cB6B=_oz(z,30,e,s,gg)
_(fA6B,cB6B)
cs.pop()
_(b75B,fA6B)
cs.push("pages/settings/index.wxml:image:10:187")
var hC6B=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
cs.pop()
_(b75B,hC6B)
cs.pop()
_(lO5B,b75B)
cs.push("pages/settings/index.wxml:view:11:4")
var oD6B=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:11:47")
var cE6B=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
cs.pop()
_(oD6B,cE6B)
cs.push("pages/settings/index.wxml:view:11:98")
var oF6B=_n('view')
_rz(z,oF6B,'class',37,e,s,gg)
var lG6B=_oz(z,38,e,s,gg)
_(oF6B,lG6B)
cs.pop()
_(oD6B,oF6B)
cs.push("pages/settings/index.wxml:view:11:136")
var aH6B=_n('view')
_rz(z,aH6B,'class',39,e,s,gg)
var tI6B=_oz(z,40,e,s,gg)
_(aH6B,tI6B)
cs.pop()
_(oD6B,aH6B)
cs.push("pages/settings/index.wxml:image:11:183")
var eJ6B=_mz(z,'image',['class',41,'src',1],[],e,s,gg)
cs.pop()
_(oD6B,eJ6B)
cs.pop()
_(lO5B,oD6B)
cs.push("pages/settings/index.wxml:view:12:4")
var bK6B=_n('view')
_rz(z,bK6B,'class',43,e,s,gg)
cs.push("pages/settings/index.wxml:view:13:6")
var fO6B=_mz(z,'view',['bindtap',44,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:13:44")
var hQ6B=_n('view')
_rz(z,hQ6B,'class',46,e,s,gg)
var oR6B=_oz(z,47,e,s,gg)
_(hQ6B,oR6B)
cs.pop()
_(fO6B,hQ6B)
cs.push("pages/settings/index.wxml:view:13:82")
var cS6B=_n('view')
_rz(z,cS6B,'class',48,e,s,gg)
cs.push("pages/settings/index.wxml:view:13:110")
var oT6B=_n('view')
_rz(z,oT6B,'class',49,e,s,gg)
cs.pop()
_(cS6B,oT6B)
var lU6B=_oz(z,50,e,s,gg)
_(cS6B,lU6B)
cs.pop()
_(fO6B,cS6B)
var cP6B=_v()
_(fO6B,cP6B)
if(_oz(z,51,e,s,gg)){cP6B.wxVkey=1
cs.push("pages/settings/index.wxml:image:13:204")
cs.push("pages/settings/index.wxml:image:13:204")
var aV6B=_mz(z,'image',['class',52,'src',1],[],e,s,gg)
cs.pop()
_(cP6B,aV6B)
cs.pop()
}
cP6B.wxXCkey=1
cs.pop()
_(bK6B,fO6B)
var oL6B=_v()
_(bK6B,oL6B)
if(_oz(z,54,e,s,gg)){oL6B.wxVkey=1
cs.push("pages/settings/index.wxml:view:14:6")
cs.push("pages/settings/index.wxml:view:14:6")
var tW6B=_n('view')
_rz(z,tW6B,'class',55,e,s,gg)
cs.push("pages/settings/index.wxml:view:15:8")
var eX6B=_n('view')
_rz(z,eX6B,'class',56,e,s,gg)
var bY6B=_oz(z,57,e,s,gg)
_(eX6B,bY6B)
cs.pop()
_(tW6B,eX6B)
cs.push("pages/settings/index.wxml:input:15:47")
var oZ6B=_mz(z,'input',['bindinput',58,'class',1,'data-v',2,'maxlength',3,'placeholder',4,'value',5],[],e,s,gg)
cs.pop()
_(tW6B,oZ6B)
cs.push("pages/settings/index.wxml:view:16:8")
var x16B=_n('view')
_rz(z,x16B,'class',64,e,s,gg)
var o26B=_oz(z,65,e,s,gg)
_(x16B,o26B)
cs.pop()
_(tW6B,x16B)
cs.push("pages/settings/index.wxml:input:16:53")
var f36B=_mz(z,'input',['bindinput',66,'class',1,'data-v',2,'maxlength',3,'password',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(tW6B,f36B)
cs.push("pages/settings/index.wxml:view:17:8")
var c46B=_n('view')
_rz(z,c46B,'class',74,e,s,gg)
var h56B=_v()
_(c46B,h56B)
if(_oz(z,75,e,s,gg)){h56B.wxVkey=1
cs.push("pages/settings/index.wxml:view:17:31")
cs.push("pages/settings/index.wxml:view:17:31")
var o66B=_mz(z,'view',['bindtap',76,'class',1],[],e,s,gg)
var c76B=_oz(z,78,e,s,gg)
_(o66B,c76B)
cs.pop()
_(h56B,o66B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:17:100")
var o86B=_mz(z,'view',['bindtap',79,'class',1],[],e,s,gg)
var l96B=_oz(z,81,e,s,gg)
_(o86B,l96B)
cs.pop()
_(c46B,o86B)
h56B.wxXCkey=1
cs.pop()
_(tW6B,c46B)
cs.push("pages/settings/index.wxml:view:18:8")
var a06B=_n('view')
_rz(z,a06B,'class',82,e,s,gg)
var tA7B=_oz(z,83,e,s,gg)
_(a06B,tA7B)
cs.pop()
_(tW6B,a06B)
cs.pop()
_(oL6B,tW6B)
cs.pop()
}
var xM6B=_v()
_(bK6B,xM6B)
if(_oz(z,84,e,s,gg)){xM6B.wxVkey=1
cs.push("pages/settings/index.wxml:view:20:6")
cs.push("pages/settings/index.wxml:view:20:6")
var eB7B=_n('view')
_rz(z,eB7B,'class',85,e,s,gg)
var bC7B=_oz(z,86,e,s,gg)
_(eB7B,bC7B)
cs.pop()
_(xM6B,eB7B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:21:6")
var oD7B=_mz(z,'view',['bindtap',87,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:22:8")
var xE7B=_n('view')
_rz(z,xE7B,'class',89,e,s,gg)
var oF7B=_oz(z,90,e,s,gg)
_(xE7B,oF7B)
cs.pop()
_(oD7B,xE7B)
cs.push("pages/settings/index.wxml:view:22:46")
var fG7B=_n('view')
_rz(z,fG7B,'class',91,e,s,gg)
cs.push("pages/settings/index.wxml:view:22:74")
var cH7B=_n('view')
_rz(z,cH7B,'class',92,e,s,gg)
cs.pop()
_(fG7B,cH7B)
var hI7B=_oz(z,93,e,s,gg)
_(fG7B,hI7B)
cs.pop()
_(oD7B,fG7B)
cs.push("pages/settings/index.wxml:image:22:153")
var oJ7B=_mz(z,'image',['class',94,'src',1],[],e,s,gg)
cs.pop()
_(oD7B,oJ7B)
cs.pop()
_(bK6B,oD7B)
var oN6B=_v()
_(bK6B,oN6B)
if(_oz(z,96,e,s,gg)){oN6B.wxVkey=1
cs.push("pages/settings/index.wxml:view:24:6")
cs.push("pages/settings/index.wxml:view:24:6")
var cK7B=_n('view')
_rz(z,cK7B,'class',97,e,s,gg)
cs.push("pages/settings/index.wxml:view:25:8")
var oL7B=_n('view')
_rz(z,oL7B,'class',98,e,s,gg)
var lM7B=_oz(z,99,e,s,gg)
_(oL7B,lM7B)
cs.pop()
_(cK7B,oL7B)
cs.push("pages/settings/index.wxml:view:26:8")
var aN7B=_n('view')
var tO7B=_oz(z,100,e,s,gg)
_(aN7B,tO7B)
cs.pop()
_(cK7B,aN7B)
cs.push("pages/settings/index.wxml:view:27:8")
var eP7B=_n('view')
var bQ7B=_oz(z,101,e,s,gg)
_(eP7B,bQ7B)
cs.pop()
_(cK7B,eP7B)
cs.push("pages/settings/index.wxml:view:28:8")
var oR7B=_n('view')
var xS7B=_oz(z,102,e,s,gg)
_(oR7B,xS7B)
cs.pop()
_(cK7B,oR7B)
cs.push("pages/settings/index.wxml:view:29:8")
var oT7B=_mz(z,'view',['bindtap',103,'class',1],[],e,s,gg)
var fU7B=_oz(z,105,e,s,gg)
_(oT7B,fU7B)
cs.pop()
_(cK7B,oT7B)
cs.pop()
_(oN6B,cK7B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:31:6")
var cV7B=_n('view')
_rz(z,cV7B,'class',106,e,s,gg)
var hW7B=_oz(z,107,e,s,gg)
_(cV7B,hW7B)
cs.pop()
_(bK6B,cV7B)
oL6B.wxXCkey=1
xM6B.wxXCkey=1
oN6B.wxXCkey=1
cs.pop()
_(lO5B,bK6B)
cs.push("pages/settings/index.wxml:view:33:4")
var oX7B=_n('view')
_rz(z,oX7B,'class',108,e,s,gg)
cs.push("pages/settings/index.wxml:view:34:6")
var cY7B=_n('view')
_rz(z,cY7B,'class',109,e,s,gg)
cs.push("pages/settings/index.wxml:view:34:27")
var oZ7B=_n('view')
_rz(z,oZ7B,'class',110,e,s,gg)
var l17B=_oz(z,111,e,s,gg)
_(oZ7B,l17B)
cs.pop()
_(cY7B,oZ7B)
cs.push("pages/settings/index.wxml:view:34:65")
var a27B=_n('view')
_rz(z,a27B,'class',112,e,s,gg)
cs.push("pages/settings/index.wxml:view:34:83")
var t37B=_mz(z,'view',['bindtap',113,'class',1,'data-v',2],[],e,s,gg)
var e47B=_oz(z,116,e,s,gg)
_(t37B,e47B)
cs.pop()
_(a27B,t37B)
cs.push("pages/settings/index.wxml:view:34:170")
var b57B=_mz(z,'view',['bindtap',117,'class',1,'data-v',2],[],e,s,gg)
var o67B=_oz(z,120,e,s,gg)
_(b57B,o67B)
cs.pop()
_(a27B,b57B)
cs.pop()
_(cY7B,a27B)
cs.pop()
_(oX7B,cY7B)
cs.pop()
_(lO5B,oX7B)
var aP5B=_v()
_(lO5B,aP5B)
if(_oz(z,121,e,s,gg)){aP5B.wxVkey=1
cs.push("pages/settings/index.wxml:view:36:4")
cs.push("pages/settings/index.wxml:view:36:4")
var x77B=_n('view')
_rz(z,x77B,'class',122,e,s,gg)
cs.push("pages/settings/index.wxml:view:37:6")
var f97B=_n('view')
_rz(z,f97B,'class',123,e,s,gg)
var c07B=_oz(z,124,e,s,gg)
_(f97B,c07B)
cs.push("pages/settings/index.wxml:text:37:38")
var hA8B=_n('text')
_rz(z,hA8B,'class',125,e,s,gg)
var oB8B=_oz(z,126,e,s,gg)
_(hA8B,oB8B)
cs.pop()
_(f97B,hA8B)
cs.pop()
_(x77B,f97B)
cs.push("pages/settings/index.wxml:view:38:6")
var cC8B=_n('view')
_rz(z,cC8B,'class',127,e,s,gg)
var oD8B=_v()
_(cC8B,oD8B)
cs.push("pages/settings/index.wxml:view:38:36")
var lE8B=function(tG8B,aF8B,eH8B,gg){
cs.push("pages/settings/index.wxml:view:38:36")
var oJ8B=_n('view')
_rz(z,oJ8B,'class',130,tG8B,aF8B,gg)
cs.push("pages/settings/index.wxml:view:38:91")
var xK8B=_n('view')
_rz(z,xK8B,'class',131,tG8B,aF8B,gg)
var oL8B=_oz(z,132,tG8B,aF8B,gg)
_(xK8B,oL8B)
cs.pop()
_(oJ8B,xK8B)
cs.push("pages/settings/index.wxml:view:38:131")
var fM8B=_n('view')
_rz(z,fM8B,'class',133,tG8B,aF8B,gg)
var cN8B=_oz(z,134,tG8B,aF8B,gg)
_(fM8B,cN8B)
cs.pop()
_(oJ8B,fM8B)
cs.pop()
_(eH8B,oJ8B)
return eH8B
}
_wp('pages/settings/index.wxml:view:38:36: wx:key="1" does not look like a valid key name.')
oD8B.wxXCkey=2
_2z(z,128,lE8B,e,s,gg,oD8B,'item','index','1')
cs.pop()
cs.pop()
_(x77B,cC8B)
cs.push("pages/settings/index.wxml:view:39:6")
var hO8B=_n('view')
_rz(z,hO8B,'class',135,e,s,gg)
cs.push("pages/settings/index.wxml:view:39:33")
var oP8B=_mz(z,'view',['bindtap',136,'class',1,'data-v',2],[],e,s,gg)
var cQ8B=_oz(z,139,e,s,gg)
_(oP8B,cQ8B)
cs.pop()
_(hO8B,oP8B)
cs.push("pages/settings/index.wxml:view:39:151")
var oR8B=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],e,s,gg)
var lS8B=_oz(z,143,e,s,gg)
_(oR8B,lS8B)
cs.pop()
_(hO8B,oR8B)
cs.pop()
_(x77B,hO8B)
var aT8B=_v()
_(x77B,aT8B)
cs.push("pages/settings/index.wxml:view:40:6")
var tU8B=function(bW8B,eV8B,oX8B,gg){
cs.push("pages/settings/index.wxml:view:40:6")
var oZ8B=_n('view')
_rz(z,oZ8B,'class',146,bW8B,eV8B,gg)
cs.push("pages/settings/index.wxml:view:40:55")
var h38B=_n('view')
_rz(z,h38B,'class',147,bW8B,eV8B,gg)
cs.push("pages/settings/index.wxml:text:40:83")
var o48B=_n('text')
var c58B=_oz(z,148,bW8B,eV8B,gg)
_(o48B,c58B)
cs.pop()
_(h38B,o48B)
cs.push("pages/settings/index.wxml:text:40:130")
var o68B=_n('text')
_rz(z,o68B,'class',149,bW8B,eV8B,gg)
var l78B=_oz(z,150,bW8B,eV8B,gg)
_(o68B,l78B)
cs.pop()
_(h38B,o68B)
cs.pop()
_(oZ8B,h38B)
var f18B=_v()
_(oZ8B,f18B)
if(_oz(z,151,bW8B,eV8B,gg)){f18B.wxVkey=1
cs.push("pages/settings/index.wxml:view:40:182")
cs.push("pages/settings/index.wxml:view:40:182")
var a88B=_n('view')
_rz(z,a88B,'class',152,bW8B,eV8B,gg)
var t98B=_oz(z,153,bW8B,eV8B,gg)
_(a88B,t98B)
cs.pop()
_(f18B,a88B)
cs.pop()
}
var c28B=_v()
_(oZ8B,c28B)
if(_oz(z,154,bW8B,eV8B,gg)){c28B.wxVkey=1
cs.push("pages/settings/index.wxml:view:40:243")
cs.push("pages/settings/index.wxml:view:40:243")
var e08B=_n('view')
_rz(z,e08B,'class',155,bW8B,eV8B,gg)
var bA9B=_oz(z,156,bW8B,eV8B,gg)
_(e08B,bA9B)
cs.pop()
_(c28B,e08B)
cs.pop()
}
f18B.wxXCkey=1
c28B.wxXCkey=1
cs.pop()
_(oX8B,oZ8B)
return oX8B
}
aT8B.wxXCkey=2
_2z(z,144,tU8B,e,s,gg,aT8B,'item','index','id')
cs.pop()
var oB9B=_v()
_(x77B,oB9B)
cs.push("pages/settings/index.wxml:view:41:6")
var xC9B=function(fE9B,oD9B,cF9B,gg){
cs.push("pages/settings/index.wxml:view:41:6")
var oH9B=_n('view')
_rz(z,oH9B,'class',159,fE9B,oD9B,gg)
var cI9B=_oz(z,160,fE9B,oD9B,gg)
_(oH9B,cI9B)
cs.pop()
_(cF9B,oH9B)
return cF9B
}
oB9B.wxXCkey=2
_2z(z,157,xC9B,e,s,gg,oB9B,'item','index','*this')
cs.pop()
cs.push("pages/settings/index.wxml:view:42:6")
var oJ9B=_mz(z,'view',['bindtap',161,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:text:42:42")
var lK9B=_n('text')
var aL9B=_oz(z,163,e,s,gg)
_(lK9B,aL9B)
cs.pop()
_(oJ9B,lK9B)
cs.push("pages/settings/index.wxml:image:42:67")
var tM9B=_mz(z,'image',['class',164,'src',1],[],e,s,gg)
cs.pop()
_(oJ9B,tM9B)
cs.pop()
_(x77B,oJ9B)
var o87B=_v()
_(x77B,o87B)
if(_oz(z,166,e,s,gg)){o87B.wxVkey=1
cs.push("pages/settings/index.wxml:view:43:6")
cs.push("pages/settings/index.wxml:view:43:6")
var eN9B=_n('view')
_rz(z,eN9B,'class',167,e,s,gg)
cs.push("pages/settings/index.wxml:view:43:49")
var bO9B=_n('view')
_rz(z,bO9B,'class',168,e,s,gg)
var oP9B=_oz(z,169,e,s,gg)
_(bO9B,oP9B)
cs.pop()
_(eN9B,bO9B)
var xQ9B=_v()
_(eN9B,xQ9B)
cs.push("pages/settings/index.wxml:view:43:86")
var oR9B=function(cT9B,fS9B,hU9B,gg){
cs.push("pages/settings/index.wxml:view:43:86")
var cW9B=_n('view')
var oX9B=_oz(z,172,cT9B,fS9B,gg)
_(cW9B,oX9B)
cs.pop()
_(hU9B,cW9B)
return hU9B
}
xQ9B.wxXCkey=2
_2z(z,170,oR9B,e,s,gg,xQ9B,'item','index','index')
cs.pop()
cs.pop()
_(o87B,eN9B)
cs.pop()
}
o87B.wxXCkey=1
cs.pop()
_(aP5B,x77B)
cs.pop()
}
var tQ5B=_v()
_(lO5B,tQ5B)
if(_oz(z,173,e,s,gg)){tQ5B.wxVkey=1
cs.push("pages/settings/index.wxml:view:45:4")
cs.push("pages/settings/index.wxml:view:45:4")
var lY9B=_n('view')
_rz(z,lY9B,'class',174,e,s,gg)
cs.push("pages/settings/index.wxml:view:46:6")
var aZ9B=_n('view')
_rz(z,aZ9B,'class',175,e,s,gg)
var t19B=_oz(z,176,e,s,gg)
_(aZ9B,t19B)
cs.push("pages/settings/index.wxml:text:46:43")
var e29B=_n('text')
_rz(z,e29B,'class',177,e,s,gg)
var b39B=_oz(z,178,e,s,gg)
_(e29B,b39B)
cs.pop()
_(aZ9B,e29B)
cs.pop()
_(lY9B,aZ9B)
var o49B=_v()
_(lY9B,o49B)
cs.push("pages/settings/index.wxml:view:47:6")
var x59B=function(f79B,o69B,c89B,gg){
cs.push("pages/settings/index.wxml:view:47:6")
var o09B=_n('view')
_rz(z,o09B,'class',181,f79B,o69B,gg)
cs.push("pages/settings/index.wxml:view:47:55")
var cA0B=_n('view')
_rz(z,cA0B,'class',182,f79B,o69B,gg)
var oB0B=_oz(z,183,f79B,o69B,gg)
_(cA0B,oB0B)
cs.pop()
_(o09B,cA0B)
cs.push("pages/settings/index.wxml:view:47:99")
var lC0B=_n('view')
_rz(z,lC0B,'class',184,f79B,o69B,gg)
var aD0B=_oz(z,185,f79B,o69B,gg)
_(lC0B,aD0B)
cs.pop()
_(o09B,lC0B)
cs.push("pages/settings/index.wxml:view:47:137")
var tE0B=_n('view')
_rz(z,tE0B,'class',186,f79B,o69B,gg)
var eF0B=_oz(z,187,f79B,o69B,gg)
_(tE0B,eF0B)
cs.pop()
_(o09B,tE0B)
cs.pop()
_(c89B,o09B)
return c89B
}
o49B.wxXCkey=2
_2z(z,179,x59B,e,s,gg,o49B,'item','index','id')
cs.pop()
cs.pop()
_(tQ5B,lY9B)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:49:4")
var bG0B=_mz(z,'view',['bindtap',188,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:49:63")
var oH0B=_n('view')
_rz(z,oH0B,'class',191,e,s,gg)
var xI0B=_oz(z,192,e,s,gg)
_(oH0B,xI0B)
cs.pop()
_(bG0B,oH0B)
cs.push("pages/settings/index.wxml:view:49:107")
var oJ0B=_n('view')
_rz(z,oJ0B,'class',193,e,s,gg)
var fK0B=_oz(z,194,e,s,gg)
_(oJ0B,fK0B)
cs.pop()
_(bG0B,oJ0B)
cs.pop()
_(lO5B,bG0B)
cs.push("pages/settings/index.wxml:view:50:4")
var cL0B=_n('view')
_rz(z,cL0B,'class',195,e,s,gg)
var hM0B=_oz(z,196,e,s,gg)
_(cL0B,hM0B)
cs.pop()
_(lO5B,cL0B)
cs.push("pages/settings/index.wxml:view:51:4")
var oN0B=_n('view')
_rz(z,oN0B,'class',197,e,s,gg)
cs.pop()
_(lO5B,oN0B)
aP5B.wxXCkey=1
tQ5B.wxXCkey=1
cs.pop()
_(r,lO5B)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_11()
cs.push("pages/watch/index.wxml:view:1:1")
var oP0B=_n('view')
_rz(z,oP0B,'class',0,e,s,gg)
cs.push("pages/watch/index.wxml:view:2:4")
var aR0B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:2:76")
var tS0B=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:3:6")
var eT0B=_n('view')
_rz(z,eT0B,'class',5,e,s,gg)
var bU0B=_oz(z,6,e,s,gg)
_(eT0B,bU0B)
cs.pop()
_(tS0B,eT0B)
cs.push("pages/watch/index.wxml:view:3:36")
var oV0B=_n('view')
_rz(z,oV0B,'class',7,e,s,gg)
cs.pop()
_(tS0B,oV0B)
cs.push("pages/watch/index.wxml:view:4:6")
var xW0B=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var oX0B=_oz(z,10,e,s,gg)
_(xW0B,oX0B)
cs.pop()
_(tS0B,xW0B)
cs.push("pages/watch/index.wxml:view:5:6")
var fY0B=_mz(z,'view',['ariaLabel',11,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:5:68")
var cZ0B=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
cs.pop()
_(fY0B,cZ0B)
cs.pop()
_(tS0B,fY0B)
cs.push("pages/watch/index.wxml:view:6:6")
var h10B=_mz(z,'view',['ariaLabel',16,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:6:72")
var o20B=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
cs.pop()
_(h10B,o20B)
cs.pop()
_(tS0B,h10B)
cs.pop()
_(aR0B,tS0B)
cs.pop()
_(oP0B,aR0B)
var lQ0B=_v()
_(oP0B,lQ0B)
if(_oz(z,21,e,s,gg)){lQ0B.wxVkey=1
cs.push("pages/watch/index.wxml:view:8:4")
cs.push("pages/watch/index.wxml:view:8:4")
var c30B=_n('view')
_rz(z,c30B,'class',22,e,s,gg)
var o40B=_oz(z,23,e,s,gg)
_(c30B,o40B)
cs.pop()
_(lQ0B,c30B)
cs.pop()
}
else if(_oz(z,24,e,s,gg)){lQ0B.wxVkey=2
cs.push("pages/watch/index.wxml:view:9:4")
cs.push("pages/watch/index.wxml:view:9:4")
var l50B=_n('view')
_rz(z,l50B,'class',25,e,s,gg)
cs.push("pages/watch/index.wxml:view:9:44")
var a60B=_n('view')
_rz(z,a60B,'class',26,e,s,gg)
var t70B=_oz(z,27,e,s,gg)
_(a60B,t70B)
cs.pop()
_(l50B,a60B)
cs.push("pages/watch/index.wxml:view:9:96")
var e80B=_n('view')
var b90B=_oz(z,28,e,s,gg)
_(e80B,b90B)
cs.pop()
_(l50B,e80B)
cs.push("pages/watch/index.wxml:view:10:6")
var o00B=_n('view')
_rz(z,o00B,'class',29,e,s,gg)
cs.push("pages/watch/index.wxml:view:10:36")
var xAAC=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var oBAC=_oz(z,32,e,s,gg)
_(xAAC,oBAC)
cs.pop()
_(o00B,xAAC)
cs.push("pages/watch/index.wxml:view:10:93")
var fCAC=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
var cDAC=_oz(z,35,e,s,gg)
_(fCAC,cDAC)
cs.pop()
_(o00B,fCAC)
cs.pop()
_(l50B,o00B)
cs.pop()
_(lQ0B,l50B)
cs.pop()
}
else{lQ0B.wxVkey=3
cs.push("pages/watch/index.wxml:block:11:4")
cs.push("pages/watch/index.wxml:scroll-view:12:6")
var cGAC=_mz(z,'scroll-view',['class',36,'enhanced',1,'scrollX',2,'showScrollbar',3],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:13:8")
var oHAC=_n('view')
_rz(z,oHAC,'class',40,e,s,gg)
var lIAC=_v()
_(oHAC,lIAC)
cs.push("pages/watch/index.wxml:view:13:27")
var aJAC=function(eLAC,tKAC,bMAC,gg){
cs.push("pages/watch/index.wxml:view:13:27")
var xOAC=_mz(z,'view',['bindtap',43,'class',1,'data-v',2],[],eLAC,tKAC,gg)
var oPAC=_oz(z,46,eLAC,tKAC,gg)
_(xOAC,oPAC)
cs.pop()
_(bMAC,xOAC)
return bMAC
}
lIAC.wxXCkey=2
_2z(z,41,aJAC,e,s,gg,lIAC,'item','index','id')
cs.pop()
cs.pop()
_(cGAC,oHAC)
cs.pop()
_(lQ0B,cGAC)
var hEAC=_v()
_(lQ0B,hEAC)
if(_oz(z,47,e,s,gg)){hEAC.wxVkey=1
cs.push("pages/watch/index.wxml:view:15:6")
cs.push("pages/watch/index.wxml:view:15:6")
var fQAC=_mz(z,'view',['bindtap',48,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:text:15:78")
var cRAC=_n('text')
var hSAC=_oz(z,50,e,s,gg)
_(cRAC,hSAC)
cs.pop()
_(fQAC,cRAC)
cs.push("pages/watch/index.wxml:text:15:118")
var oTAC=_n('text')
_rz(z,oTAC,'class',51,e,s,gg)
var cUAC=_oz(z,52,e,s,gg)
_(oTAC,cUAC)
cs.pop()
_(fQAC,oTAC)
cs.pop()
_(hEAC,fQAC)
cs.pop()
}
var oFAC=_v()
_(lQ0B,oFAC)
if(_oz(z,53,e,s,gg)){oFAC.wxVkey=1
cs.push("pages/watch/index.wxml:view:16:6")
cs.push("pages/watch/index.wxml:view:16:6")
var oVAC=_n('view')
_rz(z,oVAC,'class',54,e,s,gg)
var lWAC=_v()
_(oVAC,lWAC)
cs.push("pages/watch/index.wxml:view:17:8")
var aXAC=function(eZAC,tYAC,b1AC,gg){
cs.push("pages/watch/index.wxml:view:17:8")
var x3AC=_mz(z,'view',['bindtap',57,'class',1,'data-v',2],[],eZAC,tYAC,gg)
cs.push("pages/watch/index.wxml:view:18:10")
var o4AC=_n('view')
_rz(z,o4AC,'class',60,eZAC,tYAC,gg)
var f5AC=_oz(z,61,eZAC,tYAC,gg)
_(o4AC,f5AC)
cs.pop()
_(x3AC,o4AC)
cs.push("pages/watch/index.wxml:view:19:10")
var c6AC=_n('view')
_rz(z,c6AC,'class',62,eZAC,tYAC,gg)
var h7AC=_oz(z,63,eZAC,tYAC,gg)
_(c6AC,h7AC)
cs.pop()
_(x3AC,c6AC)
cs.push("pages/watch/index.wxml:view:20:10")
var o8AC=_n('view')
_rz(z,o8AC,'class',64,eZAC,tYAC,gg)
var c9AC=_oz(z,65,eZAC,tYAC,gg)
_(o8AC,c9AC)
cs.pop()
_(x3AC,o8AC)
cs.pop()
_(b1AC,x3AC)
return b1AC
}
lWAC.wxXCkey=2
_2z(z,55,aXAC,e,s,gg,lWAC,'item','index','symbol')
cs.pop()
cs.pop()
_(oFAC,oVAC)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:23:6")
var o0AC=_mz(z,'view',['bindtap',66,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:24:8")
var lABC=_n('view')
_rz(z,lABC,'class',68,e,s,gg)
cs.push("pages/watch/index.wxml:view:24:30")
var aBBC=_n('view')
_rz(z,aBBC,'class',69,e,s,gg)
cs.pop()
_(lABC,aBBC)
var tCBC=_oz(z,70,e,s,gg)
_(lABC,tCBC)
cs.pop()
_(o0AC,lABC)
cs.push("pages/watch/index.wxml:view:25:8")
var eDBC=_n('view')
_rz(z,eDBC,'class',71,e,s,gg)
var bEBC=_oz(z,72,e,s,gg)
_(eDBC,bEBC)
cs.push("pages/watch/index.wxml:image:25:99")
var oFBC=_mz(z,'image',['class',73,'src',1],[],e,s,gg)
cs.pop()
_(eDBC,oFBC)
cs.pop()
_(o0AC,eDBC)
cs.pop()
_(lQ0B,o0AC)
cs.push("pages/watch/index.wxml:view:27:6")
var xGBC=_n('view')
_rz(z,xGBC,'class',75,e,s,gg)
cs.push("pages/watch/index.wxml:view:28:8")
var fIBC=_n('view')
_rz(z,fIBC,'class',76,e,s,gg)
cs.push("pages/watch/index.wxml:view:28:36")
var cJBC=_n('view')
_rz(z,cJBC,'class',77,e,s,gg)
var hKBC=_oz(z,78,e,s,gg)
_(cJBC,hKBC)
cs.push("pages/watch/index.wxml:text:28:74")
var oLBC=_n('text')
_rz(z,oLBC,'class',79,e,s,gg)
var cMBC=_oz(z,80,e,s,gg)
_(oLBC,cMBC)
cs.pop()
_(cJBC,oLBC)
cs.pop()
_(fIBC,cJBC)
cs.push("pages/watch/index.wxml:view:29:10")
var oNBC=_n('view')
_rz(z,oNBC,'class',81,e,s,gg)
var lOBC=_oz(z,82,e,s,gg)
_(oNBC,lOBC)
cs.pop()
_(fIBC,oNBC)
cs.push("pages/watch/index.wxml:view:30:10")
var aPBC=_mz(z,'view',['bindtap',83,'class',1],[],e,s,gg)
var tQBC=_oz(z,85,e,s,gg)
_(aPBC,tQBC)
cs.pop()
_(fIBC,aPBC)
cs.push("pages/watch/index.wxml:view:31:10")
var eRBC=_mz(z,'view',['bindtap',86,'class',1],[],e,s,gg)
var bSBC=_oz(z,88,e,s,gg)
_(eRBC,bSBC)
cs.push("pages/watch/index.wxml:text:31:57")
var oTBC=_n('text')
_rz(z,oTBC,'class',89,e,s,gg)
var xUBC=_oz(z,90,e,s,gg)
_(oTBC,xUBC)
cs.pop()
_(eRBC,oTBC)
cs.pop()
_(fIBC,eRBC)
cs.pop()
_(xGBC,fIBC)
var oVBC=_v()
_(xGBC,oVBC)
cs.push("pages/watch/index.wxml:view:32:8")
var fWBC=function(hYBC,cXBC,oZBC,gg){
cs.push("pages/watch/index.wxml:view:32:8")
var o2BC=_mz(z,'view',['bindlongpress',93,'bindtap',1,'class',2,'data-v',3],[],hYBC,cXBC,gg)
cs.push("pages/watch/index.wxml:view:33:10")
var l3BC=_n('view')
_rz(z,l3BC,'class',97,hYBC,cXBC,gg)
cs.push("pages/watch/index.wxml:view:33:32")
var a4BC=_n('view')
_rz(z,a4BC,'class',98,hYBC,cXBC,gg)
var t5BC=_oz(z,99,hYBC,cXBC,gg)
_(a4BC,t5BC)
cs.pop()
_(l3BC,a4BC)
cs.push("pages/watch/index.wxml:view:34:12")
var e6BC=_n('view')
_rz(z,e6BC,'class',100,hYBC,cXBC,gg)
cs.push("pages/watch/index.wxml:text:34:33")
var x9BC=_n('text')
_rz(z,x9BC,'class',101,hYBC,cXBC,gg)
var o0BC=_oz(z,102,hYBC,cXBC,gg)
_(x9BC,o0BC)
cs.pop()
_(e6BC,x9BC)
cs.push("pages/watch/index.wxml:text:34:90")
var fACC=_n('text')
_rz(z,fACC,'class',103,hYBC,cXBC,gg)
var cBCC=_oz(z,104,hYBC,cXBC,gg)
_(fACC,cBCC)
cs.pop()
_(e6BC,fACC)
var b7BC=_v()
_(e6BC,b7BC)
if(_oz(z,105,hYBC,cXBC,gg)){b7BC.wxVkey=1
cs.push("pages/watch/index.wxml:image:35:12")
cs.push("pages/watch/index.wxml:image:35:12")
var hCCC=_mz(z,'image',['class',106,'src',1],[],hYBC,cXBC,gg)
cs.pop()
_(b7BC,hCCC)
cs.pop()
}
var o8BC=_v()
_(e6BC,o8BC)
if(_oz(z,108,hYBC,cXBC,gg)){o8BC.wxVkey=1
cs.push("pages/watch/index.wxml:view:35:82")
cs.push("pages/watch/index.wxml:view:35:82")
var oDCC=_n('view')
_rz(z,oDCC,'class',109,hYBC,cXBC,gg)
cs.pop()
_(o8BC,oDCC)
cs.pop()
}
b7BC.wxXCkey=1
o8BC.wxXCkey=1
cs.pop()
_(l3BC,e6BC)
cs.pop()
_(o2BC,l3BC)
cs.push("pages/watch/index.wxml:view:36:10")
var cECC=_n('view')
_rz(z,cECC,'class',110,hYBC,cXBC,gg)
cs.push("pages/watch/index.wxml:view:36:40")
var oFCC=_n('view')
_rz(z,oFCC,'class',111,hYBC,cXBC,gg)
cs.push("pages/watch/index.wxml:view:36:79")
var lGCC=_n('view')
_rz(z,lGCC,'class',112,hYBC,cXBC,gg)
cs.pop()
_(oFCC,lGCC)
var aHCC=_v()
_(oFCC,aHCC)
cs.push("pages/watch/index.wxml:view:36:105")
var tICC=function(bKCC,eJCC,oLCC,gg){
cs.push("pages/watch/index.wxml:view:36:105")
var oNCC=_mz(z,'view',['class',116,'style',1],[],bKCC,eJCC,gg)
cs.pop()
_(oLCC,oNCC)
return oLCC
}
aHCC.wxXCkey=2
_2z(z,114,tICC,hYBC,cXBC,gg,aHCC,'seg','index','*this')
cs.pop()
cs.pop()
_(cECC,oFCC)
cs.pop()
_(o2BC,cECC)
cs.push("pages/watch/index.wxml:view:37:10")
var fOCC=_n('view')
_rz(z,fOCC,'class',118,hYBC,cXBC,gg)
var cPCC=_oz(z,119,hYBC,cXBC,gg)
_(fOCC,cPCC)
cs.pop()
_(o2BC,fOCC)
cs.push("pages/watch/index.wxml:view:38:10")
var hQCC=_n('view')
_rz(z,hQCC,'class',120,hYBC,cXBC,gg)
cs.push("pages/watch/index.wxml:view:38:32")
var oRCC=_n('view')
_rz(z,oRCC,'class',121,hYBC,cXBC,gg)
var cSCC=_oz(z,122,hYBC,cXBC,gg)
_(oRCC,cSCC)
cs.pop()
_(hQCC,oRCC)
cs.pop()
_(o2BC,hQCC)
cs.pop()
_(oZBC,o2BC)
return oZBC
}
oVBC.wxXCkey=2
_2z(z,91,fWBC,e,s,gg,oVBC,'item','index','symbol')
cs.pop()
var oHBC=_v()
_(xGBC,oHBC)
if(_oz(z,123,e,s,gg)){oHBC.wxVkey=1
cs.push("pages/watch/index.wxml:view:40:8")
cs.push("pages/watch/index.wxml:view:40:8")
var oTCC=_n('view')
_rz(z,oTCC,'class',124,e,s,gg)
var lUCC=_oz(z,125,e,s,gg)
_(oTCC,lUCC)
cs.pop()
_(oHBC,oTCC)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:41:8")
var aVCC=_mz(z,'view',['bindtap',126,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:41:64")
var tWCC=_mz(z,'image',['class',128,'src',1],[],e,s,gg)
cs.pop()
_(aVCC,tWCC)
var eXCC=_oz(z,130,e,s,gg)
_(aVCC,eXCC)
cs.pop()
_(xGBC,aVCC)
oHBC.wxXCkey=1
cs.pop()
_(lQ0B,xGBC)
cs.push("pages/watch/index.wxml:view:43:6")
var bYCC=_n('view')
_rz(z,bYCC,'class',131,e,s,gg)
var oZCC=_oz(z,132,e,s,gg)
_(bYCC,oZCC)
cs.pop()
_(lQ0B,bYCC)
cs.push("pages/watch/index.wxml:view:44:6")
var x1CC=_n('view')
_rz(z,x1CC,'class',133,e,s,gg)
cs.pop()
_(lQ0B,x1CC)
hEAC.wxXCkey=1
oFAC.wxXCkey=1
cs.pop()
}
lQ0B.wxXCkey=1
cs.pop()
_(r,oP0B)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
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