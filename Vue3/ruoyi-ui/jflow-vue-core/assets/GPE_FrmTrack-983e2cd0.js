var c=Object.defineProperty;var a=(r,e,t)=>e in r?c(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var i=(r,e,t)=>(a(r,typeof e!="symbol"?e+"":e,t),t);import{FrmTrack as s}from"./FrmTrack-c2e600dd.js";import{PageBaseGroupEdit as m}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./EntityNodeID-63d9a7e3.js";import"./Node-f6973868.js";class D extends m{constructor(){super("GPE_FrmTrack");i(this,"Desc0",` 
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
....`);this.PageTitle="轨迹组件"}Init(){this.entity=new s,this.KeyOfEn="FrmTrackSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","显示轨迹图",new s,this.Desc2),this.AddEntity("2","显示轨迹表",new s,this.Desc2)}BtnClick(t,o,n){if(t==o||t===n)throw new Error("Method not implemented.")}AfterSave(t,o){}}export{D as GPE_FrmTrack};
