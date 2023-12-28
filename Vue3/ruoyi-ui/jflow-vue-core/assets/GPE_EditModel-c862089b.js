var o=Object.defineProperty;var p=(i,t,e)=>t in i?o(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var s=(i,t,e)=>(p(i,typeof t!="symbol"?t+"":t,e),e);import{MapDtl as r,MapDtlAttr as l}from"./MapDtl-427ad2c8.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./BSEntity-04e1e554.js";class g extends n{constructor(){super("GPE_EditModel");s(this,"Desc0",`  
  #### 帮助
  - 定义: 
  

  `);s(this,"Desc1",`
  #### 帮助
-  

  ...`);this.PageTitle="编辑模式"}Init(){this.entity=new r,this.KeyOfEn=l.EditModel,this.AddGroup("A","展示模式"),this.Blank("0","表格模式",this.Desc0),this.Blank("1","傻瓜表单",this.Desc0),this.Blank("2","开发者表单",this.Desc0)}BtnClick(e,a,d){}AfterSave(e,a){}}export{g as GPE_EditModel};
