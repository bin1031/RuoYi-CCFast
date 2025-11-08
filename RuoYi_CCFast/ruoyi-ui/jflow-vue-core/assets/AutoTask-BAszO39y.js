import{p as r,U as s,h as n,o as u}from"./entry/index-HS4fR-_V-1762592299580.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";class a extends r{constructor(t){super("TS.Sys.AutoTask"),t&&this.setPKVal(t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new n("Sys_AutoTask","自动任务");return t.AddMyPK(),t.AddTBString("TaskName",null,"名称",!0,!0,0,200,200),t.AddTBString("TaskModel",null,"内容类型",!0,!0,0,200,100),t.AddTBStringDoc("Docs",null,"执行内容",!0,!0,!0),t.AddTBString("Times",null,"执行时间",!0,!1,0,200,300),t.SetHelperAlert("Times",`
    #### 格式约定.
- admin@01:01@12:01：张三每天1点01分和12点01分。
- admin@-01 01:01：张三每月1号1点01分执行。
- admin@06-01 01:01：张三每年6月1号1点01分执行。
- 多个执行用逗号分开.
- 参考流程属性：发起模式的的自动发起说明.
    `),t.AddTBString("DBSrc",null,"数据源",!0,!0,0,200,50),t.AddTBStringDoc("NoteMark",null,"说明",!0,!0,!0),t.AddTBAtParas(500),this._enMap=t,this._enMap}}class p extends u{get GetNewEntity(){return new a}constructor(){super()}}export{a as AutoTask,p as AutoTasks};
