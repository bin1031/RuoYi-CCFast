import{GA as e,SM as t,Yj as n,_j as r,oM as i,rj as a,yj as o}from"./mobile-app-B7PGQM-Z.js";var s=class extends r{constructor(e){super(`TS.Sys.AutoTaskSQL`),e&&this.setPKVal(e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new o(`Sys_AutoTask`,`自动任务`);t.AddMyPK(),t.AddTBString(`TaskName`,null,`名称33333`,!0,!1,0,200,200),t.AddDDLEntities(`DBSrc`,null,`数据源`,new e,!0,null),t.AddTBStringDoc(`Docs`,null,`执行内容`,!0,!1,!0),t.AddTBString(`Times`,null,`执行时间`,!0,!1,0,200,300),t.SetHelperAlert(`Times`,`
    #### 格式约定.
- admin@01:01@12:01：张三每天1点01分和12点01分。
- admin@-01 01:01：张三每月1号1点01分执行。
- admin@06-01 01:01：张三每年6月1号1点01分执行。
- 多个执行用逗号分开.
- 参考流程属性：发起模式的的自动发起说明.
    `),t.AddTBStringDoc(`NoteMark`,null,`说明`,!0,!0,!0),t.AddTBAtParas(500);let r=new n;return r.Title=`手工执行`,r.ClassMethod=`DoIt`,r.RefMethodType=i.Func,r.Warning=`您确定要执行吗？`,r.IsCanBatch=!1,r.IsForEns=!1,t.AddRefMethod(r),this._enMap=t,this._enMap}async DoIt(){let e=new a(`BP.Sys.AutoTask`);return e.MyPK=this.MyPK,await e.RetrieveFromDBSources(),await e.DoMethodReturnString(`RunTask`)}};export{s as AutoTaskSQL};