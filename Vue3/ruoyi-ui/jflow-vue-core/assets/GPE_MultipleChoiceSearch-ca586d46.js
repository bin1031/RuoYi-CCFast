var l=Object.defineProperty;var h=(E,t,u)=>t in E?l(E,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):E[t]=u;var o=(E,t,u)=>(h(E,typeof t!="symbol"?t+"":t,u),u);var a=(E,t,u)=>new Promise((F,i)=>{var e=r=>{try{c(u.next(r))}catch(m){i(m)}},p=r=>{try{c(u.throw(r))}catch(m){i(m)}},c=r=>r.done?F(r.value):Promise.resolve(r.value).then(e,p);c((u=u.apply(E,t)).next())});import{b as C,a as n}from"./MapExt-2c843579.js";import{MultipleChoiceSearchEn1 as s}from"./MultipleChoiceSearchEn1-5fd5d642.js";import{MultipleChoiceSearchEn2 as D}from"./MultipleChoiceSearchEn2-210708b8.js";import{PageBaseGroupEdit as M}from"./PageBaseGroupEdit-25fa29e7.js";import{MapAttr as B}from"./MapAttr-a69ca0ac.js";import"./UAC-3e026fe5.js";import"./index-4c6da1f8.js";import"./Map-96ba4633.js";import"./Attrs-b785e06a.js";import"./EnumLab-3cbd0812.js";import"./DataType-48ee2d0d.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-31c33995.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-a40a5e63.js";import"./RefMethod-97f6fdf6.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-881fa649.js";import"./EnMapExt-8e17025c.js";import"./EntityMyPK-2100ef52.js";import"./Entities-e458c776.js";import"./SFTable-d8436e62.js";import"./EntityNoName-0d61f7f1.js";import"./SFDBSrc-129ff2bf.js";import"./BSEntity-ef077e23.js";import"./Group-ab70f402.js";import"./EnumLab-bbec08b6.js";import"./Page-b6f6a824.js";import"./Help-be517e8f.js";import"./Events-141c34ea.js";class $ extends M{constructor(){super("GPE_MultipleChoiceSearch");o(this,"Desc0",`
  #### \u5E2E\u52A9
   - \u5728\u914D\u7F6E\u9875\u9762\u4E2D\u914D\u7F6E\u597D\u6570\u636E\u6E90\uFF0C\u90A3\u4E48\u5F55\u5165\u7684\u65F6\u5019\u53EF\u4EE5\u6839\u636E\u5F55\u5165\u7684\u5173\u952E\u8BCD\uFF0C\u641C\u7D20\u51FA\u76F8\u5173\u7684\u5185\u5BB9\u3002
  #### \u5E94\u7528\u573A\u666F
   - \u6BD4\u5982\uFF0C\u7533\u8BF7\u4EBA\uFF0C\u7533\u8BF7\u539F\u56E0\u7B49\uFF1B
  #### \u641C\u7D22\u9009\u62E9-\u6548\u679C\u56FE
  - \u641C\u7D22\u9009\u62E9
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "\u5C4F\u5E55\u622A\u56FE.png")
  #### \u641C\u7D22+\u8F93\u5165\u591A\u9009-\u6548\u679C\u56FE
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "\u5C4F\u5E55\u622A\u56FE.png")
  `);o(this,"Desc1",`
  #### \u5E2E\u52A9
   - \u641C\u7D22\u9009\u62E9:\u9009\u62E9\u7684\u8303\u56F4\u5FC5\u987B\u662F\u5728\u6570\u636E\u6E90\u4E2D.
   - \u53EF\u4EE5\u901A\u8FC7\u5173\u952E\u5B57\uFF0C\u8FDB\u884C\u641C\u7D22\u6570\u636E\u6E90\u7684\u5185\u5BB9.
  #### \u914D\u7F6E\u56FE
  
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi.png "\u6570\u636E\u6E90\u914D\u7F6E")
  #### \u6548\u679C\u56FE
  
   - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "\u8FD0\u884C\u6548\u679C")
  `);o(this,"Desc2",`
  #### \u5E2E\u52A9
  - \u641C\u7D22\u9009\u62E9+\u8F93\u5165\u591A\u9009:\u9009\u62E9\u7684\u8303\u56F4\u662F\u6570\u636E\u6E90\u4E2D\u7684\uFF0C\u4E5F\u53EF\u4EE5\u662F\u5F55\u5165\u7684.
  - \u53EF\u4EE5\u901A\u8FC7\u5173\u952E\u5B57\uFF0C\u8FDB\u884C\u641C\u7D22\u6570\u636E\u6E90\u7684\u5185\u5BB9\u8FDB\u884C\u9009\u62E9\u4E5F\u53EF\u4EE5\u8F93\u5165\u6570\u636E.
  #### \u914D\u7F6E\u56FE
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi2.png "\u6570\u636E\u6E90\u914D\u7F6E")
  #### \u6548\u679C\u56FE
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "\u5C4F\u5E55\u622A\u56FE.png")
  `);this.PageTitle="\u641C\u7D22\u9009\u62E9"}BtnClick(u,F,i){if(u==F||u===i)throw new Error("Method not implemented.")}AfterSave(u,F){return a(this,null,function*(){if(u!="None"){let i=this.GetRequestVal("PKVal");i.endsWith("_MultipleChoiceSearch")&&(i=i.replace("_MultipleChoiceSearch",""));const e=new B,p=i;e.setPKVal(i+"T"),(yield e.RetrieveFromDBSources())==0&&(e.setPKVal(p),yield e.RetrieveFromDBSources(),e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert())}if(u==F)throw new Error("Method not implemented.")})}Init(){return a(this,null,function*(){this.entity=new C,this.KeyOfEn=n.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSearch",this.GetRequestVal("PKVal")),this.AddGroup("A","\u641C\u7D22\u9009\u62E9"),this.Blank("0","\u4E0D\u8BBE\u7F6E",this.Desc0),this.AddEntity("1","\u641C\u7D22\u9009\u62E9",new s,this.Desc1),this.AddEntity("2","\u641C\u7D22\u9009\u62E9+\u8F93\u5165\u591A\u9009",new D,this.Desc2)})}}export{$ as GPE_MultipleChoiceSearch};
