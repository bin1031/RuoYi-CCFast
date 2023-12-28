var a=Object.defineProperty;var r=(i,e,t)=>e in i?a(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var s=(i,e,t)=>(r(i,typeof e!="symbol"?e+"":e,t),t);import{MapDtl as p,MapDtlAttr as o}from"./MapDtl-427ad2c8.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./BSEntity-04e1e554.js";class A extends h{constructor(){super("GPE_MobileShowCols");s(this,"Desc0",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `);s(this,"Desc1",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`);this.PageTitle="字段展现模式"}Init(){this.entity=new p,this.KeyOfEn=o.EditModel,this.AddGroup("A","展示模式"),this.Blank("0","新页面展示",this.Desc0),this.SingleTextArea("1","列表展示",o.ShowCols,"多个字段用逗号分开",this.Desc1)}BtnClick(t,l,n){}AfterSave(t,l){}}export{A as GPE_MobileShowCols};
