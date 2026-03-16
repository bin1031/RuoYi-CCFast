import{SM as e,VT as t,_j as n,nM as r,yj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends n{constructor(e){super(`TS.MapExt.GPEDateFieldInputRole`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new i(`Sys_MapExt`,`日期输入规则`);return e.AddGroupAttr(`基本设置`),e.AddMyPK(),e.AddTBString(t.FK_MapData,null,`表单ID`,!0,!0,0,100,100),e.AddDDLStringEnum(t.Tag,`GTE`,`运算符`,`@GT=大于@GTE=大于等于@IT=小于@ITE=小于等于@EQ=等于@NEQ=不等于`,!0,null,!1),e.AddDDLSQL(t.Tag1,null,`日期字段`,r.SQLOfDateFieldInputRole,!0,null,!0),this._enMap=e,this._enMap}JSDesc=` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `;DescTag1=` 
   #### 说明
   - zhoupeng 补充
    `;DescDoc=` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `};export{a as t};