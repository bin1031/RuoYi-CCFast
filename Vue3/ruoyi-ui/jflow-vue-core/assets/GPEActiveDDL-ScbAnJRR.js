var p=Object.defineProperty;var a=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(a(i,typeof r!="symbol"?r+"":r,t),t);import{UAC as s}from"./UAC-DLBlKWjS.js";import{Map as m}from"./Map-BkyVcPMS.js";import{EntityMyPK as n}from"./EntityMyPK-D0wMUuTS.js";import{a as e}from"./MapExt-ID8szAKf.js";import{SFDBSrc as l}from"./SFDBSrc-CKRtQrV8.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./Entities-4-e8iIgz.js";import"./MapAttr-6nat0CLV.js";import"./Events-D9tOL1Ad.js";import"./SFTable-CgYldYQk.js";import"./EntityNoName-C09S8NE-.js";import"./BSEntity-Bv1K2Onq.js";class G extends n{constructor(t){super("TS.MapExt.GPEActiveDDL");o(this,"DescSearchtip",` 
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
