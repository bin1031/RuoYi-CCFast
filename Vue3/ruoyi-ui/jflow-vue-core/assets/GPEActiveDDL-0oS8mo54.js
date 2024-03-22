var p=Object.defineProperty;var a=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(a(i,typeof r!="symbol"?r+"":r,t),t);import{UAC as s}from"./UAC-CQQW0w-B.js";import{Map as m}from"./Map-B3DQZdLL.js";import{EntityMyPK as n}from"./EntityMyPK-mZ7_lwI_.js";import{a as e}from"./MapExt-lF73L-GZ.js";import{SFDBSrc as l}from"./SFDBSrc-DogFmeGs.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./BSEntity-NhA5yziU.js";class G extends n{constructor(t){super("TS.MapExt.GPEActiveDDL");o(this,"DescSearchtip",` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `);o(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);o(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new s;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new m("Sys_MapExt","级联下拉框");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!0,!0,0,50,200),t.AddTBString(e.ExtModel,null,"ActiveDDL",!1,!1,0,50,200),t.AddTBString(e.ExtType,null,"ActiveDDL",!1,!1,0,50,200),t.AddTBString(e.AttrOfOper,null,"当前字段",!0,!0,0,50,200),t.AddDDLSQL(e.AttrsOfActive,null,"联动的字段",`
    SELECT KeyOfEn AS No, Name FROM Sys_MapAttr WHERE FK_MapData='@FK_MapData' 
    AND UIContralType=2  
    `,!0),t.AddDDLSysEnum(e.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),t.AddDDLEntities(e.FK_DBSrc,"local","数据源",new l,!0,null,!1),t.AddTBString(e.Doc,null,"数据源表达式",!0,!1,0,50,200,!0,this.DescDoc),this._enMap=t,this._enMap}}export{G as GPEActiveDDL};
