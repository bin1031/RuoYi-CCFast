var s=Object.defineProperty;var E=(a,t,e)=>t in a?s(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var n=(a,t,e)=>E(a,typeof t!="symbol"?t+"":t,e);import{n as u,U as o,h as i,L as p}from"./entry/index-DvfQ_1dU-1755742809327.js";import{a as r}from"./MapExt-CAd4f4eL.js";import"./vue-DIUZ-5Ar.js";import"./antd-DgRu8-Aq.js";class M extends u{constructor(e){super("TS.MapExt.GPEDateFieldInputRole");n(this,"JSDesc",` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `);n(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);n(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new o;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new i("Sys_MapExt","日期输入规则");return e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString(r.FK_MapData,null,"表单ID",!0,!0,0,100,100),e.AddDDLStringEnum(r.Tag,"GTE","运算符","@GT=大于@GTE=大于等于@IT=小于@ITE=小于等于@EQ=等于@NEQ=不等于",!0,null,!1),e.AddDDLSQL(r.Tag1,null,"日期字段",p.SQLOfDateFieldInputRole,!0,null,!0),this._enMap=e,this._enMap}}export{M as GPEDateFieldInputRole};
