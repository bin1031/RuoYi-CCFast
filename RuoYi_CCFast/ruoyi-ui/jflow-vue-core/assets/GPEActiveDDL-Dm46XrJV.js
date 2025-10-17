var n=Object.defineProperty;var l=(s,t,e)=>t in s?n(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var a=(s,t,e)=>l(s,typeof t!="symbol"?t+"":t,e);import{m as i,U as u,f as D,L as E,S as d}from"./entry/index-DH2PiaXz-1760670841976.js";import{a as r}from"./MapExt-DR-5zjIF.js";import"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";class L extends i{constructor(e){super("TS.MapExt.GPEActiveDDL");a(this,"DescSearchtip",` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `);a(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);a(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new u;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new D("Sys_MapExt","级联下拉框");return e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString(r.FK_MapData,null,"表单ID",!0,!0,0,50,200),e.AddTBString(r.ExtModel,null,"ActiveDDL",!1,!1,0,50,200),e.AddTBString(r.ExtType,null,"ActiveDDL",!1,!1,0,50,200),e.AddTBString(r.AttrOfOper,null,"当前字段",!0,!0,0,50,200),e.AddDDLSQL(r.AttrsOfActive,null,"联动的字段",E.SQLOfAttrsOfActive(),!0),e.AddDDLSysEnum(r.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),e.AddDDLEntities(r.FK_DBSrc,"local","数据源",new d,!0,null,!1),e.AddTBString(r.Doc,null,"数据源表达式",!0,!1,0,50,200,!0,this.DescDoc),this._enMap=e,this._enMap}}export{L as GPEActiveDDL};
