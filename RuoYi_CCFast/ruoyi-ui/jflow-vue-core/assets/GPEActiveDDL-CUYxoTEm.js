import{ZP as e,bF as t,cP as n,hD as r,iP as i,kN as a}from"./mobile-app-CtoiDAbU.js";var o=class extends i{constructor(e){super(`TS.MapExt.GPEActiveDDL`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let t=new n(`Sys_MapExt`,`级联下拉框`);return t.AddGroupAttr(`基本设置`),t.AddMyPK(),t.AddTBString(r.FK_MapData,null,`表单ID`,!0,!0,0,50,200),t.AddTBString(r.ExtModel,null,`ActiveDDL`,!1,!1,0,50,200),t.AddTBString(r.ExtType,null,`ActiveDDL`,!1,!1,0,50,200),t.AddTBString(r.AttrOfOper,null,`当前字段`,!0,!0,0,50,200),t.AddDDLSQL(r.AttrsOfActive,null,`联动的字段`,e.SQLOfAttrsOfActive(),!0),t.AddDDLSysEnum(r.DBType,0,`数据源类型`,!0,!0,`DBType`,`@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON`,null,!1),t.AddDDLEntities(r.FK_DBSrc,`local`,`数据源`,new a,!0,null,!1),t.AddTBString(r.Doc,null,`数据源表达式`,!0,!1,0,50,200,!0,this.DescDoc),this._enMap=t,this._enMap}DescSearchtip=` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `;DescTag1=` 
   #### 说明
   - zhoupeng 补充
    `;DescDoc=` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `};export{o as GPEActiveDDL};