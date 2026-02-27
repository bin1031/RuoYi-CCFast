var c=Object.defineProperty;var o=(r,t,e)=>t in r?c(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var a=(r,t,e)=>o(r,typeof t!="symbol"?t+"":t,e);import{o as p,U as E,h as M,r as s,k as i}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class S extends p{constructor(e){super("TS.MapExt.MultipleChoiceSearchEn22025");a(this,"DescSearchtip",` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `);a(this,"DescTag1",` 
   #### 说明
   - 列表数据源，可以限定显示列表的范围，比如只显示前10行。使用于大量数据时。
    `);a(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new E;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new M("Sys_MapExt","搜索+输入");e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddRadioBtn("MultipleSelectType",1,"选择类型",!0,!0,"MultipleSelectType","@0=单选@1=多选",null,!0);const n=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=MultipleChoiceSearch&DBModel=SFTable");e.AddLink("Doc","设置-搜索数据源",n,!1,i.OpenUrlByDrawer50,this.DescTag1,"icon-settings");const l=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=MultipleChoiceList&DBModel=SFTable");return e.AddLink("Tag1","设置-列表数据源",l,!1,i.OpenUrlByDrawer50,this.DescDoc,"icon-settings"),e.ParaFields=",MultipleSelectType,",e.AddTBAtParas(),this._enMap=e,this._enMap}}export{S as MultipleChoiceSearchEn22025};
