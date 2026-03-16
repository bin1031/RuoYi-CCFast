import{SM as e,Yj as t,_j as n,oM as r,rj as i,yj as a}from"./mobile-app-B7PGQM-Z.js";var o=class extends n{constructor(e){super(`TS.Sys.AutoTaskBU`),e&&this.setPKVal(e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new a(`Sys_AutoTask`,`自动任务`);e.AddMyPK(),e.AddTBString(`TaskName`,null,`名称`,!0,!0,0,200,200),e.AddTBString(`Docs`,null,`执行内容`,!0,!0,0,200,200),e.AddTBString(`Times`,null,`执行时间`,!0,!1,0,200,20),e.SetHelperAlert(`Times`,`
    #### 格式约定.
- admin@01:01@12:01：张三每天1点01分和12点01分。
- admin@-01 01:01：张三每月1号1点01分执行。
- admin@06-01 01:01：张三每年6月1号1点01分执行。
- 多个执行用逗号分开.
- 参考流程属性：发起模式的的自动发起说明.
    `),e.AddTBStringDoc(`NoteMark`,null,`说明`,!0,!0,!0),e.AddTBAtParas(500);let n=new t;return n.Title=`手工执行`,n.ClassMethod=`DoIt`,n.RefMethodType=r.Func,n.Warning=`您确定要执行吗？`,n.IsCanBatch=!1,n.IsForEns=!1,e.AddRefMethod(n),this._enMap=e,this._enMap}async DoIt(){let e=new i(`BP.Sys.AutoTask`);return e.MyPK=this.MyPK,await e.RetrieveFromDBSources(),await e.DoMethodReturnString(`RunTask`)}};export{o as AutoTaskBU};