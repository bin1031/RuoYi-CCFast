var n=Object.defineProperty;var c=(e,r,t)=>r in e?n(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var i=(e,r,t)=>(c(e,typeof r!="symbol"?r+"":r,t),t);import{FrmTrack as s}from"./FrmTrack-Bi4qlqtw.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-2OXnnMC6.js";import"./entry/index-BMprQAxk-1716860382361.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./DBAccess-CX4JAwUY.js";import"./Help-B-ydULcp.js";class w extends a{constructor(){super("GPE_FrmTrack");i(this,"Desc0",` 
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
....`);this.PageTitle="轨迹组件"}Init(){this.entity=new s,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","显示轨迹图",new s,this.Desc2),this.AddEntity("2","显示轨迹表",new s,this.Desc2)}BtnClick(t,o,m){if(t==o||t===m)throw new Error("Method not implemented.")}AfterSave(t,o){}}export{w as GPE_FrmTrack};
