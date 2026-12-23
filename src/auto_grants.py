"""Authorizations have an explicit preview, generation fence and server acknowledgement."""
from . import practice as desk, practice_sync as sync, practice_auto as auto
from . import lab_store as store, order_bookkeeping as orders, strategy_catalog as catalog
from .lab_store import LabError, check_fields

OPS={"autoPreview","autoApply","autoStop","autoStatus"}


def impact(db,dm,quotes,a,cfg,spec,marks):
    from .strategy_model import eligible
    check_fields(spec,("choice","policy"))
    policy=spec["policy"]
    if policy not in orders.POLICIES:
        raise LabError("请确认接管方式。",field="policy")
    doc=catalog.resolve(db,dm,spec["choice"])
    r=doc["rules"]
    mode=r["template"]
    allowed=[s for s in doc["pool"]["members"] if eligible(mode,marks.get(s))]
    if not allowed:
        raise LabError(doc["pool"].get("error","当前池没有适用的证券或行情，请检查市场和类型。"),field="pool")
    if r["allocate"]["method"]=="template" and mode in ("stocks","mixed") and r["allocate"]["top"]>2:
        raise LabError("个股模板最多两席，多席请改用等权或反波动率。",field="allocate.top")
    if not (0<r["allocate"]["stocksBp"]<10000) and mode=="mixed":
        raise LabError("股基混合的两部分预算均须大于零。",field="allocate.stocksBp")
    if "premium" in store.dump(r["where"]) and not any(marks[s].get("premium") for s in allowed):
        raise LabError("溢价条件需要含有 QDII 的标的池。",field="where")
    old=orders.open_orders(db)
    hits=[o for o in old if o["symbol"] in set(allowed)|a["holdings"].keys()]
    return dict(choice=spec["choice"],strategyId=doc["strategyId"],version=doc["version"],name=doc["name"],
        policy=policy,policyName=orders.POLICIES[policy],mode=mode,schedule=r["schedule"],exit=r["exit"],
        accountRev=a["revision"],epoch=cfg["epoch"],pool=doc["pool"],valid=len(allowed),funds=orders.money(a),
        scope="all",positions=len(a["holdings"]),conflicts=[
            dict(orderId=o["orderId"],symbol=o["symbol"],side=o["side"],remaining=o["remaining"]/1000,
                 reservedUsdMicros=o["frozenMicros"],frozenQty=o["frozenQty"]) for o in hits],
        potentialReleaseMicros=sum(o["frozenMicros"] for o in hits) if policy!="manual_first" else 0,
        warning={"manual_first":"保留手动挂单，可能无法完全退出。",
                 "risk_first":"仅强制风控可撤冲突余单，日常调仓暂缓。",
                 "auto_manage":"允许量化撤销冲突手动余单，按目标调仓。"}[policy],
        snapshot=sync.version(dm,a,sync.premiums(db),quotes.source(dm)),automatic=True)


def stop(db,a,cfg,origin):
    if cfg["enabled"]:
        orders.release(db,a,"account","自动授权关闭",automatic=True)
        a["autoEpoch"]=a.get("autoEpoch",0)+1
        cfg.update(enabled=False,phase="off",owner="",epoch=a["autoEpoch"],retry=0,until=0,operator=origin)
        auto._event(cfg,"关闭自动交易","已停止自动下单，保留手动委托与现有持仓",origin=origin)
        if sync.read(db,"stream") is not None:
            from .practice_live import reset_stream
            reset_stream(db,cfg)
        sync.put(db,auto.KEY,cfg)
        desk.save(db,a)
    return dict(auto=auto.status(db),acknowledged=True)


def request(dm,quotes,op,args,origin):
    marks=quotes.book(dm)[0] if op in ("autoPreview","autoApply") else {}
    with sync.store(dm,writing=op!="autoStatus") as db:
        if op=="autoStatus":
            check_fields(args)
            return dict(auto=auto.status(db))
        a=sync.account(db)
        if not a:
            raise LabError("请先领取模拟资金。","NOT_FUNDED")
        cfg=auto._state(db)
        if op=="autoPreview":
            info=impact(db,dm,quotes,a,cfg,args,marks)
            return dict(info,**store.preview(db,"account","grant",dict(spec=args,hash=store.digest(info))))
        rid=args.pop("requestId",None)
        def apply():
            if op=="autoStop":
                check_fields(args)
                return stop(db,a,cfg,origin)
            check_fields(args,("previewId",))
            token=store.take_preview(db,"account","grant",args["previewId"])
            info=impact(db,dm,quotes,a,cfg,token["spec"],marks)
            if token["hash"]!=store.digest(info):
                raise LabError("待授权版本、名单、委托或资金已改变，请重新预览。","STALE_REV")
            mode=info["mode"]
            schedule=info["schedule"]
            choice=sync.selection(a)
            desk.set_selection(a,mode,"all",choice["version"])
            a["autoEpoch"]=a.get("autoEpoch",0)+1
            orders.release(db,a,"account","授权切换",automatic=True)
            cfg.update(enabled=True,mode=mode,owner="",until=0,retry=0,operator=origin,
                settings=auto._settings(dm,mode),epoch=a["autoEpoch"],phase="ready",**schedule,
                choice=info["choice"],policy=info["policy"],title=info["name"],poolId=info["pool"]["poolId"],
                strategyId=info["strategyId"],version=info["version"],
                protection={k:info["exit"][k] for k in auto.DEFAULT_PROTECTION})
            auto._event(cfg,"确认自动授权","等待富途 OpenD 实时报价" if auto.is_live(cfg) else "等待核对最新收盘",
                        origin=origin,notes=[info["name"],info["policyName"],info["warning"]])
            if auto.is_live(cfg) or sync.read(db,"stream") is not None:
                from .practice_live import reset_stream
                reset_stream(db,cfg)
            desk.save(db,a)
            sync.put(db,auto.KEY,cfg)
            return dict(auto=auto.status(db),acknowledged=True)
        result=store.receipt(db,"account",rid,op,args,apply)
        if result.get("replayed"):
            result["auto"]=auto.status(db)
    if op=="autoApply" and result["auto"]["enabled"] and getattr(dm,"owner_id",None):
        auto.ensure_runner(dm)
    return result
