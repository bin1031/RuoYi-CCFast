var s=Object.defineProperty;var n=(i,t,r)=>t in i?s(i,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):i[t]=r;var m=(i,t,r)=>(n(i,typeof t!="symbol"?t+"":t,r),r);import{FrmTransferCustom as e}from"./FrmTransferCustom-Bn-BdCxC.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-B6J7GWKq.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityNodeID-GiW54_hL.js";import"./Entities-DavnJT3l.js";import"./EntityNoName-EBlid65I.js";import"./Node-BbSvYiAh.js";import"./BtnLab-vC_gD2HP.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class b extends a{constructor(){super("GPE_FrmTransfer");m(this,"Desc0",` 
  #### 帮助
  - 流转自定义 定义: 在流程运行过程中，可以对节点进行动态编排, 我们把这样的行为，称为流程自定义.
  - 比如：一个项目申报有n个工序, 整体流程中,头部与尾部节点固定，根据项目类型不同，需要选择不同的工序. 
  - 游离态节点定义: 一个节点是一道工序，这道工序在一个流程中.

  #### 流程图
  - 这是一个项目申报流程，中间的工序节点是可以被选择的, 可以动态组态.
  -![输入图片说明](/resource/WF/Admin/AttrNode/FrmTransfer/Img/FrmTransferFlow.png "屏幕截图.png")  

  #### 流转自定义-(工序控制图)

  - 可以为每个工序设置操作人员. 
  - 可以调整工序顺序.
  - 可以增加或者减少工序(节点). 
  
 #### 其他说明
  - 工序的节点，都是游离态节点.
  - 流程测试案例 027. 如下图.
  -![输入图片说明](/resource/WF/Admin/AttrNode/FrmTransfer/Img/FrmTransferFlow2.png "屏幕截图.png")  
  `);m(this,"Desc1",` 
  #### 帮助
  - 只读状态下，仅仅可以查看工序，不能对工序进行编排.
  `);m(this,"Desc2",` 
  #### 帮助
  - 可以动态编排工序.
  - 可以调整顺序.
  - 可以设置工序上的操作员.
  #### 组件工作图
  - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmTransfer/Img/FrmTransfer.png "屏幕截图.png")  
 
....`);this.PageTitle="流转自定义"}Init(){this.entity=new e,this.KeyOfEn="FTCSta",this.AddGroup("A","组件状态"),this.Blank("0","禁用",this.Desc0),this.Blank("1","只读",this.Desc1),this.AddEntity("2","可定义",new e,this.Desc2)}BtnClick(r,o,p){if(r==o||r===p)throw new Error("Method not implemented.")}AfterSave(r,o){}}export{b as GPE_FrmTransfer};
