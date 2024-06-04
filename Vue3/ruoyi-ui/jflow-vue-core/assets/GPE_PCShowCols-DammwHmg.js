var r=Object.defineProperty;var a=(i,t,e)=>t in i?r(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var s=(i,t,e)=>(a(i,typeof t!="symbol"?t+"":t,e),e);import{MapDtl as p,MapDtlAttr as o}from"./MapDtl-CUPtCyWR.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-CpQYhv2v.js";import"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./Help-B-ydULcp.js";class A extends h{constructor(){super("GPE_PCShowCols");s(this,"Desc0",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `);s(this,"Desc1",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`);this.PageTitle="字段展现模式"}Init(){this.entity=new p,this.KeyOfEn=o.EditModel,this.AddGroup("A","展示模式"),this.Blank("0","显示全部",this.Desc0),this.SingleTextArea("1","显示部分字段",o.ShowCols,"多个字段用逗号分开",this.Desc1)}BtnClick(e,l,n){}AfterSave(e,l){}}export{A as GPE_PCShowCols};
