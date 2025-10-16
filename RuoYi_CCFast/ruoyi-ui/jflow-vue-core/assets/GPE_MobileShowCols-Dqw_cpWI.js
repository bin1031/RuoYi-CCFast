var l=Object.defineProperty;var a=(t,e,i)=>e in t?l(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var o=(t,e,i)=>a(t,typeof e!="symbol"?e+"":e,i);import{MapDtl as p,MapDtlAttr as r}from"./MapDtl-C7TvvuKs.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-ldXH8Jb7.js";import"./entry/index-BMZcAQo7-1760608356090.js";import"./vue-BLfRiYCM.js";import"./antd-cEIZCWN5.js";import"./Help-D0bDMZWg.js";class b extends h{constructor(){super("GPE_MobileShowCols");o(this,"Desc0",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `);o(this,"Desc1",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`);this.PageTitle="字段展现模式"}Init(){this.entity=new p,this.KeyOfEn=r.MobileShowModel,this.AddGroup("A","展示模式"),this.Blank("0","新页面展示",this.Desc0),this.Blank("1","表格展示",this.Desc0)}BtnClick(i,s,n){}AfterSave(i,s){}}export{b as GPE_MobileShowCols};
