var a=Object.defineProperty;var A=(t,F,u)=>F in t?a(t,F,{enumerable:!0,configurable:!0,writable:!0,value:u}):t[F]=u;var E=(t,F,u)=>(A(t,typeof F!="symbol"?F+"":F,u),u);var e=(t,F,u)=>new Promise((B,o)=>{var l=i=>{try{r(u.next(i))}catch(n){o(n)}},C=i=>{try{r(u.throw(i))}catch(n){o(n)}},r=i=>i.done?B(i.value):Promise.resolve(i.value).then(l,C);r((u=u.apply(t,F)).next())});import{b as h,a as p}from"./MapExt-2c843579.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-25fa29e7.js";import{LinkAttr as m}from"./LinkAttr-ca6d393b.js";import"./UAC-3e026fe5.js";import"./index-4c6da1f8.js";import"./Map-96ba4633.js";import"./Attrs-b785e06a.js";import"./EnumLab-3cbd0812.js";import"./DataType-48ee2d0d.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-31c33995.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-a40a5e63.js";import"./RefMethod-97f6fdf6.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-881fa649.js";import"./EnMapExt-8e17025c.js";import"./EntityMyPK-2100ef52.js";import"./Entities-e458c776.js";import"./MapAttr-a69ca0ac.js";import"./Events-141c34ea.js";import"./SFTable-d8436e62.js";import"./EntityNoName-0d61f7f1.js";import"./SFDBSrc-129ff2bf.js";import"./BSEntity-ef077e23.js";import"./Group-ab70f402.js";import"./EnumLab-bbec08b6.js";import"./Page-b6f6a824.js";import"./Help-be517e8f.js";class X extends D{constructor(){super("GPE_ReadOnlyLink");E(this,"Desc0",`
  #### \u5E2E\u52A9
  - \u5B9A\u4E49: \u5BF9\u8F93\u5165\u7684\u5B57\u6BB5\u8FDB\u884C\u8BE6\u5C3D\u7684\u63CF\u8FF0\uFF0C\u6587\u5B57\u7279\u522B\u591A\uFF0C\u5C31\u9700\u8981\u6B64\u529F\u80FD.
  - \u6BD4\u5982: \u9879\u76EE\u7533\u62A5\u6D41\u7A0B\u4E2D\uFF0C\u5BF9\u9879\u76EE\u7684\u9884\u671F\u6548\u76CA\u8FDB\u884C\u63CF\u8FF0.
  #### \u6548\u679C\u56FE
  - \u6682\u65E0
  `);E(this,"HelpInfo",`
  #### \u5E2E\u52A9 
  - \u8BF7\u8F93\u5165\u8BE5\u5B57\u6BB5\u7684\u8BE6\u7EC6\u63CF\u8FF0\u4FE1\u606F.
  - \u652F\u6301markdown \u8BED\u6CD5, \u652F\u6301html.
  #### \u56FE\u4F8B
  - \u6682\u65E0
  #### \u8FD0\u884C\u56FE
  - \u6682\u65E0
  `);E(this,"UrlRightOpen",`
  #### \u5E2E\u52A9 
  - \u8BF7\u8F93\u5165\u8BE5\u5B57\u6BB5\u7684\u8BE6\u7EC6\u63CF\u8FF0\u4FE1\u606F.
  - \u652F\u6301markdown \u8BED\u6CD5, \u652F\u6301html.
  #### \u56FE\u4F8B
  - \u6682\u65E0
  #### \u8FD0\u884C\u56FE
  - \u6682\u65E0
  `);E(this,"UrlOpen",`
  #### \u5E2E\u52A9 
  - \u8BF7\u8F93\u5165\u8BE5\u5B57\u6BB5\u7684\u8BE6\u7EC6\u63CF\u8FF0\u4FE1\u606F.
  - \u683C\u5F0F: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - \u89E3\u6790\u540E\u7684\u683C\u5F0F: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - \u89E3\u6790\u8BF4\u660E, @BillNo,@JinE \u5C31\u662F\u5B57\u6BB5\u540D. \u89E3\u6790\u7684\u65F6\u5019\uFF0C\u4F1A\u628A\u5B57\u6BB5\u540D\u66FF\u6362\u6389.
  #### \u56FE\u4F8B
  - \u6682\u65E0
  #### \u8FD0\u884C\u56FE
  - \u6682\u65E0
  `);E(this,"UrlWinOpen",`
  #### \u5E2E\u52A9 
  - \u8BF7\u8F93\u5165\u8BE5\u5B57\u6BB5\u7684\u8BE6\u7EC6\u63CF\u8FF0\u4FE1\u606F.
  - \u683C\u5F0F: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - \u89E3\u6790\u540E\u7684\u683C\u5F0F: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - \u89E3\u6790\u8BF4\u660E, @BillNo,@JinE \u5C31\u662F\u5B57\u6BB5\u540D. \u89E3\u6790\u7684\u65F6\u5019\uFF0C\u4F1A\u628A\u5B57\u6BB5\u540D\u66FF\u6362\u6389.
  #### \u56FE\u4F8B
  - \u6682\u65E0
  #### \u8FD0\u884C\u56FE
  - \u6682\u65E0
  `);this.PageTitle="\u5B57\u6BB5\u503C\u94FE\u63A5"}Init(){return e(this,null,function*(){this.entity=new h,this.KeyOfEn=p.DoWay,yield this.entity.InitDataForMapAttr("ReadOnlyLink",this.GetRequestVal("PKVal")),this.AddGroup("A","\u5B57\u6BB5\u503C\u94FE\u63A5"),this.Blank("0","\u7981\u7528",this.Desc0),this.SingleTextArea("HelpInfo","\u5F39\u51FA\u5E2E\u52A9\u4FE1\u606F",p.Doc,"\u8BF7\u6309\u7167\u683C\u5F0F\u8F93\u5165\u5185\u5BB9",this.HelpInfo),this.SingleTB("UrlRightOpen","\u4FA7\u6ED1\u5F39\u51FAurl",p.Doc,this.UrlRightOpen,"\u8BF7\u8F93\u5165url"),this.AddEntity("UrlOpen","\u6A21\u6001\u5F39\u7A97",new m,this.UrlOpen,""),this.AddEntity("UrlWinOpen","\u65B0\u7A97\u53E3\u5F39\u51FAurl",new m,this.UrlWinOpen,"")})}AfterSave(u,B){if(u==B)throw new Error("Method not implemented.")}BtnClick(u,B,o){if(u==B||u===o)throw new Error("Method not implemented.")}}export{X as GPE_ReadOnlyLink};
