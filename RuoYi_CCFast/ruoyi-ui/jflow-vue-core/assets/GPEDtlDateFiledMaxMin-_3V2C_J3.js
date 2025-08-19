var i=Object.defineProperty;var o=(a,t,e)=>t in a?i(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var s=(a,t,e)=>o(a,typeof t!="symbol"?t+"":t,e);import{n as l,U as p,h as u,N as n}from"./entry/index-CEUR48pE-1755333736758.js";import{a as r}from"./MapExt-CPOFzNmJ.js";import"./vue-BCFGkJ-A.js";import"./antd-0zMMSKla.js";class x extends l{constructor(e){super("TS.MapExt.GPEDtlDateFiledMaxMin");s(this,"JSDesc",` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `);s(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);s(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new p;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new u("Sys_MapExt","对从表列求值");return e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddDDLSQL(r.Doc,null,"从表",n.SQLOfAutoFullDtlField,!0),e.AddTBString(r.FK_MapData,null,"对应的表单",!1,!1,0,50,200,!0,this.DescDoc),e.AddTBString(r.Tag1,null,"输入列",!0,!1,0,50,200,!0,this.DescTag1),e.SetPopList("Tag1",n.sqlMapAttrDTFields,!1,"200px","300px","选择字段","icon-people"),e.AddDDLStringEnum(r.Tag,"Max","计算方式","@Max=求最大@Min=求最小",!0),this._enMap=e,this._enMap}}export{x as GPEDtlDateFiledMaxMin};
