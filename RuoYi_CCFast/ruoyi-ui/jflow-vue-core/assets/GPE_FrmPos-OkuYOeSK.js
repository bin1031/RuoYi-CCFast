var F=Object.defineProperty;var f=(i,e,t)=>e in i?F(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var m=(i,e,t)=>f(i,typeof e!="symbol"?e+"":e,t);var d=(i,e,t)=>new Promise((s,r)=>{var c=o=>{try{n(t.next(o))}catch(a){r(a)}},l=o=>{try{n(t.throw(o))}catch(a){r(a)}},n=o=>o.done?s(o.value):Promise.resolve(o.value).then(c,l);n((t=t.apply(i,e)).next())});import{O as h}from"./entry/index-DY8n7aG7-1763381859104.js";import{PageBaseGroupEdit as N}from"./PageBaseGroupEdit-CLMTjP9h.js";import{Node as p,NodeAttr as g}from"./Node-C1DQI_xo.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./Help-D0bDMZWg.js";import"./EntityNodeID-YbvEcpvC.js";class k extends N{constructor(){super("GPE_FrmPos");m(this,"DescCurrentFrm",`
  #### 说明
   - 是使用当前节点的表单.
  `);m(this,"DescEtc",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);m(this,"DescPri",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);this.PageTitle="表单引用"}Init(){this.entity=new p,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","引用位置"),this.Blank("0","当前节点表单",this.DescCurrentFrm),this.SelectItemsByList("1","引用其他节点表单",this.DescEtc,!1,h.sqlNodeFrmList,g.NodeFrmID)}AfterSave(t,s){return d(this,null,function*(){if(t==="0"){const r=new p;r.NodeID=this.PKVal,yield r.Retrieve(),r.NodeFrmID="",yield r.Update()}})}BtnClick(t,s,r){if(t==s||t===r)throw new Error("Method not implemented.")}}export{k as GPE_FrmPos};
