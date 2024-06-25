var n=Object.defineProperty;var c=(e,t,r)=>t in e?n(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var i=(e,t,r)=>c(e,typeof t!="symbol"?t+"":t,r);import{FrmTrack as s}from"./FrmTrack-CegRnvk4.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DpGRAgv1.js";import"./entry/index-tRmWMWwT-1719280569339.js";import"./vue-C-gSZsqJ.js";import"./antd-DrG0JCrJ.js";import"./DBAccess-CwDGanXL.js";import"./Help-D0bDMZWg.js";class w extends a{constructor(){super("GPE_FrmTrack");i(this,"Desc0",` 
  #### 帮助
  - 

  #### 流程图
  - 

  
  `);i(this,"Desc1",` 
  #### 帮助
  - 只读状态下，仅仅可以查看工序，不能对工序进行编排.
  `);i(this,"Desc2",` 
  #### 帮助
  - 
....`);this.PageTitle="轨迹组件"}Init(){this.entity=new s,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","显示轨迹图",new s,this.Desc2),this.AddEntity("2","显示轨迹表",new s,this.Desc2)}BtnClick(r,o,m){if(r==o||r===m)throw new Error("Method not implemented.")}AfterSave(r,o){}}export{w as GPE_FrmTrack};
