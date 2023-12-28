var p=Object.defineProperty;var s=(i,e,t)=>e in i?p(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var o=(i,e,t)=>(s(i,typeof e!="symbol"?e+"":e,t),t);import{a as d,M as h}from"./MapExt-1de51b77.js";import{DtlImpEn1 as m}from"./DtlImpEn1-9e831b47.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class u extends E{constructor(){super("GPE_DtlImp");o(this,"Desc3",`
  #### 帮助
   -下载excel模板
   - 填写数据
   - 执行导入
  
  `);this.PageTitle="从表导入"}Init(){this.entity=new d,this.KeyOfEn=h.DoWay,this.AddGroup("A","从表导入模式"),this.Blank("0","无,不设置(默认)","不设置导入."),this.AddEntity("1","表格查询模式（高级）",new m),this.AddEntity("2","Excel文件模式",new m,this.Desc3)}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,n){if(t==r||t===n)throw new Error("Method not implemented.")}}export{u as GPE_DtlImp};
