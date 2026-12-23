"""Versioned visual strategy definitions, watch groups, and deterministic selection."""
from __future__ import annotations

from copy import deepcopy
import json
import math
import operator
from uuid import uuid4


from . import practice_sync as sync
from .lab_store import LabError, dump, expect, private, identifier, check_fields, integer, digest
from .market_clock import symbol_id
from .practice import stamp
from .practice_quotes import GROUPS, FUNDS, NAMES
from .practice_strategy import MODES

FIELDS={
    "close":("收盘价","价格"),"ma20":("20 日均线","价格"),"ma50":("50 日均线","价格"),
    "return_5d":("5 日收益率","%"),"return_20d":("20 日收益率","%"),
    "return_60d":("60 日收益率","%"),"volume_ratio":("5/20 日量比","倍"),
    "vol20":("20 日年化波动","%"),"turnover":("20 日成交额中位数","原币"),
    "log_momentum_r2":("年化斜率 × R²","分"),"stock_score":("个股综合动量","分"),
    "atr":("平均真实波幅","价格"),"premium":("QDII 溢价","%")}
OPS={"gt":operator.gt,"gte":operator.ge,"lt":operator.lt,"lte":operator.le,"eq":operator.eq}
RANKS=("log_momentum_r2","stock_score","return_5d","return_20d","return_60d","vol20","volume_ratio","turnover")
ACTIONS={"watchGroupList","watchGroupSave","watchGroupMembers","watchGroupDelete","strategyList","strategyGet",
         "strategyFields","strategyDraftSave","strategyPreview","strategyPublish","strategyDiff"}
WRITES={"watchGroupSave","watchGroupDelete","strategyDraftSave","strategyPublish"}


def members(dm,mode):
    if mode=="mixed":
        return list(GROUPS)+list(FUNDS)
    if mode=="stocks":
        return list(GROUPS)
    if mode=="etf":
        return list(FUNDS)
    return [a["symbol"] for a in dm.cfg["universe"]]


def template(dm,mode):
    if mode not in MODES:
        raise LabError("策略模板不存在。")
    p=dm.cfg["strategy"]
    return dict(schema=2,template=mode,currency="CNY" if mode=="global" else "USD",
                pool=dict(type="fixed",members=members(dm,mode)),where={"all":[]},
                rank=dict(field="stock_score" if mode=="stocks" else "log_momentum_r2",
                          order="desc",window=p["momentum_window"]),
                allocate=dict(method="template",top=2 if mode in ("stocks","mixed") else p["top_n"],
                              capBp=6000 if mode=="stocks" else min(5000,round(p["max_single_weight"]*10000)),
                              stocksBp=5000),
                exit=dict(atrDays=p["atr_window"],atrFactor=str(p["chandelier_k"]),maBreakDays=2,
                          takeBps=800,stopBps=300,trailBps=0),
                schedule=dict(execution="close",interval=5,minutes=15),baseFilter=True)


def _name(s):
    if not isinstance(s,str) or not s.strip() or len(s)>40 or not s.isprintable():
        raise LabError("名称须为 1 到 40 个可显示字符。",field="name")
    return s.strip()


def symbols(values):
    if not isinstance(values,list) or len(values)>550:
        raise LabError("请提供最多 550 个标的。")
    return list(dict.fromkeys(symbol_id(s) for s in values))


def get_group(db,key):
    row=db.execute("SELECT name,revision,members FROM watch_group WHERE id=? AND deleted=0",(identifier(key),)).fetchone()
    if not row:
        private()
    return dict(groupId=key,name=row[0],revision=row[1],members=json.loads(row[2]))


def pool_snapshot(db,rules):
    p=rules["pool"]
    if p["type"]=="fixed":
        return dict(type="fixed",members=p["members"],poolId=digest(p)[:20])
    try:
        grp=get_group(db,p["groupId"])
    except LabError:
        return dict(type="follow",groupId=p["groupId"],members=[],error="跟随分组已删除，暂停常规调仓。",poolId=None)
    return dict(grp,type="follow",poolId=digest(grp)[:20])


def validate_group(node,depth=0):
    if not isinstance(node,dict):
        raise LabError("筛选条件格式错误。",field="where")
    if set(node) in ({"all"},{"any"}):
        group=next(iter(node.values()))
        if depth>=2 or not isinstance(group,list) or len(group)>32 or (depth and not group):
            raise LabError("条件组最多嵌套两层，子组不可为空。",field="where")
        n=sum(validate_group(x,depth+1) for x in group)
        if n>32:
            raise LabError("每个策略最多 32 个条件。",field="where")
        return n
    check_fields(node,("field","op"),("value","ref","valueBp"))
    if (not depth or node["field"] not in FIELDS or node["op"] not in OPS or
        len(set(node)&{"value","ref","valueBp"})!=1):
        raise LabError("请选择字段、比较符与唯一的比较目标。",field="where")
    unit=FIELDS[node["field"]][1]
    if "ref" in node:
        if node["ref"] not in FIELDS or FIELDS[node["ref"]][1]!=unit:
            raise LabError("两个比较指标必须具有相同的单位。",field="where")
    else:
        v=node.get("value",node.get("valueBp"))
        if ("valueBp" in node and unit!="%") or type(v) not in (float,int) or not math.isfinite(v) or abs(v)>1e15:
            raise LabError("筛选阈值或单位无效。",field="where")
    return 1


def validate(dm,rules):
    if not isinstance(rules,dict) or rules.get("schema")!=2 or rules.get("template") not in MODES:
        raise LabError("无效的策略版本或模板。")
    r=template(dm,rules["template"])
    check_fields(rules,("template","schema"),r.keys())
    for k,v in rules.items():
        if k in ("rank","allocate","exit","schedule"):
            check_fields(v,(),r[k].keys())
            r[k].update(v)
        else:
            r[k]=deepcopy(v)
    if r["currency"]!=("CNY" if r["template"]=="global" else "USD") or type(r["baseFilter"]) is not bool:
        raise LabError("请使用与模板一致的币种和基础筛选开关。")
    p=r["pool"]
    if not isinstance(p,dict):
        raise LabError("请选择固定名单或跟随分组。")
    if p.get("type")=="follow":
        check_fields(p,("type","groupId"))
        identifier(p["groupId"])
    else:
        check_fields(p,("type","members"))
        p["members"]=symbols(p["members"])
        if p["type"]!="fixed" or not p["members"]:
            raise LabError("固定名单至少需要一只证券。",field="pool")
    validate_group(r["where"])
    rank,alloc,exit_,sch=(r[x] for x in ("rank","allocate","exit","schedule"))
    if rank["field"] not in RANKS or rank["order"] not in ("asc","desc"):
        raise LabError("排序指标或方向错误。",field="rank")
    integer(rank["window"],5,252,"动量窗口")
    if alloc["method"] not in ("template","inverse_vol","equal"):
        raise LabError("无效的配仓方法。",field="allocate")
    integer(alloc["top"],1,20,"入选数量")
    integer(alloc["capBp"],1,10000 if r["template"]=="stocks" else 5000,"单只上限")
    integer(alloc["stocksBp"],0,10000,"股票预算")
    integer(exit_["atrDays"],2,120,"ATR 窗口")
    integer(exit_["maBreakDays"],1,10,"破均线天数")
    try:
        factor=float(exit_["atrFactor"])
    except (TypeError,ValueError):
        raise LabError("ATR 倍数须为正数。") from None
    if not .1<=factor<=30:
        raise LabError("ATR 倍数须在 0.1 至 30 之间。")
    exit_["atrFactor"]=str(factor)
    integer(exit_["takeBps"],10,50000,"止盈基点")
    integer(exit_["stopBps"],10,9500,"止损基点")
    if exit_["trailBps"]!=0:
        integer(exit_["trailBps"],10,9500,"移动止损基点")
    if (sch["execution"] not in ("close","live") or sch["interval"] not in (1,5,20) or
        sch["minutes"] not in (5,15,30) or type(sch["interval"]) is not int or type(sch["minutes"]) is not int):
        raise LabError("请核对策略周期。",field="schedule")
    return r


def version(db,key,number=None):
    if number is not None:
        r=db.execute("SELECT name,rules,version FROM strategy_version WHERE strategy_id=? AND version=?",
                     (identifier(key),integer(number,1))).fetchone()
        if r:
            return dict(strategyId=key,name=r[0],rules=json.loads(r[1]),version=r[2])
    else:
        r=db.execute("SELECT name,rules,revision,latest FROM strategy WHERE id=?",(identifier(key),)).fetchone()
        if r:
            return dict(strategyId=key,name=r[0],rules=json.loads(r[1]),revision=r[2],latest=r[3])
    private()


def edit(db,dm,op,args,known):
    if op in ("watchGroupSave","watchGroupDelete"):
        delete=op=="watchGroupDelete"
        check_fields(args,("groupId","baseRev") if delete else ("name","members","baseRev"),("groupId",))
        key=args.get("groupId") or uuid4().hex
        old=get_group(db,key) if args.get("groupId") else None
        rev=old["revision"] if old else 0
        expect(args["baseRev"],rev,"自选分组")
        name=old["name"] if delete else _name(args["name"])
        items=old["members"] if delete else symbols(args["members"])
        if not delete and set(items)-known:
            raise LabError("请先在行情台添加证券 "+sorted(set(items)-known)[0])
        if not delete and db.execute("SELECT 1 FROM watch_group WHERE id!=? AND deleted=0 AND name=?",(key,name)).fetchone():
            raise LabError("分组名称已存在。")
        group=dict(groupId=key,name=name,members=items,revision=rev+1,deleted=delete)
        db.execute("INSERT OR REPLACE INTO watch_group VALUES(?,?,?,?,?)",(key,rev+1,name,dump(items),int(delete)))
        db.execute("INSERT INTO group_version VALUES(?,?,?)",(key,rev+1,dump(group)))
        return group
    if op=="strategyDraftSave":
        check_fields(args,("name","rules","baseRev"),("strategyId",))
        key=args.get("strategyId") or uuid4().hex
        old=version(db,key) if args.get("strategyId") else {"revision":0,"latest":0}
        expect(args["baseRev"],old["revision"],"策略草稿")
        rules=validate(dm,args["rules"])
        if rules["pool"]["type"]=="follow":
            get_group(db,rules["pool"]["groupId"])
        name=_name(args["name"])
        db.execute("INSERT OR REPLACE INTO strategy VALUES(?,?,?,?,?)",
                   (key,old["revision"]+1,name,dump(rules),old["latest"]))
        return version(db,key)
    check_fields(args,("strategyId","baseRev"))
    doc=version(db,args["strategyId"])
    expect(args["baseRev"],doc["revision"],"策略草稿")
    pool=pool_snapshot(db,doc["rules"])
    if not pool["members"] or set(pool["members"])-known:
        raise LabError("名单缺少有效证券或存在未知代码，请修订后再发布。")
    number=doc["latest"]+1
    db.execute("INSERT INTO strategy_version VALUES(?,?,?,?,?)",
               (doc["strategyId"],number,stamp(),doc["name"],dump(doc["rules"])))
    db.execute("UPDATE strategy SET revision=revision+1,latest=? WHERE id=?",(number,doc["strategyId"]))
    return version(db,doc["strategyId"])


def resolve(db,dm,choice):
    """Pin both the immutable rule version and the current member version at round start."""
    if not isinstance(choice,dict):
        raise LabError("请选择模板或已发布版本。")
    if "template" in choice:
        check_fields(choice,("template",))
        r=template(dm,choice["template"])
        doc=dict(strategyId=r["template"],version=0,name=MODES[r["template"]],rules=r)
    else:
        check_fields(choice,("strategyId","version"))
        doc=version(db,choice["strategyId"],choice["version"])
    return dict(doc,pool=pool_snapshot(db,doc["rules"]))


def diff(left,right,path=""):
    if left==right:
        return []
    if isinstance(left,dict) and isinstance(right,dict):
        return [change for k in sorted(left.keys()|right.keys())
                for change in diff(left.get(k),right.get(k),(path+"." if path else "")+k)]
    return [dict(field=path,before=left,after=right)]


def instruments(dm,marks):
    rows={s:{k:q.get(k) for k in ("symbol","name","kind","market","currency","group","step","day","source","price","local",
                                "rate","move","premium","verifiedLot")}
          for s,q in marks.items()}
    for x in dm.all_assets:
        s=x["symbol"]
        rows.setdefault(s,dict(symbol=s,name=x["name"],market=x["market"],kind="etf",currency=x["currency"],
                               group=x.get("exposure_group",""),source="待更新"))
    for s in list(GROUPS)+list(FUNDS):
        rows.setdefault(s,dict(symbol=s,name=NAMES.get(s,FUNDS.get(s,[s])[0]),kind="stock" if s in GROUPS else "etf",
                                market="US",currency="USD",source="待更新"))
    return rows


def request(dm,quotes,op,args):
    from . import lab_store as store
    from .strategy_model import trial
    needs_data=op in ("strategyFields","strategyPreview","watchGroupSave","strategyPublish")
    marks,frame,rates=quotes.book(dm) if needs_data else ({},None,{})
    known=instruments(dm,marks) if needs_data else {}
    with sync.store(dm,writing=op in WRITES) as db:
        if op in WRITES:
            rid=args.pop("requestId",None)
            return store.receipt(db,"account",rid,op,args,lambda:edit(db,dm,op,args,set(known)))
        if op=="strategyFields":
            check_fields(args)
            return dict(templates=[dict(name=name,rules=template(dm,key)) for key,name in MODES.items()],
                        securities=list(known.values()),fields=FIELDS,rank=RANKS,operators=list(OPS))
        if op=="watchGroupList":
            check_fields(args)
            return dict(items=[get_group(db,row[0]) for row in db.execute(
                "SELECT id FROM watch_group WHERE deleted=0 ORDER BY name,id")])
        if op=="watchGroupMembers":
            check_fields(args,("groupId",))
            return get_group(db,args["groupId"])
        if op=="strategyList":
            check_fields(args)
            return dict(items=[dict(strategyId=key,name=name,revision=revision,latest=latest,
                                    template=json.loads(rules)["template"]) for key,name,revision,latest,rules in
                               db.execute("SELECT id,name,revision,latest,rules FROM strategy ORDER BY rowid DESC")])
        if op=="strategyGet":
            check_fields(args,("strategyId",),("version",))
            doc=version(db,args["strategyId"],args.get("version"))
            return dict(doc,pool=pool_snapshot(db,doc["rules"]),
                        versions=[dict(version=n,name=name,created=t) for n,t,name in db.execute(
                            "SELECT version,created,name FROM strategy_version WHERE strategy_id=? ORDER BY version DESC",
                            (doc["strategyId"],))])
        if op=="strategyDiff":
            check_fields(args,("strategyId","left"),("right","rules"))
            left=version(db,args["strategyId"],args["left"])
            right=validate(dm,args["rules"]) if "rules" in args else version(db,args["strategyId"],args.get("right"))["rules"]
            return dict(changes=diff(left["rules"],right),left=args["left"],right=args.get("right"))
        check_fields(args,("rules",))
        r=validate(dm,args["rules"])
        pool=pool_snapshot(db,r)
        account=sync.account(db)
        pm=sync.premiums(db)
    return trial(dm,account,marks,frame,rates,pm,r,pool)
