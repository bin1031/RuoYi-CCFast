var s=Object.defineProperty;var n=(i,r,t)=>r in i?s(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(n(i,typeof r!="symbol"?r+"":r,t),t);import{FrmTrack as m}from"./FrmTrack-JKCjHXSu.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-CUb8Z-Oh.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./DBAccess-D5vxlfsn.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class j extends c{constructor(){super("GPE_FrmTrack");o(this,"Desc0",` 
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
....`);this.PageTitle="轨迹组件"}Init(){this.entity=new m,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","显示轨迹图",new m,this.Desc2),this.AddEntity("2","显示轨迹表",new m,this.Desc2)}BtnClick(t,p,e){if(t==p||t===e)throw new Error("Method not implemented.")}AfterSave(t,p){}}export{j as GPE_FrmTrack};
