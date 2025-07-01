var l=Object.defineProperty;var o=(s,t,e)=>t in s?l(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var r=(s,t,e)=>o(s,typeof t!="symbol"?t+"":t,e);import{o as n,U as p,j as S,S as u}from"./entry/index-CRUJf3SL-1751357610276.js";import{a}from"./MapExt-D2-K-Irg.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";class m extends n{constructor(e){super("TS.MapExt.TBFullCtrl1");r(this,"Desc1",`
  #### 说明
   - 填充SQL帮助
   1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
   1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
   1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
   1. 比如: SELECT No, Name FROM WF_Emp WHERE No LIKE '@key%'
   1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
   - 填充Url帮助
   1. 设置URL，返回的必须是json格式。
   1. 比如: /App/Handler.ashx?DoType=Emps&Key=@Key
   1. @Key 是输入的关键字

 
  `);this.RefEnName="TS.Sys.MapExt",e&&(this.MyPK=e)}get HisUAC(){const e=new p;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new S("Sys_MapExt","文本框自动完成");return e.AddMyPK(),e.AddDDLEntities(a.FK_DBSrc,"local","数据源",new u,!0,null,!1),e.AddTBStringDoc(a.Tag4,null,"搜索列表数据源配置:",!0,!1,!0,this.Desc1),e.AddDDLSysEnum("ShowModel",0,"显示内容",!0,!0,"TBFullShowModel","@0=显示编号@1=显示名称",null,!1),e.SetHelperAlert("ShowModel","当选择一个Item时候，把那个数据填充到当前文本框里?"),e.AddTBAtParas(4e3),e.ParaFields=",ShowModel,",this._enMap=e,this._enMap}}export{m as TBFullCtrl1};
