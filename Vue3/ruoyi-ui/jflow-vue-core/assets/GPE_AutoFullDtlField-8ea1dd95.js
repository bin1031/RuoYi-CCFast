var n=Object.defineProperty;var A=(F,t,u)=>t in F?n(F,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):F[t]=u;var p=(F,t,u)=>(A(F,typeof t!="symbol"?t+"":t,u),u);var B=(F,t,u)=>new Promise((o,E)=>{var e=i=>{try{r(u.next(i))}catch(m){E(m)}},l=i=>{try{r(u.throw(i))}catch(m){E(m)}},r=i=>i.done?o(i.value):Promise.resolve(i.value).then(e,l);r((u=u.apply(F,t)).next())});import{b as C,a as s}from"./MapExt-d9f1af76.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-99df2ccc.js";import{GPEAutoFullDtlField as D}from"./GPEAutoFullDtlField-4b784ef6.js";import"./UAC-e94b40bb.js";import"./index-0641fe48.js";import"./Map-fd3e5682.js";import"./Attrs-5fe87dc4.js";import"./EnumLab-3cbd0812.js";import"./DataType-bee683d2.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-a6bcf71f.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-67c5e345.js";import"./RefMethod-9839f923.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-7eaa2cb6.js";import"./EnMapExt-8e17025c.js";import"./EntityMyPK-c5fcd9a6.js";import"./Entities-4ebab633.js";import"./MapAttr-f82b3975.js";import"./Events-141c34ea.js";import"./SFTable-bf63541d.js";import"./EntityNoName-e68c96f9.js";import"./SFDBSrc-fa0bc296.js";import"./BSEntity-d22394fe.js";import"./Group-ab70f402.js";import"./EnumLab-d43291c1.js";import"./Page-34b19d96.js";class U extends a{constructor(){super("GPE_AutoFullDtlField");p(this,"Desc0",`
  #### \u5E2E\u52A9
   - \u4E0D\u542F\u7528\uFF1A\u4E0D\u5BF9\u4E3B\u8868\u5B57\u6BB5\u8FDB\u884C\u4ECE\u8868\u5217\u7684\u6570\u5B66\u8BA1\u7B97\u3002
   - \u5BF9\u4ECE\u8868\u5217\u6C42\u503C\uFF1A\u5F53\u524D\u662F\u4E3B\u8868\u5B57\u6BB5\uFF0C\u5BF9\u4ECE\u8868\u7684\u5217\u8FDB\u884C\u6C42\u548C\u3001\u5E73\u5747\u3001\u6700\u5927\u3001\u6700\u5C0F\u8BA1\u7B97. 
  #### \u6548\u679C\u56FE
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "\u5C4F\u5E55\u622A\u56FE.png") 
  `);p(this,"Desc1",`

  #### \u5E2E\u52A9
  - \u5F53\u524D\u662F\u4E3B\u8868\u5B57\u6BB5\uFF0C\u5BF9\u4ECE\u8868\u7684\u5217\u8FDB\u884C\u6C42\u548C\u3001\u5E73\u5747\u3001\u6700\u5927\u3001\u6700\u5C0F\u8BA1\u7B97.  
  - \u70B9\u51FB\u8BBE\u7F6E\u8FDB\u5165\u8BE6\u7EC6\u8BBE\u7F6E.
  - \u914D\u7F6E\u56FE\u4F8B1
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan.png "\u5C4F\u5E55\u622A\u56FE.png") 
  - \u914D\u7F6E\u56FE\u4F8B2
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan2.png "\u5C4F\u5E55\u622A\u56FE.png") 

  - \u8FD0\u884C\u56FE\u4F8B
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "\u5C4F\u5E55\u622A\u56FE.png") 

  `);this.PageTitle="\u5BF9\u4ECE\u8868\u5217\u6C42\u503C"}Init(){return B(this,null,function*(){this.entity=new C,this.KeyOfEn=s.DoWay,yield this.entity.InitDataForMapAttr("NumEnterLimit",this.GetRequestVal("PKVal")),this.AddGroup("A","\u5BF9\u4ECE\u8868\u5217\u6C42\u503C"),this.Blank("0","\u4E0D\u542F\u7528",this.Desc0),this.AddEntity("1","\u542F\u7528\u8BBE\u7F6E",new D,this.Desc1)})}AfterSave(u,o){if(u==o)throw new Error("Method not implemented.")}BtnClick(u,o,E){if(u==o||u===E)throw new Error("Method not implemented.")}}export{U as GPE_AutoFullDtlField};
