var a=Object.defineProperty;var c=(r,t,e)=>t in r?a(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var i=(r,t,e)=>c(r,typeof t!="symbol"?t+"":t,e);import{b1 as s}from"./entry/index-Bji4p783-1752833097746.js";import{PageBaseGroupEdit as m}from"./PageBaseGroupEdit-D0kIewRS.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";import"./Help-D0bDMZWg.js";class D extends m{constructor(){super("GPE_FrmTrack");i(this,"Desc0",` 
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
....`);this.PageTitle="轨迹组件"}Init(){this.entity=new s,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","显示轨迹图",new s,this.Desc2),this.AddEntity("2","显示轨迹表",new s,this.Desc2)}BtnClick(e,o,n){if(e==o||e===n)throw new Error("Method not implemented.")}AfterSave(e,o){}}export{D as GPE_FrmTrack};
