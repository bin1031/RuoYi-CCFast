var p=Object.defineProperty;var n=(i,t,r)=>t in i?p(i,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):i[t]=r;var e=(i,t,r)=>n(i,typeof t!="symbol"?t+"":t,r);import{FrmTrack as o}from"./FrmTrack-C_2K7i1Y.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-QiUnm-Al.js";import"./entry/index-BCWrzsVG-1735294999673.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./DBAccess-DTad-DLH.js";import"./SFTable-C_2SOo-I.js";import"./SFDBSrc-wqbIWIuu.js";import"./SFPara-Bf_eR331.js";import"./SFColumn-zpgHf3pY.js";import"./MapAttr-Ct-effyk.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./Help-D0bDMZWg.js";class P extends c{constructor(){super("GPE_FrmTrack");e(this,"Desc0",` 
  #### 帮助
  - 

  #### 流程图
  - 

  
  `);e(this,"Desc1",` 
  #### 帮助
  - 只读状态下，仅仅可以查看工序，不能对工序进行编排.
  `);e(this,"Desc2",` 
  #### 帮助
  - 
....`);this.PageTitle="轨迹组件"}Init(){this.entity=new o,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","显示轨迹图",new o,this.Desc2),this.AddEntity("2","显示轨迹表",new o,this.Desc2)}BtnClick(r,m,s){if(r==m||r===s)throw new Error("Method not implemented.")}AfterSave(r,m){}}export{P as GPE_FrmTrack};
