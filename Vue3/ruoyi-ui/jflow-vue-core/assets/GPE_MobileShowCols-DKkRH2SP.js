var m=Object.defineProperty;var s=(o,t,i)=>t in o?m(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var r=(o,t,i)=>(s(o,typeof t!="symbol"?t+"":t,i),i);import{MapDtl as l,MapDtlAttr as p}from"./MapDtl-Df2ZCrLD.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DWmnA9gq.js";import"./UAC-C7rnFDyS.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./Map-DG7CJ33j.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DrcXN9Uj.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityMyPK-BTNpWrZP.js";import"./Entities-CpY6kRvo.js";import"./EntityNoName-C1d3eDmu.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class q extends a{constructor(){super("GPE_MobileShowCols");r(this,"Desc0",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `);r(this,"Desc1",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`);this.PageTitle="字段展现模式"}Init(){this.entity=new l,this.KeyOfEn=p.EditModel,this.AddGroup("A","展示模式"),this.Blank("0","新页面展示",this.Desc0),this.SingleTextArea("1","列表展示",p.ShowCols,"多个字段用逗号分开",this.Desc1)}BtnClick(i,e,h){}AfterSave(i,e){}}export{q as GPE_MobileShowCols};
