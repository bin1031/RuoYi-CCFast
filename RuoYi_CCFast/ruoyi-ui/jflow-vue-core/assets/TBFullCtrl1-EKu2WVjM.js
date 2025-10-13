var l=Object.defineProperty;var o=(r,t,e)=>t in r?l(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var s=(r,t,e)=>o(r,typeof t!="symbol"?t+"":t,e);import{m as n,U as p,f as i,p as u,i as M}from"./entry/index-LSLZDryC-1760315960165.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";class m extends n{constructor(e){super("TS.MapExt.TBFullCtrl1");s(this,"Desc1",`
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

 
  `);this.RefEnName="TS.Sys.MapExt",e&&(this.MyPK=e)}get HisUAC(){const e=new p;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new i("Sys_MapExt","文本框自动完成");e.AddMyPK(),e.AddDDLSysEnum("ShowModel",0,"显示内容",!0,!0,"TBFullShowModel","@0=显示编号@1=显示名称",null,!1),e.SetHelperAlert("ShowModel","当选择一个Item时候，把那个数据填充到当前文本框里?"),e.AddTBAtParas(4e3);const a=u.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBFullCtr.Main&DBModel=SFTable");return e.AddLink("Tag4","设置-搜索列表数据源配置",a,!0,M.OpenUrlByDrawer50,this.Desc1,"icon-settings"),e.ParaFields=",ShowModel,",this._enMap=e,this._enMap}}export{m as TBFullCtrl1};
