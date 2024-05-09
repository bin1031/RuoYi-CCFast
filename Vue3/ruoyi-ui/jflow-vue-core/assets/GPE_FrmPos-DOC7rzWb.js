var F=Object.defineProperty;var h=(o,r,t)=>r in o?F(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var s=(o,r,t)=>(h(o,typeof r!="symbol"?r+"":r,t),t);var a=(o,r,t)=>new Promise((m,i)=>{var c=e=>{try{p(t.next(e))}catch(n){i(n)}},l=e=>{try{p(t.throw(e))}catch(n){i(n)}},p=e=>e.done?m(e.value):Promise.resolve(e.value).then(c,l);p((t=t.apply(o,r)).next())});import{G as f}from"./entry/index-BSHCvnYS-1715227668914.js";import{PageBaseGroupEdit as N}from"./PageBaseGroupEdit-Bitqs7Cb.js";import{Node as d,NodeAttr as g}from"./Node-Bhlxd_Co.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./Help-B-ydULcp.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-DygLI5Aj.js";class O extends N{constructor(){super("GPE_FrmPos");s(this,"DescCurrentFrm",`
  #### 说明
   - 是使用当前节点的表单.
  `);s(this,"DescEtc",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);s(this,"DescPri",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);this.PageTitle="表单引用",this.Btns="帮助"}Init(){this.entity=new d,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","引用位置"),this.Blank("0","当前节点表单",this.DescCurrentFrm),this.SelectItemsByList("1","引用其他节点表单",this.DescEtc,!1,f.sqlNodeFrmList,g.NodeFrmID)}AfterSave(t,m){return a(this,null,function*(){if(t==="0"){const i=new d;i.NodeID=this.PKVal,yield i.Retrieve(),i.NodeFrmID="",yield i.Update()}})}BtnClick(t,m,i){if(t==m||t===i)throw new Error("Method not implemented.")}}export{O as GPE_FrmPos};
