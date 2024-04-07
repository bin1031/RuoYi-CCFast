var F=Object.defineProperty;var h=(o,r,t)=>r in o?F(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var p=(o,r,t)=>(h(o,typeof r!="symbol"?r+"":r,t),t);var a=(o,r,t)=>new Promise((m,i)=>{var c=e=>{try{s(t.next(e))}catch(n){i(n)}},l=e=>{try{s(t.throw(e))}catch(n){i(n)}},s=e=>e.done?m(e.value):Promise.resolve(e.value).then(c,l);s((t=t.apply(o,r)).next())});import{G as f}from"./DataType-DpTs4Ny-.js";import{PageBaseGroupEdit as N}from"./PageBaseGroupEdit-CUb8Z-Oh.js";import{Node as d,NodeAttr as g}from"./Node-2ZXNXprW.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./UAC-DLBlKWjS.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityNodeID-F9BNU81t.js";import"./Entities-4-e8iIgz.js";class U extends N{constructor(){super("GPE_FrmPos");p(this,"DescCurrentFrm",`
  #### 说明
   - 是使用当前节点的表单.
  `);p(this,"DescEtc",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);p(this,"DescPri",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);this.PageTitle="表单引用",this.Btns="帮助"}Init(){this.entity=new d,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","引用位置"),this.Blank("0","当前节点表单",this.DescCurrentFrm),this.SelectItemsByList("1","引用其他节点表单",this.DescEtc,!1,f.sqlNodeFrmList,g.NodeFrmID)}AfterSave(t,m){return a(this,null,function*(){if(t==="0"){const i=new d;i.NodeID=this.PKVal,yield i.Retrieve(),i.NodeFrmID="",yield i.Update()}})}BtnClick(t,m,i){if(t==m||t===i)throw new Error("Method not implemented.")}}export{U as GPE_FrmPos};
