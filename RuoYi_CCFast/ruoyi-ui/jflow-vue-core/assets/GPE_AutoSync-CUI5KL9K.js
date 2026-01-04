var p=Object.defineProperty;var g=(t,e,r)=>e in t?p(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var u=(t,e,r)=>g(t,typeof e!="symbol"?e+"":e,r);var S=(t,e,r)=>new Promise((n,s)=>{var T=a=>{try{l(r.next(a))}catch(i){s(i)}},h=a=>{try{l(r.throw(a))}catch(i){s(i)}},l=a=>a.done?n(a.value):Promise.resolve(a.value).then(T,h);l((r=r.apply(t,e)).next())});import{E as B,U as m,h as N,X as A,W as k,q as D,m as E}from"./entry/index-BxABNOAN-1767487484436.js";import{PageBaseGroupEdit as K}from"./PageBaseGroupEdit-DtM3K1mU.js";var d=(t=>(t[t.ToDBTable=0]="ToDBTable",t[t.ToBackendEntity=1]="ToBackendEntity",t[t.ToFrontendEntity=2]="ToFrontendEntity",t))(d||{}),c=(t=>(t[t.Clear=0]="Clear",t[t.Append=1]="Append",t))(c||{});class o extends B{constructor(e){super("TS.FrmUI.Sync"),e&&this.setPKVal(e)}get HisUAC(){const e=new m;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get FK_SFDBSrc(){return this.GetValStringByKey("DBSrcNo")}set FK_SFDBSrc(e){this.SetValByKey("DBSrcNo",e)}get EnTableName(){return this.GetValStringByKey("EnTableName")}set EnTableName(e){this.SetValByKey("EnTableName",e)}get TaskRule(){return this.GetValStringByKey("TaskRule")}set TaskRule(e){this.SetValByKey("TaskRule",e)}get TaskRuleModel(){return this.GetValIntByKey("TaskRuleModel")}set TaskRuleModel(e){this.SetValByKey("TaskRuleModel",e)}get SFSearchNo(){return this.GetValStringByKey("SFSearchNo")}set SFSearchNo(e){this.SetValByKey("SFSearchNo",e)}get SFSearchName(){return this.GetValStringByKey("SFSearchName")}set SFSearchName(e){this.SetValByKey("SFSearchName",e)}get SyncModel(){return this.GetValIntByKey("SyncModel")}set SyncModel(e){this.SetValByKey("SyncModel",e)}get SyncType(){return this.GetValIntByKey("SyncType")}set SyncType(e){this.SetValByKey("SyncType",e)}get EnMap(){const e=new N("Sys_Sync","数据同步");return e.AddGroupAttr("基本信息"),e.AddTBStringPK("No",null,"编号",!0,!0,1,200,75),e.AddTBString("Name",null,"名称",!0,!1,0,200,100),e.AddDDLEntities("DBSrcNo","local","数据源",new A,!0),e.AddTBString("SFSearchNo",null,"查询编号",!0,!1,0,200,100),e.AddTBString("SFSearchName",null,"查询名称",!0,!1,0,200,100),e.AddTBString("EnTableName",null,"同步到实体/表",!0,!1,0,200,100),e.AddDDLSysEnum("SyncModel",0,"数据同步模式",!0,!0,"SyncModel","@0=同步到数据库表@1=同步到后端实体@2=同步到前端实体"),e.AddDDLSysEnum("SyncType",0,"数据同步方式",!0,!0,"SyncType","@0=清空方式@1=追加方式"),e.AddTBString("PKName","","主键字段",!0,!1,0,50,100),e.AddTBString("TaskRule","","定时任务规则",!1,!0,0,200,100),e.AddTBInt("TaskRuleModel",1,"同步时间规则",!1,!0),e.AddGroupAttr("创建信息"),e.AddTBDateTime("RDT",null,"创建日期",!0,!1),e.AddTBString("OrgNo",null,"组织编号",!0,!0,0,100,20),e.AddRM_GPE(new y,"icon-paper-plane"),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return S(this,null,function*(){return this.OrgNo=k.OrgNo,this.RDT=D.CurrentDateTime,Promise.resolve(!0)})}}class _ extends E{get GetNewEntity(){return new o}constructor(){super()}}const G=Object.freeze(Object.defineProperty({__proto__:null,Sync:o,SyncModel:d,SyncType:c,Syncs:_},Symbol.toStringTag,{value:"Module"}));class y extends K{constructor(){super("GPE_AutoSync");u(this,"Desc0",`
#### 帮助指南

##### 日期匹配规则说明
- 如果时间匹配到您设置的时间点，系统就会触发同步。多个时间点用\`@\`符号隔开。
##### 请输入时间点 - 参数说明
- **每日时间点**：
  - 例如：\`@01:01@12:01\` 在每天的1点01分和12点01分发起此流程。
- **每月某日时间点**：
  - 例如：\`@-01 01:01\` 在每月1号的1点01分发起此流程。
- **每年某月某日时间点**：
  - 例如：\`@06-01 01:01\` 在每年的6月1号的1点01分发起此流程。
- **按周设置**：
  - 格式：\`Week.X HH:mm\`
  - 例如：\`@Week.1 08:00\` 每周一早晨8点00分启动。
  - 支持多个时间段，例如：\`@Week.1 08:00@Week.3 08:00@Week.4 08:00@Week.7 08:00\`
- **每月指定日期**：
  - 例如：\`@-01 08:00\` 每月1号8点00分启动。
- **每月最后一天**：
  - 例如：\`@LastDayOfMonth 20:00\` 每月最后一天20点00分启动。

##### 配置说明
- **服务启动**：为确保自动工作， **必须** 在您的服务器中配置定时任务，定时启动ccbpm的流程服务脚本
- **Windows定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)
- **Linux定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)
`);this.PageTitle="同步定时任务"}BtnClick(r,n,s){}AfterSave(r,n){if(r==n)throw new Error("Method not implemented.")}Init(){this.entity=new o,this.KeyOfEn="TaskRuleModel",this.AddGroup("A","配置模式"),this.Blank("0","不设置",""),this.SingleTB("1","同步时间点","TaskRule",this.Desc0,"")}}const V=Object.freeze(Object.defineProperty({__proto__:null,GPE_AutoSync:y},Symbol.toStringTag,{value:"Module"}));export{V as G,o as S,_ as a,G as b};
