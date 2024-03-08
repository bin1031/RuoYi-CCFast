var d=Object.defineProperty;var c=(F,t,u)=>t in F?d(F,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):F[t]=u;var e=(F,t,u)=>(c(F,typeof t!="symbol"?t+"":t,u),u);var p=(F,t,u)=>new Promise((o,r)=>{var E=i=>{try{m(u.next(i))}catch(s){r(s)}},a=i=>{try{m(u.throw(i))}catch(s){r(s)}},m=i=>i.done?o(i.value):Promise.resolve(i.value).then(E,a);m((u=u.apply(F,t)).next())});import{G as l}from"./DataType-48ee2d0d.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-25fa29e7.js";import{Node as n,NodeAttr as B}from"./Node-3f295d8f.js";import"./index-4c6da1f8.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-31c33995.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Group-ab70f402.js";import"./EnumLab-bbec08b6.js";import"./Page-b6f6a824.js";import"./Help-be517e8f.js";import"./UAC-3e026fe5.js";import"./Map-96ba4633.js";import"./Attrs-b785e06a.js";import"./EnumLab-3cbd0812.js";import"./Attr-a40a5e63.js";import"./RefMethod-97f6fdf6.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-881fa649.js";import"./EnMapExt-8e17025c.js";import"./EntityNodeID-87cd3cc2.js";import"./Entities-e458c776.js";class M extends A{constructor(){super("GPE_FrmPos");e(this,"DescCurrentFrm",`
  #### \u8BF4\u660E
   - \u662F\u4F7F\u7528\u5F53\u524D\u8282\u70B9\u7684\u8868\u5355.
  `);e(this,"DescEtc",`
  #### \u5E2E\u52A9
   - \u652F\u6301\u7F16\u5199js,Html\u6A21\u5F0F\uFF0C\u4F7F\u7528\u5BCC\u6587\u672C\u7F16\u8F91\u5668\u5F00\u53D1.
  #### \u6837\u5F0F
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "\u5C4F\u5E55\u622A\u56FE.png")
  
  `);e(this,"DescPri",`
  #### \u5E2E\u52A9
   - \u652F\u6301\u7F16\u5199js,Html\u6A21\u5F0F\uFF0C\u4F7F\u7528\u5BCC\u6587\u672C\u7F16\u8F91\u5668\u5F00\u53D1.
  #### \u6837\u5F0F
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "\u5C4F\u5E55\u622A\u56FE.png")
  
  `);this.PageTitle="\u8868\u5355\u5F15\u7528",this.Btns="\u5E2E\u52A9"}Init(){this.entity=new n,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","\u5F15\u7528\u4F4D\u7F6E"),this.Blank("0","\u5F53\u524D\u8282\u70B9\u8868\u5355",this.DescCurrentFrm),this.SelectItemsByList("1","\u5F15\u7528\u5176\u4ED6\u8282\u70B9\u8868\u5355",this.DescEtc,!1,l.sqlNodeFrmList,B.NodeFrmID)}AfterSave(u,o){return p(this,null,function*(){if(u==="0"){const r=new n;r.NodeID=this.PKVal,yield r.Retrieve(),r.NodeFrmID="",yield r.Update()}})}BtnClick(u,o,r){if(u==o||u===r)throw new Error("Method not implemented.")}}export{M as GPE_FrmPos};
