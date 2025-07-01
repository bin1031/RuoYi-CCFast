var l=Object.defineProperty;var a=(t,e,i)=>e in t?l(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var o=(t,e,i)=>a(t,typeof e!="symbol"?e+"":e,i);import{MapDtl as p,MapDtlAttr as r}from"./MapDtl-CZNb2zOe.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-BCnS2zyc.js";import"./entry/index-Br7ZFFRK-1751329685562.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./Help-D0bDMZWg.js";class b extends h{constructor(){super("GPE_MobileShowCols");o(this,"Desc0",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `);o(this,"Desc1",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`);this.PageTitle="字段展现模式"}Init(){this.entity=new p,this.KeyOfEn=r.MobileShowModel,this.AddGroup("A","展示模式"),this.Blank("0","新页面展示",this.Desc0),this.Blank("1","表格展示",this.Desc0)}BtnClick(i,s,n){}AfterSave(i,s){}}export{b as GPE_MobileShowCols};
