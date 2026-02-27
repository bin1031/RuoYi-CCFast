var F=Object.defineProperty;var g=(r,t,e)=>t in r?F(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var o=(r,t,e)=>g(r,typeof t!="symbol"?t+"":t,e);var p=(r,t,e)=>new Promise((a,s)=>{var c=i=>{try{m(e.next(i))}catch(n){s(n)}},l=i=>{try{m(e.throw(i))}catch(n){s(n)}},m=i=>i.done?a(i.value):Promise.resolve(i.value).then(c,l);m((e=e.apply(r,t)).next())});import{y as N}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as f}from"./PageBaseGroupEdit-XA5NiGIs.js";import{N as d,a as h}from"./BtnLab-B_NsLuN3.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";import"./EntityNodeID-BY6_fOZc.js";class k extends f{constructor(){super("GPE_FrmPos");o(this,"DescCurrentFrm",`
  #### 当前节点表单
  - **定义**：使用当前节点自己的表单，每个节点有独立的表单设计
  - **特点**：节点表单独立，不受其他节点影响
  - **适用场景**：
    - 每个节点需要不同的表单设计
    - 节点表单需要独立维护和修改
  - **注意事项**：选择此选项后，当前节点将使用自己的表单，不会引用其他节点的表单
  `);o(this,"DescEtc",`
  #### 引用其他节点表单
  - **定义**：引用流程中其他节点的表单，当前节点使用被引用节点的表单设计
  - **特点**：表单设计共享，修改被引用节点的表单会影响所有引用该表单的节点
  - **适用场景**：
    - 多个节点使用相同的表单设计
    - 需要统一表单样式和字段
    - 减少表单设计工作量
  - **配置方式**：从节点列表中选择要引用的节点，当前节点将使用该节点的表单
  - **注意事项**：
    - 被引用节点的表单修改后，所有引用该表单的节点都会同步更新
    - 引用关系是动态的，不是复制关系
  #### 配置效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  `);o(this,"DescPri",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `);this.PageTitle="表单引用"}Init(){this.entity=new d,this.KeyOfEn="NodeFrmRef",this.AddGroup("A","引用位置"),this.Blank("0","当前节点表单",this.DescCurrentFrm),this.SelectItemsByList("1","引用其他节点表单",this.DescEtc,!1,N.sqlNodeFrmList,h.NodeFrmID)}AfterSave(e,a){return p(this,null,function*(){if(e==="0"){const s=new d;s.NodeID=this.PKVal,yield s.Retrieve(),s.NodeFrmID="",yield s.Update()}})}BtnClick(e,a,s){}}export{k as GPE_FrmPos};
