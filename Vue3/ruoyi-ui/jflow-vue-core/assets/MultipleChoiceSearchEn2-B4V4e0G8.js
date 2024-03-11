var p=Object.defineProperty;var s=(r,e,t)=>e in r?p(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var o=(r,e,t)=>(s(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as m}from"./UAC-CJnUDkUl.js";import{Map as n}from"./Map-CLwG4W0y.js";import{EntityMyPK as l}from"./EntityMyPK-BnqUziEV.js";import{a as i}from"./MapExt-DHy7bX1T.js";import{SFDBSrc as a}from"./SFDBSrc-iKD5cDmp.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./BSEntity-BTZV6UXd.js";class j extends l{constructor(t){super("TS.MapExt.MultipleChoiceSearchEn2");o(this,"DescSearchtip",` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `);o(this,"DescTag1",` 
   #### 说明
   - 列表数据源，可以限定显示列表的范围，比如只显示前10行。使用于大量数据时。
    `);o(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new n("Sys_MapExt","搜索+输入多选");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddDDLEntities(i.FK_DBSrc,"local","数据源",new a,!0,null,!1),t.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),t.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.DescSearchtip),t.AddDDLSysEnum(i.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),t.AddBoolean(i.Tag,!1,"是否显示签名",!0,!0),t.AddDDLEntities(i.FK_DBSrc,"local","数据库",new a,!0,null,!1),t.AddTBString(i.Doc,null,"搜索数据源",!0,!1,0,50,200,!0,this.DescDoc),t.AddTBString(i.Tag1,null,"列表数据源",!0,!1,0,50,200,!0,this.DescTag1),t.ParaFields=",Title,SearchTip,",t.AddTBAtParas(),this._enMap=t,this._enMap}}export{j as MultipleChoiceSearchEn2};
