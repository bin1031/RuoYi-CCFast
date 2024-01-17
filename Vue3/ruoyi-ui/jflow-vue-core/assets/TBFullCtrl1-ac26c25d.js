var o=Object.defineProperty;var p=(E,t,u)=>t in E?o(E,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):E[t]=u;var r=(E,t,u)=>(p(E,typeof t!="symbol"?t+"":t,u),u);import{UAC as i}from"./UAC-676d9893.js";import{Map as F}from"./Map-66044b5f.js";import{EntityMyPK as m}from"./EntityMyPK-ff0d22d4.js";import{a as e}from"./MapExt-654d76d9.js";import{SFDBSrc as B}from"./SFDBSrc-ad42a8a8.js";import"./index-c0782845.js";import"./Attrs-af0ef745.js";import"./EnumLab-3cbd0812.js";import"./DataType-c108470b.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-bb84e50c.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-f2a56532.js";import"./RefMethod-3be73afa.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-1f94d1c1.js";import"./EnMapExt-8e17025c.js";import"./Entities-7798ee93.js";import"./MapAttr-0dab1663.js";import"./Events-141c34ea.js";import"./SFTable-f7ef0bc3.js";import"./EntityNoName-72fcdfcf.js";import"./BSEntity-170c4929.js";class H extends m{constructor(u){super("TS.MapExt.TBFullCtrl1");r(this,"Desc1",`
  #### \u8BF4\u660E
   - \u586B\u5145SQL\u5E2E\u52A9
   1. \u8BBE\u7F6E\u4E00\u4E2A\u67E5\u8BE2\u7684SQL\u8BED\u53E5\uFF0C\u8BE5SQL\u5FC5\u987B\u5305\u542B No, Name \u5217, \u7528\u4E0E\u5C55\u793A\u5FEB\u901F\u8865\u5168\u7684\u90E8\u5206\u3002
   1. \u8BE5SQL\u5FC5\u987B\u5305\u542B @Key \u5173\u952E\u5B57\uFF0C@Key \u8F93\u5165\u6587\u672C\u6846\u7684\u503C.
   1. SQL\u8FD4\u56DE\u7684\u5217\u4E0E\u5176\u4ED6\u5B57\u6BB5\u540D\u79F0\u4FDD\u6301\u4E00\u81F4\uFF0C\u5C31\u53EF\u4EE5\u5B8C\u6210\u63A7\u4EF6\u6570\u636E\u7684\u81EA\u52A8\u586B\u5145\u3002
   1. \u6BD4\u5982: SELECT No,Name FROM WF_Emp WHERE No LIKE '@Key%'
   1. \u4E3A\u9632\u6B62URL\u7F16\u7801\u89C4\u5B9Alike\u7684\u7B2C\u4E00\u4E2A%\u5199\u6210[%],\u5982\u679Clike '%@Key%' \u5199\u6210'[%]@Key%'
   - \u586B\u5145Url\u5E2E\u52A9
   1. \u8BBE\u7F6EURL\uFF0C\u8FD4\u56DE\u7684\u5FC5\u987B\u662Fjson\u683C\u5F0F\u3002
   1. \u6BD4\u5982: /App/Handler.ashx?DoType=Emps&Key=@Key
   1. @Key \u662F\u8F93\u5165\u7684\u5173\u952E\u5B57

 
  `);this.RefEnName="TS.Sys.MapExt",u&&(this.MyPK=u)}get HisUAC(){const u=new i;return u.IsDelete=!0,u.IsUpdate=!0,u.IsInsert=!0,u}get EnMap(){const u=new F("Sys_MapExt","\u6587\u672C\u6846\u81EA\u52A8\u5B8C\u6210");return u.AddMyPK(),u.AddDDLEntities(e.FK_DBSrc,"local","\u6570\u636E\u6E90",new B,!0,null,!1),u.AddTBStringDoc(e.Tag4,null,"\u641C\u7D22\u5217\u8868\u6570\u636E\u6E90\u914D\u7F6E:",!0,!1,!0,this.Desc1),this._enMap=u,this._enMap}}export{H as TBFullCtrl1};
