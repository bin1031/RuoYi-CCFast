var o=Object.defineProperty;var a=(r,e,t)=>e in r?o(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var i=(r,e,t)=>(a(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as m}from"./UAC-CJnUDkUl.js";import{Map as s}from"./Map-CLwG4W0y.js";import{EntityMyPK as l}from"./EntityMyPK-BnqUziEV.js";import{a as p}from"./MapExt-DHy7bX1T.js";import{SFDBSrc as n}from"./SFDBSrc-iKD5cDmp.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./BSEntity-BTZV6UXd.js";class w extends l{constructor(t){super("TS.MapExt.MultipleChoiceSearchEn1");i(this,"DescSearchTip",`
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
  
  `);i(this,"DescTag2",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new s("Sys_MapExt","搜索多选");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddDDLEntities(p.FK_DBSrc,"local","数据源",new n,!0,null,!1),t.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.DescSearchTip),t.AddDDLSysEnum(p.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),t.AddRadioBtn("MultipleSelectType",1,"选择类型",!0,!0,"MultipleSelectType","@0=单选@1=多选",null,!0),t.AddTBString(p.Doc,null,"数据源表达式",!0,!1,0,50,200,!0,this.DescTag2),t.ParaFields=",SearchTip,MultipleSelectType,",t.AddTBAtParas(4e3),this._enMap=t,this._enMap}}export{w as MultipleChoiceSearchEn1};
