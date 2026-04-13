import{ZP as e,bF as t,cP as n,hD as r,iP as i}from"./mobile-app-CtoiDAbU.js";var a=class extends i{constructor(e){super(`TS.MapExt.GPEDtlDateFiledMaxMin`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new n(`Sys_MapExt`,`对从表列求值`);return t.AddGroupAttr(`基本设置`),t.AddMyPK(),t.AddDDLSQL(r.Doc,null,`从表`,e.SQLOfAutoFullDtlField,!0),t.AddTBString(r.FK_MapData,null,`对应的表单`,!1,!1,0,50,200,!0,this.DescDoc),t.AddTBString(r.Tag1,null,`输入列`,!0,!1,0,50,200,!0,this.DescTag1),t.SetPopList(`Tag1`,e.sqlMapAttrDTFields,!1,`200px`,`300px`,`选择字段`,`icon-people`),t.AddDDLStringEnum(r.Tag,`Max`,`计算方式`,`@Max=求最大@Min=求最小`,!0),this._enMap=t,this._enMap}JSDesc=` 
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