var u=Object.defineProperty;var l=(a,t,e)=>t in a?u(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var r=(a,t,e)=>(l(a,typeof t!="symbol"?t+"":t,e),e);import{r as n,aT as s,ay as o,U as i,q as p}from"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";class S extends n{constructor(e){super("TS.MapExt.GPEAutoFullDtlField");r(this,"JSDesc",` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `);r(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);r(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new i;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("Sys_MapExt","对从表列求值");return e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddDDLSQL(s.Doc,null,"从表","SELECT No,Name From Sys_MapDtl WHERE FK_MapData='@FK_MapData'",!0),e.AddTBString(s.FK_MapData,null,"对应的表单",!1,!1,0,50,200,!0,this.DescDoc),e.AddTBString(s.Tag1,null,"输入列",!0,!1,0,50,200,!0,this.DescTag1),e.SetPopList("Tag1",o.sqlMapAttrNumberFields,!1,"200px","300px","选择字段","icon-people"),e.AddBoolean("Tag2",!1,"计算后要触发的脚本函数",!0,!0,!0,this.JSDesc),e.AddDDLStringEnum(s.Tag,"Sum","计算方式","@Sum=求和@Avg=求平均@Max=求最大@Min=求最小",!0,null,!1),e.AddBoolean("Tag3",!1,"对其它只读string字段进行大写转换",!0,!0,!0,this.JSDesc),e.AddTBString(s.Tag1,null,"只读字段名",!0,!0,0,50,200,!0,this.DescTag1),this._enMap=e,this._enMap}}export{S as GPEAutoFullDtlField};
