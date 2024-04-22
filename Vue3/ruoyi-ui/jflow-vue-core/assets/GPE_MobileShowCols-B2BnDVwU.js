var m=Object.defineProperty;var s=(o,t,i)=>t in o?m(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var r=(o,t,i)=>(s(o,typeof t!="symbol"?t+"":t,i),i);import{MapDtl as l,MapDtlAttr as p}from"./MapDtl-DpsEhfi9.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CI9JuRQD.js";import"./UAC-Bf0Kp6Qe.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./EntityNoName-VgCDnIhS.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class v extends a{constructor(){super("GPE_MobileShowCols");r(this,"Desc0",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `);r(this,"Desc1",`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`);this.PageTitle="字段展现模式"}Init(){this.entity=new l,this.KeyOfEn=p.EditModel,this.AddGroup("A","展示模式"),this.Blank("0","新页面展示",this.Desc0),this.SingleTextArea("1","列表展示",p.ShowCols,"多个字段用逗号分开",this.Desc1)}BtnClick(i,e,h){}AfterSave(i,e){}}export{v as GPE_MobileShowCols};
