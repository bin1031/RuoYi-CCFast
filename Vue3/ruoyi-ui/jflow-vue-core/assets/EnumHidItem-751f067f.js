var i=Object.defineProperty;var m=(r,t,u)=>t in r?i(r,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[t]=u;var E=(r,t,u)=>(m(r,typeof t!="symbol"?t+"":t,u),u);import{UAC as o}from"./UAC-dc6622bc.js";import{Map as s}from"./Map-b61a8645.js";import{EntityMyPK as a}from"./EntityMyPK-4a6df16d.js";import{a as e}from"./MapExt-7517a826.js";import"./index-4c4dabc4.js";import"./Attrs-00035ec4.js";import"./EnumLab-3cbd0812.js";import"./DataType-3ed4ce4c.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-63048e84.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-20cc6993.js";import"./RefMethod-ee7caf91.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-6163fa71.js";import"./EnMapExt-8e17025c.js";import"./Entities-f8f3afcb.js";import"./MapAttr-0689bd45.js";import"./Events-141c34ea.js";import"./SFTable-4cb0d776.js";import"./EntityNoName-32b52c9b.js";import"./SFDBSrc-f0f1d570.js";import"./BSEntity-6054bffa.js";class P extends a{constructor(u){super("TS.MapExt.EnumHidItem");E(this,"Desc1",`
  #### \u8BF4\u660E
   - \u8BBE\u7F6E\u683C\u5F0F
   - @0=1,2,3
   - @1=4,5
   - \u6807\u8BC6\u5F53\u9009\u9879\u662F0\u7684\u65F6\u5019,\u679A\u4E3E\u503C\u9690\u85CF1,2,3 \u5F53\u9009\u9879=1\u7684\u65F6\u5019\uFF0C\u9690\u85CF4,5.
   #### \u679A\u4E3E\u503C
   - \u8BF7\u6253\u5F00\u679A\u4E3E\u5E93\u67E5\u770B, \u5BF9\u5E94\u7684IntKey.
   - \u4E5F\u53EF\u4EE5\u901A\u8FC7,select * from sys_enum WHERE EnumKey='xxxxx' \u67E5\u770B \u679A\u4E3E\u7684\u952E\u503C.
  `);this.RefEnName="TS.Sys.MapExt",u&&(this.MyPK=u)}get HisUAC(){const u=new o;return u.IsDelete=!0,u.IsUpdate=!0,u.IsInsert=!0,u}get EnMap(){const u=new s("Sys_MapExt","\u70B9\u51FB\u4E8B\u4EF6\u9690\u85CF\u9009\u9879");u.AddMyPK(),u.AddTBString(e.FK_MapData,null,"\u8868\u5355ID",!0,!0,100);const p=`
    SELECT KeyOfEn as No, Name FROM Sys_MapAttr 
    WHERE LGType=1 AND UIVisible=1 AND UIIsEnable=1 AND FK_MapData='@FK_MapData' AND KeyOfEn!='@AttrKey'`;return u.AddDDLSQL(e.Tag,null,"\u8054\u52A8\u7684\u63A7\u4EF6",p,!0,null,!1,100),u.AddTBStringDoc(e.Tag4,null,"\u914D\u7F6E\u9879",!0,!1,!0,this.Desc1),this._enMap=u,this._enMap}}export{P as EnumHidItem};
