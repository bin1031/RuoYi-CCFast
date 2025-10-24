var i=Object.defineProperty;var n=(r,t,e)=>t in r?i(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var a=(r,t,e)=>n(r,typeof t!="symbol"?t+"":t,e);import{p as l,U as p,h as c,t as u,k as o}from"./entry/index-CAik1gEW-1761303463927.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";class h extends l{constructor(e){super("TS.MapExt.MultipleChoiceSearchEn12025");a(this,"DescSearchTip",`
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
  
  `);a(this,"DescTag2",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
  `);e&&(this.MyPK=e)}get HisUAC(){const e=new p;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new c("Sys_MapExt","搜索多选");e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.DescSearchTip),e.AddRadioBtn("MultipleSelectType",1,"选择类型",!0,!0,"MultipleSelectType","@0=单选@1=多选",null,!0);const s=u.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=MultipleChoiceSearch&DBModel=SFTable");return e.AddLink("Doc","设置-数据源",s,!1,o.OpenUrlByDrawer50,this.DescTag2,"icon-settings"),e.ParaFields=",SearchTip,MultipleSelectType,",e.AddTBAtParas(4e3),this._enMap=e,this._enMap}}export{h as MultipleChoiceSearchEn12025};
