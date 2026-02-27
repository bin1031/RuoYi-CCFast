var y=Object.defineProperty;var T=(r,e,t)=>e in r?y(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var s=(r,e,t)=>T(r,typeof e!="symbol"?e+"":e,t);var c=(r,e,t)=>new Promise((a,l)=>{var D=n=>{try{u(t.next(n))}catch(d){l(d)}},p=n=>{try{u(t.throw(n))}catch(d){l(d)}},u=n=>n.done?a(n.value):Promise.resolve(n.value).then(D,p);u((t=t.apply(r,e)).next())});import{o as B,U as A,h as m,D as f,y as g}from"./entry/index-D1KiW6Ye-1772173619516.js";import{SyncDataAttr as o}from"./SyncData-FMPWBXOQ.js";import{SyncDataFields as h}from"./SyncDataField-CUcnQTej.js";import{PageBaseGroupEdit as P}from"./PageBaseGroupEdit-XA5NiGIs.js";class i extends B{constructor(e){super("TS.AttrFlow.SyncDataByDBSrc"),e&&(this.MyPK=e)}get HisUAC(){const e=new A;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new m("WF_SyncData","同步到数据库");return e.AddMyPK(),e.AddTBString(o.FlowNo,null,"流程编号",!1,!1,0,10,50,!0),e.AddDDLSysEnum(o.OperaType,0,"操作类型",!0,!1,o.OperaType,"@0=新增@1=修改@2=删除"),e.AddTBInt("Idx",0,"执行顺序",!0,!1,!1,"执行顺序由大到小排列"),e.AddTBString("FrmID",null,"数据源表单",!0,!0,0,100,50,!0),e.AddTBString("FrmName",null,"表单名称",!0,!0,0,100,50,!0),e.AddTBString("DBSrc",null,"数据源ID",!0,!0,0,10,50,!0),e.AddTBString("DBSrcT",null,"数据源名称",!0,!0,0,10,50,!0),e.AddTBString("PTable",null,"数据表",!0,!0,0,100,50),e.AddTBString("PTableName",null,"表名",!0,!0,0,100,50),e.AddTBString("TablePKName",null,"表的主键",!0,!0,0,100,50),e.AddTBString("TablePKType",null,"主键类型",!0,!0,0,100,50),e.AddTBStringDoc("WhereSql",null,"where条件",!0,!1,!0," 例子：id=@字段组件id and name='@字段组件id' or jine>@字段组件id (@字段组件id 源数据表字段 会自动替换)"),e.AddDDLSysEnum("PDTSWay",0,"同步规则",!0,!1,"PDTSWay","@0=不同步@1=任何节点发送后都执行同步@2=流程结束时@3=指定的节点发送后"),e.AddTBString("DTSSpecNodes",null,"指定节点",!0,!0,0,150,10,!0),e.AddRM_GPE(new S,"icon-cloud-upload"),e.AddRM_DtlSearch("字段对应",new h,"RefPKVal","","","","icon-speech",!1,""),this._enMap=e,this._enMap}DoDTS(){return"更新成功..."}beforeInsert(){return c(this,null,function*(){return this.MyPK=f.GenerGUID(),Promise.resolve(!0)})}}const G=Object.freeze(Object.defineProperty({__proto__:null,SyncDataByDBSrc:i},Symbol.toStringTag,{value:"Module"}));class S extends P{constructor(){super("GPE_SyncRole");s(this,"Desc0",`
  #### 帮助
  - 数据同步，就是在流程运动过程过程中向其他系统读写数据。
  - 默认为不同步。
  - 根据应用系统的需求，设置同步时间与同步方式。
  - 使用ccbpm的数据同步功能可能定期的向指定的系统推送数据。
  - 推送什么数据，在同步内容里定义。
  ##### 应用场景
  - 请假流程中，请假信息需要写入到HR系统中去。
  - 订单流程需要写入到ERP，进销存系统中去。
  ##### 其他
  - 流程都有一个业务数据表，默认名字NDxxxRpt，此表的名字可以自定义。
  - ccbpm在运行过程中，都把业务数据写入到这个表里，该表的数据是流程数据+业务数据组成。
  - 二次开发人员可以通过访问该表定期的获取数据，也可以使用触发器来完成数据同步。
`);s(this,"Desc1",`
  #### 帮助
  - 当用户执行发送的时候执行数据同步。
  - 任何节点执行发送，都执行同步。
  #### 其它
  - 如果数据量太大，就会导致发送变慢。
`);s(this,"Desc2",`
  #### 帮助
  - 在流程的结束事件里执行同步。
`);s(this,"Desc3",`
  #### 帮助
  - 在指定的节点发送的事件里执行同步。
  - 请选择要执行的节点。
`);this.PageTitle="同步规则"}Init(){this.entity=new i,this.KeyOfEn="PDTSWay",this.AddGroup("A","数据同步规则"),this.Blank("0","不执行同步",this.Desc0),this.Blank("1","任何节点发送后都执行同步",this.Desc1);const t=g.SQLOfNodesOfFlow(this.GetRequestVal("FlowNo"));this.SelectItemsByList("3","指定的节点发送后",this.Desc3,!0,t,"DTSSpecNodes",""),this.Blank("2","流程结束时",this.Desc2)}AfterSave(t,a){}BtnClick(t,a,l){}}const w=Object.freeze(Object.defineProperty({__proto__:null,GPE_SyncRole:S},Symbol.toStringTag,{value:"Module"}));export{S as G,G as S,w as a};
