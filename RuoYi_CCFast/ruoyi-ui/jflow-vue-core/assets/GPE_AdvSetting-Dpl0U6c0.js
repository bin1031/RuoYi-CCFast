var m=Object.defineProperty;var s=(o,e,t)=>e in o?m(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var i=(o,e,t)=>s(o,typeof e!="symbol"?e+"":e,t);import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-BVt_K_J6.js";import{Node as p,NodeAttr as l}from"./Node-Cu2WAVdc.js";import"./entry/index-HS4fR-_V-1762592299580.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";import"./Help-D0bDMZWg.js";import"./EntityNodeID-DbNJfI4u.js";class B extends d{constructor(){super("GPE_AdvSetting");i(this,"Desc1",`
  #### 帮助
   - 发送阻塞，就是让当前节点不能向下运动的规则。
   - 如果满足一定的条件，就不能让其向下运动。
   - 不向下运行的时候根据配置的内容提示。
`);this.PageTitle="发送阻塞高级设置"}Init(){this.entity=new p,this.KeyOfEn=l.BlockModel,this.SingleTextArea("4","阻塞信息","BlockAlert",this.Desc1,"请输入阻塞后的信息提示...")}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,n){if(t==r||t===n)throw new Error("Method not implemented.")}}export{B as GPE_AdvSetting};
