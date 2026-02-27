var s=Object.defineProperty;var e=(t,o,I)=>o in t?s(t,o,{enumerable:!0,configurable:!0,writable:!0,value:I}):t[o]=I;var D=(t,o,I)=>e(t,typeof o!="symbol"?o+"":o,I);import{FrmAttachment as k}from"./FrmAttachment-BZKq_RtW.js";import{PageBaseGroupEdit as i}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class F extends i{constructor(){super("GPE_AthCtrlWay");D(this,"Desc0",`
  #### PK-主键+附件标识+表单ID
  - 默认规则，任何人上传的附件，其他人都可以看到。
  - **特点**：最开放的权限规则，所有用户都可以查看附件。
  - **适用场景**：需要所有用户都能查看附件的场景。
  #### 过滤条件
  - 表单ID + 附件标识 + 主键
  #### 注意事项
  - 这是默认规则，适合大多数场景
  - 所有用户都可以查看附件
  `);D(this,"Desc1",`
  #### FID-干流程WorkID
  - 用于分合流：合流节点如果需要看到子线程数据，就需要此规则。
  - **前提**：两个控件的ID保持一致。
  - **适用场景**：分合流场景，合流节点需要看到子线程的附件。
  #### 过滤条件
  - 字段FID + 附件标识 + 主键
  #### 使用场景
  - 分合流流程：合流节点查看子线程附件
  - 并行流程：并行节点之间共享附件
  #### 注意事项
  - 两个控件的ID必须保持一致
  - 只适用于分合流场景
  `);D(this,"Desc2",`
  #### PWorkID-父流程ID
  - 用于父子流程，子流程的控件要看到父流程的附件数据。
  - **前提**：两个控件的ID保持一致。
  - **适用场景**：父子流程场景，子流程需要看到父流程的附件。
  #### 过滤条件
  - 附件上传的主键 + 附件标识 + PWorkID
  #### 使用场景
  - 父子流程：子流程查看父流程附件
  - 主从流程：从流程查看主流程附件
  #### 注意事项
  - 两个控件的ID必须保持一致
  - 只适用于父子流程场景
  `);D(this,"Desc3",`
  #### 仅能查看自己上传的附件
  - 仅仅查看自己的上传附件，其他人无法查看。
  - **特点**：最严格的权限规则，只能查看自己上传的附件。
  - **适用场景**：
    - 流程的协作节点，自己的附件自己看到
    - 单据的数据上传，只能查看自己上传的附件
  #### 过滤条件
  - 表单ID + 附件标识 + 当前用户
  #### 注意事项
  - 只能查看自己上传的附件
  - 其他人无法查看
  `);D(this,"Desc4",`
  #### WorkID-按照WorkID计算
  - 对流程节点表单有效，第1个节点上传的附件，能被第2个节点看到。
  - **特点**：流程节点之间可以共享附件。
  - **适用场景**：流程节点表单，需要节点之间共享附件。
  #### 过滤条件
  - 表单ID + 附件标识 + WorkID
  #### 使用场景
  - 流程节点表单：节点之间共享附件
  - 审批流程：后续节点查看前面节点的附件
  #### 注意事项
  - 只对流程节点表单有效
  - 所有节点都可以查看附件
  `);D(this,"Desc5",`
  #### P2WorkID
  - 上级父流程的WorkID。
  - **特点**：可以查看上级父流程的附件。
  - **适用场景**：多级父子流程，需要查看上级父流程的附件。
  #### 过滤条件
  - RefPK + 附件标识 + P2WorkID
  #### 使用场景
  - 多级父子流程：查看上级父流程附件
  - 嵌套流程：查看嵌套流程的附件
  #### 注意事项
  - 只适用于多级父子流程
  - P2WorkID是上级父流程的WorkID
  `);D(this,"Desc6",`
  #### P3WorkID
  - 上上级父流程的WorkID。
  - **特点**：可以查看上上级父流程的附件。
  - **适用场景**：多级父子流程，需要查看上上级父流程的附件。
  #### 过滤条件
  - RefPK + 附件标识 + P3WorkID
  #### 使用场景
  - 多级父子流程：查看上上级父流程附件
  - 深层嵌套流程：查看深层嵌套流程的附件
  #### 注意事项
  - 只适用于多级父子流程
  - P3WorkID是上上级父流程的WorkID
  `);D(this,"Desc7",`
  #### RootFlowWorkID
  - 根流程的WorkID。
  - **特点**：可以查看根流程的附件。
  - **适用场景**：多级父子流程，需要查看根流程的附件。
  #### 过滤条件
  - RefPK + 附件标识 + RootFlowWorkID
  #### 使用场景
  - 多级父子流程：查看根流程附件
  - 深层嵌套流程：查看根流程的附件
  #### 注意事项
  - 只适用于多级父子流程
  - RootFlowWorkID是根流程的WorkID
  `);D(this,"Desc8",`
  #### 按照PFID计算
  - 在子线程上启动子流程，子流程上要看到父流程上传的附件数据。
  - **特点**：子流程可以查看父流程的附件。
  - **适用场景**：子线程启动子流程，需要查看父流程的附件。
  #### 过滤条件
  - RefPK + 附件标识 + PFID
  #### 使用场景
  - 子线程启动子流程：子流程查看父流程附件
  - 并行子流程：子流程查看父流程附件
  #### 注意事项
  - 只适用于子线程启动子流程的场景
  - PFID是父流程的FID
  `);this.PageTitle="显示权限"}Init(){this.entity=new k,this.KeyOfEn="CtrlWay",this.AddGroup("A","数据开放规则"),this.Blank("0","PK-主键+附件标识+表单ID",this.Desc0),this.Blank("1","FID-干流程WorkID",this.Desc1),this.Blank("2","PWorkID-父流程ID",this.Desc2),this.Blank("3","仅能查看自己上传的附件",this.Desc3),this.Blank("4","WorkID-按照WorkID计算(对流程节点表单有效)",this.Desc4),this.Blank("5","P2WorkID",this.Desc5),this.Blank("6","P3WorkID",this.Desc6),this.Blank("7","RootFlowWorkID",this.Desc7),this.Blank("8","按照PFID计算",this.Desc8)}BtnClick(I,r,W){}AfterSave(I,r){}}export{F as GPE_AthCtrlWay};
