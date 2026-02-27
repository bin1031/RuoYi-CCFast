var n=Object.defineProperty;var r=(t,s,o)=>s in t?n(t,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[s]=o;var e=(t,s,o)=>r(t,typeof s!="symbol"?s+"":s,o);import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-XA5NiGIs.js";import{Flow as l,FlowAttr as i}from"./Flow-TIiSVH0F.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class h extends a{constructor(){super("GPE_FlowFrmSln");e(this,"Desc0",`
  #### 由节点表单方案决定
  - **定义**：每个节点使用自己的表单方案，由节点属性中的表单方案配置决定
  - **特点**：节点表单独立，每个节点可以配置不同的表单方案
  - **适用场景**：
    - 每个节点需要不同的表单设计
    - 节点表单需要独立维护和修改
  - **注意事项**：选择此选项后，流程的表单方案由各个节点的表单方案决定，不在流程级别统一配置
  `);e(this,"Desc1",`
  #### 绑定表单库模式
  - **定义**：流程绑定表单库中的表单，所有节点使用表单库中指定的表单
  - **配置方式**：输入表单库中的表单编号，流程将使用该表单
  - **特点**：表单统一管理，修改表单库中的表单会影响整个流程
  - **适用场景**：
    - 表单统一管理：使用表单库统一管理表单设计
    - 表单复用：多个流程使用相同的表单设计
  - **注意事项**：
    - 表单库中的表单修改后，所有使用该表单的流程都会同步更新
    - 绑定关系是动态的，不是复制关系
  - **操作手册**：<a href="https://gitee.com/opencc/JFlow/wikis/%E5%85%B3%E4%BA%8E%E9%A9%B0%E9%AA%8BBPM"  >操作手册</a>
  `);e(this,"Desc2",`
  #### 帮助
   - 按照数据集启动，参数需要填写一个SQL，执行该SQL返回是一个数据集合.
   - 该集合内有多少条数据，就发起多少个流程。
   - 该数据源必有MainPK列，用与标记流程实例的主键，避免流程发起重复.
   - 关于MainPK 字段:它可以是一个订单号、事故号、单据号、或者字符组合的不重复的编号,如果MainPK已经存在,就不在发起了.
   - 主表的每行记录都可以是一个, 可以有ToNode,ToEmps 字段. ToNode字段标识流程发送到哪个节点,ToEmps字段是接受人。
   - 需要启动ccbpm的流程服务才能确保自动工作,扫描数据源的时间频率由服务来设定. 比如：设定10分钟扫描一次数据源。
   #### DEMO
   - SELECT MainPK, MyField1,MyField2,MyField3, 103 AS ToNode, 'zhangsan' as ToEmps  FROM MyTable WHERE 1=1 
   - 解释: 发送到第三个节点上, 让zhangsan 去处理. 这两个字段是可选.
   #### 应用场景
   - 定期的扫描客户付款表，如果发现有新的付款记录，就启动发货流程。
  `);e(this,"WFTask",`
  #### 帮助
   - 第三方软件向特定的表 WF_Task 中写入数据，每写入一条数据系统就会自动发起一条流程。
   - ccBPM就会读取这张表来完成流程的发起,发起成功后就把这条记录设置成已经发起的状态。
  #### 表结构
   - MyPK:是一个不能重复的ID, 任何数据类型.
   - FK_Flow: 是要启动的流程编号, 例如:001
   - Starter 要启动的人员名称, 例如：zhangsan
   - ToNode 启动后要到达的节点，如果为0，则发送到第2个节点.
   - ToEmps 要发送的人员(接收人),多个人员用逗号分开,如果为空. 例如: zhangsan,lisi
   - Paras 是表单数据，就是要装载的表单数据，开始节点表单的字段名与参数名保持一致系统就会自动赋值。
   - 例如：@XingMing=张三@Addr=山东济南@Tel=186xxxxxxxx
   - 解释：开始节点的字段有这些字段，就可以用启动起来。
   - TaskSta 是状态，默认为0，表示没有启动， 启动成功后=1， 启动失败=2 ，启动的消息系统自动写入到 Msg字段。
   - Msg 系统执行自动启动后，写入的消息.
   - StartRDT 要启动的日期，如果为空就是立即启动.
   - RDT 发送日期.
  #### 图例说明
  - 第1笔记录已经启动成功.
  - 第2笔记录等待启动.
  ![输入图片说明](./resource/WF/Admin/AttrFlow/AutoStart/Img/WF_Task.png 屏幕截图.png)  
  `);e(this,"Desc4",`
  #### 帮助
   - 集合中的指定人，按指定的时间发起流程。
  `);this.PageTitle="流程表单方案"}Init(){this.entity=new l,this.KeyOfEn="FlowFrmSln",this.Blank("None","由节点表单方案决定",this.Desc0),this.SingleTB("WorkID","绑定表单库模式",i.RunObj,this.Desc1,"请按照格式输入参数"),this.SingleTB("SDKFrmWorkID","WorkID主键表单",i.RunObj,this.Desc1,"请按照格式输入参数"),this.SingleTB("SDKFrmSelfPK","自定义主键表单",i.RunObj,this.Desc1,"请按照格式输入参数")}}export{h as GPE_FlowFrmSln};
