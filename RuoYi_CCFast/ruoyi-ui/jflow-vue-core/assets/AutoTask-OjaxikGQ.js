import{bF as e,cP as t,iP as n,rP as r}from"./mobile-app-CtoiDAbU.js";var i=class extends n{constructor(e){super(`TS.Sys.AutoTask`),e&&this.setPKVal(e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new t(`Sys_AutoTask`,`自动任务`);return e.AddMyPK(),e.AddTBString(`TaskName`,null,`名称`,!0,!0,0,200,200),e.AddTBString(`TaskModel`,null,`内容类型`,!0,!0,0,200,100),e.AddTBStringDoc(`Docs`,null,`执行内容`,!0,!0,!0),e.AddTBString(`Times`,null,`执行时间`,!0,!1,0,200,300),e.SetHelperAlert(`Times`,`
    #### 格式约定.
- admin@01:01@12:01：张三每天1点01分和12点01分。
- admin@-01 01:01：张三每月1号1点01分执行。
- admin@06-01 01:01：张三每年6月1号1点01分执行。
- 多个执行用逗号分开.
- 参考流程属性：发起模式的的自动发起说明.
    `),e.AddTBString(`DBSrc`,null,`数据源`,!0,!0,0,200,50),e.AddTBStringDoc(`NoteMark`,null,`说明`,!0,!0,!0),e.AddTBAtParas(500),this._enMap=e,this._enMap}},a=class extends r{get GetNewEntity(){return new i}constructor(){super()}};export{i as AutoTask,a as AutoTasks};