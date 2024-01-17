var p=Object.defineProperty;var F=(r,t,u)=>t in r?p(r,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[t]=u;var i=(r,t,u)=>(F(r,typeof t!="symbol"?t+"":t,u),u);import{FrmTrack as o}from"./FrmTrack-60981cdd.js";import{PageBaseGroupEdit as e}from"./PageBaseGroupEdit-509447b9.js";import"./UAC-676d9893.js";import"./index-c0782845.js";import"./Map-66044b5f.js";import"./Attrs-af0ef745.js";import"./EnumLab-3cbd0812.js";import"./DataType-c108470b.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-bb84e50c.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-f2a56532.js";import"./RefMethod-3be73afa.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-1f94d1c1.js";import"./EnMapExt-8e17025c.js";import"./DBAccess-d19b9000.js";import"./EntityMyPK-ff0d22d4.js";import"./Entities-7798ee93.js";import"./Group-ab70f402.js";import"./EnumLab-d43291c1.js";import"./Page-34b19d96.js";class M extends e{constructor(){super("GPE_FrmTrack");i(this,"Desc0",` 
  #### \u5E2E\u52A9
  - 

  #### \u6D41\u7A0B\u56FE
  - 

  
  `);i(this,"Desc1",` 
  #### \u5E2E\u52A9
  - \u53EA\u8BFB\u72B6\u6001\u4E0B\uFF0C\u4EC5\u4EC5\u53EF\u4EE5\u67E5\u770B\u5DE5\u5E8F\uFF0C\u4E0D\u80FD\u5BF9\u5DE5\u5E8F\u8FDB\u884C\u7F16\u6392.
  `);i(this,"Desc2",` 
  #### \u5E2E\u52A9
  - 
....`);this.PageTitle="\u8F68\u8FF9\u7EC4\u4EF6"}Init(){this.entity=new o,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","\u7EC4\u4EF6\u72B6\u6001"),this.Blank("0","\u7981\u7528",this.Desc0),this.AddEntity("1","\u663E\u793A\u8F68\u8FF9\u56FE",new o,this.Desc2),this.AddEntity("2","\u663E\u793A\u8F68\u8FF9\u8868",new o,this.Desc2)}BtnClick(u,E,m){if(u==E||u===m)throw new Error("Method not implemented.")}AfterSave(u,E){}}export{M as GPE_FrmTrack};
