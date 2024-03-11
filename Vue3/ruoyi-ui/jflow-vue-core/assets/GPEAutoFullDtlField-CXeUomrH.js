var i=Object.defineProperty;var s=(r,e,t)=>e in r?i(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var a=(r,e,t)=>(s(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as p}from"./UAC-CJnUDkUl.js";import{Map as m}from"./Map-CLwG4W0y.js";import{EntityMyPK as u}from"./EntityMyPK-BnqUziEV.js";import{a as o}from"./MapExt-DHy7bX1T.js";import{G as l}from"./DataType-C5GXGwio.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./SFDBSrc-iKD5cDmp.js";import"./BSEntity-BTZV6UXd.js";class W extends u{constructor(t){super("TS.MapExt.GPEAutoFullDtlField");a(this,"JSDesc",` 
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
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new p;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new m("Sys_MapExt","对从表列求值");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddDDLSQL(o.Doc,null,"从表","SELECT No,Name From Sys_MapDtl WHERE FK_MapData='@FK_MapData'",!0),t.AddTBString(o.FK_MapData,null,"对应的表单",!1,!1,0,50,200,!0,this.DescDoc),t.AddTBString(o.Tag1,null,"输入列",!0,!1,0,50,200,!0,this.DescTag1),t.SetPopList("Tag1",l.sqlMapAttrNumberFields,!1,"200px","300px","选择字段","icon-people"),t.AddBoolean("Tag2",!1,"计算后要触发的脚本函数",!0,!0,!0,this.JSDesc),t.AddDDLStringEnum(o.Tag,"Sum","计算方式","@Sum=求和@Avg=求平均@Max=求最大@Min=求最小",!0,null,!1),t.AddBoolean("Tag3",!1,"对其它只读string字段进行大写转换",!0,!0,!0,this.JSDesc),t.AddTBString(o.Tag1,null,"只读字段名",!0,!0,0,50,200,!0,this.DescTag1),this._enMap=t,this._enMap}}export{W as GPEAutoFullDtlField};
