var s=Object.defineProperty;var n=(i,r,t)=>r in i?s(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(n(i,typeof r!="symbol"?r+"":r,t),t);import{FrmTrack as m}from"./FrmTrack-Dgf7qntE.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-CI9JuRQD.js";import"./UAC-Bf0Kp6Qe.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./EntityNoName-VgCDnIhS.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-DA3mfcIE.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class O extends c{constructor(){super("GPE_FrmTrack");o(this,"Desc0",` 
  #### 帮助
  - 

  #### 流程图
  - 

  
  `);o(this,"Desc1",` 
  #### 帮助
  - 只读状态下，仅仅可以查看工序，不能对工序进行编排.
  `);o(this,"Desc2",` 
  #### 帮助
  - 
....`);this.PageTitle="轨迹组件"}Init(){this.entity=new m,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","显示轨迹图",new m,this.Desc2),this.AddEntity("2","显示轨迹表",new m,this.Desc2)}BtnClick(t,p,e){if(t==p||t===e)throw new Error("Method not implemented.")}AfterSave(t,p){}}export{O as GPE_FrmTrack};
