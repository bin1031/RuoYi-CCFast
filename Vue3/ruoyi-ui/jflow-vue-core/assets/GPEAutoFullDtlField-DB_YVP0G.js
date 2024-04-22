var o=Object.defineProperty;var i=(r,e,t)=>e in r?o(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var s=(r,e,t)=>(i(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as p}from"./UAC-Bf0Kp6Qe.js";import{e as a,M as u}from"./Map-DTegMGFL.js";import{EntityMyPK as l}from"./EntityMyPK-CpIVflHZ.js";import{G as n}from"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityNoName-VgCDnIhS.js";import"./Entities-CpXplQzw.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";class P extends l{constructor(t){super("TS.MapExt.GPEAutoFullDtlField");s(this,"JSDesc",` 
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
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new p;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new u("Sys_MapExt","对从表列求值");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddDDLSQL(a.Doc,null,"从表","SELECT No,Name From Sys_MapDtl WHERE FK_MapData='@FK_MapData'",!0),t.AddTBString(a.FK_MapData,null,"对应的表单",!1,!1,0,50,200,!0,this.DescDoc),t.AddTBString(a.Tag1,null,"输入列",!0,!1,0,50,200,!0,this.DescTag1),t.SetPopList("Tag1",n.sqlMapAttrNumberFields,!1,"200px","300px","选择字段","icon-people"),t.AddBoolean("Tag2",!1,"计算后要触发的脚本函数",!0,!0,!0,this.JSDesc),t.AddDDLStringEnum(a.Tag,"Sum","计算方式","@Sum=求和@Avg=求平均@Max=求最大@Min=求最小",!0,null,!1),t.AddBoolean("Tag3",!1,"对其它只读string字段进行大写转换",!0,!0,!0,this.JSDesc),t.AddTBString(a.Tag1,null,"只读字段名",!0,!0,0,50,200,!0,this.DescTag1),this._enMap=t,this._enMap}}export{P as GPEAutoFullDtlField};
