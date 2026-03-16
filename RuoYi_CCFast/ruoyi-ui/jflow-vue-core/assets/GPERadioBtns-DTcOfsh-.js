import{SM as e,VT as t,_j as n,yj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends n{constructor(e){super(`TS.MapExt.GPERadioBtns`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new r(`Sys_MapExt`,``);return e.AddGroupAttr(`未完成`),e.AddMyPK(),e.AddTBString(t.Tag1,null,`执行JS脚本(可以为空)`,!0,!0,0,50,200,!0,this.JSDesc),e.AddTBString(t.Tag2,null,`Tip 提示信息(可以为空)`,!0,!0,0,50,200,!0,this.DescDoc),this._enMap=e,this._enMap}JSDesc=` 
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
   `};export{i as GPERadioBtns};