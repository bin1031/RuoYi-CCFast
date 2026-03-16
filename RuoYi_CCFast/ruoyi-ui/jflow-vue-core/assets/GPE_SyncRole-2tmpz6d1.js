import{nl as e}from"./wf-app-BffwM3uj.js";import{Ra as t,SM as n,Wv as r,_j as i,bA as a,nM as o,yj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends i{constructor(e){super(`TS.AttrFlow.SyncDataByDBSrc`),e&&(this.MyPK=e)}get HisUAC(){let e=new n;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let n=new s(`WF_SyncData`,`同步到数据库`);return n.AddMyPK(),n.AddTBString(t.FlowNo,null,`流程编号`,!1,!1,0,10,50,!0),n.AddDDLSysEnum(t.OperaType,0,`操作类型`,!0,!1,t.OperaType,`@0=新增@1=修改@2=删除`),n.AddTBInt(`Idx`,0,`执行顺序`,!0,!1,!1,`执行顺序由大到小排列`),n.AddTBString(`FrmID`,null,`数据源表单`,!0,!0,0,100,50,!0),n.AddTBString(`FrmName`,null,`表单名称`,!0,!0,0,100,50,!0),n.AddTBString(`DBSrc`,null,`数据源ID`,!0,!0,0,10,50,!0),n.AddTBString(`DBSrcT`,null,`数据源名称`,!0,!0,0,10,50,!0),n.AddTBString(`PTable`,null,`数据表`,!0,!0,0,100,50),n.AddTBString(`PTableName`,null,`表名`,!0,!0,0,100,50),n.AddTBString(`TablePKName`,null,`表的主键`,!0,!0,0,100,50),n.AddTBString(`TablePKType`,null,`主键类型`,!0,!0,0,100,50),n.AddTBStringDoc(`WhereSql`,null,`where条件`,!0,!1,!0,` 例子：id=@字段组件id and name='@字段组件id' or jine>@字段组件id (@字段组件id 源数据表字段 会自动替换)`),n.AddDDLSysEnum(`PDTSWay`,0,`同步规则`,!0,!1,`PDTSWay`,`@0=不同步@1=任何节点发送后都执行同步@2=流程结束时@3=指定的节点发送后`),n.AddTBString(`DTSSpecNodes`,null,`指定节点`,!0,!0,0,150,10,!0),n.AddRM_GPE(new l,`icon-cloud-upload`),n.AddRM_DtlSearch(`字段对应`,new e,`RefPKVal`,``,``,``,`icon-speech`,!1,``),this._enMap=n,this._enMap}DoDTS(){return`更新成功...`}async beforeInsert(){return this.MyPK=a.GenerGUID(),Promise.resolve(!0)}},l=class extends r{constructor(){super(`GPE_SyncRole`),this.PageTitle=`同步规则`}Init(){this.entity=new c,this.KeyOfEn=`PDTSWay`,this.AddGroup(`A`,`数据同步规则`),this.Blank(`0`,`不执行同步`,this.Desc0),this.Blank(`1`,`任何节点发送后都执行同步`,this.Desc1);let e=o.SQLOfNodesOfFlow(this.GetRequestVal(`FlowNo`));this.SelectItemsByList(`3`,`指定的节点发送后`,this.Desc3,!0,e,`DTSSpecNodes`,``),this.Blank(`2`,`流程结束时`,this.Desc2)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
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
`;Desc1=`
  #### 帮助
  - 当用户执行发送的时候执行数据同步。
  - 任何节点执行发送，都执行同步。
  #### 其它
  - 如果数据量太大，就会导致发送变慢。
`;Desc2=`
  #### 帮助
  - 在流程的结束事件里执行同步。
`;Desc3=`
  #### 帮助
  - 在指定的节点发送的事件里执行同步。
  - 请选择要执行的节点。
`};export{l as GPE_SyncRole,c as t};