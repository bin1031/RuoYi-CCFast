var d=Object.defineProperty;var c=(F,t,u)=>t in F?d(F,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):F[t]=u;var o=(F,t,u)=>(c(F,typeof t!="symbol"?t+"":t,u),u);var p=(F,t,u)=>new Promise((e,r)=>{var E=i=>{try{m(u.next(i))}catch(s){r(s)}},a=i=>{try{m(u.throw(i))}catch(s){r(s)}},m=i=>i.done?e(i.value):Promise.resolve(i.value).then(E,a);m((u=u.apply(F,t)).next())});import{G as l}from"./DataType-eee1cfff.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-b2704e46.js";import{Node as n,NodeAttr as B}from"./Node-e59e5578.js";import"./index-0aab8f33.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-704c412a.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Group-ab70f402.js";import"./EnumLab-d43291c1.js";import"./Page-34b19d96.js";import"./UAC-3c3c0630.js";import"./Map-9c0009b7.js";import"./Attrs-90aff911.js";import"./EnumLab-3cbd0812.js";import"./Attr-3984ea1a.js";import"./RefMethod-b30d71d8.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-4ee95c37.js";import"./EnMapExt-8e17025c.js";import"./EntityNodeID-9c67f2ac.js";import"./Entities-cd91e5c7.js";class q extends A{constructor(){super("GPE_FrmPos");o(this,"DescCurrentFrm",`
  #### \u8BF4\u660E
   - \u662F\u4F7F\u7528\u5F53\u524D\u8282\u70B9\u7684\u8868\u5355.
  `);o(this,"DescEtc",`
  #### \u5E2E\u52A9
   - \u652F\u6301\u7F16\u5199js,Html\u6A21\u5F0F\uFF0C\u4F7F\u7528\u5BCC\u6587\u672C\u7F16\u8F91\u5668\u5F00\u53D1.
  #### \u6837\u5F0F
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "\u5C4F\u5E55\u622A\u56FE.png")
  
  `);o(this,"DescPri",`
  #### \u5E2E\u52A9
   - \u652F\u6301\u7F16\u5199js,Html\u6A21\u5F0F\uFF0C\u4F7F\u7528\u5BCC\u6587\u672C\u7F16\u8F91\u5668\u5F00\u53D1.
  #### \u6837\u5F0F
  ![\u8F93\u5165\u56FE\u7247\u8BF4\u660E](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "\u5C4F\u5E55\u622A\u56FE.png")
  
  `);this.PageTitle="\u8868\u5355\u5F15\u7528",this.Btns="\u5E2E\u52A9"}Init(){this.entity=new n,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","\u5F15\u7528\u4F4D\u7F6E"),this.Blank("0","\u5F53\u524D\u8282\u70B9\u8868\u5355",this.DescCurrentFrm),this.SelectItemsByList("1","\u5F15\u7528\u5176\u4ED6\u8282\u70B9\u8868\u5355",this.DescEtc,!1,l.sqlNodeFrmList,B.NodeFrmID)}AfterSave(u,e){return p(this,null,function*(){if(u==="0"){const r=new n;r.NodeID=this.PKVal,yield r.Retrieve(),r.NodeFrmID="",yield r.Update()}})}BtnClick(u,e,r){if(u==e||u===r)throw new Error("Method not implemented.")}}export{q as GPE_FrmPos};
