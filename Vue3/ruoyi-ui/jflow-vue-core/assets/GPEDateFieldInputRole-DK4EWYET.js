var p=Object.defineProperty;var i=(r,e,t)=>e in r?p(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var a=(r,e,t)=>(i(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as m}from"./UAC-CDxo8lnT.js";import{e as o,M as s}from"./Map-R7LKWN_C.js";import{EntityMyPK as n}from"./EntityMyPK-DhpZMrPv.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-D4WUbkqR.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityNoName-Dlr8WPKc.js";import"./Entities-Dh922teF.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";class h extends n{constructor(t){super("TS.MapExt.GPEDateFieldInputRole");a(this,"JSDesc",` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `);a(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);a(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new s("Sys_MapExt","日期输入规则");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddTBString(o.FK_MapData,null,"表单ID",!0,!0,0,100,100),t.AddDDLStringEnum(o.Tag,"GTE","运算符","@GT=大于@GTE=大于等于@IT=小于@ITE=小于等于@EQ=等于@NEQ=不等于",!0,null,!1),t.AddDDLSQL(o.Tag1,null,"日期字段",`
     SELECT KeyOfEn as No, Name FROM Sys_MapAttr 
     WHERE MyDataType IN(6,7) AND UIVisible=1 AND UIIsEnable=1 AND FK_MapData='@FK_MapData'`,!0,null,!0),this._enMap=t,this._enMap}}export{h as GPEDateFieldInputRole};
