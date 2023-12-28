var p=Object.defineProperty;var m=(i,t,e)=>t in i?p(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var o=(i,t,e)=>(m(i,typeof t!="symbol"?t+"":t,e),e);import{DtlImpEn1 as r}from"./DtlImpEn1-9e831b47.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-287607fe.js";import{Node as s}from"./Node-f6973868.js";import"./index-68beeb37.js";import"./MapExt-1de51b77.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";import"./EntityNodeID-63d9a7e3.js";class y extends n{constructor(){super("DtlImp");o(this,"Desc3",`
  #### 帮助
   -下载excel模板
   - 填写数据
   - 执行导入
  
  `);this.PageTitle="从表导入",this.entity=new s,this.KeyOfEn="ImpModel",this.AddGroup("A","从表导入模式"),this.Blank("0","无,不设置(默认)","不设置导入."),this.AddEntity("1","表格查询模式（高级）",new r),this.AddEntity("2","Excel文件模式",new r,this.Desc3)}BtnClick(e,d,l){throw new Error("Method not implemented.")}AfterSave(e){}}export{y as DtlImp};
