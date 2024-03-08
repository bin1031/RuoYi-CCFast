var r=Object.defineProperty;var o=(t,u,F)=>u in t?r(t,u,{enumerable:!0,configurable:!0,writable:!0,value:F}):t[u]=F;var E=(t,u,F)=>(o(t,typeof u!="symbol"?u+"":u,F),F);import{MapDtl as p,MapDtlAttr as e}from"./MapDtl-4afa4df5.js";import{PageBaseGroupEdit as m}from"./PageBaseGroupEdit-25fa29e7.js";import"./UAC-3e026fe5.js";import"./index-4c6da1f8.js";import"./Map-96ba4633.js";import"./Attrs-b785e06a.js";import"./EnumLab-3cbd0812.js";import"./DataType-48ee2d0d.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-31c33995.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-a40a5e63.js";import"./RefMethod-97f6fdf6.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-881fa649.js";import"./EnMapExt-8e17025c.js";import"./EntityNoName-0d61f7f1.js";import"./Entities-e458c776.js";import"./BSEntity-ef077e23.js";import"./Group-ab70f402.js";import"./EnumLab-bbec08b6.js";import"./Page-b6f6a824.js";import"./Help-be517e8f.js";class K extends m{constructor(){super("GPE_EditModel");E(this,"Desc0",`  
  #### \u5E2E\u52A9
  - \u4F7F\u7528\u8868\u683C\u7684\u65B9\u5F0F\u7F16\u8F91\u6570\u636E\uFF0C\u5982\u4E0B\u56FE.
  - \u9002\u7528\u4E8E\u5217\u8F83\u5C11\uFF0C\u6570\u636E\u91CF\u5C0F\uFF0C\u7F16\u8F91\u7B80\u5355\u76F4\u89C2. 
  #### \u56FE\u4F8B
  - \u8868\u683C\u6A21\u5F0F
  -
  `);E(this,"Desc1",`
  #### \u5E2E\u52A9
  - \u4F7F\u7528\u8868\u5355\u7684\u65B9\u5F0F\u7F16\u8F91\u6570\u636E\uFF0C\u5982\u4E0B\u56FE.
  - \u9002\u7528\u4E8E\u5217\u8F83\u591A\uFF0C\u6709\u5B59\u8868\uFF0C\u7F16\u8F91\u65B0\u5EFA\u9700\u8981\u5F39\u7A97.  
  #### \u5217\u8868\u56FE\u4F8B
  - \u70B9\u51FB\u7EA2\u8272\u7684\u533A\u57DF\uFF0C\u65B0\u5EFA\u4E0E\u7F16\u8F91.
  - \u5217\u8868\u7684\u6570\u636E\u90FD\u662F\u53EA\u8BFB\u7684.
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "\u8868\u683C\u6A21\u5F0F")  
  #### \u7F16\u8F91\u56FE\u4F8B
  - \u4ECE\u8868\u5C31\u662F\u4E00\u4E2A\u65B0\u7684\u8868\u5355.
  - ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card2.png "\u8868\u683C\u6A21\u5F0F")  
  - \u53EF\u4EE5\u4F7F\u7528\u3010\u4FDD\u5B58\u5E76\u65B0\u5EFA\u3011\uFF0C\u3010\u5220\u9664\u3011\u7B49\u64CD\u4F5C.
  `);E(this,"Desc2",`
  #### \u5E2E\u52A9
  - \u540C\u7ECF\u5178\u8868\u5355\uFF0C\u53EA\u662F\u8868\u5355\u7684\u5C55\u793A\u4E0D\u540C.

  
  `);this.PageTitle="\u7F16\u8F91\u6A21\u5F0F"}Init(){this.entity=new p,this.KeyOfEn=e.EditModel,this.AddGroup("A","\u5C55\u793A\u6A21\u5F0F"),this.Blank("0","\u8868\u683C\u6A21\u5F0F(\u9ED8\u8BA4)",this.Desc0),this.Blank("1","\u7ECF\u5178\u8868\u5355",this.Desc1),this.Blank("2","\u5F00\u53D1\u8005\u8868\u5355",this.Desc2)}BtnClick(F,i,C){}AfterSave(F,i){}}export{K as GPE_EditModel};
