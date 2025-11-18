var i=Object.defineProperty;var n=(a,t,e)=>t in a?i(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var r=(a,t,e)=>n(a,typeof t!="symbol"?t+"":t,e);import{p as l,U as p,h as c,t as o,k as E}from"./entry/index-DY8n7aG7-1763381859104.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";class S extends l{constructor(e){super("TS.MapExt.MultipleChoiceSearchEn12025");r(this,"DescSearchTip",`
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
  
  `);r(this,"DescTag2",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
  `);e&&(this.MyPK=e)}get HisUAC(){const e=new p;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new c("Sys_MapExt","搜索多选");e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddRadioBtn("MultipleSelectType",1,"选择类型",!0,!0,"MultipleSelectType","@0=单选@1=多选",null,!0);const s=o.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=MultipleChoiceSearch&DBModel=SFTable");return e.AddLink("Doc","设置-数据源",s,!1,E.OpenUrlByDrawer50,this.DescTag2,"icon-settings"),e.ParaFields=",MultipleSelectType,",e.AddTBAtParas(4e3),this._enMap=e,this._enMap}}export{S as MultipleChoiceSearchEn12025};
