var p=Object.defineProperty;var F=(r,t,u)=>t in r?p(r,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[t]=u;var i=(r,t,u)=>(F(r,typeof t!="symbol"?t+"":t,u),u);import{FrmTrack as o}from"./FrmTrack-9d88b8e9.js";import{PageBaseGroupEdit as e}from"./PageBaseGroupEdit-b2704e46.js";import"./UAC-3c3c0630.js";import"./index-0aab8f33.js";import"./Map-9c0009b7.js";import"./Attrs-90aff911.js";import"./EnumLab-3cbd0812.js";import"./DataType-eee1cfff.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-704c412a.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-3984ea1a.js";import"./RefMethod-b30d71d8.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-4ee95c37.js";import"./EnMapExt-8e17025c.js";import"./DBAccess-e29e5a79.js";import"./EntityMyPK-bcb8a33b.js";import"./Entities-cd91e5c7.js";import"./Group-ab70f402.js";import"./EnumLab-d43291c1.js";import"./Page-34b19d96.js";class M extends e{constructor(){super("GPE_FrmTrack");i(this,"Desc0",` 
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
