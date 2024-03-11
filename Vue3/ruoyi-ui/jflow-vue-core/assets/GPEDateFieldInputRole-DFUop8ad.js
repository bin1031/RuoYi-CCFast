var a=Object.defineProperty;var i=(e,r,t)=>r in e?a(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var o=(e,r,t)=>(i(e,typeof r!="symbol"?r+"":r,t),t);import{UAC as m}from"./UAC-CJnUDkUl.js";import{Map as s}from"./Map-CLwG4W0y.js";import{EntityMyPK as n}from"./EntityMyPK-BnqUziEV.js";import{a as p}from"./MapExt-DHy7bX1T.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./SFDBSrc-iKD5cDmp.js";import"./BSEntity-BTZV6UXd.js";class b extends n{constructor(t){super("TS.MapExt.GPEDateFieldInputRole");o(this,"JSDesc",` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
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
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new s("Sys_MapExt","日期输入规则");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddTBString(p.FK_MapData,null,"表单ID",!0,!0,0,100,100),t.AddDDLStringEnum(p.Tag,"GTE","运算符","@GT=大于@GTE=大于等于@IT=小于@ITE=小于等于@EQ=等于@NEQ=不等于",!0,null,!1),t.AddDDLSQL(p.Tag1,null,"日期字段",`
     SELECT KeyOfEn as No, Name FROM Sys_MapAttr 
     WHERE MyDataType IN(6,7) AND UIVisible=1 AND UIIsEnable=1 AND FK_MapData='@FK_MapData'`,!0,null,!0),this._enMap=t,this._enMap}}export{b as GPEDateFieldInputRole};
