var o=Object.defineProperty;var p=(r,t,u)=>t in r?o(r,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[t]=u;var E=(r,t,u)=>(p(r,typeof t!="symbol"?t+"":t,u),u);import{UAC as a}from"./UAC-3e026fe5.js";import{Map as D}from"./Map-96ba4633.js";import{EntityMyPK as s}from"./EntityMyPK-2100ef52.js";import{a as e}from"./MapExt-2c843579.js";import{SFDBSrc as n}from"./SFDBSrc-129ff2bf.js";import"./index-4c6da1f8.js";import"./Attrs-b785e06a.js";import"./EnumLab-3cbd0812.js";import"./DataType-48ee2d0d.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-31c33995.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-a40a5e63.js";import"./RefMethod-97f6fdf6.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-881fa649.js";import"./EnMapExt-8e17025c.js";import"./Entities-e458c776.js";import"./MapAttr-a69ca0ac.js";import"./Events-141c34ea.js";import"./SFTable-d8436e62.js";import"./EntityNoName-0d61f7f1.js";import"./BSEntity-ef077e23.js";class H extends s{constructor(u){super("TS.MapExt.GPEActiveDDL");E(this,"DescSearchtip",` 
  #### \u8BF4\u660E
  - \u663E\u793A\u5728\u641C\u7D22\u6587\u672C\u6846\u7684\u80CC\u666F\u6587\u5B57.
  - \u8F93\u5165\u57CE\u5E02\u540D\u79F0,\u6BD4\u5982:beijing,bj,\u8FDB\u884C\u641C\u7D22.
  - \u4EBA\u5458\u7684\u7F16\u53F7,\u540D\u79F0,\u62FC\u97F3,\u8FDB\u884C\u6A21\u7CCA\u641C\u7D22.
   `);E(this,"DescTag1",` 
   #### \u8BF4\u660E
   - zhoupeng \u8865\u5145
    `);E(this,"DescDoc",` 
  #### \u8BF4\u660E
  - SQL\u683C\u5F0F\u4E3A:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL\u683C\u5F0F\u4E3A:
  - /DataUser/Handler.ashx?xxx=sss 
  - \u65B9\u6CD5\u7684\u683C\u5F0F\u4E3A:
  - MyFunName
   `);u&&(this.MyPK=u)}get HisUAC(){const u=new a;return u.IsDelete=!1,u.IsUpdate=!0,u.IsInsert=!1,u}get EnMap(){const u=new D("Sys_MapExt","\u7EA7\u8054\u4E0B\u62C9\u6846");u.AddGroupAttr("\u57FA\u672C\u8BBE\u7F6E"),u.AddMyPK(),u.AddTBString(e.FK_MapData,null,"\u8868\u5355ID",!0,!0,0,50,200),u.AddTBString(e.ExtModel,null,"ActiveDDL",!1,!1,0,50,200),u.AddTBString(e.ExtType,null,"ActiveDDL",!1,!1,0,50,200),u.AddTBString(e.AttrOfOper,null,"\u5F53\u524D\u5B57\u6BB5",!0,!0,0,50,200);const i=`
    SELECT KeyOfEn AS No, Name FROM Sys_MapAttr WHERE FK_MapData='@FK_MapData' 
    AND UIContralType=2  
    `;return u.AddDDLSQL(e.AttrsOfActive,null,"\u8054\u52A8\u7684\u5B57\u6BB5",i,!0),u.AddDDLSysEnum(e.DBType,0,"\u6570\u636E\u6E90\u7C7B\u578B",!0,!0,"DBType","@0=\u6267\u884CSQL@1=\u6267\u884Curl\u8FD4\u56DEJSON@2=\u6267\u884CCCFromRef.js\u8FD4\u56DEJSON",null,!1),u.AddDDLEntities(e.FK_DBSrc,"local","\u6570\u636E\u6E90",new n,!0,null,!1),u.AddTBString(e.Doc,null,"\u6570\u636E\u6E90\u8868\u8FBE\u5F0F",!0,!1,0,50,200,!0,this.DescDoc),this._enMap=u,this._enMap}}export{H as GPEActiveDDL};
