var F=Object.defineProperty;var h=(o,r,t)=>r in o?F(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var p=(o,r,t)=>(h(o,typeof r!="symbol"?r+"":r,t),t);var a=(o,r,t)=>new Promise((e,i)=>{var c=m=>{try{s(t.next(m))}catch(n){i(n)}},l=m=>{try{s(t.throw(m))}catch(n){i(n)}},s=m=>m.done?e(m.value):Promise.resolve(m.value).then(c,l);s((t=t.apply(o,r)).next())});import{G as f}from"./DataType-Co6YmCWq.js";import{PageBaseGroupEdit as N}from"./PageBaseGroupEdit-DMFJHAQk.js";import{Node as d,NodeAttr as g}from"./Node-DfSEIlHf.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-BPeB02RG.js";class X extends N{constructor(){super("GPE_FrmPos");p(this,"DescCurrentFrm",`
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
  
  `);this.PageTitle="表单引用",this.Btns="帮助"}Init(){this.entity=new d,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","引用位置"),this.Blank("0","当前节点表单",this.DescCurrentFrm),this.SelectItemsByList("1","引用其他节点表单",this.DescEtc,!1,f.sqlNodeFrmList,g.NodeFrmID)}AfterSave(t,e){return a(this,null,function*(){if(t==="0"){const i=new d;i.NodeID=this.PKVal,yield i.Retrieve(),i.NodeFrmID="",yield i.Update()}})}BtnClick(t,e,i){if(t==e||t===i)throw new Error("Method not implemented.")}}export{X as GPE_FrmPos};
