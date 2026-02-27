var i=Object.defineProperty;var l=(D,t,s)=>t in D?i(D,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):D[t]=s;var e=(D,t,s)=>l(D,typeof t!="symbol"?t+"":t,s);import{y as a}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MapDtl as I}from"./MapDtl-Cv0K0k9Z.js";import{PageBaseGroupEdit as p}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class W extends p{constructor(){super("GPE_DtlOpenType");e(this,"Desc0",`
  #### 操作员可以查看自己的数据
  - 只能查看自己的数据，其他人无法查看。
  - **特点**：最严格的权限规则，只能查看自己创建的从表数据。
  - **适用场景**：需要严格权限控制的场景。
  #### 使用场景
  - 个人数据：只能查看自己创建的数据
  - 权限控制：需要严格权限控制的场景
  #### 注意事项
  - 只能查看自己创建的从表数据
  - 其他人无法查看
  `);e(this,"Desc1",`
  #### 按照WorkID-计算
  - 在线性流程节点中，第1个节点的数据，能被其他节点所能看到。
  - **前提**：要保障存储表表名一致。
  - **适用场景**：线性流程，需要节点之间共享从表数据。
  #### 使用场景
  - **场景1**：在线性流程节点中，第1个节点的从表数据，能被其他节点看到
  - 流程节点之间共享从表数据
  #### 注意事项
  - 存储表表名必须一致
  - 只适用于线性流程
  - 所有节点都可以查看从表数据
  `);e(this,"Desc2",`
  #### 按照FID-干流程ID计算
  - 在同一个流程中，子线程节点可以看到分流节点的数据。
  - **适用场景**：分合流流程，子线程需要看到分流节点的从表数据。
  #### 使用场景
  - **场景**：在同一个流程中，子线程节点可以看到分流节点的数据
  - 比如：分流节点有一个从表，子线程要看到分流节点的从表数据
  - 如果子线程需要新增数据，新增的数据也会汇总到干流程上去
  #### 注意事项
  - 只适用于分合流流程
  - 子线程可以看到分流节点的从表数据
  - 子线程新增的数据会汇总到干流程
  `);e(this,"Desc3",`
  #### PWorkID-父流程
  - 子流程需要看到父流程的从表数据。
  - **适用场景**：父子流程，子流程需要查看父流程的从表数据。
  #### 使用场景
  - **场景1**：子流程的发起是从非子线程(干流程节点)上发起的，子流程需要看到父流程的从表数据
  - 比如：父流程上干流程节点有一个从表，子流程需要看到，就配置这种模式
  - **场景2**：子流程的发起是从子线程上发起的，子流程看到的，父流程的子线程上填写的数据
  #### 注意事项
  - 只适用于父子流程
  - 子流程可以看到父流程的从表数据
  - 根据子流程的发起方式不同，看到的从表数据也不同
  `);e(this,"Desc4",`
  #### WorkID+指定人员账号字段
  - 对于工单类的流程，一批任务分配给不同的人员，下一个节点每个维修人员都只能看到自己的任务数据。
  - **特点**：结合WorkID和人员账号字段，精确控制查看权限。
  - **适用场景**：工单类流程，需要按人员分配任务的场景。
  #### 使用说明
  - DtlOpenPara是从表的字段，选择人员账号字段
  - 查询条件：WorkID相同且人员账号字段等于当前用户
  #### 使用场景
  - **场景1**：对于工单类的流程，一批任务分配给不同的人员，下一个节点每个维修人员都只能看到自己的任务数据
  - 工单分配：任务分配给不同的人员
  - 权限控制：每个人员只能看到自己的任务数据
  #### 注意事项
  - DtlOpenPara是从表的字段，必须是人员账号字段
  - 查询条件：WorkID相同且人员账号字段等于当前用户
  `);e(this,"Desc5",`
  #### 按照WorkID-计算并指定查询的字段
  - 可以指定查询的字段，查询格式@DtlOpenField = @WorkID。
  - **特点**：可以自定义查询字段，灵活强大。
  - **适用场景**：需要自定义查询字段的场景。
  #### 查询格式
  - \`@DtlOpenField = @WorkID\`
  - @DtlOpenField默认为RefPK，通常情况下RefPK=@WorkID
  #### 使用场景
  - **场景1**：在父子流程中，父流程如果是分合流，子线程上启动的子流程填写的从表，父流程的干流程节点需要看到子流程的从表数据
  - 就需要配置@PFID = @WorkID，即：要查询的字段设置为PFID
  - 在从表里，需要手工的增加PFID的隐藏字段，请参考实例流程。079，080
  #### 注意事项
  - 需要手工增加查询字段（如PFID）到从表中
  - 查询字段必须是隐藏字段
  - 查询格式必须正确
  `);e(this,"Desc6",`
  #### PFID-父流程的干流程(子线程发起的子流程)
  - 子线程上发起的子流程上，需要查看父流程的干流程的数据。
  - **特点**：可以查看父流程的干流程的从表数据。
  - **适用场景**：子线程发起的子流程，需要查看父流程的干流程数据。
  #### 使用场景
  - **场景1**：子线程上发起的子流程上，需要查看父流程的干流程的数据，就配置这种模式
  - 子线程启动子流程：子线程上启动子流程
  - 查看父流程数据：子流程需要查看父流程的干流程数据
  #### 注意事项
  - 只适用于子线程发起的子流程
  - 可以查看父流程的干流程的从表数据
  `);e(this,"Desc7",`
  #### FID+指定人员账号字段
  - 类似WorkID+指定人员账号字段，但使用FID。
  - **特点**：结合FID和人员账号字段，精确控制查看权限。
  - **适用场景**：分合流流程，需要按人员分配任务的场景。
  #### 使用说明
  - DtlOpenPara是从表的字段，选择人员账号字段
  - 查询条件：FID相同且人员账号字段等于当前用户
  #### 使用场景
  - 分合流流程：在分合流流程中，子线程节点需要按人员分配任务
  - 权限控制：每个人员只能看到自己的任务数据
  #### 注意事项
  - DtlOpenPara是从表的字段，必须是人员账号字段
  - 查询条件：FID相同且人员账号字段等于当前用户
  - 只适用于分合流流程
  `);this.PageTitle="数据开放规则"}Init(){this.entity=new I,this.KeyOfEn="DtlOpenType",this.AddGroup("A","数据开放规则"),this.Blank("0","操作员可以查看自己的数据",this.Desc0),this.Blank("1","按照WorkID-计算",this.Desc1),this.Blank("2","按照：FID-干流程ID 计算.",this.Desc2),this.Blank("3","PWorkID-父流程",this.Desc3),this.SelectItemsByList("4","WorkID+指定人员账号字段.",this.Desc4,!1,a.SQLOfDtlOpenPara(this.RefPKVal),"DtlOpenPara"),this.SelectItemsByList("7","FID+指定人员账号字段.",this.Desc7,!1,a.SQLOfDtlOpenPara(this.RefPKVal),"DtlOpenPara"),this.SelectItemsByList("5","按照WorkID-计算并指定查询的字段",this.Desc5,!0,a.SQLOfDtlOpenPara(this.RefPKVal),"DtlOpenPara"),this.Blank("6","PFID-父流程的干流程(子线程发起的子流程)",this.Desc6)}BtnClick(s,r,o){}AfterSave(s,r){}}export{W as GPE_DtlOpenType};
