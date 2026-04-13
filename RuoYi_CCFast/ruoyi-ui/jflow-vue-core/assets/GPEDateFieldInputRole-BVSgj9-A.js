import{ZP as e,bF as t,cP as n,hD as r,iP as i}from"./mobile-app-CtoiDAbU.js";var a=class extends i{constructor(e){super(`TS.MapExt.GPEDateFieldInputRole`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new n(`Sys_MapExt`,`日期输入规则`);return t.AddGroupAttr(`基本设置`),t.AddMyPK(),t.AddTBString(r.FK_MapData,null,`表单ID`,!0,!0,0,100,100),t.AddDDLStringEnum(r.Tag,`GTE`,`运算符`,`@GT=大于@GTE=大于等于@IT=小于@ITE=小于等于@EQ=等于@NEQ=不等于`,!0,null,!1),t.AddDDLSQL(r.Tag1,null,`日期字段`,e.SQLOfDateFieldInputRole,!0,null,!0),this._enMap=t,this._enMap}JSDesc=` 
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