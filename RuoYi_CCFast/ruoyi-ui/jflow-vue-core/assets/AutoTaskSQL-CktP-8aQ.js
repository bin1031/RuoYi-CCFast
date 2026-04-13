import{VN as e,VP as t,bF as n,cP as r,iF as i,iP as a,kN as o}from"./mobile-app-CtoiDAbU.js";var s=class extends a{constructor(e){super(`TS.Sys.AutoTaskSQL`),e&&this.setPKVal(e)}get HisUAC(){let e=new n;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let e=new r(`Sys_AutoTask`,`自动任务`);e.AddMyPK(),e.AddTBString(`TaskName`,null,`名称33333`,!0,!1,0,200,200),e.AddDDLEntities(`DBSrc`,null,`数据源`,new o,!0,null),e.AddTBStringDoc(`Docs`,null,`执行内容`,!0,!1,!0),e.AddTBString(`Times`,null,`执行时间`,!0,!1,0,200,300),e.SetHelperAlert(`Times`,`
    #### 格式约定.
- admin@01:01@12:01：张三每天1点01分和12点01分。
- admin@-01 01:01：张三每月1号1点01分执行。
- admin@06-01 01:01：张三每年6月1号1点01分执行。
- 多个执行用逗号分开.
- 参考流程属性：发起模式的的自动发起说明.
    `),e.AddTBStringDoc(`NoteMark`,null,`说明`,!0,!0,!0),e.AddTBAtParas(500);let n=new t;return n.Title=`手工执行`,n.ClassMethod=`DoIt`,n.RefMethodType=i.Func,n.Warning=`您确定要执行吗？`,n.IsCanBatch=!1,n.IsForEns=!1,e.AddRefMethod(n),this._enMap=e,this._enMap}async DoIt(){let t=new e(`BP.Sys.AutoTask`);return t.MyPK=this.MyPK,await t.RetrieveFromDBSources(),await t.DoMethodReturnString(`RunTask`)}};export{s as AutoTaskSQL};