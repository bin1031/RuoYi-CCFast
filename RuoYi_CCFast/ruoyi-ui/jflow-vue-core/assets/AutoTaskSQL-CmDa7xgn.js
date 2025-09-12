var i=(o,t,n)=>new Promise((e,u)=>{var l=s=>{try{a(n.next(s))}catch(r){u(r)}},d=s=>{try{a(n.throw(s))}catch(r){u(r)}},a=s=>s.done?e(s.value):Promise.resolve(s.value).then(l,d);a((n=n.apply(o,t)).next())});import{n as c,U as S,h as T,S as p,i as A,j as M,B as h}from"./entry/index-Buhqu8bR-1757646854002.js";import"./vue-DIUZ-5Ar.js";import"./antd-CT8yTubd.js";class f extends c{constructor(t){super("TS.Sys.AutoTaskSQL"),t&&this.setPKVal(t)}get HisUAC(){const t=new S;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new T("Sys_AutoTask","自动任务");t.AddMyPK(),t.AddTBString("TaskName",null,"名称33333",!0,!1,0,200,200),t.AddDDLEntities("DBSrc",null,"数据源",new p,!0,null),t.AddTBStringDoc("Docs",null,"执行内容",!0,!1,!0),t.AddTBString("Times",null,"执行时间",!0,!1,0,200,300),t.SetHelperAlert("Times",`
    #### 格式约定.
- admin@01:01@12:01：张三每天1点01分和12点01分。
- admin@-01 01:01：张三每月1号1点01分执行。
- admin@06-01 01:01：张三每年6月1号1点01分执行。
- 多个执行用逗号分开.
- 参考流程属性：发起模式的的自动发起说明.
    `),t.AddTBStringDoc("NoteMark",null,"说明",!0,!0,!0),t.AddTBAtParas(500);const e=new A;return e.Title="手工执行",e.ClassMethod="DoIt",e.RefMethodType=M.Func,e.Warning="您确定要执行吗？",e.IsCanBatch=!1,e.IsForEns=!1,t.AddRefMethod(e),this._enMap=t,this._enMap}DoIt(){return i(this,null,function*(){const t=new h("BP.Sys.AutoTask");return t.MyPK=this.MyPK,yield t.RetrieveFromDBSources(),yield t.DoMethodReturnString("RunTask")})}}export{f as AutoTaskSQL};
