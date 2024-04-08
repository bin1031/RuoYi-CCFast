var F=Object.defineProperty;var h=(o,r,t)=>r in o?F(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var p=(o,r,t)=>(h(o,typeof r!="symbol"?r+"":r,t),t);var a=(o,r,t)=>new Promise((m,i)=>{var c=e=>{try{s(t.next(e))}catch(n){i(n)}},l=e=>{try{s(t.throw(e))}catch(n){i(n)}},s=e=>e.done?m(e.value):Promise.resolve(e.value).then(c,l);s((t=t.apply(o,r)).next())});import{G as f}from"./DataType-DLHOqlKk.js";import{PageBaseGroupEdit as N}from"./PageBaseGroupEdit-DgcXJ_Ar.js";import{Node as d,NodeAttr as g}from"./Node-CivpQJpf.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./UAC-BKWMK1_Q.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityNodeID-DD1b-uX3.js";import"./Entities-CWTuYybL.js";class U extends N{constructor(){super("GPE_FrmPos");p(this,"DescCurrentFrm",`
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
