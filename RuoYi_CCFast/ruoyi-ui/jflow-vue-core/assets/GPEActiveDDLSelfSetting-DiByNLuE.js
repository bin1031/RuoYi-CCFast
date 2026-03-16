import{GA as e,SM as t,VT as n,_j as r,nM as i,yj as a}from"./mobile-app-B7PGQM-Z.js";var o=class extends r{constructor(e){super(`TS.MapExt.GPEActiveDDLSelfSetting`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let t=new a(`Sys_MapExt`,`级联下拉框`);return t.GroupBarShowModel=1,t.AddGroupAttr(`基本设置`),t.AddMyPK(),t.AddTBString(n.FK_MapData,null,`表单ID`,!0,!0,0,50,200),t.AddTBString(n.ExtModel,null,`ActiveDDL`,!1,!1,0,50,200),t.AddTBString(n.ExtType,null,`ActiveDDL`,!1,!1,0,50,200),t.AddTBString(n.AttrOfOper,null,`当前字段`,!0,!0,0,50,200),t.AddDDLSQL(n.AttrsOfActive,null,`联动的下拉框`,i.SQLOfActiveDDL,!0),t.AddDDLEntities(n.FK_DBSrc,`local`,`数据源`,new e,!0,null,!1),t.AddBoolean(`IsSelectVal`,!1,`级联是否默认选择值`,!0,!0,!1,!1),t.AddTBStringDoc(n.Doc,null,`数据源表达式`,!0,!1,!0,this.DescDoc),t.ParaFields=`,IsSelectVal,`,t.AddTBAtParas(),this._enMap=t,this._enMap}beforeUpdateInsertAction(){return this.DoWay=1,Promise.resolve(!0)}DescDoc=` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `};export{o as GPEActiveDDLSelfSetting};