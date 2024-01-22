var i=Object.defineProperty;var E=(r,t,u)=>t in r?i(r,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[t]=u;var e=(r,t,u)=>(E(r,typeof t!="symbol"?t+"":t,u),u);import{UAC as p}from"./UAC-5bc1d326.js";import{Map as m}from"./Map-55986bca.js";import{EntityMyPK as s}from"./EntityMyPK-5a188d2b.js";import{a as o}from"./MapExt-5a8145a6.js";import"./index-8a15b059.js";import"./Attrs-ef03de4d.js";import"./EnumLab-3cbd0812.js";import"./DataType-57fba94e.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-d81fa60b.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-cd224c61.js";import"./RefMethod-7fec4e24.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-b33b4225.js";import"./EnMapExt-8e17025c.js";import"./Entities-b55583a4.js";import"./MapAttr-da7a457a.js";import"./Events-141c34ea.js";import"./SFTable-f4749d7a.js";import"./EntityNoName-7677bc9d.js";import"./SFDBSrc-dc0c3573.js";import"./BSEntity-c0946ef2.js";class O extends s{constructor(u){super("TS.MapExt.GPERadioBtns");e(this,"JSDesc",` 
  #### \u8BF4\u660E
  \u8BA1\u7B97\u540E\u8981\u89E6\u53D1\u7684\u811A\u672C\u51FD\u6570(\u6BD4\u5982:\u6C42\u548C\u4EE5\u540E\u8981\u6FC0\u6D3B\u7684function)\uFF0C\u8BE5\u811A\u672C\u8981\u6C42\u5199\u5165\u5230:DataUserJSLabMyFromID_Self.js
   `);e(this,"DescTag1",` 
   #### \u8BF4\u660E
   - zhoupeng \u8865\u5145
    `);e(this,"DescDoc",` 
  #### \u8BF4\u660E
  - SQL\u683C\u5F0F\u4E3A:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL\u683C\u5F0F\u4E3A:
  - /DataUser/Handler.ashx?xxx=sss 
  - \u65B9\u6CD5\u7684\u683C\u5F0F\u4E3A:
  - MyFunName
   `);u&&(this.MyPK=u)}get HisUAC(){const u=new p;return u.IsDelete=!0,u.IsUpdate=!0,u.IsInsert=!0,u}get EnMap(){const u=new m("Sys_MapExt","");return u.AddGroupAttr("\u672A\u5B8C\u6210"),u.AddMyPK(),u.AddTBString(o.Tag1,null,"\u6267\u884CJS\u811A\u672C(\u53EF\u4EE5\u4E3A\u7A7A)",!0,!0,0,50,200,!0,this.JSDesc),u.AddTBString(o.Tag2,null,"Tip \u63D0\u793A\u4FE1\u606F(\u53EF\u4EE5\u4E3A\u7A7A)",!0,!0,0,50,200,!0,this.DescDoc),this._enMap=u,this._enMap}}export{O as GPERadioBtns};
