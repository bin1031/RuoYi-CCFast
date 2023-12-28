var m=Object.defineProperty;var p=(r,e,t)=>e in r?m(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var o=(r,e,t)=>(p(r,typeof e!="symbol"?e+"":e,t),t);import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-287607fe.js";import{Node as i,NodeAttr as s}from"./Node-f6973868.js";import"./index-68beeb37.js";import"./EntityNodeID-63d9a7e3.js";class c extends g{constructor(){super("GPE_Sln11");o(this,"FoolForm",`
  #### 说明

   - 设计方便，界面简洁清晰。
   - 字段的顺序可以通过拖拽实现移动,通过栅栏格来布局界面元素。
   - 可以通过定义文本属性来体现不同控件的展示要求（文本，单选，多选，定位，评分，多附件，地图，身份证识别等）满足表单要求。
 
  #### 图例
 -  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD.png "屏幕截图.png")
   
  #### 样式1
  - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/shagua.png "屏幕截图.png")

 
  #### 样式2
  - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/shagua2.png "屏幕截图.png")
   
  `);this.PageTitle="绑定单表单"}Init(){this.Btns="帮助",this.entity=new i,this.KeyOfEn=s.NodeFrmID,this.AddGroup("A","绑定单表单")}AfterSave(t,n){}BtnClick(t,n,a){}}export{c as GPE_Sln11};
