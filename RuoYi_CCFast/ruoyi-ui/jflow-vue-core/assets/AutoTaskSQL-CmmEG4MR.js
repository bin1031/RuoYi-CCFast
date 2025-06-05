var i=(o,t,n)=>new Promise((e,u)=>{var l=s=>{try{r(n.next(s))}catch(a){u(a)}},d=s=>{try{r(n.throw(s))}catch(a){u(a)}},r=s=>s.done?e(s.value):Promise.resolve(s.value).then(l,d);r((n=n.apply(o,t)).next())});import{n as c,U as p,i as S,j as T,k as A,B as m}from"./entry/index-BYomc_Fl-1749084528906.js";import{SFDBSrc as M}from"./SFDBSrc-W835P7Ex.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";class g extends c{constructor(t){super("TS.Sys.AutoTaskSQL"),t&&this.setPKVal(t)}get HisUAC(){const t=new p;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new S("Sys_AutoTask","自动任务");t.AddMyPK(),t.AddTBString("TaskName",null,"名称33333",!0,!1,0,200,200),t.AddDDLEntities("DBSrc",null,"数据源",new M,!0,null),t.AddTBStringDoc("Docs",null,"执行内容",!0,!1,!0),t.AddTBString("Times",null,"执行时间",!0,!1,0,200,300),t.SetHelperAlert("Times",`
    #### 格式约定.
- admin@01:01@12:01：张三每天1点01分和12点01分。
- admin@-01 01:01：张三每月1号1点01分执行。
- admin@06-01 01:01：张三每年6月1号1点01分执行。
- 多个执行用逗号分开.
- 参考流程属性：发起模式的的自动发起说明.
    `),t.AddTBStringDoc("NoteMark",null,"说明",!0,!0,!0),t.AddTBAtParas(500);const e=new T;return e.Title="手工执行",e.ClassMethod="DoIt",e.RefMethodType=A.Func,e.Warning="您确定要执行吗？",e.IsCanBatch=!1,e.IsForEns=!1,t.AddRefMethod(e),this._enMap=t,this._enMap}DoIt(){return i(this,null,function*(){const t=new m("BP.Sys.AutoTask");return t.MyPK=this.MyPK,yield t.RetrieveFromDBSources(),yield t.DoMethodReturnString("RunTask")})}}export{g as AutoTaskSQL};
