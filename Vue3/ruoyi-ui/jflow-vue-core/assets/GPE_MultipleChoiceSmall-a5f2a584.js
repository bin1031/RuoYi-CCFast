var a=Object.defineProperty;var B=(t,i,u)=>i in t?a(t,i,{enumerable:!0,configurable:!0,writable:!0,value:u}):t[i]=u;var E=(t,i,u)=>(B(t,typeof i!="symbol"?i+"":i,u),u);var p=(t,i,u)=>new Promise((e,o)=>{var r=F=>{try{l(u.next(F))}catch(m){o(m)}},C=F=>{try{l(u.throw(F))}catch(m){o(m)}},l=F=>F.done?e(F.value):Promise.resolve(F.value).then(r,C);l((u=u.apply(t,i)).next())});import{b as s,a as n}from"./MapExt-2c843579.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-25fa29e7.js";import{SysEnumMains as A}from"./SysEnumMain-513f2c81.js";import{SFTables as h}from"./SFTable-d8436e62.js";import"./UAC-3e026fe5.js";import"./index-4c6da1f8.js";import"./Map-96ba4633.js";import"./Attrs-b785e06a.js";import"./EnumLab-3cbd0812.js";import"./DataType-48ee2d0d.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-31c33995.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-a40a5e63.js";import"./RefMethod-97f6fdf6.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-881fa649.js";import"./EnMapExt-8e17025c.js";import"./EntityMyPK-2100ef52.js";import"./Entities-e458c776.js";import"./MapAttr-a69ca0ac.js";import"./Events-141c34ea.js";import"./Group-ab70f402.js";import"./EnumLab-bbec08b6.js";import"./Page-b6f6a824.js";import"./Help-be517e8f.js";import"./EntityNoName-0d61f7f1.js";import"./SysEnum-187b0996.js";import"./SFDBSrc-129ff2bf.js";import"./BSEntity-ef077e23.js";class Z extends c{constructor(){super("GPE_MultipleChoiceSmall");E(this,"Desc0",`
  #### \u5E2E\u52A9
   - \u5C31\u662F\u7528\u6237\u5F55\u5165\u76F8\u5BF9\u56FA\u5B9A\u7684\u6587\u672C\u65F6\uFF0C\u5728\u6587\u672C\u6846\u91CC\u63D0\u524D\u8F93\u5165\u76F8\u5173\u7684\u9009\u9879\uFF0C\u53EF\u4EE5\u76F4\u63A5\u8FDB\u884C\u591A\u9009\u64CD\u4F5C\u3002
  #### \u5E94\u7528\u573A\u666F
   - \u6BD4\u5982\uFF0C\u8BF7\u5047\u7C7B\u578B\uFF0C\u51FA\u884C\u65B9\u5F0F\u7B49
  #### \u6548\u679C\u56FE
  - \u6309\u6587\u672C\u8F93\u5165\u7684\u503C
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "\u5C4F\u5E55\u622A\u56FE.png")
  - \u6309\u7CFB\u7EDF\u5916\u952E\u8868\u8BA1\u7B97
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "\u5C4F\u5E55\u622A\u56FE.png")

  `);E(this,"Desc1",`
  #### \u8BF4\u660E
  \u503C\u7528\u9017\u53F7\u5206\u5F00,\u6BD4\u5982: \u98DE\u673A,\u706B\u8F66,\u8F6E\u8239,\u706B\u7BAD,\u5176\u4ED6 
  #### \u914D\u7F6E\u56FE
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmallPeizhi.png "\u5C4F\u5E55\u622A\u56FE.png")
  #### \u6548\u679C\u56FE
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "\u5C4F\u5E55\u622A\u56FE.png")
  
  `);E(this,"Desc2",`
  #### \u8BF4\u660E
  \u7CFB\u7EDF\u7528\u679A\u4E3E\u503C\u4F5C\u4E3A\u8BE5\u5B57\u6BB5\u7684\u591A\u9009.
  #### \u6548\u679C\u56FE
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "\u5C4F\u5E55\u622A\u56FE.png")
  
  `);E(this,"Desc3",`
  #### \u8BF4\u660E
  \u7CFB\u7EDF\u7528\u7CFB\u7EDF\u5916\u952E\u4F5C\u4E3A\u8BE5\u5B57\u6BB5\u7684\u591A\u9009.
  #### \u6548\u679C\u56FE
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "\u5C4F\u5E55\u622A\u56FE.png")
  
  `);this.PageTitle="\u5C0F\u8303\u56F4\u591A\u9009"}Init(){return p(this,null,function*(){this.entity=new s,this.KeyOfEn=n.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSmall",this.GetRequestVal("PKVal")),this.AddGroup("A","\u5C0F\u8303\u56F4\u591A\u9009"),this.Blank("0","\u4E0D\u8BBE\u7F6E",this.Desc0),this.SingleTB("1","\u6309\u6587\u672C\u8F93\u5165\u7684\u503C","Tag1",this.Desc1,""),this.SingleDDLEntities("2","\u6309\u7167\u679A\u4E3E\u503C","Tag1",this.Desc2,new A,!1),this.SingleDDLEntities("3","\u6309\u7167\u7CFB\u7EDF\u5916\u952E\u8868\u8BA1\u7B97","Tag1",this.Desc3,new h,!1),this.SingleTBSQL("4","\u6309\u7167SQL\u8BA1\u7B97","Tag4","\u67E5\u8BE2sql\u8FD4\u56DENo,Name\u4E24\u5217")})}AfterSave(u,e){if(u==e)throw new Error("Method not implemented.")}BtnClick(u,e,o){if(u==e||u===o)throw new Error("Method not implemented.")}}export{Z as GPE_MultipleChoiceSmall};
