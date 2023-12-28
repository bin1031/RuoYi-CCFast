var F=Object.defineProperty;var h=(s,t,e)=>t in s?F(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var m=(s,t,e)=>(h(s,typeof t!="symbol"?t+"":t,e),e);var d=(s,t,e)=>new Promise((o,r)=>{var l=i=>{try{n(e.next(i))}catch(a){r(a)}},p=i=>{try{n(e.throw(i))}catch(a){r(a)}},n=i=>i.done?o(i.value):Promise.resolve(i.value).then(l,p);n((e=e.apply(s,t)).next())});import{eX as f}from"./index-68beeb37.js";import{PageBaseGroupEdit as N}from"./PageBaseGroupEdit-287607fe.js";import{Node as c,NodeAttr as g}from"./Node-f6973868.js";import"./EntityNodeID-63d9a7e3.js";class w extends N{constructor(){super("GPE_FrmPos");m(this,"DescCurrentFrm",`
  #### 说明
   - 是使用当前节点的表单.
  `);m(this,"DescEtc",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);m(this,"DescPri",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);this.PageTitle="表单引用",this.Btns="帮助"}Init(){this.entity=new c,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","引用位置"),this.Blank("0","当前节点表单",this.DescCurrentFrm),this.SelectItemsByList("1","引用其他节点表单",this.DescEtc,!1,f.sqlNodeFrmList,g.NodeFrmID)}AfterSave(e,o){return d(this,null,function*(){if(e==="0"){const r=new c;r.NodeID=this.PKVal,yield r.Retrieve(),r.NodeFrmID="",yield r.Update()}})}BtnClick(e,o,r){if(e==o||e===r)throw new Error("Method not implemented.")}}export{w as GPE_FrmPos};
