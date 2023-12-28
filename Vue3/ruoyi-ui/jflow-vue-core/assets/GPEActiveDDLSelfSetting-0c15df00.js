var o=Object.defineProperty;var i=(a,e,t)=>e in a?o(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var s=(a,e,t)=>(i(a,typeof e!="symbol"?e+"":e,t),t);import{d3 as l,as as p,cL as D}from"./index-68beeb37.js";import{M as r}from"./MapExt-1de51b77.js";import{SFDBSrc as E}from"./SFDBSrc-b5a81cac.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./BSEntity-04e1e554.js";class m extends l{constructor(t){super("TS.MapExt.GPEActiveDDLSelfSetting");s(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new p;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new D("Sys_MapExt","级联下拉框");t.GroupBarShowModel=1,t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddTBString(r.FK_MapData,null,"表单ID",!0,!0,0,50,200),t.AddTBString(r.ExtModel,null,"ActiveDDL",!1,!1,0,50,200),t.AddTBString(r.ExtType,null,"ActiveDDL",!1,!1,0,50,200),t.AddTBString(r.AttrOfOper,null,"当前字段",!0,!0,0,50,200);const n="SELECT KeyOfEn AS No, Name FROM Sys_MapAttr WHERE FK_MapData='@FK_MapData' AND UIContralType=1  AND MyPK !='@AttrOfOper'  ";return t.AddDDLSQL(r.AttrsOfActive,null,"联动的下拉框",n,!0),t.AddDDLEntities(r.FK_DBSrc,"local","数据源",new E,!0,null,!1),t.AddTBStringDoc(r.Doc,null,"数据源表达式",!0,!1,!0,this.DescDoc),this._enMap=t,this._enMap}beforeUpdateInsertAction(){return this.DoWay=1,Promise.resolve(!0)}}export{m as GPEActiveDDLSelfSetting};
