var o=Object.defineProperty;var m=(r,e,t)=>e in r?o(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var i=(r,e,t)=>(m(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as a}from"./UAC-CQQW0w-B.js";import{Map as s}from"./Map-B3DQZdLL.js";import{EntityMyPK as l}from"./EntityMyPK-mZ7_lwI_.js";import{a as p}from"./MapExt-lF73L-GZ.js";import{SFDBSrc as n}from"./SFDBSrc-DogFmeGs.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./BSEntity-NhA5yziU.js";class b extends l{constructor(t){super("TS.MapExt.MultipleChoiceSearchEn1");i(this,"DescSearchTip",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new a;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new s("Sys_MapExt","搜索多选");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddDDLEntities(p.FK_DBSrc,"local","数据源",new n,!0,null,!1),t.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.DescSearchTip),t.AddDDLSysEnum(p.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),t.AddRadioBtn("MultipleSelectType",1,"选择类型",!0,!0,"MultipleSelectType","@0=单选@1=多选",null,!0),t.AddTBString(p.Doc,null,"数据源表达式",!0,!1,0,50,200,!0,this.DescTag2),t.ParaFields=",SearchTip,MultipleSelectType,",t.AddTBAtParas(4e3),this._enMap=t,this._enMap}}export{b as MultipleChoiceSearchEn1};
