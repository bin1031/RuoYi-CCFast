const e={admin:{attrflow:{autostart:{"2bydataset":{_key1:"执行保存方法",_key2:"按数据集合启动： 2ByDataSet"},autostarten5:{_key1:"自动发起设置",_key2:"编号",_key3:"名称",_key4:"第2个节点人员集合 ",_key5:"发起时间点"},gpe_autostart:{_key1:"发起模式",_key10:"请按照格式输入参数",_key11:"按数据集启动",_key12:"指定人员集合按时启动",_key13:"请输入人员集合",_key14:"请输入时间点",_key15:"以admin启动发送给指定人员集合",_key16:"第2个节点人员集合",_key17:"发起时间点",_key18:"开发者模式",_key19:"触发式启动",_key2:"基本发起",_key20:"按照查询填充",_key21:`
  #### 帮助
  - 单次发起比如：开会报到、新生报到、调查问卷流程.
  - 填写的表单是单次的,每个微信ID仅仅可以发起一次流程.
  - 如果第2次进入,提交的数据看到的数据是只读的,审批过程数据.
  - 用户提交后,是否可以撤销重写编写是由撤销规则决定的.
  `,_key22:`
  - 多次发起比如: 订单采购.
  - 可以发起多次流程,进入的是订单列表页面.
  `,_key23:`
#### 帮助指南
- 手工发起说明：
  - **默认发起方式**：用户通过发起列表选择并点击流程名称来启动流程。
- 自动发起定义：
  - **自动启动流程**：在预设规则的作用下，流程的开始节点及其相关填写将自动进行，无需人工干预。
- 解释：
  - 通常情况下，用户需要从发起列表中手动选择并启动流程。但在某些场景下，流程可以设置为由系统自动发起，无需人工操作。
- 应用场景举例说明：
  - **周例会流程**：当用户希望每周自动启动例会通知流程时，可以选择将流程设置为自动启动，而非依赖人工手动发起。
  - **订单处理**：当客户在线下订单并支付成功后，需要系统自动发起订单处理流程，包括库存检查、订单确认、发货准备等步骤。
  - **员工入职**：新员工被录用后，人力资源系统需要自动发起入职流程，包括发送欢迎邮件、分配工位、设置系统权限、安排入职培训等。
  - **财务报销**：员工提交报销申请后，财务系统需要自动检查申请是否符合公司政策（如金额限制、发票合规性等），若符合则自动发起报销审批流程。
  - **库存补充**：当库存量低于预设的安全库存水平时，需要系统自动发起库存补充流程，包括生成采购订单、发送供应商、跟踪到货情况等。
  `,_key24:`
#### 帮助指南

- **按人员定时启动说明**：在指定时间和指定人员下自动启动流程。
- **操作手册**：请查阅 [操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=6431420&doc_id=31094) 以获取更多信息。
- **参数格式**：
  - 单人启动：\`人员编号@时间点1@时间点2@...@时间点n\`
  - 多人启动：\`人员编号@时间点1@时间点2@...@时间点n, 人员编号@时间点1@时间点2@...@时间点n, ...\`
- **示例**：
  - \`zhangshan@01:01@12:01\`：张三每天1点01分和12点01分发起流程。
  - \`zhangshan@-01 01:01\`：张三每月1号1点01分发起流程。
  - \`zhangshan@06-01 01:01\`：张三每年6月1号1点01分发起流程。
- **日期格式**：使用\`yyyy-MM-dd HH:mm\`，若时间匹配设置的时间点，系统将自动触发流程。
#### 配置说明
- **服务启动**：为确保自动工作， **必须** 在您的服务器中配置定时任务，定时启动ccbpm的流程服务脚本
- **Windows定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)
- **Linux定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)

#### 定义

- **自动启动工作流程**：指在特定规则下，流程的开始节点和发起均自动进行，无需人工干预。
- **对比**：流程的默认发起方式是需用户手动从发起列表中点击流程名字启动。而自动启动则是由系统完成。

#### 应用场景

- **周例会流程**：用户希望每周自动启动例会通知流程，而非手动发起。
  `,_key25:"\n#### 帮助指南\n\n- **启动流程**：首先，根据数据集启动流程，需要输入一个SQL查询。该查询执行后将返回一个数据集合。\n- **流程数量**：集合中的每条数据都会触发一个独立的流程。\n- **设置发起人**：数据源中 **必须** 包含`Starter`列，用于标记流程实例的发起人（可以为空）。\n- **避免重复**：数据源中 **必须** 包含`MainPK`列，用于标记流程实例的主键，防止重复发起流程。`MainPK`可以是订单号、事故号、单据号等唯一编号，若已存在则不再发起。\n- **设置隐藏字段**：在开始节点的表单中 **必须** 增加一个`MainPK`隐藏字段，用于保存SQL的主键。\n- **节点与接收人**：主表中的每行记录都可以包含一个流程实例，可选字段`ToNode`表示流程发送到的节点，`ToEmps`表示接收人。\n#### 配置说明\n- **服务启动**：为确保自动工作， **必须** 在您的服务器中配置定时任务，定时启动ccbpm的流程服务脚本\n- **Windows定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)\n- **Linux定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)\n\n#### DEMO\n\n- **示例SQL**：\n  ```sql\n  SELECT MainPK, MyField1, MyField2, MyField3, 'admin' AS Starter, 103 AS ToNode, 'zhangsan' AS ToEmps FROM MyTable WHERE 1=1\n  ```\n  - **解释**：此查询表示`admin`用户将流程发送到第三个节点，由`zhangsan`处理。`ToNode`和`ToEmps`字段是可选的。\n\n#### 应用场景\n\n- **定期扫描付款表**：系统定期扫描客户付款表，一旦发现新的付款记录，即自动启动发货流程。\n  ",_key26:"{'\n  #### 帮助指南\n   - 第三方软件负责向特定的表 `WF_Task` 中写入数据。每当有新数据写入，系统会自动触发一条流程。该流程由 ccBPM 读取 `WF_Task` 表来发起。一旦流程成功发起，相应的记录将被标记为“已发起”状态。\n  #### 表结构说明\n   - **MyPK**：这是一个唯一的标识符，不允许重复，数据类型不限。\n   - **FK_Flow**：这是需要启动的流程编号，例如 `001`。\n   - **Starter**：这是要启动的人员编号（发起人员编号），例如 `zhangsan`。\n   - **ToNode**：这是流程启动后要到达的节点。如果此字段为 `0`，则流程会发送到第二个节点。\n   - **ToEmps**：这是需要接收该流程的人员列表，多个接收人之间用逗号分隔。如果此字段为空，则不指定接收人。例如：`zhangsan,lisi`。\n   - **Paras**：这是表单数据，即需要装载的表单内容。开始节点的表单字段名必须与参数名一致，系统才能自动为其赋值。例如：`@XingMing=张三@Addr=山东济南@Tel=186xxxxxxxx`。解释：如果开始节点的表单中包含这些字段，则流程可以成功启动。\n   - **TaskSta**：这是状态字段，默认为 `0`（表示未启动）。启动成功后，该字段值变为 `1`；启动失败时，变为 `2`。启动的消息将自动写入到 `Msg` 字段中。\n   - **Msg**：这是流程自动发起后写入的消息内容。\n   - **StartRDT**：这是要启动的日期。如果此字段为空，则流程将在定时任务启动时立即启动。\n   - **RDT**：这是发送日期。\n  #### 配置说明\n   - **服务启动**：为确保自动工作， **必须** 在您的服务器中配置定时任务，定时启动ccbpm的流程服务脚本\n   - **Windows定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)\n   - **Linux定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)\n  #### 图例说明\n  - 第1笔记录已经启动成功.\n  - 第2笔记录等待启动.\n  ![触发式启动](./resource/WF/Admin/AttrFlow/AutoStart/Img/WF_Task.png 触发式启动.png)  \n'}",_key27:`
#### 帮助指南

##### 日期匹配规则说明
- 如果时间匹配到您设置的时间点，系统就会触发流程。多个时间点用\`@\`符号隔开。

##### 请输入人员集合 - 参数说明
- **SQL方式**：
  \`\`\`sql
  SELECT No, Name FROM Port_Emp WHERE FK_Dept='@WebUser.FK_Dept'
  \`\`\`
  支持表达式：\`@WebUser.FK_Dept\` 当前登录人的部门编号, \`@WebUser.No\` 当前登录人的编号
- **指定人员**：
  例如：\`zhangsan,lisi,wangwu\`

##### 请输入时间点 - 参数说明
- **每日时间点**：
  - 例如：\`@01:01@12:01\` 在每天的1点01分和12点01分发起此流程。
- **每月某日时间点**：
  - 例如：\`@-01 01:01\` 在每月1号的1点01分发起此流程。
- **每年某月某日时间点**：
  - 例如：\`@06-01 01:01\` 在每年的6月1号的1点01分发起此流程。
- **按周设置**：
  - 格式：\`Week.X HH:mm\`
  - 例如：\`@Week.1 08:00\` 每周一早晨8点00分启动。
  - 支持多个时间段，例如：\`@Week.1 08:00@Week.3 08:00@Week.4 08:00@Week.7 08:00\`
- **每月指定日期**：
  - 例如：\`@-01 08:00\` 每月1号8点00分启动。
- **每月最后一天**：
  - 例如：\`@LastDayOfMonth 20:00\` 每月最后一天20点00分启动。

##### 配置说明
- **服务启动**：为确保自动工作， **必须** 在您的服务器中配置定时任务，定时启动ccbpm的流程服务脚本
- **Windows定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)
- **Linux定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)
`,_key28:`  
#### 帮助指南

##### 日期匹配规则说明
- 如果时间匹配到您设置的时间点，系统就会触发流程。多个时间点用\`@\`符号隔开。

##### 第2个节点人员集合 - 参数说明
- **SQL方式**：
  \`\`\`sql
  SELECT No, Name FROM Port_Emp WHERE FK_Dept='@WebUser.FK_Dept'
  \`\`\`
  支持表达式：\`@WebUser.FK_Dept\` 当前登录人的部门编号, \`@WebUser.No\` 当前登录人的编号
- **指定人员**：
  例如：\`zhangsan,lisi,wangwu\`

##### 发起时间点 - 参数说明
- **每日时间点**：
  - 例如：\`@01:01@12:01\` 在每天的1点01分和12点01分发起此流程。
- **每月某日时间点**：
  - 例如：\`@-01 01:01\` 在每月1号的1点01分发起此流程。
- **每年某月某日时间点**：
  - 例如：\`@06-01 01:01\` 在每年的6月1号的1点01分发起此流程。
- **按周设置**：
  - 格式：\`Week.X HH:mm\`
  - 例如：\`@Week.1 08:00\` 每周一早晨8点00分启动。
  - 支持多个时间段，例如：\`@Week.1 08:00@Week.3 08:00@Week.4 08:00@Week.7 08:00\`
- **每月指定日期**：
  - 例如：\`@-01 08:00\` 每月1号8点00分启动。
- **每月最后一天**：
  - 例如：\`@LastDayOfMonth 20:00\` 每月最后一天20点00分启动。

##### 配置说明
- **服务启动**：为确保自动工作， **必须** 在您的服务器中配置定时任务，定时启动ccbpm的流程服务脚本
- **Windows定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)
- **Linux定时任务**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)
`,_key3:"手工发起",_key4:"微信-单次发起",_key5:"前置说明文字",_key6:"微信-多次发起",_key7:"前置说明文字",_key8:"配置模式",_key9:"按人员定时启动"}},batchstart:{gpe_batchstart:{_key1:"批量发起",_key2:"批量发起",_key3:"不启用",_key4:"启用批量发起",_key5:"一次发起多少条记录",_key6:` 
  #### 帮助
   - 不启动：不启动流程的批量发起。
   - 启用批量发起:一次批量发起多个流程。
 
     
    `,_key7:` 
  #### 帮助
   
    
    `}},deadlinerole:{deadlinerole1:{_key1:"限期完成时限规则",_key2:"编号",_key3:"名称",_key4:"天数",_key5:"小时数",_key6:"分钟数"},gpe_deadlinerole:{_key1:"流程完成时限规则",_key2:"流程完成时限规则",_key3:"不设置",_key4:"不计算节假日",_key5:"计算节假日",_key6:`
  #### 帮助
   - 不设置，整个流程没有时间限制。
  `,_key7:`
  #### 帮助
   - 该设置，可以为空。
   - 用来限制该流程可以在什么时间段内完成。
   - WF_CH 这个表用于存储时效考核数据,您可以仔细研究该表的结构并做想用的考核数据的使用。
  #### 配置图
   ![输入图片说明](./resource/WF/Admin/AttrFlow/DeadLineRole/Img/DeadLineRole.png "屏幕截图.png")  
  `}},dev2interface:{dev_fee:{_key1:"Dev_FEE文件"},dev_url:{_key1:"Dev_Url文件"},func_devfee:{_key1:"流程事件类"}},flowdatasetting:{_key1:"报表设计",_key2:"基本信息",_key3:"账号"},flowdevmodel:{gpe_flowdevmodel:{_key1:"设计模式",_key10:"请输入表单URL",_key11:"嵌入式表单",_key12:"请输入表单URL",_key13:`
  #### 帮助
   - 专业模式也是2020年以前版本模式，如果2020年以前设置的流程都是专业模式。
   - 专业模式就是任何节点的表单方案都可单独定制，它适应与更复杂的环境配置，但是也给配置人员提高了复杂难度。
   - 对于老客户，如果您已经习惯了，熟悉了2020年以前的版本设置，建议使用专业模式。
   - 我们改造这些模式的目的，就是为了简化操作，降低使用者的门槛。
   - 
  
  `,_key14:`
  #### 帮助 
    
   - 极简模式是采用经典表单+审核组件实现流程审核的一种模式。
   - 开始节点填写申请，以后的节点都是审批，我们把这样的模式称为极简模式。
   - 在极简模式下，每个节点右键上有一个审核组件状态（启用，禁用，只读）。  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrFlow/Limit/Img/LimitSetting.png "屏幕截图.png")
    `,_key15:`
   #### 帮助
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。

    `,_key16:`
   #### 帮助 
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
   
   `,_key17:`
   #### 帮助  
   - SDK表单就是ccbpm把界面的展现完全交给了开发人员处理,开发人员只要设计一个表单,增加一个发送按钮,调用ccbpm的发送API就可以完成。
   - 表单的渲染，都是由开发人员完成，对流程的操作调用不同的接口即可。
   - 这种模式适应于比较复杂的表单但是ccform又满足不了用户的要求的情况下使用sdk表单。
   - 关于该表单的调用接口可以参考：流程属性\\开发接口。
   
    `,_key18:`
   #### 帮助  
     
   - 您可以定义一个页面，绑定到该节点上。
   - 该页面里面有一个Save() 的 function ，当用户点击框架外面的工具栏上的【保存】按钮或者【发送】按钮，就会触发这个函数。
   - 您需要在Save()的function里完成数据完整性效验与数据保存。
   - 如果保存成功就return true, 保存失败就return false. 比如:当用户执行发送的时候，首先执行保存，保存成功后在执行发送，保存失败后，就阻止发送。
   - 您输入的Url可以有参数，但是系统会把所有的参数附件到该url后面。
   - 例如:/SDKFlowDemo/QingJia/SDKQianRuFangShiForm.htm 。
   - 比如:您配置的url为 http://xxxx:222:/abc.htm 系统实际的Url为 http://xxxx:222:/abc.htm?FK_Flow=xxx&FK_Node=xxx&WorkID=xxx&UserNo=xxx&Token=xxx
   - 系统会把当前流程环境中的变量与参数都传递到您的自定义页面上来，您可以根据这些参数来展示，保存数据，控制数据只读，可编辑。
   - 如果使用绝对路径可以使用ccbpm的全局变量@SDKFromServHost ，比如: @SDKFromServHost/MyFile.htm
    
     `,_key2:"内置表单模式",_key3:"专业模式",_key4:"极简模式",_key5:"绑定表单库模式",_key6:"绑表单库的表单",_key7:"表单树",_key8:"自定义表单模式",_key9:"SDK表单"}},flowext:{_key1:"流程属性",_key10:"标题生成规则",_key11:"生成标题的节点",_key12:"可以独立启动否？(独立启动的流程可以显示在发起流程列表里)",_key13:"外部用户参与流程规则",_key14:"{'@0=不参与@1=开始节点参与@2=中间节点参与'}",_key15:"草稿规则",_key16:"{'@0=无(不设草稿)@1=保存到待办@2=保存到草稿箱'}",_key17:"系统类型",_key18:"发起测试人",_key19:"抄送/分享",_key2:"基本属性",_key20:"抄送/分享",_key21:"是否在查看流程中启用",_key22:"节点图形类型",_key23:"{'@0=几何图形@1=肖像图片'}",_key24:"{'@0=专业模式@1=极简@2=累加@3=绑定单表单@4=绑定多表单@5=SDK表单@6=嵌入式表单@7=物联网流程'}",_key25:"设计模式",_key26:"表单是否启用水印",_key27:"{'@0=系统默认值@1=登录人员账号@2=登录人员名称@3=当前日期(yyyy年MM月dd日)@4=当前日期(yyyy年MM月dd日HH时mm分)@5=登录人员名称+当前日期(yyyy年MM月dd日)@6=登录人员名称+当前日期(yyyy年MM月dd日HH时mm分)'}",_key28:"水印默认展示",_key29:"数据&表单",_key3:"编号",_key30:"表单信息",_key31:'是否启用批量发起流程？(需设置"发起字段"：字段1,字段2,字段3,...)',_key32:"发起字段",_key33:"是否启用开始节点数据重置按钮？已经取消)",_key34:"是否自动装载上一笔数据？",_key35:"是否启用数据模版？",_key36:"是否可以在手机里启用？(如果发起表单特别复杂就不要在手机里启用了)",_key37:"用于控制手机端流程发起列表.",_key38:"是否是数据防止篡改(MD5数据加密防篡改)",_key39:"是否是数据加密流程(把所有字段加密存储)",_key4:"类别",_key40:"是否是启用数据版本控制",_key41:"流程数据存储表",_key42:"单据编号格式",_key43:"业务主键字段s",_key44:"关键业务字段",_key45:"用于显示在待办上的业务字段信息.",_key46:`	
 1. 用户在看到待办的时候，就可以看到流程的实例的关键信息。`,_key47:`	
 2. 用于待办的列表信息显示.`,_key48:`	
 3. 配置格式为. Tel,Addr,Email  这些字段区分大小写并且是节点表单字段.`,_key49:`	
 4. 数据存储在WF_GenerWorkFlow.AtPara里面.`,_key5:"名称",_key50:`	
 5. 存储格式为: @BuessFields = 电话^Tel^18992323232;地址^Addr^山东济南;`,_key51:"高级查询人员",_key52:"用于指定人员查询流程实例数据集合的设置.",_key53:`	
 存储格式：人员编号以逗号分割如zhangsan,lisi,`,_key54:"轨迹",_key55:"是否显示轨迹图",_key56:"是否显示时间轴",_key57:"是否显示时间表",_key58:"排序方式",_key59:"{'@0=按照时间先后顺序@1=倒序(新发生的在前面)'}",_key6:`
#### 帮助
- 根据配置不同路由标识来给不同流程进行分类，通过调用接口来获取指定路由下可发起的流程(/WF/API/Flow_GroupIDForStart)，多个路由标识用英文逗号隔开。
    `,_key60:"流程共享方案",_key61:"共享组织",_key62:"组织名称",_key63:"基本配置",_key64:"外挂",_key65:"流程事件",_key66:"流程消息",_key67:"节点组件",_key68:"版本管理",_key69:"版本管理",_key7:"流程路由标识",_key70:"时限规则",_key71:"数据同步",_key72:"同步内容",_key73:"流程维护",_key74:"检查流程",_key75:"删除指定的流程",_key76:"您确定要执行吗?删除后不可恢复.",_key77:"工作ID",_key78:"请输入原因",_key79:"删除指定日期范围内的流程",_key8:"流程标记",_key80:"您确定要执行吗?删除后不可恢复.",_key81:"时间从",_key82:"时间到",_key83:"请输入原因",_key84:`tabOpen@原始数据:
`,_key9:"事件实体"},flowtestparasetting:{_key1:"测试参数",_key2:"编号",_key3:"名称",_key4:"流程系统参数",_key5:"表单填充数据",_key6:`{'
  #### 帮助
  - 流程系统参数是流程实例在运行过程中，由外部接口传递写入的参数。
  - 参数存储在WF_GenerWorkFlow表的 AtPara字段里面，格式为 @Key1=Val1@Key2=Val2
  - 调用接口 Flow_SaveParas(workID, paras) 可以保存或者更改系统参数. 
  - 该参数可以用到，方向条件、接受人规则、表单的url参数.
  #### 填写示例
  @QingJiaTianShu=14
  #### 常见的固定参数约定.
  - 发起流程传入的嵌入模式的表单url参数. 参数键值:  
  - 示例: 

  #### 嵌入嵌入式表单url地址参数
  - 参数键值: FrmUrl
  - 示例:

  '}`,_key7:`{'
  #### 帮助
  - 表单参数是测试的时候，为了避免重复录入在发起之前设置的默认字段值.
  - 启动流程的时候，系统自动按照设置的数据填充到节点表单，然后启动流程.
  #### 参数示例
  @XMMC=驰骋BPM工作流引擎项目
  @XMJE=100
  @XMDZ=山东济南高新区.碧桂园凤凰中心.A座1903
  
  
  '}`},govdoc:{govdoctemplate:{_key1:"公文模板",_key2:"基本设置",_key3:"字段属性",_key4:"标记",_key5:"名称",_key6:"公文模板"}},gpe_flowfrmsln:{_key1:"流程表单方案",_key10:`
  #### 帮助 
   - 说明：指定的人员指定的发起时间点自动启动流程。
   - 请打开操作手册：<a href="https://gitee.com/opencc/JFlow/wikis/%E5%85%B3%E4%BA%8E%E9%A9%B0%E9%AA%8BBPM"  >操作手册</a>
   - 一个人启动的参数格式：人员编号@时间点1@时间点2@时间点n
   - n个人启动的参数格式：人员编号@时间点1@时间点2@时间点n,人员编号@时间点1@时间点2@时间点n,人员编号@时间点1@时间点2@时间点n
   - 比如：zhangshan@01:01@12:01 让张三在每天的 1点零1分，与12点零1分发起此流程。
   - 比如：zhangshan@-01 01:01 让张三在每月1号的1点零1分发起此流程。
   - 比如：zhangshan@06-01 01:01 让张三在每年的6月1号的1点零1分发起此流程。
   - cc的日期格式为：yyyy-MM-dd HH:mm 如果时间匹配到您设置的时间点，那么系统就会触发流程，多个时间点用@符号隔开。

  #### 定义
   - 自动启动工作流程，一个流程的开始节点的填写与发起是在特定规则的设置下自动发起的流程。
   - 解释：通常模式下的流程启动是手工的启动，就是用户从一个发起列表，点击流程名字，就启动了该流程。但是有的时候，是系统自动发起该流程。
  #### 应用场景
   - 1周例会流程，用户希望每个周都要启动例会通知流程这个启动是让系统自动发起而非人工发起。
  `,_key11:`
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
  `,_key12:`{'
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
  '}`,_key13:`
  #### 帮助
   - 集合中的指定人，按指定的时间发起流程。
  `,_key2:"由节点表单方案决定",_key3:"绑定表单库模式",_key4:"请按照格式输入参数",_key5:"WorkID主键表单",_key6:"请按照格式输入参数",_key7:"自定义主键表单",_key8:"请按照格式输入参数",_key9:`
  #### 帮助
   - 说明：就是说工作人员从流程发起列表里，点流程，就发起流程。
   -  定义：自动启动工作流程，一个流程的开始节点的填写与发起是在特定规则的设置下自动发起的流程。
   -  解释：通常模式下的流程启动是手工的启动，就是用户从一个发起列表，点击流程名字，就启动了该流程。但是有的时候，是系统自动发起该流程。
  #### 应用场景
   - 周例会流程，用户希望每个周都要启动例会通知流程这个启动是让系统自动发起而非人工发起。
  `},impdata:{gpn_impflowdata:{_key1:"流程数据导入",_key10:`
  #### 帮助
  - 选择从微信系统中导出的流程实例Excel格式的流程数据.
  - 上传执行导入.
  #### 说明
  - 系统读取excel以后，根据当前的流程节点设置，导入数据。
  - 能够解析出来审批意见，审核路径，流程轨迹图。
  - 能够设置当初的执行时间。
  - 适用于微信系统转ccbpm系统，流程实例数据的溯源。
  - ![导入微信格式模板](./resource/WF/Admin/AttrFlow/ImpFlowData_WeiXin.png "导入微信格式模板")  

  `,_key2:"系统支持",_key3:"钉钉数据导入",_key4:"请上传符合格式的Excel文件.",_key5:"微信数据导入",_key6:"请上传符合格式的Excel文件.",_key7:"钉钉附件数据导入",_key8:"请上传符合格式的Excel文件.",_key9:`
  #### 帮助
  - 选择从钉钉系统中导出的流程实例Excel格式的流程数据.
  - 上传执行导入.
  #### 说明
  - 系统读取excel以后，根据当前的流程节点设置，导入数据。
  - 能够解析出来审批意见，审核路径，流程轨迹图。
  - 能够设置当初的执行时间。
  - 适用于钉钉系统转ccbpm系统，流程实例数据的溯源。
  - ![导入钉钉格式模板](./resource/WF/Admin/AttrFlow/ImpFlowData_DingDing.png "导入钉钉格式模板")  

  `}},impexp:{gpn_flowcopy:{_key1:"流程复制",_key2:"流程复制",_key3:`
#### 流程复制帮助指南
- 请从列表中选择目标流程目录，点击下一步。
`,_key4:"选择流程目录",_key5:"创建失败:",_key6:"流程创建成功,模板编号:"},gpn_flowcopysaas:{_key1:"流程复制",_key2:"流程复制",_key3:`
#### 流程复制帮助指南
- 请从列表中选择租户名称，点击下一步。`,_key4:" - 选择租户",_key5:"请选择要复制的流程",_key6:"流程复制失败，错误信息：",_key7:"流程[",_key8:"]复制成功,新的流程编号:",_key9:"复制成功"},gpn_flowexpimp:{_key1:"导入导出",_key10:"流程数据导入",_key11:"导出本流程所有数据",_key12:"导人本流程所有数据",_key13:"Excel模式导入",_key14:"请上传符合ccform表单格式的模式",_key15:"创建成功",_key16:"导入信息如下:",_key17:"导入信息如下:",_key18:"检查成功.",_key19:`
  #### 帮助
   - 导出流程所有数据.
   - 草稿，空白除外.
   - 生成的文件放在TempFlowNoWorkID*.* , zzz流程编号， xxxxx工作ID.
   - 导出的数据都是xml格式，以目录存储.
   - 可以使用导入的模式，读取这里的文件进行导入。
  `,_key2:"导入模板",_key20:`
  #### 帮助
   - 解决其他异构的流程数据导入到本流程模板的过程.
   - 解决历史已经完成的流程在ccbpm进行查询分析.
  ##### 选择模式说明
   - 模板数据格式为excel2013版本以上.
   - 必须有: 实例主键、流程标题、流程发起人账号、流程发起日期必选字段字段.
   - 发起日期格式为: yyyy-MM-dd HH:mm
   - 导入的流程是已经完成的流程.
   - 文件格式请参考： DataUserTempleteOfImp导入格式流程数据模版.xlsx
  `,_key21:`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `,_key22:`
  #### 关于流程模板
   - ccbpm生成的流程模版是一个特定格式的xml文件。
   - 它是流程引擎模版与表单引擎模版的完整的组合体。
   - ccbpm的jflow与ccflow的流程引擎导出的流程模版通用。
   - 流程模版用于流程设计者的作品交换。
   - 在实施的过程中，我们可以把一个系统上的流程模版导入到另外一个系统中去。
    
  `,_key3:"导入流程模板",_key4:"请上传符合ccform表单格式的模式",_key5:"{'@0=作为新流程导入@1=作为新流程导入2@2=作为新流程导入3'}",_key6:"选择模式",_key7:"导出",_key8:"导出流程模板",_key9:"检查模板字段"}},limit:{gpe_limit:{_key1:"发起限制规则",_key10:"请输入参数..",_key11:`
  #### 帮助
  - 定义: 发起限制规则就是如何限制发起的流程的规则 
  - 不使用规则,不设置发起限制条件,默认为不限制.

  #### 应用场景.
  - 指定的字段不能重复场景: 对纳税人进行执行注销流程, 如果一个纳税人编号已经启动了注销,就不能在启动注销了.
  - 按时间规则计算场景: 周例会流程, 每个周的周1发起例会流程,不能重复发起两次.
  - 其它的请参考说明.
  `,_key12:`
  #### 帮助 
   - 用来限制该流程可以在什么时间段内发起。
   - 例如:按照每人每天一次设置时间范围，规则参数：@08:30-09:00@18:00-18:30，解释：该流程只能在08:30-09:00与18:00-18:30两个时间段发起且只能发起一次。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrFlow/Limit/Img/LimitSetting.png "屏幕截图.png")
  
    `,_key13:`
   #### 帮助
   - 例如：SELECT COUNT(*) AS Num FROM TABLE1 WHERE NAME='@MyFieldName'. 
   - 解释：编写一个sql语句返回一行一列，如果信息是0，就是可以启动，非0就不可以启动。
   - 该参数支持ccbpm的表达式。比如:@WebUser.No,@WebUser.Name,@WebUser.DeptNo,@WebUser.OrgNo
    `,_key14:`
   #### 帮助 
   
    
   - 设置一个列允许重复，比如：NSRBH
   - 设置多个列的时候，需要用逗号分开，比如：field1,field2
   - 流程在发起的时候如果发现，该列是重复的，就抛出异常，阻止流程发起。
   - 比如：纳税人注销流程，一个纳税人只能发起一次注销，就要配置纳税人字段，让其不能重复。
   
   `,_key15:`
   #### 帮助  
    
   - 多个子流程用逗号分开。
   - 比如:001,003
   
    `,_key2:"限制规则",_key3:"不限制",_key4:"按时间规则计算",_key5:"请输入参数..",_key6:"按照发起字段不能重复规则",_key7:"请输入参数..",_key8:"按SQL",_key9:"为子流程时仅仅只能被调用1次"}},rpt:{flowrptsetting:{_key1:"设计",_key10:"导出-Button",_key2:"基本信息",_key3:"流程",_key4:"名称",_key5:"隐藏标题",_key6:"1.查询条件",_key7:"外键枚举查询条件",_key8:"2.数据列表",_key9:"列表权限"},gpe_flowbuessfields:{_key1:"业务字段",_key2:"显示列",_key3:"不启用",_key4:"选择字段",_key5:`

  #### 概念
   - 业务字段是流程引擎系统字段以外的，用户自定义的表单字段.
   - 比如：请假日期从、到、请假人、请假原因等.
   - 流程引擎系统字段包括： 标题、发起人、发起日期、发起人部门、停留节点、当前处理人、流程状态等.
  #### 设置作用
   - 通用的待办列表显示的是系统字段, 比如：标题、发起人、发起日期、状态、停留节点.
   - 如果显示指定流程的待办、在途、抄送、就可以使用业务字段显示.
   - 点发起菜单，转到流程一户式操作,就可以查看该流程的信息.
`},gpn_dbflowrole:{_key1:"数据权限规则",_key10:"无",_key11:`
  #### 帮助
  - 部门负责人的数据存储在:  Port_Dept.Leader字段
`,_key12:`
  #### 帮助
  - 控制的内容为,列表查看权限控制.
  - 数据权限的控制方式有菜单栏里几种.
  #### 控制解析规则.
  1. 首先判断当前登录人员是否有查看全局的权限?
  1. 其次判断按部门权限.
  1. 最后判断人员权限.
  #### 可以查看全部数据的权限规则
  1. 控制权限数据为 0 条记录.
  1. 按照岗位，部门判断有任何一个条件成立.
`,_key2:"数据权限规则",_key3:"只能查看自己创建的流程",_key4:"本部门的人员可以查看本部门的流程",_key5:"部门负责人可以查看本部门的里流程",_key6:"指定岗位下的人员可以查看全部流程",_key7:"指定部门下的人员可以查看编辑数据全部流程",_key8:"指定人员可以查看编辑数据全部流程",_key9:"该选项已经存在,请点击修改."},gpn_flowrptd:{_key1:"流程2开",_key10:"帮助",_key11:`
  #### 帮助
  - 如何把流程绑定到您的业务系统中？
  - 如何在一行记录上启动流程、传入数据？
  - 如何把自己的表单绑定到ccbpm的流程引擎中去然后让流程启动起来？
  - 如何把业务数据作为参数传入ccbpm流程引擎中然后控制流程运转作为流程的接受人，控制流程的运转方向条件？
  - 如何根据流程实例的ID, 查看流程运行的情况？
  - 请参考 https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=8488019&doc_id=31094
  `,_key12:`
  #### 帮助
  - FEE 是流程事件代码类的简称.
  - 它是从一个指定的基类上继承下来实现，重写流程事件的方法，
  - 流程在运动过程中有许多事件，在事件中插入代码逻辑实现，与其他系统交互实现用户的需求。
  - 比如：在流程的发送前、发送成功后、发送失败后、流程结束后、等事件执行的相关脚本.这些脚本实现业务逻辑于外部系统交互.
  - 实现与ccbpm交互载体之一.
  #### 注意事项
  - 对于java: 代码类必须在bp的开头的包名里.
  - 对于.net: 代码必须放在BP.*.dll的文件里, 明明必须以BP.开头，比如: BP.XXXX.XXX
  #### 关于事件
  - 可以重写节点事件、流程事件.
  - 节点事件比如:发送前、发送成功时、发送失败时、退回前、退回后、撤销前、撤销后、移交前、移交后.
  - 流程事件比如:流程结束前、流程结束后、流程删除前、流程删除后.
  `,_key13:`
  #### 查询帮助
  - 对流程的查询分为:流程综合查询与单流程查询两部分,两者查询的数据源不同，展示的内容也不同这里做分别介绍.
  #### 单流程查询
  - 单流程的查询:是对单个流程的业务数据表的查询(对NDxxxRpt表的查询),
  - 比如:请假日期从,到,请假类型,标题等业务字段查询,业务字段是可以定义的.
  - 我们使用字段定义工具定义可以查询的列.
  #### 流程综合查询
  - 是对流程引擎的注册表的查询(对WF_GenerWorkFlow表的查询),
  - 查询的数据列是固定的,发起人、发起日期、标题、状态、停留节点、当前处理人等.
  `,_key14:`
  #### 帮助
  - 对数据生成饼图、柱状图、折线图的分析.
  - 开发中,敬请等待.
  `,_key15:`
  #### 帮助
  - 页面功能API:是指把页面功能做成一个独立的api可以被应用系统调用.
  - 如果您想把流程的数据页面绑定到您的菜单上去,就把url地址绑定.
  #### API接口
   - 查询API
   - http://ccbpm.cn/Port?Token=xxx&DoWhat=FlowSearch&FlowNo=流程模板编号
   - 分组API
  - http://ccbpm.cn/Port?Token=xxx&DoWhat=FlowGroup&FlowNo=流程模板编号
  `,_key16:`
  #### API

#### URL调用接口
1. ccbpm提供页面级的功能组件，这些功能组件在/WF/下面。
2. 比如：发起、待办、抄送、查询。
3. 这些功能可以以明文的方式传输调用。
4. 他的安全性是需要系统调用登录方法才可以，调用以上的URL。
5. 如何调用登录方法，请参考下面的API。
#### 菜单列表
1. 流程发起: **/WF/Start.htm** 获得当前操作员的流程发起的列表，每个操作员的权限不同能发起的流程列表也不同。
2. 工作待办:**/WF/Todolist.htm** 获得当前操作员的所有的待办列表，**/WF/Todolist.htm?FK_Flow=002** 当前操作员的指定流程的待办。
3. 在途:**/WF/Runing.htm** 当前工作人员的所有在途,**/WF/Runing.htm?FK_Flow =002**当前操作员的指定流程的在途。在途定义：一个操作员的参与的流程，但是流程还没有完成，就叫在途。
4. 抄送: **/WF/CC.htm** 抄送来的工作，当前人员没有处理权限，但是可以查看。
5. 查询: **/WF/Search.htm** 对完成或者未完成的流程进行查询。

#### 流程请假流程-极简模式发起
1. 发起URL: **/WF/MyFlow.htm?FK_Flow=002**，您可以把该URL 放入到自己的系统菜单里，或者列表里。
2. 该页面组件名叫：“工作处理器”，该处理器可以接受很多参数，可以向工作处理器里传入很多参数，格式与约定请参考说明书。

#### 工作待办
1. 当前流程工作待办:**/WF/Todolist.htm?FK_Flow=002**
2. 所有流程工作待办: **/WF/Todolist.htm**

#### 在途工作(也称为未完成)
1. 当前流程工作在途: **/WF/Runing.htm?FK_Flow= 002**
2. 所有流程工作在途: **/WF/Runing.htm**

`,_key17:`
  ####  API

  #### 登录与门户API
  1. 首先要进行代码集成与组织机构的集成。
  2. 其次在自己的系统登录界面，登录成功后要执行ccbpm的框架登录。
  3. 所谓的登录就是调用ccbpm的登录接口，如左边的代码所示。

<pre>
// 如下代码需要写入您的系统校验密码与用户名之后。
string userNo = "zhangsan";
BP.WF.Dev2Interface.Port_Login(userNo);
</pre>

#### 菜单

1. 发起：一个操作员可以发起的工作

2. 待办：等待处理的工作。

3. 在途：我参与的，但是这条流程还没有结束的流程。

4. 抄送：不需要我处理，但是需要我知晓的工作。

  ##### 发起:

<pre>
//获得指定人员的可以发起的流程列表,调用这个接口返回一个datatable, 可以参考一个demo实现发起列表的输出。
System.Data.DataTable dtStart = BP.WF.Dev2Interface.DB_GenerCanStartFlowsOfDataTable("zhangsan");
</pre>

  ##### 待办：

<pre>
//获得指定人员的待办,调用这个接口返回一个datatable, 可以参考一个demo实现发起列表的输出。
DataTable dtTodolist = BP.WF.Dev2Interface.DB_GenerEmpWorksOfDataTable();
</pre>
  ##### 在途：

<pre>
//获得指定人员的在途,调用这个接口返回一个datatable ，代码参考：。
DataTable dtRuning = BP.WF.Dev2Interface.DB_GenerRuning();
</pre>

  ##### 查询：

<pre>
//ccbpm给你提供了一个link ，您可以调用这个link ,也可以自己去根据代码实现。
实现列表输出代码，请参考:
运行Demo: <a href=''>查询</a>
</pre>

#### 创建WorkID

1. 创建工作ID是启动流程的开始。

2. ccbpm的工作ID是一个Int64位的整数，始终是按照序号+1产生的。

3. 该workid全局唯一，并且没有重复性，该信息记录到Sys_Serial，WorkID的生成从100开始。

4. 该workid全局唯一，并且没有重复性，该信息记录到Sys_Serial，WorkID的生成从100开始。
  
<pre>
//传入流程编号，调用创建一个工作ID。
Int64 workid = BP.WF. Dev2Interface.Node_CreateBlankWork("001");
</pre>

#### 发送 - 简单发送

1. 工作发送就是让节点向下运动。

2. 调用接口执行发送后，返回一个执行结果的对象，该对象是流程引擎执行过程中的变量。

3. 解析该变量，可以检查出流程是否完成，运行到那一个节点上去了，下一个节点谁可以处理工作？

4. 它的流向，是根据流程设计的规则执行的。

5. 它的接收人，是根据接受人的规则确定的。

<pre>
//传入流程编号, WorkID执行发送.
BP.WF.SendReturnObjs objs= BP.WF.Dev2Interface.Node_SendWork("001",workid);

// 检查流程是否结束？
bool isFlowOver = objs.IsStopFlow;

// 获得发送到那个节点上去了？
int toNodeID = objs.VarToNodeID;
string toNodeName = objs.VarToNodeName;

// 获得发送给谁了？ 注意：这里如果是多个接受人员就会使用逗号分开。
string toEmpID = objs.VarAcceptersID;
string toEmpName = objs.VarAcceptersName;

// 输出提示信息, 这个信息可以提示给操作员.
string infoMsg = objs.ToMsgOfHtml();
</pre>

#### 发送 - 要指定发送给谁？发送到那个节点？(万能发送接口)

1. 如果程序员知道下一步要发送给谁，发送到那一个节点的情况下，就可以调用这个接口。
2. 该接口就会摆脱流程引擎设计的方向条件规则与接受人规则。
<pre>
//如果确定了（或者自己计算好了）下一步要达到的节点，下一步的接受人，就可以按照如下格式调用。
BP.WF.SendReturnObjs objs = null; objs = BP.WF.Dev2Interface.Node_SendWork("001", workid, 103, "zhangsan" );
//发送给一个人,如果发送给多个人用逗号分开比如: zhangsan,lisi,wangwu

//下面调用方式，是知道要发送到那一个节点，但是不知道要发送给谁，让当前的节点定义的接受人规则来确定。
objs = BP.WF.Dev2Interface.Node_SendWork("001", workid, 103, null);

//下面调用方式，是知道要发送到那些人，但是不知道要发送到那个节点，让当前的节点定义的方向条件来确定。
objs = BP.WF.Dev2Interface.Node_SendWork("001", workid, 103,"zhangsan");

// 输出提示信息, 这个信息可以提示给操作员.
string infoMsg = objs.ToMsgOfHtml();
</pre>
#### 撤销

1. 撤销是发送的逆向操作。
2. 撤销可以调用ccbpm提供的撤销窗口完成，这是最简单的方式。
3. 地址为：/WF/WorkOpt/UnSend.htm 参数为: FK_Flow,FK_Node,WorkID,FID，当前流程的4大参数。
4. 如果需要在其他设备上工作，或者要自己写一个移交界面，请参考。
5. 能否被撤销，是有当前活动节点的撤销规则所决定的。
6. 撤销的功能显示在，在途的流程列表里，只有在途的工作才能被撤销。
7. 在途工作：顾名思义，就是我参与的工作，并且工作尚未完成。
8. 回滚流程，是在流程结束后需要重新在指定的节点，让指定的人员从新向下走。
<pre>
/*
*执行撤销，返回撤销是否成功信息，如果抛出异常就说明撤销失败。
*撤销失败的原因多种，最有可能的是因为当前活动节点不允许撤销规则决定的。
*/

string msg= BP.WF.Dev2Interface.Flow_DoUnSend( workID);
</pre>

#### 回滚

1. 回滚与撤销不同的是回滚是在流程完成以后的操作，并且回滚是由管理员操作的。
2. 回滚流程，是在流程结束后需要重新在指定的节点，让指定的人员从新向下走。
<pre>
//执行回滚，返回的是回滚执行信息，如果回滚失败，则会抛出异常。
string msg= BP.WF.Dev2Interface.Flow_DoRebackWorkFlow("001", workID, 103, "因为审批错误，需要回滚，从节点103重新开始审批。");
</pre>
#### 退回
1. 退回可以调用ccbpm提供的退回窗口完成，这是最简单的方式。
2. 地址为：/WF/WorkOpt/ReturnWork.htm 参数为: FK_Flow,FK_Node,WorkID,FID，当前流程的4大参数。
3. 如果需要在其他设备上工作，或者要自己写一个退回界面，请参考。
<pre>
/*
* 1, 获得当前节点可以退回的节点，该接口返回一个datatable。
* 2, 一个节点能够退回到那写节点是由当前节点的退回规则确定的。
* 3, 调用退回需要三个参数：节点编号，工作ID, 流程ID, 对于线性流程FID始终等于0.
*/
System.Data.DataTable dtCanReturnNodes = BP.WF.Dev2Interface.DB_GenerWillReturnNodes(103, workid, 0);

// 返回的是可以退回的节点。

//执行退回，当前的节点是103，要退回的节点是105，
string msg = BP.WF.Dev2Interface.Node_ReturnWork("001", workid, 0, 103, 105, "您的申请信息不完整，请修改后重新发送。", false);
</pre>
#### 移交

1. 移交也可以调用ccbpm提供的移交窗口完成，这是最简单的方式。
2. 地址为：/WF/WorkOpt/Shift.htm 参数为: FK_Flow,FK_Node,WorkID,FID，当前流程的4大参数。
3. 移交就是把自己所要做的工作交给其他人处理。
4. 如果需要在其他设备上工作，或者要自己写一个移交界面，请参考。
<pre>
/*
* 调用移交接口，传入必要的参数执行移交.
* FID 在线性流程上始终等于0.
*/

BP.WF.Dev2Interface.Node_Shift("001", 103, workid, 0, "zhangsan", "因我需要出差，所以特把工作移交给您。");

/*
* 撤销移交
* 如果在移交之后，发现不需要移交，就需要撤销回来，调用撤销移交接口。
*/
BP.WF.Dev2Interface.Node_ShiftUn("001", workid);
</pre>
#### 加签

1. 加签也可以调用ccbpm提供的加签窗口完成，这是最简单的方式。
2. 地址为：/WF/WorkOpt/Shift.htm 参数为: FK_Flow,FK_Node,WorkID,FID，当前流程的4大参数。
3. 加签就是把自己所要做的工作参考其他人意见，或者让其他人处理。
4. 加签有两种模式：1，加签后由加签人发送到下一个节点。2，加签后由让加签人发送给当前人，由当前人发送给下一个节点。
5. 如果需要在其他设备上工作，或者要自己写一个加签界面，请参考。
<pre>
/*
* 调用加签接口，传入必要的参数执行.
* FID 在线性流程上始终等于0.
*/

//技术人员zhangsan接受工作后，点击发送还会发送给当前人员，由当前人员发送给下一节点。
string info1= BP.WF.Dev2Interface.Node_Askfor(workid, BP.WF.AskforHelpSta.AfterDealSendByWorker, "zhangsan", "这里需要您出具技术鉴定意见.");

//技术人员填写后，直接就发送了下一节点.
string info2 = BP.WF.Dev2Interface.Node_Askfor(workid, BP.WF.AskforHelpSta.AfterDealSend, "zhangsan", "这里需要您出具技术鉴定意见.");

//技术人员回复加签，在由当前人发送到下一个节点。
string infoReply = BP.WF.Dev2Interface.Node_AskforReply("001", 103, workid,0, "我已经出具了技术鉴定意见，请参考.");
</pre>
#### 结束流程

1. 流程结束有三种方式
2. 第一种走到最后一个节点正常结束。
3. 第二种在特定的节点上，用户需要终止流程向下运动(与删除流程不同)。
4. 第三种在特定的节点上，用户需要删除流程。
<pre>
/* *  
* 手工的结束流程,这种方式会记录日志.
*/
string overInfo = BP.WF.Dev2Interface .Flow_DoFlowOver( workID, "该供应商找不到了，要结束掉该流程。");
/* * 删除流程,
* 删除流程有多种方式，用户可以根据自己的需求，调用不同的方式.
* 最后一个参数是是否删除子流程.
*/

//按照标记删除流程
string delInfo0 = BP.WF.Dev2Interface .Flow_DoDeleteFlowByFlag( workID, "我不需要请假了", true);

//彻底的删除流程，无日志记录.
string delInfo1 = BP.WF.Dev2Interface .Flow_DoDeleteFlowByReal( workID, "我不需要请假了", true);

//彻底的删除流程,有日志记录.
string delInfo2 = BP.WF.Dev2Interface .Flow_DoDeleteFlowByWriteLog("001", workID, "我不需要请假了", true);
</pre>
  ##### 封装的WebServices的接口
1. ccbpm的接口API都是一组静态的方法，这些方法可以被封装为多种形式比如：微服务、webservice、接口、controller等等。

2. 现在以经典常用的webservice封装为api为例来说明一下。

3. ![img](http://localhost:2296/WF/Admin/AttrFlow/APICode1.png)


  ##### 接口封装

  ![img](http://localhost:2296/WF/Admin/AttrFlow/APICode3.png)

  ##### 调用方法
  ![img](http://localhost:2296/WF/Admin/AttrFlow/APICode2.png)
`,_key18:`
  ## API

  #### FEE代码接口-Java
\`\`\`java
package BP.FlowEvent;

import BP.DTS.*;
import BP.En.*;
import BP.Web.*;
import BP.Sys.*;
import BP.WF.*;

/**
 * @FlowName 事件子类.
 * ccbpm提供了可以让程序员编写代码与流程引擎，表单引擎进行交互，以处理复杂的业务逻辑。
 * ccbpm预留一个基类 BP.WF.FlowEventBase ，只要从这个基类上集成下来的子类，按照约定的格式重写相关的方法属性，流程引擎就会把这些代码注册到流程引擎中，并在运动中执行。
 * 该功能提供了一个自动生成的代码模版，如果您有编程基础，就很容易明白如何通过该子类实现复杂的业务逻辑。
 * 下载下来该类后，您必须把他放入一个以BP.开头的类库里，ccflow才能被注册到引擎中去。
 */
public class F001Templepte extends BP.WF.FlowEventBase {
    ///#region 重写属性.

    /**
     * 重写流程标记
     */
    @Override
    public String getFlowMark() {
        return "@FlowNo";
    }
    ///#endregion 重写属性.

    ///#region 构造 & 变量.

    /**
     * 报销流程事件
     */
    public F001Templepte() {
    }
    ///#endregion 构造 & 变量.

    ///#region 与发送相关事件.

    /**
     * 重写发送前事件
     *
     * @return
     */
    @Override
    public String SendWhen() {
//            
//             * 说明：
//             * 0. 此事件在发送前触发，如果抛出异常，系统就会把异常信息提示出来，从而阻止向下运动。
//             * 1, 一般来说，在改事件里填写安全性检查代码与其他的业务逻辑。比如表单校验，校验失败就提示错误。
//             * 2, 也可以写一些其他的业务逻辑，来组织特定的节点在不符合条件的时候 ，不让其向下发送。
//             * 3, 也可以更新一些其他系统的数据、状态.
//             

        // 当前的节点, 其他的变量请从 this.HisNode .
        int nodeID = this.HisNode.NodeID; // int类型的ID.
        String nodeName = this.HisNode.getName(); // 当前节点名称.
        return super.SendWhen();
    }

    /**
     * 发送成功事件，发送成功时，把流程的待办写入其他系统里.
     *
     * @return 返回执行结果，如果返回null就不提示。
     */
    @Override
    public String SendSuccess() {

//           
//           * 说明：
//           * 0. 此事件在发送成功的时候触发，系统会把抛出异常的信息提示出来，如果返回一个执行结果的字符串系统就会把它提示出来。
//           * 1, 一般来说，在改事件里填写与外部数据交互代码，比如：把执行的信息，写入到其他的系统。
//           * 2, 可以通过访问当前的发送结果对象，来判断到流程实例发送到那个节点，那些接收人。
//           

        try {
            // 组织必要的变量.
            long workid = this.WorkID; // 工作id.
            String flowNo = this.HisNode.FK_Flow; // 流程编号.
            int currNodeID = this.SendReturnObjs.VarCurrNodeID; //当前节点id
            int toNodeID = this.SendReturnObjs.VarToNodeID; // 到达节点id.
            String toNodeName = this.SendReturnObjs.VarToNodeName; // 到达节点名称。
            String acceptersID = this.SendReturnObjs.VarAcceptersID; // 接受人员id, 多个人员会用 逗号分看 ,比如 zhangsan,lisi。
            String acceptersName = this.SendReturnObjs.VarAcceptersName; // 接受人员名称，多个人员会用逗号分开比如:张三,李四.

            //执行向其他系统写入待办.
//                
//                 * 在这里需要编写你的业务逻辑，根据上面组织的变量.
//                 * 
//                 

            return super.SendSuccess();
        } catch (RuntimeException ex) {
            throw new RuntimeException("执行发送失败,执行节点[" + this.HisNode.NodeID + "," + this.HisNode.getName() + "]，详细信息：" + ex.getMessage());
        }
    }

    /**
     * 发送失败事件
     *
     * @return 返回空
     */
    @Override
    public String SendError() {
//            
//          * 说明：
//          * 0. 此事件在发送失败的时候触发，系统会把抛出异常的信息提示出来，如果返回一个执行结果的字符串系统就会把它提示出来。
//          * 1, 一般来说，在改事件里填写与外部数据交互回滚代码，比如在发送前，已经写了收款逻辑，在发送失败后就执行退款逻辑。
//          

        try {
            // 组织必要的变量.
            long workid = this.WorkID; // 工作id.
            String flowNo = this.HisNode.FK_Flow; // 流程编号.
            int currNodeID = this.SendReturnObjs.VarCurrNodeID; //当前节点id
            int toNodeID = this.SendReturnObjs.VarToNodeID; // 到达节点id.
            String toNodeName = this.SendReturnObjs.VarToNodeName; // 到达节点名称。
            String acceptersID = this.SendReturnObjs.VarAcceptersID; // 接受人员id, 多个人员会用 逗号分看 ,比如 zhangsan,lisi。
            String acceptersName = this.SendReturnObjs.VarAcceptersName; // 接受人员名称，多个人员会用逗号分开比如:张三,李四.

            //执行向其他系统写入待办.
//                
//                 * 在这里需要编写你的业务逻辑，根据上面组织的变量.
//                 * 
//                 

            return super.SendError();
        } catch (RuntimeException ex) {
            throw new RuntimeException("执行发送失败,执行节点[" + this.HisNode.NodeID + "," + this.HisNode.getName() + "]，详细信息：" + ex.getMessage());
        }
    }

    ///#endregion 与发送相关事件.

    ///#region 与流程相关的操作.

    /**
     * 当创建WorkID的时候.
     * 经常根据当前用户的身份初始化数据.
     *
     * @return 返回执行信息.
     */
    @Override
    public String FlowOnCreateWorkID() {
        return super.FlowOnCreateWorkID();
    }

    /**
     * 流程结束之前
     *
     * @return 返回null, 不提示信息，返回string提示结束信息,抛出异常就阻止流程删除.
     */
    @Override
    public String FlowOverBefore() {
//            
//             * 说明
//             * 0, 流程结束之前的操作. 
//             

        try {
            return null;
        } catch (RuntimeException ex) {
            throw new RuntimeException("@流程不能结束,异常信息:" + ex.getMessage());
        }
    }

    /**
     * 流程结束之后
     *
     * @return 返回null，不提示信息，返回string提示结束信息,抛出异常不处理。
     */
    @Override
    public String FlowOverAfter() {
        try {
            return null;
            //return "流程正常结束.";
        } catch (RuntimeException ex) {
            return ex.getMessage();
        }
    }

    /**
     * 流程删除前
     *
     * @return 返回null, 不提示信息, 返回信息，提示删除警告/提示信息, 抛出异常阻止删除操作.
     */
    @Override
    public String BeforeFlowDel() {
//            
//             * 说明：
//             * 0，该方法在流程删除之前触发。
//             * 1，删除之前，首先要检查必要的业务操作，如果抛出异常就不能阻止删除动作，
//             * 2, 返回string 就提示删除操作的风险。
//             * 3，返回null, 就不提示。
//             


//            
//             * 执行退款操作.
//             
        if (1 == 2) {
            throw new RuntimeException("@该流程不能被删除，因为退款不成功。");
        }

        return "@退款已经成功了，该订单取消了。";
    }

    /**
     * 流程删除后
     *
     * @return 返回null, 不提示信息, 返回信息，提示删除警告/提示信息, 抛出异常不处理.
     */
    @Override
    public String AfterFlowDel() {
//            
//           * 说明：
//           * 0，该方法在流程成功删除之后触发。
//           * 1，删除之后，可以处理相关的业务，如果抛出异常系统不处理。
//           * 2, 返回string 提示删除执行结果。
//           * 3，返回null, 就不提示。
//           

        return super.AfterFlowDel();
    }

    ///#endregion 与流程相关的操作


    ///#region 与节点表单相关事件 .

    /**
     * 保存后执行的事件
     *
     * @return
     */
    @Override
    public String SaveAfter() {
//            
//             * 说明：
//             * 0, 该事件仅仅与节点表单有效.
//             * 1, 
//             * 1, 保存后，可以处理复杂的表单字段之间的关系,比如：把从表的一个数值列求和到主表上去。
//             
        try {
            // 当前的节点, 其他的变量请从 this.HisNode .
            int nodeID = this.HisNode.NodeID; // int类型的ID.
            String nodeName = this.HisNode.getName(); // 当前节点名称.
            return super.SaveAfter();
        } catch (RuntimeException ex) {
            throw new RuntimeException("执行[保存后执行的事件],执行节点[" + this.HisNode.NodeID + "," + this.HisNode.getName() + "]，详细信息：" + ex.getMessage());
        }
    }

    /**
     * 保存之前
     *
     * @return
     */
    @Override
    public String SaveBefore() {
        return super.SaveBefore();
    }

    ///#endregion 与节点表单相关事件 .

    ///#region 与撤销相关的操作.

    /**
     * 撤销之前的操作
     *
     * @return 返回撤销前提示的信息, 返回null，则不提示,抛出异常则阻止撤销操作.
     */
    @Override
    public String UndoneBefore() {
//            
//             * 说明:
//             * 0, 撤销是一个在发送之后，由当前节点之前的发送人执行的收回发送操作.
//             * 1, 该事件在执行撤销之前触发。
//             * 2，如果返回null, 怎不提示，返回一个字符串则提示撤销前的警告，如果抛出异常则阻止撤销操作。
//             * 3, 使用该事件，可以灵活的处理撤销前后的一些业务逻辑。
//             
        return super.UndoneBefore();
    }

    /**
     * 撤销之后的操作
     *
     * @return 返回执行撤销成功的信息, 返回null，则不提示，如果抛出异常不处理。
     */
    @Override
    public String UndoneAfter() {
//            
//            * 说明:
//            * 0, 撤销后事件是在执行撤销后触发。
//            * 1，如果返回null, 怎不提示，返回一个字符串则提示撤销前的警告，如果抛出异常则阻止撤销操作。
//            * 2, 使用该事件，可以灵活的处理撤销前后的一些业务逻辑。
//            
        return super.UndoneAfter();
    }
    ///#endregion 与撤销相关的操作.

    ///#region 与退回相关事件.

    /**
     * 退回前事件
     *
     * @return 退回时的提示信息
     */
    @Override
    public String ReturnBefore() {
//            
//            * 说明：
//            * 0, 退回前要触发的事件.
//            * 1, 如果抛出异常，系统就阻止了退回，比如：有一些商品是不允许退货的，有一些商品是可以退货。
//             *   执行这个事件就抛出异常系统就会把该信息提示出来。
//            * 2, 返回string信息，系统就提示该信息给操作员。
//            
        try {
            // 当前的节点, 其他的变量请从 this.HisNode .
            int nodeID = this.HisNode.NodeID; // int类型的ID.
            String nodeName = this.HisNode.getName(); // 当前节点名称.

            if (1 == 0) {
                throw new RuntimeException("该商品不允许退货，您不能退回。");
            }

            return null; //返回空就不提示。
        } catch (RuntimeException ex) {
            throw new RuntimeException("执行[退回前事件],执行节点[" + this.HisNode.NodeID + "," + this.HisNode.getName() + "]，详细信息：" + ex.getMessage());
        }
    }

    /**
     * 退回后执行的事件
     *
     * @return 退回后的提示信息
     */
    @Override
    public String ReturnAfter() {
//            
//           * 说明：
//           * 0, 退回前要触发的事件.
//           * 1, 如果抛出异常，系统不处理，比如：比如在商城退货后就提示信息，告诉操作员。
//           * 2, 返回string信息，系统就提示该信息给操作员。
//           
        try {
            // 当前的节点, 其他的变量请从 this.HisNode .
            int nodeID = this.HisNode.NodeID; // int类型的ID.
            String nodeName = this.HisNode.getName(); // 当前节点名称.

            return "退回成功."; //提示退回信息. return null, 不提示信息。
        } catch (RuntimeException ex) {
            return "执行[退回前事件],执行节点[" + this.HisNode.NodeID + "," + this.HisNode.getName() + "]，详细信息：" + ex.getMessage();
        }
    }

    ///#endregion 与退回相关事件.

    ///#region 与加签相关的操作.

    /**
     * 加签之后的操作
     *
     * @return 返回执行的信息
     */
    @Override
    public String AskerAfter() {
        return super.AskerAfter();
    }

    /**
     * 加签答复相关的操作
     *
     * @return 返回执行的信息
     */
    @Override
    public String AskerReAfter() {
        return super.AskerReAfter();
    }

    ///#endregion 与加签相关的操作.

}
\`\`\`
`,_key19:`
  ## API

  #### FEE代码接口-Net
\`\`\`c#
  using System;
  using System.Threading;
  using System.Collections;
  
  using System.Data;
  using
  using BP.DTS;
  using BP.En;
  using BP.Web;
  using BP.Sys;
  using BP.WF;
  
  namespace BP.FlowEvent
  {
      /// <summary>
      /// @FlowName 事件子类.
      /// ccbpm提供了可以让程序员编写代码与流程引擎，表单引擎进行交互，以处理复杂的业务逻辑。
      /// ccbpm预留一个基类 BP.WF.FlowEventBase ，只要从这个基类上集成下来的子类，按照约定的格式重写相关的方法属性，流程引擎就会把这些代码注册到流程引擎中，并在运动中执行。
      /// 该功能提供了一个自动生成的代码模版，如果您有编程基础，就很容易明白如何通过该子类实现复杂的业务逻辑。
      /// 下载下来该类后，您必须把他放入一个以BP.开头的类库里，ccflow才能被注册到引擎中去。
      /// </summary>
      public class F001Templepte : BP.WF.FlowEventBase
      {
          #region 重写属性.
          /// <summary>
          /// 重写流程标记
          /// </summary>
          public override string FlowMark
          {
              get { return "@FlowNo"; }
          }
          #endregion 重写属性.
  
          #region 构造 & 变量.
          /// <summary>
          /// 报销流程事件
          /// </summary>
          public F001Templepte()
          {
          }
          #endregion 构造 & 变量.
  
          #region 与发送相关事件.
          /// <summary>
          /// 重写发送前事件
          /// </summary>
          /// <returns></returns>
          public override string SendWhen()
          {
              /*
               * 说明：
               * 0. 此事件在发送前触发，如果抛出异常，系统就会把异常信息提示出来，从而阻止向下运动。
               * 1, 一般来说，在改事件里填写安全性检查代码与其他的业务逻辑。比如表单校验，校验失败就提示错误。
               * 2, 也可以写一些其他的业务逻辑，来组织特定的节点在不符合条件的时候 ，不让其向下发送。
               * 3, 也可以更新一些其他系统的数据、状态.
               */
  
              // 当前的节点, 其他的变量请从 this.HisNode .
              int nodeID = this.HisNode.NodeID;    // int类型的ID.
              string nodeName = this.HisNode.Name; // 当前节点名称.
              return base.SendWhen();
          }
          /// <summary>
          /// 发送成功事件，发送成功时，把流程的待办写入其他系统里.
          /// </summary>
          /// <returns>返回执行结果，如果返回null就不提示。</returns>
          public override string SendSuccess()
          {
  
             /*
             * 说明：
             * 0. 此事件在发送成功的时候触发，系统会把抛出异常的信息提示出来，如果返回一个执行结果的字符串系统就会把它提示出来。
             * 1, 一般来说，在改事件里填写与外部数据交互代码，比如：把执行的信息，写入到其他的系统。
             * 2, 可以通过访问当前的发送结果对象，来判断到流程实例发送到那个节点，那些接收人。
             */
  
              try
              {
                  // 组织必要的变量.
                  Int64 workid = this.WorkID; // 工作id.
                  string flowNo = this.HisNode.FK_Flow; // 流程编号.
                  int currNodeID = this.SendReturnObjs.VarCurrNodeID; //当前节点id
                  int toNodeID = this.SendReturnObjs.VarToNodeID; // 到达节点id.
                  string toNodeName = this.SendReturnObjs.VarToNodeName; // 到达节点名称。
                  string acceptersID = this.SendReturnObjs.VarAcceptersID; // 接受人员id, 多个人员会用 逗号分看 ,比如 zhangsan,lisi。
                  string acceptersName = this.SendReturnObjs.VarAcceptersName; // 接受人员名称，多个人员会用逗号分开比如:张三,李四.
  
                  //执行向其他系统写入待办.
                  /*
                   * 在这里需要编写你的业务逻辑，根据上面组织的变量.
                   * 
                   */
  
                  return base.SendSuccess();
              }
              catch (Exception ex)
              {
                  throw new Exception("执行发送失败,执行节点[" + this.HisNode.NodeID + "," + this.HisNode.Name + "]，详细信息：" + ex.Message);
              }
          }
          /// <summary>
          /// 发送失败事件
          /// </summary>
          /// <returns>返回空</returns>
          public override string SendError()
          {
              /*
            * 说明：
            * 0. 此事件在发送失败的时候触发，系统会把抛出异常的信息提示出来，如果返回一个执行结果的字符串系统就会把它提示出来。
            * 1, 一般来说，在改事件里填写与外部数据交互回滚代码，比如在发送前，已经写了收款逻辑，在发送失败后就执行退款逻辑。
            */
  
              try
              {
                  // 组织必要的变量.
                  Int64 workid = this.WorkID; // 工作id.
                  string flowNo = this.HisNode.FK_Flow; // 流程编号.
                  int currNodeID = this.SendReturnObjs.VarCurrNodeID; //当前节点id
                  int toNodeID = this.SendReturnObjs.VarToNodeID; // 到达节点id.
                  string toNodeName = this.SendReturnObjs.VarToNodeName; // 到达节点名称。
                  string acceptersID = this.SendReturnObjs.VarAcceptersID; // 接受人员id, 多个人员会用 逗号分看 ,比如 zhangsan,lisi。
                  string acceptersName = this.SendReturnObjs.VarAcceptersName; // 接受人员名称，多个人员会用逗号分开比如:张三,李四.
  
                  //执行向其他系统写入待办.
                  /*
                   * 在这里需要编写你的业务逻辑，根据上面组织的变量.
                   * 
                   */
  
                  return base.SendError();
              }
              catch (Exception ex)
              {
                  throw new Exception("执行发送失败,执行节点[" + this.HisNode.NodeID + "," + this.HisNode.Name + "]，详细信息：" + ex.Message);
              }
          }
          #endregion 与发送相关事件.
  
          #region 与流程相关的操作.
          /// <summary>
          /// 当创建WorkID的时候.
          /// 经常根据当前用户的身份初始化数据.
          /// </summary>
          /// <returns>返回执行信息.</returns>
          public override string FlowOnCreateWorkID()
          {
              return base.FlowOnCreateWorkID();
          }
          /// <summary>
          /// 流程结束之前
          /// </summary>
          /// <returns>返回null,不提示信息，返回string提示结束信息,抛出异常就阻止流程删除.</returns>
          public override string FlowOverBefore()
          {
              /*
               * 说明
               * 0, 流程结束之前的操作. 
               */
  
              try
              {
                  return null;
              }
              catch(Exception ex)
              {
                  throw new Exception("@流程不能结束,异常信息:"+ex.Message);
              }
          }
          /// <summary>
          /// 流程结束之后
          /// </summary>
          /// <returns>返回null，不提示信息，返回string提示结束信息,抛出异常不处理。</returns>
          public override string FlowOverAfter()
          {
              try
              {
                  return null;
                  //return "流程正常结束.";
              }
              catch(Exception ex) 
              {
                  return ex.Message;
              }
          }
          /// <summary>
          /// 流程删除前
          /// </summary>
          /// <returns>返回null,不提示信息,返回信息，提示删除警告/提示信息, 抛出异常阻止删除操作.</returns>
          public override string BeforeFlowDel()
          {
              /*
               * 说明：
               * 0，该方法在流程删除之前触发。
               * 1，删除之前，首先要检查必要的业务操作，如果抛出异常就不能阻止删除动作，
               * 2, 返回string 就提示删除操作的风险。
               * 3，返回null, 就不提示。
               */
  
  
              /*
               * 执行退款操作.
               */
              if (1 == 2)
                  throw new Exception("@该流程不能被删除，因为退款不成功。");
  
              return "@退款已经成功了，该订单取消了。";
          }
          /// <summary>
          /// 流程删除后
          /// </summary>
          /// <returns>返回null,不提示信息,返回信息，提示删除警告/提示信息, 抛出异常不处理.</returns>
          public override string AfterFlowDel()
          {
              /*
             * 说明：
             * 0，该方法在流程成功删除之后触发。
             * 1，删除之后，可以处理相关的业务，如果抛出异常系统不处理。
             * 2, 返回string 提示删除执行结果。
             * 3，返回null, 就不提示。
             */
  
              return base.AfterFlowDel();
          }
          #endregion 与流程相关的操作
  
          #region 与节点表单相关事件 .
          /// <summary>
          /// 保存后执行的事件
          /// </summary>
          /// <returns></returns>
          public override string SaveAfter()
          {
              /*
               * 说明：
               * 0, 该事件仅仅与节点表单有效.
               * 1, 
               * 1, 保存后，可以处理复杂的表单字段之间的关系,比如：把从表的一个数值列求和到主表上去。
               */
              try
              {
                  // 当前的节点, 其他的变量请从 this.HisNode .
                  int nodeID = this.HisNode.NodeID;    // int类型的ID.
                  string nodeName = this.HisNode.Name; // 当前节点名称.
                  return base.SaveAfter();
              }
              catch (Exception ex)
              {
                  throw new Exception("执行[保存后执行的事件],执行节点[" + this.HisNode.NodeID + "," + this.HisNode.Name + "]，详细信息：" + ex.Message);
              }
          }
          /// <summary>
          /// 保存之前
          /// </summary>
          /// <returns></returns>
          public override string SaveBefore()
          {
              return base.SaveBefore();
          }
          #endregion 与节点表单相关事件 .
  
          #region 与撤销相关的操作.
          /// <summary>
          /// 撤销之前的操作
          /// </summary>
          /// <returns>返回撤销前提示的信息,返回null，则不提示,抛出异常则阻止撤销操作.</returns>
          public override string UndoneBefore()
          {
              /*
               * 说明:
               * 0, 撤销是一个在发送之后，由当前节点之前的发送人执行的收回发送操作.
               * 1, 该事件在执行撤销之前触发。
               * 2，如果返回null, 怎不提示，返回一个字符串则提示撤销前的警告，如果抛出异常则阻止撤销操作。
               * 3, 使用该事件，可以灵活的处理撤销前后的一些业务逻辑。
               */
              return base.UndoneBefore();
          }
          /// <summary>
          /// 撤销之后的操作 
          /// </summary>
          /// <returns>返回执行撤销成功的信息,返回null，则不提示，如果抛出异常不处理。</returns>
          public override string UndoneAfter()
          {
              /*
              * 说明:
              * 0, 撤销后事件是在执行撤销后触发。
              * 1，如果返回null, 怎不提示，返回一个字符串则提示撤销前的警告，如果抛出异常则阻止撤销操作。
              * 2, 使用该事件，可以灵活的处理撤销前后的一些业务逻辑。
              */
              return base.UndoneAfter();
          }
          #endregion 与撤销相关的操作.
  
          #region 与退回相关事件.
          /// <summary>
          /// 退回前事件
          /// </summary>
          /// <returns>退回时的提示信息</returns>
          public override string ReturnBefore()
          {
              /*
              * 说明：
              * 0, 退回前要触发的事件.
              * 1, 如果抛出异常，系统就阻止了退回，比如：有一些商品是不允许退货的，有一些商品是可以退货。
               *   执行这个事件就抛出异常系统就会把该信息提示出来。
              * 2, 返回string信息，系统就提示该信息给操作员。
              */
              try
              {
                  // 当前的节点, 其他的变量请从 this.HisNode .
                  int nodeID = this.HisNode.NodeID;    // int类型的ID.
                  string nodeName = this.HisNode.Name; // 当前节点名称.
  
                  if (1 == 0)
                      throw new Exception("该商品不允许退货，您不能退回。");
  
                  return null; //返回空就不提示。
              }
              catch (Exception ex)
              {
                  throw new Exception("执行[退回前事件],执行节点[" + this.HisNode.NodeID + "," + this.HisNode.Name + "]，详细信息：" + ex.Message);
              }
          }
          /// <summary>
          /// 退回后执行的事件
          /// </summary>
          /// <returns>退回后的提示信息</returns>
          public override string ReturnAfter()
          {
              /*
             * 说明：
             * 0, 退回前要触发的事件.
             * 1, 如果抛出异常，系统不处理，比如：比如在商城退货后就提示信息，告诉操作员。
             * 2, 返回string信息，系统就提示该信息给操作员。
             */
              try
              {
                  // 当前的节点, 其他的变量请从 this.HisNode .
                  int nodeID = this.HisNode.NodeID;    // int类型的ID.
                  string nodeName = this.HisNode.Name; // 当前节点名称.
  
                  return "退回成功."; //提示退回信息. return null, 不提示信息。
              }
              catch (Exception ex)
              {
                  return "执行[退回前事件],执行节点[" + this.HisNode.NodeID + "," + this.HisNode.Name + "]，详细信息：" + ex.Message;
              }
          }
          #endregion 与退回相关事件.
  
          #region 与加签相关的操作.
          /// <summary>
          /// 加签之后的操作
          /// </summary>
          /// <returns>返回执行的信息</returns>
          public override string AskerAfter()
          {
              return base.AskerAfter();
          }
          /// <summary>
          /// 加签答复相关的操作
          /// </summary>
          /// <returns>返回执行的信息</returns>
          public override string AskerReAfter()
          {
              return base.AskerReAfter();
          }
         
          #endregion 与加签相关的操作.
  
      }
  }  
\`\`\`
`,_key2:"查询报表设计",_key20:`
  ## API

  #### 自定义流程属性

- 该文档是用于处理，流程属性自定义的文件。

- 如果遇到流程的个性化属性设置，可以在该文件里实现。

- 在流程属性里可以连接到该页面，并传入流程模版字段.，用户需要终止流程向下运动(与删除流程不同)。

`,_key3:"帮助",_key4:"查询",_key5:"分析",_key6:"API接口",_key7:"FEE代码开发",_key8:"帮助",_key9:"流程调用"},gpn_flowrptselectfields:{_key1:"流程列表设置",_key2:"字段内容",_key3:"选择字段",_key4:"设置完成，请点击关闭按钮.",_key5:`
  #### 帮助
  - 您看到的是流程的业务字段,选择这些字段组成查询列表.
  - 选择要展示的字段，点击下一步.

  `}},sdtofflow:{gpe_sdtofflow:{_key1:"计划时间计算规则",_key10:" <li>例如: SELECT myfield FROM xxxx WHERE OID=@WorkID 返回值是一行，一列的string类型的数据，比如: 2019-09-09</li>",_key11:"按照所有节点的时间之和计算:",_key12:" <li>一个流程有多个节点，每个节点都设置了应该完成天数。</li>",_key13:" <li>一个流程应该完成的天数，是所有节点的时效考核的数据之和。</li>",_key14:"按照规定的天数计算",_key15:"<li>设置多少天，就按照这个流程的天数来计算，该流程的应该完成日期。</li>",_key2:"流程计划时间计算",_key3:"不使用",_key4:"不使用规则",_key5:"按照SQL计算",_key6:"按照所有节点的时间之和计算",_key7:"按照节点表单的日期计算:",_key8:" <li>请选择计划开始日期的字段和计划完成日期的字段.</li>",_key9:"按照SQL计算:"}},startguide:{gpe_startguide:{_key1:"发起前置导航",_key10:"扫码录入",_key11:"二维码",_key12:"条码",_key13:"其它模式",_key14:"开始节点绑定的独立表单列表",_key15:"{'@0=单选模式@1=多选模式'}",_key16:"按自定义的Url ",_key17:"请输入url，或者输入GPN_*类名,详情参考帮助.",_key18:"发起说明HTML文本",_key19:"请输入内容",_key2:"数据源配置模式",_key20:`
  #### 帮助
   
   - 发起之前需要提示的Html文本信息.
   - 比如:许可协议、注意事项、办理流程、办理程序说明等等.
   - 用户点击后,就进入发起页面.
   
    `,_key21:`
  #### 帮助
   
   - 发起前置导航，就是流程在启动之前需要有一个前置页面。
   - 在这个页面里，可以根据不同的应用场景设置不同的界面。
   - 不使用 ，不启动前置页面。
   
    `,_key22:`
  #### 帮助
   
   - 发起前置导航，就是流程在启动之前需要有一个前置页面。
   - 在这个页面里，可以根据不同的应用场景设置不同的界面。

   #### 应用场景
   - 启动一个订单要选择一个客户.
   - 对客户的选择是一个单选,只能选择一个记录.
   - 这里要配置查询条件,列表数据源,选择一笔数据根据主键查询记录.
   #### 配置图
   ![输入图片说明](./resource/WF/Admin/AttrFlow/StartGuide/Img/StartGuidSetting.png "屏幕截图.png")
   #### 效果图
   - 运行图 
   点击一条记录发起导航
   ![输入图片说明](./resource/WF/Admin/AttrFlow/StartGuide/Img/StartGuide.png "屏幕截图.png")
   #### 效果图
   - 运行流程，把导航数据导入到表单中，点击发送可以发起流程
   ![输入图片说明](./resource/WF/Admin/AttrFlow/StartGuide/Img/StartGuide2.png "屏幕截图.png")
    `,_key23:`
  #### 帮助

   - 应用前置导航可以对数据列表里批量发起子流程。
  #### 应用场景
   - 三好学生评定、分包商审核等。下面以三好学生评定以例进行说明。
    1.打开学生的实体类列表。
    2.在实体类列表里，选择多名学生（选择多行）。
    3.发起三好学生评定流程。
  
    `,_key24:`
  #### 帮助
   
   - 用户希望出现一个历史发起的流程列表，选择一条流程并把该流程的数据copy到新建的流程上。
   - 您需要在这里配置一个SQL, 并且该SQL必须有一个OID列。
   - 比如：SELECT Title ,OID FROM WF_GenerWorkFlow WHERE Title LIKE '%@Key%' AND FK_Flow='001' AND WFState=3
  

    `,_key25:`
  #### 帮助
   - 发起该流程之前，需要选择一个已经发起的流程实例作为父流程。
   - 启动该流程的时候，需要启动 /WF/WorkOpt/StartGuideParentFlowModel.htm 的页面，让用户选择一个父流程。
  #### 应用场景
   - 在执行财务报销的时候，要选择一个出差申请父流程，并把申请信息带入到报销单里面。
   - 在执行采购入库的时候，要选择一个采购申请单作为父流程。
  
  
    `,_key26:`
  #### 帮助
   - 在流程运行过程中，选择多个已完成的流程做为该流程的子流程，批量的发起。
  #### 应用场景
   - 多标段的路桥建设中，每一段的建设进度都为一个流程。
   - 在报总部审批时，可以把每一段流程做为一个子流程，多个子流程一起审批。
   - 注意，各子流程必须为同一类别。具有相同的工作。
   
    
      `,_key27:`
  #### 帮助
     
   - 此模式仅仅限于开始节点是表单树的模式。
   - 当开始节点绑定多个表单的时候，流程发起需要选择一个活的多个表单启动流程。

    
      `,_key28:`
  #### 帮助
   - 请设置URL在文本框里。
   - 该URL是一个列表，在每一行的数据里有一个连接链接到工作处理器上（/WF/MyFlow.vue)
   - 连接到工作处理器（ WF/MyFlow.htm）必须有2个参数FK_Flow=xxx&IsCheckGuide=1
   - 您可以打开Demo: /SDKFlowDemo/TestCase/StartGuideSelfUrl.vue 详细的说明了该功能如何开发。

   #### 调用GPN_ 
   - 系统约定输入GPN_页面类，转入GPN_页面,并把当前的参数全部代入到GPN_页面里.
   - 格式： GPN_XXXXX 
   - 通过GPN_ 接受参数，形成列表页面，发起流程.
    
    `,_key29:`
  #### 帮助
   - 二维码：适用于移动端，扫二维码获得一些信息，进行一些操作。
   - 条码：适用于移动端，扫条码获得一些信息，进行一些操作。
  #### 场景
   - 利用扫描枪或手机扫描功能，把带有识别码的物品信息录入到系统中。
   - 比如：维修工具归还流程中，可以利用外置扫描枪，扫描工具上的识别码（二维码或条码）。
   - 把工具的编号，名称等信息自动录入到表格中，利用发起前置导航功能，选中这些工具，发起归还流程。
    
  
    `,_key3:"不使用",_key4:"按设置的SQL-单条模式",_key5:"按设置的SQL-多条模式(用于批量发起)",_key6:"流程数据获取模式",_key7:"从历史发起的流程Copy数据(查询历史记录)",_key8:"父子流程模",_key9:"子流程实例列表模式-多条"},starguidebysqlmulti:{_key1:"按设置的SQL-单条模式",_key2:"流程编号",_key3:"名称",_key4:"查询参数",_key5:"初始化列表参数",_key6:`
  #### 帮助
   - 比如:SELECT No, Name, No as EmpNo,Name as EmpName,Email FROM WF_Emp WHERE No LIKE '%@key%'
   - 初始化列表参数，该查询语句必须有No,Name两个列，注意显示数量限制。
   - 很多场合下需要用到父子流程，在启动子流程的时候需要选择一个父流程。
   - 实例:SELECT a.WorkID as No, a.Title as Name, a.Starter, a.WorkID As PWorkID, '011' as PFlowNo, a.FK_Node as PNodeID FROM WF_GenerWorkflow a, WF_GenerWorkerlist b WHERE A.WorkID=b.WorkID AND B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.FK_Flow='011' AND a.Title Like '%@Key%'


   
  `,_key7:`
  #### 帮助
   - 比如:SELECT top 15 No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp
   - 或者:SELECT No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp WHERE ROWID < 15
   - 该数据源必须有No,Name两个列, 其他的列要与开始节点表单字段对应。
   - 注意查询的数量，避免太多影响效率。


  `},startguidebysqlone:{_key1:"按设置的SQL-单条模式",_key10:`
  #### 帮助
   - 比如:SELECT No as EmpNo,Name as EmpName ,Email FROM WF_Emp WHERE No='@Key'
   - 该数据源返回的列名大小写与开始节点表单的字段名匹配， 只有匹配成功的才能赋值.


  `,_key2:"流程编号",_key3:"名称",_key4:"数据源",_key5:"查询参数",_key6:"初始化列表参数",_key7:"装载一行的数据SQL",_key8:`
  #### 帮助
   - 比如:SELECT No, Name, No as EmpNo,Name as EmpName,Email FROM WF_Emp WHERE No LIKE '%@key%'
   - 初始化列表参数，该查询语句必须有No,Name两个列，注意显示数量限制。
   - 很多场合下需要用到父子流程，在启动子流程的时候需要选择一个父流程。
   - 实例:SELECT a.WorkID as No, a.Title as Name, a.Starter, a.WorkID As PWorkID, '011' as PFlowNo, a.FK_Node as PNodeID FROM WF_GenerWorkflow a, WF_GenerWorkerlist b WHERE A.WorkID=b.WorkID AND B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.FK_Flow='011' AND a.Title Like '%@Key%'

  `,_key9:`
  #### 帮助
   - 比如:SELECT top 15 No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp
   - 或者:SELECT No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp WHERE ROWID < 15
   - 该数据源必须有No,Name两个列, 其他的列要与开始节点表单字段对应。
   - 注意查询的数量，避免太多影响效率。


  `}},syncdata:{gpe_syncrole:{_key1:"同步数据规则",_key10:`
  #### 帮助
  - 在指定的节点发送的事件里执行同步。
  - 请选择要执行的节点。
`,_key2:"数据同步规则",_key3:"不执行同步",_key4:"任何节点发送后都执行同步",_key5:"指定的节点发送后",_key6:"流程结束时",_key7:`
  #### 帮助
  - 数据同步，就是在流程运动过程过程中向其他系统读写数据。
  - 默认为不同步。
  - 根据应用系统的需求，设置同步时间与同步方式。
  - 使用ccbpm的数据同步功能可能定期的向指定的系统推送数据。
  - 推送什么数据，在同步内容里定义。
  ##### 应用场景
  - 请假流程中，请假信息需要写入到HR系统中去。
  - 订单流程需要写入到ERP，进销存系统中去。
  ##### 其他
  - 流程都有一个业务数据表，默认名字NDxxxRpt，此表的名字可以自定义。
  - ccbpm在运行过程中，都把业务数据写入到这个表里，该表的数据是流程数据+业务数据组成。
  - 二次开发人员可以通过访问该表定期的获取数据，也可以使用触发器来完成数据同步。
`,_key8:`
  #### 帮助
  - 当用户执行发送的时候执行数据同步。
  - 任何节点执行发送，都执行同步。
  #### 其它
  - 如果数据量太大，就会导致发送变慢。
`,_key9:`
  #### 帮助
  - 在流程的结束事件里执行同步。
`},gpn_selecttableandfields:{_key1:"选择流程业务字段,在选择要同步的数据表",_key2:"选择要同步的数据",_key3:"表与字段",_key4:`
  #### 帮助
  - 请在右边的下拉框里选择要同步的数据表.
  - 选择要同步的流程业务字段.
  - 点击创建按钮，系统就会自动把要同步的业务字段信息，写入到从表里.
  - 通过配置流程数据与要同步的字段关系,完成同步内容设置.
`,_key5:`
  #### 帮助
  - 自动抄送给要绑定的人员.
`},gpn_syncdata:{_key1:"新建数据同步",_key10:"要同步的字段",_key11:"数据源表单",_key12:"数据源管理",_key13:"数据源维护",_key14:"修改",_key15:"未使用的变量:",_key16:"系统内置的API",_key17:"同步到API接口：",_key18:"无",_key19:"无",_key2:"新建数据同步",_key20:"无",_key21:"无",_key22:"无",_key23:"无",_key24:"数据源",_key25:"把流程数据同步到数据源上:",_key26:"数值",_key27:"文本",_key28:"整形",_key29:"没有判断的页面类型:[",_key3:"同步到内置的API接口",_key30:`
  #### 帮助
  - 选择同步模式: ccbpm提供了三种同步模式.
  - 请仔细阅读每种模式.
  #### 同步到数据源
  - 选择一个数据源,如果列表里没有就配置一个数据源.
  - 选择要同步的表
  - 之后流程字段与表字段的同步关系.
  #### 同步到自定义的API
  - 输入一个API 地址.
  - 系统就会把流程运行的数据同步到这个地址里面去.
  #### 同步到内置的API
  - 系统提供一个内置的API接口，按照设置的同步时间点,系统就会数据写入到这个接口里面去.
  - 您可以重写这个接口，把后把数据写入到指定的位置.
  `,_key31:`
 ### 帮助
 - 请输入API地址。
 - 格式为: \`http://xxx.xxx.xxxx\`

 ### 写入数据说明
- 系统会把流程的\`主表数据\`、\`从表数据\`、\`从表附件数据\`、\`表格附件附件数据\`形成一个JSON传入到您的接口里。
- 您需要接收这个JSON数据实体来处理它。
- 下面是JSON示例：

\`\`\`json
{
  "mainTable": {
    "Emps": "",
    "FK_DeptName": "集团总部",
    "FK_NY": "2024-11",
    "SQDept": "集团总部",
    "SQR": "admin",
    "SQRQ": "2024-11-20",
    "ChuFaShiQiDong": "4324",
    "QingJiaYuanYin": "6565",
    "QingJiaLeiXing": "1",
    "oid": "1853315159"
  },
  "dtls": [
    {
      "dtlNo": "ND401MingXiBiao",
      "dtl": [
        {
          "dtlData": {
            "ZiDuan1": "666",
            "ZiDuan2": "777",
            "Idx": "0"
          },
          "dtlAths": []
        }
      ]
    }
  ],
  "aths": [
    {
      "attachmentid": "ND401_QJCLTJ",
      "athdb": {
        "fileFullName": "D%3A%5CJFlow2024%5Cjflow-web%5Csrc%5Cmain%5Cwebapp%5CDataUser%2FUploadFile%5CND401%5C%2F1853315159%2Fbe4b3ad8a85740df950bd029bf46d055.pdf",
        "fileName": "NewPortableDocument1.pdf",
        "sort": "",
        "fileExts": "pdf",
        "rdt": "11-20 10:42",
        "myPK": "be4b3ad8a85740df950bd029bf46d055",
        "refPKVal": "1853315159",
        "rec": "admin",
        "recName": "admin",
        "fk_dept": "100",
        "fk_deptName": "集团总部"
      }
    }
  ]
}
\`\`\`

#### JSON说明
- \`mainTable\` 为主表数据，包含表单中字段值和系统字段值。
- \`dtls\` 为从表数据集合。
- \`aths\` 为附件数据集合，需要注意的是附件全路径（\`fileFullName\`）使用了URL编码，接收到后需要做解码处理。

#### URL解码 NetCore
\`\`\`c#
System.Net.WebUtility.UrlDecode(fileFullName);
\`\`\`
#### URL解码 JAVA
\`\`\`java
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.SortedMap;
import java.util.TreeMap;
/**
 * Java接收API的例子
 * 注：以下代码仅供参考
 */
@RestController
public class TestController {

    @PostMapping("/testReceive")
    @ResponseBody
    public Object testReceive(@RequestBody Map<String,Object> map){
        System.out.println(map);
        JSONObject obj = JSONUtil.parseObj(map);
        JSONObject mainTable = obj.getJSONObject("mainTable"); //主表数据
        JSONArray dtls = obj.getJSONArray("dtls"); //从表数据集合
        JSONArray aths = obj.getJSONArray("aths"); //附件数据集合
        if(!aths.isEmpty()){
            String fileFullName = aths.getJSONObject(0).getJSONObject("athdb").getStr("fileFullName");
            java.net.URLDecoder.decode(fileFullName, "UTF-8"); //URL解码
        }
        SortedMap<Object, Object> sortedMap = new TreeMap<Object, Object>() {
            private static final long serialVersionUID = 1L;
            {
                put("message", "执行成功");
                put("code", 200);
                put("data", JSONUtil.toJsonStr(JSONUtil.parseObj(map)));
                put("msg", "");
            }};
        return JSONUtil.toJsonStr(sortedMap);
    }
}
\`\`\`
`,_key32:`
  #### 帮助
  - 数据源：就是链接数据库的工具.
  - 如果没有您的数据源，需要在系统管理里创建一个数据源.
`,_key33:`
  #### 帮助
  - 选择要同步数据的表.
  - 注意不能选择视图
  - 完成之后就需要设置字段的同步对应关系.

`,_key4:"同步到API接口",_key5:"输入API",_key6:"请输入API接口地址",_key7:"数据源",_key8:"表",_key9:"表的主键"},syncdata:{_key1:"数据同步",_key10:"表名",_key11:"主键",_key12:"主键类型",_key13:"源表单ID",_key14:"名称",_key2:"流程编号",_key3:"{'@DBSrc=按数据源同步@API=按API同步'}",_key4:"同步类型",_key5:"备注/说明",_key6:"API链接URL",_key7:"数据库链接URL",_key8:"数据源",_key9:"数据表"},syncdatabyapi:{_key1:"同步到API",_key2:"流程编号",_key3:"API地址",_key4:"备注"},syncdatabydbsrc:{_key1:"同步到数据库",_key10:"主键类型",_key11:"字段对应",_key12:"更新成功...",_key2:"流程编号",_key3:"数据源表单",_key4:"表单名称",_key5:"数据源ID",_key6:"数据源名称",_key7:"数据表",_key8:"表名",_key9:"表的主键"},syncdatafield:{_key1:"字段同步",_key10:"选字段",_key11:"{'@none=无@varch2int=varchar转int@varchar2float=varchar转float@varchar2Date=varchar转date@number2varchar=number转varchar@int2boolen=int转boolen'}",_key12:"转换函数",_key2:"流程编号",_key3:"关键内容",_key4:"表单ID",_key5:"字段",_key6:"字段名",_key7:"类型",_key8:"类型",_key9:"同步到字段"}},ver:{gl_flowver:{_key1:"版本管理",_key10:"设置主版本,删除,编辑",_key11:"已发布",_key12:"删除,编辑",_key13:"新建流程版本",_key14:"已发布",_key15:"设置主版本",_key16:"您确定要设置当前版本为主版本？",_key17:"删除",_key18:"您确定要删除吗?",_key19:"编辑",_key2:"新建流程版本",_key20:"未实现的按钮功能:",_key3:"版本号",_key4:"流程编号",_key5:"名称",_key6:"发布状态",_key7:"运行数",_key8:"完成数",_key9:"未发布"},gpe_fullsa:{_key1:"计算未来处理人",_key10:"生成成功,在途的流程就会重新计算接受人.",_key11:`
  #### 帮助
  - 自动计算未来处理人，是指在流程发起的时候，自动计算出来流程要走的方向以及每个节点的抄送人员、处理人员。
  - 不计算：是一个默认的模式，是指每次发送的时候计算下一步的接受人.
  - 自动计算：在开始节点填写表单之后，就执行计算每个节点的接受人，抄送人。
  #### 应用场景
   - 适合不同的客户需求，计算未来接收人，能够让发起人，或者中间节点的处理人清楚的知道未来处理人。
   - 更多帮助: https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661875&doc_id=31094
  `,_key12:`
  
  #### 帮助 
  - 自动计算：在开始节点填写表单之后，就执行计算每个节点的接受人,抄送人.
  - 该模式应用场景较少.
  - 如下图:
  - ![输入图片说明](./resource/WF/Admin/AttrFlow/FullSA/FullSA.png);

  #### 生成数据版本号
  - 发起人启动起来流程以后，系统就会计算运动路径以及处理人，如果流程模板在中途变更了(主要是方向条件与接受人规则发生变化了),也不影响流程运行.
  - 如果需要对运行的流程实例，接受变更后的影响，就需要生成数据版本编号.
  - 每个流程实例启动后，就记录了当前流程模板的数据版本好, 在流程运行过程中，如果版本号变化了，就会重新计算接受人.
  #### 其他
  - 如果流程发生减少节点、减少表单字段信息变更，就需要创建流程模板。
  - 如果接受人规则、抄送规则、方向条件等变更，则不需要创建流程模板版本。

  `,_key2:"检查正确性",_key3:"生成数据版本号",_key4:"工作模式",_key5:"不计算",_key6:"自动计算未来处理人",_key7:"检查正确性",_key8:"生成数据版本号",_key9:"您确认要执行吗?"}}},attrnode:{accepterrole:{accepterrolebinddept:{_key1:"绑定部门",_key2:"节点ID",_key3:"部门",_key4:"选择部门"},accepterrolebinddeptorg:{_key1:"绑定部门",_key2:"节点ID",_key3:"部门",_key4:"选择部门"},accepterrolebinddeptstation:{_key1:"绑定部门角色",_key2:"节点ID",_key3:"部门",_key4:"选择部门",_key5:"角色",_key6:"选择角色",_key7:"是否计算子部门",_key8:"递归寻找子部门的数据,一直找到叶子节点."},accepterrolebindemp:{_key1:"绑定人员",_key2:"节点ID",_key3:"人员",_key4:"选择接收人",_key5:"请选择接受人"},accepterrolebindsftable:{_key1:"绑定字典",_key2:"节点ID",_key3:"绑定字典(多参)",_key4:"请选择字典"},accepterrolebindstation:{_key1:"绑定角色",_key10:`
  1. 岗位切片-严谨模式：如果配置了严谨模式，效果是有部分人员绑定了这几个岗位，这几个岗位必须每个岗位下都有人被绑定，如果有一个岗位下没查到对应岗位的人员，就算所有岗位没查到人员数据。
  2. 岗位切片-宽泛模式：如果配置了宽泛模式，效果是有部分人员绑定了这几个岗位，不深究每个岗位是否有人员被绑定，查找这几个岗位下人员数据的并集，最终查到的人员数据最少一条。如果在这几个岗位下都没有人员被绑定，也就是没有查到人员，会给前台一个提示。

这里的岗位等同于角色，不同的业务场景叫法不同，意义一样。
  `,_key11:`
  #### 帮助 -岗位找人规则.
  - 寻找人的路径, 在树结构里面.
  #### 岗位找人规则 
  - 递归父级,父级平级寻找.
  - 递归父级寻找.
 `,_key2:"节点ID",_key3:"身份规则",_key4:"角色",_key5:"选择角色",_key6:"岗位计算方式",_key7:"{'@0=角色集合模式@1=岗位切片-严谨模式@2=岗位切片-宽泛模式'}",_key8:"岗位找人规则",_key9:"{'@0=递归父级,父级平级寻找@1=递归父级直线寻找@2=向下级寻找'}"},accepterrolebyempsfrmdtl:{_key1:"从表里的人员编号字段",_key2:"节点ID",_key3:"表单ID",_key4:"从表",_key5:"从表列",_key6:"选择字段"},accepterroleen0:{_key1:"表单方案",_key10:"从表测试",_key11:"工具栏-Batch标准",_key12:"工具栏-Search标准",_key13:"绑定角色",_key14:"平铺",_key15:"分组",_key16:"绑定人员",_key17:"部门树结构",_key18:"No=编号,Name=名称,Tel=电话",_key19:"部门分组结构",_key2:"节点ID",_key20:"绑定部门",_key21:"树结构",_key22:"平铺模式",_key23:"绑定权限组",_key24:"平铺",_key3:"表单字段",_key4:"GenerList测试",_key5:"发起GL",_key6:"发起PG",_key7:"待办",_key8:"在途",_key9:"草稿"},accepterrolemleader:{_key1:"连续多级主管",_key10:"是指不包含选择岗位的人员，长沙律所的需求:到主任岗位，但是要去掉主任.",_key2:"节点ID",_key3:"角色",_key4:"选择角色",_key5:"同时不超过发起人向上的",_key6:"级别",_key7:"去尾部(去掉最后一个接收人).",_key8:"判断领导类型",_key9:"{'@0=智能岗位判断@1=仅按部门领导@2=仅按人员直属领导'}"},ar501:{_key1:"直接上级",_key2:"节点ID",_key3:"部门编码",_key4:"岗位类型"},arbindstationspecdept:{_key1:"按指定的部门集合与设置的角色交集计算",_key10:"参数",_key2:"节点ID",_key3:"部门规则",_key4:"参数",_key5:"角色",_key6:"选择角色",_key7:`
    #### 帮助
    - 指定的部门集合递归模式.
    - 0=递归并累加,递归到根节点,并把找到的人累加起来.
    - 1=递归不累加,向根节点递归,如果找到人,就不在递归了.
    - 2=不递归, 仅仅按照指定的部门寻找.
    `,_key8:"递归模式",_key9:"{'@0=递归并累加@1=递归不累加@2=不递归'}"},arbindstationspecsta:{_key1:"按指定的岗位集合与设置的部门交集计算",_key2:"节点ID",_key3:"部门规则",_key4:"参数",_key5:"部门",_key6:"选择部门"},arbindwebapi:{_key1:"绑定WebApi",_key10:"数据格式",_key11:"{'@0=From格式@1=JSON格式'}",_key12:"执行测试",_key13:"输入参数",_key14:"{'格式@BU=1001@PDT=1002'}",_key15:"您确定要执行吗？",_key16:"tabOpen@接受人:",_key17:`{'
  ####  帮助
  - 请输入完整的url 比如: http:/ccbpm.cn:9090/xxx.do?xx=xx&WorkID=@WorkID&Token=@WwebUser.Token
  - 内部参数格式: @WebUser.* 是当前登录人员的信息.
  - 表单参数: @+字段名, 比如审批金额: @SPJE   
  - 流程参数： @WorkID , @NodeID  两个固定的参数.
  ####  对于post模式.
  - 请参考 post填写帮助.
  ####  返回值格式.
  - 必须返回: zhangsan,lisi,wangwu 这样的格式.
  '}`,_key18:`
  #### 自定义模式
  - 在【自定义数据内容】输入json字符串，字符串内可以使用@+字段名.
  - 比如：
  {
    QingJiaTianShu:@QingJiaTianShu
    WorkID:@WorkID
    NodeID:@FK_Node
    User:@WebUser.No
  }
  - 参数里包括三类:
  - 1. 内置参数@WebUser.* ,   解释: 当前登录人员的信息, @WebUer.No,  @WebUer.Nme,  @WebUer.FK_Dept,  @WebUer.DeptName,  @WebUer.OrgNo
  - 2. 表单参数:@表单字段     解释: 表单的英文字段名.
  - 3. 流程参数:@WorkID   @NodeID    解释:当前的工作ID，节点ID.
  #### 全量模式
  - 把表单字段, 作为一个大的json传入接口里面去.
  - 接口开发者，获得表单数据进行有效的利用，生成下一步工作人员，返回过来。
  `,_key19:`
  #### 帮助
  - 返回的JSON从那个节点下开始获取数据，如果没有节点就不需要设置.
  #### 比如1：返回数据
   {
        "contents": [
          {
             "UserNo": "string",
             "UserName": "string",
          },
          {
              "UserNo": "string",
               "UserName": "string",
          }
        ]
   }

   - 这个模式需要配置节点ID: contents
   #### 比如2：返回数据
    [
          {
             "UserNo": "string",
             "UserName": "string",
          },
          {
              "UserNo": "string",
               "UserName": "string",
          }
        ]

   - 该模式不需要配置.
  `,_key2:"基本设置",_key3:"请求模式",_key4:"{'@Get=Get模式@POST=Post模式'}",_key5:"备注",_key6:"POST设置",_key7:"参数模式",_key8:"{'@0=自定义模式@1=全量模式'}",_key9:"自定义数据内容"},arstation:{_key1:"绑定角色",_key2:"节点ID",_key3:"名称",_key4:"角色",_key5:"选择角色"},arwebapi:{_key1:"绑定WebAPI",_key2:"节点ID",_key3:"选择WebAPI字典"},gpe_accepterrole:{_key1:"接收人规则",_key10:"身份规则",_key100:`

  #### 帮助

  - 仅适用于子线程节点，按照部门分组子线程上的处理人员。
  - 每个部门一个任务，如果该部门的其中有一个人处理了，就标识该部门的工作完成，可以流转到下一步。
`,_key101:`
  #### 帮助
  - 绑定的所有的人员，都可以处理该节点的工作。
  - 绑定多少个人，当前节点就有多少个人处理，这一种是最简洁最直接的方式。
  - 适用于当前节点人员比较稳定，一般不会变化的情况。
  - 如果人员变化比较频繁，就需要设置角色，让角色设置人员。
`,_key102:`
        
  #### 帮助
          
   - 就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。 
   - 比如：我要请假，找部门负责人，就按照当前操作员的身份计算。 
   - 有的环境下并不是按照当前人员计算。 
   - 比如：我要为别人请假，找部门负责人，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。 

        
  #### 说明
  
   - 上一个节点发送人的直属领导，处理该工作。 
   - 部门负责人信息，存储到表 Port_Dept 字段：Leader 中.  
   - 注意:Leader 字段是登录人员的帐号，不是人员名称，如果没有此列系统就报错。   
   - 说明：如果当前部门没有负责人，就向上一级部门去找负责人，如果在没有，就提示错误。  
        
    `,_key103:`
        
    #### 帮助
            
     - 就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。 
     - 比如：我要请假，找部门部门分管领导，就按照当前操作员的身份计算。 
     - 有的环境下并不是按照当前人员计算。 
     - 比如：我要为别人请假，找部门分管领导，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。 
          
    #### 说明
    
     - 上一个节点发送人的分管领导，处理该工作。 
     - 部门负责人信息，存储到表 Port_Dept 字段：Specer 中.  
     - 注意:Leader 字段是登录人员的帐号，不是人员名称，如果没有此列系统就报错。   
     - 说明：如果当前部门没有分管领导，就向上一级部门去找负责人，如果在没有，就提示错误。  
          
      `,_key104:`
  #### 说明  
   - 节点绑定部门就是该节点下绑定部门里面的所有人员都可以接受该工作.
          
  `,_key105:`
 
  #### 说明
   - 指定节点发送人的直属领导，处理该工作。 
   - 信息，存储到表 Port_Emp 字段：Leader 中.  
   - 说明：使用本规则前，请配置相应人员的直属部门的Leader！ 
   #### 技术说明
  - Port_Emp 是人员表, Leader 字段就是本部门的负责人.
  - Port_Emp.Leader 是存储的部门领导登录账号.
  - 如果找不到(没有设置)，部门的领导，系统默认会向部门领导去找.
  `,_key106:`
  #### 什么是人员身份
   - 就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。
   - 比如：我要请假，找部门负责人，就按照当前操作员的身份计算。
   - 有的环境下并不是按照当前人员计算。
   - 比如：我要为别人请假，找部门负责人，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。 
  #### 说明
   - 上一个节点发送人的直属领导，处理该工作。
   - 部门负责人信息，存储到表 Port_Dept 字段：Leader 中.
   - 注意:Leader 字段是登录人员的帐号，不是人员名称，如果没有此列系统就报错。
   - 如果当前部门没有负责人，就向上一级部门去找负责人，如果还没有，就提示错误。 
`,_key107:`
  #### 帮助   
   - 指定节点发送人的上级部门所在角色下的所有人员。 
   - 注意：上级部门必须绑定角色 
`,_key108:`
  #### 帮助       
   - 当前节点的处理人与开始节点一致，发起人是 zhangsan,现在节点的处理人也是zhangsan。   
   - 多用于反馈给申请人节点，通知申请人审批审核结果，此工作已经审核审批完毕。
   #### 图例
   
   - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow3.png "屏幕截图")

`,_key109:`
  #### 帮助      
   - 节点A是zhangsan处理，发送到节点B,也是需要zhangsan处理。 
   - 就是自己发送给自己的模式。 
`,_key11:"身份规则",_key110:`
  #### 帮助  
   - 当前节点的处理人与指定的节点处理人相同。
   - 所指定的节点一般都是当前节点以前的节点，由于分支原因会导致历史的节点有多个。
   - 如果出现多个，系统就会按照节点的发生时间排序的第一个节点计算。  
      
`,_key111:`
#### 帮助
 -  绑定的字典计算.
 - 请参考字典的概念，并定义字典表.
 -  字典维护: 系统设置=>字典维护.
`,_key112:`
  #### 帮助
   -  该SQL是需要返回No,Name两个列，分别是人员编号,人员名称，返回的数据必须按照顺序来。
   -  SQL语句支持ccbpm表达式, 比如：SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   -  比如：SELECT No,Name FROM Port_Emp WHERE FK_Dept='@MyFieldName' MyFieldName 必须是节点表单字段.
   -  什么是ccbpm表达式，请百度：ccbpm 表达式。
   -  注意：1. 区分大小写。2. 顺序不能变化, No,Name 
   #### 其他1
   - 复杂的，常用的sql,可以使用 '按设置的SQLTempate获取接受人计算' .
   #### 其他2
   - 如果是队列模式SQL语句的写法: SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ORDER BY Idx  
   - Idx 是顺序号.
      
`,_key113:`
  #### 帮助
   - 对于经常使用的、复杂的用sql表达的接收人场景，保存起来，在其他节点上可以调用.
   - SQL模板变化后，其他节点跟着变化. 是引用关系，而不是复制关系.
   - 场景: 开发人员把规则配置好，业务人员可以调用.
   #### 技术信息
   - 数据存储在 wf_sqltemplate 里面. 
   - 可以手工的维护上.
`,_key114:`
 
  #### 帮助
   - 此方法与分合流相关，只有当前节点是子线程才有意义。
              
`,_key115:`
#### 接收人规则 - 自由选择

- 这一模式依赖于上一个节点的发送人的主观选择，而非自动计算。
- 在“海选”模式下，您可以自由选择任何人作为接收者。就像在下图中看到的那样，您可以在\`通用的人员选择器\`中进行搜索。
- 例如，当A节点发送到B节点时，如果B节点的接收人规则由A来选择，这种操作方式类似于发送邮件——即您选择谁，审批信息就发送给谁。
- **加载节点默认接收人**：启用此选项后，当前节点的接收人将默认采用下方选定的人员，但在发送时仍可进行调整或增加其他接收人。此功能需结合下方的人员选择功能使用。
  - 启用“加载节点默认接收人”后，请在人员选择框中指定要默认加载的接收人。

#### 通用人员选择器示意图

- ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/BySelected.png "屏幕截图.png")
      
`,_key116:`
  #### 帮助
   - A节点发送到B节点，如果B节点的接受人规则是由A来选择的,这样的行为类似于发送邮件模式，就是我选择谁就发送给谁.
   - 这种模式是有上一个节点的发送人主观判断的，而非自动计算。
   - 固定范围的选择:就是需要设置选择人的范围，比如：按照SQL,部门，人员设定仅仅选择副局长，副部长.
  #### 固定范围人员选择器效果图
  - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/BySelectedFix.png "屏幕截图.png")
      
`,_key117:`
 #### 帮助
  - 选择其他组织的联系人，就是用户选择谁就发送给谁.
  - 这种模式是有上一个节点的发送人主观判断的，而非自动计算。
 #### 固定范围人员选择器效果图
 - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/BySelectedFix.png "屏幕截图.png")
     
`,_key118:`
  #### 帮助
   - 是由填写表单里的枚举字段值控制的，根据对应枚举字段值不同，所处理人不一样这样的行为使用这个字段路由.
   - 字段名称的配置：字段ID(示例：请假类型枚举字段，对应的字段ID是QJLX)
   - 配置格式是：@ + 枚举key + , + 人员账号No（示例：@0,admin）
      
`,_key119:`

  #### 帮助
   -  该URL是点击发送直接弹出自定义的人员选择的页面，需要开发人员将接收人的信息保存到 WF_SelectAccepter表里.
   -  系统将会把当前节点的信息传入到您的url里面去，比如：FK_Node,WorkID,FK_Flow
   -  在选择完毕后,您需要将选择的用户ID,存储到到接口里面去。

  #### DEMO 
   - /DataUser/PopSelf.htm
      
`,_key12:"部门范围规则",_key120:`
 
  #### 帮助
   - 请设置webpai， 点击webApi设置按钮.
   - 返回的数据格式为: zhangsan,lisi,wangwu
   - 多个人员用逗号分开.
      
`,_key121:`
  #### 帮助
   - 表单里采集的是部门编号，按照部门编号寻找部门负责人。
   - 部门表:Port_Dept  负责人字段 Leader
`,_key122:`
#### 帮助
 - 表单里采集的是岗位编号，按照岗位编号该岗位下的人员。
 - 岗位表:Port_Station  岗位人员部门对应关系表: Port_DeptEmpStation 
 - 在ccbpm中岗位与角色是同一个概念.
#### 仅按角色计算.
- 该角色下所有的人员，作为接受人的对象。

#### 按角色智能计算
- 首先从登录人员的部门里寻找具有该角色的人员集合，如果没有找到，就到当前部门的上一级部门寻找。
- 任何一级寻找到，就把这些人员作为投递对象。
- 如果寻找到根目录仍然没有找到，系统就会抛出异常.
- 更多详细的算法说明，参考按照岗位智能计算说明。
`,_key123:`
  #### 帮助
   - 在设计节点表单时，请添加一个用于保存人员信息的字段（如“部门负责人”），该字段将作为本节点的指定接收人。
  #### 运行图
  -  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/EmpsField.png "屏幕截图.png")
      
`,_key124:`
 
  #### 帮助
   - 适用于分合流场景，当前节点的上一个节点是分流节点, 当前节点是子线程有效.
   - 上一个节点在从表里采集到接收人信息，做为当前节点的接收人.
   - 此方法与分合流相关，只有当前节点是子线程才有意义。
   - 当前参数为明细表的字段列，如果不填写，就默认为 UserNo 。
      
`,_key125:`
 
  #### 帮助

  - 用流程事件,通过调用设置接受的接口,来设置当前节点的接收人,实现的把接受人信息写入接收人列表里。
  - 这里需要启动流程事件,在事件里动态的,用程序来计算接受人.
`,_key126:`
 
  #### 帮助
  - 定义: 按照格式配置人员到人员的接收人的路径,每个人员的下一个节点的处理人是固定的.
  - 格式为 @zhangsan,lisi@wangwu,zhaoliu 说明：如果是张三发送的就发送到李四身上. 多个人员对用@分开。
  - 默认接受人列表，就按照默认值寻找: @Defualt,zhangsan 着一样配置表示，没有找到人就按照默认值投递。
  - 应用场景: 1. 人员规则比较固定. 2.数据量较小.  3. 临时性的项目组工作.
  #### 配置效果图
  -  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ByFromEmpToEmp.png "屏幕截图.png")

      
`,_key13:"部门范围规则",_key14:"部门范围规则",_key15:"部门范围规则",_key16:"部门范围规则",_key17:"设置范围",_key18:"按组织结构绑定",_key19:"按角色智能计算",_key2:"初始化失败，未获取到主键",_key20:"仅按绑定的角色计算",_key21:"按绑定的人员计算",_key22:"按绑定的角色与部门交集计算",_key23:"按指定节点的人员角色计算",_key24:"请输入节点ID",_key25:"按绑定部门计算，该部门一人处理标识该工作结束(子线程)",_key26:"找本部门范围内的角色集合里面的人员",_key27:"找部门的领导(主管,负责人,Port_Dept.Leader)",_key28:"找部门的分管领导(Port_Dept.Specer)",_key29:"找指定节点的人员直属领导(主管,负责人,Port_Emp.Leader)",_key3:"发起人规则",_key30:"按绑定的部门计算",_key31:"按指定的部门集合规则与绑定的角色交集计算",_key32:"按指定的角色集合规则与绑定的部门交集计算",_key33:"连续多级主管",_key34:"指定角色模式",_key35:"指定通讯录模式",_key36:"请输入级别",_key37:"直接上级",_key38:"直接上2级",_key39:"按上一个节点的处理人身份",_key4:"流程发起人设置",_key40:"发送人上级部门的负责人",_key41:"发送人上级部门角色下的人员(需绑定角色)",_key42:"按指定节点处理人",_key43:"与开始节点处理人相同",_key44:"与上一节点处理人相同",_key45:"与指定节点处理人相同",_key46:"技术实现",_key47:"按设置的SQL获取接受人计算",_key48:"按SQL确定子线程接受人与数据源",_key49:"绑定字典(多参数)",_key5:"所有人都可以发起(默认)",_key50:"按照WebAPI计算",_key51:"按照组结构绑定",_key52:"仅按绑定的角色计算",_key53:"固定范围选择-指能选择组中的人员",_key54:"使用人员选择器-主观选择",_key55:"自由选择(海选)",_key56:"固定范围选择",_key57:"自定义人员选择器",_key58:"请输入自定义的url",_key59:"使用人员选择器-预先选择",_key6:"绑定角色计算",_key60:"自由选择(海选)",_key61:"固定范围选择",_key62:"节点表单字段",_key63:"主表字段是人员编号",_key64:"从表里字段是人员编号",_key65:"字段是部门编号(按部门的领导计算)",_key66:"字段是角色编号(按角色智能计算)",_key67:"字段是角色编号(仅按角色计算)",_key68:"字段是权限组",_key69:"由上一节点的明细表来决定子线程的接受人",_key7:"按绑定人员计算",_key70:"输入从表人员字段",_key71:"路由配置",_key72:"人员路由列表",_key73:"请阅读帮助规则输入参数",_key74:"部门路由列表",_key75:"请阅读帮助规则输入参数",_key76:"字段路由列表",_key77:"其它方式",_key78:"由FEE来决定",_key79:"保存成功，缓存清除了。",_key8:"按绑定部门计算",_key80:"身份规则",_key81:"部门范围规则",_key82:"角色范围规则",_key83:"设置范围",_key84:"设置WebApi",_key85:`
  #### 帮助
  - **定义**：发起人规则按照绑定的角色来计算，只有指定角色的人员才能发起该流程。
  - **配置方法**：请在此页面中点击「角色」后面的小齿轮选择角色。
  - **组织维护**：请在组织结构中维护角色数据，管理员可在组织页面创建角色，并在人员详情中为人员绑定角色。
  - **适用场景**：适用于仅允许特定岗位或角色人员发起流程的业务需求。
  - **注意事项**：如需调整可发起人员，请及时维护角色与人员的绑定关系。
  #### 维护角色（添加、删除）
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/EditStation.png "屏幕截图.png")
  #### 为人员添加角色
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/AddStation.png "屏幕截图.png")
  `,_key86:`
  #### 帮助
  - **定义**：发起人规则按照绑定的部门来计算，只有指定部门的人员才能发起该流程。
  - **配置方法**：请在此页面中点击「部门」后面的小齿轮选择部门。
  - **组织维护**：请在组织结构中维护部门数据，管理员可在组织页面创建部门，并在人员详情中为人员绑定部门。
  - **适用场景**：适用于仅允许特定部门人员发起流程的业务需求。
  - **注意事项**：如需调整可发起人员，请及时维护部门与人员的绑定关系。
  #### 维护部门（添加、删除）
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/EditDept.png "屏幕截图.png")
  #### 为人员添加部门
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/AddDept.png "屏幕截图.png").
  `,_key87:`
  #### 帮助
  - 角色下的人员集合与部门下的人员集合的交集可以发起.
  `,_key88:`
  #### 帮助
  - 对于集团版一个组织设计一个流程如果要共享给其他组织使用，就可以启用该功能.
  - 这就叫流程模板共享, 共享的流程都必须是任何人都可以发起的流程.
  ##### 其他
  - 关于ccbpm的工作模式，请参考doc.ccbpm.cn 手册. 
  `,_key89:`
  #### 帮助
  - 我们把用户分为外部用户与内部用户.
  - 内部用户就是组织内的用户，存储在Port_Emp表里, 就是组织内的工作人员.
  - 外部用户有多种, 比如:供应商、销售商、合作伙伴这些人员可以存储自己指定的表里.
  - 更多信息请参考操作手册 doc.ccbpm.cn
  #### 学生请假系统
  - 流程图: 
  - 教职工就是内部用户，家长为孩子请假，家长登录就是外部用户.
  - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/StartGuest.png "屏幕截图")
  - 外部用户也有待办、在途、发起、流程操作，接口与内部用户不同.
  #### 外部用户发起流程的API接口.
  - BP.WF.Dev2InterfaceGuest.*.* 
  - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/StarterDev2.png "屏幕截图.png")

  `,_key9:"按绑定的角色与部门交集计算",_key90:`
  #### 流程发起人（流程启动权限）
  - **默认设置**：所有用户均可发起流程，无限制。
  - **定义**：流程发起人即具有启动特定流程权限的人员。
  #### 其他说明
  - 某些流程不应出现在「发起流程」的列表中（例如子流程）。
  \`\`\`tex
  示例：子流程不能被单独调用，应在其主流程中触发。
  \`\`\`
  - 在流程属性中，提供「是否可独立启动」的开关选项:
  \`\`\`tex 
  开启：正常显示在发起流程列表中。
  关闭：即使用户拥有发起权限，也不会显示在列表中。
  \`\`\`
  #### 发起流程列表接口
  - 系统可通过调用接口获取当前用户可以发起的流程列表。
  - 接口逻辑会自动过滤掉不可见或不可独立启动的流程。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/StarterAnyOne.png "屏幕截图.png")
  #### 独立启动
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/FlowStartRule.png "屏幕截图.png")
  `,_key91:`
  #### 帮助
  - 按绑定的人员计算, 绑定的人才能发起流程.
  `,_key92:`
  #### 帮助
  - 定义: 接受人规则,就是A节点发到B节点, B节点上那些人可以处理B节点上的工作,根据不同的情况下，我们做不同的处理，这就叫接受人规则.
  - 接收人规则,分为两大类:主观选择与自动计算.
  - 功能拓扑图

  #### 找人算法
  
   -  第0步：首先从本级部门内的人员寻找，该节点绑定的角色，如果找不到人就进入下一步寻找。
   -  第1步：直线上级寻找，一直查询到根节点，如果找不到人就进入下一步寻找。
   -  第2步：直线上级的平级部门寻找，一直查询到根节点，如果找不到人就进入下一步寻找。
   -  第3步：当前部门的下一级所有的部门寻找。
   -  第4步：查找全局角色人员。
   
  #### 什么是人员身份? 
   -  就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。
   -  比如：我要请假，找部门负责人，就按照当前操作员的身份计算。
   -  有的环境下并不是按照当前人员计算。 
   -  比如：我要为别人请假，找部门负责人，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。
   -  详见Entity内说明。
   #### 其他说明
   - 该选项与仅按照角色计算有区别.
   - 仅按照角色计算，就是发送给选择的角色下的所有的人。
  `,_key93:`
  #### 帮助
   - 当前节点设置角色集合，设置部门集合规则.
   - 系统在计算的时候，就可以根据部门规则求出部门集合，加上角色集合求出他们的交集。
  #### 其他
  - 为天宇集团开发,
  - 开发日期: 2023.07.18
  #### 累加场景
  - 一个单子，需要子公司的主管审批,也需要总公司的主管审批,根据指定的部门一步步的寻找,然后按照主线直线寻找.
  - 在每个部门寻找出来的人员就累加起来.
    `,_key94:`
  #### 帮助

   - 当前节点绑定角色的集合下面的人员集合作为接受人。
   - 比如：一个省级的公安系统应用里，当前节点绑定派出所所长角色, 如果仅按照角色计算，就会投递到全省的所有派出所所长。
   - 如果按照角色智能计算，就会投递到该警察所在部门的派出所所长。
   #### 其他
   - 全局的按照角色寻找接收人，不考虑部门的维度。

    `,_key95:`
  #### 帮助

   - 当前节点绑定的组中角色集合下的所有人员。
   #### 其他

    `,_key96:`
  #### 帮助
   - 绑定的所有的人员，都可以处理该节点的工作。
   - 绑定多少个人，当前节点就有多少个人处理，这一种是最简洁最直接的方式。
   - 适用于当前节点人员比较稳定，一般不会变化的情况。
   - 如果人员变化比较频繁，就需要设置角色，让角色设置人员。     
`,_key97:`
  #### 帮助
   - 取既具备此角色集合的又具备此部门集合的人员，做为本节点的接受人员。
   - 部门人员是一个集合，角色人员是一个集合，两个集合相交的人员集合就是当前节点要投递的对象。
`,_key98:`

  #### 帮助

   - 该操作需要设置部门与设置角色，两个设置。
   - 当前节点的处理人员需要求两个集合的交集。
   - 比如:在角色里设置部门经理角色，在部门里设置财务与人力资源两个部门。
   - 系统就会得到两个人员集合，第一个集合是所有具有部门经理角色的人员，第2个集合就是财务部，人力资源部所有的人员。
   - 两个的交集就是一个财务部经理于一个人力资源部经理。

`,_key99:`
  #### 帮助
   - 指定节点处理人员的身份的角色做为计算规则。
   - 与当前操作员角色身份不同的是，以以前的节点处理人的身份信息，部门信息，角色信息来计算。
`},gpe_ardeptmodel:{_key1:"部门集合范围",_key10:"指定节点提交人的主部门",_key11:"按表单字段计算",_key12:"字段(参数)值是人员编号-主部门",_key13:"字段(参数)值是人员编号-所有部门",_key14:"字段(参数)值是部门编号",_key15:"系统参数值是部门编号",_key16:"请输入系统参数",_key17:`
  #### 说明
   - 提交人所有的岗位集合,与当前的岗位集合匹配.
    `,_key18:`
    #### 说明
     - 提交人登录部门下的岗位集合.
  `,_key19:`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `,_key2:"按发送节点发送人计算",_key20:`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份.
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `,_key3:"(上一节点)发送人所有的部门",_key4:"(上一节点)发送人登录部门",_key5:"(上一节点)发送人使用部门",_key6:"(开始节点)发起人使用部门",_key7:"按指定节点提交人计算",_key8:"指定节点提交人的使用部门",_key9:"指定节点提交人的所有部门"},gpe_arstamodel:{_key1:"角色集合范围",_key10:"字段(参数)值是角色编号",_key11:`
  #### 说明
   - 提交人所有的岗位集合,与当前的岗位集合匹配.
    `,_key12:`
    #### 说明
     - 提交人登录部门下的岗位集合.
  `,_key13:`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `,_key14:`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份.
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `,_key2:"按发送节点发送人计算",_key3:"发送人所有的角色",_key4:"发送人使用的角色",_key5:"按指定节点提交人计算",_key6:"指定节点提交人的使用角色",_key7:"指定节点提交人的所有角色",_key8:"按表单字段计算",_key9:"字段(参数)值是人员编号-所有角色"},gpe_selectormodel:{_key1:"可选人员范围",_key10:"按SQL计算",_key11:"输入部门分组SQL",_key12:"输入人员SQL",_key13:"按SQL模板计算",_key14:`
  #### 帮助
  - 选择已经预制好的SQL语句,查询出来可以选择的人员范围.
  - 这些模板文件都存储在 WF_SQLTemplate ,您可以使用 SELECT No,Name FROM WF_SQLTemplate WHERE SQLType=5 查询出来这些模板.
  - 维护这些模板在表单设计器中维护，也可以手工维护.
  `,_key15:`
  #### 帮助
   - 按选择的部门与角色的交集，显示人员集合。
   - 角色集合下有一些人员，部门下有一些人员，他们的交集，就是要选择的范围.
 
   `,_key16:`
  #### 帮助
   -  绑定多少人，就显示多少人。
    `,_key17:`
  #### 帮助
   - 弹出的人员选择器中，仅仅列出来本部门的人员，包括兼职部门。
   - 关于组织结构表，请参考doc.ccbpm.cn手册.
    `,_key18:`
  #### 帮助
   - 根据选择的角色集合，求出来该集合下的人员集合。
   - 把人员集合列出来，让用户选择。
  `,_key19:`
  #### 帮助

   - 根据当前人员所在部门的集合（一人可能所在多个部门）得到的人员集合,与选择的角色下的人员集合的交集,就是可选择的人员集合.

   `,_key2:"按组织结构限定范围",_key20:`
  #### 帮助
   - 按绑定的人员集合，作为选择的对象。     
`,_key21:`
#### 帮助
 - 接口返回值类型为String类型, 多个人员用逗号分开.
 - 格式: zhangsan,lisi,wangwu
`,_key22:`
 
  #### 帮助
   -  SQL分为两部分，部门分组，人员列表SQL
   -  部门S分组SQL 需要返回 No,Name连个列,分别是部门编号,部门名称.
   -  部门SQL语句支持ccbpm表达式, 比如：SELECT No,Name FROM Port_Dept.
   -  该人员SQL是需要返回No,Name,FK_Dept 三个列，分别是人员编号,人员名称，部门编码 返回的数据必须按照顺序来。
   -  人员SQL语句支持ccbpm表达式, 比如：SELECT No,Name,FK_Dept FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   -  比如：SELECT No,Name,FK_Dept FROM Port_Emp WHERE FK_Dept='@MyFieldName' MyFieldName 可以是节点表单字段.
   -  如果通过api接口发起流程，可以传入系统参数 SELECT No,Name,FK_Dept FROM Port_Emp WHERE FK_Dept='@MySysPara' .
   -  如何传入系统参数：请参考流程属性，流程二开，调用： Flow_SaveParas(workid, paras) 的方法.
   #### 总结表达式分为三类.
   - 登录信息:  @WebUser.No, @WebUser.DeptNo ，@WebUser.OrgNo
   - 节点表单字段: @MyFieldName.
   - 系统传来的参数:  通过调用API. 调用： Flow_SaveParas(workid, paras) 的方法.
  #### 其他.
   -  什么是ccbpm表达式，请百度：ccbpm 表达式。
   -  注意：1. 区分大小写。2. 顺序不能变化, No,Name 
`,_key3:"按照角色",_key4:"按角色智能计算",_key5:"按部门与角色的交集",_key6:"按绑定的部门计算",_key7:"只能选择本部门人员",_key8:"只能选择指定的人员",_key9:"按自定义SQL限定范围"},gpe_shenfenmodel:{_key1:"人员身份规则",_key10:"请输入系统参数",_key11:`
  #### 说明
   - 表单采集的是一个部门编号.
   - 使用这个部门编号作为当前人员的身份.
    `,_key12:`
    #### 说明
     - 表单采集的是一个部门编号
     - 使用这个部门编号的维护的Leader字段，作为当前人员的身份.
      `,_key13:`
  #### 说明
   - 获取当前人员信息的是按照指定的部门与指定的角色的交集计算.
   - 指定的部门是从ccbpm的系统参数获取的.
   - 在流程运行的过程中系统参数，是通过 Flow_SavePara() 的方法保存到ccbpm中的.
   - 流程的系统参数存储在 表:WF_GenerWorkFlow 字段:AtPara 中.
   #### 其他
   - 请阅读ccbpm的接口方法，保存参数.

    `,_key14:`
  #### 说明
   - 上一步的发送人作为接收人。
   - 默认为该模式。
    `,_key15:`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `,_key16:`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份.
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `,_key2:"按组织结构绑定",_key3:" 当前人员的身份（默认）",_key4:"指定节点的人员身份",_key5:"按表单字段",_key6:"值(人员编号)作为人员身份",_key7:"按表单字段值(部门编号)作为人员身份",_key8:"按表单字段值(部门编号,取该部门的领导)作为人员身份",_key9:"按系统参数(部门编号)作为人员身份"},routeattr2emp:{_key1:"节点ID",_key2:"字段名称",_key3:"配置",_key4:"启用多选"},selecterfix:{_key1:"人员选择器",_key2:"节点ID",_key3:"显示方式",_key4:"是否自动加载上一次选择的人员？",_key5:"是否单项选择(只能选择一个人)？",_key6:"参数",_key7:"选择人分组",_key8:"选择人员"},selecterfree:{_key1:"自由选择(海选)",_key10:"请选择接受人",_key2:"节点ID",_key3:"是否自动加载上一次选择的人员？",_key4:"是否单项选择(只能选择一个人)？",_key5:"是否启用部门搜索范围限定(对使用通用人员选择器有效)？",_key6:"是否启用角色搜索范围限定(对使用通用人员选择器有效)？",_key7:"是否加载节点默认接收人(对使用通用人员选择器有效)？",_key8:"人员",_key9:"选择接收人"}},batchrole:{gpe_batchrole:{_key1:"批量审核",_key2:"节点表单批处理",_key3:"不使用批处理",_key4:"审核组件模式批处理",_key5:"字段分组模式批处理",_key6:`
  #### 帮助
  
   - 默认为不处理。
   - 批处理有两种模式：1 审核组件的批处理，2.审核分组的批处理。
   - 审核组件的批处理：是当前节点启用了审核组件，审核意见的时候。
   - 审核分组的批处理：是采用经典表单设计模式，设计的审核分组，用户填写意见是填写的审核分组。

 `,_key7:`

  #### 说明

   - 仅仅对当前节点启用了审批组件(或者签批组件)有效.
   - 审核组件的信息会记录到审核信息表里面.
   - 通过设置批量审批属性可以灵活的满足不同的客户需求.
   
  #### 运行效果图
  
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRole.png "屏幕截图.png")

  #### 流程案例图
  - 减刑假释流程
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow.png "屏幕截图.png")
  - 批次减刑流程
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow1.png "屏幕截图.png")

  
  #### 配置说明

  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow2.png "屏幕截图.png")

 `,_key8:`
  #### 帮助
  - 对于节点表单有效.
  - 建议使用审核组件.
  #### 其它 
  - 该功能在2022.10以后的版本取消了.
  `},gpenodebatchrole1:{_key1:"审核组件模式",_key10:`
  #### 帮助
   - 设置显示的列表字段，多个字段用逗号分开.
   - 比如： Tel,Addr,Email
   - 这里的字段是可以编辑的字段.
   `,_key11:`
   #### 帮助
    - 设置显示的列表字段，多个字段用逗号分开.
    - 比如： Tel,Addr,Email
    `,_key2:"节点ID",_key3:"名称",_key4:"{'@0=选择的多条记录一个意见框@1=每个记录后面都有一个意见框@2=无意见'}",_key5:"填写意见格式",_key6:"显示行数",_key7:"显示的字段",_key8:"可编辑的字段",_key9:`
  #### 帮助
   - 显示的行数,就是每页显示多少条记录.
   - 设置太多批量审核就会导致系统太慢.
   `},gpenodebatchrole2:{_key1:"审核字段分组模式",_key2:"节点ID",_key3:"节点名",_key4:"{'@0=选择的多条记录一个意见框@1=每个记录后面都有一个意见框@2=无意见'}",_key5:"填写意见格式",_key6:"显示行数",_key7:"设置分组字段",_key8:"显示的字段",_key9:"可编辑的字段"}},blockmodel:{blockmodeladvsetting:{_key1:"阻塞高级设置",_key2:"节点ID",_key3:"阻塞内容"},gpe_advsetting:{_key1:"发送阻塞高级设置",_key2:"阻塞信息",_key3:"请输入阻塞后的信息提示...",_key4:`
  #### 帮助
   - 发送阻塞，就是让当前节点不能向下运动的规则。
   - 如果满足一定的条件，就不能让其向下运动。
   - 不向下运行的时候根据配置的内容提示。
`},gpe_blockmodel:{_key1:"发送阻塞",_key10:"+父子流程规则",_key11:"当前节点有未完成的子流程时",_key12:"按约定格式阻塞未完成子流程",_key13:"输入流程编号，多个用逗号分来，比如:001,002",_key14:"子流程未运行到指定的节点",_key15:"输入流程编号，多个用逗号分来，比如:001,002",_key16:"平级子流程未运行到指定的节点",_key17:"输入流程编号，多个用逗号分来，比如:001,002",_key18:"高级设置",_key19:"高级设置",_key2:"+通用阻塞",_key20:"高级设置",_key21:"高级设置",_key22:"高级设置",_key23:"高级设置",_key24:"高级设置",_key25:"高级设置",_key26:`
  #### 帮助
   - 默认模式，不阻塞。
   - 在发送的的时候，符合什么样的条件，才不让它运行下去。
`,_key27:`
  #### 帮助
   - 配置一个SQL，该SQL返回一行一列的数值类型的值。
   - 如果该值大于0，则阻塞发送，反之不阻塞。
   - 配置的参数支持ccbpm表达式。
`,_key28:`{'
 #### 帮助
  - 配置一个表达式，该表达式成立的时候，当前节点就不能向下发送。 
  - 表达式：@+字段名+空格+运算符+空格+值；字段名就是节点表单的所有字段，空格为英文状态下空格，运算符包含：=、!=、>、>=、<、<=、LIKE。
  - 注意: 仅仅支持一个表达式，比如: @JinE > 10000。
 '}`,_key29:`
 #### 帮助
   - 当前节点调起了子流程，并且有未完成的子流程时就不能向下发送。
   - 所有在此节点上启动的子流程，都完成后，该节点才能向下发送。
 `,_key3:"不阻塞",_key30:`{'
 #### 帮助
  - 当前节点向下发送时，要检查当前节点前指定的历史节点，曾经启动的指定的子流程全部完成，当前节点才可向下发送。
  - 例如：在D节点上，要检查曾经在C节点上启动的子流程是否全部完成，如果完成就不阻塞。
  - 配置格式：@指定的节点1=子流程编号1@指定的节点n=子流程编号n。注意：等号只是分隔符，不具备逻辑关系。可以配置多个历史节点。
 '}`,_key31:`
 #### 帮助
  - 当前节点向下发送时，要检查指定的子流程是否运行过指定的节点，当前节点才可向下发送。
  - 例如：在D节点上，要检查启动的子流程是否全部运行到指定的节点，如果完成就不阻塞。
  - 配置格式：402,503。注意：只需确定子流程指定节点即可，可以配置多个。
 `,_key32:`
 #### 帮助
  - 当前节点向下发送时，要检查指定平级子流程是否运行过指定的节点，当前节点才可向下发送。
  - 例如：在D节点上，要检查启动的平级子流程是否全部运行到指定的节点，如果完成就不阻塞。
  - 配置格式：402,503。注意：只需确定子流程指定节点即可，可以配置多个。
 `,_key33:`
  #### 帮助
   - 配置一个GET请求的URL,返回的数据结构{code:200,message:'',data:'1'}。
   - 如果返回的JSON格式，data值为1，则阻塞发送，反之不阻塞。
   - 配置的参数支持ccbpm表达式。
`,_key4:"按照SQL阻塞",_key5:"请按照帮助设置SQL",_key6:"按照URL阻塞",_key7:"请按照帮助设置URL",_key8:"按照表达式阻塞",_key9:"请输入表达式..."}},btnlab:{_key1:"按钮权限",_key10:"按钮JS函数",_key100:"{'@0=禁用@1=按钮启用@2=发送启用'}",_key101:"评论",_key102:"评论标签",_key103:"评论规则",_key104:"{'@0=禁用@1=启用@2=只读'}",_key105:"下一条",_key106:"下一条",_key107:"获得规则",_key108:"{'@0=禁用@1=相同节点@2=相同流程@3=相同的人@4=不限流程'}",_key109:"子线程",_key11:"延期发送",_key110:"子线程标签",_key111:"是否启用",_key112:"子线程删除方式",_key113:"{'@0=不能删除@1=手工删除@2=自动删除'}",_key114:"跳转",_key115:"跳转标签",_key116:"跳转规则",_key117:"可跳转的节点",_key118:"催办",_key119:"催办",_key12:"延期发送",_key120:"是否启用",_key121:"是否在在途的流程查看器上显示催办按钮？",_key122:"切换部门",_key123:"切换部门标签",_key124:"是否启用切换组织/部门",_key125:"提交身份",_key126:"提交身份按钮",_key127:"提交身份",_key128:"{'@0=禁用@1=部门身份@2=部门与角色身份'}",_key129:"调整未来处理人",_key13:"是否启用",_key130:"调整未来处理人",_key131:"是否启用",_key132:"调整规则",_key133:"{'@0=不允许调整@1=可移除计算的处理人@2=不可移除计算的处理人'}",_key134:"预置处理人",_key135:"预置处理人",_key136:"规则",_key137:"{'@0=不启用@1=单独启用@2=发送前打开@3=发送于单独启用'}",_key138:"退回",_key139:"退回",_key14:"保存",_key140:"退回标签",_key141:"{'@0=不能退回@1=只能退回上一个节点@2=可以退回任意节点@3=退回指定的节点@4=只能退回开始节点'}",_key142:"退回规则",_key143:"可退回到的节点",_key144:"被退回后信息提示",_key145:"是否可以原路返回",_key146:"{'@0=不允许原路返回@1=由退回人决定@2=强制原路返回'}",_key147:"原路返回后是否自动计算接收人.",_key148:"退回到此节点后，是否重新计算接受人，还是直接发送给退回人。",_key149:"子线程退回删除规则",_key15:"保存标签",_key150:"{'@0=不删除其它的子线程@1=删除其它的子线程@2=由子线程退回人决定是否删除'}",_key151:"子线程退回到分流节点时，是否允许将其他子线程也退回到分流节点。",_key152:"是否启用退回考核规则",_key153:"单节点退回规则",_key154:"{'@0=不启用@1=按照[退回信息填写字段]作为退回意见直接退回@2=按照[审核组件]填写的信息作为退回意见直接退回'}",_key155:"退回信息填写字段",_key156:"退回到协作节点规则",_key157:"{'@0=删除其他人员痕迹@1=不删除其他人员痕迹'}",_key158:"协作退回人",_key159:`
    #### 帮助.
    1. 在协作模式下部分人员可以退回。
    2. 比如：当前节点有n个人处理，但是这n个人中只有遇到zhangsan、lisi作为接收人时可以执行退回操作，其他人不能。
    3. 配置格式：人员ID1,人员ID2, 比如：zhangsan,lisi,
    `,_key16:"是否启用",_key160:"退回原因",_key161:"打印",_key162:"打印Html",_key163:"打印Html标签",_key164:"(打印Html)是否启用",_key165:"(打印Html)显示在查看器工具栏?",_key166:"(打印Html)显示在抄送工具栏?",_key167:"打印pdf",_key168:"打印pdf标签",_key169:"打印方式",_key17:"二维码",_key170:"{'@0=不启用@1=启用(不限次数)@2=启用(仅打印1次)解析中'}",_key171:"(打印pdf)显示在查看器工具栏?",_key172:"(打印pdf)显示在抄送工具栏?",_key173:"(打印pdf)是否打印评论",_key174:"PDF打印规则",_key175:"{'@0=全部打印@1=单个表单打印(针对树形表单)'}",_key176:"PDF水印内容",_key177:"打包下载",_key178:"打包下载zip标签",_key179:"(打包下载zip)是否启用",_key18:"二维码标签",_key180:"(打包下载zip)显示在查看器工具栏?",_key181:"(打包下载zip)显示在抄送工具栏?",_key182:"打印",_key183:"自定义打印标签",_key184:"请在节点表单里面配置要打印的模板，设置表单=》表单属性=》打印模板。",_key185:"是否启用",_key186:"公文",_key187:"打开公文",_key188:"公文标签",_key189:"文件状态",_key19:"二维码规则",_key190:"{'@0=不可用@1=可编辑@2=不可编辑@3=可修订@4=可清稿'}",_key191:"文件类型",_key192:"{'@0=office文件@1=WPS文件@2=混合模式@3=OnlyOffice在线文件'}",_key193:"按钮位置",_key194:"{'@0=工具栏上@1=表单标签(divID=GovDocFile)'}",_key195:"公文版本",_key196:"公文版本",_key197:"查看公文的历史版本(每个节点在发送成功后会将当前公文版本进行备份).",_key198:"是否启用",_key199:"下载VSTO插件",_key2:"按钮权限",_key20:"{'@0=无@1=查看流程表单-无需权限@2=查看流程表单-需要登录@3=外部账户协作模式处理工作'}",_key200:"下载VSTO插件",_key201:"一套在windows环境下用于处理office中word和excel文件的执行程序",_key202:"是否启用",_key203:"KK在线预览",_key204:"KK在线预览",_key205:"使用KKFile在线预览工具在线查看公文文件",_key206:"是否启用",_key207:"下载公文正文(word)",_key208:"下载公文正文(word)",_key209:"将当前流程实例最新公文文件进行下载查看",_key21:"抄送",_key210:"是否启用",_key211:"下载公文正文(pdf)",_key212:"下载公文正文(pdf)",_key213:"将当前流程实例最新公文文件进行下载查看",_key214:"是否启用",_key215:"会加签",_key216:"会签",_key217:"标签",_key218:"邀请模式",_key219:"{'@0=不启用@1=后加签:协作(同事)模式@4=前加签:主持人(组长)模式'}",_key22:"抄送标签",_key220:"加主持人",_key221:"加主持人",_key222:"是否启用",_key223:"主持会签规则",_key224:"{'@0=只有一个主持@1=最后一个主持人发送@2=任意主持人可以发送'}",_key23:"{'@0=不启用@1=启用手工抄送'}",_key24:"抄送规则",_key25:"移交",_key26:"移交标签",_key27:"是否启用",_key28:"作废",_key29:"作废标签",_key3:"节点ID",_key30:"是否启用",_key31:"删除",_key32:"删除标签",_key33:"删除规则",_key34:"结束流程",_key35:"结束流程标签",_key36:"是否启用",_key37:"冻结",_key38:"冻结标签",_key39:"是否启用",_key4:"节点名称",_key40:"查看父流程",_key41:"查看父流程标签",_key42:"是否启用",_key43:"轨迹",_key44:"轨迹标签",_key45:"是否启用",_key46:"挂起",_key47:"挂起标签",_key48:"是否启用",_key49:"查询",_key5:"AI辅助审核",_key50:"查询标签",_key51:"是否启用",_key52:"流转自定义",_key53:"流转自定义",_key54:"启用规则",_key55:"{'@0=禁用@1=只读@2=可定义'}",_key56:"数据版本",_key57:"数据版本",_key58:"(数据版本)是否启用",_key59:"(数据版本)显示在查看器工具栏?",_key6:"AI辅助审核",_key60:"(数据版本)显示在抄送工具栏?",_key61:"数据批阅",_key62:"数据批阅",_key63:"数据批阅",_key64:"{'@0=禁用@1=可编辑@2=不可编辑'}",_key65:"重要性",_key66:"重要性",_key67:"重要性规则",_key68:"{'@0=不启用@1=只读@2=编辑'}",_key69:"节点时限",_key7:"是否启用",_key70:"节点时限",_key71:"时限规则",_key72:"{'@0=禁用@1=启用@2=只读@3=启用并可以调整流程应完成时间'}",_key73:"回滚",_key74:"回滚",_key75:"是否启用",_key76:"流程结束后是否在查看器上显示回滚操作?",_key77:"关注",_key78:"关注",_key79:"是否启用",_key8:"发送",_key80:"确认",_key81:"确认标签",_key82:"是否启用",_key83:"列表",_key84:"列表标签",_key85:"是否启用",_key86:"批量审核",_key87:"批量审核标签",_key88:"是否启用",_key89:"备注",_key9:"发送标签",_key90:"备注标签",_key91:"启用规则",_key92:"{'@0=禁用@1=启用@2=只读'}",_key93:"帮助",_key94:"帮助标签",_key95:"帮助显示规则",_key96:"{'@0=禁用@1=启用@2=强制提示@3=选择性提示'}",_key97:"小纸条",_key98:"小纸条标签",_key99:"小纸条显示规则"},cancelrole:{gpe_cancelrole:{_key1:"撤销规则",_key2:"+撤销规则",_key3:"上一步可以撤销",_key4:"不能撤销",_key5:"上一步与开始节点可以撤销",_key6:"指定的节点可以撤销",_key7:`
  #### 帮助
   - 无
`}},ccrole:{ccnode:{_key1:"抄送规则",_key2:"基本配置",_key3:"节点ID",_key4:"名称",_key5:"流程编号",_key6:"设置抄送人",_key7:"审核组件"},ccrole:{_key1:"抄送规则",_key2:"节点",_key3:"流程编号",_key4:"{'@0=按表单字段计算@1=按人员计算@2=按角色计算@3=按部门计算@4=按SQL计算@5=按接受人规则计算'}",_key5:"执行类型",_key6:"执行内容1",_key7:"执行内容1",_key8:"序号"},ccrolebydeliveryway:{_key1:"按照接受人规则计算",_key2:"基本设置",_key3:"设置接受人",_key4:"帮助"},ccrolebydept:{_key1:"按部门抄送",_key2:"流程编号",_key3:"抄送到部门"},ccrolebyemp:{_key1:"按人员抄送",_key2:"流程编号",_key3:"抄送的人员",_key4:"抄送人员"},ccrolebyfield:{_key1:"按字段抄送",_key2:"流程编号",_key3:"表单字段名"},ccrolebysql:{_key1:"按SQL抄送",_key2:"流程编号",_key3:"数据源"},ccrolebystation:{_key1:"按角色抄送",_key2:"流程编号",_key3:`{'
     @0=仅按角色计算
     @1=按角色智能计算(当前节点)
     @2=按角色智能计算(发送到节点)
     @3=按角色与部门的交集
     @4=按直线上级部门找角色下的人员(当前节点)
     @5=按直线上级部门找角色下的人员(接受节点)
     '}`,_key4:"角色计算规则",_key5:"角色",_key6:"部门",_key7:"只有选择按角色与部门的交集时配置部门信息",_key8:"选择部门"},gpe_ccwriterole:{_key1:"抄送写入规则",_key2:"+抄送写入规则",_key3:"写入抄送列表",_key4:"写入待办",_key5:"写入待办+抄送列表",_key6:`
  #### 说明
  - 显示在抄送列表.
  - 抄送是一个单独功能页面.
  #### 关于待办的分类
  - 待办有如下类别: 发送的、退回的、抄送的、移交的、加签的
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/CCRole/Img/cc.png "屏幕截图")
 `,_key7:`
  #### 说明
  - 出现了抄送的工作让其与待办放在一起,待办理表里也可以查看抄送信息.
  #### 关于待办的分类
  - 待办有如下类别: 发送的、退回的、抄送的、移交的、加签的
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/CCRole/Img/todolist.png "屏幕截图")
 `,_key8:`
  #### 说明
  - 抄送的信息显示在待办与抄送列表都存在.
  #### 关于待办的分类
  - 待办有如下类别: 发送的、退回的、抄送的、移交的、加签的
  `},gpn_ccrole:{_key1:"新建抄送规则",_key10:"表单字段",_key11:"请输入节点表单的字段名.",_key12:"按接受人规则计算",_key13:"抄送给指定部门负责人",_key14:"设置接受人规则.",_key15:"err@该规则已经存在,只允许有一个规则.",_key16:`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 实例
  - 填写表单的字段ID ：ChaoSong
`,_key17:`
  #### 帮助
  - 自动抄送给要绑定的人员.
`,_key18:`
  #### 帮助
  - 绑定节点的接收人规则.
  - 请点击设置接受人规则.
`,_key19:`
  #### 帮助
  - 按SQL计算抄送人员.
  - 有一个规则
  #### DEMO
  - 抄送本部门的人员.
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo';
  
`,_key2:"请选择规则",_key3:"按人员计算",_key4:"按角色计算",_key5:"按部门计算",_key6:"按SQL计算",_key7:"查询SQL",_key8:"输入的SQL返回人员集合具有No,Name两个列.",_key9:"按表单字段计算"}},evaluationrole:{evaluationrole1:{_key1:"固定时效考核",_key10:"分钟",_key2:"基本设置",_key3:"节点ID",_key4:"名称",_key5:"时间计算方式",_key6:"{'@0=按设置计算@1=按表单的字段计算'}",_key7:"按设置计算",_key8:"天数",_key9:"小时"},evaluationrole4:{_key1:"指定字段的时间考核",_key10:"高级设置",_key2:"基本设置",_key3:"节点ID",_key4:"名称",_key5:"时间计算方式",_key6:"{'@0=按设置计算@1=按表单的字段计算'}",_key7:"按表单的字段计算",_key8:"选字段(对表单字段有效)",_key9:"设置工作日"},gpe_evaluationrole:{_key1:"考核规则",_key10:`
  #### 帮助
   - 按照处理工作的多少进行考核。 
   - 这样的节点，一般都是多人处理的节点。
   `,_key11:`
  #### 帮助
   - 质量考核，是当前节点对上一步的工作进行一个工作好坏的一个考核。
   - 考核的方式是对上一个节点进行打分，该分值记录到WF_CHEval的表里，开发人员对WF_CHEval的数据根据用户的需求进行二次处理。
   `,_key2:"考核规则",_key3:"不考核",_key4:"按照固定时效考核",_key5:"按照指定字段的时效考核",_key6:"按工作量考核",_key7:"按工作质量考核",_key8:`
    
  #### 帮助
   - 默认为不考核，当前节点不设置任何形式的考核。
   #### 其它
   - ccbpm把考核分为:时效考核、工作量考核、质量考核三种类型.
   - 时效考核,就是按照指定时间范围内考核,比如:一件工作需要3天完成.
   - 工作量考核:就类似于计件工资.
   - 质量考核:就是工作处理的内容完成的结果由下一步的工作人员(领导)进行打分考核.
   ##### 质量考核存储表
   - 质量考核的数据存储在 WF_CHEval 表里.  
   ![输入图片说明](./resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")
   #### 时效考核存储表.
   ![输入图片说明](./resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")

    `,_key9:`
  #### 帮助
   - 按时间点计算，或者说按照设置的时间区间计算。
   - 这个方式有：
   - 1. 设置天数，比如设置应该在几天几小时完成。
   - 2. 按表单的表单字段，选择时间字段，按其设置的时间计算。
   - 3. 流转自定义。 
  
 
      `}},flowsimple:{_key1:"流程",_key2:"编号",_key3:"名称",_key4:"X坐标",_key5:"Y坐标"},frmnodecomponent:{_key1:"节点表单组件",_key2:"节点ID",_key3:"节点名称"},frmsln:{entitytsform:{_key1:"EntityTS高代码",_key2:"节点ID",_key3:"名称",_key4:"高代码"},frmnode:{_key1:"节点表单属性",_key10:"打开时是否关闭其它的页面？",_key11:"是否启用审核组件？",_key12:"是否启用父子流程组件？",_key13:"序号",_key14:"表单权限方案",_key15:"谁是主键？",_key16:"是否1变N？",_key17:"子线程要汇总的数据表",_key18:"表单启用规则",_key19:"启用的表达式",_key2:"表单ID",_key20:"模版文件",_key21:"是否显示",_key22:"签批字段",_key23:"单据编号字段",_key3:"表单显示名字",_key4:"节点编号",_key5:"流程编号",_key6:"表单类型",_key7:"是否可以打印",_key8:"是否启用装载填充事件",_key9:"是否默认打开"},frmslnen0:{_key1:"表单方案",_key2:"节点ID",_key3:"名称",_key4:"基本配置"},gpe_frmpos:{_key1:"表单引用",_key2:"帮助",_key3:"引用位置",_key4:"当前节点表单",_key5:"引用其他节点表单",_key6:`
  #### 说明
   - 是使用当前节点的表单.
  `,_key7:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `,_key8:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  
  `},gpe_frmsln:{_key1:"表单方案",_key10:"引用其它节点表单",_key11:"累加表单",_key12:"自定义表单",_key13:"嵌入式表单",_key14:"SDK表单",_key15:"绑定表单库里的表单",_key16:"单表单(绑定独立表单)",_key17:"多表单",_key18:"绑定高代码TS",_key19:"您确定要执行吗？请仔细阅读执行说明。",_key2:"设置所有节点都采用此方案",_key20:"设置",_key21:"设置所有节点都采用此方案",_key22:"您确定要执行吗？请仔细阅读执行说明。",_key23:"表单权限",_key24:"设置",_key25:"设置所有节点都采用此方案",_key26:"您确定要执行吗？请仔细阅读执行说明。",_key27:"表单权限",_key28:"表单权限",_key29:"方法暂未实现",_key3:"设置多表单",_key30:`

  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAY9NtLjEw
   - 设计方便，界面简洁清晰。
   - 字段的顺序可以通过拖拽实现移动,通过栅栏格来布局界面元素。
   - 可以通过定义文本属性来体现不同控件的展示要求（文本，单选，多选，定位，评分，多附件，地图，身份证识别等）满足表单要求。
 
  #### 图例1
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD.png "屏幕截图.png")
   
  #### 图例2
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD2.png "屏幕截图.png")
 
  #### 表单模式
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/shagua1.png "屏幕截图.png")
   
  `,_key31:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  `,_key32:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  `,_key33:`
  #### 帮助
   - 该表单是以经典表单展示，也叫累加表单，也叫轨迹表单。
   - 每个节点上都有自己的一个字段集合, 当前节点的表单是以前表单按照走过的顺序累加（默认字段只读）加上当前节点表单拼接而成的。
   - 该表单设计简单，思路清晰，适用于在审核组件模式下不能解决的审核节点特殊字段数据的采集。
   - 该表单是审核组件模式表单的有益补充。
  `,_key34:`
  #### 定义
 - 嵌入模式的表单，就是开发者自定义个一个表单，然后把表单的地址绑定到节点属性的一种做法。
 - 该模式下，系统在运行的过程中，头部使用工具栏，尾部使用审核组件。
 - 开发者自己定义的页面有一个Save() 的 function ，当用户点击框架外面的工具栏上的【保存】按钮或者【发送】按钮，就会触发这个函数。
 - 您需要在Save()的function里完成数据完整性效验与数据保存，或者调用ccbpm的接口把参数传入到流程引擎里面去.
 - 该方法: 如果保存成功就return true, 保存失败就return false. 用于校验数据填写的完整性. 比如:当用户执行发送的时候，首先执行保存，保存成功后在执行发送，保存失败后，就阻止发送。
 - 您输入的Url可以有参数，但是系统会把所有的参数附件到该url后面。
 - 例如:/SDKFlowDemo/QingJia/SDKQianRuFangShiForm.htm(也可能是vue的路由页面/src/App/Demo/VueSelfFrm/QingJia.vue.例如： http://localhost:3000/#/QingJia)
 - 比如:您配置的url为 http://xxxx:222:/abc.htm 系统实际的Url为 http://xxxx:222:/abc.htm?FK_Flow=xxx&FK_Node=xxx&WorkID=xxx&UserNo=xxx&Token=xxx
 - 系统会把当前流程环境中的变量与参数都传递到您的自定义页面上来，您可以根据这些参数来展示，保存数据，控制数据只读，可编辑。
 #### 工作示意图
 - 头部：工具栏, 尾部:审核组件, 中间部门自定义url.
 - 图：
 ![嵌入模式表单](./resource/WF/Admin/AttrNode/FrmSln/SelfFrm/SelfFrm.png "嵌入模式表单.")
 - 该模式充分利用ccbpm提供的toolbar功能, 启用禁用流程功能按钮，在节点属性里设置. 
 - 审核组件的禁用启用，在表单属性=》表单=》设置，或者在流程属性里批量设置。

 #### Url跟目录定义
 - 本机文件: 在ccbpm前端目录里开发的表单文件.
 - 全路径: 比如：http://xxx.ccbpm.cn/xx.htm
 - 子系统设置: 在流程模板目录上设置的路径,在流程目录上点属性设置路径.
 - 图：
 ![嵌入模式表单](./resource/WF/Admin/AttrNode/FrmSln/SelfFrm/systemSetting.png "路径设置.")
 - ccbpm 会读取第一个设置作为表单的根目录.
 - 全局配置文件(.env):  配置在.env 的http路径变量.  VITE_GLOB_API_URL
 - 系统参数(PC端FrmUrl,移动端:MobileFrmUrl) 启动或者运行流程的过程中通过调用api Node_SaveParas() 方法写入的参数的Url, ccbpm就获取这个参数作为url的路径.

 ##### 1)、操作步骤:
      (1). /WF/API/Port_Login (如果已经执行登录就忽略）
      (2). /WF/API/Node_CreateBlankWorkID (创建流程运行实例)
      (3). /WF/API/Node_SaveParas (设置FrmUrl)
 ![嵌入模式表单](./resource/WF/Admin/AttrNode/FrmSln/SelfFrm/SelfFrmUrl.png "嵌入模式表单.")

 #### 如何向流程引擎写入参数?
 - 在流程运行的过程中,需要向流程引擎写入参数,用于控制:流程方向转向、以及接受人等.
 - ccbpm提供两种方法:
 1. 在保存方法里调用API接口.
 2. 在保存方法里，返回指定的格式的json: 
  
  `,_key35:`
  #### 帮助
  1. 如果要在您的业务表单上跑流程，仅仅要做的是把 SmartSDKFrm.js 放入到您的页面里面。
  1. 系统就会自动生成流程引擎的控制toolbar， toolbar 的按钮权限在节点属性里直接控制。
  1. 您可以充分利用ccbpm的很多组件功能，比如：定位、地图、拍照、附件、评论、写字板、超链接组件等等。
  `,_key36:`

  #### 帮助
  1. SDK表单就是ccbpm把界面的展现完全交给了开发人员处理,开发人员只要设计一个表单,增加一个发送按钮,调用ccbpm的发送API就可以完成。
  1. 如果使用绝对路径可以使用ccbpm的全局变量@SDKFromServHost ，比如: @SDKFromServHost/MyFile.htm
  1. 例如:/SDKFlowDemo/QingJia/S1_TianxieShenqingDan.jsp , /SDKFlowDemo/QingJia/S1_TianxieShenqingDan.htm
  1. ccbpm团队为您提供了一个demo流程 \\流程树\\SDK流程\\ 该目录下有很多SDK模式的流程供您参考。
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/SDKFrm.png "屏幕截图.png")
  `,_key37:`
  #### 帮助
   - 表单库里选择一个表单绑定到当前节点上,该模式我们也称为绑定独立表单.
   - 一个表单可以被多个流程模板绑定，这个表单模板就可以重用. 
   - 比如: 集团IT部门发布一个请假表单，一个公文格式表单，各个子公司都可以使用。
   - 我们可以在每个节点上通过节点与表单的关系设置，字段的可见，可用，只读等操作，满足不同的场景使用。
   - 该表单的工作方式与内置表单工作模式一致, 上面是工具栏下面是表单.

  #### 设置所有的节点都采用此表单
   - 驰骋工作流从理论上来说，没个节点都可以绑定不同的单个表单，但是实践的场景是一个流程模板，通常绑定一个表单。
   - 系统提供这个功能，方便设计人员，一次性就可以绑定表单.
   - 我们通过节点与表单的设计实现该表单工作场景，如下说明.
  #### 节点与表单的关系
   - 

  #### 工作样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/ziyou.png)
 
  `,_key38:`

  #### 帮助
   - 当一个节点需要绑定多个表单的时候，我们把这样的节点称为多表单节点，或者表单树节点。
   - 比如: 项目申报流程，提报项目的时候（开始节点）需要提交，项目基本信息、项目环评信息、项目风险评估、项目实施计划书。

   #### 功能说明
   - 如果在每个节点上，绑定不同的表单，就要在每个节点上单独绑定. 比如: 开始节点绑定3个表单，第2个节点绑定10个表单。
   #### 表单节点关系
   - 一个表单可以绑定一个流程的不同节点上，每个节点与这个表单，都有一个设置关系，我们称为表单节点关系。

   #### 表单展现方式
   - 我们把一个节点需要绑定多个表单的节点称为多表单节点，它有两种展现方式，标签页与表单树。
   - 对应的流程demo：\\流程树\\表单解决方案\\树形表单与多表单。
  `,_key39:`
  #### 帮助
   - 在我们的写的TS的Entity中选择其中一个绑定到当前节点上，该模式我们也称为绑定高表单。
   - 一个实体Entity可以被多个流程模板绑定。
  `,_key4:"表单权限",_key5:"设置所有节点都采用此方案",_key6:"表单权限",_key7:"设置所有节点都采用此方案",_key8:"内置表单",_key9:"节点表单(默认)"},nodefwc:{_key1:"审核组件状态-批量修改",_key2:"节点ID",_key3:"名称",_key4:"审核组件状态",_key5:"{'@0=禁用@1=启用@2=只读'}"},selfformen:{_key1:"URL参数",_key10:"{'@0=顺序展示@1=Tab标签页'}",_key2:"节点ID",_key3:"名称",_key4:"文件根路径",_key5:"{'@0=内部路由(无需http前缀)@1=全路径@2=子系统设置@3=全局配置文件(.env)@4=系统参数FrmUrl@5=内部vue文件'}",_key6:`## 特别说明 
       - 内部路由需要在低代码配置菜单，通常是 /#/Form/Test?xx=yy模式 
 
       - 内部vue文件包含vue文件路径即可, 如: /views/Form/Test.vue?xx=yy, 需要在文件中通过 defineProps({params: Object}) 获取参数, 还需要通过defineExpose()暴露一个Save方法供外部调用`,_key7:"URL(PC端)",_key8:"URL(移动端)",_key9:"流程组件展示方式"},sln0:{_key1:"内置-经典表单",_key2:"节点ID",_key3:"名称",_key4:"err@错误,请先设置表单ID.",_key5:"err@错误,请先设置表单ID."},sln10:{fooltruckfrmnode:{_key1:"节点表单属性",_key2:"基本设置",_key3:"节点ID",_key4:"表单",_key5:"控制该表单数据元素权限的方案，如果是自定义方案，就要设置每个表单元素的权限.",_key6:"控制方案",_key7:"{'@0=默认方案@1=只读方案@2=自定义方案'}",_key8:"流程编号",_key9:"基本设置"},sln10:{_key1:"累加表单",_key2:"节点ID",_key3:"名称",_key4:"累加表单",_key5:"累加的表单",_key6:"设置所有节点都采用此方案",_key7:"您确定要执行,设置该流程所有节点都采用此方案吗?"}},sln11:{frmnode11:{_key1:"表单节点权限",_key10:"是否启用审核组件？(对多表单有效)",_key11:"是否启用父子流程组件？(对多表单有效)",_key12:"单据编号对应字段",_key13:"基本设置",_key14:"审核组件",_key15:"子流程组件",_key16:"设计节点表单",_key2:"节点ID",_key3:"表单",_key4:"流程编号",_key5:"表单名称",_key6:"用来控制谁是表单事例的主键的方案，对于父子流程如果子流程需要在看到父流程的表单，就需要设置ParentID是主键。",_key7:"{'@0=WorkID是主键@1=FID是主键(干流程的WorkID)@2=父流程OID是或者单据OID是主键或者实体OID@3=延续流程ID是主键@4=P2WorkID是主键@5=P3WorkID是主键'}",_key8:"谁是主键?",_key9:"是否启用装载填充事件"},gpe_frmsln11:{_key1:"绑定单表单",_key2:"帮助",_key3:"绑定单表单",_key4:`
  #### 说明 
   - 设计方便，界面简洁清晰。
   - 字段的顺序可以通过拖拽实现移动,通过栅栏格来布局界面元素。
   - 可以通过定义文本属性来体现不同控件的展示要求（文本，单选，多选，定位，评分，多附件，地图，身份证识别等）满足表单要求。
 
  #### 图例
 -  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD.png "屏幕截图.png")
   
  #### 样式1
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/shagua.png "屏幕截图.png")

 
  #### 样式2
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/shagua2.png "屏幕截图.png")
   
  `},sln11:{_key1:"单表单(绑定独立表单)",_key2:"节点ID",_key3:"节点名称",_key4:"表单ID",_key5:"绑定单表单",_key6:"节点表单属性",_key7:"设置所有节点都采用此方案",_key8:"err@错误,请先设置表单ID.",_key9:"err@错误,请先设置表单ID."}},sln5:{frmattachmentsln:{_key1:"附件属性",_key2:"基础信息",_key3:"主键MyPK",_key4:"名称",_key5:"附件标识",_key6:"附件类型",_key7:"{'@0=普通附件@1=图片文件'}",_key8:"表单ID"},frmnodebatch:{_key1:"批量修改",_key10:"审核组件",_key11:"{'@0=禁用@1=启用@2=只读'}",_key12:"父子流程组件",_key13:"{'@0=禁用@1=启用@2=只读'}",_key14:"序",_key2:"节点ID",_key3:"表单名称",_key4:"控制该表单数据元素权限的方案，如果是自定义方案，就要设置每个表单元素的权限.",_key5:"控制方案",_key6:"{'@0=默认方案@1=只读方案@2=自定义方案'}",_key7:"用来控制谁是表单事例的主键的方案，对于父子流程如果子流程需要在看到父流程的表单，就需要设置ParentID是主键。",_key8:"{'@0=WorkID是主键@1=FID是主键(干流程的WorkID)@2=父流程OID是或者单据OID是主键@3=延续流程ID是主键@4=P2WorkID是主键@5=P3WorkID是主键'}",_key9:"谁是主键?"},frmnodectrlsln:{_key1:"表单权限方案",_key10:"附件权限",_key2:"节点ID",_key3:"表单",_key4:"流程编号",_key5:"表单字段",_key6:"表单从表",_key7:"表单附件",_key8:"字段权限",_key9:"从表权限"},frmnodeext:{_key1:"节点表单属性",_key10:"默认为不关闭,当该表单以tab标签也打开时,是否关闭其它的tab页?",_key11:"打开时是否关闭其它的页面？",_key12:"用来控制谁是表单事例的主键的方案，对于父子流程如果子流程需要在看到父流程的表单，就需要设置ParentID是主键。",_key13:"{'@0=WorkID是主键@1=FID是主键(干流程的WorkID)@2=父流程OID是或者单据OID是主键@3=延续流程ID是主键@4=P2WorkID是主键@5=P3WorkID是主键'}",_key14:"谁是主键?",_key15:"单据编号对应字段",_key16:"显示在表单树上的名字,默认为空,表示与表单的实际名字相同.多用于节点表单的名字在表单树上显示.",_key17:"是否1变N？(分流节点有效)",_key18:"汇总的数据表名",_key19:"子线程要汇总的数据表，对当前节点是子线程节点有效。",_key2:"基本设置",_key20:"模版文件",_key21:"流程组件",_key22:"控制该表单是否启用审核组件？如果启用了就显示在该表单上;",_key23:"审核组件状态",_key24:"{'@0=禁用@1=启用@2=只读'}",_key25:"签批字段",_key26:"父子流程组件状态",_key27:"{'@0=禁用@1=启用@2=只读'}",_key28:"序号",_key29:"流程编号",_key3:"节点ID",_key30:"启用审核组件？",_key31:"基本设置",_key4:"表单",_key5:"表单名称",_key6:"是否可以打印",_key7:"是否启用装载填充事件?",_key8:"是否加载审核组件?",_key9:"是否加载父子流程组件?"},frmnodefield:{_key1:"字段权限",_key10:"正则表达式",_key11:"默认值",_key2:"流程编号",_key3:"节点",_key4:"表单ID",_key5:"字段",_key6:"字段名",_key7:"可用?",_key8:"可见?",_key9:"是否必填?"},gpe_frmctrlsln:{_key1:"表单权限方案",_key10:`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYgmfqbFS
   - 只读：表单元素只有只读功能，不能修改数据。
   - 场景: 项目申报流程中，第1个节点填写申报单、第2个节点评审委员评审，就不可以编辑表单,我们就设置只读方案.

      `,_key11:`
  #### 帮助
   - 自定义：对于表单里的每个元素，可以进行个性化的设置。
   - 可以自定义的元素: 基本字段、组件、从表、一般附件、图片附件.
   - 
  #### 配置图
   -  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting.png "屏幕截图.png") 
      `,_key2:"表单权限方案",_key3:"默认方案",_key4:"只读方案",_key5:"自定义表单元素权限",_key6:"设置权限",_key7:"设置权限",_key8:"设置权限",_key9:`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYgmfqbFS
   - 定义: 表单权限方案就是，一个表单在不同的节点上，需要控制不同的权限，我们称为表单权限方案.
   - 比如: 开始节点可编辑，第2个节点只读，第3个节点部门字段可编辑. 这样的场景，可以使用权限方案来定义.
   #### 默认方案
   - 按照在设计表单时的表单权限, 呈现给操作者.

  #### 参考流程
   - 演示流程: 014.立项审批流程.
   - 该流程绑定多个表单,在每个节点，绑定的表单权限不同。
     1401节点，绑定的表单为默认方案，可以编辑。
     1402节点，绑定的表单为只读方案，接收人只可以查看表单，不可以对表单字段内容进行编辑。
     1403节点，绑定的表单为自定义表单权限，接收人可以根据设定的表单元素对表单进行编辑，包括表单内的字段，从表，附件等。
     1404节点，绑定的表单位为只读方案。
  #### 配置图
   - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting1.png "屏幕截图.png") 
   - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting4.png "屏幕截图.png")     
   - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting2.png "屏幕截图.png")   
   - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting3.png "屏幕截图.png")   
    `},gpe_frmnodeenablerole:{_key1:"启用规则",_key10:"包含部门启用",_key11:"包含人员启动",_key12:"{'@No=账号@Name=名称@Tel=电话'}",_key13:"禁用",_key14:"不启用该表单.",_key15:`
  #### 帮助
   - 始终启用该表单, 默认为始终启用.
   #### 定义
   - 一个节点上绑定多个表单,这些表单在不同的场景下的展示隐藏规则，就是表单启用规则.
   - ccbpm提供了这些规则满足不同的场景需要, 每种类型的规则.
    `,_key16:`
      
  #### 帮助
   - 在节点绑定表单的有数据时显示该表单.
   - 一个流程的所有节点都绑定了10个表单,开始节点采集的时候填写了1个表单, 其他的9个表单没有数据.
   #### 应用场景
   - 一个税务局有10项业务,这10项业务的表单各不同,但每项业务流程完全相同（发起-审核-反馈）.
   #### 设计过程
   - 设计流程时, 只需设计一个流程,创建10个业务表单，每个节点上都绑定10个表单. 
   - 在该流程的流程属性里设置发起前置导航，设置为【按照开始节点绑定的独立表单计算】,请参考流程属性发起前置导航.
   - 在该流程的每个节点表单启用规则里, 开始节点全部设置为有参数时启用，其他节点设置有数据时启用.
   - 请参考 026 流程.
   #### 运行效果-前置导航发起流程
   -  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/RoleDate.png "屏幕截图.png")
   #### 运行效果-发起流程
   -  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/RoleDate2.png "屏幕截图.png")
   
   #### 其他说明
   - 开始节点调用流程的时候也可以不使用前置导航,也可以使用参数模式调用该表单.
   - 比如: 启动行政处罚流程 /WF/MyFlow.htm?FK_Flow=001&Frms=Frm_XZCF
   - 比如: 启动项目申请流程 /WF/MyFlow.htm?FK_Flow=001&Frms=Frm_A,Frm_B,Frm_C
      `,_key17:`
  #### 帮助
   - 在节点绑定表单，在流程属性里，要设置发起前置导航，按照表单列表的方式设置。
   - 格式:MyFlow.htm?FK_Flow=001&Frms=Frm_A,Frm_B,Frm_C
   - 解析:系统就会显示Frm_A,Frm_B,Frm_C 三个表单. 根据传入的参数来显示表单.
   #### 应用场景
   - 业务类型不同,每个业务类型对应一个表单, 流程节点与节点的处理人相同.
   - 在启动流程的时，要选择一个业务类型(就是选择一个表单).
   
      `,_key18:`
     
   #### 帮助
   - 一个流程开始节点表单输入一些信息，根据这些信息决定以后每个节点上应该绑定什么表单.
   - 格式: Attr1=1
   - 解析: 当节点表单字段Attr1 的值等于1的时候，就启用这个表单.
       
   `,_key19:`
  #### 帮助
   - 按SQL表达式启用表单。
   - 设置一个查询语句返回一列一行，如果数值 > 0 则表示该表单被启用.
   - SQL支持表达式,比如: select count(*) from xxxxx where KK=@WebUser.DeptNo
   - 支持ccbpm表达式,什么是ccbpm表达式，请baidu : ccbpm表达式.
   `,_key2:"表单启用规则",_key20:`
  #### 帮助
   - 按选择的角色启用表单.
   - 根据当前打开流程处理器的人员身份计算,是否可以启用这个表单.
   - 如果当前人员的角色集合里,与绑定的角色有交集就可以启用该表单.
   #### 应用场景
   - 在一个点上有多个表单，表单的分配权限按照打开该工作的人员身份来确定的.
   - 拥有xx岗,yy岗的人员，才能显示该表单.
    `,_key21:`
  #### 帮助
   - 按选择的部门启用表单。
   - 根据当前打开流程处理器的人员身份计算,是否可以启用这个表单.
   - 如果当前人员的部门集合里,与绑定的部门有交集就可以启用该表单.
   #### 应用场景
   - 在一个点上有多个表单，表单的分配权限按照打开该工作的人员身份来确定的.
   - 拥有xx部门,yy部门的人员，才能显示该表单.
  `,_key3:"始终启用(默认)",_key4:"有数据时启用",_key5:"有参数时启用",_key6:"按SQL表达式计算",_key7:"输入查询SQL,支持ccbpm表达式",_key8:"按操作员的身份",_key9:"包含角色启用"},gpn_frmnewattachment:{_key1:"附件权限",_key2:"附件权限",_key3:"影响的附件",_key4:"设置成功,请关闭或者设置其他元素,进行编辑.",_key5:`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`},gpn_frmnewattr:{_key1:"字段权限",_key2:"字段权限11",_key3:"字段权限",_key4:"设置成功,请关闭或者设置其他元素,进行编辑.",_key5:`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`,_key6:`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`,_key7:`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`},gpn_frmnewdtl:{_key1:"从表权限",_key2:"从表权限",_key3:"影响的从表",_key4:"设置成功,请关闭或者设置其他元素,进行编辑.",_key5:`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`,_key6:`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`,_key7:`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`},gpn_selectedfrms:{_key1:"选择表单",_key2:"选择表单",_key3:"选择表单",_key4:`
  #### 帮助
  - 请按您的需要勾选表单，点击下一步按钮就可以绑定到该节点
  `,_key5:"表单已经增加表单树."},mapdtlsln:{_key1:"从表属性",_key2:"基础信息",_key3:"编号",_key4:"名称",_key5:"别名",_key6:"用于Excel表单有效",_key7:"表单ID",_key8:"存储表",_key9:"默认与编号为同一个存储表"},sln5:{_key1:"多表单",_key10:"绑定多表单",_key11:"绑定表单",_key12:"批量修改",_key13:"设置所有节点都采用此方案",_key14:"您确定要执行,设置该流程所有节点都采用此方案吗?",_key15:"err@错误,请先设置表单ID.",_key2:"节点ID",_key3:"名称",_key4:"摘要字段规则",_key5:"摘要字段s",_key6:"字段名称",_key7:"{'@0=表单树@1=为1个表单的时候,按绑定表单库的表单计算@2=Tab标签页'}",_key8:"展示方式设置",_key9:"工作处理器的展现方式."}}},frmsummaryfield:{gpe_frmsummaryfield:{_key1:"摘要字段",_key2:"+摘要字段",_key3:"不启用",_key4:"选择摘要字段",_key5:`
  #### 帮助
   - 摘要字段定义：把挑选的字段存储到流程引擎注册表的AtPara里.
   - 说明：在流程功能页面(待办、在途、草稿)中可以查看的都是流程字段，业务表单信息无法看到，该功能解决了此问题.
  #### 应用场景
   -  在审批请假信息中，没有打开之前，就想看到请假天数、请假原因.
   -  审批合同的时候，在待办里可以看到，合同金额。
 `,_key6:`
 #### 帮助
  - 请选择摘要字段，显示顺序是按照表单的字段顺序进行排序的.
  #### 设置效果图
  - 暂无
  #### 展示效果图
  - 暂无
`}},frmtransfer:{frmtransfercustom:{_key1:"流转自定义",_key10:"{'@0=简洁模式@1=高级模式'}",_key11:"高度",_key2:"流转自定义",_key3:"节点ID",_key4:"节点名称",_key5:"流转自定义",_key6:"显示标签",_key7:"组件状态",_key8:"{'@0=禁用@1=只读@2=可设置人员'}",_key9:"工作模式"},gpe_frmtransfer:{_key1:"流转自定义",_key2:"组件状态",_key3:"禁用",_key4:"只读",_key5:"可定义",_key6:` 
  #### 帮助
  - 流转自定义 定义: 在流程运行过程中，可以对节点进行动态编排，我们把这样的行为，称为流转自定义.
  - 比如：一个项目申报有n个工序，整体流程中，头部与尾部节点固定，根据项目类型不同，需要选择不同的工序. 
  - 游离态节点定义: 一个节点是一道工序，这道工序在一个流程中.

  #### 流程图
  - 这是一个项目申报流程，中间的工序节点是可以被选择的，可以动态组合.
  -![输入图片说明](./resource/WF/Admin/AttrNode/FrmTransfer/Img/FrmTransferFlow.png "屏幕截图.png")  

  #### 流转自定义-(工序控制图)

  - 可以为每个工序设置操作人员. 
  - 可以调整工序顺序.
  - 可以增加或者减少工序(节点). 
  
 #### 其他说明
  - 工序的节点，都是游离态节点.
  - 流程测试案例 027. 如下图.
  -![输入图片说明](./resource/WF/Admin/AttrNode/FrmTransfer/Img/FrmTransferFlow2.png "屏幕截图.png")  
  `,_key7:` 
  #### 帮助
  - 只读状态下，仅仅可以查看工序，不能对工序进行编排.
  `,_key8:` 
  #### 帮助
  - 可以动态编排工序.
  - 可以调整顺序.
  - 可以设置工序上的操作人员.
  #### 组件工作图
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmTransfer/Img/FrmTransfer.png "屏幕截图.png") 
....`}},gpe_teamleaderconfirm:{_key1:"组长确认规则",_key2:"组长确认规则",_key3:"都是组长",_key4:"包含如下人员账号的是组长",_key5:"输入人员账号:比如 zhangsan,lisi,",_key6:"包含如下岗位的是组长",_key7:"输入岗位编号:比如 001,002",_key8:`
  #### 定义
  - 组长确认规则,是指如何在当前节点的接收人集合里确认那些是组长.
  #### 组长的权限
  - 可以邀请其他人处理.
  - 可以执行退回，移交，删除等按钮操作。
  `},gpe_xiezuooverrole:{_key1:"协作完成规则",_key10:"按照审核人员账号计算",_key11:"出现指定的任意一位人员账号.",_key12:"多个人员用逗号分隔：比如：zhangsan,lisi,",_key13:"出现指定的所有的人员账号.",_key14:"多个人员用逗号分隔：比如：zhangsan,lisi,",_key15:`
  
  #### 通用规则(默认)
     - 该配置项对协作模式下有效.
     - 默认规则是按照目前的协作模式计算，最后一个人发送到下一个节点上去，这是默认的规则。
     - 协作完成规则：是在什么条件下向下运动，提前结束当前节点的工作，用于投票、征求意见节点。
     - 是阻塞规则的扩展，可以删除掉符合规则条件下的指定的人员待办。
     - 用途是什么时间发送到下一个节点，默认的情况是所有人都完成了才发送到下一个节点。
  #### 帮助
  https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=11123807&doc_id=31094
  `,_key16:`{'
  #### 审核组件的立场-按照完成率.
     -  在审核组件里设置立场表达式，一般设置为@0=不同意@1=同意 ,  第1个选项为0,  第2个选项为1.
     -  率值有完成正确率与完成错误率两个，两个加在一起是100。 选项是1的是正确率。
      - 完成正确率 = 该节点的处理人数 / 当前完成工作的人数中表达是1的人数. 
      - 完成错误率 = 该节点的处理人数 / 当前完成工作的人数中表达是0的人数. 
     -  比如：有10个人协作处理，阈值设置60，60就是完成正确率.  当出现4个不同意或者6个同意的时候，就运动到下一个节点。
        #### 帮助
  https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=11123807&doc_id=31094
  '}`,_key2:"设置审核组件",_key3:"设置审核组件",_key4:"按数量计算",_key5:"通用规则(默认)",_key6:"审核组件的立场-完成率.",_key7:"输入百分比阈值,比如80就是80%.",_key8:"按照完成数",_key9:"输入阈值"},nodeaccepter:{_key1:"接受人规则",_key10:"表单ID",_key11:"人员",_key12:"人员T",_key13:"角色",_key14:"角色T",_key15:"部门",_key16:"部门T",_key2:"节点ID",_key3:"名称",_key4:"流程编号",_key5:"节点类型",_key6:"接受人规则",_key7:"参数",_key8:"参数T",_key9:"表单方案"},nodebatch:{_key1:"节点组件",_key10:"签名方式",_key2:"节点ID",_key3:"名称",_key4:"流程编号",_key5:"审核组件",_key6:"{'@0=禁用@1=启用@2=只读'}",_key7:"公文组件",_key8:"{'@0=禁用@1=启用@2=只读'}",_key9:"{'@0=不签名@1=图片签名@2=写字板@3=电子签名@4=电子盖章@5=电子签名+盖章'}"},nodebatchworkcheck:{_key1:"节点组件",_key10:"{'@0=不启用@1=多附件@2=单附件(暂不支持)@3=图片附件(暂不支持)'}",_key11:"工作模式",_key12:"{'@0=审核组件@1=轨迹模式@2=轨迹时间轴模式'}",_key13:"时序模式",_key14:"{'@0=倒序@1=正序'}",_key15:"审核意见显示方式",_key16:"{'@0=都显示@1=仅显示自己的意见'}",_key17:"审核的轨迹？",_key18:"在轨迹表里是否显示所有的步骤？",_key19:"审核意见立场",_key2:"节点ID",_key3:"名称",_key4:"流程编号",_key5:"审核组件",_key6:"{'@0=禁用@1=启用@2=只读'}",_key7:"{'@0=不签名@1=图片签名@2=写字板@3=电子签名@4=电子盖章@5=电子签名+盖章'}",_key8:"签名方式",_key9:"附件上传"},nodedept:{_key1:"节点人员",_key2:"节点ID",_key3:"部门编号"},nodedir:{_key1:"节点属性",_key2:"节点ID",_key3:"名称",_key4:"基本设置",_key5:"到达节点",_key6:"帮助"},nodeemp:{_key1:"节点人员",_key2:"节点ID",_key3:"操作员"},nodeext:{_key1:"节点属性",_key10:"已读回执",_key11:"{'@0=不回执@1=自动回执@2=由上一节点表单字段决定@3=由SDK开发者参数决定'}",_key12:"{'@0=上一步可以撤销@1=不能撤销@2=上一步与开始节点可以撤销@3=指定的节点可以撤销'}",_key13:"撤销规则",_key14:"可撤销的节点",_key15:"对方已经打开就不能撤销",_key16:"已阅即完成?",_key17:`
    #### 定义
    - 所谓的可逆节点，Reversible Node，就是双向箭头节点，可以重复执行的节点. 
    - 当一个节点，被运动了1次+，它就是可逆节点，因为它被重复发送了.
    - 第一次，按照接收人规则接收人有a,b,c三个人. 如果再发送回来，需要重新计算接收人就true,
    不需要重新计算接收人，把当事人做为接收人就是 false.
    #### 应用场景
    - 流程图
    - 节点A，节点B是双线箭头.
    `,_key18:"可逆节点时重新计算接收人?",_key19:"如果有启动的草稿子流程，是否发送它们？",_key2:"基本配置",_key20:"是否发送草稿子流程?",_key21:"是否是外部用户执行的节点(非组织结构人员参与处理工作的节点)?",_key22:"该节点是否是游离态",_key23:"是否等待嵌入式表单消息",_key24:"[适用于嵌入式表单]如果集成的页面需要预处理部分逻辑，那么需要开启此项，等待集成的页面处理完成后，才继续执行工具栏按钮",_key25:"是否允许多人编辑",_key26:"对于需要多人处理的表单，可开启此选项，实现类似腾讯文档共同编辑的效果，需要设置为抢办模式",_key27:"焦点字段",_key28:"节点状态",_key29:"审核附件是否启用",_key3:"节点ID",_key30:"自定义属性",_key31:"步骤(无计算意义)",_key32:"操作提示",_key33:`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如：A发送到B，B节点上有张三、李四、王五可以处理，您可以指定1个或者多个人处理B节点上的工作。
    `,_key34:"是否允许分配人员?",_key35:`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如：A发送到B，B节点上有张三、李四、王五可以处理，这次你把工作分配给李四，
    - 如果设置了记忆，那么ccbpm就在下次发送的时候，自动投递给李四，当然您也可以重新分配。
    `,_key36:"是否启用投递路径自定记忆?",_key37:`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如：A发送到B，B节点上有张三、李四、王五可以处理，如果是李四发送的，该设置是否需要把李四排除掉。
    `,_key38:"接收人范围是否排除发送人?",_key39:`
    #### 帮助
    - 在按照绑定人员计算时，如果找不到人，就弹出接收人选择器选择。
    `,_key4:"流程编号",_key40:"找不到接收人是否手工选择?",_key41:"运行模式",_key42:"节点类型",_key43:"{'@0=线形@1=合流@2=分流@3=分合流@4=同表单@5=异表单'}",_key44:"完成通过率",_key45:"是否可以删除子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？",_key46:"是否可以增加子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效)？",_key47:"是否可以移交子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？",_key48:"异表单子线程WorkID生成规则",_key49:"{'@0=仅生成一个WorkID@1=按接收人生成WorkID'}",_key5:"流程名",_key50:"对上一个节点是合流节点，当前节点是异表单子线程有效。",_key51:"是否是发送返回节点(发送当前节点，自动发送给该节点的发送人。)?",_key52:"跳转",_key53:"处理人就是发起人",_key54:"处理人已经出现过",_key55:"未来节点处理人已经出现过(只针对计算未来处理人的节点使用)",_key56:"处理人与上一步相同",_key57:"(是)找不到人就跳转,(否)提示错误.",_key58:"表达式",_key59:"可以输入Url或SQL语句,请参考帮助文档.",_key6:"名称",_key60:"执行跳转事件",_key61:"{'@0=上一个节点发送时@1=当前节点工作打开时'}",_key62:"按钮权限",_key63:"选择退回到的节点",_key64:"选择撤销的节点",_key65:"可跳转到的节点",_key66:"基本配置",_key67:"节点事件",_key68:"外挂",_key69:"节点消息",_key7:"修改节点名称时如果节点表单名称为空着节点表单名称和节点名称相同，否则节点名称和节点表单名称可以不相同",_key70:"流程完成条件",_key71:"自定义工具栏",_key72:"表单方案",_key73:"审核组件",_key74:"公文组件",_key75:"子流程",_key76:"子流程组件",_key77:"子流程",_key78:"考核规则",_key8:"谁执行它",_key9:"{'@0=操作员执行@1=机器执行@2=混合执行'}"},nodegovdoc:{_key1:"公文组件",_key2:"基本设置",_key3:"节点ID",_key4:"节点名称",_key5:"组件状态",_key6:"{'@0=禁用@1=启用@2=只读'}"},nodemsg:{gpn_pushmsg:{_key1:"推送对象选择方式",_key10:"请阅读帮助,注意格式.",_key11:"当节点发送前",_key12:"节点发送成功时",_key13:"当节点退回后",_key14:"当节点撤销发送后",_key15:"工作打开后",_key16:"创建工作ID后",_key17:"流程结束后",_key18:"流程删除后",_key19:"整体流程预警",_key2:"推送对象选择方式",_key20:"整体流程逾期",_key21:"工作处理人",_key22:"新工作到达",_key23:"下一步骤工作处理人",_key24:"来自流程{FlowName}节点{NodeName}发送人{@WebUser.Name}的新工作{url}",_key25:"标题{Title}-发送人{@WebUser.Name}",_key26:"标题{Title}来自流程{FlowName}节点{NodeName}发送人{@WebUser.Name}的新工作{url}",_key27:"退回的工作接收人",_key28:"工作退回{Titile} - {url}",_key29:"工作退回,{Title}-退回人{@WebUser.Name}",_key3:"当事人",_key30:"工作退回，标题{Title}来自流程{FlowName}节点{NodeName}退回人{@WebUser.Name} - {url}",_key31:"撤销前的工作处理人",_key32:"工作被撤销{Titile} - {url}",_key33:"工作被撤销,{Title}-撤销人{@WebUser.Name}",_key34:"工作被撤销,标题{Title}来自流程{FlowName}节点{NodeName}撤销人{@WebUser.Name} - {url}",_key35:"工作处理人",_key36:"工作被读取{Titile} - {url}",_key37:"工作被读取,{Title}-读取人{@WebUser.Name}",_key38:"工作被读取,标题{Title}来自流程{FlowName}节点{NodeName}读取人{@WebUser.Name} - {url}",_key39:`
  #### 帮助
  - 定义: 当事人，就是操作流程后要影响的人，就叫当事人.
  - 退回: 退回给的人就是当事人.
  - 发送: 接收人就是当事人.
  - 移交: 被移交的人.
  - 撤销: 撤销前的处理人.
`,_key4:"表单上的字段作为接受对象",_key40:`
#### 帮助
- 定义: 流程表单上的字段采集的操作员信息作为消息的接收人.
#### 解释
- 在节点表单上增加一个字段，该字段采集的是人员信息，如果有多个人员就用逗号分开.
- 系统在发送的时间，从NDxxRpt表里获取该字段的信息作为接收人.
`,_key41:`
 #### 帮助
 - 定义: 选择一个或者多个节点，这个节点的处理人就是消息的接收人.
 - 注意: 选择的节点一定是当前节点以前的节点，不能选择未来的节点.
 #### 其它
 - 可以多选节点.
 `,_key42:`
  #### 帮助
  - 发送给指定人员，可以多选.
  #### 其它
  - 人员必须是组织结构里面的人员，就是Port_Emp表里的人员.
    
`,_key43:`
  #### 帮助
  - 向开始节点处理人发送消息.
  - 开始节点就是申请人、启动人.
`,_key44:`
#### 帮助
 - 输入一个SQL查询语句, 返回的是No、Name两个列：人员编号、人员名称.
 - 这些账号必须在组织结构表里.
 - 系统就会发送给这些人.
 #### 其它
 - SQL语句支持ccbpm表达式.
 - 比如：发送给自己本部门的人员 select No,Name FROM Port_Emp where FK_Dept='@WebUser.DeptNo'
`,_key5:"其他节点的处理人",_key6:"发给指定的人",_key7:"开始节点的发起人",_key8:"按照SQL计算",_key9:"请输入查询SQL语句"},nmbysql:{_key1:"节点消息",_key10:"数据源",_key11:"SQL表达式",_key12:"短消息推送",_key13:"启用短消息?",_key14:"短消息内容模版",_key15:"Email推送",_key16:"启用邮件?",_key17:"邮件标题模版",_key18:"邮件内容模版",_key2:"基本设置",_key3:"关联的PK",_key4:"流程编号",_key5:"发生的节点",_key6:"事件标记",_key7:"事件名称",_key8:"推送对象标记",_key9:"推送名称"},nmfield:{_key1:"节点消息",_key10:"字段",_key11:"中文名",_key12:"短消息推送",_key13:"启用短消息?",_key14:"短消息内容模版",_key15:"Email推送",_key16:"启用邮件?",_key17:"邮件标题模版",_key18:"邮件内容模版",_key2:"基本设置",_key3:"关联的PK",_key4:"流程编号",_key5:"发生的节点",_key6:"事件标记",_key7:"事件名称",_key8:"推送对象标记",_key9:"推送名称"},nmgener:{_key1:"节点消息",_key10:"表达式1",_key11:"表达式2",_key12:"短消息推送",_key13:"启用短消息?",_key14:"短消息内容模版",_key15:"Email推送",_key16:"启用邮件?",_key17:"邮件标题模版",_key18:"邮件内容模版",_key19:"其他标记",_key2:"基本设置",_key20:"钉钉?",_key21:"企业微信?",_key22:"站内消息?",_key3:"关联的PK",_key4:"流程编号",_key5:"发生的节点",_key6:"事件标记",_key7:"事件名称",_key8:"推送对象标记",_key9:"推送名称"},nmnodeworker:{_key1:"节点消息",_key10:"节点编号",_key11:"节点名称",_key12:"短消息推送",_key13:"启用短消息?",_key14:"短消息内容模版",_key15:"Email推送",_key16:"启用邮件?",_key17:"邮件标题模版",_key18:"邮件内容模版",_key2:"基本设置",_key3:"关联的PK",_key4:"流程编号",_key5:"发生的节点",_key6:"事件标记",_key7:"事件名称",_key8:"推送对象标记",_key9:"推送名称"},nmspecempno:{_key1:"节点消息",_key10:"人员编号",_key11:"名称",_key12:"短消息推送",_key13:"启用短消息?",_key14:"短消息内容模版",_key15:"Email推送",_key16:"启用邮件?",_key17:"邮件标题模版",_key18:"邮件内容模版",_key2:"基本设置",_key3:"关联的PK",_key4:"流程编号",_key5:"发生的节点",_key6:"事件标记",_key7:"事件名称",_key8:"推送对象标记",_key9:"推送名称"},pushmsg:{_key1:"消息",_key10:"表达式1",_key11:"表达式2",_key12:"短消息推送",_key13:"启用短消息?",_key14:"短消息内容模版",_key15:"Email推送",_key16:"启用邮件?",_key17:"邮件标题模版",_key18:"邮件内容模版",_key2:"基本设置",_key3:"关联的PK",_key4:"流程编号",_key5:"发生的节点",_key6:"事件标记",_key7:"事件名称",_key8:"推送对象标记",_key9:"推送名称"}},nodesimple:{_key1:"节点",_key2:"节点ID",_key3:"名称",_key4:"流程编号",_key5:"运行模式",_key6:"节点类型",_key7:"X坐标",_key8:"Y坐标",_key9:"步骤"},nodestation:{_key1:"节点角色",_key2:"节点ID",_key3:"角色"},nodeteam:{_key1:"节点权限组",_key2:"节点ID",_key3:"权限组"},nodetoolbar:{_key1:"自定义工具栏",_key10:"提示：",_key11:`	
 1. 给工具栏按钮设置图标两种方式,上传图标模式与设置指定的Icon的ID模式.`,_key12:`	
 2. 我们优先解决Icon的ID解析模式.`,_key13:`	
 3. 比如: ./Img/Btn/Save.png `,_key14:"作用位置",_key15:"工作处理器",_key16:"流程树",_key17:"工作查看器",_key18:"抄送工具栏",_key2:"外观",_key3:"节点",_key4:"标题",_key5:"执行类型",_key6:"{'@0=超链接@1=函数'}",_key7:"连接/函数",_key8:"目标",_key9:"显示顺序"},nodeworkcheck:{_key1:"审核组件",_key10:"{'@0=审核组件@1=日志组件@2=周报组件@3=月报组件'}",_key11:"工作模式",_key12:"{'@0=审核组件@1=轨迹模式@2=轨迹时间轴模式'}",_key13:"时序模式",_key14:"{'@0=倒序@1=正序'}",_key15:"节点意见名称",_key16:"附件上传",_key17:"{'@0=不启用@1=多附件@2=单附件(暂不支持)@3=图片附件(暂不支持)'}",_key18:"在审核期间，是否启用上传附件？启用什么样的附件？注意：附件的属性在节点表单里配置。",_key19:"审核",_key2:"基本设置",_key20:"操作名词(审核/审阅/批示)",_key21:"默认审核信息",_key22:"{'@0=不签名@1=图片签名@2=写字板@3=电子签名@4=电子盖章@5=电子签名+盖章'}",_key23:"签名方式",_key24:"是否可以重新编辑审核时间？",_key25:"如果用户未审核是否按照默认意见填充？",_key26:"审批格式字段",_key27:"流程编号",_key28:"步骤",_key29:"审核意见保存规则",_key3:"节点ID",_key30:"{'@0=1个节点1个人保留1个意见@1=保留节点历史意见(默认)'}",_key31:"审批时间显示规则",_key32:"{'@0=仅日期@1=日期时间'}",_key33:"节点表单ID",_key34:"签批字段",_key35:"审核意见立场",_key36:"外观设置",_key37:"显示方式",_key38:"{'@0=表格方式@1=自由模式@2=轨迹时间轴模式'}",_key39:"高度(0=100%)",_key4:"节点名称",_key40:"轨迹图是否显示？",_key41:"历史审核信息是否显示？(否,仅出现意见框)",_key42:"是否显示未审核的轨迹？",_key43:"退回信息",_key44:"{'@0=不显示@1=显示给退回人@2=显示所有人'}",_key45:"协作模式",_key46:"{'@0=按审批时间先后排序@1=按照接受人员列表先后顺序(官职大小)'}",_key47:"操作员显示顺序",_key48:"在轨迹表里是否显示所有的步骤？",_key49:"审核意见显示方式",_key5:"审核组件状态",_key50:"{'@0=都显示@1=仅显示自己的意见'}",_key6:"{'@0=禁用@1=启用@2=只读'}",_key7:"审核信息",_key8:"显示标签",_key9:"审核组件"},overtimerole:{gpe_overtimerole:{_key1:"超时处理规则",_key10:"消息提醒",_key11:"向指定人员发送提醒消息",_key12:"输入人员编号",_key13:"向开始节点发送提醒消息",_key14:"向当前节点处理人发送提醒消息",_key15:"向参与流程的所有人发消息",_key16:"向当事人的部门领导",_key17:"向当事人的直属领导",_key18:"向当事人的分管领导",_key19:`
#### 帮助指南
- **超时/逾期定义**：如果当前节点在您设定的“考核规则”时间内未能完成工作处理，则该任务将被视为超时或逾期状态。
- **不处理说明**：当任务进入超时或逾期状态后，选择“不处理”即意味着系统不会对此任务执行任何额外的操作或动作
 `,_key2:"超时处理规则",_key20:`
#### 帮助指南
- **场景说明**：当某个节点发生超时情况时，系统会自动将该节点流转至下一个处理环节。然而，如果您希望在特定条件下阻止这种自动流转，只需在当前节点的“发送前事件”中编写相应的业务逻辑即可。
为了实现自动流转功能，系统需要明确知道下一个节点的接收人以及目标节点。因此，在以下两种情况下，系统不会自动进行流转：

1. 当前节点的“转向规则”采用了主观选择分类下的模式。
2. 目标节点的接收人规则依赖于上一个节点的选择结果。
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
 `,_key21:`
#### 帮助指南
- 当发生超时情况时，系统将自动引导您跳转至预设的指定节点。
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
 `,_key22:`
#### 帮助指南
- **输入要求**：请输入接收人的工作帐号。
- **多接收人格式**：若需指定多名接收人，请使用半角逗号（,）分隔，例如：zhangsan,lisi。
- **自动移交**：工作一旦超时，系统将自动将其移交给指定的接收人员。
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
**注意**：请确保输入的工作帐号准确无误，以便工作能够顺利移交。
  `,_key23:`
#### 帮助指南
- **输入要求**：请输入相关人员的工作帐号作为接收消息的对象。
- **多人输入格式**：若需向多人发送消息，请使用半角逗号（,）分隔各工作帐号，例如：zhangsan,lisi。
- **超时操作**：一旦达到设定的超时时间，系统会自动向上述指定人员发送消息提醒。
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
  `,_key24:`
#### 帮助指南
- 当流程发生超时情况时，系统会自动删除该流程。
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
  `,_key25:"\n  #### 帮助\n- **支持的表达式**：当前的SQL支持ccbpm表达式，例如：`@WebUser.No`、`@WebUser.Name`、`@WebUser.DeptNo`、`@WebUser.OrgNo`。\n- **执行流程**：工作一旦超时，系统将执行SQL语句，并处理相应的业务逻辑。\n- **服务启动指南**：\n  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。\n  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。\n  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。\n  ",_key26:`
#### 帮助指南
- **场景描述**：若流程运行中出现超时状况，
- **系统动作**：系统将自动向该流程的发起人发送提醒消息。
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
  `,_key27:`
#### 帮助指南
- 一旦流程出现超时情况，系统会自动触发提醒，向当前节点的处理人（即当前任务指定的接收者）发送消息通知。
- **服务启动**：为确保超时处理规则正常运行， **必须** 在您的服务器中配置定时任务，定时启动ccbpm的流程服务脚本
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
  `,_key28:`
#### 帮助指南
- **超时情况通知**：在流程执行过程中，一旦遇到超时情况，系统会自动向所有参与该流程的用户发送提醒消息，确保大家及时了解流程状态。
- **服务启动指南**：
  - **必要性**：为确保超时处理规则能够顺利执行，您必须在服务器上配置定时任务，定期启动ccbpm的流程服务脚本。
  - **Windows系统**：如果您使用的是Windows系统，请查阅[详细的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3678116&doc_id=31094)，了解如何设置定时任务。
  - **Linux系统**：如果您使用的是Linux系统，同样请查阅[相应的操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=12691557&doc_id=31094)，以正确配置定时任务。
  `,_key3:"不处理",_key4:"自动流转至下一环节",_key5:"自动跳转到指定节点",_key6:"工作移交指定人员",_key7:"输入人员编号",_key8:"删除流程",_key9:"按SQL"}},subflow:{gpn_newsubflow:{_key1:"新建子流程",_key10:`
  #### 帮助
   - 自动触发子流程，在指定的事件，指定的条件满足的时候，就自动启动子流。
   - 指定的事件： 发送时， 工作到达时。
   - 指定的条件：按照表单字段，按照参数（类似于配置方向条件）。
   - 其他的条件与属性概念与手工启动子流程相同。
  #### 帮助文档
   - <a  href="https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3982374&doc_id=31094"> 更多内容，详见说明 </a>
  #### 图例1
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlow2.png "屏幕截图.png")

  #### 图例2
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlow3.png "屏幕截图.png")
  
`,_key11:`
  #### 帮助
   - 延续子流程是一个特殊的下级子流程.
   - 主流程的特定节点，只能发起一个延续子流程，启动后该节点的活动就被冻结了，需要等待延续流程运行后，根据配置主流程自动运行或者自动结束。
   - 子流程的开始节点也可以退回到父流程上去。
  #### 帮助文档
  - <a  href="https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3982375&doc_id=31094"> 更多内容，详见说明 </a>
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowYanXu1.png "屏幕截图.png")
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowYanXu2.png "屏幕截图.png")


`,_key12:`
  #### 帮助
   - 在流程属性的前置导航中，有几个选项需要在开始节点选择子流程。
   - 请参考流程属性的前置导航功能.
  #### 应用场景
   - 我们做一个费用报销单，需要选择一个或多个采购申请单.
   - 当前流程就是父流程，要选择的单笔或者多笔数据就是子流程.
   - 这个现象是先出现子流程，等其完成后出现父流程.
 
 `,_key2:"请选择子流程模式",_key3:"手工启动子流程",_key4:"自动启动子流程",_key5:"延续子流程",_key6:"发起导航创建子流程(对开始节点有效)",_key7:"请输入流程编号",_key8:"子流程已经存在",_key9:`
  #### 帮助
   - 手工启动的子流程，依附于子流程组件。
   - 绑使用子流程组件，可以启用一个或者多个子流程。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowHand1.png "屏幕截图.png")
   
`},subflow:{_key1:"子流程",_key10:"父流程自动运行到下一步规则",_key11:"父流程结束规则",_key12:"指定子流程节点ID",_key13:"同级子流程结束规则",_key14:"仅能被调用1次",_key15:"指定的流程启动后,才能启动该子流程(请在文本框配置子流程).",_key16:"子流程编号",_key17:"备注",_key18:"指定的流程结束后,才能启动该子流程(请在文本框配置子流程).",_key19:"子流程编号",_key2:"主流程编号",_key20:"备注",_key21:"表达式类型",_key22:"条件表达式",_key23:"退回方式",_key24:"要退回的节点",_key25:"自动触发的子流程发送方式",_key26:"启动模式",_key27:"父流程字段对应子流程字段",_key28:"子流程结束后数据字段反填规则",_key29:"子流程字段对应父流程字段",_key3:"主流程节点",_key30:"状态",_key31:"{'@0=禁用@1=启用@2=只读'}",_key32:"顺序",_key33:"批量发送后是否隐藏父流程待办",_key4:"子流程编号",_key5:"子流程名称",_key6:"类型",_key7:"{'@0=手动启动子流程@1=触发启动子流程@2=延续子流程@3=前置导航子流程'}",_key8:"模式",_key9:"{'@0=下级@1=同级'}"},subflowauto:{_key1:"自动启动子流程",_key10:"{'@0=下级子流程@1=同级子流程'}",_key11:"状态",_key12:"{'@0=禁用@1=启用@2=只读'}",_key13:"{'@0=不处理@1=该子流程运行结束@2=该子流程运行到指定节点'}",_key14:"父流程自动运行到下一步规则",_key15:"父流程结束规则",_key16:"指定子流程节点ID",_key17:"{'@0=不处理@1=让同级子流程自动运行下一步@2=结束同级子流程'}",_key18:"同级子流程结束规则",_key19:"调用时间",_key2:"基本设置",_key20:"{'@0=发送时@1=工作到达时@2=流程结束时'}",_key21:"启动限制规则",_key22:"仅能被调用1次.",_key23:"该子流程运行结束后才可以重新发起.",_key24:"指定的流程启动后,才能启动该子流程(请在文本框配置子流程).",_key25:"子流程编号",_key26:"指定的流程启动后，才能启动该子流程，多个子流程用逗号分开. 001,002",_key27:"备注",_key28:"指定的流程结束后,才能启动该子流程(请在文本框配置子流程).",_key29:"子流程编号",_key3:"主流程编号",_key30:"指定的流程结束后，才能启动该子流程，多个子流程用逗号分开. 001,002",_key31:"备注",_key32:"按照指定的SQL配置.",_key33:"SQL语句",_key34:"按照指定平级子流程节点完成后启动.",_key35:"平级子流程节点",_key36:"按照指定平级子流程节点完成后启动，才能启动该子流程，多个平级子流程节点用逗号分开. 001,102;002,206",_key37:"启动数据源",_key38:"SQL内容",_key39:"数据源类型",_key4:"节点",_key40:"{'@0=当前表单数据@1=指定SQL数据源'}",_key41:"自动发送方式",_key42:"自动发送方式",_key43:"{'@0=给当前人员设置开始节点待办@1=发送到下一个节点'}",_key44:"如果您选择了[发送到下一个节点]该流程的下一个节点的接受人规则必须是自动计算的,而不能手工选择.",_key45:"父流程字段对应子流程字段",_key46:"子流程结束后数据字段反填规则",_key47:"{'@0=不反填@1=字段自动匹配@2=按照设置的格式@3=混合模式'}",_key48:`
    #### 帮助
    - 就是数据子流程结束后，需要把数据写入到父流程里面去，通过PWorkID.
    - 应用场景: 父流程是一个工程类的流程，投标是工程的子流程，投标子流程结束后，需要把投标的信息返填到主流程上去.
    - 如果父子流程都使用的是内置的表单,那么数据就可以通过配置的模式返填. 否则需要使用事件来完成数据的返填.
    `,_key49:"子流程字段对应父流程字段",_key5:"子流程类型",_key50:"发送后是否隐藏父流程待办",_key51:"顺序",_key6:"{'@0=手动启动子流程@1=触发启动子流程@2=延续子流程@3=前置导航子流程'}",_key7:"子流程编号",_key8:"子流程名称",_key9:"子流程模式"},subflowguide:{_key1:"前置导航子流程",_key10:"启动文字标签",_key11:"子流程模式",_key12:"{'@0=下级子流程@1=同级子流程'}",_key13:"{'@0=不处理@1=该子流程运行结束@2=该子流程运行到指定节点'}",_key14:"父流程自动运行到下一步规则",_key15:"父流程结束规则",_key16:"指定子流程节点ID",_key17:"{'@0=不处理@1=让同级子流程自动运行下一步@2=结束同级子流程'}",_key18:"同级子流程结束规则",_key19:"仅能被调用1次(不能被重复调用).",_key2:"主流程编号",_key20:"该子流程运行结束后才可以重新发起.",_key21:"指定的流程启动后,才能启动该子流程(请在文本框配置子流程).",_key22:"子流程编号",_key23:"指定的流程启动后，才能启动该子流程，多个子流程用逗号分开. 001,002",_key24:"备注",_key25:"指定的流程结束后,才能启动该子流程(请在文本框配置子流程).",_key26:"子流程编号",_key27:"指定的流程结束后，才能启动该子流程，多个子流程用逗号分开. 001,002",_key28:"备注",_key29:"父流程字段对应子流程字段",_key3:"节点",_key30:"子流程结束后数据字段反填规则",_key31:"{'@0=不反填@1=字段自动匹配@2=按照设置的格式@3=混合模式'}",_key32:"子流程字段对应父流程字段",_key33:`{'子流程结束后，按照设置模式:格式为@SubField1=ParentField1@SubField2=ParentField2@SubField3=ParentField3,即子流程字段对应父流程字段，设置成立复制\r
如果使用签批字段时，请使用按照设置模式'}`,_key34:"显示顺序",_key35:"启动模式",_key36:"展现模式",_key37:"顺序",_key4:"子流程类型",_key5:"{'@0=手动启动子流程@1=触发启动子流程@2=延续子流程@3=前置导航子流程'}",_key6:"子流程编号",_key7:"子流程名称",_key8:"状态",_key9:"{'@0=禁用@1=启用@2=只读'}"},subflowhand:{_key1:"手工启动子流程",_key10:"{'@0=禁用@1=启用@2=只读'}",_key11:"启动文字标签",_key12:"子流程模式",_key13:"{'@0=下级子流程@1=同级子流程'}",_key14:"节点运动",_key15:"{'@0=不处理@1=该子流程运行结束@2=该子流程运行到指定节点'}",_key16:"父流程自动运行到下一步规则",_key17:"父流程结束规则",_key18:"指定子流程节点ID",_key19:"{'@0=不处理@1=让同级子流程自动运行下一步@2=结束同级子流程'}",_key2:"基本属性",_key20:"同级子流程结束规则",_key21:"限制规则",_key22:"仅能被调用1次(不能被重复调用).",_key23:"该子流程运行结束后才可以重新发起.",_key24:"指定的流程启动后,才能启动该子流程(请在文本框配置子流程).",_key25:"子流程编号",_key26:"备注",_key27:"指定的流程结束后,才能启动该子流程(请在文本框配置子流程).",_key28:"子流程编号",_key29:"备注",_key3:"主流程编号",_key30:"数据返填",_key31:"父流程字段对应子流程字段",_key32:`
    #### 帮助
    - 就是数据子流程结束后，需要把数据写入到父流程里面去，通过PWorkID.
    - 应用场景: 父流程是一个工程类的流程，投标是工程的子流程，投标子流程结束后，需要把投标的信息返填到主流程上去.
    - 如果父子流程都使用的是内置的表单,那么数据就可以通过配置的模式返填. 否则需要使用事件来完成数据的返填.
    `,_key33:"子流程结束后数据字段反填规则",_key34:"{'@0=不反填@1=字段自动匹配@2=按照设置的格式@3=混合模式'}",_key35:`{'
    #### 帮助
    - 子流程结束后，按照设置模式: 格式为@SubField1=ParentField1@SubField2=ParentField2@SubField3=ParentField3,
    - 即子流程字段对应父流程字段，设置成立复制\r
如果使用签批字段时，请使用按照设置模式
    '}`,_key36:"子流程字段对应父流程字段",_key37:"{'@0=单条手工启动@1=按照简单数据源批量启动@2=分组数据源批量启动@3=树形结构批量启动.'}",_key38:"启动模式",_key39:"{'@0=表格模式@1=列表模式.'}",_key4:"节点",_key40:"展现模式",_key41:"顺序",_key5:"子流程类型",_key6:"{'@0=手动启动子流程@1=触发启动子流程@2=延续子流程@3=前置导航子流程'}",_key7:"子流程编号",_key8:"子流程名称",_key9:"状态"},subflowyanxu:{_key1:"延续子流程",_key10:"{'@0=禁用@1=启用@2=只读'}",_key11:"子流程编号",_key12:"子流程名称",_key13:"显示顺序",_key2:"基本属性",_key3:"主流程编号",_key4:"节点",_key5:"子流程类型",_key6:"{'@0=手动启动子流程@1=触发启动子流程@2=延续子流程@3=前置导航子流程'}",_key7:"子流程模式",_key8:"{'@0=下级子流程@1=同级子流程'}",_key9:"状态"}},todolistmodel:{gpe_todolistmodel:{_key1:"多人处理规则",_key10:"{'@0=不删除;正常处理待办工作,不对其他人员的待办做删除处理.'}",_key11:"{'@1=删除同部门的人员(包括主部门+兼职部门);当前工作完成后，该节点上的其他待办人员如果有本部门的人，就把他删除。删除的范围是与当前处理人是同一个部门，包括兼职部门。'}",_key12:"{'@2=删除同角色的人员;如果当前节点是协作模式的节点当前工作完成后，该节点绑定的角色集合，当前操作员的角色集合，与剩余每个人员的角色集合对比如果有交集，该人员就被删除。'}",_key13:"{'@3=删除主部门的人员;当前工作完成后，该节点上的其他待办人员如果有本部门的人，就把他删除。删除的范围是与当前处理人是同一个主部门。'}",_key14:"{'@4=删除兼职部门的人员;当前工作完成后，该节点上的其他待办人员如果有本部门的人，就把他删除.删除的范围是与当前处理人是同一个兼职部门。'}",_key15:"协作模式",_key16:"协作模式下待办删除规则",_key17:"共享模式",_key18:"协作组长模式",_key19:"队列模式",_key2:"协作完成规则",_key20:"协作完成规则",_key21:"组长确认规则",_key22:"组长确认规则",_key23:`
  #### 帮助
   -  A发送到B ，B节点上有n个人可以处理。这n个人都可以看到待办，当其中一个人处理后，其他人的待办就消失了。
   -  这样的工作模式属于抢办，这n个人可以同时打开，当一个人发送后，其他人都不能在发送了。
   -  通俗的说，也就是谁抢到了这件工作，就是谁处理的。
   -  抢办模式是一个默认的处理模式。
`,_key24:`
  #### 帮助
   - A发送到B ，B节点上有n个人可以处理。这个n个人都可以去处理，都可以去发送，有最后一个处理人发送到下一个节点上去，这n个人的处理不分顺序。这样的模式我们叫做协作模式。
   - 协作模式通常用在具有审核组件的表单中，每个人都可以填写自己的意见，发表自己的看法，在审核组件里审核每个人在一个节点上只能写入一条数据，也就是说只能表达一次意见。
   - 也经常用在传阅的情况下，必须这些人都读取了，知道了才能向下运动。它与抄送不同的地方是，抄送可以不看，就可以向下运行，但是他必须处理才能向下运行。
   - 通常的协作模式，就是多人都要点击一下发送功能按钮，来确认自己处理了，确认自己同意了或者认可了。
  `,_key25:`
  #### 帮助
 -  A发送到B ，B节点上有n个人可以处理。这个n个人按照设置的先后顺序去处理，在同一个时间点必须有一个人待办，其他人看不到。
 -  通常这样的模式也与审核组件一起使用，每个人按照顺序表达意见后，就发送到下一个节点。
 -  在退回的时候，第一个人退回的是上一个节点，其他人则是依次退回。
 -  一个公文发送给一个部门，该部门下n个人可以接受（注意这是一个节点），按照国内的行政制度，这n个人会从小到达排一个队列，有最小的级别的工作人员审批，然后依次类推，走到最后由最后一个人发送到下一个节点去。这n个人都是该节点的处理人，这n个人的审核步骤是由他们的顺序确定的，所以在设置该节点的接受人时，要按照顺序执行。
`,_key26:`
       
#### 帮助

 - A发送到B ，B节点上有n个人可以处理， ccbpm就会把这个任务放入到任务池，这n个人都可以看到。
 - 其中一个人要处理这件工作需要从任务池里申请取出来放入自己的待办，他取出来以后，其他人都看不到了。
 - 如果该人不想处理这件工作他可以再把这个工作放入任务池，其他人又可以申请了。
 - 更多信息，请参考操作手册。
 #### 运行图
  -  ![输入图片说明](./resource/WF/Admin/AttrNode/TodolistModel/Img/GongXiang.png "屏幕截图.png")
 
 #### 任务池中取出的待办

 -  ![输入图片说明](./resource/WF/Admin/AttrNode/TodolistModel/Img/GongXiang4.png "屏幕截图.png")
 
`,_key27:`

       
#### 帮助

 - 这个模式与协作模式区别在于，如果当前的人员中有一个是组长（领导），他在执行发送的时候就标记这个节点工作结束。
 - 这种模式有如下3中情况：
 - 第一种：接受人员列表里没有领导/组长，这种模式与协作模式是一样的，就是所有的成员都表态（举手）才能向下发送。
 - 第二种：只有一个领导/组长的情况，领导/组长向下发送的时候，标识该节点完成。比如: 当前节点是一个采样节点，采样组有1个组长n个组员，只有组长向下发送的时候才标记次该工作完成。
 - 第三种：有n个领导/组长的情况，n>=1 任何一个领导/组长向下发送的时候标记该流程完成。比如：当前节点的采样任务交给了两个采样组负责，有两个组长n个成员，任何一个组长向下发送，标记该工作结束。


`,_key3:"组长确认规则",_key4:"多人处理规则",_key5:"{'@0=不处理(默认);对未处理的人员不做任何操作未处理的人员待办消失.'}",_key6:"{'@1=抄送给未处理的人;向未处理的人员发送抄送消息.'}",_key7:"{'@2=发消息给未处理的人;通过消息机制发送消息给未处理的人员.'}",_key8:"抢办模式",_key9:"发送后处理规则"}},turnto:{gpe_turnto:{_key1:"发送后转向",_key10:`
  #### 帮助
   - 默认为不设置，按照机器自动生成的语言提示，这是标准的信息提示。
   - 比如：您的当前的工作已经处理完成。下一步工作自动启动，已经提交给xxx处理。 
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/Turn.png "屏幕截图.png")
 `,_key11:`
  #### 帮助
   - 按照您定义的信息格式，提示给已经操作完成的用户。
   - 比如：您的申请已经发送至XXX 进行审批。 
   - 该自定义信息支持ccbpm的表达式，具体可参考右侧帮助文档。
   - 发送后系统变量如下:
   - 您可以设置为: 当前工作提交给:【 @VarAcceptersName 】处理。
   - 例如：您的请假申请单，已经提交给 @VarAcceptersName ，提交到： @VarToNodeName , 请假了@QingJiaTianTianShu天。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/TurnTo.png "屏幕截图.png")
`,_key12:`
  #### 帮助
   - 按照您定义的url转向，可处理较为复杂的业务逻辑处理。
   - 比如：URL为MyFlow.htm页面或www.baidu.com。
   - 该URL支持ccbpm参数形式，具体传值参考右侧帮助。
   - 启动子流程实例: /WF/MyFlow.htm?FK_Flow=003&PFlowNo=002
  `,_key13:`
  #### 帮助
  - 发送成功后直接关闭
  `,_key14:`
#### 帮助
 - 发送完毕ccflow默认提示信息，点击关闭按钮后转到MyView，即当前流程的查看页面。
#### 效果图
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/PCClosePage.png "屏幕截图.png")
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/PCMyView.png "屏幕截图.png")
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/MobileClosePage.png "屏幕截图.png")
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/MobileMyView.png "屏幕截图.png")
`,_key2:"+转向规则",_key3:"提示ccflow默认信息",_key4:"提示指定信息",_key5:"请输入提示信息",_key6:"转向指定的URL",_key7:"请输入转向URL",_key8:"发送完毕就关闭，不提示任何信息",_key9:"发送完毕提示信息，点击关闭按钮后跳转到MyView"},gpn_copyturncond:{_key1:"复制转向条件",_key10:"连接线方向",_key11:"选择连接线",_key12:"选择连接线(多选)",_key13:"正向计算",_key14:"请选择转向条件和连接线",_key15:"此操作将会删除所选连接线的已有条件，确定要复制转向条件吗？",_key16:"应用条件到连接线成功",_key2:"复制转向条件",_key3:"方向",_key4:"处理方式",_key5:"类型",_key6:"符号",_key7:"参数",_key8:"选择方向条件",_key9:"选择方向条件(多选)"}},wgentity_nodebatchworkcheck:{_key1:"设置",_key2:"导入数据"}},chapterfrmdesigner:{components:{chapterdesignbody:{_key1:"没有创建此组件的方法，请检查",_key10:"没有找到父容器，请从目录里选择",_key11:"纯目录章节里只能插入大块文本!",_key12:"新增自定义组件",_key13:"添加枚举类型字段",_key14:"添加附件",_key15:"添加组件",_key16:"创建外键/枚举字段",_key17:"创建字段模板",_key18:"请选择基础字段",_key19:"请选择自定义组件",_key2:"入库中..",_key20:"添加基础字段",_key21:"添加自定义字段",_key3:"新建大块文本说明",_key4:"没有找到父容器",_key5:"当前id已存在，id不可重复！",_key6:"前端出现异常，插入索引失效，请重试",_key7:"入库中..",_key8:"请选择纯目录或者Attr章节",_key9:"请选择纯目录或者Attr章节"},chapterdesigntoolbar:{_key1:"单据设计",_key10:"遇到问题？",_key11:"联系技术支持",_key12:"打开设计",_key13:"取消",_key14:"手机端预览",_key15:"PC端预览",_key16:"经典表单",_key17:"VSTO表单Excel",_key18:"VSTO表单Word",_key19:"安装VSTO表单设计器",_key2:"实体设计",_key20:"暂不开放.",_key21:"字典表维护",_key22:"数据源维护",_key23:"枚举库维护",_key24:"查询维护",_key25:"过程维护",_key26:"请配置正确的选项",_key27:"表单预览",_key28:"手机端表单预览",_key29:"PC端表单预览",_key3:"Word设计器",_key30:"属性",_key31:"导入导出",_key32:"刷新表单",_key33:"检查表单",_key34:"单据设计",_key35:"运行",_key36:"实体设计",_key37:"运行",_key38:"VSTO设计器Excel",_key39:"VSTO设计器Word",_key4:"Excel设计器",_key40:"刷新",_key41:"关闭索引",_key42:"显示索引",_key43:"属性",_key44:"导入导出",_key45:"预览",_key46:"预览",_key47:"检查表单",_key48:"枚举库",_key49:"配色",_key5:"提示",_key50:"切换",_key51:"切换",_key6:"当前现象说明：",_key7:"▸ 如果点击「继续」后没有反应 → 确认未安装插件",_key8:"▸ 如果已安装仍无反应 → 请检查是否安装了OFFICE办公软件（Word、Excel）",_key9:"立即下载插件"},chapterlog:{_key1:"新建表单元素",_key10:"请选择纯目录或者Attr章节",_key11:"没有找到父容器，请从目录里选择",_key12:"纯目录章节里只能插入大块文本!",_key13:"新增自定义组件",_key14:"添加枚举类型字段",_key15:"添加附件",_key16:"添加组件",_key17:"创建外键/枚举字段",_key18:"创建字段模板",_key19:"缺少链接",_key2:"入库中..",_key20:"缺少参数",_key21:"此组件不可进行删除",_key22:"删除成功",_key23:"删除成功",_key24:"删除成功",_key25:"没有找到父容器，删除失败",_key26:"没有找到此子节点",_key27:"删除成功",_key28:"确认",_key29:"取消",_key3:"没有创建此组件的方法，请检查",_key30:"添加基础字段",_key31:"添加自定义字段",_key32:"确认",_key33:"取消",_key34:"添加基础字段",_key35:"添加自定义字段",_key36:"确认",_key37:"取消",_key38:"新建下级目录",_key39:"新建同级目录",_key4:"入库中..",_key40:"添加大块文本",_key41:"删除目录",_key42:"新建下级目录",_key43:"新建同级目录",_key44:"添加大块文本",_key45:"删除目录",_key5:"新建大块文本说明",_key6:"没有找到父容器",_key7:"当前id已存在，id不可重复！",_key8:"前端出现异常，插入索引失效，请重试",_key9:"请选择纯目录或者Attr章节"}},gpn_newfrmele:{_key1:"新建表单元素",_key2:"新建元素",_key3:"字段",_key4:"从表",_key5:"附件",_key6:"自定义页面",_key7:"嵌入表单",_key8:`
  #### 帮助
  - 审核组件立场.
  `},main:{_key1:"警告",_key2:"确定",_key3:"取消",_key4:"缺少参数，请正确输入",_key5:"缺少表单必要参数，请检查"},prompt:{promptbigtext:{_key1:"出现错误，无法找到类型",_key10:"全拼",_key11:"简拼",_key12:"枚举/外键",_key13:"创建并继续",_key14:"创建并关闭",_key2:"添加枚举类型字段",_key3:"请正确输入名称",_key4:"请正确输入ID",_key5:"从表",_key6:"字段中文名.",_key7:"字段英文名,自动生成拼音后可修改.",_key8:"创建大块文本字段",_key9:"字段名称"}},units:{_key1:"文字",_key10:"多选",_key11:"枚举下拉框",_key12:"外键下拉框",_key13:"自定义控件",_key14:"扩展类控件",_key15:"分组类控件",_key16:"同期字段",_key2:"大块文字",_key3:"整数",_key4:"数值",_key5:"金额",_key6:"日期",_key7:"日期时间",_key8:"开关",_key9:"单选"}},cond2020:{cond:{_key1:"条件",_key10:"表单ID",_key11:"表单名称",_key12:"属性",_key13:"属性键",_key14:"中文名称",_key15:"运算符号",_key16:"要运算的值",_key17:"要运算的值T",_key18:"SQL的数据来源",_key19:"备注",_key2:"关联主键",_key20:"计算方向",_key21:"{'@0=正向计算@1=反向计算'}",_key22:"操作员类型",_key23:"操作员参数",_key24:"序号",_key3:"流程编号",_key4:"节点ID",_key5:"到达的节点ID",_key6:"到节点",_key7:"条件类型",_key8:"数据来源",_key9:"数据来源"},cond100:{_key1:"表达式",_key2:"表达式"},conddept:{_key1:"条件-部门",_key10:"备注",_key11:"选择部门",_key2:"节点ID",_key3:"到节点ID",_key4:"到节点",_key5:"部门",_key6:"计算方向",_key7:"{'@0=正向计算@1=反向计算'}",_key8:`
#### 帮助
- **默认行为**：不递归子部门。
- **递归选项**：如果选择此选项，则会递归包含子部门以及所有层级的子子部门。
    `,_key9:"是否计算子部门?"},condemp:{_key1:"条件-人员",_key2:"节点ID",_key3:"到节点ID",_key4:"到节点",_key5:"人员",_key6:"选人",_key7:"计算方向",_key8:"{'@0=正向计算@1=反向计算'}",_key9:"备注"},condfrm:{_key1:"表单条件",_key10:"操作符",_key11:"枚举或者外键Key",_key12:"值",_key13:"备注",_key2:"节点ID",_key3:"到节点ID",_key4:"到节点",_key5:"表单ID",_key6:"表单名称",_key7:"字段",_key8:"字段",_key9:"字段名称"},condfrmenum:{_key1:"表单条件",_key10:"请选择表达式,如果多个就在创建多个条件.",_key11:"值",_key12:"备注",_key2:"表单ID",_key3:"表单名称",_key4:"字段",_key5:"字段",_key6:"字段名",_key7:"枚举Key",_key8:"{'@dengyu=等于@budengyu=不等于@in=在范围内@notin=不在范围内@like=包含@notlike=不包含'}",_key9:"操作符"},condfrmenumstring:{_key1:"表单条件",_key10:"请选择表达式,如果多个就在创建多个条件.",_key11:"值",_key12:"备注",_key2:"表单ID",_key3:"表单名称",_key4:"字段",_key5:"字段",_key6:"字段名",_key7:"枚举Key",_key8:"{'@dengyu=等于@budengyu=不等于@in=在范围内@notin=不在范围内@like=包含@notlike=不包含'}",_key9:"操作符"},condfrmnum:{_key1:"表单条件",_key10:"备注",_key2:"表单ID",_key3:"表单名称",_key4:"字段",_key5:"字段",_key6:"字段名",_key7:"{'@dengyu=等于@dayu=大于@dayudengyu=大于等于@xiaoyu=小于@xiaoyudengyu=小于等于@budengyu=不等于'}",_key8:"操作符",_key9:"值"},condfrmsftable:{_key1:"表单条件",_key10:"值",_key11:"外键",_key12:"备注",_key2:"表单ID",_key3:"表单名称",_key4:"字段",_key5:"字段",_key6:"字段名",_key7:`{'@dengyu=等于
    @budengyu=不等于
    @like=包含
    @notlike=不包含
    @in=在范围内
    @notin=不在范围内
    '}`,_key8:"操作符",_key9:"多个选项，建议使用多个条件。"},condfrmstring:{_key1:"表单条件",_key10:"备注",_key2:"表单ID",_key3:"表单名称",_key4:"字段",_key5:"字段",_key6:"字段名",_key7:`{'@dengyu=等于
    @budengyu=不等于
    @like=包含
    @notlike=不包含
    @in=在范围内
    @notin=不在范围内
    '}`,_key8:"操作符",_key9:"值"},condparas:{_key1:"条件-参数",_key2:"参数",_key3:"备注"},condproc:{_key1:"条件-过程Proc",_key2:"数据源",_key3:"过程名称",_key4:"备注",_key5:"请参考SQL"},condsql:{_key1:"条件-SQL",_key2:"数据源",_key3:"SQL表达式",_key4:"备注",_key5:"请参考SQL"},condstation:{_key1:"条件-角色",_key2:"节点ID",_key3:"到节点ID",_key4:"到节点",_key5:"角色名称",_key6:"计算方向",_key7:"{'@0=正向计算@1=反向计算'}",_key8:"备注"},condwebapi:{_key1:"条件-WebApi",_key2:"备注"},condworkcheckselected:{_key1:"条件-审核组件立场",_key2:"节点ID",_key3:"到节点ID",_key4:"到节点",_key5:"审核组件立场名称",_key6:"备注",_key7:"当立场=[",_key8:"]时."},db:{nodedircondition:{_key1:"方向条件",_key2:"节点ID",_key3:"方向条件",_key4:"优先级",_key5:"移动,设置条件"},nodeextcond:{_key1:"节点属性",_key2:"节点ID",_key3:"名称",_key4:"/src/WF/Comm/Dtl/DtlSearch.vue?EnName=TS.WF.Cond&RefPK=RefPKVal&ButsTableTop=检查正确性&ButsItem=&IsMove=true&OrderBy=Idx",_key5:"err@错误,请先设置表单ID.",_key6:"err@错误,请先设置表单ID."}},direction:{_key1:"方向",_key10:"序号",_key11:"ToNode类型",_key12:"0=工作,1=路由,2=抄送,3=子流程,4=结束",_key13:"方向条件",_key14:"方向条件",_key15:"移动,设置条件",_key2:"节点ID",_key3:"到达节点ID",_key4:"到达节点名称",_key5:"流程No",_key6:"标签",_key7:"路径数据",_key8:"出发点连接桩位置",_key9:"到达点连接桩位置"},gpe_condmodel:{_key1:"转向规则",_key10:" 发送后手工选择到达节点与接受人",_key11:"优先级",_key12:` 
  #### 帮助
   - 该模式需要为每一跟连接线设置方向条件。
   - ccbpm在发送的时候会检查这些条件,如果条件成立就转向这个节点。
   - 该模式是让ccbpm自动为您计算要发送到的节点。
  #### 效果图
   - ![输入图片说明](./resource/WF/Admin/Img/CondModel0.png "屏幕截图.png")
   - 请在右边要到达的节点设置方向条件。
   `,_key13:`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYgmfqbFS
   - 用户发送的时候，在发送按钮旁边有一个下拉框，该下拉框是ccbpm为您计算出来的可以发送到的节点。
   - 由操作者来决定要发送到那个节点上去。
   - 如果您选择的节点的接收人规则是由上一步发送人员来选择的，系统就会弹出接受人按钮。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/Img/CondModel1.png "屏幕截图.png") 
  
  `,_key14:`
  #### 帮助
   - 该模式多用于分合流节点。
   - 在异表单的合流节点上配置该模式，合流节点的操作员发送后，就转到该页面上，选择到达的节点。

   #### 图例
   - ![输入图片说明](./resource/WF/Admin/Img/CondModel2.png "屏幕截图.png") 
   - 也可以用于协作模式下的节点,到达的节点是需要最后一个人审核,由最后一个人选择到达的节点与接受人。
  `,_key15:`
  #### 帮助
   - 用户发送的时候，在发送按钮有选择按钮，是ccbpm为您计算出来的可以发送到的节点。
   - 是由操作者来决定要发送到那个节点上去。
   - 如果您选择的节点的接收人规则是由上一步发送人员来选择的，系统就会弹出接受人按钮。 
  
  `,_key2:"优先级",_key3:"自动计算",_key4:"由连接线条件控制",_key5:"主观选择",_key6:"下拉框模式",_key7:"退回节点是否现在工具栏?",_key8:"按钮模式",_key9:"退回节点是否现在工具栏?"},gpe_condshenfendept:{_key1:"人员身份",_key10:"指定节点提交人的主部门",_key11:"按表单字段人员计算",_key12:"字段(参数)值是人员编号-主部门",_key13:"字段(参数)值是人员编号-所有部门",_key14:"字段(参数)值是部门编号",_key15:"系统参数值是部门编号",_key16:"请输入系统参数",_key17:`
  #### 说明
   - 默认为该模式。
   - 提交人员登录部门就是，条件的判断参数.
    `,_key18:`
  #### 说明
   - 指定节点的处理人作为本步骤的身份。
   - 如下图，设备维修申请人，为公司不同部门，当设备部人员检查后，认定该设备可以维护并给出报价，这时审批权就交还给申请部门的领导。
   - 那么在转向条件就设置为按角色选择，也就是把各部门领导角色的人选择出来，再确认申请人的部门，这样，具有审批权的接收人就是申请人的部门领导。
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModel.png "屏幕截图")
  #### 配置图
  - 选择新增方向条件
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting.png "屏幕截图")
  - 选择人员身份
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting2.png "屏幕截图")
      `,_key19:`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份。
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `,_key2:"按发送节点提交人计算",_key20:`
  #### 说明
   - 获取当前人员信息的是按照指定的部门与指定的角色的交集计算.
   - 指定的部门是从ccbpm的系统参数获取的.
   - 在流程运行的过程中系统参数，是通过 Flow_SavePara() 的方法保存到ccbpm中的.
   - 流程的系统参数存储在 表:WF_GenerWorkFlow 字段:AtPara 中.
   #### 其他
   - 请阅读ccbpm的接口方法，保存参数.

    `,_key3:" 发送人登录的部门",_key4:" 发送人的所有部门",_key5:" 发送人使用的部门",_key6:" 发送人使用部门的父级",_key7:"按指定节点提交人计算",_key8:"指定节点提交人的使用部门",_key9:"指定节点提交人的所有部门"},gpe_condshenfenstation:{_key1:"岗位条件人员身份",_key10:"按表单字段人员计算",_key11:"字段(参数)人员的主部门下所有的岗位",_key12:"字段(参数)人员的所有部门的岗位",_key13:"字段(参数)就是岗位编号",_key14:"按表单字段/系统参数部门计算",_key15:"字段部门下当前提交人的所有岗位",_key16:"字段部门下所有人员的所有部门的岗位",_key17:"系统参数部门下当前提交人的所有岗位",_key18:"请输入系统参数",_key19:"系统参数部门下所有人员的所有部门的岗位",_key2:"按发送节点提交人计算",_key20:"请输入系统参数",_key21:`
  #### 说明
   - 默认为该模式。
   - 提交人员登录部门就是，条件的判断参数.
    `,_key22:`
  #### 说明
   - 指定节点的处理人作为本步骤的身份。
   - 如下图，设备维修申请人，为公司不同部门，当设备部人员检查后，认定该设备可以维护并给出报价，这时审批权就交还给申请部门的领导。
   - 那么在转向条件就设置为按角色选择，也就是把各部门领导角色的人选择出来，再确认申请人的部门，这样，具有审批权的接收人就是申请人的部门领导。
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModel.png "屏幕截图")
  #### 配置图
  - 选择新增方向条件
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting.png "屏幕截图")
  - 选择人员身份
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting2.png "屏幕截图")
  
  `,_key23:`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份。
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `,_key3:"发送人登录部门下所有岗位",_key4:"发送人的所有部门的岗位",_key5:"发送人选择部门+岗位",_key6:"按指定节点提交人计算",_key7:"指定节点提交人的使用部门下所有岗位",_key8:"指定节点提交人的所有部门的岗位",_key9:"指定节点提交人的使用部门所使用的岗位"},gpn_cond:{_key1:"新建条件/表达式",_key10:"同意",_key11:"在审核组件中的立场配置.",_key12:"组织结构条件",_key13:"按角色计算",_key14:"按部门计算",_key15:"按部门负责人计算",_key16:"按人员计算",_key17:"{'@No=账号@Name=名称@Tel=电话'}",_key18:"开发接口条件",_key19:"业务单元-BuessUnit",_key2:"条件表达式",_key20:"按自定义过程计算",_key21:"按SQL表达式计算",_key22:"SQL表达式",_key23:"请设置一个SQL语句,返回是number",_key24:"按SQL模板条件计算",_key25:"按开发者参数计算",_key26:"参数",_key27:"请输入表达式,比如:Jine > 1000 ",_key28:"按Url条件计算",_key29:"请输入url地址.",_key3:"左括号",_key30:"按WebApi返回值计算",_key31:"请输入webapi接口地址 ",_key32:"判断值",_key33:"备注(不为空)",_key34:"运算符",_key35:"保存成功!!!",_key36:"等于",_key37:"未设置",_key38:"当立场=[",_key39:"]时.",_key4:"右括号",_key40:"保存成功",_key41:"保存成功",_key42:"过程名称:",_key43:",数据源编号:",_key44:"保存成功",_key45:"过程名称:",_key46:",数据源编号:",_key47:"保存成功",_key48:"参数条件不能为空",_key49:"请检查设置的条件是否正确,操作符前后必须有空格",_key5:"内置表单条件",_key50:"保存成功",_key51:"保存成功",_key52:"保存成功",_key53:"没有判断的类型:",_key54:`
  #### 帮助
  - 审核组件立场.
  `,_key55:`
  #### 帮助
  - 按照表单的字段值来计算，是常用的一个方向条件，前提是您不是采用sdk模式开发的，是使用ccbpm内置的表单.
  - 场景: 请假流程的请假天数转向条件，合同审批流程的合同金额，作为转向条件.
  - 请选择一个表单，点击创建按钮.
  `,_key56:`
  #### 帮助
  - 条件表达式包括 ( 、) 、AND、OR四个类型.
  - 用于链接条件，只有正确的配置好条件表达式，条件才可以工作.
  - 我们提供检查功能，来帮助您检查条件表达式是否正确.
  - 您可以拖动调整位置.
  #### 其它
  - 当有多个条件的时这些才有用.
  `,_key57:`
  #### 帮助
  - 按SQL表达式计算.
  - 设置一个查询SQL，返回一行一列，获取一个数值，如果大于0，条件=true, 否则=false.
  - 比如: SELECT count(*) from port_emp WHERE FK_Dept='@WebUser.DeptNo' or xxxx=@MyFieldName
  - 支持ccbpm表达式，可以获取当前登录人员的信息变量，也可以获取表单字段变量.
  `,_key58:`
  #### 帮助
  - 按照SQL模板计算，与按SQL计算类似，我们把常用的SQL放入sql模板库存储起来.
  - 这里只是一个引用，不是copy，就是说当sql模板的配置信息变化后，这里跟着变化.
  - 支持ccbpm表达式，可以获取当前登录人员的信息变量，也可以获取表单字段变量.
  #### 其它
  - 请在系统管理里维护SQL模板.
  `,_key59:`
  #### 帮助
  - 所谓的开发者参数，就是开发人员在执行流程过程中(发送、退回)，向接口传入的参数作为条件.
  - 比如: 发送方法
 #### 后端 DEMO
  //组织参数.
  Hashtable ht = new Hashtable();
  ht.Add("PrjNo", "项目编号"); 
  ht.Add("PrjName", "项目名称"); 
  ht.Add("JinE", 500000.00); //项目金额, 根据项目金额大小自动转向.
  //调用发送接口.
  BP.WF.Dev2Interface.Node_SendWork("001", 1002, ht, null);
  #### 前端Demo
  - 调用Toolkit的方法，把参数保存到系统中.
  -  Flow_SaveParas(100,'@JinE=100000.00')
  `,_key6:"表单字段条件",_key60:`
  #### 帮助
  - URL就是通过http协议，运行一个url，返回数据，根据数据内容作为条件的一种方式.
  - 返回值是 err@开头的字符串，说明系统是有异常。
  - 返回值 >0 条件 =true，否则为false.
  #### 配置参数
  - 配置格式: http://ccflow.org/xxx.jsp
  - 系统解析格式: http://ccflow.org/xxx.do?WorkID=xxxx&FK_Flow=001&FK_Node=101&UserNo=zhangsan&Token=xxx-xx-xxx
  - 系统会自动把当前环境已知的参数加里面去，开发人员可以通过 WorkID获取流程的实例的其它数据，可以通过UserNo，Token来校验合法性.
  `,_key61:`
    #### 帮助
   - 通过调用业务单元，根据业务单元返回的值，来判断方向条件.
   - 返回true,false或者1,0来决定方向条件是否通过.
#### 其他
- ccbpm提供了一个让后台开发人员使用的代码表达业务逻辑实现的方式，业务单元是其中的一种.
- 定义: 处理一段业务逻辑脚本，我们称为业务单元，比如：付款，出库. 
- 这个业务模块有通用性，可以被很多流程所调用，我们把它封装为一个业务单元.
- 这个代码块从一个基类上继承下来（BP.Sys.BuessUnitBase）.按照要求重写方法. 
- 在配置的时候，ccbpm通过基类的反射功能，放入到下拉框，方便流程设计人员进行选择配置.
#### DEMO.
- 定义一个子类，如下图:
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/UnitDemo.png "屏幕截图.png")  
- 在BP类里定义一个业务单元类，如下图中的：出库信息初始化 BuessUnitFrmND1407，继承自 BP.Sys.BuessUnitBase.
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/BuessUnitBase.Java.png "屏幕截图.png")  
- 在后台选择这个类配置到表单事件中.
`,_key62:`
#### 帮助
- 首先要写一个子类，从指定的基类上集成下来.
- 1. for c# 改基类为：BP.WF.FlowEventBase， 请参考文档尾部的代码模板.
- 2. for java 改基类为: bp.wf.FlowEventBase ， 请参考文档尾部的代码模板.
- 3. 在子类里重写这些事件，利用这些事件完成您的业务逻辑.
`,_key63:`
  #### 帮助
   - 该模式的条件是通过数据源的过程返回值来判断方向条件的。
   - 数据源的过程返回，true,false 或者1,0。来决定方向条件是否通过。
  #### 数据源概念.
   - 首先了解数据源概念，请打开=>数据源设计=>帮助。
  `,_key64:`
  #### 帮助
   - 返回值说明，"false"是不通过，"true"是通过。
   - WebAPI的输入格式：http://demo.ccflow.org/DataUser/GetEmps?id=51184
   - 接口地址支持固定参数，或者ccbpm内置参数，或者流程表单参数，比如：http://demo.ccflow.org/DataUser/GetEmps?id=@FK_Node
   #### 其它
   - 返回值是 err@开头的字符串，说明系统是有异常。
   - 返回值 >0 条件 =true, 否则为false。
  `,_key65:`
  #### 帮助
   - 按角色计算: 是否属于所选角色. 
  `,_key66:`
  #### 帮助
  - 按部门负责人计算：是否是所选部门的负责人.
  `,_key67:`
  #### 帮助
  - 按人员计算：是否在所选人员中.
  `,_key68:`
  #### 帮助
  - 按部门计算：是否在所选部门中. 
  `,_key7:"选择字段",_key8:"审核组件的立场",_key9:"输入立场中文名称"},list:{_key1:"按表单条件计算",_key10:"按审核组件的立场计算",_key11:"( 左括号",_key12:") 右括号",_key13:"AND并且",_key14:"OR或者",_key15:"运算符",_key16:"节点完成条件",_key17:"流程完成条件",_key18:"到达节点",_key19:"的方向条件",_key2:"按已选择的独立表单条件计算",_key20:"子流程启动条件",_key21:"确定要删除吗?",_key22:"运算符",_key23:"独立表单",_key24:"按参数",_key25:"按审核组件立场",_key26:"运算符",_key27:"没有判断的表达式:",_key28:"运算符不能修改",_key29:"什么也不用做",_key3:"按指定操作员的角色条件",_key30:"序",_key31:"类型",_key32:"表达式",_key33:"新建条件",_key34:"插入运算符",_key35:"操作",_key36:"删除",_key4:"按指定操作员的部门条件",_key5:"按SQL条件计算",_key6:"按SQL模板条件计算",_key7:"按开发者参数计算",_key8:"按Url条件计算",_key9:"按WebApi返回值"},nodedir:{_key1:"方向条件",_key2:"节点ID",_key3:"方向条件",_key4:"设置条件",_key5:"/src/WF/Comm/Dtl/DtlSearch.vue?EnName=TS.WF.Cond&RefPK=RefPKVal&ButsTableTop=检查条件正确性&ButsItem=&IsMove=true&OrderBy=Idx"}},datav_homeadmin:{_key1:"Admin统计",_key2:"、单组织、集团版",_key3:":4000+，附件、弹框、级联、定时、抄送.......",_key4:":508个，实体、单据、经典表单、开发者.......",_key5:":508个,左树右表、GL、GPN、流程.......",_key6:":12个，组织、流程树、表单树、数据源.......",_key7:"企业微信集成、钉钉集成.......",_key8:":13个模式，查询、实体、通用列表......."},datav_homeemp:{_key1:"我的主页",_key2:"待办流程分布",_key3:"待办流程分布",_key4:"单据信息",_key5:"统计信息"},dbinstall:{_key1:"检查安装环境",_key10:"】按钮。",_key11:"正在安装数据库，请稍后... 由于执行时间太长，浏览器会出现【此页面没有响应】,请点击【等待】按钮。",_key12:"安装成功",_key13:"微信",_key14:"需要帮助？",_key15:"自助服务文档：",_key16:"视频教程：",_key17:"数据库脚本下载：",_key18:"点击进入下载页面",_key19:"当前数据库安装类型,",_key2:"提示信息",_key20:"MySQL系列版本",_key21:"优炫",_key22:"DM达梦数据库",_key23:"人大金仓数据库R3",_key24:"人大金仓数据库R6",_key25:"瀚高数据库",_key26:"基于Oracle的南通8C",_key27:"基于MySQL的南通8C",_key28:"南通8A",_key29:"ccbpm的运行模式？",_key3:"安装即将进行，如下几个问题，需要确认：",_key30:"单机版",_key31:"集团版",_key32:"SAAS版",_key33:"接受ccbpm的GPL开源协议并执行安装",_key34:"什么是GPL开源协议?",_key35:"当前小版本号：",_key4:"1. 您必须遵守GPL开源协议，点击确定就表明您已经理解了GPL协议内容。",_key5:"2. 如果您需要商务评估，请",_key6:"联系我们",_key7:"3. 您配置的连接数据库的用户必须是管理员权限，因为系统会创建删除：表、视图、索引、主键、以及数据的权限。",_key8:"4. 由于执行时间太长，浏览器会出现【此页面没有响应】,请点击【",_key9:"等待"},designervsto:{gl_vstofrm:{_key1:"VSTO表单",_key10:"是否可用",_key11:"是",_key12:"否",_key13:"是",_key14:"否",_key15:"主表",_key16:"未判断",_key17:"新建元素",_key18:"VSTO设计器",_key19:"经典表单",_key2:"新建元素,VSTO设计器,单据设计,运行单据",_key20:"单据设计",_key21:"运行单据",_key22:"实体设计",_key23:"运行实体",_key3:"新建元素,VSTO设计器,实体设计,运行实体",_key4:"新建元素,VSTO设计器,预览,经典表单",_key5:"来源",_key6:"字段名",_key7:"中文名",_key8:"字段类型",_key9:"是否可见"},gpn_vstonewfield:{_key1:"新建从表字段",_key10:"字段名",_key11:"中文名",_key12:"金额",_key13:"字段名",_key14:"中文名",_key15:"日期时间",_key16:"字段名",_key17:"中文名",_key18:"日期",_key19:"字段名",_key2:"基本字段",_key20:"中文名",_key21:"开关",_key22:"字段名",_key23:"中文名",_key24:"枚举字段",_key25:"新建枚举字段",_key26:"输入字段ID",_key27:"字段ID",_key28:"英文字母或者下划线开头.",_key29:"枚举库维护",_key3:"文本字段",_key30:"外键字段",_key31:"新建外键字段",_key32:"输入字段ID",_key33:"字段ID",_key34:"英文字母或者下划线开头.",_key35:"外键库维护",_key36:"组件",_key37:"从表",_key38:"从表ID",_key39:"从表名称",_key4:"字段名",_key40:"我的从表",_key41:"主表:",_key42:"字段已经存在",_key43:"创建成功",_key44:"字段在表单已经存在",_key45:"字段在表单已经存在",_key46:"从表ID[",_key47:"]已存在",_key48:"字段在表单已经存在",_key49:`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `,_key5:"中文名",_key50:`
  #### 帮助
   - 整数类型数据.
  `,_key51:`
  #### 帮助
  - 数值类型数据.
  `,_key52:`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `,_key53:`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `,_key54:`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `,_key55:`
    #### 帮助
    - 填写格式:开关类型数据.
    `,_key56:`
  #### 帮助
  - 金额类型数据; 
  `,_key57:`
  #### 帮助
  - 时间类型数据.
  `,_key58:`
  #### 帮助
  - 日期类型数据; 
  `,_key59:`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `,_key6:"整数",_key7:"字段名",_key8:"中文名",_key9:"数值"}},flowdesigner:{components:{features:{_key1:"节点调整",_key2:"多选工具",_key3:"对齐工具",_key4:"最小可缩放到20%",_key5:"最大可缩放到1000%",_key6:"请输入数字",_key7:"请输入节点ID/节点名",_key8:"流程设计器操作说明"},flowtoolbar:{_key1:"数据源维护",_key10:"过程维护",_key11:"请配置正确的选项",_key12:"该按钮将要取消,元素在您拖拽之后自动保存.",_key13:"暂未实现",_key14:"检查流程",_key15:"二开",_key16:"当前流程为【专业模式】, 请在节点上点击右键，选择设计表单.",_key17:"检查正确性",_key18:"向导",_key19:"批量设置",_key2:"字典维护",_key20:"批量设置",_key21:"设计表单",_key22:"新模式",_key23:"保存",_key24:"AI流程",_key25:"系统管理",_key26:"设计报表",_key27:"【未知组件】",_key3:"查询维护",_key4:"枚举维护",_key5:"过程维护",_key6:"字典表维护",_key7:"数据源维护",_key8:"枚举库维护",_key9:"查询维护"},guide:{_key1:"URL调用接口",_key10:"当前操作员的指定流程的待办。",_key11:"当前工作人员的所有在途,",_key12:"当前操作员的指定流程的在途。在途定义：一个操作员的参与的流程，但是流程还没有完成，就叫在途。",_key13:"抄送来的工作，当前人员没有处理权限，但是可以查看。",_key14:"对完成或者未完成的流程进行查询。",_key15:"流程列车制造主流程发起",_key16:"，您可以把该URL 放入到自己的系统菜单里，或者列表里。",_key17:"该页面组件名叫：“工作处理器”，该处理器可以接受很多参数，可以向工作处理器里传入很多参数，格式与约定请参考说明书。",_key18:"工作待办",_key2:"ccbpm提供页面级的功能组件，这些功能组件在/WF/下面。",_key3:"比如：发起、待办、抄送、查询。",_key4:"这些功能可以以明文的方式传输调用。",_key5:"他的安全性是需要系统调用登录方法才可以，调用以上的URL。",_key6:"如何调用登录方法，请参考下面的API。",_key7:"菜单列表",_key8:"获得当前操作员的流程发起的列表，每个操作员的权限不同能发起的流程列表也不同。",_key9:"获得当前操作员的所有的待办列表，"},settings:{flowsettings:{_key1:"默认风格",_key10:"请输入单据编号格式",_key11:"连接线风格",_key12:"图标切换",_key13:"选择图标",_key2:"贝塞尔曲线",_key3:"无(不设草稿)",_key4:"保存到待办",_key5:"保存到草稿箱",_key6:"请输入流程名称",_key7:"请输入业务表",_key8:"请输入事件实体",_key9:"请输入标题生成规则"},nodesettings:{_key1:"接收人规则",_key10:"节点类型",_key11:"审核组件",_key12:"父子流程组件",_key13:"图标切换",_key14:"'请输入' + attr.Desc",_key15:"'请输入' + attr.Desc",_key16:"选择图标",_key17:"【未判断的类型】",_key18:"其他属性",_key2:"多人处理规则",_key3:"表单方案",_key4:"方向条件",_key5:"高级设置",_key6:"方向条件",_key7:"节点ID",_key8:"节点名称",_key9:"退回规则"}},x6graphmenu:{_key1:"新建节点",_key2:"新建路由节点",_key3:"新建抄送节点",_key4:"新建子流程节点",_key5:"新建标签"},x6nodecontextmenu:{_key1:"加载菜单失败，请联系管理员",_key10:"复制节点",_key11:"转向规则",_key12:"优先级",_key13:"删除节点",_key14:"节点属性",_key15:" - 节点属性",_key16:"表单方案",_key17:" - 表单方案",_key18:"设计表单",_key19:"绑定多表单",_key2:"未知",_key20:" - 绑定多表单",_key21:"表单权限",_key22:"经典表单",_key23:"嵌入式表单",_key24:"SDK表单",_key25:"表单方案为",_key26:",不能设置表单权限",_key27:" - 表单权限",_key28:"节点模式更新成功.",_key29:"审核 - ",_key3:" - 审核状态批量设置",_key30:"设置发起人",_key31:"设置接收人",_key32:"设置发起人",_key33:"设置接收人",_key34:"方向条件",_key35:"复制节点",_key36:"删除节点",_key37:"开始节点不允许删除",_key38:"编辑标签",_key39:"方向条件",_key4:" - 组件属性",_key40:"抄送属性",_key41:"节点属性",_key42:"节点属性",_key43:"复制节点",_key44:"删除节点",_key5:"更新成功: 审核组件 - ",_key6:"节点",_key7:"未知类型",_key8:"转向规则",_key9:" - 转向规则"},x6nodeselectmenu:{_key1:"新建节点",_key2:"新建路由节点",_key3:"新建抄送节点",_key4:"新建子流程节点",_key5:"(点右键)更多...",_key6:"流程设计器操作说明"}},config:{typedef:{_key1:"路由节点",_key10:"标签",_key11:"启用",_key12:"禁用",_key13:"只读",_key14:"批量设置",_key15:"帮助",_key16:"标签",_key2:"抄送节点",_key3:"子流程节点",_key4:"线性节点",_key5:"分流节点",_key6:"合流节点",_key7:"分合流节点",_key8:"同表单子线程",_key9:"异表单子线程"},x6config:{_key1:"启用",_key2:"禁用",_key3:"只读",_key4:"组件属性",_key5:"批量设置",_key6:"帮助"}},flowfd:{_key1:"流程属性",_key10:"草稿规则",_key11:"{'@0=无(不设草稿)@1=保存到待办@2=保存到草稿箱'}",_key12:"数据&表单",_key13:"流程数据存储表",_key14:"单据编号格式",_key15:"轨迹",_key16:"是否显示表单",_key17:"是否显示轨迹图",_key18:"是否显示时间轴",_key19:"是否显示时间表",_key2:"基本属性",_key20:"是否显示操作",_key21:"排序方式",_key22:"{'@0=按照时间先后顺序@1=倒序(新发生的在前面)'}",_key23:"基本配置",_key24:"时限规则",_key25:"执行成功.",_key3:"编号",_key4:"名称",_key5:"流程标记",_key6:"流程事件实体",_key7:"标题生成规则",_key8:"生成标题的节点",_key9:"可以独立启动否？(独立启动的流程可以显示在发起流程列表里)"},flowjijian:{_key1:"流程设计",_key10:"6.测试运行",_key11:"流程应用",_key12:"我的流程",_key13:"待办",_key14:"草稿",_key15:"在途",_key16:"已完成",_key17:"流程报表",_key18:"代码开发",_key19:"外挂二开",_key2:"流程设计",_key20:"视频教程",_key21:"2.表单设计",_key22:"2.表单设计",_key3:"编号",_key4:"流程设计",_key5:"1.设计流程",_key6:"2.接受人规则",_key7:"3.审核组件",_key8:"4.设计表单",_key9:"5.流程检查"},gl_batchflow:{_key1:"流程设计",_key10:"设置规则",_key11:"节点ID",_key12:"节点名称",_key13:"节点类型",_key14:"表单方案",_key15:"表单ID",_key16:"内置表单",_key17:"自由表单",_key18:"嵌入式表单",_key19:"SDK表单",_key2:"线性节点",_key20:"SL表单",_key21:"多表单",_key22:"动态表单树",_key23:"公文表单",_key24:"Excel表单",_key25:"Word表单",_key26:"傻瓜轨迹表单",_key27:"单表单(绑定独立表单)",_key28:"开发者表单",_key29:"智能SDK表单",_key3:"开始节点",_key30:"引用其它节点表单",_key31:"绑定高代码TS",_key32:"禁用(对多表单流程有效)",_key33:"设计表单",_key34:"帮助",_key35:"设置规则",_key36:"节点ID",_key37:"节点名称",_key38:"节点类型",_key39:"接收人规则",_key4:"开始节点分流",_key40:"部门/角色/人员/参数",_key41:"按角色智能计算",_key42:"仅按绑定的角色计算",_key43:"按绑定的人员计算",_key44:"主观选择-自由选择(海选)",_key45:"按绑定的角色与部门交集计算",_key46:"按指定节点的人员角色计算",_key47:"按绑定部门计算，该部门一人处理标识该工作结束(子线程)",_key48:"找本部门范围内的角色集合里面的人员",_key49:"找部门的领导(主管,负责人,Port_Dept.Leader)",_key5:"合流节点",_key50:"找部门的分管领导(Port_Dept.Specer)",_key51:"找指定节点的人员直属领导(主管,负责人,Port_Emp.Leader)",_key52:"按绑定的部门计算",_key53:"按指定的部门集合规则与绑定的角色交集计算",_key54:"按指定的角色集合规则与绑定的部门交集计算",_key55:"指定角色模式",_key56:"指定通讯录模式",_key57:"发送人上级部门的负责人",_key58:"发送人上级部门角色下的人员(需绑定角色)",_key59:"与开始节点处理人相同",_key6:"分流节点",_key60:"与上一节点处理人相同",_key61:"与指定节点处理人相同",_key62:"按设置的SQL获取接受人计算",_key63:"按SQL确定子线程接受人与数据源",_key64:"绑定字典(多参数)",_key65:"按照WebAPI计算",_key66:"直接上级",_key67:"直接上2级",_key68:"仅按绑定的角色计算",_key69:"固定范围选择-指能选择组中的人员",_key7:"分合流",_key70:"主观选择-固定范围选择",_key71:"主观选择-自定义人员选择器",_key72:"预先选择-自由选择(海选)",_key73:"预先选择-固定范围选择",_key74:"主表字段是人员编号",_key75:"从表里字段是人员编号",_key76:"字段是部门编号(按部门的领导计算)",_key77:"字段是角色编号(按角色智能计算)",_key78:"字段是角色编号(仅按角色计算)",_key79:"字段是权限组,DeliveryParas",_key8:"子流程",_key80:"由上一节点的明细表来决定子线程的接受人,DeliveryParas",_key81:"人员路由列表",_key82:"部门路由列表",_key83:"字段路由列表",_key84:"绑定的角色计算",_key85:"项目组计算-自由选择(海选)",_key86:"由FEE来决定",_key87:"测试运行",_key88:"设计表单",_key89:"设置",_key9:"帮助"},gl_flowcheckinfo:{_key1:"流程检查",_key10:"{'@警告=yellow'}",_key11:"信息",_key12:"{'@信息=green'}",_key13:"错误",_key14:"{'@错误=red'}",_key15:"帮助",_key16:`
        <div>
          <h2>说明：</h2>
          <p>1. 检测局限性：请注意，由于内外部环境的复杂性，我们的质检程序无法百分之百确保流程设计中不存在任何问题。</p>
          <p>2. 问题分级：质检程序将检测到的问题分为以下三个级别，以便您更好地理解和处理：</p>
          <ul>
            <li><strong style="color: green">信息</strong>：记录节点检测信息，不影响流程运转。</li>
            <li><strong style="color: #dada88">警告</strong>：较严重问题，根据实际情况进行调整，建议注意但不一定立即修改，不影响流程运转。</li>
            <li><strong style="color: red">错误</strong>：严重问题，必须<span style="color: red">立即修改</span>，否则可能影响流程运转。</li>
          </ul>
          <p>3. 错误处理：对于"错误"级别的问题，它们代表程序运行中的实际错误，必须立即进行修正以确保流程设计的准确性和有效性。</p>
          <p>4. 自动更正：CCBPM系统具备自动更正功能，能够识别并自动修复系统设置中的错误部分，减轻您的工作负担。</p>
          <p>5.数据表结构修复：此外，CCBPM还具备自动修复数据表结构的能力，确保数据的一致性和完整性，进一步提升流程设计的稳定性和可靠性。</p>
        </div>
      `,_key17:"CCBPMP流程设计检测报告",_key18:"测试运行",_key2:"帮助,测试运行",_key3:"测试运行",_key4:"节点ID",_key5:"节点名称",_key6:"检查内容",_key7:"信息",_key8:"状态",_key9:"警告"},hooks:{useprovider:{_key1:"出现错误，节点不存在"},usex6edge:{_key1:"连接线标签",_key2:"为获取到连接线信息，请重试",_key3:"复制方向条件"},usex6node:{_key1:"没有判断的node类型",_key2:"提示",_key3:"确定删除此节点吗? 此节点所有连接线也将被一并删除。"},usex6tag:{_key1:"请输入标签:"}},index:{_key1:"节点已不存在，请刷新页面",_key10:"未找到原始id，连线失败",_key11:"抄送节点只能被普通节点连接，不允许连接其他节点",_key12:"子流程只能被普通节点连接，不允许连接其他节点",_key13:"设计器初始化失败",_key14:"提示：此处可以输入连线标签",_key2:"请输入标签内容",_key3:"更新节点失败，请刷新页面",_key4:"更新节点失败，请刷新页面",_key5:"未知到达节点名",_key6:"初始化设计器失败",_key7:"当前节点类型不存在，请检查",_key8:"编辑条件",_key9:"未找到原始id，连线失败"},nodefd:{_key1:"节点属性",_key10:"已阅即完成?",_key11:"{'@0=禁用@1=启用@2=只读'}",_key12:"审核组件",_key13:"操作提示",_key14:"节点Icon",_key15:"节点类型",_key2:"基本配置",_key3:"节点ID",_key4:"名称",_key5:"谁执行它",_key6:"{'@0=操作员执行@1=机器执行@2=混合执行'}",_key7:"{'@0=上一步可以撤销@1=不能撤销@2=上一步与开始节点可以撤销@3=指定的节点可以撤销'}",_key8:"撤销规则",_key9:"对方已经打开就不能撤销"}},flowlogic:{gpn_impflow:{_key1:"流程导入",_key10:"请上传文件",_key11:"选择文件格式",_key12:"导入钉钉格式模板",_key13:"请上传文件",_key14:"创建成功",_key15:"创建成功",_key16:`
  #### 帮助指南

**上传模板并导入流程**

- 上传模板后，选择以下模式之一进行导入：

  ##### 选择模式说明

  1. **作为新流程导入（自动生成编号）**：
     - 系统将由ccbpm自动生成新的流程编号。

  2. **作为新流程导入（使用模板编号，若已存在则报错）**：
     - 使用流程模板中的流程编号。如果该编号已存在于系统中，系统将提示错误。

  3. **作为新流程导入（使用模板编号，若已存在则覆盖）**：
     - 使用流程模板中的流程编号。如果该编号已存在于系统中，系统将覆盖此流程。
  `,_key17:`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `,_key2:"流程导入",_key3:"导入本机模板",_key4:"请上传符合ccform表单格式的模式",_key5:"{'@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）'}",_key6:"XML格式",_key7:"JSON格式",_key8:"选择模式",_key9:"导入BPM2格式模板"},gpn_newflow:{_key1:"新建流程",_key10:"绑定单表单",_key11:"流程名称",_key12:"我的单表单流程",_key13:"选择表单",_key14:"绑定多表单",_key15:"流程名称",_key16:"我的多表单流程",_key17:"选择表单",_key18:"使用高代码",_key19:"绑定高代码",_key2:"内置表单模式",_key20:"流程名称",_key21:"我的高代码流程",_key22:"选择Entity实体",_key23:"使用AI创建",_key24:"使用AI创建",_key25:"使用AI创建,调用AI大模型创建流程.",_key26:"使用AI创建",_key27:"物联网流程模式(规划中)",_key28:"开发者表单",_key29:"流程名称",_key3:"极简模式",_key30:"物联网-开发者表单",_key31:"其他模式",_key32:"流程名称",_key33:"开发者表单-其他模式",_key34:"流程创建成功,模板编号:",_key35:"创建失败:",_key36:"流程创建成功,模板编号:",_key37:` 
  #### 帮助
  - 场景：张三把任务分配给N个人, N 个人都需要向张三汇报(也可以不汇报), N个人中间的任何人，都可以在继续分配给M个人，同样M也可以继续分配给Y个人。我们把这样的模式的流程称为任务树流程。
  - 根据分配任务的特征，被分配的人需要向上级汇报，可以查看下级的任务内容。
  
  `,_key38:"暂未开放",_key39:`
  #### 帮助
  - 借助Excel的功能实现的流程表单.
  - 使用vsto技术来实现, 对于客户安装的office版本于环境有一定的要求.
  - 需要借助插件.

  #### 应用场景
  1. 复杂的科学计算.
  1. 客户使用的表单已经是excel的模式成为了习惯.
  `,_key4:"流程名称",_key40:`
  ####  帮助
  - 每次新建一个单据之前, 要通过ccbpm的接口,根据模板编号生成一个WorkID作为该单据的主键.
  - 设计表单的主表的时候建议采用OID做为主键,可以是varchar(20), 用于存储表单的主键。
  - 从发起、待办、在途、已完成页面打开表单的时候.，系统传入 xxxx.htm?WorkID=xxx&FK_Node=xxxx 打开表单.
  - 我们把这样的模式称为 WorkID做主键的模式表单，因为该表单的主键生成是通过流程模板编号与当前用户信息生成的.

  ### 表单开发要求
  1. 接受WorkID=xxx传来的参数，用于提取表单数据,并渲染.
  2. 接受NodeID=xxx的参数，用于判断表单的元素只读、隐藏.
  2. 表单里必须有一个Save()的方法.
  1. 对于vue在表单的头部，尾部增加toolbar工具栏组件，WorkCheck审核组件.
  1. 对于html表单需要增加 toolbar,workcheck的标记，详细请参考demo.

  #### 如果您的业务系统与ccbpm是数据库合并的.
  1. 表单的主键设置 OID ，设置varchar(30) ,做主键.
  1. 打开流程属性让流程的业务表与该表单的表设置保持一致.
  1. 流程运转的时候，系统就会自动扩展该表的自动增加上，流程的系统自动字段.
  1. 比如: OID,WFState(状态),Title(流程标题),FlowEndNode(停留节点),Emps(参与人),FlowStarter(发起人),FlowStartRDT(发起日期) ....
  
  #### 如果两个数据库不是合并的.
  1. 可以通过OID,与流程引擎注册表 WF_GenerWorkFlow 关联查询获得流程运转信息.
  1. 可以通过事件把流程运转的信息写入到单据表里,比如:节点发送前事件,流程结束事件.

  #### 应用场景
  1. 应用于ccbpm的内置表单不能满足要求，需要自定义表单.
  1. 新建的单据.
  `,_key41:`
  ####  帮助
  - 单据的增删改查工作已经通过自己的系统完成了, 每个单据都有自己的主键(一般称为单据编号)
  - 开发者期望使用ccbpm把单据列表的一行记录(一个单据)使用流程流转起来.
  - 比如: 有一个新闻列表，每条新闻右侧有个审批按钮,启动对该新闻的发布审批流程.
  - 我们把这样的模式称为自定义主键模式表单，因为该表单的主键生成是通过自己的架构生成的.
  #### 主键参数
  - 打开一个单据页面的主键参数, 比如: /XXX/BuyBill.vue?DJBH=xxxxx
  - DJBH就是主键参数.
  - 定义：打开单据表单的主键ID的参数名，就称为主键参数.
  #### 发起流程调用
  - 当发起流程的时候，开发者需要把主键参数传入到工作流处理器. /WF/MyFlow.vue?FK_Flow=001&DJBH=xxxx 
  - ccbpm就会转到您的自定义的url页面，比如: /XXX/BuyBill.vue?DJBH=xxxxx&WorkID=xxx&FK_Node=111&UserNo=xxx&Token=xxx
  - 打开您的单据.
  #### 待办调用
  - 不需要开发者处理，系统就会自动的把主键参数传递给您.

  ### 表单开发要求
  1. 接受NodeID=xxx的参数，用于判断表单的元素只读、隐藏.
  1. 表单里必须有一个Save()的方法.
  1. 对于vue在表单的头部，尾部增加toolbar工具栏组件，WorkCheck审核组件.
  1. 对于html表单需要增加 toolbar,workcheck的标记，详细请参考demo.

  #### 应用场景
  - 历史表单改造起来成本太高,可以保持数据结构的不变化,而使用上ccbpm.
  - 

  `,_key42:`
       
  #### 帮助
   - 该模式是使用TSEntity编码的模式实现表单的控制.
   - 首先写一个子类从基类上集成下来.
   #### 流程
    

   `,_key43:`       
  #### 帮助
   - 专业模式就是任何节点的表单方案都可单独定制和设计，它适应于更复杂的环境配置。
   - 该模式的表单定义是自由的，每个节点上都可以定义不同的表单方案。
   - 每个节点上都可以灵活定义个性化的表单，而不需要统一管理。
   #### 表单图例
   ![输入图片说明](./resource/WF/Admin/Img/ZhuanYeBiaoDan_1.png "表单设计")
   ![输入图片说明](./resource/WF/Admin/Img/ZhuanYeBiaoDan_2.png "表单设计")

   `,_key44:`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYH6pM5dn
   - 极简模式是采用经典表单+审核组件实现流程审核的一种模式。
   - 开始节点填写申请，以后的节点都是审批，我们把这样的模式称为极简模式。
   - 在极简模式下，每个节点右键上有一个审核组件状态（启用，禁用，只读）。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/JiJian.jpg "极简模式.png")
        
  `,_key45:`
  #### 帮助
   - 累加表单模式是经典表单模式的一种，它是在每个节点上都设置自己的表单。
   - 流程在运动的过程中，把所有经过的表单都串联起来组成一个完整的表单。
   - 累加表单容易理解与设计，一般在开始节点上设置申请单的内容，在其他节点上设置审核分组表单就可以完成审核的需求场景。
  `,_key46:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/kaifaze.png "屏幕截图.png") 
`,_key47:`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYyuEwsm1
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/Frms.jpg "屏幕截图.png")    
  `,_key48:`
  #### 帮助  
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/Frms.jpg "屏幕截图.png")    
  `,_key49:`
  #### 帮助
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
  #### 图例 -1
  ![输入图片说明](./resource/WF/Admin/Img/Tree1.png "屏幕截图.png") 
  #### 图例 -2
  ![输入图片说明](./resource/WF/Admin/Img/Tree.png "屏幕截图.png") 

  `,_key5:"我的极简流程",_key50:`
  #### 帮助
   - SDK表单就是ccbpm把界面的展现完全交给了开发人员处理,开发人员只要设计一个表单,增加一个发送按钮,调用ccbpm的发送API就可以完成
   - 表单的渲染，都是由开发人员完成，对流程的操作调用不同的接口即可。
   - 这种模式适应于比较复杂的表单但是ccform又满足不了用户的要求的情况下使用sdk表单。
   - 关于该表单的调用接口可以参考：流程属性\\开发接口。
  ![输入图片说明](./resource/WF/Admin/Img/SDKFrm.png "屏幕截图.png")     
   `,_key51:`
  #### 帮助
   - 您可以定义一个页面，绑定到该节点上. 
   - 该页面里面有一个Save() 的 function ，当用户点击框架外面的工具栏上的【保存】按钮或者【发送】按钮，就会触发这个函数。
   - 您需要在Save()的function里完成数据完整性效验与数据保存。
   - 如果保存成功就return true, 保存失败就return false. 比如:当用户执行发送的时候，首先执行保存，保存成功后在执行发送，保存失败后，就阻止发送。
   - 您输入的Url可以有参数，但是系统会把所有的参数附件到该url后面。
   - 例如:/SDKFlowDemo/QingJia/SDKQianRuFangShiForm.htm 。
   - 比如:您配置的url为 http://xxxx:222:/abc.htm 系统实际的Url为 http://xxxx:222:/abc.htm?FK_Flow=xxx&FK_Node=xxx&WorkID=xxx&UserNo=xxx&Token=xxx
   - 系统会把当前流程环境中的变量与参数都传递到您的自定义页面上来，您可以根据这些参数来展示，保存数据，控制数据只读，可编辑。
   - 如果使用绝对路径可以使用ccbpm的全局变量@SDKFromServHost ，比如: @SDKFromServHost/MyFile.htm

  #### 样例1
  ![输入图片说明](./resource/WF/Admin/Img/SelfFrm.png "屏幕截图.png")    

  #### 样例2
  ![输入图片说明](./resource/WF/Admin/Img/SDKFrm.png "屏幕截图.png")  
  `,_key52:`
  #### 帮助
   - 视频教程: 
   - 一个节点挂一个TS实体，我们称为高代码流程。
   - 表单的权限控制: 一个节点挂接一个Entity有权限控制，控制整体表单只读、可见、可编辑(暂不支持)，可控制每个表单元素的状态特征。
  #### 图例
  `,_key53:`
  #### 帮助  
   
  `,_key6:"专业模式",_key7:"流程名称",_key8:"我的专业流程",_key9:"绑定表单模式"},gpn_newflowofsaas:{_key1:"新建流程",_key10:"绑定单表单",_key11:"流程名称",_key12:"我的单表单流程",_key13:"选择表单",_key14:"绑定多表单",_key15:"流程名称",_key16:"我的多表单流程",_key17:"选择表单",_key18:"使用AI创建",_key19:"使用AI创建",_key2:"内置表单模式",_key20:"使用AI创建,调用AI大模型创建流程.",_key21:"使用AI创建",_key22:"流程创建成功,模板编号:",_key23:"创建失败:",_key24:"流程创建成功,模板编号:",_key25:` 
  #### 帮助
  - 场景：张三把任务分配给N个人, N 个人都需要向张三汇报(也可以不汇报), N个人中间的任何人，都可以在继续分配给M个人，同样M也可以继续分配给Y个人。我们把这样的模式的流程称为任务树流程。
  - 根据分配任务的特征，被分配的人需要向上级汇报，可以查看下级的任务内容。
  
  `,_key26:"暂未开放",_key27:`
  #### 帮助
  - 借助Excel的功能实现的流程表单.
  - 使用vsto技术来实现, 对于客户安装的office版本于环境有一定的要求.
  - 需要借助插件.

  #### 应用场景
  1. 复杂的科学计算.
  1. 客户使用的表单已经是excel的模式成为了习惯.
  `,_key28:`
  ####  帮助
  - 每次新建一个单据之前, 要通过ccbpm的接口,根据模板编号生成一个WorkID作为该单据的主键.
  - 设计表单的主表的时候建议采用OID做为主键,可以是varchar(20), 用于存储表单的主键。
  - 从发起、待办、在途、已完成页面打开表单的时候.，系统传入 xxxx.htm?WorkID=xxx&FK_Node=xxxx 打开表单.
  - 我们把这样的模式称为 WorkID做主键的模式表单，因为该表单的主键生成是通过流程模板编号与当前用户信息生成的.

  ### 表单开发要求
  1. 接受WorkID=xxx传来的参数，用于提取表单数据,并渲染.
  2. 接受NodeID=xxx的参数，用于判断表单的元素只读、隐藏.
  2. 表单里必须有一个Save()的方法.
  1. 对于vue在表单的头部，尾部增加toolbar工具栏组件，WorkCheck审核组件.
  1. 对于html表单需要增加 toolbar,workcheck的标记，详细请参考demo.

  #### 如果您的业务系统与ccbpm是数据库合并的.
  1. 表单的主键设置 OID ，设置varchar(30) ,做主键.
  1. 打开流程属性让流程的业务表与该表单的表设置保持一致.
  1. 流程运转的时候，系统就会自动扩展该表的自动增加上，流程的系统自动字段.
  1. 比如: OID,WFState(状态),Title(流程标题),FlowEndNode(停留节点),Emps(参与人),FlowStarter(发起人),FlowStartRDT(发起日期) ....
  
  #### 如果两个数据库不是合并的.
  1. 可以通过OID,与流程引擎注册表 WF_GenerWorkFlow 关联查询获得流程运转信息.
  1. 可以通过事件把流程运转的信息写入到单据表里,比如:节点发送前事件,流程结束事件.

  #### 应用场景
  1. 应用于ccbpm的内置表单不能满足要求，需要自定义表单.
  1. 新建的单据.
  `,_key29:`
  ####  帮助
  - 单据的增删改查工作已经通过自己的系统完成了, 每个单据都有自己的主键(一般称为单据编号)
  - 开发者期望使用ccbpm把单据列表的一行记录(一个单据)使用流程流转起来.
  - 比如: 有一个新闻列表，每条新闻右侧有个审批按钮,启动对该新闻的发布审批流程.
  - 我们把这样的模式称为自定义主键模式表单，因为该表单的主键生成是通过自己的架构生成的.
  #### 主键参数
  - 打开一个单据页面的主键参数, 比如: /XXX/BuyBill.vue?DJBH=xxxxx
  - DJBH就是主键参数.
  - 定义：打开单据表单的主键ID的参数名，就称为主键参数.
  #### 发起流程调用
  - 当发起流程的时候，开发者需要把主键参数传入到工作流处理器. /WF/MyFlow.vue?FK_Flow=001&DJBH=xxxx 
  - ccbpm就会转到您的自定义的url页面，比如: /XXX/BuyBill.vue?DJBH=xxxxx&WorkID=xxx&FK_Node=111&UserNo=xxx&Token=xxx
  - 打开您的单据.
  #### 待办调用
  - 不需要开发者处理，系统就会自动的把主键参数传递给您.

  ### 表单开发要求
  1. 接受NodeID=xxx的参数，用于判断表单的元素只读、隐藏.
  1. 表单里必须有一个Save()的方法.
  1. 对于vue在表单的头部，尾部增加toolbar工具栏组件，WorkCheck审核组件.
  1. 对于html表单需要增加 toolbar,workcheck的标记，详细请参考demo.

  #### 应用场景
  - 历史表单改造起来成本太高,可以保持数据结构的不变化,而使用上ccbpm.
  - 

  `,_key3:"极简模式",_key30:`
       
  #### 帮助
   - 该模式是使用TSEntity编码的模式实现表单的控制.
   - 首先写一个子类从基类上集成下来.
   #### 流程
    

   `,_key31:`       
  #### 帮助
   - 专业模式就是任何节点的表单方案都可单独定制和设计，它适应于更复杂的环境配置。
   - 该模式的表单定义是自由的，每个节点上都可以定义不同的表单方案。
   - 每个节点上都可以灵活定义个性化的表单，而不需要统一管理。
   #### 表单图例
   ![输入图片说明](./resource/WF/Admin/Img/ZhuanYeBiaoDan_1.png "表单设计")
   ![输入图片说明](./resource/WF/Admin/Img/ZhuanYeBiaoDan_2.png "表单设计")

   `,_key32:`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYH6pM5dn
   - 极简模式是采用经典表单+审核组件实现流程审核的一种模式。
   - 开始节点填写申请，以后的节点都是审批，我们把这样的模式称为极简模式。
   - 在极简模式下，每个节点右键上有一个审核组件状态（启用，禁用，只读）。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/JiJian.jpg "极简模式.png")
        
  `,_key33:`
  #### 帮助
   - 累加表单模式是经典表单模式的一种，它是在每个节点上都设置自己的表单。
   - 流程在运动的过程中，把所有经过的表单都串联起来组成一个完整的表单。
   - 累加表单容易理解与设计，一般在开始节点上设置申请单的内容，在其他节点上设置审核分组表单就可以完成审核的需求场景。
  `,_key34:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/kaifaze.png "屏幕截图.png") 
`,_key35:`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYyuEwsm1
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/Frms.jpg "屏幕截图.png")    
  `,_key36:`
  #### 帮助  
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
  #### 图例
  ![输入图片说明](./resource/WF/Admin/Img/Frms.jpg "屏幕截图.png")    
  `,_key37:`
  #### 帮助
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
  #### 图例 -1
  ![输入图片说明](./resource/WF/Admin/Img/Tree1.png "屏幕截图.png") 
  #### 图例 -2
  ![输入图片说明](./resource/WF/Admin/Img/Tree.png "屏幕截图.png") 

  `,_key38:`
  #### 帮助
   - SDK表单就是ccbpm把界面的展现完全交给了开发人员处理,开发人员只要设计一个表单,增加一个发送按钮,调用ccbpm的发送API就可以完成
   - 表单的渲染，都是由开发人员完成，对流程的操作调用不同的接口即可。
   - 这种模式适应于比较复杂的表单但是ccform又满足不了用户的要求的情况下使用sdk表单。
   - 关于该表单的调用接口可以参考：流程属性\\开发接口。
  ![输入图片说明](./resource/WF/Admin/Img/SDKFrm.png "屏幕截图.png")     
   `,_key39:`
  #### 帮助
   - 您可以定义一个页面，绑定到该节点上. 
   - 该页面里面有一个Save() 的 function ，当用户点击框架外面的工具栏上的【保存】按钮或者【发送】按钮，就会触发这个函数。
   - 您需要在Save()的function里完成数据完整性效验与数据保存。
   - 如果保存成功就return true, 保存失败就return false. 比如:当用户执行发送的时候，首先执行保存，保存成功后在执行发送，保存失败后，就阻止发送。
   - 您输入的Url可以有参数，但是系统会把所有的参数附件到该url后面。
   - 例如:/SDKFlowDemo/QingJia/SDKQianRuFangShiForm.htm 。
   - 比如:您配置的url为 http://xxxx:222:/abc.htm 系统实际的Url为 http://xxxx:222:/abc.htm?FK_Flow=xxx&FK_Node=xxx&WorkID=xxx&UserNo=xxx&Token=xxx
   - 系统会把当前流程环境中的变量与参数都传递到您的自定义页面上来，您可以根据这些参数来展示，保存数据，控制数据只读，可编辑。
   - 如果使用绝对路径可以使用ccbpm的全局变量@SDKFromServHost ，比如: @SDKFromServHost/MyFile.htm

  #### 样例1
  ![输入图片说明](./resource/WF/Admin/Img/SelfFrm.png "屏幕截图.png")    

  #### 样例2
  ![输入图片说明](./resource/WF/Admin/Img/SDKFrm.png "屏幕截图.png")  
  `,_key4:"流程名称",_key5:"我的极简流程",_key6:"专业模式",_key7:"流程名称",_key8:"我的专业流程",_key9:"绑定表单模式"},shareflow:{floworg:{_key1:"组织流程对应",_key2:"组织"},gpe_flowsharesln:{_key1:"流程共享方案",_key2:"流程共享方案",_key3:"不共享",_key4:"共享给所有组织",_key5:"共享给指定的组织",_key6:`
  #### 说明
   - 不共享
  `,_key7:`
  #### 帮助
   - 所有的组织都可以使用.
  `,_key8:`
  #### 帮助
   - 共享给选中的组织.
   - 流程共享后 被共享组织 登录可以发起此流程.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/FrmLogic/ShareFlow/Img/FlowShareSln.png "屏幕截图.png")
  `}},systemsetting:{_key1:"系统管理",_key10:"服务监控",_key2:"账号",_key3:"基本",_key4:"工具箱",_key5:"规划中",_key6:"在线人员",_key7:"服务监控",_key8:"缓存监控",_key9:"缓存列表"}},foolformdesigner:{api:{frmapi:{_key1:"费",_key10:"率",_key11:"个",_key12:"台",_key13:"张",_key14:"重",_key15:"否",_key16:"公里",_key17:"请输入公里数",_key18:"周岁",_key19:"请输入年龄",_key2:"金额",_key20:"码",_key3:"额",_key4:"日期",_key5:"时间",_key6:"长",_key7:"宽",_key8:"高",_key9:"公斤"},fromapi:{_key1:"此组件已删除: msg - ",_key2:"扩展类已删除: msg - ",_key3:"费",_key4:"时间",_key5:"日期",_key6:"长度",_key7:"身高"}},components:{design:{attrsidebar:{_key1:"组件设置",_key2:"请选择一个组件",_key3:"表单设置"},checkfrm:{_key1:"信息:",_key2:"警告:",_key3:"错误:",_key4:"提示:"},designbody:{_key1:"入库中..",_key2:"没有该组件的创建方法，请检查!",_key3:"入库中..",_key4:"当前id已存在，id不可重复！",_key5:"前端出现异常，插入索引失效，请重试",_key6:"新建字段分组1",_key7:"目录1",_key8:"未能获取到id序列",_key9:"请从左侧拖动组件到此处"},designtoolbar:{_key1:"单据设计",_key10:"遇到问题？",_key11:"联系技术支持",_key12:"打开设计",_key13:"取消",_key14:"问卷",_key15:"章节表单",_key16:"VSTO表单Excel",_key17:"VSTO表单Word",_key18:"安装VSTO表单设计器",_key19:"暂不开放.",_key2:"实体设计",_key20:"表单预览",_key21:"AI表单",_key22:"AI表单",_key23:"代码生成器",_key24:"代码生成器",_key25:"属性",_key26:"导入导出",_key27:"请输入表单名称",_key28:"请输入表单ID",_key29:"表单[",_key3:"Word设计器",_key30:"]，编号[",_key31:"]已经存在",_key32:"刷新表单",_key33:"检查表单",_key34:"单据设计",_key35:"运行",_key36:"实体设计",_key37:"运行",_key38:"实体设计",_key39:"问卷",_key4:"Excel设计器",_key40:"运行",_key41:"实体设计",_key42:"运行",_key43:"VSTO设计器Excel",_key44:"VSTO设计器Word",_key45:"刷新",_key46:"AI表单",_key47:"代码生成器",_key48:"属性",_key49:"导入导出",_key5:"提示",_key50:"复制表单",_key51:"预览",_key52:"检查表单",_key53:"枚举库",_key54:"配色",_key55:"数据源",_key56:"管理",_key57:"切换",_key58:"切换",_key6:"当前现象说明：",_key7:"▸ 如果点击「继续」后没有反应 → 确认未安装插件",_key8:"▸ 如果已安装仍无反应 → 请检查是否安装了OFFICE办公软件（Word、Excel）",_key9:"立即下载插件"}},helper:{selecthelper:{_key1:"缺少链接",_key10:"快捷设置",_key11:"高级设置",_key12:"删除",_key2:"缺少参数",_key3:"此组件不可进行删除",_key4:"此分组存在字段，不可删除",_key5:"删除成功",_key6:"没有找到父容器，删除失败",_key7:"没有找到此子节点",_key8:"删除成功",_key9:"拖动"},spanhelper:{_key1:"整行",_key2:"整行"}},prompt:{prompt:{_key1:"出现错误，无法找到类型",_key10:"简拼",_key11:"枚举/外键",_key12:"创建并继续",_key13:"创建并关闭",_key2:"请正确输入名称",_key3:"请正确输入ID",_key4:"从表",_key5:"字段中文名.",_key6:"字段英文名,自动生成拼音后可修改.",_key7:"创建",_key8:"请选择输入框类型",_key9:"全拼"}},settings:{form:{index:{_key1:"为了您的体验，建议不要设置800px以下宽度",_key10:"自动ID",_key11:"标签对齐",_key12:"表单宽度",_key13:"自适应宽度",_key14:"图标切换",_key15:"选择图标",_key16:"4列",_key17:"6列",_key18:"左边",_key19:"顶部",_key2:"表单编号",_key20:"开启",_key21:"关闭",_key22:"开启",_key23:"关闭",_key24:"靠左",_key25:"靠右",_key26:"开启",_key27:"关闭",_key3:"表单名称",_key4:"数据源",_key5:"存储表",_key6:"表单图标",_key7:"表单列数",_key8:"标签位置",_key9:"显示隐藏字段"}},widgets:{"appendix-widgets":{field:{_key1:"组件ID",_key2:"组件名",_key3:"格式要求",_key4:"允许上传",_key5:"允许下载",_key6:"是否可见",_key7:"标签栅格",_key8:"控件栅格"},image:{_key1:"组件ID",_key2:"组件名",_key3:"是否可见",_key4:"标签栅格",_key5:"控件栅格"},office:{_key1:"组件ID",_key2:"组件名",_key3:"是否可见",_key4:"标签栅格",_key5:"控件栅格"},table:{_key1:"普通附件",_key10:"允许下载",_key2:"图片附件",_key3:"附件ID",_key4:"分组ID",_key5:"控件ID",_key6:"组件名",_key7:"格式要求",_key8:"附件类型",_key9:"允许上传"},write:{_key1:"组件ID",_key2:"组件名",_key3:"是否可见",_key4:"标签栅格",_key5:"控件栅格"}},"container-widgets":{groupdir:{_key1:"组件ID",_key2:"组件名"},groupfield:{_key1:"组件ID",_key2:"组件名",_key3:"手机端折叠"}},"customize-widgets":{field:{_key1:"禁用",_key2:"启用",_key3:"只读",_key4:"组件ID",_key5:"组件名",_key6:"组件状态",_key7:"组件状态",_key8:"标签栅格",_key9:"控件栅格"}},"input-widgets":{date:{_key1:"组件ID",_key10:"标签栅格",_key11:"控件栅格",_key2:"组件名",_key3:"后置提示",_key4:"输入后置内容",_key5:"日期格式",_key6:"是否可见",_key7:"清空按钮",_key8:"是否只读",_key9:"是否必填"},enums:{_key1:"组件ID",_key10:"选项布局",_key11:"控件类型",_key12:"标签栅格",_key13:"控件栅格",_key14:"编辑",_key15:"横向",_key16:"竖向",_key17:"下拉",_key18:"复选",_key19:"单选",_key2:"外键值",_key3:"枚举key",_key4:"组件名",_key5:"启用文字",_key6:"禁用文字",_key7:"是否可见",_key8:"是否只读",_key9:"是否必填"},number:{_key1:"组件ID",_key10:"是否只读",_key11:"是否必填",_key12:"标签栅格",_key13:"控件栅格",_key2:"组件名",_key3:"字段提示",_key4:"请输入提示",_key5:"后置提示",_key6:"输入后置内容",_key7:"是否可见",_key8:"清空按钮",_key9:"数字按钮"},text:{_key1:"文本框",_key10:"输入后置内容",_key11:"文本类型",_key12:"前置图标",_key13:"UI高度",_key14:"输入UI高度",_key15:"超长文本",_key16:"是否可见",_key17:"清空按钮",_key18:"是否只读",_key19:"是否必填",_key2:"密码框",_key20:"标签栅格",_key21:"控件栅格",_key22:"图标切换",_key23:"选择图标",_key3:"大块文本",_key4:"富文本",_key5:"组件ID",_key6:"组件名",_key7:"字段提示",_key8:"请输入提示",_key9:"后置提示"}},"slave-table-widgets":{slavetable:{_key1:"分组id",_key10:"启用多附件",_key11:"列表格式",_key12:"自定义url",_key13:"是",_key14:"否",_key15:"是",_key16:"否",_key17:"是",_key18:"否",_key19:"是",_key2:"从表id",_key20:"否",_key21:"是",_key22:"否",_key23:"是",_key24:"否",_key25:"表格",_key26:"卡片",_key3:"组件名",_key4:"存储表",_key5:"是否可见",_key6:"是否只读",_key7:"允许更新",_key8:"允许插入行",_key9:"允许删除行"}},"universal-widgets":{comm:{_key1:"组件ID",_key2:"组件名",_key3:"是否可见",_key4:"标签栅格",_key5:"控件栅格"}}}},widgets:{"appendix-components":{appendixfield:{_key1:"请点击【字段附件】执行上传"},appendiximage:{_key1:"选择了文件"},appendixoffice:{_key1:"公文组件"},appendixtable:{_key1:"选择了文件",_key2:"word图标",_key3:"pdf图标",_key4:"序",_key5:"文件名",_key6:"上传文件",_key7:"上传时间",_key8:"上传人",_key9:"操作"},appendixwrite:{_key1:"写字板组件"}},appendixcomponent:{_key1:"组件ID",_key2:"组件名"},basiccomponent:{_key1:"组件ID",_key2:"组件名"},"basis-components":{basisinputenums:{_key1:"未知类型"}},commcomponent:{_key1:"组件ID",_key2:"组件名"},"container-components":{containergroupbar:{_key1:"数据异常，请刷新页面",_key10:"创建外键/枚举字段",_key11:"创建字段模板",_key12:"入库中..",_key13:"没有创建此组件的方法，请检查",_key14:"入库中..",_key15:"没有找到父容器",_key16:"当前id已存在，id不可重复！",_key17:"前端出现异常，插入索引失效，请重试",_key18:"请您在字段分组内创建组件",_key2:"数据异常，请刷新页面",_key3:"未配置解析实体GPN或开发中",_key4:"没有找到父容器",_key5:"新增自定义组件",_key6:"添加枚举类型字段",_key7:"添加附件",_key8:"自定义控件",_key9:"添加组件"}},"customize-components":{customizeext:{_key1:"扩展控件"},customizegroup:{_key1:"自定义分组"}},"slave-components":{slavetable:{_key1:"AI创建",_key2:"字段附件",_key3:"外键",_key4:"枚举",_key5:"插入列",_key6:"自定义控件",_key7:"扩展控件",_key8:"新增"}},"universal-components":{universalbutton:{_key1:"按钮"},universalhtml:{_key1:"没有找到此文本块"},universalidname:{_key1:"姓名"},universalidnumber:{_key1:"身份证号"},universalidupload:{_key1:"地址",_key2:"上传身份证"},universallink:{_key1:"链接跳转"},universalmap:{_key1:"地图组件"}}}},dto:{entities:{_key1:"查询条件不匹配"},httphandler:{_key1:"只有表单可以调用此方法"}},gpn_aiflow:{_key1:"AI流程",_key10:"请点击帮助参考如何输入提示词?",_key11:"根据文件生成表单",_key12:"请上传Excel,word,图片文件.",_key13:"提示词参考",_key14:"用车审批流程",_key15:"提示词",_key16:"请点击帮助参考如何输入提示词?",_key17:"选择字段",_key18:"请假流程",_key19:"请输入流程要求",_key2:"AI流程",_key20:"请点击帮助参考如何输入提示词?",_key21:"表单要求",_key22:"表单要求",_key23:"请点击帮助参考如何输入提示词?",_key24:"收文流程",_key25:"提示词",_key26:"请点击帮助参考如何输入提示词?",_key27:"选择字段",_key28:"开发中.",_key29:`
    我要做一个车辆申请流程，如
    员工审批路线： 填写申请、部门审批、办公室审批、反馈给申请人.
    `,_key3:"我要创建一个请假流程 包括但不限于：填写申请单，部门审批，人力资源审批等节点。",_key30:`
    我要做一个员工入职流程。
    `,_key31:`
    请假流程，流程节点包括，填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
    `,_key32:`
    请假表单内容包括，请假日期从，到，请假天数，请假原因，请假类型等内容。
   `,_key33:`
#### 帮助
- 请填写提示词，AI将会根据提示词，自动生成流程和表单内容.
- 例如：我要创建一个请假流程 包括但不限于：填写申请单、部门审批、人力资源审批等节点。
- 例如：创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数、请假原因。
- 例如：我要做一个车辆申请流程，如员工审批路线：填写申请、部门审批、办公室审批、反馈给申请人等。
- 例如：创建车辆表单，包括但不限于如下字段：车辆类型、使用时间、使用事由、申请人等内容.
- 例如：我要创建一个收文流程，流程节点包括：填写申请单、部门审批、办公室审批、反馈给申请人等，请补齐。
- 例如：创建收文表单，包括但不限于如下字段：收文日期、收文单位、收文标题、收文内容等内容.
- 例如：我要创建一个员工入职流程，流程节点包括：填写申请单、部门审批、人力资源审批、反馈给申请人等，请补齐。
- 例如：创建员工入职表单，包括但不限于如下字段：姓名、性别、年龄、入职日期、部门等内容.
`,_key34:`
#### 帮助
  - 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
  `,_key35:`
#### 帮助
- 系统根据提示词，生成如下字段.
#### 数据存储
- int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
- 创建一个int类型的字段，用于存储枚举的数据.
  `,_key4:"输入提示词",_key5:"提示词",_key6:"请点击帮助参考如何输入提示词?",_key7:"创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数请假原因。",_key8:"输入表单要求",_key9:"提示词"},gpn_aiflowcheck:{_key1:"AI流程检查",_key2:"AI流程检查",_key3:"接受人规则",_key4:"内容输出",_key5:`
    #### 说明
    - 接收人规则是指，谁可以处理指定节点的工作.
    - ccbpm提供了30多种接收人规则,是应用不同的场景,比如:绑定接收人，绑定部门，绑定岗位等.
    - AI可以帮助我们把每个节点的接收人规则给与最大的匹配与建议.
    `,_key6:`
    #### 说明
    - 接收人规则是指，谁可以处理指定节点的工作.
    - ccbpm提供了30多种接收人规则,是应用不同的场景,比如:绑定接收人，绑定部门，绑定岗位等.
    - AI可以帮助我们把每个节点的接收人规则给与最大的匹配与建议.
    `},gpn_aiflownew:{_key1:"AI流程",_key10:"请点击帮助参考如何输入提示词?",_key11:"根据文件生成流程",_key12:"请上传Excel,word,图片文件.",_key13:"提示词参考",_key14:"用车审批流程",_key15:"提示词",_key16:"请点击帮助参考如何输入提示词?",_key17:"选择字段",_key18:"请假流程",_key19:"请输入流程要求",_key2:"AI流程",_key20:"请点击帮助参考如何输入提示词?",_key21:"表单要求",_key22:"表单要求",_key23:"请点击帮助参考如何输入提示词?",_key24:"收文流程",_key25:"提示词",_key26:"请点击帮助参考如何输入提示词?",_key27:"选择字段",_key28:"开发中.",_key29:`
    我要做一个车辆申请流程，如
    员工审批路线： 填写申请、部门审批、办公室审批、反馈给申请人.
    `,_key3:"我要创建一个请假流程 包括但不限于：填写申请单、部门审批、人力资源审批等节点。",_key30:`
    我要做一个员工入职流程。
    `,_key31:`
    请假流程，流程节点包括，填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
    `,_key32:`
    请假表单内容包括，请假日期从，到，请假天数，请假原因，请假类型等内容。
   `,_key33:`
#### 帮助
- 请填写提示词，AI将会根据提示词，自动生成流程和表单内容.
- 例如：我要创建一个请假流程 包括但不限于：填写申请单、部门审批、人力资源审批等节点。
- 例如：创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数、请假原因。
- 例如：我要做一个车辆申请流程，如员工审批路线：填写申请、部门审批、办公室审批、反馈给申请人等。
- 例如：创建车辆表单，包括但不限于如下字段：车辆类型、使用时间、使用事由、申请人等内容.
- 例如：我要创建一个收文流程，流程节点包括：填写申请单、部门审批、办公室审批、反馈给申请人等，请补齐。
- 例如：创建收文表单，包括但不限于如下字段：收文日期、收文单位、收文标题、收文内容等内容.
- 例如：我要创建一个员工入职流程，流程节点包括：填写申请单、部门审批、人力资源审批、反馈给申请人等，请补齐。
- 例如：创建员工入职表单，包括但不限于如下字段：姓名、性别、年龄、入职日期、部门等内容.
`,_key34:`
#### 帮助
- 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
`,_key35:`
#### 帮助
- 系统根据提示词，生成如下字段.
#### 数据存储
- int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
- 创建一个int类型的字段，用于存储枚举的数据.
`,_key4:"输入提示词",_key5:"提示词",_key6:"请点击帮助参考如何输入提示词?",_key7:"创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数、请假原因。",_key8:"输入表单要求",_key9:"提示词"},main:{_key1:"警告",_key2:"确定",_key3:"取消",_key4:"缺少参数，请正确输入",_key5:"缺少表单必要参数，请检查"},props:{form:{formcomponents:{_key1:"基础字段",_key10:"时间范围",_key11:"单选占位",_key12:"下拉占位",_key13:"开关",_key14:"单选",_key15:"多选",_key16:"枚举下拉",_key17:"外键下拉",_key18:"字段控件",_key19:"组合字段",_key2:"文字",_key20:"实体单据引用",_key21:"Pop弹窗",_key22:"Pop弹窗",_key23:"文本框补全",_key24:"文本框自动完成",_key25:"分组",_key26:"字段分组",_key27:"目录",_key28:"附件/从表",_key29:"从表(子表)",_key3:"大块文字",_key30:"从表组件",_key31:"字段附件",_key32:"字段附件",_key33:"表格附件",_key34:"表格附件",_key35:"图片",_key36:"图片附件",_key37:"写字板",_key38:"写字板附件",_key39:"自定义组件",_key4:"整数",_key40:"分组类控件",_key41:"同期字段",_key42:"大块说明",_key5:"数值",_key6:"金额",_key7:"日期",_key8:"日期时间",_key9:"日期范围"}},"type-map":{formtypemap:{_key1:"字段String属性",_key10:"评论组件",_key11:"签批组件",_key12:"证件字段属性",_key13:"图片附件",_key14:"装饰类图片属性",_key15:"字段String超连接",_key16:"手写签名版",_key17:"附件组件",_key18:"地图",_key19:"颜色组件",_key2:"打印组件",_key3:"公文组件",_key4:"评分控件",_key5:"流程进度图",_key6:"按钮属性",_key7:"收文字号属性",_key8:"发文字号属性",_key9:"系统定位属性"}},"type-utils":{createcontainerfunctions:{_key1:"从表",_key2:"从表"},createfieldfunctions:{_key1:"系统定位",_key2:"流程进度图",_key3:"姓名",_key4:"身份证号",_key5:"地址",_key6:"字段",_key7:"已存在，请变更表单中的",_key8:"的编号"}},widgets:{container:{containergroupfieldwidget:{_key1:"字段分组"}},input:{inputcheckboxwidget:{_key1:"开启",_key2:"关闭"},inputenumswidget:{_key1:"开启",_key2:"关闭"}}}},utils:{request:{_key1:"不受支持的字符",_key2:"登录信息丢失",_key3:"当前登录已经失效，请重新登录"}}},formcontainer:{index:{_key1:"请传入正确的frmID",_key2:"MapData 未被正确初始化，请检查"}},frmlogic:{components:{billreflink:{_key1:"关联流程单据",_key2:"标签",_key3:"连接目标",_key4:"比如:_blank,_parent,_self",_key5:"流程模板编号",_key6:"选流程"},extathsingle:{_key1:"字段单附件",_key2:"表单ID",_key3:"字段",_key4:"名称",_key5:"高度",_key6:"宽度"},extmap:{_key1:"地图",_key2:"表单ID",_key3:"字段",_key4:"是否可编辑？",_key5:"是否必填项？",_key6:"高度",_key7:"宽度",_key8:"名称"},extscore:{_key1:"评分",_key2:"表单ID",_key3:"字段",_key4:"是否可编辑？",_key5:"是否必填项？",_key6:"评分事项",_key7:"总分"},flowbbs:{_key1:"流程评论",_key2:"标签",_key3:"连接目标",_key4:"比如:_blank,_parent,_self"},flowreflink:{_key1:"关联流程单据",_key2:"标签",_key3:"连接目标",_key4:"比如:_blank,_parent,_self",_key5:"流程模板编号",_key6:"选流程"},frmbtn:{_key1:"按钮",_key2:"表单ID",_key3:"按钮标签(文字)",_key4:"按钮ID",_key5:"事件类型",_key6:"{'@0=禁用@1=执行JavaScript'}",_key7:"事件内容",_key8:"可以写JS函数."},frmhtml:{_key1:"大块文本说明",_key2:"内容"},frmlink:{_key1:"超连接",_key2:"表单ID",_key3:"字段",_key4:"显示的分组",_key5:"标签",_key6:"打开方式",_key7:"设置链接打开方式：_blank（新窗口），_self（当前窗口），_parent（父窗口），_modal（弹窗）"},govath:{_key1:"VSTO公文组件",_key2:"表单ID",_key3:"字段名",_key4:"名称",_key5:"组件类型",_key6:"{'@0=vsto公文组件@1=WPS组件@2=金格组件'}",_key7:"公文模板"},labcolor:{_key1:"颜色",_key2:"表单ID",_key3:"字段",_key4:"是否可编辑？",_key5:"是否必填项？",_key6:"高度",_key7:"宽度",_key8:"名称"},location:{_key1:"系统定位",_key2:"标签",_key3:"默认地址"},mapattrcard:{_key1:"证件",_key10:"控件",_key11:"序号",_key12:"对经典表单有效:用于调整字段在同一个分组中的顺序.",_key2:"表单ID",_key3:"字段中文名",_key4:"字段名",_key5:"最小长度",_key6:"最大长度",_key7:"定义该字段的字节长度.",_key8:"宽度",_key9:"对自由表单,从表有效,显示文本框的宽度."},signcheck:{_key1:"签批组件",_key2:"字段中文名",_key3:"字段名",_key4:"字段重命名",_key5:"字段重命名为?",_key6:"如果是节点表单，系统就会把该流程上的所有同名的字段都会重命名，包括NDxxxRpt表单。",_key7:"视频教程",_key8:"设置成功,当前签批组件已经是文本框了,请关闭掉当前的窗口."}},dtlsetting:{dtlimpen1:{_key1:"从表导入",_key10:"弹窗高度",_key11:"弹窗宽度",_key12:` 
 
  #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头..
   - 不为空时，设置几个字段则列表里面显示几个字段
   - 格式为:
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
   `,_key13:` 
  #### 帮助
   - 用户打开导入页面的初始化数据内容.
   - 比如: SELECT No,Name, No as EmpNo, Name as EmpName, Tel, Email FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
  #### 注意
   - 返回的列名于从表字段的ID相同,就可以匹配填充.
    `,_key14:` 
  #### 帮助
   - 用户输入关键字点击查询按钮所执行结果返回的数据源.
   - 比如: SELECT No,Name, No as EmpNo, Name as EmpName, Tel, Email FROM Port_Emp WHERE  Name LIKE '%@Key%' OR No LIKE '%@Key%'
  ##### 说明
  1. @Key 是文本框输入的参数.
  2. 返回的列名于从表的字段ID保持一致.

    `,_key15:` 
 
  #### 帮助
 
 
   - 比如For SQLServer: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR
     No LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For Oracle: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For MySQL: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
    `,_key2:"数据来源",_key3:"数据源",_key4:"初始化列表数据源*",_key5:"关键字查询数据源*",_key6:"数据列名与中文意思对照*",_key7:"基本信息",_key8:"标题",_key9:"搜索提示"},dtlimpen3:{_key1:"从表导入",_key10:"搜索提示",_key11:"弹窗高度",_key12:"弹窗宽度",_key13:` 
 
  #### 帮助

   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头..
   - 不为空时，设置几个字段则列表里面显示几个字段
   - 格式为:
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
   
   `,_key14:` 
 
  #### 帮助
   - 该设置对table查询有效,(可以为空)：日期的默认值是JS函数表达式.
   - SQL格式为:
   - $Para=BanJiNo#Label=所在班级#ListSQL=Select No,Name FROM Demo_BanJi 
   - $Para=XB#Label=性别#EnumKey=XB
   - $Para=DTFrom#Label=注册日期从#DefVal=(new Date( (new Date().setDate(-30 + new Date().getDate()))))
   - $Para=DTTo#Label=到#DefVal=(new Date())
   - URL格式为:
   - $Para=BanJiNo#Label=所在班级#ListURL=/DataUser/Handler.ashx?xxx=sss 
   - 执行CCFromRef.js返回JSON格式为:
   - $Para=BanJiNo#Label=所在班级#ListFuncName=MyFunc 
    
    `,_key15:`{' 
 
  #### 帮助
 
 
   -设置一个查询的SQL语句，必须返回No,Name两个列。
   - 该参数支持ccbpm表达式,比如:SELECT No, Name FROM WF_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 必须有：@PageCount @PageSize @Key 三个参数,分别标识:@PageCount =第几页, @PageSize=每页大小. @Key=关键字
   - 比如For SQLServer: SELECT TOP @PageSize * FROM ( SELECT row_number() over(order by
      t.No) as rownumber,No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%'
      ) A WHERE rownumber > @PageCount 
   - 总条数: SELECT COUNT(no) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
      AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For Oracle: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%'
       OR No LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For MySQL: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%'
       OR No LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName @WebUser.OrgNo
    
    '}`,_key16:` 
 
  #### 帮助
 
 
   - 比如For SQLServer: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR
     No LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For Oracle: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For MySQL: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
    `,_key17:` 
 
  #### 帮助
 
   - 主键不为空，SQL查询的列表设置主键时，不会重复导入该数据
   - 主键为空时，则为选择的全部导入，不过滤已经导入的数据

  `,_key2:"数据来源",_key3:"数据源",_key4:"查询条件设置",_key5:"查询数据源 ",_key6:"总条数",_key7:"数据列名与中文意思对照",_key8:"基本信息",_key9:"标题"},dtlimpen4:{_key1:"从表导入",_key10:` 
 
  #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头..
   - 不为空时，设置几个字段则列表里面显示几个字段
   - 格式为:
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
   `,_key11:` 
  #### 帮助
   - 用户打开导入页面的初始化数据内容.
   - 比如: SELECT No as EmpNo, Name as EmpName, Tel, Email FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
  #### 注意
   - 返回的列名于从表字段的ID相同,就可以匹配填充.
    `,_key12:` 
  #### 帮助
   - 用户输入关键字点击查询按钮所执行结果返回的数据源.
   - 比如: SELECT No as EmpNo, Name as EmpName, Tel, Email FROM Port_Emp WHERE  Name LIKE '%@Key%' OR No LIKE '%@Key%'
  ##### 说明
  1. @Key 是文本框输入的参数.
  2. 返回的列名于从表的字段ID保持一致.

    `,_key13:` 
 
  #### 帮助
 
 
   - 比如For SQLServer: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR
     No LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For Oracle: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
   - 比如For MySQL: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND BanJiNo=@BanJiNo AND XB=@XB 
    `,_key2:"数据来源",_key3:"初始化列表数据源",_key4:"关键字查询数据源",_key5:"数据列名与中文意思对照",_key6:"标题",_key7:"搜索提示",_key8:"弹窗高度",_key9:"弹窗宽度"},dtltreeens:{_key1:"从表导入",_key10:"数据列名与中文意思对照",_key11:"确定后执行的JS",_key12:"外观",_key13:"标题",_key14:"查找",_key15:"查找按钮标签",_key16:"弹窗高度",_key17:"弹窗宽度",_key18:`
  #### 帮助
   - 显示在搜索文本框的背景文字，比如:
   - 请输入付款人名称,进行搜索.
   - 输入人员编号,名称，名称全拼,简拼关键字搜索
  `,_key19:`
  #### 帮助
   - 点击关键字执行搜索返回的数据源，@Key是关键字,是搜索的关键字.
   - For URL:/DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key
   - For SQL: SELECT No,Name FROM Port_Emp WHERE No like '%@Key%' OR Name like '%@Key%'
  `,_key2:"数据来源",_key20:`
  #### 帮助
   - 设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列.
   - For URL:/DataUser/Handler.ashx?DoType=ReqDepts
   - For SQL:SELECT No,Name, ParentNo FROM Port_Dept
  `,_key21:`
  #### 帮助
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName ,@WebUser.OrgNo 
  `,_key22:`
  #### 帮助
   - 选择右边的树返回的详细信息列表数据源 ， @Key是关键字,是选择的树节点编号.
   - For URL:/DataUser/Handler.ashx?DoType=ReqEmpsByDeptNo&DeptNo=@Key
   - For SQL:SELECT No,Name FROM Port_Emp WHERE FK_Dept='@Key'
  `,_key23:`
  #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  `,_key24:`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
  `,_key3:"表单ID",_key4:"数据源",_key5:"搜索提示",_key6:"搜索数据源",_key7:"左侧树列表数据源",_key8:"根节点树编号",_key9:"实体数据源"},gpe_dtlimp:{_key1:"从表导入",_key10:"请输入URL:比如/src/DataUser/DtlImpDemo.vue",_key11:"自定义GPN模式",_key12:"请输入GPN的ClassID,比如:GPN_XXXX",_key13:`
  #### 帮助
  - 首先写一个GPN, 增加一个 AddFileUpload 的方法.
  - 参考
  - 系统提供一个Demo,请参考/DataUser/DtlImpDemo.vue
  - 如何使用参考Demo.
  `,_key14:`
  #### 帮助
  - 对于比较复杂的导入，系统满足不了，需要个性化实现,就使用该模式.
  - 系统提供一个Demo,请参考/DataUser/DtlImpDemo.vue
  - 如何使用参考Demo.
  `,_key15:`
  #### 帮助
  - 按照要求配置数据源.
  - 在从表上显示导入功能,如下图:
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "表格模式")

  #### 说明
   - 系统首先检查数据是否正确，如果有非法的数据，系统就会 0 导入.
   #### 检查内容：
    1. 数值类型的字段是否为空合法.
    1. 日期字段格式是否合理. 
    1. 枚举字段是否完整,比如：性别字段，枚举是男,女. 
    1. 外键字段(外部数据源)是否符合要求. 
  #### 效果图
  - ![从表导入:效果图.](./resource/WF/CCForm/DtlImpByTable.png "从表导入")
  `,_key16:`
  #### 帮助
   - 制作 excel模板, 放入到: \\DataUser\\TempleteOfImp\\从表ID.xls
   - 在excel模板中填写数据.
   - 执行导入
   #### 说明
   - 系统首先检查数据是否正确，如果有非法的数据，系统就会 0 导入.
   #### 检查内容：
    1. 数值类型的字段是否为空合法.
    1. 日期字段格式是否合理. 
    1. 枚举字段是否完整,比如：性别字段，枚举是男,女. 
    1. 外键字段(外部数据源)是否符合要求. 

  `,_key17:`
  #### 表格查询(简单模式-SQL)
   - 按照要求配置数据源.
   - 在从表上显示导入功能,如下图:
   #### 说明
   - 系统首先检查数据是否正确，如果有非法的数据，系统就会 0 导入.
   #### 检查内容：
    1. 数值类型的字段是否为空合法.
    1. 日期字段格式是否合理. 
    1. 枚举字段是否完整,比如：性别字段，枚举是男,女. 
    1. 外键字段(外部数据源)是否符合要求. 

    
  #### 设置
  - ![从表导入:效果图.](./resource/WF/CCForm/DtlImpByTableSetting.png "从表导入")
  #### 效果图1
  - ![从表导入:效果图.](./resource/WF/CCForm/DtlImpByTable.png "从表导入")
  `,_key2:"从表导入模式",_key3:"无,不设置(默认)",_key4:"不设置导入.",_key5:"表格查询(简单模式-SQL)",_key6:"表格查询模式（高级）",_key7:"左树右表(TreeEns)",_key8:"自定义模式",_key9:"自定义url模式"}},frmattachment:{frmattachment:{_key1:"附件",_key10:"最小上传数量",_key11:"最大上传数量",_key12:"附件最大限制(KB)",_key13:"上传校验方式",_key14:"类别(可为空)",_key15:"是否可以上传",_key16:"是否可见",_key17:"附件类型",_key18:"阅读规则",_key19:"图片附件上传方式",_key2:"表单ID",_key20:"附件删除规则(0=不能删除1=删除所有2=只能删除自己上传的",_key21:"是否可以下载",_key22:"自动控制大小",_key23:"是否增加备注",_key24:"是否启用扩展列",_key25:"是否显示标题列",_key26:"上传类型0单个1多个2指定",_key27:"是否排序",_key28:"显示权限=PK,1=FID,2=ParentID",_key29:"控制上传控制方式0=继承模式,1=协作模式.",_key3:"附件编号",_key30:"阅读规则",_key31:"数据引用组件ID",_key32:"是否启用模板下载?",_key4:"节点控制(对sln有效)",_key5:"运行模式",_key6:"在线编辑方式",_key7:"保存方式",_key8:"名称",_key9:"要求上传的格式"},frmattachmentdb:{_key1:"附件数据存储",_key10:"文件大小",_key11:"记录日期",_key12:"记录人",_key13:"记录人名字",_key14:"所在部门",_key15:"所在部门名称",_key16:"备注",_key17:"是否锁定行",_key18:"排序",_key19:"上传GUID",_key2:"附件主键",_key3:"附件标识",_key4:"实体主键",_key5:"节点ID",_key6:"类别",_key7:"文件路径",_key8:"名称",_key9:"扩展"},frmattachmentext:{_key1:"附件",_key10:`Office插件使用VSTO软件程序打开本地Office客户端工具,WPS插件通过WPS应用进行打开,	
混合模式下采用两种方式,用户可自由选择.`,_key11:"附件名称",_key12:"文件格式",_key13:`上传要求,设置模式为: *.doc, *.docx, *.png, *.pdf, *.xml,多个中间用逗号分开.	
表示仅仅允许上传指定的后缀的文件.不做限制则无需填写.`,_key14:"最小上传数量",_key15:`如果为0则标识必须上传. 	
用户上传的附件数量低于指定的数量就不让保存.`,_key16:"最大上传数量",_key17:"附件最大限制(KB)",_key18:"上传校验方式",_key19:"{'@0=不用校验@1=不能为空@2=每个类别下不能为空'}",_key2:"基础信息",_key20:"保存方式",_key21:"{'@3=保存到对象存储OSS@0=保存到web服务器@1=保存到数据库@2=ftp服务器@4=存储链接(只能接受外部数据)@5=保存到MiNiO分布式存储'}",_key22:`  帮助
#### 附件保存方式说明
1. 保存到web服务器：将附件保存到当前应用的web服务器上，适用于小型应用。
2. 保存到数据库：将附件保存到数据库中，适用于需要高安全性和数据完整性的应用。
3. 保存到对象存储OSS：将附件保存到阿里云、腾讯云等对象存储服务，适用于大规模数据存储和访问。
4. ftp服务器：将附件保存到FTP服务器，适用于需要跨平台访问的应用。
5. 存储链接(只能接受外部数据)：适用于从外部系统获取附件数据，不进行存储。
6. 保存到MiNiO分布式存储：将附件保存到MiNiO分布式存储系统，适用于需要高可用性和分布式存储的应用。`,_key23:"类别",_key24:`设置格式:生产类,文件类,其他，也可以设置一个SQL，比如select Name FROM Port_Dept  	
目前已经支持了扩展列,可以使用扩展列定义更多的字段，该设置将要被取消.`,_key25:"外观",_key26:"上传说明",_key27:"是否转换成html(方便手机浏览)",_key28:"是否显示附件分组",_key29:"附件类型",_key3:"表单ID",_key30:"{'@0=普通附件@1=图片文件@2=经纬度展示图片@3=签名图片'}",_key31:"图片附件上传方式",_key32:"{'@0=拍照上传或者相册上传@1=只能拍照上传'}",_key33:"该功能只使用于移动端图片文件上传的方式.",_key34:"是否启用模板下载？",_key35:"高度",_key36:"是否排序?",_key37:"权限控制",_key38:"附件删除规则",_key39:"{'@0=不能删除@1=删除所有@2=只能删除自己上传的'}",_key4:"附件标识",_key40:"是否可以上传",_key41:"是否可以下载",_key42:"自动控制大小",_key43:"是否增加备注",_key44:"是否启用扩展列",_key45:"是否显示标题列",_key46:"上传类型",_key47:"{'@0=单个@1=多个@2=指定'}",_key48:"单附件：请使用字段单附件组件。",_key49:"控制上传控制方式",_key5:"节点控制(对sln有效)",_key50:"{'@0=继承模式@1=协作模式'}",_key51:"流程相关",_key52:"该附件是否要汇总到合流节点上去？(对子线程节点有效)",_key53:"是否是合流节点的汇总附件组件？(对合流节点有效)",_key54:"对应附件标识",_key55:"对WorkID权限模式有效,用于查询贯穿整个流程的附件标识,与从表的标识一样.",_key56:"阅读规则",_key57:"{'@0=不控制@1=未阅读阻止发送@2=未阅读做记录'}",_key58:"基本功能",_key59:"测试FTP服务器",_key6:"运行模式",_key60:"重命名标记",_key61:"命名后的标记",_key62:"分组设置",_key63:"说明：",_key64:`	
 1. 每个附件都有一个标记比如，Ath1,Ath2, FJ. `,_key65:`	
 2. 这个标记在一个表单中不能重复，这个标记也叫附件的小名。`,_key66:`	
 3. 在父子流程，或者多表单流程中，这个标记可以用于继承附件的展示。`,_key67:`	
 4. 比如：一个父流程的附件组件的标记为Ath1, 一个子流程的表单的附件表单要看到这个附件信息，就需要把两个小名保持一致。`,_key68:"ftp测试结果:",_key69:"重命名:",_key7:"{'@0=流水模式@1=固定模式@2=自定义页面'}",_key70:"测试成功.",_key71:"测试成功.",_key8:"在线编辑方式",_key9:"{'@0=Office插件@1=WPS插件@2=混合模式'}"},frmattachmentlang:{_key1:"附件",_key2:"表单ID",_key3:"中文"},frmattachmentsingle:{_key1:"字段单附件",_key10:"保存方式",_key11:"{'@3=保存到对象存储OSS@0=保存到web服务器@1=保存到数据库@2=ftp服务器@4=存储链接(只能接受外部数据)@5=保存到MiNiO分布式存储'}",_key12:"模板规则",_key13:"{'@0=不使用模板@1=使用上传模板@2=使用上传模板自动加载数据标签'}",_key14:"单附件模板使用规则，如果启用，您需要上传wps/word模板。",_key15:"在线编辑模式",_key16:"{'@0=只读@1=可编辑全部区域@2=可编辑非数据标签区域'}",_key17:"用于控制附件的在线编辑模式",_key18:"是否可以删除？",_key19:"是否可以上传",_key2:"表单ID",_key20:"是否可以下载",_key21:"是否增加备注",_key22:"控制上传控制方式",_key23:"{'@0=继承模式@1=协作模式'}",_key24:"该字段单附件是否要汇总到合流节点上去？(对子线程节点有效)",_key25:"是否是合流节点的汇总字段单附件组件？(对合流节点有效)",_key26:"对应字段单附件标识",_key27:"对WorkID权限模式有效,用于查询贯穿整个流程的字段单附件标识,与从表的标识一样.",_key28:"阅读规则",_key29:"{'@0=不控制@1=未阅读阻止发送@2=未阅读做记录'}",_key3:"附件标识",_key30:"是否转换成html(方便手机浏览)",_key31:"0单附件1多附件",_key32:"是否可见?",_key33:"上传wps模板",_key34:"上传word模板",_key35:"测试FTP服务器",_key4:"节点控制(对sln有效)",_key5:"附件名称",_key6:"文件格式",_key7:`上传要求,设置模式为: *.doc, *.docx, *.png, *.pdf, *.xml,多个中间用逗号分开.	
表示仅仅允许上传指定的后缀的文件.不做限制则无需填写.`,_key8:"是否必填？",_key9:"附件最大限制(KB)"},frmhandwriting:{_key1:"手写签名版",_key2:"表单ID",_key3:"字段",_key4:"高度",_key5:"宽度",_key6:"名称"},frmimg:{_key1:"装饰图片",_key10:` 
 2.注意＠需要半角字符.`,_key11:` 
 3.例如:＠basePath/DataUser/UserIcon/＠QingJiaRenID.png`,_key12:"图片URL",_key13:"连接到URL",_key14:"连接目标",_key15:"宽度",_key16:"高度",_key2:"表单ID",_key3:"对应字段",_key4:"中文名称",_key5:"图片来源",_key6:"{'@0=本地@1=URL'}",_key7:"图片路径",_key8:"本机的图片路径:",_key9:` 
 1.您可以使用 ＠baseBase 或者＠+字段英文名作为变量来标识文件路径.`},gpe_athctrlway:{_key1:"显示权限",_key10:`
   #### Help
   -  用到分合流： 合流节点如果需要看到子线程数据，就需要此规则.
   - 前提：两个控件的ID保持一致.
   - 过滤条件： 字段FID + 附件标识 + 主键
  `,_key11:`
   #### Help
   - 用于父子流程, 子流程的控件，要看到父流程的附件数据.
   - 前提：两个控件的ID保持一致.
   - 过滤条件:  附件上传的主键 +附件标识 + PWorkID
   `,_key12:`
    #### Help
    - 仅仅查看自己的上传附件, 
    - 用于流程的协作节点，自己的附件自己看到， 也可以用于单据的数据上传.
   - 过滤条件:  表单ID + 附件标识+  + PWorkID
      `,_key13:`
  #### Help
  - WorkID-按照WorkID计算(对流程节点表单有效)
  - 场景: 第1个节点上传的附件，能被第2个节点看到
  - 过滤条件:  表单ID + 附件标识+  + WorkID
  `,_key14:`
  #### Help
  - P2WorkID
  - 上级父流程的WorkID
  - 过滤条件:  RefPK + 附件标识+  + WorkID
  `,_key15:`
  #### Help
  - 按照PFID计算
  - 场景： 在子线程上启动子流程, 子流程上要看到父流程上传的附件数据.
  `,_key2:"数据开放规则",_key3:"PK-主键+附件标识+表单ID",_key4:"FID-干流程WorkID",_key5:"PWorkID-父流程ID",_key6:"仅能查看自己上传的附件",_key7:"WorkID-按照WorkID计算(对流程节点表单有效)",_key8:"按照PFID计算",_key9:`
  #### Help
  - 默认规则，任何人上传的附件，其他人都可以看到.
  - 过滤条件：表单ID + 附件标识 + 主键
  `},groupmethodlang:{_key1:"方法分组",_key2:"编号",_key3:"表单ID",_key4:"标签"},mapattrgovdocfile:{_key1:"VSTO公文组件",_key2:"表单ID",_key3:"名称",_key4:"字段名",_key5:"组件类型",_key6:"{'@0=vsto公文组件@1=WPS组件@2=金格组件'}",_key7:"公文模板"},methodlang:{_key1:"方法",_key2:"编号",_key3:"表单ID",_key4:"标签"}},gl_newenum:{_key1:"枚举字段",_key2:"新建",_key3:"编号",_key4:"名称",_key5:"键值",_key6:"配置信息",_key7:"枚举类型",_key8:"新建"},glodbsrchelper:{_key1:`
    ##### 背景说明
    - ccfast能够识别的格式:No,Name,ParentNo,  说明:No=编码列,Name=标签名称列, ParentNo=父节点的编码.
    - 对方返回的格式不符合,就需要设置转换属性让ccfast识别.
    - 比如: 调用API返回的是 BianHao,MingCheng,FuBianHao列.
    - 就需要在[编号属性No] 属性设置 BianHao,在[名称属性Name] 属性设置 MingCheng
    ##### 概述
    - 把对方的返回的字典格式，通过属性配置转化ccfast能够识别到的格式.
    `,_key2:`{'
    ##### 参数格式
    - 对于需要参数的数据测试的对象.
    - 单个参数格式: @ParaKey=123
    - 多个参数格式: @ParaKey1=123@ParaKey2=456
    #### 关于别名
    - 参数名词，可以使用别名作为参数.
    - 使用别名前，需要设置别名, 请参考别名设置.
    ##### 说明
     - 数据源的参数属于内置的参数,不需要传入,比如: Token 等参数.
    '}`,_key3:`{'
  ##### POST 内容.
   -  对于Post访问格式有效.
   - 参数格式例如：{Send: '@WebUser.No','WorkID':@WorkID}
   - 参数格式2： {'Token':'@Token'}   token是数据源的常量，可以在数据源属性里配置.
   - 参数的别名:定义过程时参数的名称定义为@JE,@WorkID,当在使用的时候对应参数的名字可能发生变化这时需要使用到参数别名，例如：
   - @JE=JinE,JiaGe@WorkID=OID等
   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是:主表填充、从表填充、数据源实体.
  '}`,_key4:`{'
  ##### For: Get格式 
   -  输入完整的名称，地址里允许有参数: /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数.
  ##### For: Post 格式
   - 填写格式：/xxx.do
   - 参数是通过Post内容提供的.
  '}`,_key5:`{'
    ##### For: Get格式 
     -  输入完整的名称，地址里允许有参数: http://127.0.0.1:9000/xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
     -  参数分为系统参数与自定义参数.
     -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
     -  自定义参数: &je=@JE   金额是自定义参数.
    ##### For: Post 格式
     - 填写格式：http://127.0.0.1:9000/xxx.do
     - 参数是通过Post内容提供的.
     #### 返回的数据格式要求:
     - 正确执行
      { code:200, message:'执行成功',data:'json or string data' }
     - 错误执行
     { code:500, message:'执行错误',data:'json or string data' }

    '}`,_key6:`
    ##### 说明
    - 对 post ,get 都有效.
    #####  格式
     - 填写格式：{key1:'xxxx',key2:'x33xxx'}
     #### 实例
     {
        "Token":"@Token",
         "md5": "@md5"
    }
    ##### 特别注意
    - 用半角的双引号.
    `,_key7:`{'
  #### 定义
  - 参数的Key是通用的. Key1与Key2 是相等的，
  - 表达式1: SELECT * FROM XXX WHERE XinShui > @JE AND RecNo='@WebUser.No'
  - 表达式2: /WF/API/Demo_XXX?JE=@JinE&NianLing=@NianLing
  - 在A场景下传入的参数是JE, 在B场景下是JineE, 为了保持两个参数key的通用性。
  - 设置格式: JE=JineE,MyJE,NianLing=Age,NL
  - 使用逗号分开,各个参数. Key=Key1,Key2
    '}`,_key8:`
  #### 定义
  - 执行webapi的期间，如果返回的根节点下就是需要获得的数据，那么该属性保持为空.
  - 如果返回的数据在指定的节点下，就需要填写该节点的名字。
  #### 实例
  - 在webApi的字典中返回的结果是  {}  就不需要设置该属性，
  - 若返回的是 contents:{ } 那么数据就在contents节点之下，就需要把 contents 设置到该选项.
    `},gpe_dtlvstoeditmodel:{_key1:"VSTO从表工作模式",_key10:`
  #### 帮助
  - 该模式针对从表带子表的情况，从表表头在左侧第一列竖排，从表子表表头在从表字段排完后向右横排。
  - 该模式下为了保证从表可填写，要确保从表的编辑模式为经典表单。
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/3.png "平铺从表子表展示") 
  - ![输入图片说明](./resource/WF/Admin/Vsto/4.png "编辑模式为经典表单") 
  `,_key2:"VSTO从表工作模式",_key3:"普通类型展示",_key4:"平铺从表展示",_key5:"输入平铺的从表数量，默认为2.",_key6:"平铺从表子表展示",_key7:"输入平铺的从表子表数量，默认为2",_key8:`  
  #### 帮助
  - excel中选中一个区域，插入从表，可记录多条数据。
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/1.png "普通类型展示")  
  `,_key9:`
  #### 帮助
  - excel中选中一个区域，插入从表，我们会根据从表平铺次数，自动在右侧扩充从表。
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/2.png "平铺从表展示")  
  `},gpe_frmtype:{_key1:"表单工作模式",_key10:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  `,_key2:"表单工作模式",_key3:"经典表单",_key4:"章节表单",_key5:"VSTO表单Excel",_key6:"VSTO表单Word",_key7:`  
  #### 帮助
  - 填报的数据是有规则的大文档，比如合同、项目申报、操作手册等具有目录层次的表单.
  - 这个文档有章、节、内容三部分组成。
  - 节内容支持： 大文本、多字段、附件、图片附件、从表、自定义URL.
  - 内容展示丰富，填写直观方便。
    #### 图例1
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/zhangjie.png "屏幕截图.png")
  -
  `,_key8:`
  #### 帮助
  - VSTO表单也叫excel表单.
  - VSTO表单可以实现样式复杂的页面需求，通过Excel的展示方式，可以实现复杂的科学计算法。
  - 前端操作依赖于本机的excel系统，从网页上点击启动本机的excel程序，加载表单模版与数据，完成表单的展现。  
  #### 图例1
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/VSTO-Excel.png "表格模式")  
  `,_key9:`

  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAY9NtLjEw
   - 设计方便，界面简洁清晰。
   - 字段的顺序可以通过拖拽实现移动,通过栅栏格来布局界面元素。
   - 可以通过定义文本属性来体现不同控件的展示要求（文本，单选，多选，定位，评分，多附件，地图，身份证识别等）满足表单要求。
 
  #### 图例1
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD.png "屏幕截图.png")
   
  #### 图例2
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD2.png "屏幕截图.png")
   
  `},gpn_ath:{_key1:"附件从表",_key10:"表格附件",_key11:"图片附件",_key12:"字段ID",_key13:"附件名称",_key14:"我的图片",_key15:"写字板",_key16:"字段ID",_key17:"写字板名称",_key18:"写字板",_key19:"附件ID[",_key2:"附件",_key20:"]已存在",_key21:"附件ID[",_key22:"]已存在",_key23:"附件ID[",_key24:"]已存在",_key25:"已经存在",_key26:`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `,_key27:`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员，1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员，1是党员，2是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `,_key28:`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `,_key29:`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `,_key3:"字段附件",_key4:"字段ID",_key5:"附件名称",_key6:"我的附件",_key7:"表格附件",_key8:"字段ID",_key9:"附件名称"},gpn_componentfield:{_key1:"新建字段自定义组件",_key10:"按钮1",_key100:`
  #### 帮助
  - 字段附件; 
  #### 数据存储.
    `,_key101:`
  #### 帮助
  - int类型
 - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员， 1是党员，2是群众，这样就可以自己定义枚举值.
 - string类型
  - 填写格式2: @ty=团员@dy=党员@qz=群众
  - 系统解析为: ty是团员， dy是党员，qz是群众.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型或者string类型的字段，用于存储枚举的数据.
    `,_key102:`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `,_key103:`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
  `,_key11:"超链接",_key12:"字段ID",_key13:"连接标签",_key14:"我的连接",_key15:"定位",_key16:"字段ID",_key17:"名称",_key18:"定位组件",_key19:"大块说明",_key2:"通用组件",_key20:"字段ID",_key21:"名称",_key22:"大块说明",_key23:"地图",_key24:"字段ID",_key25:"名称",_key26:"地图",_key27:"颜色组件",_key28:"字段ID",_key29:"名称",_key3:"评分",_key30:"颜色组件",_key31:"OCR组件",_key32:"身份证",_key33:"组件ID",_key34:"组件名称",_key35:"身份证1",_key36:"发票",_key37:"流程组件",_key38:"关联流程",_key39:"字段ID",_key4:"字段ID",_key40:"名称",_key41:"关联流程",_key42:"关联单据",_key43:"字段ID",_key44:"名称",_key45:"关联单据",_key46:"公文正文",_key47:"公文字号",_key48:"流程评论",_key49:"签批组件",_key5:"名称",_key50:"字段ID",_key51:"名称",_key52:"签批组件",_key53:"实验中",_key54:"图片",_key55:"组件ID",_key56:"图片名称",_key57:"图片URL",_key58:"通用图片",_key59:"流程进度图",_key6:"评分",_key60:"字段ID",_key61:"名称",_key62:"流程进度图",_key63:"框架",_key64:"字段ID",_key65:"名称",_key66:"我的框架",_key67:"字段ID=[",_key68:"]已经存在",_key69:"发票代码",_key7:"按钮",_key70:"发票已经存在.",_key71:"发票号码",_key72:"开票日期",_key73:"发票类型",_key74:"发票金额",_key75:"税额",_key76:"税率",_key77:"购买方名称",_key78:"购买方ID",_key79:"购买方地址电话",_key8:"组件ID",_key80:"购买方开户行及账号",_key81:"销售方名称",_key82:"销售方ID",_key83:"销售方地址电话",_key84:"销售方开户行及账号",_key85:"备注",_key86:"附件",_key87:"字段ID=[",_key88:"]已经存在",_key89:"公文正文",_key9:"组件名称",_key90:"字段ID=[",_key91:"]已经存在",_key92:"姓名",_key93:"地址",_key94:`
  #### 帮助
  - 评分控件: 对当前记录的数据进行打分的控件.
  - 使用属性可以控制打分的长度，比如：5分，10分.
  - 设置图片:
  - 运行图片：
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据存储在,控件ID对应的字段里.
    `,_key95:`
  #### 帮助
  - 地图控件: 对当前记录的数据进行打分的控件.
  - 使用属性可以控制打分的长度，比如：5分，10分.
  - 设置图片:
  - 运行图片：
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据存储在,控件ID对应的字段里.
    `,_key96:`
  #### 帮助
  - 颜色控件: 可以自定义颜色的控件.
  - 设置图片:
  - 运行图片：
  - 设置信息存储在：Sys_MapAttr表里.
    `,_key97:`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 应用场景: 编写脚本可以实现帮助或者提示等信息.
  - 如下图:
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/FrmBtnShow.png "按钮展示") 
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/FrmBtnuUse.png "弹窗展示") 
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
    `,_key98:`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 如下图:
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据信息存储：无
    `,_key99:`
    #### 帮助
    - 按钮控件: 定位信息
    - 如下图:
    - 
    #### 数据存储.
    - 设置信息存储在：Sys_MapAttr表里.
    - 数据信息存储：控件对应的字段.
      `},gpn_componentgroup:{_key1:"新建分组自定义组件",_key10:"选择人员",_key11:"2维报表",_key12:"字段ID",_key13:"字段名称",_key14:"选择人员",_key15:"附件ID已经存在",_key16:`
  #### 帮助
  - 左树右表模式的人员选择器.

  #### 数据存储.
  - 数据存在Sys_MapExt的扩展属性里.

    `,_key2:"报表",_key3:"柱状图",_key4:"字段ID",_key5:"字段名称",_key6:"选择人员",_key7:"饼状图",_key8:"字段ID",_key9:"字段名称"},gpn_componentmapext:{_key1:"新建扩展自定义组件",_key10:"请假日期",_key100:"改控件ID已经存在",_key101:"人员",_key102:"人员T",_key103:"改控件ID[",_key104:"]已经存在.",_key105:"从",_key106:"到",_key107:"天数",_key108:"日期从",_key109:"到",_key11:"小计=单价*数量",_key110:"创建成功，请点击刷新按钮。",_key111:"改控件ID[",_key112:"]已经存在.",_key113:"从",_key114:"到",_key115:"天数",_key116:"日期从",_key117:"到",_key118:"创建成功，请点击刷新按钮。",_key119:`
  #### 帮助
  - 左树右表模式的人员选择器.
  #### 数据存储.
  - 数据存在Sys_MapExt的扩展属性里.
    `,_key12:"字段ID",_key120:`
    #### 帮助
    - 用于创建日期从到，天数的组合字段。
    - 比如:请假日期从、到、请假天数.  
    - 系统自动创建, QingJiaFrom,QingJiaTo, QingJiaDays 三个字段, 
    - 自动设置三者字段的关系.
      `,_key121:`
      #### 帮助
      - 用于创建 xxx名称、单价、数量、小计三个字段.
      - 比如:配件、单价、数量、小计.
      - 系统自动创建, PeiJian、PeiJianUnit、PeiJianNum、PeiJianSum 4个字段, 
        `,_key122:`
    #### 帮助
    - 创建一个文本框的字段，存储人员编号。
    - 附加创建：电话、邮件字段。
    - 让其可以使用文本框自动完成模式的填充.
    #### 数据存储.
    - 数据存在Sys_MapExt的扩展属性里.
    
      `,_key123:`
    #### 帮助
    - 创建一个文本框的字段，存储人员编号。
    - 附加创建：电话、邮件字段。
    - 让其可以使用文本框自动完成模式的人员信息的填充,数据获取 Port_Emp表， 电话，邮件。 
    - 用户输入账号，就可以查询出来，该人员的姓名，进而把其他的数据也显示到字段里。
    - 字段名规则，比如输入，人员账号
    #### 数据存储.
    - 数据存在Sys_MapExt的扩展属性里.
    
      `,_key13:"字段名称",_key14:"销售",_key15:"人员,名称,电话,邮件",_key16:"字段ID",_key17:"字段名称",_key18:"实验中",_key19:"部门,人员级联",_key2:"组合字段",_key20:"字段ID",_key21:"字段名称",_key22:"级联-省份/城市/区县",_key23:"字段前缀",_key24:"字段名称",_key25:"籍贯",_key26:"内置Pop窗体",_key27:"左树(部门)右表-人员选择器",_key28:"字段ID",_key29:"字段名称",_key3:"日期从/到/天数(整数)",_key30:"选择人员",_key31:"左树(岗位)右表-人员选择器",_key32:"字段ID",_key33:"字段名称",_key34:"选择人员",_key35:"左树(部门+岗位)右表-人员选择器",_key36:"字段ID",_key37:"字段名称",_key38:"选择人员",_key39:"选择岗位",_key4:"字段ID",_key40:"字段ID",_key41:"字段名称",_key42:"选择岗位",_key43:"选择部门",_key44:"字段ID",_key45:"字段名称",_key46:"选择部门",_key47:"表格选择人",_key48:"字段ID",_key49:"字段名称",_key5:"字段名称",_key50:"选择人员",_key51:"题库控件",_key52:"单选题",_key53:"字段ID",_key54:"问题标题",_key55:"选项值(比如:良好,优秀,一般)",_key56:"您的性别",_key57:"多选题",_key58:"字段ID",_key59:"问题标题",_key6:"请假日期",_key60:"选项值(比如:良好,优秀,一般)",_key61:"您的性别",_key62:"改控件ID已经存在",_key63:"改控件ID已经存在",_key64:"No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",_key65:"{'@ShowModel=1@OpenPopType=1@PopSelectType=1@SearchTip=@BtnLab=查找@Title='}",_key66:"查找",_key67:"改控件ID已经存在",_key68:"No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",_key69:"{'@BtnLab=查找@OpenPopType=1@PopSelectType=1@IsEnter=0@ShowModel=1@Title=@ShowCol=3'}",_key7:"日期从/到/天数(小时)",_key70:"查找",_key71:"改控件ID[",_key72:"]已经存在",_key73:"No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",_key74:"$Para=FK_Dept#Label=部门#ListSQL=Select No,Name FROM Port_Dept",_key75:"{'@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员'}",_key76:"查找",_key77:"改控件ID已经存在",_key78:"No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",_key79:"{'@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员'}",_key8:"字段ID",_key80:"查找",_key81:"改控件ID已经存在",_key82:"No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",_key83:`
    SELECT No,Name,ParentNo from Port_Dept
     UNION 
    SELECT 'Station' No,'岗位' Name, '0' as ParentNo FROM Port_Emp WHERE No='admin'
     UNION
    SELECT   No, Name, 'Station' as ParentNo FROM Port_StationType
   UNION
     SELECT  No,Name, FK_StationType as  ParentNo FROM Port_Station 
    `,_key84:"{'@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员'}",_key85:"查找",_key86:"No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",_key87:"{'@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员'}",_key88:"查找",_key89:"此控件ID已经存在,请重新输入",_key9:"字段名称",_key90:"该控件ID[",_key91:"]已经存在",_key92:"单价",_key93:"数量",_key94:"小计",_key95:"改控件ID[",_key96:"]已经存在",_key97:"姓名",_key98:"电话",_key99:"邮件"},gpn_ctrlautofullbill:{_key1:"引用单据",_key2:"内置",_key3:"单据引用",_key4:"引入字段",_key5:"改控件ID已经存在,请检查该实体是否引入过？",_key6:"单据标题",_key7:"名称",_key8:`
  #### 帮助
  - 创建一个文本框的字段，存储人员编号。
  - 附加创建：电话、邮件字段。
  - 让其可以使用文本框自动完成模式的人员信息的填充,数据获取 Port_Emp表， 电话，邮件。 
  - 用户输入账号，就可以查询出来，该人员的姓名，进而把其他的数据也显示到字段里。
  - 字段名规则，比如输入，人员账号
  #### 数据存储.
  - 数据存在Sys_MapExt的扩展属性里.
  
    `},gpn_ctrlautofulldict:{_key1:"引用实体",_key2:"内置",_key3:"实体引用",_key4:"引入字段",_key5:"改控件ID已经存在,请检查该实体是否引入过？",_key6:"单据标题",_key7:"名称",_key8:`
  #### 帮助
  - 创建一个文本框的字段，存储人员编号。
  - 附加创建：电话、邮件字段。
  - 让其可以使用文本框自动完成模式的人员信息的填充,数据获取 Port_Emp表， 电话，邮件。 
  - 用户输入账号，就可以查询出来，该人员的姓名，进而把其他的数据也显示到字段里。
  - 字段名规则，比如输入，人员账号
  #### 数据存储.
  - 数据存在Sys_MapExt的扩展属性里.
  
    `},gpn_ctrlinput:{_key1:"文本框自动完成",_key10:"选择表",_key11:"编号列",_key12:"名称列",_key13:"引入的字段",_key14:"其他引入",_key15:"流程引用(开发中)",_key16:"引入字段",_key17:"引入查询",_key18:"引入字段",_key19:"编号列",_key2:"单据实体引入",_key20:"名称列",_key21:"人员信息",_key22:"SQL模式获取",_key23:"该控件ID已经存在,请检查该实体是否引入过？",_key24:"请输入[",_key25:"]编号或名称.",_key26:"名称",_key27:"已经引入成功，请测试设置。",_key28:"该控件ID已经存在,请检查该实体是否引入过？",_key29:"请输入[",_key3:"实体",_key30:"]编号或名称.",_key31:"请输入[",_key32:"]单号或标题.",_key33:"单据标题",_key34:"名称",_key35:"已经引入成功，请测试设置。",_key36:"该控件ID已经存在",_key37:"请输入人员账号或名称.",_key38:"姓名",_key39:"电话",_key4:"选择字段",_key40:"邮件",_key41:"该控件ID=[",_key42:"]已经存在",_key43:"编号",_key44:"请输入编号或名称.",_key45:"名称",_key46:`
  #### 帮助
  - 创建一个文本框的字段，存储人员编号。
  - 附加创建：电话、邮件字段。
  - 让其可以使用文本框自动完成模式的人员信息的填充,数据获取 Port_Emp表， 电话，邮件。 
  - 用户输入账号，就可以查询出来，该人员的姓名，进而把其他的数据也显示到字段里。
  - 字段名规则，比如输入，人员账号
  #### 数据存储.
  - 数据存在Sys_MapExt的扩展属性里.
    `,_key5:"单据",_key6:"引入字段",_key7:"流程",_key8:"选择字段",_key9:"SQL导入"},gpn_ctrlpop:{_key1:"Pop弹窗",_key10:"引入字段",_key11:"从数据源引入(开发中)",_key12:"查询",_key13:"请输入lable的字段名称,比如:Title",_key14:"该控件ID已经存在,请检查该实体是否引入过？",_key15:"请输入[",_key16:"]编号或名称.",_key17:"请输入[",_key18:"]编号或名称.",_key19:"请输入[",_key2:"单据实体引入",_key20:"]单号或标题.",_key21:"单据标题",_key22:"名称",_key23:"=编号,",_key24:"=名称,",_key25:"{'@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入'}",_key26:"{'编号、名称@ShowModel=0@PopSelectType=0'}",_key27:"{'@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入'}",_key28:"{'单据编号、标题@ShowModel=0@PopSelectType=0'}",_key29:"已经引入成功，请测试设置。",_key3:"实体",_key30:"该控件ID已经存在,请检查该实体是否引入过？",_key31:"请输入[",_key32:"]编号或名称.",_key33:"请输入[",_key34:"]单号或标题.",_key35:"单据标题",_key36:"名称",_key37:"=编号,",_key38:"=名称,",_key39:"{'@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入'}",_key4:"引入字段",_key40:"{'编号、名称@ShowModel=0@PopSelectType=0'}",_key41:"{'@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入'}",_key42:"{'单据编号、标题@ShowModel=0@PopSelectType=0'}",_key43:"已经引入成功，请测试设置。",_key5:"单据",_key6:"引入字段",_key7:"TS实体(高代码)",_key8:"选择实体",_key9:"选择实体(单选)"},gpn_deletefields:{_key1:"删除字段",_key10:"附件ID[",_key11:"]已存在",_key12:"字段在表单已经存在",_key13:`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `,_key14:`
  #### 帮助
   - 整数类型数据.
  `,_key15:`
  #### 帮助
  - 数值类型数据.
  `,_key16:`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `,_key17:`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `,_key18:`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `,_key19:`
    #### 帮助
    - 填写格式:开关类型数据.
    `,_key2:"基本字段",_key20:`
  #### 帮助
  - 金额类型数据; 
  `,_key21:`
  #### 帮助
  - 时间类型数据.
  `,_key22:`
  #### 帮助
  - 日期类型数据; 
  `,_key23:`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `,_key3:"要删除的字段",_key4:"字段名",_key5:"中文名",_key6:"字段已经存在",_key7:"创建成功",_key8:"字段在表单已经存在",_key9:"字段在表单已经存在"},gpn_dirnew:{_key1:"新建目录",_key10:"输入目录名称",_key11:"新建从表",_key12:"从表ID",_key13:"名称",_key14:"从表",_key15:"新建表格附件",_key16:"附件ID",_key17:"名称",_key18:"附件",_key19:"自定义表单",_key2:"新建目录",_key20:"表单ID",_key21:"名称",_key22:"自定义表单",_key23:"自定义URL",_key24:"名称",_key25:"自定义Url",_key26:"附件ID[",_key27:"]已存在",_key28:"附件ID[",_key29:"]已存在",_key3:"新建纯目录",_key30:"附件ID[",_key31:"]已存在",_key32:"已经存在",_key33:"err@表单ID输入错误.",_key34:`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `,_key35:`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员，1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员，1是党员，2是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `,_key36:`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `,_key37:`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `,_key38:`
 #### 帮助
 - Dir章节内的子级只能是附件，从表，Attr章节，Dir章节，大块文本字段.
`,_key39:`
#### 帮助
- CtrlType是空的字符串或者null.
- 子级可以是 或者 附件，从表，Attr章节，Dir章节.
`,_key4:"新建纯目录章节",_key40:`
 #### 帮助
 - Attr章节内的字段会显示为小表单的形式.
`,_key5:"纯目录章节",_key6:"输入目录名称",_key7:"新建Attr章节",_key8:"新建Attr章节",_key9:"Attr章节"},gpn_dtlfield:{_key1:"新建从表字段",_key10:"字段名",_key11:"中文名",_key12:"金额",_key13:"字段名",_key14:"中文名",_key15:"日期时间",_key16:"字段名",_key17:"中文名",_key18:"日期",_key19:"字段名",_key2:"基本字段",_key20:"中文名",_key21:"开关",_key22:"字段名",_key23:"中文名",_key24:"写字板",_key25:"字段ID",_key26:"写字板名称",_key27:"写字板",_key28:"枚举字段",_key29:"新建枚举字段",_key3:"文本字段",_key30:"输入字段ID",_key31:"字段ID",_key32:"英文字母或者下划线开头.",_key33:"枚举库维护",_key34:"外键字段",_key35:"新建外键字段",_key36:"输入字段ID",_key37:"字段ID",_key38:"英文字母或者下划线开头.",_key39:"外键库维护",_key4:"字段名",_key40:"组件",_key41:"字段附件",_key42:"字段ID",_key43:"附件名称",_key44:"我的附件",_key45:"字段已经存在",_key46:"创建成功",_key47:"发票代码",_key48:"发票已经存在.",_key49:"发票号码",_key5:"中文名",_key50:"开票日期",_key51:"发票类型",_key52:"发票金额",_key53:"税额",_key54:"税率",_key55:"购买方名称",_key56:"购买方ID",_key57:"购买方地址电话",_key58:"购买方开户行及账号",_key59:"销售方名称",_key6:"整数",_key60:"销售方ID",_key61:"销售方地址电话",_key62:"销售方开户行及账号",_key63:"字段在表单已经存在",_key64:"字段在表单已经存在",_key65:"附件ID[",_key66:"]已存在",_key67:"字段在表单已经存在",_key68:`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `,_key69:`
  #### 帮助
   - 整数类型数据.
  `,_key7:"字段名",_key70:`
  #### 帮助
  - 数值类型数据.
  `,_key71:`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `,_key72:`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `,_key73:`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `,_key74:`
    #### 帮助
    - 填写格式:开关类型数据.
    `,_key75:`
  #### 帮助
  - 金额类型数据; 
  `,_key76:`
  #### 帮助
  - 时间类型数据.
  `,_key77:`
  #### 帮助
  - 日期类型数据; 
  `,_key78:`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `,_key8:"中文名",_key9:"数值"},gpn_impfrm:{_key1:"导入表单",_key2:"导入表单",_key3:"从本机导入",_key4:"{'@0=按照模版的表单编号导入1@1=按照模版的表单编号导入2@2=按照模版的表单编号导入3'}",_key5:"选择模式",_key6:`
  #### 帮助 
   ##### 上传模板
   - 请上传您的表单模板.
   ##### 选择导入模式
   - 请选择导入模式.
   - 按照模版的表单编号导入1：如果该编号已经存在就提示错误.
   - 按照模版的表单编号导入2：如果该编号已经存在就直接覆盖.
   - 按照模版的表单编号导入3：如果该编号已经存在就增加@WebUser.OrgNo(组织编号)导入.
        `,_key7:`
  #### 帮助
   - 从表单库导入
  `},gpn_invoice:{_key1:"导入发票",_key2:"请上传发票",_key3:"发票",_key4:"请上传发票.",_key5:`
  #### 帮助
  - 请上传符合格式的发票.
    `},gpn_newddl:{_key1:"新建枚举/外键字段",_key10:"外部数据源(外键)字段",_key11:"新建外键字段",_key12:"输入字段ID",_key13:"字段ID",_key14:"英文字母或者下划线开头.",_key15:"字典库维护",_key16:"数据源维护",_key17:"字段在表单已经存在",_key18:"字段在表单已经存在",_key19:`
  #### 帮助
  - 枚举库维护, 进入枚举库后，在工具栏点击新建按钮.
  `,_key2:"枚举字段",_key20:`
  #### 帮助
  - 数据源分为关系数据库类型的数据源与web服务的数据源.
  - 首先需要维护数据源，然后在数据源上创建字典.
  `,_key21:`
  #### 帮助
  - 字典表管理,在数据源上创建字典表.
  - 如果没有数据源，请首先创建数据源.
  `,_key22:`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `,_key23:`
  #### 帮助 
  - 待完善.
  `,_key24:`
  #### 帮助
  - 请输入要生成的字段名, 格式:英文字母开头下划线数字.
  - 该名称将会是数据库的真实字段.
  `,_key25:`
  #### 帮助
  - 请选择一个外键字典表，如果没有请在左侧创建一个字典表.
  - 创建外键字段,必须选定外键的字典表.
  - 列出来的都是无参数的字典.

  #### 关于外键字典表
  - 具有编码，名称数据我们称为字典表，比如：片区、省份、税种、税目、部门.
  - 创建外键字典表必须依托一个数据源.
  - 从其他系统获得的数据, 
  - 外键字典表可以链接到

  #### 字典数据来源类型
  - SQL语句：从关系数据库中获得来的.
  - WebApi: 通过web服务获得.
  - Javascript: 通过脚本的function方法获得.
  - ccform内置的数据维护,维护在ccbpm系统中的字典.

  #### 两种格式数据格式
  - 编号名称格式: 比如片区、省份.
  - 树结构模式: 比如部门、产品目录树.
  #### 数据源的类型
  - 关系数据库
  - web服务.

  `,_key26:`
  #### 帮助 
   - 选择枚举库的枚举.
   - 如果没有该数据，请点击枚举库管理，新建枚举.
  #### 定义.
   - 枚举分为int类型的枚举与string类型的枚举.
   - Int类型的枚举:政治面貌, 0=群众1=团员,2=党员.
   - String类型的枚举:政治面貌, qz=群众 ty=团员, dy=党员 .
   - 格式为(Item用逗号分开): 事假,病假,婚假,其它

  #### 枚举的存储
   - 枚举主表: Sys_EnumMain 
   - 枚举从表: Sys_Enum
  `,_key27:`
  #### 帮助
   - 填写格式: 枚举值=枚举标签; 
   - 例如: ty=团员,dy=党员,qz=群众
   - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
   - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
   - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
   - abc字段存储的是标记, abcT存储的是标签.
   - 这一点与外部数据源存储一致.
    `,_key28:`
  #### 帮助
  - int类型
 - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员， 1是党员，2是群众，这样就可以自己定义枚举值.
 - string类型
  - 填写格式2: @ty=团员@dy=党员@qz=群众
  - 系统解析为: ty是团员， dy是党员，qz是群众.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型或者string类型的字段，用于存储枚举的数据.
    `,_key29:`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `,_key3:"新建枚举字段",_key4:"输入字段ID",_key5:"字段ID",_key6:"英文字母或者下划线开头.",_key7:"新建枚举",_key8:"枚举库维护",_key9:"枚举库维护(GL)"},gpn_newfrm:{_key1:"新建表单",_key10:"表单名称",_key11:"存储表",_key12:"Vsto模式Excel表单",_key13:"表单ID",_key14:"表单名称",_key15:"存储表",_key16:"Vsto模式Word表单",_key17:"表单ID",_key18:"表单名称",_key19:"存储表",_key2:"流程表单",_key20:"AI大文本表单",_key21:"表单ID",_key22:"表单名称",_key23:"存储表",_key24:"Wps表单(开发中)",_key25:"表单ID",_key26:"表单名称",_key27:"存储表",_key28:"嵌入式表单",_key29:"表单ID",_key3:"仅仅为绑定流程节点上需求而创建的表单.",_key30:"表单名称",_key31:"节点1",_key32:"节点2",_key33:"节点3",_key34:`
 #### 帮助 
   - 实体是管理对象. 比如固定资产管理、合同管理、人力学生、项目等.
   - 实体的基础管理就是对它的增、删、改、查. 
   - 对实体的管理包括实体的流程管理、相关功能管理、方法管理三部分.
   - 实体不能绑定到流程节点上,单据与独立表单可以.
   - 通过对外提供url模式的api接口,绑定到菜单里, 实体与流程的关系请参考: http://doc.ccbpm.cn
   #### 数据库字段
   - 实体数据存储在数据表里,数据表的字段分为系统字段+业务字段.
   - 比如： 编号、名称、创建人、创建日期、创建人部门、创建人组织就是系统字段.  实体电话、邮件、地址就是业务字段
   - No,varchar,主键,实体编号(编号的生成规则可以自定义默认为001,0002)
   - Name,varchar,实体名称
   - EntityState,int,枚举类型 -1=删除,0初始化,1=草稿,2=编辑,3=归档.
   - RecNo,varchar记录人编号,
   - RecName,varchar,记录人名称
   - DeptNo,varchar,记录人部门编号,
   - OrgNo,varchar,记录人组织
   #### 示例-车辆管理.
   - 实体列表:
   ![实体](./resource/WF/Admin/FrmLogic/EntityType5.png "屏幕截图.png")  
   - 单个记录:
   ![实体](./resource/WF/Admin/FrmLogic/EntityType5_1.png "屏幕截图.png")  
  `,_key35:`
  #### 帮助
   - 定义: 单据具有流水性质的数据增删改查,比如:报销单、请假单、出差申请单.
   - 单据与流程: 单据可以被流程节点绑定,也可也从实体上发起.
   - 基本字段: 制单人Starter、制单日期RDT、单号BillNo、标题Title、状态BillSta.
   - 单据编号:可以自动定义,存储在BillNo字段中.
   - 单据标题: 可以自定义规则，类似于流程标题.
   - 单据状态: BillState 0=草稿,1=编辑中,2=退回,3=归档.
   - 单据主键: OID 是个自动生的字段,类似于WorkID.
   - 发起人: Starter, StarterName.
   - 冗余字段: PWorkID, PFrmID父表单.
   #### 操作界面.
   1. 创建一个单据数据存储到 Frm_GenerBill 一份.
   2. 待办:单据管理
   3. 我的单据: 我发起的单据,等待我审批的单据,已经创建的单据.
   4. 发起单据: 我能创建的单据列表.
   5. 单据草稿: 启动的草稿.
   6. 近期单据: 近期发起的单据.
  `,_key36:`
  #### 帮助
   - 定义: 单据具有流水性质的数据增删改查,比如:报销单、请假单、出差申请单.
   - 单据与流程: 单据可以被流程节点绑定,也可也从实体上发起.
   - 基本字段: 制单人Starter、制单日期RDT、单号BillNo、标题Title、状态BillSta.
   - 单据编号: 可以自动定义,存储在BillNo字段中.
   - 单据标题: 可以自定义规则，类似于流程标题.
   - 单据状态: BillState 0=草稿,1=编辑中,2=退回,3=归档.
   - 单据主键: OID 是个自动生的字段,类似于WorkID.
   - 发起人: Starter, StarterName.
   - 冗余字段: PWorkID, PFrmID父表单.
   #### 操作界面.
   1. 创建一个单据数据存储到 Frm_GenerBill 一份.
   2. 待办:单据管理
   3. 我的单据: 我发起的单据,等待我审批的单据,已经创建的单据.
   4. 发起单据: 我能创建的单据列表.
   5. 单据草稿: 启动的草稿.
   6. 近期单据: 近期发起的单据.
  `,_key37:`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `,_key38:`
  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `,_key39:`
  
  #### 帮助
   - 依托于经典表单设计器进行设计.
   - 一个分组就是章.
   - 每个字段都是大块文本,就是节.
    
  `,_key4:"经典表单",_key5:"表单ID",_key6:"表单名称",_key7:"存储表",_key8:"章节表单",_key9:"表单ID"},gpn_tongqifield:{_key1:"同期字段",_key10:"字段名",_key11:"中文名",_key12:"金额",_key13:"字段名",_key14:"中文名",_key15:"日期时间",_key16:"字段名",_key17:"中文名",_key18:"日期",_key19:"字段名",_key2:"基本字段",_key20:"中文名",_key21:"开关",_key22:"字段名",_key23:"中文名",_key24:"枚举字段",_key25:"新建枚举字段",_key26:"输入字段ID",_key27:"字段ID",_key28:"英文字母或者下划线开头.",_key29:"字段已经存在",_key3:"文本字段",_key30:"创建成功",_key31:"字段在表单已经存在",_key32:"字段在表单已经存在",_key33:"附件ID[",_key34:"]已存在",_key35:"字段在表单已经存在",_key36:`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `,_key37:`
  #### 帮助
   - 整数类型数据.
  `,_key38:`
  #### 帮助
  - 数值类型数据.
  `,_key39:`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `,_key4:"字段名",_key40:`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `,_key41:`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `,_key42:`
    #### 帮助
    - 填写格式:开关类型数据.
    `,_key43:`
  #### 帮助
  - 金额类型数据; 
  `,_key44:`
  #### 帮助
  - 时间类型数据.
  `,_key45:`
  #### 帮助
  - 日期类型数据; 
  `,_key46:`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `,_key5:"中文名",_key6:"整数",_key7:"字段名",_key8:"中文名",_key9:"数值"},groupfield:{_key1:"分组容器",_key10:"父级OID",_key11:"对章节表单有效:章节表单的目录父子关系,默认为0,是跟目录.",_key12:"顺序号",_key13:"删除隶属分组的字段",_key14:"您确定要删除该分组下的所有字段吗？",_key15:"章节表单分组扩展",_key16:"设置类型：0链接到其它表单，1自定义URL",_key17:"输入对应的值",_key18:"err@该设置对章节表单有效.",_key19:"err@表单ID输入错误.",_key2:"标签",_key20:"执行成功.",_key3:"表单ID",_key4:"控件类型",_key5:"控件ID",_key6:"是否折叠(PC)",_key7:"是否折叠(Mobile)",_key8:"分组显示模式",_key9:"{'@0=显示@1=PC折叠@2=隐藏'}"},groupfielddir:{_key1:"分组容器",_key10:"err@表单ID输入错误.",_key11:"执行成功.",_key2:"标签",_key3:"表单ID",_key4:"控件类型",_key5:"控件ID",_key6:"父级OID",_key7:"对章节表单有效:章节表单的目录父子关系,默认为0,是跟目录.",_key8:"顺序号",_key9:"err@该设置对章节表单有效."},groupfieldlang:{_key1:"分组容器",_key2:"中文",_key3:"表单ID"},impexp:{gpn_frmexpimp:{_key1:"模板导入导出",_key10:"按表单ID导入",_key11:"请输入表单ID",_key12:"表单ID",_key13:"如：Frm_XXX",_key14:"导入是否只读",_key15:"导入表单模板",_key16:"请上传文件",_key17:"从实体类导入",_key18:"如：BP.Port.Emps",_key19:"导入表结构",_key2:"模板导入",_key20:"选择表",_key21:"选择字段",_key22:"导入查询",_key23:"选择字段",_key24:"Office导入",_key25:"Excel表单模板",_key26:"请上传Excel格式的表单模板",_key27:"对excel内容作为表单的字段生成",_key28:"选择模式",_key29:"选择字段",_key3:"只读",_key30:"Word表单模板",_key31:"请上传Word格式的表单模板",_key32:"表单模式",_key33:"表单模板导出",_key34:"导出xml模板",_key35:"导出Excel模板",_key36:"表单数据导出",_key37:"导出xml格式",_key38:"导出Excel格式数据",_key39:"基本信息",_key4:"可编辑",_key40:"导入成功.",_key41:"字段:",_key42:"已经存在.",_key43:"字段:",_key44:"导入成功.",_key45:"导入信息如下:",_key46:"尚未实现.",_key47:`
  #### 帮助
   - 选择的模版文件必须是驰骋表单引擎导出的格式为 .xml 的文件.
   - **导入后会清空当前设计的元素.**
  `,_key48:`
  #### 帮助
   - 选择下列节点所绑定的表单进行导入.
   
  `,_key49:`
  #### 帮助
   - 选择从表单库导入的表单是否可编辑.
   
  `,_key5:"从节点上导入",_key50:`
  #### 帮助
  - 从数据表结构导入字段然后生成表单.
  - 选择表结构.
  `,_key51:`
  #### 帮助
  - 选择表.
  `,_key52:`
  #### 帮助
  - 选择字段.
  `,_key53:`
  #### 帮助
  - 根据实体类的属性进行导入.
  `,_key54:`
  #### 帮助
   - 表单导出.
   - 请点击下一步进行下载.  
  `,_key55:`
   #### 帮助
   - 视频教程：https://drive.weixin.qq.com/s?k=AOsAZQczAAY4qqF3E1
   - 此功能使用到了OFFICE API,后台只能发布在安装office或wps的windows系统中
   - 此功能只支持docx操作
   - 通过识别定义的标志对word进行解析操作
       1.自动生成表单
       2.自动生成rtf模版，在运行=》列表 ，双击已生成的数据时 可以在左侧看到“rtf生成文档”打印按钮
   #### 标志介绍
   - .XY （表格标志）
       第一行第一列单元格内容以.XY结尾 (行标题和列标题共同组成主表字段，数据以表单的形式逐个录入)
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/xy1.png "屏幕截图.png") 
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/xy2.png "屏幕截图.png") 
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/xy3.png "屏幕截图.png") 
   - .X  （表格标志）
      第一行第一列单元格内容以.X结尾(行标题组成主表字段，数据以表单的形式逐个录入)
     ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/x1.png "屏幕截图.png") 
   - .T  （表格标志）
      第一行第一列单元格内容以.T结尾 (行标题组成主表字段，数据以表单的形式逐个录入) 
     ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/t1.png "屏幕截图.png") 
   - .DTL （表格标志）  
      第一行第一列单元格内容以.DTL结尾(行标题组成主表字段，数据以表格形式插入多行数据)
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/dtl.png "屏幕截图.png") 
   - .* (表格标志)
      以此开头的单元格内容会保留原数据不会处理  
   - #PIC# （图片标志）
      在word文档需要插入图片的地方录入此标志(支持多图片上传)
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/pic.png "屏幕截图.png") 
  `,_key6:"导入是否只读",_key7:"从其它流程导入",_key8:"从表单库导入",_key9:"导入是否只读"}},mapattrs:{frmeledb:{_key1:"表单元素扩展DB"},frmimgath:{_key1:"图片附件",_key2:"表单ID",_key3:"控件ID",_key4:"中文名称",_key5:"是否可编辑",_key6:"是否必填项"},frmrb:{_key1:"单选框",_key10:"选择后提示的信息",_key2:"表单ID",_key3:"字段",_key4:"枚举值",_key5:"标签",_key6:"是否启用",_key7:"要执行的脚本",_key8:"{'配置信息@FieldName=Sta'}",_key9:"设置的值"},gpn_int2enum:{_key1:"转成枚举字段",_key2:"转成枚举字段",_key3:"选择枚举",_key4:"设置成功,请关闭或者设置其他元素,进行编辑."},gpn_string2sfssql:{_key1:"转成数据源字段",_key2:"系统字段不能设置.",_key3:"转成数据源字段",_key4:"选择数据源",_key5:"没有外部数据源的隐藏影子字段,您确定要,名字为[",_key6:"T]的字段.",_key7:"没有影子字段,创建失败."},mapattr:{_key1:"字段属性",_key10:"{'@0=普通@1=枚举@2=外键@3=打开系统页面'}",_key11:"宽度",_key12:"高度",_key13:"最小长度",_key14:"最大长度",_key15:"绑定的信息",_key16:"绑定的Key",_key17:"绑定的Text",_key18:"是否显示合计(对从表有效)",_key19:"是否可见",_key2:"表单ID",_key20:"是否启用",_key21:"是否单独栏显示",_key22:"是否必填字段",_key23:"文本类型",_key24:"是否是大文本",_key25:"字体大小",_key26:"签字？",_key27:"编辑类型",_key28:"标识",_key29:"标识1",_key3:"属性",_key30:"标识2",_key31:"标识3",_key32:"激活提示",_key33:"单元格数量",_key34:"文本单元格数量",_key35:"行数",_key36:"显示的分组",_key37:"是否在移动端中显示",_key38:"序号",_key39:"没有判断的类型,请检查.",_key4:"描述",_key5:"默认值",_key6:"默认值类型",_key7:"控件",_key8:"数据类型",_key9:"逻辑类型"},mapattrboolean:{_key1:"Boolean字段",_key10:"高级设置",_key11:"类型强制转换",_key12:"数据类型",_key13:"string类型转化为枚举,请先转为int,由int转枚举,",_key14:"转换的类型和字段类型一致",_key15:"请输入字段转换类型",_key2:"表单ID",_key3:"字段中文名",_key4:"字段名",_key5:"默认值(是否选中？0=否,1=是)",_key6:"是否可编辑？",_key7:"激活提示",_key8:"宽度",_key9:"事件绑函数"},mapattrdataview:{_key1:"数据视图",_key2:"表单ID",_key3:"名称",_key4:"SQL语句",_key5:"设置查询语句比如:SELECT No,Name,Addr,Email FROM WF_Emp WHERE FK_Dept=@WebUser.DeptNo ",_key6:"中文对应",_key7:"{'@No=编号@Name=名称@Addr=地址@Email=邮件'}",_key8:"宽度",_key9:"序号"},mapattrdt:{_key1:"日期字段",_key10:"是否必填项？",_key11:"格式",_key12:"激活提示",_key13:"移动端:标题独占一行?",_key14:"基本设置",_key15:"事件绑函数",_key16:"类型强制转换",_key17:"数据类型",_key18:"string类型转化为枚举,请先转为int,由int转枚举,",_key19:"转换的类型和字段类型一致",_key2:"实体标识",_key20:"请输入字段转换类型",_key3:"字段中文名",_key4:"字段名",_key5:"数据类型",_key6:"默认值",_key7:"@RDT为当前日期",_key8:"是否可见？",_key9:"是否可编辑？"},mapattrenum:{_key1:"枚举字段",_key10:"是否可见?",_key11:"是否可编辑?",_key12:"是否必填项？",_key13:"移动端:标题独占一行?",_key14:"从表:选择项目不允许重复?",_key15:`
    #### 帮助
    - 在从表的输入过程中，该列不允许重复输入。
    - 比如:初步原因分析,在多行数据,该单据的从表数据不能重复.
    - 就是说不能一个item出现在从表记录中两次.
    `,_key16:"基本设置",_key17:"事件绑函数",_key18:"填充设置",_key19:"枚举值",_key2:"基础信息",_key20:"编辑枚举值",_key21:"编辑枚举值",_key22:"枚举值颜色",_key23:"国际化",_key24:"AI翻译辅助",_key25:"请输入要翻译的语言编号en英语,ft繁体,ja日本",_key26:"枚举:",_key27:"翻译成功，请关闭列表。",_key3:"表单ID",_key4:"字段中文名",_key5:"字段名",_key6:"枚举ID",_key7:"默认值",_key8:"宽度",_key9:"对自由表单,从表有效,显示文本框的宽度."},mapattrgener:{_key1:"字段",_key2:"字段",_key3:"描述",_key4:"中文",_key5:"关联",_key6:"表单ID"},mapattrlang:{_key1:"字段",_key2:"中文",_key3:"表单ID"},mapattrnum:{_key1:"数值字段",_key10:"是否必填项？",_key11:"激活提示",_key12:"宽度",_key13:"高度",_key14:"最小值",_key15:"最大值",_key16:"步长",_key17:"移动端:标题独占一行?",_key18:"基本设置",_key19:"事件绑函数",_key2:"实体标识",_key20:"数值域颜色",_key21:"从表相关",_key22:"高级",_key23:"类型转换",_key24:"数据类型",_key25:"转换的类型和字段类型一致",_key26:"请输入字段转换类型",_key3:"字段中文名",_key4:"字段名",_key5:"数据类型",_key6:"默认值",_key7:"小数位数",_key8:"是否可见？",_key9:"是否可编辑？"},mapattrsfsql:{_key1:"外部数据源字段",_key10:"是否必填项？",_key11:"外键表属性",_key12:"事件绑函数",_key2:"表单ID",_key3:"字段中文名",_key4:"字段名",_key5:"外键SFTable",_key6:"默认值",_key7:"宽度",_key8:"可见",_key9:"是否可编辑？"},mapattrsftable:{_key1:"外键字段",_key10:"是否必填项？",_key11:"外键表属性",_key12:"高级JS设置",_key13:"事件绑函数",_key2:"表单ID",_key3:"中文名",_key4:"字段名",_key5:"类型",_key6:"外键SFTable",_key7:"宽度",_key8:"是否可见",_key9:"是否可编辑？"},mapattrstring:{_key1:"文本字段",_key10:"定义该字段的字节长度.",_key11:"是否可见？",_key12:"对于不可见的字段可以在隐藏功能的栏目里找到这些字段进行编辑或者删除.",_key13:"是否可编辑？",_key14:"不可编辑,让该字段设置为只读.",_key15:"是否必填项？",_key16:"是否加密保存到数据库",_key17:"保存数据库加密,展示时解密,需要客户在DataUser/OverrideFiles/CCFormRef.ts中自定义处理加密解密功能.",_key18:"外观设置",_key19:"宽度",_key2:"基本设置",_key20:"对自由表单,从表有效,显示文本框的宽度.",_key21:"高度",_key22:"图标",_key23:"激活提示",_key24:"在文本框输入的时候显示在文本框背景的提示文字,也就是文本框的 placeholder 的值.",_key25:"移动端:标题独占一行?",_key26:"基本设置",_key27:"事件绑函数",_key28:"选择输入",_key29:"高级设置",_key3:"表单ID",_key30:"字段重命名",_key31:"字段重命名为?",_key32:"如果是节点表单,系统就会把该流程上的所有同名的字段都会重命名,包括NDxxxRpt表单.",_key33:"中文名重命名",_key34:"字段重命名为?",_key35:"如果是节点表单,系统就会把该流程上的所有同名的字段都会重命名,包括NDxxxRpt表单.",_key36:"类型强制转换",_key37:"数据类型",_key38:"string类型转化为枚举,请先转为int,由int转枚举,",_key39:"转成签批组件",_key4:"字段中文名",_key40:"确定要执行吗？执行后关闭窗口，刷新一下设计器.",_key41:`
  #### 说明
  - 输入类型:格式:int,float,double,date,datetime,boolean,money
   -  string类型的字段转化为数值类型的字段，如果已经有非数值数据可能会错误，导致转化失败.
   -  转化之前，系统讲把 null 或者为空白字符 数据设置为 '0', 执行转换.
   -  如果转化失败：系统将按照如下步骤处理.
   -  1. 把该字段重命名,比如:ABC1.
   -  2. 创建一个同名的指定转换类型的字段.
   -  3. 遍历ABC1 数据，进行对应ABC字段转换更新，更新不成功的设置为0.
  `,_key42:"err@字段没有重命名",_key43:"执行成功，请关闭页面，刷新F5设计器。",_key44:"err@请输入不同的名字.",_key45:"请输入字段转换类型",_key46:"转换的类型和字段类型一致",_key47:"请输入字段转换类型",_key5:"字段名",_key6:"系统默认值",_key7:"默认值表达式",_key8:"最小长度",_key9:"最大长度"}},mapdata:{_key1:"表单注册",_key10:"经典表单显示的列",_key11:"表单树类别",_key12:"表单类型",_key13:"表单展示方式",_key14:"业务类型",_key15:"是否启用自定义js函数？",_key16:"应用类型",_key17:"数据源",_key18:"表单Body属性",_key19:"文本内容溢出处理",_key2:"编号",_key20:"{'@0=不换行(tooltip)@1=换行'}",_key21:"从表展现",_key22:"{'@0=不展现@1=平铺模式展现行中间@2=Tab模式展现行中间'}",_key23:"列表展现",_key24:"字段",_key25:"序号",_key26:"版本号",_key27:"流程控件",_key28:"序号",_key29:"实体编号规则",_key3:"描述",_key4:"事件实体",_key5:"实体主键",_key6:"存储表",_key7:"表存储模式",_key8:"连接(对嵌入式表单有效)",_key9:"从表",attrdt:{_key1:"日期字段",_key10:"外观设置",_key11:"激活提示",_key2:"基本设置",_key3:"表单ID",_key4:"字段名",_key5:"字段中文名",_key6:"默认值表达式",_key7:"可见？",_key8:"可编辑？",_key9:"是否必填字段"},attrenum:{_key1:"枚举字段",_key10:"控件类型",_key11:"{'@1=下拉框2=单选按钮'}",_key2:"基本设置",_key3:"表单ID",_key4:"字段中文名",_key5:"字段名",_key6:"默认值",_key7:"可编辑？",_key8:"是否必填字段",_key9:"枚举值"},attrhide:{_key1:"隐藏字段",_key10:"是否可编辑？",_key11:"外观设置",_key12:"宽度",_key13:"高度",_key14:"激活提示",_key2:"基本设置",_key3:"表单ID",_key4:"字段中文名",_key5:"字段名",_key6:"默认值表达式",_key7:"最小长度",_key8:"最大长度",_key9:"是否可见？"},attrnum:{_key1:"数值字段",_key10:"外观",_key11:"宽度",_key12:"激活提示",_key2:"基本设置",_key3:"表单ID",_key4:"字段中文名",_key5:"字段名",_key6:"默认值",_key7:"可见？",_key8:"可编辑？",_key9:"是否必填字段"},attrsfsql:{_key1:"外部数据源",_key10:"外观设置",_key11:"宽度",_key12:"激活提示",_key2:"基本设置",_key3:"表单ID",_key4:"字段中文名",_key5:"字段名",_key6:"默认值",_key7:"可见？",_key8:"可编辑？",_key9:"可见？"},attrsftable:{_key1:"外键字段",_key10:"宽度",_key11:"激活提示",_key2:"基本设置",_key3:"表单ID",_key4:"字段中文名",_key5:"字段名",_key6:"默认值",_key7:"可见？",_key8:"可编辑？",_key9:"外观设置"},attrstring:{_key1:"文本字段",_key10:"可编辑？",_key11:"是否必填字段",_key12:"外观设置",_key13:"宽度",_key14:"高度",_key15:"激活提示",_key2:"基本设置",_key3:"表单ID",_key4:"字段中文名",_key5:"字段名",_key6:"默认值表达式",_key7:"最小长度",_key8:"最大长度",_key9:"可见？"},frmevent:{gpn_event:{_key1:"新建事件",_key10:"请求接口名称",_key11:"我的WebApi接口",_key12:"比如:执行付款,修改成删除状态",_key13:"数据源管理",_key14:"数据源维护ToUrl",_key15:"无",_key16:`
  #### 帮助
  - 执行WebApi定义的逻辑业务.
  #### Demo
  - 设置的: http://192.168.10:1000/xx?JinE=@JinE
  - 系统执行的: http://192.168.10:1000/xx?JinE=1001&WrokID=1000&FlowNo=009&NodeID=905&Token=xxxxxx
  - 说明：系统就会自动补充上系统参数. WorkID,FlowNo,NodeID,Token 数据.
  -  如果配置了@+字段名,系统就会自动替换下来.
  #### 返回值约定
  - err@xxxxxx 错误信息，抛出的异常信息.
  - info@xxxxx 执行成功的信息.
  - 其他的信息，系统也会提示出来按照info@计算。
`,_key17:`
  #### 帮助
  - 执行在后台封装好的过程.
`,_key18:`
  #### 帮助
  - 请选择数据库类型的数据源。
  - 在执行内容里填写一个存储过程名称，注意表达式支持变量。如： EXEC YourProName @OID
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/StoreProcedure.png "屏幕截图.png")  
`,_key19:`
#### 帮助
- ccbpm提供了一个让后台开发人员使用的代码表达业务逻辑实现的方式,业务单元是其中的一种.
- 定义: 处理一段业务逻辑脚本, 我们称为业务单元,比如:付款,出库. 
- 这个业务模块有通用性,可以被很多流程所调用,我们把它封装为一个业务单元.
- 这个代码块从一个基类上继承下来（BP.Sys.BuessUnitBase）. 按照要求重写方法. 
- 在配置的时候，ccbpm通过基类的反射功能，放入到下拉框，方便流程设计人员进行选择配置.
#### DEMO
- 定义一个子类，如下图:
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/UnitDemo.png "屏幕截图.png")  
- 在BP类里定义一个业务单元类 如下图中的 出库信息初始化 BuessUnitFrmND1407 ，继承自 BP.Sys.BuessUnitBase
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/BuessUnitBase.Java.png "屏幕截图.png")  
- 在后台选择这个类配置到表单事件中。
`,_key2:"新建事件",_key20:`
#### 帮助
- 首先要写一个子类，从指定的基类上集成下来.
- 1. for c# 改基类为：BP.WF.FlowEventBase， 请参考文档尾部的代码模板。
- 2. for java 改基类为: bp.wf.FlowEventBase ， 请参考文档尾部的代码模板。
- 3. 在子类里重写这些事件, 利用这些事件完成您的业务逻辑。
`,_key21:`
#### 帮助
- 返回一行数据的json格式的数据源.
- 在执行内容里设置一个http://myserver/Do.aspx?DoType=aaaaa，创建一个Do.aspx 根据DoType 标记这不同的内容处理。
- 如果顺利处理了就返回空，出现异常一定要返回: Error+”异常信息。”
- 处理返回值用: this.Response.Write("Error:"+msg); 方法.
- Ccform 处理的机制是，使用 HttpWebRequest 类静默的执行URL ,然后获取返回的内容。如果检查到前几个字符是Error 就认为是异常ccform 就会抛出异常。
#### 系统参数：
- 您定义的url比如为 /App/DoUrl.aspx?ABC=123 , 系统会在之后增加一些参数，这些参数叫系统参数。实际执行的url为。
- http://yourserver/App/DoUrl.aspx?ABC=123&UserNo=xy&SID=xxxxx&FK_Dept=1010&FK_Unit=10&EntityName=ND101&EntityPK=OID&EntityPKVal=12333& FK_Event=xxxxxx
`,_key22:"创建工作ID后",_key23:"流程结束前",_key24:"流程结束后",_key25:"流程删除前",_key26:"流程删除后",_key27:"创建流程实例时",_key28:"工作到达",_key29:"当节点发送前",_key3:"数据源模式",_key30:"节点发送成功时",_key31:"节点发送失败时",_key32:"当节点退回前",_key33:"退回后",_key34:"退回到当前节点后",_key35:"当节点撤销发送前",_key36:"当节点撤销发送后",_key37:"工作打开后",_key38:"从表保存前",_key39:"从表保存后",_key4:"输入过程名称:",_key40:"从表删除前",_key41:"从表删除后",_key42:"归档前",_key43:"归档后",_key44:"启动审核",_key45:"审核结束后",_key46:"撤销审核",_key47:"回滚前",_key48:"表单载入前",_key49:"节点表单载入后",_key5:"比如:excec mypro",_key50:"当表单保存前",_key51:"当表单保存后",_key52:"当表单删除前",_key53:"当表单删除后",_key54:"表单载入前",_key55:"节点表单载入后",_key56:"当表单保存前",_key57:"当表单保存后",_key58:"当表单删除前",_key59:"当表单删除后",_key6:"业务单元-BuessUnit",_key7:"执行自定义过程",_key8:"事件类-EventBase",_key9:"执行WebApi"},sysevent:{_key1:"系统事件",_key10:"执行内容",_key11:"执行内容",_key12:"数据源",_key2:"关联主键",_key3:"事件类型(0=表单事件,1=节点2=流程事件)",_key4:"关联的流程编号",_key5:`
    #### 帮助
    - 事件编号是一个固定的值.
    - 流程事件:
    - FlowOverBefore,FlowOverAfter等.
    - 节点事件:
    - SendWhen,SendErr,等.
    - 表单事件:
    - FrmLoadBefore,FrmLoadAfter等.
    `,_key6:"事件编号",_key7:"事件名称",_key8:"执行类型",_key9:"类型名称"},syseventbuessunit:{_key1:"业务单元",_key2:"关键值",_key3:"事件编号",_key4:"事件名称",_key5:"执行类型",_key6:"执行类型T",_key7:"业务单元",_key8:"名称"},syseventdbsrc:{_key1:"数据源事件",_key2:"关键值",_key3:"事件ID",_key4:"事件名称",_key5:"执行ID",_key6:"执行标记",_key7:"数据源",_key8:`
    #### 帮助
    - 请填写SQL或者存储过程
    - 支持ccbpm表达式.
    #### SQL的demo.
    - 支持ccbpm表达式.
    - UPDATE MyTable SET XXX='@QingJiaTianshu', DoWorkerID='@WebUser.No', 
        DoWorkerName='@WebUser.Name', DoWorkerDept='@WebUser.DeptNo',
       WHERE xxxx=@WorkID
    #### 存储过程DEMO
    - 填写不同数据库执行存储过程的SQL命令即可，有参数就正常写，无参不加.如：
    - MySql:Call procedure_name(@OlD).
    - SqlServer：EXEC procedure_name(@OlD);
    - 执行的结果返回string类型的数据，如果
    `,_key9:"SQL/存储过程"},syseventeventbase:{_key1:"事件基类",_key2:"关键值",_key3:"执行标记",_key4:"执行标记",_key5:`
    #### 帮助
    - 请填写SQL或者存储过程
    - 支持ccbpm表达式.
    #### SQL的demo.
    - 支持ccbpm表达式.
    - UPDATE MyTable SET XXX='@QingJiaTianshu', DoWorkerID='@WebUser.No', 
        DoWorkerName='@WebUser.Name', DoWorkerDept='@WebUser.DeptNo',
       WHERE xxxx=@WorkID
    #### 存储过程DEMO
    - @yln 完善.
    - 执行的结果返回string类型的数据，如果
    `,_key6:"事件基类"},syseventsfproc:{_key1:"服务事件",_key2:"关键值",_key3:"事件标记",_key4:"事件名称",_key5:"执行标记",_key6:"执行标记T",_key7:"过程编号",_key8:"过程名称T"},syseventsfwebapi:{_key1:"服务事件",_key10:"WebAPI配置",_key11:"请求模式",_key12:"数据格式",_key13:"{'@0=From格式@1=JSON格式'}",_key14:"接口地址",_key15:"POST内容",_key16:"Header内容",_key17:"测试设置",_key18:"测试参数",_key19:"备注",_key2:"关键值",_key20:"测试实例",_key21:`
  ### 帮助  
  
  #### POST模式  
  - 输入完整的URL，例如: \`http://ccbpm.cn:9090?xx=@FK_Flow&xx=@WebUser.No&xx=@WebUser.Name&...\`  
    （注意：这里只展示了部分参数，实际使用时需要包含所有必要的参数）  
  - 全量模式会对表单的全部字段数据进行格式封装，例如JSON格式：  
    \`\`\`json  
    {  
      "AtPara": "",  
      "SQR": "admin",  
      "Rec": "admin",  
      "RDT": "2024-05-14",  
      ...  
    }  
    \`\`\`  
  - Java接口定义规则：  
    \`\`\`java  
    @PostMapping("/ceshi")  
    @ResponseBody  
    public Object ceshi(@RequestBody Map<String, Object> map, String token, String nodeId) {  
      // 方法实现  
    }  
    \`\`\`  
  - .NET接口定义规则：  
    \`\`\`csharp  
    [HttpPost]  
    public object ceshi([FromBody] dynamic data, string token, string workId) {  
      // 方法实现  
    }  
    \`\`\`  
  
  #### GET模式  
  - 输入完整的URL，与POST模式类似，但通常不包含请求体。  
  
  ### 返回值格式  
  - 成功时：  
    \`\`\`json  
    {  
      "message": "执行成功",  
      "code": 200,  
      "data": "",  
      "msg": "具体执行成功的消息（可选）"  
    }  
    \`\`\`  
  - 失败时：  
    \`\`\`json  
    {  
      "message": "执行失败",  
      "code": 500,  
      "data": "",  
      "msg": "具体执行失败的消息"  
    }  
    \`\`\`  
`,_key3:"事件标记",_key4:"事件名称",_key5:"执行标记",_key6:"执行标记T",_key7:"表单ID",_key8:"流程编号",_key9:"节点ID"},syseventurl:{_key1:"服务事件",_key2:"关键值",_key3:"事件标记",_key4:"事件名称",_key5:"执行标记",_key6:"执行标记",_key7:`
    #### 帮助
    - 请填写SQL或者存储过程
    - 支持ccbpm表达式.
    #### SQL的demo.
    - 支持ccbpm表达式.
    - UPDATE MyTable SET XXX='@QingJiaTianshu', DoWorkerID='@WebUser.No', 
        DoWorkerName='@WebUser.Name', DoWorkerDept='@WebUser.DeptNo',
       WHERE xxxx=@WorkID
    #### 存储过程DEMO
    - @yln 完善.
    - 执行的结果返回string类型的数据，如果
    `}},frmreferencepanel:{gpe_frmreferencepanel:{_key1:"参考面板",_key10:"请输入url.",_key11:"动态Html脚本",_key12:"请输入html内容.",_key13:`
  #### 帮助
   - 用户在录入表单的时候，需要参考一些数据，这些数据在其他系统里，为了方便客户能查看到这些数据，就可以需要使用这个自定义面板。
   - 参考面板就是为了获取其他系统与当前表单相关联的数据而设计的。
  `,_key14:`
  #### 帮助
   - 输入HTML内容
  `,_key2:"静态展示",_key3:"禁用",_key4:"静态Html脚本",_key5:"请输入html内容",_key6:"静态框架Url",_key7:"请输入url.",_key8:"动态展示",_key9:"动态Url"}},mapdataver:{gpn_mapdataver:{_key1:"新建表单版本",_key2:"新建表单版本",_key3:"新建表单版本",_key4:"您确定要创建新版本吗？",_key5:`
  #### 帮助
  - 表单版本.
  - 记录表单目前的版本号。包括创建人，创新时间等信息。
  - 当表单增加了字段后，可以创建新的版本，而再运行此表单时，所运行的版本号就为新的版本号。
  - 在一个时间内只有一个运行的版本，所运行的版本不一定是最新的版本。
  
  #### 应用场景
  - 比如出库流程，当运行一段时间后，需要增加出库商品批号。当在表单中增加这个字段后，就可以在表单属性中增加一个新的版本号。
  - 那么再进行出库操作时，就运行新版本的表单。

  #### 数据结构

  - 新增数据版本后，数据信息存入到AtPara字段里.

`},mapdataver:{_key1:"表单模板版本管理",_key10:"创建人",_key11:"创建人",_key12:"创建原因",_key13:"记录时间",_key14:"设置主版本",_key15:"您确定要设置吗?",_key2:"表单ID",_key3:"版本号",_key4:"主版本?",_key5:"数据行数",_key6:"字段数",_key7:"从表数",_key8:"附件数",_key9:"逻辑数"}},mapfrmfool:{_key1:"表单属性",_key10:"数据源",_key11:"自定义URL",_key12:"表单共享方案",_key13:"共享组织",_key14:"组织名称",_key15:"外观",_key16:"显示列数",_key17:"表单宽度",_key18:"展示方式",_key19:"{'@0=普通方式@1=页签方式@2=从表页签合并'}",_key2:"基本属性",_key20:"图标",_key21:"是否启用自定义js函数?",_key22:"设计者信息",_key23:"版本号",_key24:"序号",_key25:"基本功能",_key26:"表单事件",_key27:"版本管理",_key28:"隐藏字段",_key29:"模板打印",_key3:"表单编号",_key30:"模板打印",_key31:"批量修改",_key32:"文本字段",_key33:"整数字段",_key34:"浮点字段",_key35:"金额",_key36:"日期",_key37:"日期时间",_key38:"枚举字段",_key39:"外部数据源",_key4:"提示:",_key40:"国际化",_key41:"分组",_key42:"字段",_key43:"从表",_key44:"附件",_key45:"自动翻译",_key46:"请输入要翻译的语言编号en英语,ft繁体,ja日本",_key47:"方法分组",_key48:"方法",_key49:"分组标签",_key5:`	
1. 该表单把数据存储到那个表里.`,_key50:"字段名称",_key51:"附件名称",_key52:"枚举",_key53:"从表",_key54:"从表字段",_key55:"枚举值",_key56:"自动翻译成功.",_key57:"开始翻译[",_key58:"检查结果如下..xxxxxxxxxxxxxx@xxxxxxx  @xxxxxxxxxx",_key6:`	
2. 该表必须有一个int64未的OID列作为主键..`,_key7:`	
3. 如果指定了一个不存在的表,系统就会自动创建上.`,_key8:"存储表",_key9:"名称"},pageloadfull:{gpe_pageloadfullddl:{_key1:"装载填充",_key2:"字典维护",_key3:"装载填充",_key4:"不设置(默认)",_key5:"自定义填充",_key6:"绑定字典填充",_key7:"字典维护",_key8:`
 
  #### 帮助
   - 不设置(默认)：不对主表数据进行填充。
   - 设置下拉框填充：返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
  
  `,_key9:`
  #### 帮助
   - 填充下拉框的SQL。
   - 返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
   - 实例(选择的人员的角色下拉框)： SELECT B.FK_Station AS No, A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE B.FK_Emp='@Key' AND B.Station=A.No
   - @Key 系统约定的选择的编号。
  `},gpe_pageloadfulldtl:{_key1:"装载填充从表",_key2:"装载填充",_key3:"不设置(默认)",_key4:"按SQL填充",_key5:"按照查询填充",_key6:`

  #### 帮助
   - 不设置(默认)：不对从表数据进行填充。
   - 设置从表填充：返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
  
  `,_key7:`
  #### 帮助
   - 填充从表的SQL。
   - 返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
   - 实例:SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP
   - MingCheng 是表单的字段名
   - 这个数据源就会清空的方式复制到从表里面去。
  `},gpe_pageloadfullmaintable:{_key1:"装载填充",_key2:"装载填充",_key3:"不设置",_key4:"按照SQL填充",_key5:"按照查询填充",_key6:`
  #### 帮助
   - 定义:当表单加载的时，给当前表单一些数据填充到控件上，我们称为装载填充.
   - 不设置(默认)：不对主表数据进行填充。
   - 一个表单的控件分为主表，从表、主表的下拉框框数据。
   #### 应用场景
   - 比如填写申请单的时候，需要把自己的地址、邮件、电话信息设置的表单上。
   - 格式: SELECT Email, Addr, Tel FROM MyTable WHERE EmpNo='@WebUer.No' 
   - 返回一行一列的数据，列名与字段名对应的上.
   #### 其他说明
   - 在2022年以前的版本，在一个表单属性上设置装载填充，填充主表数据，从表数据，下拉框数据。
   - 在vue3以后的版本，这些装载填充功能，分配到各个控件属性中了。
  `,_key7:`
  #### 帮助
   - 请点击【编辑】按钮执行编辑填充主表数据信息.
   - 填写格式，点击字段icon帮助.
  `},pageloadfull:{_key1:"装载填充主表",_key2:"填充主表",_key3:"数据源",_key4:"执行内容",_key5:"确定后执行的JS",_key6:`
  #### 执行内容
   - 首先要选择数据源,根据数据源填写执行内容.
   - 执行内容后返回的是数据源，对数据源要要求是一行一列数据.
  #### SQL格式
   - SQL填写帮助.
   - 必须返回一行数据的 SQL或者数据源.
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP WHERE No='@WebUser.No'
   - @WebUser.No 系统约定的标记。
   - @WorkID 替换流程中的数据
  #### URL格式
   - 必须返回一行数据的的json格式的数据源。
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： /App/Handler.ashx?DoType=EmpFull&Key=@Key
   - @Key 就是指选择的主键. 是系统约定的标记。
  #### 特别注意
  - 如果单据或者独立表单绑定了节点，他的启用受到节点与表单关系的限制，在有的节点不需要填充。
  - 系统默认节点绑定了表单，是不填充的。

  `,_key7:`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法()。
   - 用户数据返回填充后，对数据的处理。
   `}}},mapdtl:{_key1:"明细",_key10:"工作模式",_key11:"使用版本",_key12:"初始化行数",_key13:"是否启用分组字段",_key14:"是否显示合计？",_key15:"是否显示序号？",_key16:"是否允许Copy数据",_key17:"是否是合流汇总",_key18:"是否只读？",_key19:"是否显示标题？",_key2:"编号",_key20:"是否可见",_key21:"是否可以插入行？",_key22:"是否可以删除行",_key23:"是否可以更新？",_key24:"是否启用通过审核功能?",_key25:"是否复制第一行数据？",_key26:"行初始化字段",_key27:"列表数据显示格式",_key28:"数据开放类型",_key29:"查询字段",_key3:"描述",_key30:"开放参数",_key31:"列表数据显示格式",_key32:"行数据显示格式",_key33:"自定义Url",_key34:"移动端数据显示格式",_key35:"移动端列表显示字段",_key36:"高度",_key37:"表单宽度",_key38:"表单高度",_key39:"最小从表集合",_key4:"别名",_key40:"批量编辑规则",_key41:"批量编辑字段",_key42:"是否启用超链接",_key43:"超连接标签",_key44:"连接目标",_key45:"连接URL",_key46:"过滤SQL表达式",_key47:"排序字段",_key48:"节点(用户独立表单权限控制)",_key49:"显示的列",_key5:"主表",_key50:"默认为空,全部显示,如果配置了就按照配置的计算,格式为:field1,field2",_key51:"配置后将在从表左侧显示固定列(不随滚动条滚动)，格式为:field1,field2,field3",_key52:"固定列（左侧）",_key53:"导入规则",_key54:"查询SQL",_key55:"初始化SQL",_key56:"数据填充SQL",_key57:"字段中文名",_key58:"列自动计算表达式",_key59:"VSTO编辑模式",_key6:"物理表",_key60:"VSTO编辑参数",_key7:"分组字段",_key8:"关联的主键",_key9:"映射的事件实体类",editmodel:{gpe_editmodel:{_key1:"编辑模式",_key2:"展示模式",_key3:"表格模式(默认)",_key4:"经典表单",_key5:`  
  #### 帮助
  - 使用表格的方式编辑数据，如下图.
  - 适用于列较少，数据量小，编辑简单直观. 
  #### 图例
  - 表格模式
  -
  `,_key6:`
  #### 帮助
  - 使用表单的方式编辑数据，如下图.
  - 适用于列较多，有孙表，编辑新建需要弹窗.  
  #### 列表图例
  - 点击红色的区域，新建与编辑.
  - 列表的数据都是只读的.
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "表格模式")  
  #### 编辑图例
  - 从表就是一个新的表单.
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card2.png "表格模式")  
  - 可以使用【保存并新建】，【删除】等操作.
  `,_key7:`
  #### 帮助
  - 同经典表单，只是表单的展示不同.

  
  `}},gpe_dtlopentype:{_key1:"数据开放规则",_key10:`
  #### Help
- 只能查看自己的数据。
  `,_key11:`
  #### Help
-   场景1: 在线性流程节点中， 第1个节点的数据，能被其他节点所能看到，但是要保障存储表表名一致。
  `,_key12:`
   #### 帮助
- 场景：在同一个流程中，子线程节点可以看到分流节点的数据.  比如：分流节点有一个从表，
     子线程要看到分流节点的从表数据， 如果子线程需要新增数据，新增的数据也会汇总到干流程上去.
   `,_key13:`
  #### 帮助
- 场景1：子流程的发起是从非子线程(干流程节点)上发起的，子流程需要看到父流程的从表数据，比如：父流程上干流程节点有一个从表，子流程需要看到， 就配置这种模式.
- 场景2：子流程的发起是从子线程上发起的，子流程看到的，父流程的子线程上填写的数据。
      `,_key14:`
  #### 帮助
  - 场景1：对于工单类的流程，一批任务分配给不同的人员，下一个节点每个维修人员都只能看到自己的任务数据。DtlOpenPara 是从表的字段。
  `,_key15:`
  #### Help
  - 查询格式  @DtlOpenField = @WorkID.
  -   @DtlOpenField 默认为 RefPK , 通常情况下  RefPK=@WorkID.
  - 场景1：在父子流程中，父流程如果是分合流，子线程上启动的子流程填写的从表， 父流程的干流程节点需要看到子流程的从表数据。 就需要配置 @PFID = @WorkID.  既: 要查询的字段设置为PFID.  在从表里，需要手工的增加PFID的隐藏字段，请参考实例流程。 079，080
     `,_key16:`
  #### 帮助
- 场景1：子线程上发起的子流程上，需要查看父流程的干流程的数据，就配置这种模式.
   `,_key2:"数据开放规则",_key3:"操作员可以查看自己的数据",_key4:"按照WorkID-计算",_key5:"按照：FID-干流程ID 计算.",_key6:"PWorkID-父流程",_key7:"WorkID+指定人员账号字段.",_key8:"按照WorkID-计算并指定查询的字段",_key9:"PFID-父流程的干流程(子线程发起的子流程)"},gpe_isbatchupdate:{_key1:"批量编辑规则",_key2:"批量编辑规则",_key3:"不启用",_key4:"启用",_key5:`
  #### 帮助
  - 不启用批量编辑

  `,_key6:`
  #### 帮助
  - 选择多个可以编辑的字段，批量处理的时候显示选择的字段
  ...`},gpn_impdtlattrs:{_key1:"导入实体字段",_key2:"导入实体字段",_key3:"准备",_key4:"选择从表",_key5:"选择字段",_key6:`
  #### 帮助
  - 选择一个从表，然后导入字段.
  - 已经有的就自动创建.
  - 
  #### 配置图
  - sdfsdfsd
`,_key7:`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`,_key8:`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`},listshowmodel:{gpe_listshowmodel:{_key1:"展示模式",_key10:"3维表(上)",_key11:"固定行表格",_key12:"损益表模式",_key13:"大类小类",_key14:`
  #### 帮助
  - 定义: 从表展示方式为表格的形式。
  #### 表格模式效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelBiaoge.png "从表模式")  
  `,_key15:`
  #### 帮助
  - 定义: 从表展示方式为卡片的形式。
  - 场景：数据量比较多, 有从表.
  #### 卡片模式效果图
  - 卡片
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian.png "卡片模式")  

  #### 局部放大
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian1.png "卡片模式")  

  `,_key16:`
  #### 帮助
  - 定义: 从表展示方式为自定义URL。
  - 说明：该模式下，是当现在的从表不能满足客户对数据展现采集的要求，需要写一个自定义的url实现，但是数据还是要存储在当前从表里面来。
  - 比如：对输入的复杂的计算,目前的从表不能控制到位.
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/SelfUrl.png "自定义rul")  
  `,_key17:`
  #### 帮助
  - 表单描述: 损益表模式，左侧是一个树结构的目录，右侧有两列数值的类型数据，本期，基期（同期）.
  #### 创建步骤
  1. 首先在字典库创建一个树结构字段, =>数据源 ==>本机数据源 ==>字典 ==>新建字典 ==>选择树结构字典，并维护数据内容.
  2. 根目录数据不计算.
  3. 在当前表单里，增加一个外键类型的字段，并选择该树结构的外键字典.
  4. 在从表属性里，找到展示模式=》选择损益表的模式。

  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowMode6.png "自定义rul")  
  `,_key18:`
  #### 帮助
  - 如下图所示.
  - 从表里有三个字段，两个外键或者枚举类型的字段，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  - 从左侧开始,第1个字段是第1维度,头部是第2维度. 
  #### 表格模式效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D2.png "自定义rul")  
  - 维度1：年级.
  - 维度2：政治面貌.
  `,_key19:`
  #### 帮助
  - 如下图所示.
  - 从表里有四个字段，三个外键或者枚举类型，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Top.png "3维度左侧")  
  - 存储效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "3维度左侧")  
  `,_key2:"常规模式",_key20:`
  #### 帮助
  - 如下图所示.
  - 从表里有四个字段，三个外键或者枚举类型，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Left.png "3维度左侧")  
  - 存储效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "3维度左侧")  
  `,_key3:"表格(默认)",_key4:"卡片模式",_key5:"自定义URL",_key6:"请输入自定义的url",_key7:"报表模式",_key8:"2维表",_key9:"3维表(左)"},gpeactiveddl:{_key1:"级联下拉框",_key10:` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `,_key11:` 
   #### 说明
   - zhoupeng 补充
    `,_key12:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"表单ID",_key4:"当前字段",_key5:"联动的字段",_key6:"数据源类型",_key7:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key8:"数据源",_key9:"数据源表达式"},listshomodel2d:{_key1:"2维表字段",_key2:"从表ID",_key3:"名称",_key4:"维度1字段",_key5:"见帮助",_key6:"维度2字段",_key7:"见帮助",_key8:"数值字段",_key9:"见帮助"},listshomodel3d:{_key1:"2维表字段",_key10:"数值字段",_key11:"见帮助",_key2:"从表ID",_key3:"名称",_key4:"维度1字段",_key5:"见帮助",_key6:"维度2字段",_key7:"见帮助",_key8:"维度3字段",_key9:"见帮助"},listsort1sort2:{_key1:"大类小类",_key2:"从表ID",_key3:"名称",_key4:"维度1字段",_key5:"见帮助",_key6:"维度2字段",_key7:"见帮助"}},mapdtlext:{_key1:"从表属性",_key10:"默认与编号为同一个存储表",_key100:"行初始化字段不能包含逗号,请您修改后重新保存.",_key101:"您的’行初始化字段‘配置有误，在MapAttr没有找到[",_key102:"]字段，请您修改后重新保存.",_key103:"配置项‘行初始化字段’与‘初始化行数’不同同时设置，请您修改后重新保存.",_key11:`
  #### 帮助
   - 默认为0不分页。
   - 输入数值，对应值为从表一页条数的界限进行分页，例子：输入的5，如下图从表就按5条为界限进行分页。
  #### 效果图
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/PageSize/pageSize.png "屏幕截图.png") `,_key12:"分页",_key13:"是否只读？",_key14:"是否显示标题？",_key15:"是否可见？",_key16:"是否可以插入行？",_key17:"是否可以删除行？",_key18:"是否可以更新？",_key19:"是否可以复制行数据？",_key2:"基础信息",_key20:"{'@0=不导出'}",_key21:"{'@1=通用导出'}",_key22:"{'@2=按照约定的Rtf模版导出(\\DataUser\\TempleteOfExp\\EnName.rtf)'}",_key23:"{'@3=按照约定的excel模版导出(\\DataUser\\TempleteOfExp\\EnName.xlsx)'}",_key24:"Excel导出规则",_key25:"是否复制第一行数据？",_key26:"是否可以全屏显示",_key27:` #### 帮助 
    - 制作 excel模板, 放入到: \\DataUser\\TempleteOfImp\\从表ID.xls
   - 在excel模板中填写数据.
   - 执行导入
   #### 说明
   - 系统首先检查数据是否正确，如果有非法的数据，系统就会 0 导入.
   #### 检查内容：
    1. 数值类型的字段是否为空合法.
    1. 日期字段格式是否合理. 
    1. 枚举字段是否完整,比如：性别字段，枚举是男,女. 
    1. 外键字段(外部数据源)是否符合要求. `,_key28:"是否启用Excel导入？",_key29:` #### 帮助 
   - 发票扫描是通过OCR技术上传的发票扫描到从表数据里.
   - 若启用该组件，您需要点击从表自定义控件，插入发票组件.
   - 在执行加入后，系统自动启用该选项，在不需要扫描的节点，或者只读的情况下，不允许导入。
     `,_key3:"编号",_key30:"是否启用发票扫描？",_key31:`#### 行初始化字段
- 定义：初始化从表数据时，支持以枚举或外键字段为维度进行行数据的自动生成。
- 适用场景：当从表存在如性别、科目等枚举或外键字段时，可根据该字段的所有可选值，自动为每个值生成一行初始化数据。
- 示例1：若从表有“性别”字段，配置后将自动生成一行“男生”数据和一行“女生”数据。
- 示例2：若从表有“科目”字段，配置后将自动生成一行“语文”、一行“数学”、一行“英语”等数据。
- 使用此功能可提升数据初始化效率，确保每个枚举/外键值均有对应的行数据。`,_key32:"行初始化字段",_key33:"选择字段",_key34:"初始化行数",_key35:"装载时默认显示的行数,方便填写数据,不能与初始化字段同时使用.",_key36:"超出行数",_key37:"{'@0=不处理@1=向下顺增行@2=次页显示'}",_key38:`
  #### 新页面展示模式
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/MobileShowModel/XinYeMian.png "屏幕截图.png")
  #### 列表模式
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/MobileShowModel/LieBiao.png "屏幕截图.png") `,_key39:"默认为空,全部显示,如果配置了就按照配置的计算,格式为:field1,field2",_key4:"名称",_key40:"显示的列",_key41:"配置后将在从表左侧显示固定列(不随滚动条滚动)，格式为:field1,field2,field3",_key42:"固定列（左侧）",_key43:"列表数据显示格式",_key44:"{'@0=表格@1=卡片@2=自定义Url'}",_key45:"编辑数据方式",_key46:"{'@0=表格模式@1=经典表单'}",_key47:"格式为:第1种类型就要新建行,其他类型新建的时候弹出卡片.",_key48:"自定义Url",_key49:"导入方式",_key5:"别名",_key50:"{'@0=不导入@1=按配置模式导入@2=按照xls文件模版导入'}",_key51:"初始化SQL(初始化表格的时候的SQL数据,可以为空)",_key52:"查询SQL(SQL里必须包含@Key关键字.)",_key53:"数据填充一行数据的SQL(必须包含@Key关键字,为选择的主键)",_key54:"列的中文名称",_key55:"是否可以导入？",_key56:"超链接",_key57:"相关功能1",_key58:"超连接/功能标签",_key59:"执行类型",_key6:"用于Excel表单有效",_key60:"{'@0=超链接@1=函数'}",_key61:"连接/函数",_key62:"LinkTarget=_blank时，连接的地址需要配置路由地址，LinkTarget=空时，连接地址的配置方式①包含.vue的路径,需要/src/开头②配置路由地址，Model方式打开，例如：/src/WF/CCForm/FrmWork.vue?FrmID=XXX&WorkID=XX",_key63:"相关功能2",_key64:"超连接/功能标签",_key65:"执行类型",_key66:"{'@0=超链接@1=函数'}",_key67:"连接/函数",_key68:"外观",_key69:"用于控制输入的行数据最小值，比如：从表不能为空，就是用这个模式。 ",_key7:"表单ID",_key70:"最小行数",_key71:"高度",_key72:"对经典表单有效",_key73:"工作模式",_key74:"{'@0=普通@1=固定行'}",_key75:"是否启用分组字段",_key76:"是否显示序号？",_key77:"使用场景：当从表只读时，需要根据字段里的内容进行排序；配置：多个排序字段英文逗号(,)分割",_key78:"只读排序",_key79:"编程",_key8:"数据源",_key80:"事件类实体类",_key81:"过滤数据SQL表达式",_key82:"格式1: MyFile1,MyField2 ,格式2: MyFile1 DESC  就是SQL语句的 Ordery By 后面的字符串，默认按照 OID (输入的顺序)排序.",_key83:"排序字段",_key84:"头部按钮",_key85:"工作流相关",_key86:"是否允许copy节点数据",_key87:"节点(用户独立表单权限控制)",_key88:"是否是合流汇总",_key89:"子线程处理人字段",_key9:"存储表",_key90:"是否启用通过审核功能?",_key91:"分组字段",_key92:"PC设置",_key93:"多表头",_key94:"设计经典表单",_key95:"从表事件",_key96:"分组设置",_key97:"移动配置",_key98:"查询条件",_key99:"外键枚举查询条件"},mobileshowcols:{gpe_mobileshowcols:{_key1:"字段展现模式",_key2:"展示模式",_key3:"新页面展示",_key4:"表格展示",_key5:`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `,_key6:`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`}},pcshowcols:{gpe_pcshowcols:{_key1:"字段展现模式",_key2:"展示模式",_key3:"显示全部",_key4:"显示部分字段",_key5:"多个字段用逗号分开",_key6:`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  `,_key7:`
  #### 帮助
  - 多个字段用逗号分开
  - 比如: File1,FIle2

  ...`}},searchcond:{gpe_dtldtsearchway:{_key1:"日期查询",_key2:"日期查询",_key3:"不启用",_key4:"按日期查询",_key5:"按日期时间查询",_key6:`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `,_key7:`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `},gpe_dtlsearchkey:{_key1:"关键字查询",_key2:"关键字查询",_key3:"关键字查询",_key4:"特定关键字查询",_key5:`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  -  ![输入图片说明](./resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `,_key6:`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](./resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `}}},mapdtllang:{_key1:"明细",_key2:"编号",_key3:"中文",_key4:"主表",_key5:"字段"},mapext:{_key1:`
    #### 帮助.
    - 请选择一个字典表.
    - 字典表在字典库里维护，如果列表里没有您要的数据，请您在设置里增加字典.
    - 设置字典：需要设置（无）参数的字典.
    `,_key10:"操作的Attr",_key11:"模式1级分类",_key12:"类型2级分类",_key13:"执行方式(状态)",_key14:"激活(关联)的字段",_key15:"配置内容",_key16:"高度",_key17:"宽度",_key18:"数据源",_key19:"PRI/序号",_key2:`
    #### 帮助.
    - 请选择一个字典表.
    - 字典表在字典库里维护，如果列表里没有您要的数据，请您在设置里增加字典.
    - 设置字典：需要设置有参数的字典.
    `,_key20:"参数",_key21:" 请输入您的文本内容",_key3:"- 字典为树结构.",_key4:"请选择字典",_key5:`
    #### 帮助.
    - 请选择一个字典表.
    - 字典表在字典库里维护，如果列表里没有您要的数据，请您在设置里增加字典.
    - 设置字典：需要设置（无）参数的字典.
    `,_key6:`
    #### 帮助.
    - 请选择一个字典表.
    - 字典表在字典库里维护，如果列表里没有您要的数据，请您在设置里增加字典.
    - 设置字典：需要设置有参数的字典.
    `,_key7:"请选择一个查询",_key8:"业务逻辑",_key9:"主表",activeddl:{gpe_activeddl:{_key1:"级联下拉框",_key10:`
  #### 帮助
  - 定义: 当一个下拉框的数据源变化后，另外一个下拉框的数据同时发生变化，我们把这样的行为称为级联下拉框.
  - 比如： 大类、小类，实现级联。
  - 比如: 片区、省份、城市、市县。
  - 如果实现两两级联，就可以实现无限制的级联。
  - 级联关系体现主表上，也可体现从表上。
  #### 主表无限级联效果图
  - 省份城市
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/MainTable.png "省份城市.png")  

  #### 从表的级联效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/Dtl.png "省份城市从表.png")  

  `,_key11:`
  #### 帮助
- 为了兼容旧版本，保留此模式,新模式下，建议使用,查询.

 - 在下面文本框中输入一个SQL,具有编号，标签列，用来绑定下从动下拉框。
 - 我们建议使用查询的模式设置.

 #### 关系数据库配置
 - 比如: SELECT No, Name FROM CN_SF WHERE FK_PQ = '@Key'
 - SELECT No, Name FROM CN_City WHERE FK_SF = '@Key'
 - 说明:@Key是ccflow约定的关键字，是主下拉框传递过来的值。
 - 主菜单是编号的是从动菜单编号的前几位，不必联动内容。
 - 比如: 主下拉框是省份，联动菜单是城市。
 #### WebApi模式配置.
 - 设置url: /xxxx/@WebUser.No/@MyFormName/@WorkID
 - 格式说明: 
 - 1. 设置选择的web服务地址的后部分.
 - 2. 设置的内容如果需要变量就使用@+字段名.
 - 3. 支持ccbpm的表达式.
 #### 配置图
 -  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/MainTableSetting.png "省份城市.png")  

 #### 主表无限级联效果图
  - 省份城市
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/MainTable.png "省份城市.png")  

 #### 从表的级联效果图.
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/Dtl.png "省份城市从表.png")  
  ...
  `,_key12:`{'
  #### 查询定义
  - 把表单中用到对外部数据的获取行为，我们称为查询.
  - 查询有一些参数输入，通过查询类的计算获得数据源.
  #### 如何设置查询?
  - 在表单设计器工具栏中，找到系统管理，查询管理.
  - 进入查询列表，然后新建查询.
  #### 帮助
 - 查询定义: 输入要求的参数，经过系统处理，返回要指定的数据.
 - 一个查询通常有关系数据库与web服务两个类型.
 - 查询：就是从已经设置的查询库中选择一个查询.
 - 系统设置的查询库，都已经约定好了要输入的参数名字.
 #### 参数格式
 - 格式: {Url参数名1}=@字段名或者ccbpm表达式1;{Url参数名2}=@字段名或者ccbpm表达式2;
 - 多个参数使用分号分隔.
 - 实例: Url格式: /BU_PDT/{appcode}/{accesstoken}/{BU}
 - 实例配置: {BU_PDT}=@BU;{appcode}=@WebUser.No;{accesstoken}=@Token
 #### 配置图
 - 待提供
  ...
  '}`,_key2:"字典维护",_key3:"级联下拉框",_key4:"不启用",_key5:"配置数据源",_key6:"绑定字典表",_key7:"字典属性",_key8:"请选择绑定的字典，然后执行保存按钮.",_key9:"字典维护"},gpeactiveddlselfsetting:{_key1:"级联下拉框",_key2:"基本设置",_key3:"表单ID",_key4:"当前字段",_key5:"联动的下拉框",_key6:"数据源",_key7:"级联是否默认选择值",_key8:"数据源表达式",_key9:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `},gpeactiveddlsftable:{_key1:"级联下拉框",_key10:"WebApi主机",_key11:"设置信息",_key12:`{' 
  #### resufull数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:/get_BU_PDT/{accesstoken}/{BU}
  - 标识他需要二个参数,{accesstoken} 与  {BU} ， 这个{BU}就是我们的联动的 @Key, 就是当前下拉框的选中的值.
  - 在【参数格式】里我们输入:{BU}=@Key;{accesstoken}=@WebUser.Token
  - 说明: @WebUser.Token 是系统参数, @Key 是ccform约定的参数.
  #### SQL数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@Key'
  - 参数格式:就可以为空,必须要输入.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@BU'
  - 参数格式: @BU=@Key;
   '}`,_key13:` 
   #### 说明
   - 该字段只读
   - 当您选择一个字典的时候，点击保存该字典要获得数据的表达就会自动填充上来.
    `,_key14:` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `,_key15:` 
   #### 说明
   - zhoupeng 补充
    `,_key16:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"表单ID",_key4:"当前字段",_key5:"联动的字段",_key6:"要联动的下拉框字段.",_key7:"级联是否默认选择值",_key8:"字典表(有参)",_key9:"数据源表达式"}},autofull:{gpe_autofull:{_key1:"自动计算",_key2:"自动计算",_key3:"禁用",_key4:"启用自动计算",_key5:"格式:@DanJia*@JinE",_key6:` 
  #### 帮助
  说明：自动计算就是对字段之前进行数学基本计算。可以对主表的字段进行计算，也可以对从表的字段进行计算。
  #### 应用场景
  定货时，有单位，有数量，自动求合计。
  #### 效果图
   - 主表计算-效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
   - 从表计算-效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png")  
  `,_key7:` 
  #### 帮助
  1. 如果是主表: 就是主表字段之间的计算，比如: @A+@B
  2. 如果是从表: 表达式就是列之间的计算,比如: @DanJia*@ShuLiang
  3. 仅仅支持数值类型的计算，比如：float,int,decimal类型的数据字段。
  4. 字段表达式不区分大小写，比如: @DanJia*@ShuLiang与@danjia*@shuliang是一样的
  #### 主表自动计算-图例
  - 配置图例1
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu.png "屏幕截图.png") 
  - 配置图例2
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu1.png "屏幕截图.png") 
  - 运行效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
  #### 从表自动计算-图例

  - 配置图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullCong1.png "屏幕截图.png") 


  - 运行效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png") 
....`}},autofulldll:{gpe_autofulldll:{_key1:"设置显示过滤",_key10:`
  #### 帮助
  - 该SQL必须返回No,Name 两个列。
  - 支持ccbpm表达式。
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
  #### 应用场景
   - 选择一个会议主持人，从本部门中选择。
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLLSetting.png "屏幕截图.png")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLL.png "屏幕截图.png")
  `,_key11:`
  #### 帮助
   - 不启用，不启用过滤功能。
   - 启用过滤功能，应用SQL语句等，得到系统返回值。对数据进行过滤处理。
   - 比如，选取主讲人，选取班主任。
   - 加载的时候填充的数据.
  
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLL.png "屏幕截图.png") 
  
  `,_key12:`
  #### 帮助
   - 绑定字典表的显示过滤.
   - 您可以维护字典表.
  
  `,_key2:"字典维护",_key3:"设置显示过滤",_key4:"不启用",_key5:"自定义设置",_key6:"绑定字典表",_key7:"字典属性",_key8:"请选择绑定的字典，然后执行保存按钮.",_key9:"字典维护"},gpeautofullddlsftable:{_key1:"填充过滤",_key10:` 
   #### 说明
   - 该字段只读
   - 当您选择一个字典的时候，点击保存该字典要获得数据的表达就会自动填充上来.
    `,_key11:` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `,_key12:` 
   #### 说明
   - zhoupeng 补充
    `,_key13:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"表单ID",_key4:"当前字段",_key5:"字典表",_key6:"数据源表达式",_key7:"WebApi主机",_key8:"设置信息",_key9:`{' 
  #### resufull数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:/get_BU_PDT/{accesstoken}/{BU}
  - 标识他需要二个参数,{accesstoken} 与  {BU} ， 这个{BU}就是我们的联动的 @Key, 就是当前下拉框的选中的值.
  - 在【参数格式】里我们输入:{BU}=@Key;{accesstoken}=@WebUser.Token
  - 说明: @WebUser.Token 是系统参数, @Key 是ccform约定的参数.
  #### SQL数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@Key'
  - 参数格式:就可以为空,必须要输入.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@BU'
  - 参数格式: @BU=@Key;
   '}`},gpeautofulldll:{_key1:"设置显示过滤",_key2:"基本设置",_key3:"表单ID",_key4:"数据源类型",_key5:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key6:"数据源",_key7:"表达式",_key8:` 
   #### 说明
   - 该SQL必须返回No,Name 两个列.
   - 至此ccbpm表达式.
   - 比如:该下拉框是一个人员，您需要仅仅显示本部门人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
    `}},autofulldtlfield:{gpe_autofulldtlfield:{_key1:"对从表列求值",_key2:"对从表列求值",_key3:"不启用",_key4:"启用设置",_key5:`
  #### 帮助
   - 不启用：不对主表字段进行从表列的数学计算。
   - 对从表列求值：当前是主表字段，对从表的列进行求和、平均、最大、最小计算. 
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 
  `,_key6:`

  #### 帮助
  - 当前是主表字段，对从表的列进行求和、平均、最大、最小计算.  
  - 点击设置进入详细设置.
  - 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan2.png "屏幕截图.png") 

  - 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 

  `},gpeautofulldtlfield:{_key1:"对从表列求值",_key10:"对其它只读string字段进行大写转换",_key11:"只读字段名",_key12:`##### 帮助
    - 过滤表达式是: 从表的字段名=值, 比如:SRType=1
    - 比如从表里有一个枚举字段收入类型(SRType)：营业收入=0，非营业收入=1. 一个数值字段，收入ShouRu:
    - 主表有两个字段数值类型字段：营业收入, 非营业收入, 要对从表列进行求和，这个场景就需要借助表达式.
    - 支持:  SRType = 001,002,003 格式,多个值使用逗号拼接.

    `,_key13:"计算过滤表达式",_key14:` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `,_key15:` 
   #### 说明
   - zhoupeng 补充
    `,_key16:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"从表",_key4:"对应的表单",_key5:"输入列",_key6:"选择字段",_key7:"计算后要触发的脚本函数",_key8:"计算方式",_key9:"{'@Sum=求和@Avg=求平均@Max=求最大@Min=求最小'}"}},bindfunction:{bindfunction:{_key1:"正则/函数",_key10:"内容",_key11:"提示信息",_key2:"关联主键",_key3:"表单ID",_key4:"操作的字段",_key5:"模式1",_key6:"模式",_key7:"模式名称",_key8:"事件类型",_key9:"事件名称"},gpn_bindfunction:{_key1:"新建绑定正则/函数",_key10:"onclick点击",_key11:"ondblclick双击",_key12:"onkeypress当键盘按键被按下并释放一个键时发生",_key13:"onkeyup释放键盘按键",_key14:"blur失去焦点",_key15:"change内容变化",_key16:`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`,_key17:`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`,_key18:`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
  -  
`,_key19:`
#### 帮助
-  输入函数的脚本.
-  系统就会执行这些脚本，在您指定的事件里.
`,_key2:"绑定正则",_key3:"绑定正则表达式库",_key4:"自定义正则表达式",_key5:"正则表达式",_key6:"提示信息",_key7:"onblur失去焦点,与onchange内容变化",_key8:"onblur失去焦点",_key9:"onchange内容变化"},jsbody:{_key1:"函数体",_key2:"表单ID",_key3:"字段ID",_key4:"模式名称",_key5:"事件类型",_key6:"事件名称",_key7:`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `,_key8:"JS函数体"},regularexpression:{_key1:"正则表达式",_key10:"表达式",_key2:"表单ID",_key3:"字段ID",_key4:"模式名称",_key5:"事件类型",_key6:"事件名称",_key7:`
    #### 帮助
    - 当验证不通过的时，提示的信息.
    - 提示信息不要有特殊字符.
    - 比如：电话号码输入不正确.
    `,_key8:"提示信息",_key9:`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `},regularexpressionfactory:{_key1:"帐号合法性的校验",_key10:"非法的电话号码格式，可以“+”开头，除数字外，可含有“-”",_key11:"普通电话、传真号码校验",_key12:"非法的电话号码格式，可以“+”开头，除数字外，可含有“-”",_key13:"普通电话、传真号码校验",_key14:"非法的电话号码格式，可以“+”开头，除数字外，可含有“-”",_key15:"手机号码校验 ",_key16:"必须以数字开头，除数字外，可含有“-” ",_key17:"手机号码校验 ",_key18:"必须以数字开头，除数字外，可含有“-” ",_key19:"校验邮件格式",_key2:"字母开头，允许5-16字节，允许字母数字下划线",_key20:"非法的邮件格式",_key21:"校验邮件格式",_key22:"非法的邮件格式",_key23:"校验输入的是否为数字",_key24:"只能输入数字格式",_key25:"校验输入的是否为数字",_key26:"只能输入数字格式",_key27:"校验输入的是否为英文字母",_key28:"只能输入英文格式",_key29:"校验输入的是否为英文字母",_key3:"密码格式校验",_key30:"只能输入英文格式",_key31:"校验输入的是否为英文和数字",_key32:"^[A-Za-z0-9]+$ 或 ^[A-Za-z0-9]{4,40}$",_key33:"只能输入英语和数字格式",_key34:"校验输入的是否为英文和数字",_key35:"^[A-Za-z0-9]+$ 或 ^[A-Za-z0-9]{4,40}$",_key36:"只能输入英语和数字格式",_key37:"校验输入中文、英文、数字包括下划线",_key38:"^[一-龥A-Za-z0-9_]+$",_key39:"只能输入中文、英文、数字包括下划线",_key4:"以字母开头，长度在6~18之间，只能包含字母、数字和下划线",_key40:"校验输入中文、英文、数字包括下划线",_key41:"^[一-龥A-Za-z0-9_]+$",_key42:"只能输入中文、英文、数字包括下划线",_key43:"身份证号的校验",_key44:"15位、18位数字",_key45:"身份证号的校验",_key46:"15位、18位数字",_key47:"身份证号的校验",_key48:"15位、18位数字",_key49:"输入汉字的校验",_key5:"强密码格式的校验",_key50:"^[一-龥]",_key51:"只能输入汉字",_key52:"输入汉字的校验",_key53:"^[一-龥]",_key54:"只能输入汉字",_key55:"输入Url的校验",_key56:"[a-zA-z]+://[^s]* 或 ^http://([w-]+.)+[w-]+(/[w-./?%&=]*)?$",_key57:"只能输入Url地址",_key58:"输入Url的校验",_key59:"[a-zA-z]+://[^s]* 或 ^http://([w-]+.)+[w-]+(/[w-./?%&=]*)?$",_key6:"必须包含大小写字母和数字的组合，不能使用特殊字符，长度在8-10之间",_key60:"只能输入Url地址",_key61:"输入IP的校验",_key62:"只能输入IP地址",_key63:"输入IP的校验",_key64:"只能输入IP地址",_key65:"日期格式的校验",_key66:"只能输入yyyy-mm-dd日期格式",_key67:"日期格式的校验",_key68:"只能输入yyyy-mm-dd日期格式",_key69:"12个月的格式的校验",_key7:"手机号码校验 ",_key70:"一年的12个月(01～09和1～12)",_key71:"12个月的格式的校验",_key72:"一年的12个月(01～09和1～12)",_key73:"输入百分比的校验",_key74:"输入必须是百分比",_key75:"输入金额的校验",_key76:"输入整数位最多十位，小数为最多为两位，可以无小数位",_key77:"输入金额的校验",_key78:"输入整数位最多十位，小数为最多为两位，可以无小数位",_key79:"身份证号的校验",_key8:"必须以数字开头，除数字外，可含有“-” ",_key80:"15位、18位数字",_key81:"输入汉字的校验",_key82:"^[一-龥]",_key83:"只能输入汉字",_key84:"身份证号的校验",_key85:"15位、18位数字",_key86:"输入汉字的校验",_key87:"^[一-龥]",_key88:"只能输入汉字",_key89:"输入百分比的校验",_key9:"普通电话、传真号码校验",_key90:"输入必须是百分比",_key91:"日期格式的校验",_key92:"只能输入yyyy-mm-dd日期格式",_key93:"日期格式的校验",_key94:"只能输入yyyy-mm-dd日期格式",_key95:"输入IP的校验",_key96:"只能输入IP地址",_key97:"输入IP的校验",_key98:"只能输入IP地址",_key99:"GetEn没有判断正则的ID,RegularExpressionFactory:"},selffunc:{_key1:"函数体",_key2:"表单ID",_key3:"字段ID",_key4:"模式名称",_key5:"事件类型",_key6:"事件名称",_key7:`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `,_key8:"JS函数体"}},datefieldinputrole:{gpe_datefieldinputrole:{_key1:"输入值限制",_key2:"日期输入值限制",_key3:"不限制",_key4:"不能输入历史日期,只能输入当前日期以及未来日期.",_key5:"只能输入指定运算符(如大于等于)指定字段的日期",_key6:` 
  #### 帮助
   - 不限制，对于日期型数据，不做任何限制。
   - 不能输入历史日期：不是输入之前的日期，只能输入当前日期以及未来日期。
   - 只能输入指定运算符(如大于等于)指定字段的日期，比如请假结束日期，就不能小于请假开始日期。
  #### 应用场景
   - 多数用于对日期有要求的字段，比如请假单，销假单，疫情信息上报日期等。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
  `,_key7:`
  #### 帮助 
  1. 历史日期禁止输入。
  2. 比如请假日期从,对于当前人员来说,不能输入历史日期。
....`,_key8:` 
  #### 帮助
  1. 比如: 请假日期到，不能大于请假日期从。
  2. 用于限制一个时间点要大于指定字段的时间点。
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRoleSetting.png "日期限制.png") 
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
`},gpedatefieldinputrole:{_key1:"日期输入规则",_key2:"基本设置",_key3:"表单ID",_key4:"运算符",_key5:"{'@GT=大于@GTE=大于等于@IT=小于@ITE=小于等于@EQ=等于@NEQ=不等于'}",_key6:"日期字段",_key7:` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `,_key8:` 
   #### 说明
   - zhoupeng 补充
    `,_key9:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `}},ddlfullctrl:{gpe_ddlfullctrlts:{_key1:"下拉框填充",_key2:"填充",_key3:"下拉框填充",_key4:"不填充",_key5:"启用填充",_key6:"落值填充",_key7:"填充",_key8:` 
  #### 帮助
  - 不填充：对控件没有填充要求。
  - 启用填充控件: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 比如：下拉框的人员变化后，其它的字段就跟着变化。
  - 如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
   `,_key9:` 
  #### 帮助
  - 定义: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 应用场景
  - 在做一个选择操作员的时候，需要把操作员的电话，邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - 人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - 填写数据源。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  设置下拉框在值变化后，填充其他控件与从表 `}},dtldatafieldmaxmin:{gpe_dtldatefiledmaxmin:{_key1:"求从表日期",_key2:"求从表日期",_key3:"禁用",_key4:"启用设置",_key5:`
  #### 帮助
   - 对从表的列的日期字段，进行求最大、求最小显示到主表数据上.
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/GPE_DtlDateFiledMaxMin.png "求最大最小") 
  .`},gpedtldatefiledmaxmin:{_key1:"对从表列求值",_key10:` 
   #### 说明
   - zhoupeng 补充
    `,_key11:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"从表",_key4:"对应的表单",_key5:"输入列",_key6:"选择字段",_key7:"计算方式",_key8:"{'@Max=求最大@Min=求最小'}",_key9:` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `}},dtlnumfiledsumavg:{gpe_dtlnumfiledsumavg:{_key1:"求合,平均显示",_key2:"扫码录入",_key3:"禁用",_key4:"显示合计",_key5:"显示平均数",_key6:"显示最大",_key7:"显示最小",_key8:`
  #### 帮助
   - 对从表的列，进行求和，求平均、求最大、求最小计算显示。
   - 求出来的数据呈现在从表的底部。
   - 对当前字段是从表有效。
   - 配置图例1
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl1.png "屏幕截图.png") 

   - 配置图例2
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl.png "屏幕截图.png") 
 
   - 配置图例3
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl2.png "屏幕截图.png") 
  
   - 运行图例
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 
   
  .`,_key9:`
  #### 帮助
  - 禁用：不对从表列进行计算。
  - 对当前字段是从表有效。
  - 对从表的列，进行求和，求平均、求最大、求最小计算显示。
  - 求出来的数据呈现在从表的底部。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 


  `}},enumhiditems:{enumhiditem:{_key1:"点击事件隐藏选项",_key2:"表单ID",_key3:"联动的控件",_key4:"配置项",_key5:`{'
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  '}`},gpe_enumhiditems:{_key1:"字典维护",_key2:"落值填充",_key3:"填充",_key4:"点击事件隐藏选项",_key5:"点击事件隐藏选项",_key6:"禁用",_key7:"启用",_key8:`
  #### 帮助
  - 禁用：不启用.
  `,_key9:`{'
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  '}`}},fastinput:{gpe_fastinput:{_key1:"快速录入",_key2:"快速录入",_key3:"不启用",_key4:"启用快速录入",_key5:"@同意",_key6:` 

  #### 帮助
  - 快速录入是为了解决重复数据相同内容的填写。
  - 能够减轻输入人员的劳动，并大幅度提高使用体验。
  - 快速录入是对用户可能要输入的内容，预先存储到数据库中，在用户录入的时候进行选择。
  - 比如：审核意见、 法律法规、请假原因
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")

   `,_key7:` 
  #### 帮助
   - 快速输入内容，多行用@分开。
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInputPeizhi.png "屏幕截图.png")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")

  
   `}},fieldinputstyle:{gpe_fieldinputstyle:{_key1:"数值输入样式",_key2:"数值输入样式",_key3:"手动输入",_key4:"左右增减",_key5:"上下按钮增减",_key6:`
  #### 帮助
   - 数值输入样式:提供两种种输入样式，上下按钮增减和左右加减。
   - 一般用于数值类型的字段,比如:请假天数，采购数量等的处理字段.
   - 此功能金额类型字段除外。
  #### 运行图例
  - 上下按钮增减：光标移到当前字段时，显示上下按钮增减
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FieldInputStyle/Img/FieldInputStyle1.png "屏幕截图.png") 
  - 左右增减
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FieldInputStyle/Img/FieldInputStyle2.png "屏幕截图.png") 
  

  `}},fieldnamelink:{gpe_fieldnamelink:{_key1:"字段名链接",_key10:"模态弹窗",_key11:"新窗口弹出url",_key12:`
  #### 帮助
  - 定义: 对输入的字段进行详尽的描述，文字特别多，就需要此功能.
  - 比如: 项目申报流程中，对项目的预期效益进行描述.
  #### 效果图
  - 暂无
  `,_key13:`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 支持markdown 语法, 支持html.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `,_key14:`{'
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 格式: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - 解析后的格式: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - 解析说明, @BillNo,@JinE 就是字段名. 解析的时候，会把字段名替换掉.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  '}`,_key2:"字段名链接",_key3:"禁用",_key4:"弹出帮助信息",_key5:"请按照格式输入内容",_key6:"弹出SQL查询",_key7:"请按照格式输入内容",_key8:"侧滑弹出url",_key9:"请输入url"}},fieldnumcolor:{fieldnumcolor:{_key1:"数值字段颜色",_key2:"关联主键",_key3:"表单ID",_key4:"操作的字段",_key5:"模式1",_key6:"模式",_key7:"颜色",_key8:"最小值",_key9:"最大值"},gpn_fieldnumcolor:{_key1:"新建颜色范围",_key2:"绑定正则",_key3:"设置颜色",_key4:"最小值",_key5:"颜色值(点帮助)",_key6:"最大值",_key7:"增加成功.",_key8:`
  #### 帮助
  - 用设定的颜色来显示主表或者列表，从表的数据值变化。
  - 颜色    数值：>=MinVal   and 数值 < MinVal
  #### 常用色值
  - 浅粉红  LightPink
  - 深红(猩红) Crimson
  -  	紫色 Purple
  - 靛青/紫兰色  Indigo
  - 	中蓝色  MediumBlue
  - 亮钢蓝 LightSteelBlue
  - 浅绿色(水色) Aqua
  - 春绿色SpringGreen
  - 橄榄 Olive
  - 棕色 Brown
  -  	灰色  Gray
  #### 颜色值
  - 可以通过url: http://xh.5156edu.com/page/z1015m9220j18754.html  获取.
  - 
`}},fieldpopshowdtl:{fieldpopshowdtl:{_key1:"Pop数据撰取",_key2:"基本设置",_key3:"数据源SQL",_key4:"窗体宽度px",_key5:"窗体高度px",_key6:` 
   #### 说明
   - 请输入SQL表达式，
   - 表达式里支持@字段名变量.
    `},gl_fieldpopshowdtl:{_key1:"详情"},gpe_fieldpopshowdtl:{_key1:"数据pop展示",_key10:`
  #### 内置GenerList帮助
   - 首先请参考高代码认识什么是GenerList,内置的GenrList,是指系统自定义的 GL_FieldPopShowDtl.ts 
   - 通过读取配置项,生成简单的列表,让实施人员不用开发代码就可以完成.
   - 仅仅需要配置一个数据源.

  `,_key11:`
  #### 帮助: 自定义的GenerList.
   - 首先请参考高代码认识什么是GenerList.
   - 自定义的GenerList是指自己写一个,然后把类名配置到这里.
   - 适合比较复杂的应用场景,对数据安全，效率比较高.
  #### 编写注意事项
  - 系统向GenerList 实体类写入 FrmID, PKVal, AttrKey 参数.
  - GenerList可以通过这些参数获取数据.
  `,_key12:`
  #### 帮助
  - 自己写一个url，系统自动带入 FrmID, PKVal, AttrKey  三个参数.
  `,_key2:"数据pop展示",_key3:"不启用",_key4:"内置的GenerList.",_key5:"自定义的GenerList.",_key6:"请输入GenerList类名:",_key7:"按照自定义URL设置.",_key8:"请输入URL",_key9:`
  #### 帮助
   - 数据pop展示，也称为数据挖掘或者说数据下攥，数据攥取.
   - 一般用于数值类型的字段,比如:费用,点击费用数值显示费用的组成.
   - 显示在Search列表上或者单实体数据主表字段里.
   
  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 

  `}},frmbillflowsinglerole:{frmbillflowsinglerole:{_key1:"单据单次流程规则",_key2:"表单ID",_key3:"规则",_key4:"权限标记",_key5:"标记名称",_key6:"控制内容",_key7:"是否启用？"},gpn_frmbillflowsinglerole:{_key1:"单次流程规则",_key10:"改项目已经存在.",_key11:"增加成功.",_key12:`
  #### 帮助
  - 只能发起一次.
  - 
`,_key13:`
  #### 帮助
  - 只能发起自己创建的记录.
  - 
`,_key14:`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`,_key15:`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
  -  
`,_key16:`
#### 帮助
-  输入函数的脚本.
-  系统就会执行这些脚本，在您指定的事件里.
`,_key2:"单次流程规则",_key3:"只能在归档后发起流程.",_key4:"流程结束后,更新主表数据.",_key5:"流程删除后删除单据数据.",_key6:"发起限制规则",_key7:"只能发起自己创建的数据.",_key8:"如果该流程没有完成则不能发起新流程.",_key9:"只能发起一次."}},fulldata:{fullath:{_key1:"填充附件",_key10:"表达式",_key2:"表单ID",_key3:`
    #### 帮助
    - 目前仅仅支持从ccform的表单里获取附件数据并填充.
    - 当前填充关联的表单ID, 以及附件ID.
    `,_key4:`
    #### 帮助
    - 返回三个列(有先后顺序)FileName,FileFullName,Sort
    - SQL示例：select FileName,FileFullName,Sort FROM sys_frmattachmentdb where RefPKVal='@Key' and NoOfObj='Ath1'.
    `,_key5:"附件NoOfObj",_key6:"附件名称",_key7:"数据源类型",_key8:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key9:"数据源"},fullathself:{_key1:"填充从表",_key2:"表单ID",_key3:"类型",_key4:"附件NoOfObj",_key5:"附件名称",_key6:"数据源",_key7:"表达式",_key8:`
  #### 帮助
  - 输入一个数据源SQL或者url，返回一个数据集合，列包含两个FileName,FileUrl,附件名称，附件存储路径，就可以自动填充.
  `},fullathsftable:{_key1:"填充从表",_key2:"表单ID",_key3:"附件NoOfObj",_key4:"附件名称",_key5:"查询(1个参数)",_key6:"参数",_key7:"设置参数",_key8:`
  #### 帮助
  - 输入一个数据源SQL或者url，返回一个数据集合，列包含两个FileName,FileUrl,附件名称，附件存储路径，就可以自动填充.
  `},fullbodyself:{_key1:"落值填充-主表",_key2:"数据源",_key3:"填充表达式",_key4:"主表",_key5:`#### 帮助
    - 查询的数据返回一行多列,列名要与主表字段名称保持一致,就会填充.
    - 比如： SELECT Email,Tel FROM Demo_Student WHERE No=@Key
    - @Key 是系统默认选择的字段.   返回的列与目前表单的字段值对应系统就会自动填充.
    - 
    `},fullbodysftable:{_key1:"填充主表",_key2:"填充主表",_key3:"查询",_key4:"主表",_key5:`
  #### 定义
  - 用户对控件进行操作的时候，比如: pop弹窗选择一个值, 是一个单据编号，人员编号，根据这个值获取数据填充其它数据控件的行为，我们称为落值填充.
  - 数据来源: Pop弹窗返回值、文本框自动完成、下拉框联动.
  #### 应用场景
  - 我们做一个档案系统, 在文本框输入一个人员编号,这里可以使用文本框自动完成.
  - 输入完成后，根据文本框的人员编号，获取该人员的地址，电话，邮件(主表信息), 他拥有的角色(主表下拉框信息) 以及教育经历(从表数据)
  - 填充到表单中去，完成用户的操作.
  #### 可填充的数据
  - 主表数据,比如:电话，邮件，地址.
  - 从表数据,比如:教育经历.
  - 下拉框内容,比如:人员拥有的角色集合(用下拉框展现)
  #### 配置说明
   - 填一个数据源返回的数据是一行多列，列的名字与主表字段对应，就会实现数据的自动填充.
   - 数据源必须有 @Key 参数，该值是传递来的数据.
   - 比如：SELECT Tel as DianHua, Email, Addr FROM Port_Emp WHERE No='@Key'
   - 如果配置的是url, 配置内容为: http://118.11.1.1/XXX/XX.do    
   - 系统解析为:http://118.11.1.1/XXX/XX.do?Key=zhangsan
   - 如果是函数: 请输入函数名称, 比如: GetEmpInfo()
  `},fulldata:{_key1:"数据填充",_key2:"填充主表",_key3:"表单ID",_key4:"加载页面时是否自动填充",_key5:"填充从表",_key6:"填充下拉框",_key7:"填充附件",_key8:`
  #### 定义
  - 用户对控件进行操作的时候，比如: pop弹窗选择一个值, 是一个单据编号，人员编号，根据这个值获取数据填充其它数据控件的行为，我们称为落值填充.
  - 数据来源: Pop弹窗返回值、文本框自动完成、下拉框联动.
  #### 应用场景
  - 我们做一个档案系统, 在文本框输入一个人员编号,这里可以使用文本框自动完成.
  - 输入完成后，根据文本框的人员编号，获取该人员的地址，电话，邮件(主表信息), 他拥有的角色(主表下拉框信息) 以及教育经历(从表数据)
  - 填充到表单中去，完成用户的操作.
  #### 可填充的数据
  - 主表数据,比如:电话，邮件，地址.
  - 从表数据,比如:教育经历.
  - 下拉框内容,比如:人员拥有的角色集合(用下拉框展现)
  #### 配置说明
   - 填一个数据源返回的数据是一行多列，列的名字与主表字段对应，就会实现数据的自动填充.
   - 数据源必须有 @Key 参数，该值是传递来的数据.
   - 比如：SELECT Tel as DianHua, Email, Addr FROM Port_Emp WHERE No='@Key'
   - 如果配置的是url, 配置内容为: http://118.11.1.1/XXX/XX.do    
   - 系统解析为:http://118.11.1.1/XXX/XX.do?Key=zhangsan
   - 如果是函数: 请输入函数名称, 比如: GetEmpInfo()
  `},fulldataddl:{_key1:"填充下拉框",_key2:"表单ID",_key3:"下拉框ID",_key4:"名称",_key5:"数据源类型",_key6:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key7:"数据源",_key8:`
    #### 帮助
    - 输入一个数据源，返回一个数据集合，具有: No,Name 两个列.
    `,_key9:"表达式"},fullddlself:{_key1:"填充从表",_key2:"表单ID",_key3:"类型",_key4:"外键ID",_key5:"外键名称",_key6:"数据源",_key7:"表达式",_key8:`
  #### 帮助
  - 输入一个数据源SQL或者url，返回一个数据集合，列名与从表的列名对应就可以自动填充.
  `},fullddlsftable:{_key1:"填充从表",_key2:"从表ID",_key3:"外键ID",_key4:"外键名称",_key5:"查询(1个参数)",_key6:`
  #### 帮助
  - 输入一个数据源，返回一个数据集合，列名与从表的列名对应就可以自动填充.
  `},fulldtl:{_key1:"填充从表",_key10:`
  #### 帮助
  - 输入一个数据源，返回一个数据集合，列名与从表的列名对应就可以自动填充.
  `,_key2:"表单ID",_key3:"类型",_key4:"从表ID",_key5:"从表名称",_key6:"数据源类型",_key7:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key8:"数据源",_key9:"表达式"},fulldtlself:{_key1:"填充从表",_key2:"表单ID",_key3:"类型",_key4:"从表ID",_key5:"从表名称",_key6:"数据源",_key7:"表达式",_key8:`
  #### 帮助
  - 输入一个数据源SQL或者url，返回一个数据集合，列名与从表的列名对应就可以自动填充.
  `},fulldtlsftable:{_key1:"填充从表",_key2:"从表ID",_key3:"从表ID",_key4:"从表名称",_key5:"查询(1个参数)",_key6:"设置参数",_key7:`
  #### 帮助
  - 输入一个数据源，返回一个数据集合，列名与从表的列名对应就可以自动填充.
  `},gpe_fulldatabody:{_key1:"填充主表",_key10:"当前字段不存在，请先保存再执行关联",_key11:"查询属性",_key12:"查询维护",_key13:` 
  #### 帮助
  - 不填充：对控件没有填充要求。
  - 启用填充控件: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 比如：下拉框的人员变化后，其它的字段就跟着变化。
  - 如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
   `,_key14:` 
  #### 帮助
  - 定义: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 应用场景
  - 在做一个选择操作员的时候，需要把操作员的电话，邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - 人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - 填写数据源。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  设置下拉框在值变化后，填充其他控件与从表 `,_key15:` 
  #### 帮助
  - 定义: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 应用场景
  - 在做一个选择操作员的时候，需要把操作员的电话，邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - 人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - 填写数据源。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  设置下拉框在值变化后，填充其他控件与从表 `,_key2:"字段对应",_key3:"查询维护",_key4:"填充主表",_key5:"不填充",_key6:"自定义设置",_key7:"绑定查询",_key8:"设置参数",_key9:"字段对应"},gpn_fullath:{_key1:"选择附件",_key10:"填充",_key11:"字典维护",_key12:`
  #### 帮助 
   - 选择您要填充的从表.
  `,_key13:"附件已存在,您可以删除掉重新创建..",_key14:"附件已存在,您可以删除掉重新创建..",_key2:"选择附件",_key3:"选择附件",_key4:"选择方式",_key5:"{'@0=自定义模式@1=绑定字典表'}",_key6:"填充",_key7:"填充",_key8:"填充",_key9:"字典维护"},gpn_fulldataddl:{_key1:"选择下拉框",_key2:"选择下拉框",_key3:"选择下拉框",_key4:"选择方式",_key5:"{'@0=自定义模式@1=绑定字典表'}",_key6:`
  
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.</li> 
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.</li> 
   - 缺点:展示样式固定.</li>
        `,_key7:"填充的下拉框已存在,您可以删除掉重新创建..",_key8:"填充的下拉框已存在,您可以删除掉重新创建.."},gpn_fulldtl:{_key1:"选择从表",_key10:"填充",_key11:"字典维护",_key12:`
  #### 帮助 
   - 选择您要填充的从表.
  `,_key13:"从表已存在,您可以删除掉重新创建..",_key14:"从表已存在,您可以删除掉重新创建..",_key2:"选择从表",_key3:"选择从表",_key4:"选择方式",_key5:"{'@0=自定义模式@1=绑定字典表'}",_key6:"填充",_key7:"填充",_key8:"填充",_key9:"字典维护"}},gpe_cascader:{_key1:"级联选择器",_key2:"字段格式",_key3:"不启用",_key4:"启用3级级联",_key5:"填充",_key6:"落值填充",_key7:"填充",_key8:` 
  #### 帮助
  - 用于解决三级级联的关系选择,比如：省份、城市、区县
  - 也可以采用级联的模式.
  - 系统的存储类似于pop的有两个字段，一个字段abc, 影子字段abcT。
  - 字段：abc存储的是编号，格式为: 37-29-23 
  - 字段: abcT存储的是名称，格式为: 山东省-菏泽市-定陶区.  这个字段是隐藏字段,由系统自动增加上的.
  #### 效果图
  - ![级联选择器:效果图.](./resource/WF/CCForm/Cascader.png "级联选择器")
  
   `},gpe_endlabenum:{_key1:"后置枚举选项",_key2:"后置枚举选项",_key3:"不启用",_key4:"启用",_key5:"人民币,美元,欧元",_key6:`
  #### 后缀提示
  - 人民币,美元,欧元
  - 吨,公斤,千克,克
  - 
  #### 配置项存储
  - Sys_MapExt
  - 
  #### 数据存储
  - AtPara里面.
  - xxx
   `},gpe_fielddefval:{_key1:"默认值设置",_key10:"部门领导@WebUser.DeptLeader",_key11:"直属领导@WebUser.EmpLeader",_key12:"对集团版有效.",_key13:"登录人员组织名称@WebUser.OrgName",_key14:"登录人员组织@WebUser.OrgNo",_key15:"按年度设置",_key16:"当前年度",_key17:"当前年度",_key18:"@yyyy年MM月dd日",_key19:"当前日期(yyyy年MM月dd日)",_key2:"基础设置",_key20:"@yyyy年MM月dd日HH时mm分",_key21:"当前日期(yyyy年MM月dd日HH时mm分)",_key22:"@yy年MM月dd日",_key23:"当前日期(yy年MM月dd日)",_key24:"@yy年MM月dd日HH时mm分",_key25:"当前日期(yy年MM月dd日HH时mm分)",_key26:"直接输入默认值",_key27:"默认值",_key28:"请输入默认值，值不会被系统替换",_key29:"高级设置",_key3:"不设置",_key30:"按SQL计算",_key31:"请输入SQL语句",_key32:`
  #### 帮助
   - 默认值是在可编辑的状态下,进入表单后，默认加载的数据值.
  `,_key4:"按照登录信息设置",_key5:"登陆人员账号@WebUser.No",_key6:"登陆人员名称@WebUser.Name",_key7:"登陆人员部门编号@WebUser.DeptNo",_key8:"登陆人员部门名称@WebUser.DeptName",_key9:"登陆人员部门全称@WebUser.DeptFullName"},gpe_fieldformat:{_key1:"字段格式",_key2:"字段格式",_key3:"不启用",_key4:"电话-启动电话链接(移动端)",_key5:"邮件-启动邮件程序",_key6:"地址-打开导航",_key7:"事件-加入到日历",_key8:"关键字输入",_key9:` 
  #### 定义
  - 字段格式是指输入的格式与呈现的格式.
  - 输入格式: 在文本输入的时候,用特定的风格固定的格式. 比如:身份证格式、关键字格式。
  - 呈现格式: 在只读的模式下,呈现出来的样式,比如:电话、邮件、地址、事件点击以后能够呈现出来的效果.
  - 电话格式:移动端点击的时候直接启动电话.
  - 邮件: 点击的时候启动邮件程序.
  - 地址:移动端点击的时候弹出地址导航。
  - 事件:弹出日历.
  - 关键字: 输入的时候呈现 气泡文字.
   `},gpe_frmbodysecret:{_key1:"背景保密",_key2:"背景保密",_key3:"不设置",_key4:"文本模式",_key5:"格式示例:@WebUser.No - @RDT - @WebUser.DeptName",_key6:`
  #### 帮助
  - 配置格式: @WebUser.No - @RDT - @WebUser.DeptName

  `},gpe_frmworkmodel:{_key1:"工作模式",_key2:"工作模式",_key3:"常规模式",_key4:"操作人同期模式",_key5:"年度同期模式",_key6:"季度同期模式",_key7:"月份同期模式",_key8:`
  #### 帮助
  - 配置格式: @WebUser.No - @RDT - @WebUser.DeptName

  `},gpe_keepsecret:{_key1:"保密格式",_key2:"保密格式",_key3:"不设置",_key4:"身份证格式",_key5:"手机号格式",_key6:"银行卡号",_key7:`
  #### 帮助
   - 保密字段，在只读的情况下需要隐藏给那些用户.
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "屏幕截图.png")
  `},multiplechoicesearch:{gpe_multiplechoicesearch:{_key1:"搜索选择",_key2:"搜索选择",_key3:"不设置",_key4:"搜索选择",_key5:"搜索选择+输入多选",_key6:`
  #### 帮助
   - 在配置页面中配置好数据源，那么录入的时候可以根据录入的关键词，搜素出相关的内容。
  #### 应用场景
   - 比如，申请人，申请原因等；
  #### 搜索选择-效果图
  - 搜索选择
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "屏幕截图.png")
  #### 搜索+输入多选-效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `,_key7:`
  #### 帮助
   - 搜索选择:选择的范围必须是在数据源中.
   - 可以通过关键字，进行搜索数据源的内容.
  #### 配置图
  
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi.png "数据源配置")
  #### 效果图
  
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "运行效果")
  `,_key8:`
  #### 帮助
  - 搜索选择+输入多选:选择的范围是数据源中的，也可以是录入的.
  - 可以通过关键字，进行搜索数据源的内容进行选择也可以输入数据.
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi2.png "数据源配置")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `},multiplechoicesearchen1:{_key1:"搜索多选",_key10:`
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
  
  `,_key11:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
  `,_key2:"基本设置",_key3:"数据源",_key4:"搜索提示",_key5:"数据源类型",_key6:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key7:"选择类型",_key8:"{'@0=单选@1=多选'}",_key9:"数据源表达式"},multiplechoicesearchen2:{_key1:"搜索+输入多选",_key10:"搜索数据源",_key11:"列表数据源",_key12:` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `,_key13:` 
   #### 说明
   - 列表数据源，可以限定显示列表的范围，比如只显示前10行。使用于大量数据时。
    `,_key14:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"数据源",_key4:"标题",_key5:"搜索提示",_key6:"数据源类型",_key7:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key8:"是否显示签名",_key9:"数据库"}},multiplechoicesmall:{gpe_multiplechoicesmall:{_key1:"小范围多选",_key10:`
  #### 说明
  值用逗号分开,比如: 飞机,火车,轮船,火箭,其他 
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmallPeizhi.png "屏幕截图.png")
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  
  `,_key11:`
  #### 说明
  系统用枚举值作为该字段的多选.
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `,_key12:`
  #### 说明
  系统用系统外键作为该字段的多选.
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `,_key2:"小范围多选",_key3:"不设置",_key4:"按文本输入的值",_key5:"按照枚举值",_key6:"按照系统外键表计算",_key7:"按照SQL计算",_key8:"查询sql返回No,Name两列",_key9:`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行多选操作。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")

  `}},numenterlimit:{gpe_numenterlimit:{_key1:"输入值限制",_key2:"数值输入值限制",_key3:"禁用",_key4:"启用限制",_key5:"格式:0-18",_key6:` 
  #### 帮助
   - 禁用：不对格式有限制。
   - 启用限制：请按照格式输入值, 比如:您的输入在18岁到40岁,请输入18-40。
  `,_key7:` 
  1. 请按照格式输入值, 比如:您的输入在18岁到40岁,请输入18-40。
  2. 中间不要有空格区分大小写,不能用全角的减号。
  3. 如果您会写正则表达式，您也可以使用绑定函数正则来实现。
....`}},numsteplength:{gpe_numsteplength:{_key1:"步长输入",_key2:"数值输入值限制",_key3:"禁用步长",_key4:"启用步长输入",_key5:"格式:0.5",_key6:` 
  #### 帮助
   - 定义: 为了方便用户数据采集，使用+ - 符号来完成文本框的数值数据录入, 点击+ - 一次的增量或者减量数据.
   - 比如: 设置步长为10，没点击一次+ 文本框的数值就在原来的数据上增加10.
   - 禁用步长： 文本框不是使用 + - 图标 不启用.
   #### 效果图
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")
  `,_key7:` 
  #### 帮助
  - 请输入步长参数,不能为0或负数.
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")

....`}},pop:{gpe_pop:{_key1:"落值填充",_key10:"填充",_key11:"填充",_key12:"树形结构",_key13:"无,不设置(默认).",_key14:"树干叶子模式",_key15:"树干叶子模式(绑定字典表)",_key16:"树干模式",_key17:"分组模式",_key18:"分组列表平铺",_key19:"单实体平铺",_key2:"填充",_key20:"其他模式",_key21:"表格-分页模式",_key22:"表格-简洁模式",_key23:"自定义URL",_key24:`

  #### 帮助
  
  - **弹窗（Pop）返回值**：点击文本框后面的小齿轮会弹出一个窗体，用户在窗体中选择内容并点击“确定”按钮后，所选的值将被填充到该文本框中。
  - **填充设置**：在文本框中填充值后，想要填充将其他相关值填充到其他控件中时，可以在配置页面设置填充。
  - **数据源维护**：默认会使用本机数据源（local），如果您需要查询其他数据源请参考 [数据源配置](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=7671494&doc_id=31094)
  #### 应用场景
  - **获取外部数据**：当需要对一个文本框输入的数据进行外部数据获取时。
    - 例如：选择参与人、选择产品、选择客户等。
  - **数据选择**：当输入的数据需要进行选择时。

  #### 运行效果图
  ![运行效果图](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/Demo.png "效果图.png") 
  
  #### 弹窗-效果图
  - **多种弹窗返回值**：为了满足不同模式下的弹窗内容显示需求，我们提供了多种弹窗返回值。您可以根据不同的场景设置不同的模式。
  #### 树干叶子模式
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/BranchesAndLeaf.png "屏幕截图.png") 
  #### **树干模式**
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/Branches.png "树结构效果图.png")
  #### **分组列表模式**
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/GroupList.png "屏幕截图.png") 
  #### **单实体平铺模式**
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/TableList.png "屏幕截图.png")
  #### **表格分页模式**
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/TableSearch.png "屏幕截图.png")
  #### 数据存储格式
  - 在表单创建字段时，系统默认创建一个影子字段。
  - 字段abc, 系统在创建一个abcT, 在abc字段中存储的是编号, 在abcT字段中存储的是名称, 多个数据用逗号分开.
  - 如下图所示：
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/DataSave.png "屏幕截图.png")
     `,_key25:` 
  #### 说明
  - **树干叶子模式**：该模式下最经典的是部门树与人员的结构。部门作为树干，人员作为叶子。我们将这种模式称为“树干叶子模式”。
  - **类似模式**：与此相类似的还有流程树与流程的关系、表单库与表单的关系。
  - **数据源维护**：默认会使用本机数据源（local），如果您需要查询其他数据源请参考 [数据源配置](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=7671494&doc_id=31094)
  
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/BranchesAndLeaf2.png "屏幕截图.png")    
    
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/BranchesAndLeaf.png "屏幕截图.png")
  `,_key26:` 
  #### 说明
   - 弹窗的数据展现为树结构，比如：部门、类别等等。
   - 数据结构为常见通用的编号、名称、父节点编号规则。
   - 点击上方按钮可以设置属性。
   
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/Branches2.png "屏幕截图.png") 
  
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/Branches.png "树结构效果图.png")
  `,_key27:` 

  #### 帮助
   - 数据是以表格的模式展现，可以设置查询条件, 比如选择单据、产品、所在班级。
   - 适应数据量较大，需要搜索完成。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/TableSearch2.png "屏幕截图.png")
  #### 运行效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/TableSearch.png "屏幕截图.png")
  
  `,_key28:` 
  #### 帮助
   - 当ccflow提供的模式不能满足您的要求的时候，这个方案就是终极解决办法。
   - 您自己定义一个页面，配置到系统中去. 
   - 返回的数据，需要满足ccflow的规范，需返回两个列checkedNames和checkedList，格式请参考示例如下：
   - {
      "checkedList": [
        "001",
        "002",
        "003"
      ],
      "checkedNames": [
        "类型1",
        "类型2",
        "类型3"
      ]
}

  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/Url2.png "屏幕截图.png")


  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/Url.png "屏幕截图.png")

  
  `,_key29:` 

  #### 帮助
   - 单实体平铺，就是对数据源进行简单的宫格列表展示，方便用户选择。
   - 是最简单的一种弹窗数据展现模式，适用于数据量较小，没有数据展示分组的需要。
  
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/TableList2.png "屏幕截图.png")  

  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/TableList.png "屏幕截图.png")


   `,_key3:"弹窗返回值",_key30:` 

  #### 帮助
   - 分组列表平铺,就是对实体进行分组展示. 例如: 产品类别与产品。 角色类型与角色。
   - 产品类别角色类型就是分组数据源，产品与角色就是实体数据源。
   - 实体数据源要求返回三个列，最后一列就是与分组数据源对应的外键列。
   - 请参考配置图。
  
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/GroupList2.png "屏幕截图.png") 

  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/Pop/Img/GroupList.png "屏幕截图.png")
  
    `,_key4:"填充",_key5:"填充",_key6:"填充",_key7:"填充",_key8:"填充",_key9:"填充"},popgrouplist:{_key1:"分组列表弹窗",_key10:"实体数据源 ",_key11:"确定后执行的JS",_key12:"外观",_key13:"展示方式",_key14:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key15:"选择类型",_key16:"{'@0=单选@1=多选'}",_key17:"标题",_key18:"查找",_key19:"查找按钮标签",_key2:"表单ID",_key20:"弹窗高度",_key21:"弹窗宽度",_key22:"是否允许手工输入",_key23:` 
 
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
   `,_key3:"模式(大类)",_key4:"类型(小类)",_key5:"数据源",_key6:"设置显示列数",_key7:' \n### 分组数据源配置说明\n说明如何配置分组数据源，以便在页面展示分组数据。\n#### 数据格式要求\n- **SQL语句**：您可以使用SQL查询语句来获取数据，但查询结果必须包含`No`和`Name`两列。\n- **API接口**：如果您使用配置的API接口，该接口返回的数据同样必须包含`No`和`Name`这两列。\n#### SQL示例\n```sql\nSELECT No, Name FROM Demo_BanJi\n```\n或\n```sql\nSELECT No, Name FROM Port_Dept\n```\n- 解释：从`Demo_BanJi`表或`Port_Dept`表中查询`No`和`Name`两列的数据。\n#### API接口示例\n- 示例API接口URL：`/DataUser/Handler.ashx?DoType=ReqDepts`\n- 确保接口返回的数据格式如下（示例）：\n  ```json\n  [\n    { "No": "001", "Name": "销售部" },\n    { "No": "002", "Name": "财务部" }\n  ]\n  ```\n',_key8:"分组数据源",_key9:' \n### 实体数据源配置说明\n说明如何配置实体数据源，以便在分组中正确展示数据。\n#### 数据格式要求\n- **固定列**：数据源的第三列必须为“关联外键列”，用于与分组数据源建立关联。\n- **数据获取方式**：支持SQL查询语句和API接口两种方式。\n#### SQL语句方式\n- 编写SQL查询语句，确保查询结果包含`No`、`Name`和`关联外键列`三列。\n- 示例SQL语句：\n  ```sql\n  SELECT No, Name, BanJiNo FROM Demo_Student;\n  ```\n  或\n  ```sql\n  SELECT No, Name, FK_Dept FROM Port_Emp;\n  ```\n#### API接口方式\n- 配置一个返回JSON格式数据的API接口，该接口返回的数据同样必须包含`No`、`Name`和`关联外键列`三列。\n- 示例API接口URL：`/DataUser/Handler.ashx?DoType=Demo_Students`\n- 确保接口返回的数据格式如下（示例）：\n  ```json\n  [\n    { "No": 1, "Name": "张三", "关联外键列": "001" },\n    { "No": 2, "Name": "李四", "关联外键列": "002" }\n  ]\n  ```\n'},poplist:{_key1:"单实体平铺",_key10:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key11:"选择类型",_key12:"{'@0=单选@1=多选'}",_key13:"标题",_key14:"查找",_key15:"查找按钮标签",_key16:"确定后执行的JS",_key17:"弹窗高度",_key18:"弹窗宽度",_key19:` 
  ### 说明
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法().
   `,_key2:"数据来源",_key20:` 
   ### 说明
   1. 设置一个可以返回json的数据源该数据源有No,Name, 关联外键列 三个约定的列.  
   1. 比如:Url事例: /DataUser/Handler.ashx?DoType=Demo_Students
   1. SQL事例: SELECT No,Name,BanJiNo FROM Demo_Student
   1. SQL事例: SELECT No,Name,FK_Dept FROM Port_Emp
    `,_key3:`
 ### 字典表配置说明
 为了成功配置并实现单实体平铺功能，您需要提前在系统中创建字典，以下是详细的配置步骤。
 #### 数据源维护入口
- 在低代码平台的界面右上方，您可以找到一个“数据源”快捷入口。点击进入数据源维护页面。
- 在左侧树结构中选择“本机数据源（local）” -> “字典”后，点击新建按钮。
- 在新建界面中选择“内置字典表”或“SQL查询字典表”，并在选择数据结构步骤中选择“编号名称”，完成创建。
    `,_key4:"字典表(无参数)",_key5:"数据源表达式",_key6:"主机",_key7:"外观",_key8:"设置显示列数",_key9:"展示方式"},popselfurl:{_key1:"自定义url弹窗",_key2:"表单ID",_key3:"模式(大类)",_key4:"类型(小类)",_key5:"标题",_key6:"弹窗高度",_key7:"弹窗宽度"},poptable:{_key1:"表格弹窗",_key10:"分页总数数据源",_key11:"数据列名与中文意思对照",_key12:"外观",_key13:"展示方式",_key14:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key15:"选择类型",_key16:"{'@0=单选@1=多选'}",_key17:"打开是否直接加载数据",_key18:"标题",_key19:"查找",_key2:"数据来源",_key20:"查找按钮标签",_key21:"弹窗高度",_key22:"弹窗宽度",_key23:` 
  #### 帮助
  - 显示在搜索文本框的背景文字，比如:
  - 请输入付款人名称,进行搜索。
  - 输入人员编号,名称，名称全拼,简拼关键字搜索。
  `,_key24:` 
  #### 帮助

  该设置对table查询有效,(可以为空)：日期的默认值是JS函数表达式.
  SQL格式为:
  $Para=BanJiNo#Label=所在班级#ListSQL=Select No,Name FROM Demo_BanJi
  $Para=XB#Label=性别#EnumKey=XB
  $Para=RegDate#Label=注册日期从#DefVal=(new Date( (new Date().setDate(-30 + new Date().getDate()))))
  $Para=RegDate#Label=到#DefVal=(new Date())
  URL格式为:
  $Para=BanJiNo#Label=所在班级#ListURL=/DataUser/Handler.ashx?xxx=sss
  执行CCFromRef.js返回JSON格式为:
  $Para=BanJiNo#Label=所在班级#ListFuncName=MyFunc
  `,_key25:`{' 
  #### 帮助
   - 设置一个查询的SQL语句，必须返回No,Name两个列。
   - 该参数支持ccbpm表达式,比如:SELECT No, Name FROM WF_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 必须有：如果查询结果需要分页时必须包含@PageIdx @PageSize @Key 三个参数,查询结果不分页时必须包含@Key,分别标识:@PageIdx =第几页, @PageSize=每页大小. @Key=关键字
   - 比如For SQLServer: SELECT TOP @PageSize * FROM ( SELECT row_number() over(order by t.No) as rownumber,No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%' ) A WHERE rownumber > @PageIdx
   - 比如For Oracle: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
   - 比如For MySQL: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
   - 查询结果分页时设置: 如果查询结果需要分页时，设置的查询条件必须在数据源中包含,时间的查询条件的设置增加RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate'
   - 查询结果不分页时设置: 添加的查询条件为执行SQL查询时SQL语句后面不添加，解析的时候自动添加，其余的查询方式需要包含添加的查询条件
  '}`,_key26:` 
   #### 帮助
   - 该值为空时查询结果不执行分页
   - 总条数: SELECT COUNT(no) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
  `,_key27:` 
   #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  `,_key28:` 
 
  #### 帮助
 
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 

  `,_key3:"表单ID",_key4:"模式(大类)",_key5:"类型(小类)",_key6:"数据源",_key7:"搜索提示",_key8:"查询条件设置",_key9:"数据源"},poptablesearch:{_key1:"表格弹窗",_key10:"分页总数数据源",_key11:"数据列名与中文意思对照",_key12:"外观",_key13:"展示方式",_key14:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key15:"选择类型",_key16:"{'@0=单选@1=多选'}",_key17:"打开是否直接加载数据",_key18:"标题",_key19:"查找",_key2:"数据来源",_key20:"查找按钮标签",_key21:"弹窗高度",_key22:"弹窗宽度",_key23:` 
  #### 帮助
  - 显示在搜索文本框的背景文字，比如:
  - 请输入付款人名称,进行搜索。
  - 输入人员编号,名称，名称全拼,简拼关键字搜索。
  `,_key24:` 
  #### 帮助

  该设置对table查询有效,(可以为空)：日期的默认值是JS函数表达式.
  SQL格式为:Para必须是对应查询表中的字段
  $Para=BanJiNo#Label=所在班级#ListSQL=Select No,Name FROM Demo_BanJi
  $Para=XB#Label=性别#EnumKey=XB
  $Para=RegDate#Label=注册日期从#DefVal=(new Date( (new Date().setDate(-30 + new Date().getDate()))))
  $Para=RegDate#Label=到#DefVal=(new Date())
  URL格式为:
  $Para=BanJiNo#Label=所在班级#ListURL=/DataUser/Handler.ashx?xxx=sss
  执行CCFromRef.js返回JSON格式为:
  $Para=BanJiNo#Label=所在班级#ListFuncName=MyFunc
  `,_key25:` 
  #### 帮助
   - 设置一个查询的SQL语句，必须返回No,Name两个列。
   - 该参数支持ccbpm表达式,比如:SELECT No, Name FROM WF_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 必须有：设置的查询条件必须在数据源中包含,时间的查询条件的设置增加RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate'
   - 分页:MySQL不包含PageIdx,PageSize;SQLServer必须包含PageIdx,PageSize;Oracle,KingBaseR3,KingBaseR6可以包含也可以不包含PageIdx,PageSize,
   - 比如For SQLServer:SELECT TOP @PageSize * FROM ( SELECT row_number() over(order by t.No) as rownumber,No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%' AND BanJiNo='@BanJiNo' AND XB='@XB' AND RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate' ) A WHERE rownumber > @PageIdx
   - 比如For MySQL:SELECT No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%' AND BanJiNo='@BanJiNo' AND XB='@XB' AND RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate' 
  `,_key26:` 
   #### 帮助
   - 分页总条数
   - 总条数: SELECT COUNT(no) FROM Demo_Student WHERE Name LIKE '%@Key%' AND BanJiNo='@BanJiNo' AND XB='@XB' AND RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate'
  `,_key27:` 
   #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  `,_key28:` 
 
  #### 帮助
 
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 

  `,_key3:"表单ID",_key4:"模式(大类)",_key5:"类型(小类)",_key6:"数据源",_key7:"搜索提示",_key8:"查询条件设置",_key9:"数据源"},poptablesimple:{_key1:"表格弹窗",_key10:"数据列名与中文意思对照",_key11:"外观",_key12:"展示方式",_key13:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key14:"选择类型",_key15:"{'@0=单选@1=多选'}",_key16:"标题",_key17:"查找",_key18:"查找按钮标签",_key19:"弹窗高度",_key2:"数据来源",_key20:"弹窗宽度",_key21:` 
  #### 帮助
  - 显示在搜索文本框的背景文字，比如:
  - 请输入付款人名称,进行搜索。
  - 输入人员编号,名称，名称全拼,简拼关键字搜索。
  `,_key22:` 
  #### 帮助

  该设置对table查询有效,(可以为空)：日期的默认值是JS函数表达式.
  SQL格式为:
  $Para=BanJiNo#Label=所在班级#ListSQL=Select No,Name FROM Demo_BanJi
  $Para=XB#Label=性别#EnumKey=XB
  $Para=RegDate#Label=注册日期从#DefVal=(new Date( (new Date().setDate(-30 + new Date().getDate()))))
  $Para=RegDate#Label=到#DefVal=(new Date())
  URL格式为:
  $Para=BanJiNo#Label=所在班级#ListURL=/DataUser/Handler.ashx?xxx=sss
  执行CCFromRef.js返回JSON格式为:
  $Para=BanJiNo#Label=所在班级#ListFuncName=MyFunc
  `,_key23:`{' 
  #### 帮助
   - 设置一个查询的SQL语句，必须返回No,Name两个列。
   - 该参数支持ccbpm表达式,比如:SELECT No, Name FROM WF_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 必须有：如果查询结果需要分页时必须包含@PageIdx @PageSize @Key 三个参数,查询结果不分页时必须包含@Key,分别标识:@PageIdx =第几页, @PageSize=每页大小. @Key=关键字
   - 比如For SQLServer: SELECT TOP @PageSize * FROM ( SELECT row_number() over(order by t.No) as rownumber,No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%' ) A WHERE rownumber > @PageIdx
   - 比如For Oracle: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
   - 比如For MySQL: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
   - 查询结果分页时设置: 如果查询结果需要分页时，设置的查询条件必须在数据源中包含,时间的查询条件的设置增加RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate'
   - 查询结果不分页时设置: 添加的查询条件为执行SQL查询时SQL语句后面不添加，解析的时候自动添加，其余的查询方式需要包含添加的查询条件
  '}`,_key24:` 
   #### 帮助
   - 该值为空时查询结果不执行分页
   - 总条数: SELECT COUNT(no) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
  `,_key25:` 
   #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  `,_key26:` 
 
  #### 帮助
 
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 

  `,_key3:"表单ID",_key4:"模式(大类)",_key5:"类型(小类)",_key6:"数据源",_key7:"搜索提示",_key8:"初始化列表数据源",_key9:"关键字查询数据源"},poptree:{_key1:"树干弹窗",_key10:"树干列表数据源 ",_key11:`
#### 帮助：根节点树编号参数说明
- 此参数用来设置树结构的根节点编号。
- **支持ccbpm表达式**：允许使用特定的ccbpm表达式来指定参数。例如：
  - \`@WebUser.DeptNo\` 表示当前登录人的部门编号
  - \`@表单字段名\` 表示表单中的字段名称，需要填写具体的字段名称
  - \`@WebUser.OrgNo\` 表示当前登录人的组织编号
    `,_key12:"根节点树编号",_key13:`
#### 帮助：列名中文对照参数说明
- 该选项可以为空,列表的表头需要用中文显示.
- **示例**：
  \`\`\`
  No=编号,Name=名称,Tel=电话,Email=邮件
  \`\`\`
`,_key14:"列名中文对照",_key15:"确定后执行的JS",_key16:"是否懒加载?",_key17:"父子节点是否级联",_key18:"是否全路径显示(不显示顶级父节点)",_key19:"外观",_key2:"数据来源",_key20:"展示方式",_key21:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key22:"选择类型",_key23:"{'@0=单选@1=多选'}",_key24:"标题",_key25:"查找",_key26:"查找按钮标签",_key27:"弹窗高度",_key28:"弹窗宽度",_key29:"配置错误:树干列表数据源必须包含, @Key 表达式, 请参考说明.",_key3:"表单ID",_key30:` 
 
  #### 帮助
   - 显示在搜索文本框的背景文字，比如:
   - 请输入付款人名称,进行搜索。
   - 输入人员编号,名称，名称全拼,简拼关键字搜索。
   
   `,_key31:` 
 
  #### 帮助
 
 
   - 点击关键字执行搜索返回的数据源，@Key是关键字,是搜索的关键字.
   - For URL:/DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key
   - For SQL: SELECT No,Name FROM Port_Emp WHERE No like '%@Key%' OR Name like '%@Key%'
    
    `,_key32:` 
 
  #### 帮助
   - 设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列.
   - For URL:/DataUser/Handler.ashx?DoType=ReqDepts
   - For SQL:SELECT No,Name, ParentNo FROM Port_Dept ORDER BY Idx
  #### 懒加载说明:
   - 如果是懒加载，数据源里必须有 @Key 字段.
   - 初始化的时候，使用 @Key 作为父节点的编号。
   - 比如： SELECT No,Name,ParentNo FROM Port_Dept WHERE No='@Key' OR ParentNo='@Key' ORDER BY Idx
    `,_key33:` 
 
  #### 帮助
 
 
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName @WebUser.OrgNo
    
    `,_key34:` 
 
  #### 帮助
 
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 

  `,_key4:"模式(大类)",_key5:"类型(小类)",_key6:"数据源",_key7:`
#### 帮助：搜索提示参数说明
- **搜索提示背景文字**：显示在搜索文本框中的背景提示文字，旨在引导用户输入正确的搜索关键词。例如：
  - “请输入付款人名称，进行搜索。”
  - “输入人员编号、名称、名称全拼或简拼关键字进行搜索。”
    `,_key8:"搜索提示",_key9:"搜索数据源"},poptreeens:{_key1:"树干叶子弹窗",_key10:"搜索数据源",_key11:"\n#### 帮助：左侧树列表数据源参数说明\n- **数据源要求**：\n  - 必须能够返回 JSON 格式的数据。\n  - 数据源应包含以下三个约定的列：`No`（编号）、`Name`（名称）、`ParentNo`（父级编号）。\n##### 使用示例\n- **URL 示例**：\n  ```\n  /DataUser/Handler.ashx?DoType=ReqDepts\n  ```\n- **SQL 示例**：\n  ```sql\n  SELECT No, Name, ParentNo FROM Port_Dept\n  ```\n    ",_key12:"左侧树列表数据源",_key13:`
#### 帮助：根节点树编号参数说明
- 此参数用来设置树结构的根节点编号。
- **支持ccbpm表达式**：允许使用特定的ccbpm表达式来指定参数。例如：
  - \`@WebUser.DeptNo\` 表示当前登录人的部门编号
  - \`@表单字段名\` 表示表单中的字段名称，需要填写具体的字段名称
  - \`@WebUser.OrgNo\` 表示当前登录人的组织编号
    `,_key14:"根节点树编号",_key15:"\n#### 帮助：实体数据源参数说明\n- **选择左边的树返回的详细信息列表数据源**：\n  - `@Key` 是关键字，代表选择的树节点编号。\n##### 使用示例\n- **URL 示例**：\n  ```\n  /DataUser/Handler.ashx?DoType=ReqEmpsByDeptNo&DeptNo=@Key\n  ```\n- **SQL 示例**：\n  ```sql\n  SELECT No, Name, Tel, Email FROM Port_Emp WHERE FK_Dept = '@Key'\n  ```\n    ",_key16:"实体数据源",_key17:`
#### 帮助：列名中文对照参数说明
- 该选项可以为空,列表的表头需要用中文显示.
- **示例**：
  \`\`\`
  No=编号,Name=名称,Tel=电话,Email=邮件
  \`\`\`
`,_key18:"列名中文对照",_key19:`
#### 帮助
 - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法.
        `,_key2:"数据来源",_key20:"确定后执行的JS",_key21:"外观",_key22:"展示方式",_key23:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key24:"选择类型",_key25:"{'@0=单选@1=多选'}",_key26:"标题",_key27:"查找",_key28:"查找按钮标签",_key29:"弹窗高度",_key3:"表单ID",_key30:"弹窗宽度",_key4:"模式(大类)",_key5:"类型(小类)",_key6:"数据源",_key7:`
#### 帮助：搜索提示参数说明
- **搜索提示背景文字**：显示在搜索文本框中的背景提示文字，旨在引导用户输入正确的搜索关键词。例如：
  - “请输入付款人名称，进行搜索。”
  - “输入人员编号、名称、名称全拼或简拼关键字进行搜索。”
    `,_key8:"搜索提示",_key9:"\n#### 帮助：搜索数据源参数说明\n- **描述**：通过点击弹窗中的查询按钮执行搜索操作，返回相应的数据源。\n- **@Key 参数说明**：\n  - 描述：这是搜索的关键字。\n  - 示例：输入关键字后，系统将基于该关键字进行搜索。\n##### 使用示例\n- **URL 示例**：\n  ```\n  /DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key\n  ```\n  - 说明：在 URL 中，`@Key` 将被替换为实际的关键字，用于执行搜索操作。\n- **SQL 示例**：\n  ```sql\n  SELECT No, Name FROM Port_Emp WHERE No LIKE '%@Key%' OR Name LIKE '%@Key%'\n  ```\n  - 说明：在 SQL 查询中，`@Key` 将被替换为实际的关键字，用于在 `Port_Emp` 表中搜索匹配的记录。\n    "},poptreeenssftable:{_key1:"树干叶子模式(绑定字典表)",_key10:"根节点树编号",_key11:"实体数据源",_key12:`
#### 帮助：列名中文对照参数说明
- 该选项可以为空,列表的表头需要用中文显示.
- **示例**：
  \`\`\`
  No=编号,Name=名称,Tel=电话,Email=邮件
  \`\`\`
`,_key13:"列名中文对照",_key14:"确定后执行的JS",_key15:"外观",_key16:"展示方式",_key17:"{'@0=POP弹出窗@1=下拉搜索选择'}",_key18:"选择类型",_key19:"{'@0=单选@1=多选'}",_key2:"数据来源",_key20:"打开Pop弹出窗的方式",_key21:"{'@0=双击打开@1=点击按钮打开'}",_key22:"标题",_key23:"查找",_key24:"查找按钮标签",_key25:"弹窗高度",_key26:"弹窗宽度",_key27:`
  #### 帮助
   - 点击关键字执行搜索返回的数据源，@Key是关键字,是搜索的关键字.
   - For URL:/DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key
   - For SQL: SELECT No,Name FROM Port_Emp WHERE No like '%@Key%' OR Name like '%@Key%'
  `,_key28:`
  #### 帮助
   - 设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列.
   - For URL:/DataUser/Handler.ashx?DoType=ReqDepts
   - For SQL:SELECT No,Name, ParentNo FROM Port_Dept
  `,_key29:`
  #### 帮助
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName ,@WebUser.OrgNo 
  `,_key3:"表单ID",_key30:`
  #### 帮助
   - 选择右边的树返回的详细信息列表数据源 ， @Key是关键字,是选择的树节点编号.
   - For URL:/DataUser/Handler.ashx?DoType=ReqEmpsByDeptNo&DeptNo=@Key
   - For SQL:SELECT No,Name FROM Port_Emp WHERE FK_Dept='@Key'
  `,_key31:`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
  `,_key4:"模式(大类)",_key5:"类型(小类)",_key6:`
#### 帮助：搜索提示参数说明
- **搜索提示背景文字**：显示在搜索文本框中的背景提示文字，旨在引导用户输入正确的搜索关键词。例如：
  - “请输入付款人名称，进行搜索。”
  - “输入人员编号、名称、名称全拼或简拼关键字进行搜索。”
    `,_key7:"搜索提示",_key8:"搜索数据源",_key9:"左侧树列表数据源"}},qrcode:{gpe_qrcode:{_key1:"扫码录入",_key2:"扫码录入",_key3:"禁用",_key4:"二维码",_key5:"条码",_key6:`
  #### 帮助
   - 禁用：不使用扫码录入。
   - 二维码：适用于移动端，扫二维码获得一些信息，进行一些操作。
   - 条码：适用于移动端，扫条码获得一些信息，进行一些操作。
  #### 场景
   - 利用扫描枪或手机扫描功能，把带有识别码的物品信息录入到系统中。
   - 比如：维修工具归还流程中，当工具归还时，可以利用外置扫描枪，扫描工具上的识别码（二维码或条码）。
   - 把工具的编号，名称等信息自动录入到流程表单中。
   
  

  `,_key7:`
  #### 帮助
   - 用户向通过扫描二维码之后获得一些信息，进行一些操作。
   - 我们把这个场景叫做二维码，扫描。
  `,_key8:`
  #### 帮助
   - 适用于移动端，扫条码获得一些信息，进行一些操作
  `}},radiobtns:{gpe_radiobtns:{_key1:"选项联动控件",_key2:"选项联动控件",_key3:"不启用",_key4:"启用设置",_key5:`
  #### 帮助
   - 不启用：不对其它控件进行控制。
   - 选项联动控件，就是选择一个Item,对其他控件实现隐藏，显示，设置特定的值的功能。
   - 比如: 请假表单的请假类型，选择病假，让其上传病例，填写所在医院，请事假就不需要显示附件上传与所在医院控件。
  #### 选择病假-效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns.png "屏幕截图.png") 
  #### 选择事假-效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns1.png "屏幕截图.png") 
  `,_key6:`

  #### 帮助
  - 就是选择一个Item,对其他控件实现隐藏，显示，设置特定的值的功能。
  - 点击设置进入详细设置.
  - 配置图例1
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtnsSetting.png "屏幕截图.png") 
  - 配置图例2
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtnsSetting1.png "屏幕截图.png") 
  - 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns.png "屏幕截图.png") 
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns1.png "屏幕截图.png") 

  `},gperadiobtns:{_key1:"未完成",_key2:"执行JS脚本(可以为空)",_key3:"Tip 提示信息(可以为空)",_key4:` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `,_key5:` 
   #### 说明
   - zhoupeng 补充
    `,_key6:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `},gpn_rbnewattr:{_key1:"新增影响的元素",_key2:"影响的字段",_key3:"选择影响的字段",_key4:"影响的从表",_key5:"影响的附件",_key6:"设置成功,请关闭或者设置其他元素,进行编辑.",_key7:`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  
`,_key8:`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`,_key9:`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`},rbath:{_key1:"联动附件",_key10:"{'@0=不设置@1=可编辑@2=可编辑必填@3=可见@4=不可见'}",_key11:"状态",_key12:"设置值",_key2:"关联主键",_key3:"表单ID",_key4:"字段",_key5:"模式1",_key6:"模式",_key7:"字段名",_key8:"枚举值",_key9:"选项"},rbattr:{_key1:"联动字段",_key10:"{'@0=不设置@1=可编辑@2=可编辑必填@3=可见@4=不可见'}",_key11:"状态",_key12:"设置值",_key2:"关联主键",_key3:"表单ID",_key4:"字段",_key5:"模式1",_key6:"模式",_key7:"字段名",_key8:"枚举值",_key9:"选项"},rbdtl:{_key1:"联动从表",_key10:"状态",_key2:"关联主键",_key3:"表单ID",_key4:"控件",_key5:"模式1",_key6:"模式",_key7:"字段名",_key8:"枚举值",_key9:"{'@0=不设置@1=可编辑@2=可编辑必填@3=可见@4=不可见'}"}},readonlylink:{gpe_readonlylink:{_key1:"字段值链接",_key10:`
  #### 帮助
  - 定义: 对输入的字段进行详尽的描述，文字特别多，就需要此功能.
  - 比如: 项目申报流程中，对项目的预期效益进行描述.
  #### 效果图
  - 暂无
  `,_key11:`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 支持markdown 语法, 支持html.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `,_key12:`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 支持markdown 语法, 支持html.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `,_key13:`{'
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 格式: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - 解析后的格式: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - 解析说明, @BillNo,@JinE 就是字段名. 解析的时候，会把字段名替换掉.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  '}`,_key14:`{'
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 格式: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - 解析后的格式: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - 解析说明, @BillNo,@JinE 就是字段名. 解析的时候，会把字段名替换掉.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  '}`,_key2:"字段值链接",_key3:"禁用",_key4:"弹出帮助信息",_key5:"请按照格式输入内容",_key6:"侧滑弹出url",_key7:"请输入url",_key8:"模态弹窗",_key9:"新窗口弹出url"},linkattr:{_key1:"链接属性",_key2:"高度",_key3:"宽度"}},reqdays:{gpe_reqdays:{_key1:"求两个日期之差",_key2:"求两个日期之差",_key3:"不启用",_key4:"选择日期",_key5:`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。
  #### 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `,_key6:`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `},gpereqdays:{_key1:"两个日期之差",_key10:"{'@ReqDays=按整天计算@ReqTimes=按天小时计算'}",_key11:"计算时间从",_key12:"对按照小时计算有效.",_key13:"计算时间到",_key14:"对按照小时计算有效.",_key15:"当前字段是整数类型，[计算方式] 需要选择按照整天计算.",_key16:` 
   #### 说明
   - 在表单中选择日期计算的终止值字段，比如：请假日期到 
    `,_key17:` 
  #### 说明
  - 在表单中选择日期计算的起始值字段，比如：请假日期从 
   `,_key2:"基本设置",_key3:"表单ID",_key4:"表单ID",_key5:"日期从",_key6:"到",_key7:"节假日",_key8:"{'@0=不计算节假日@1=计算节假日'}",_key9:"计算方式"}},rmbdaxie:{gpe_rmbdaxie:{_key1:"人民币大写",_key2:"人民币大写",_key3:"不启用",_key4:"选择只读的人民币大写字段",_key5:`
  #### 帮助
   - 定义：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出（在一个金额类型或者数值类型的字段输入时自动在另外一个文本框上显示该输入值的人民币大写.）。
   - 设置过程: 1.创建一个大写输出的文本框;2.设置只读状态;3.在需要转大小写的字段上点击属性;4.设置人民币大写.
   - 比如: **合同付款金额**需要转人民币大写，就可以在**合同付款金额**的字段属性中 => 基本设置 => 人民币大写 => 选择只读的人民币大写字段，选择输出人民币大写的字段点击保存即可。
   - 应用场景：银行、单位和个人在填写各种票据和结算凭证时必须遵守严格的标准和规范.
   #### 效果图
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 

   ### 配置图
   - 配置图例1
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie2.png "屏幕截图.png") 
   - 配置图例2
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie1.png "屏幕截图.png") 
   - 配置图例3
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie.png "屏幕截图.png") 
   - 运行图例
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
 
   `,_key6:`
  #### 帮助
   - 不启用：不对其他文本框实现大写转换.
   - 人民币大写：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
  `}},sftable:{menonamep0:{_key1:"编号名称字典(无参)",_key10:` 
   #### 说明
   - 该字段只读
   - 当您选择一个字典的时候，点击保存该字典要获得数据的表达就会自动填充上来.
    `,_key11:` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `,_key12:` 
   #### 说明
   - zhoupeng 补充
    `,_key13:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"表单ID",_key4:"当前字段",_key5:"字典表(无参)",_key6:"数据源表达式",_key7:"主机",_key8:"设置信息",_key9:`{' 
  #### resufull数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:/get_BU_PDT/{accesstoken}/{BU}
  - 标识他需要二个参数,{accesstoken} 与  {BU} ， 这个{BU}就是我们的联动的 @Key, 就是当前下拉框的选中的值.
  - 在【参数格式】里我们输入:{BU}=@Key;{accesstoken}=@WebUser.Token
  - 说明: @WebUser.Token 是系统参数, @Key 是ccform约定的参数.
  #### SQL数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@Key'
  - 参数格式:就可以为空,必须要输入.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@BU'
  - 参数格式: @BU=@Key;
   '}`},menonamep1:{_key1:"编号名称字典(有参)",_key10:` 
   #### 说明
   - 该字段只读
   - 当您选择一个字典的时候，点击保存该字典要获得数据的表达就会自动填充上来.
    `,_key11:` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `,_key12:` 
   #### 说明
   - zhoupeng 补充
    `,_key13:` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `,_key2:"基本设置",_key3:"表单ID",_key4:"当前字段",_key5:"字典表",_key6:"数据源表达式",_key7:"主机",_key8:"设置信息",_key9:`{' 
  #### resufull数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:/get_BU_PDT/{accesstoken}/{BU}
  - 标识他需要二个参数,{accesstoken} 与  {BU} ， 这个{BU}就是我们的联动的 @Key, 就是当前下拉框的选中的值.
  - 在【参数格式】里我们输入:{BU}=@Key;{accesstoken}=@WebUser.Token
  - 说明: @WebUser.Token 是系统参数, @Key 是ccform约定的参数.
  #### SQL数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@Key'
  - 参数格式:就可以为空,必须要输入.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@BU'
  - 参数格式: @BU=@Key;
   '}`}},singlechoicesmall:{gpe_singlechoicesmall:{_key1:"小范围单选",_key10:`
  #### 说明
   - 值用逗号分开,比如: 飞机,火车,轮船,火箭,其他
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmallPeizhi.png "屏幕截图.png") 
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  
  `,_key11:`
  #### 说明
   - 系统用枚举值作为该字段的单选
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")

  `,_key12:`
  #### 说明
   - 系统用系统外键作为该字段的单选
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  
  `,_key2:"小范围单选",_key3:"不设置",_key4:"按文本输入的值",_key5:"按照枚举值",_key6:"按照系统外键表计算",_key7:"按照SQL计算",_key8:"查询sql返回No,Name两列",_key9:`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行单项选择。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  `}},tbcascader:{_key1:"级联数据源",_key2:"数据源",_key3:"1级数据源:",_key4:"2级数据源:",_key5:"3级数据源:",_key6:`
  #### 说明
   - 设置一个数据源：必须包含No,Name两个列. 
   - 数据源支持ccbpm表达式,比如: SELECT * FROM Port_Dept WHERE ParentNo='@WebUser.DeptNo'
   - 比如: SELECT No,Name FROM CN_ShengFen 
   - 关于ccbpm表达式: @WebUser.No,@WebUser.Name,@WebUser.DeptNo 是当前用户登陆信息.
   - 暂时不支持字典.
  `,_key7:`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第1级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_City WHERE ShengFenNo='@Key'
   1. 暂时不支持字典.
  `,_key8:`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。  
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第2级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_QuXian WHERE CityNo='@Key'
   1. 暂时不支持字典.
  `},tbfullctrl:{gpe_tbfullctrl:{_key1:"字典维护",_key10:"字典维护",_key11:"文本框自动完成",_key12:"禁用",_key13:"简洁模式",_key14:"表格模式",_key15:"简洁模式(字典表)",_key16:"表格模式(字典表)",_key17:`
  #### 帮助
  - 禁用：不启用.
  - 文本框的自动完成，就是在文本框输入的时候，输入特定的关键字就可以搜索到要填写的内容.
  - 比如：人员输入、药品输入.
  - 分为：简洁模式与表格模式两种.
  #### 效果图
   - 简洁模式 
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple.png "屏幕截图.png")

  #### 效果图
   -  表格模式
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple1.png "屏幕截图.png")

  `,_key18:`
  #### 帮助
   - 填充SQL帮助
   1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
   1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
   1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
   1. 比如: SELECT No,Name FROM WF_Emp WHERE No LIKE '%@Key%'
   1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
   - 填充Url帮助
   1. 设置URL，返回的必须是json格式。
   1. 比如: /App/Handler.ashx?DoType=Emps&Key=@Key
   1. @Key 是输入的关键字

  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/SimplePeizhi.png "配置说明")

  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple.png "配置说明")
  `,_key19:`
  #### 帮助
   - 填充SQL帮助
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
  1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
  1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  1. 比如:SELECT No,Name,Name as CaoZuoYuanMingCheng,Tel as DianHua,Email,FK_Dept FROM WF_Emp WHERE No LIKE '%@Key%'
  1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'

  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/SimplePeizhi1.png "配置说明")
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple1.png "配置说明")
  `,_key2:"落值填充",_key3:"填充",_key4:"文本框自动完成",_key5:"填充",_key6:"填充",_key7:"填充",_key8:"字典维护",_key9:"填充"},tbfullctrl1:{_key1:"文本框自动完成",_key2:"数据源",_key3:"搜索列表数据源配置:",_key4:"显示内容",_key5:"{'@0=显示编号@1=显示名称'}",_key6:"当选择一个Item时候，把那个数据填充到当前文本框里?",_key7:`
  #### 说明
   - 填充SQL帮助
   1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
   1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
   1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
   1. 比如: SELECT No, Name FROM WF_Emp WHERE No LIKE '@key%'
   1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
   - 填充Url帮助
   1. 设置URL，返回的必须是json格式。
   1. 比如: /App/Handler.ashx?DoType=Emps&Key=@Key
   1. @Key 是输入的关键字

 
  `},tbfullctrl2:{_key1:"文本框自动完成2",_key10:`
  #### 说明
   
  1. 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
  1. 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  
  `,_key2:"数据源类型",_key3:"{'@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON'}",_key4:"数据源:",_key5:"数据列名与中文意思对照 ",_key6:"显示内容",_key7:"{'@0=显示编号@1=显示名称'}",_key8:"当选择一个Item时候，把那个数据填充到当前文本框里?",_key9:`
  #### 说明
   
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
  1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
  1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  1. 比如:SELECT No,Name,Name as CaoZuoYuanMingCheng,Tel as DianHua,Email,FK_Dept FROM WF_Emp WHERE No LIKE '%@Key%'
  1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
  `}},textareafullblank:{_key1:"级联数据源",_key2:"内容:",_key3:`
  #### 说明
   - 设置一个数据源：必须包含No,Name两个列. 
   - 数据源支持ccbpm表达式,比如: SELECT * FROM Port_Dept WHERE ParentNo='@WebUser.DeptNo'
   - 比如: SELECT No,Name FROM CN_ShengFen 
   - 关于ccbpm表达式: @WebUser.No,@WebUser.Name,@WebUser.DeptNo 是当前用户登陆信息.
   - 暂时不支持字典.
  `,_key4:`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第1级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_City WHERE ShengFenNo='@Key'
   1. 暂时不支持字典.
  `,_key5:`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。  
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第2级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_QuXian WHERE CityNo='@Key'
   1. 暂时不支持字典.
  `}},mapframeext:{_key1:"框架",_key10:"序号",_key11:"预制",_key2:"表单ID",_key3:"名称",_key4:"URL来源",_key5:"{'@0=自定义@1=地图@2=流程轨迹表@3=流程轨迹图'}",_key6:"宽度",_key7:"高度",_key8:"是否自动设置大小",_key9:"类型"},printtemplate:{frmprintdb:{_key1:"打印模板",_key10:"文件后缀",_key11:"状态",_key2:"表单ID",_key3:"表单名称",_key4:"实例ID",_key5:"模板ID",_key6:"模板名称",_key7:"打印人ID",_key8:"打印人名称",_key9:"打印日期"},frmprinttemplate:{_key1:"打印模板",_key2:"表单ID",_key3:"模板名称",_key4:"模板类型(rtf,excel,word)",_key5:"生成的文件类型",_key6:"是否启用?",_key7:"作废"},gpe_ptdbsrcbill:{_key1:"单据/实体:关联宿主表",_key2:"关联关系",_key3:"不需要关联",_key4:"需要关联",_key5:`
  #### 帮助
  - 选择的数据源是单据或者实体的时候.
 
  `,_key6:`
  #### 帮助
  

  `},gpn_frmprinttemplate:{_key1:"新建打印模板",_key10:"请输入模板名称",_key11:"VSTO模式Word",_key12:"输入名称",_key13:"我的word模板",_key14:"请输入模板名称",_key15:`
  #### 帮助
  - 枚举库维护, 进入枚举库后，在工具栏点击新建按钮.
  `,_key16:`
  #### 帮助
  - 数据源分为关系数据库类型的数据源与web服务的数据源.
  - 首先需要维护数据源，然后在数据源上创建字典.
  `,_key17:`
  #### 帮助
  - 字典表管理,在数据源上创建字典表.
  - 如果没有数据源，请首先创建数据源.
  `,_key18:`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `,_key19:`
  #### 帮助 
  - 待完善.
  `,_key2:"新建打印模板",_key20:`
  #### 帮助
  - 请输入要生成的字段名, 格式:英文字母开头下划线数字.
  - 该名称将会是数据库的真实字段.
  `,_key21:`
  #### 帮助
  - 请选择一个外键字典表，如果没有请在左侧创建一个字典表.
  - 创建外键字段,必须选定外键的字典表.
  - 列出来的都是无参数的字典.

  #### 关于外键字典表
  - 具有编码，名称数据我们称为字典表，比如：片区、省份、税种、税目、部门.
  - 创建外键字典表必须依托一个数据源.
  - 从其他系统获得的数据, 
  - 外键字典表可以链接到

  #### 字典数据来源类型
  - SQL语句：从关系数据库中获得来的.
  - WebApi: 通过web服务获得.
  - Javascript: 通过脚本的function方法获得.
  - ccform内置的数据维护,维护在ccbpm系统中的字典.

  #### 两种格式数据格式
  - 编号名称格式: 比如片区、省份.
  - 树结构模式: 比如部门、产品目录树.
  #### 数据源的类型
  - 关系数据库
  - web服务.

  `,_key22:`
  #### 帮助 
   - 选择枚举库的枚举.
   - 如果没有该数据，请点击枚举库管理，新建枚举.
  #### 定义.
   - 枚举分为int类型的枚举与string类型的枚举.
   - Int类型的枚举:政治面貌, 0=群众1=团员,2=党员.
   - String类型的枚举:政治面貌, qz=群众 ty=团员, dy=党员 .
   - 格式为(Item用逗号分开): 事假,病假,婚假,其它

  #### 枚举的存储
   - 枚举主表: Sys_EnumMain 
   - 枚举从表: Sys_Enum
  `,_key23:`
  #### 帮助
   - 填写格式: 枚举值=枚举标签; 
   - 例如: ty=团员,dy=党员,qz=群众
   - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
   - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
   - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
   - abc字段存储的是标记, abcT存储的是标签.
   - 这一点与外部数据源存储一致.
    `,_key24:`
  #### 帮助
  - int类型
 - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员， 1是党员，2是群众，这样就可以自己定义枚举值.
 - string类型
  - 填写格式2: @ty=团员@dy=党员@qz=群众
  - 系统解析为: ty是团员， dy是党员，qz是群众.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型或者string类型的字段，用于存储枚举的数据.
    `,_key25:`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `,_key3:"Rtf打印模板",_key4:"输入名称",_key5:"我的Rtf模板",_key6:"请输入模板名称",_key7:"VSTO模式Excel",_key8:"输入名称",_key9:"我的excel模板"},gpn_printrtf:{_key1:"打印模版管理",_key2:"导入表单",_key3:"导入模版",_key4:"下载模版",_key5:`
  #### 帮助 
   ##### 上传模板
   - 请上传您的表单模板.
   ##### 选择导入模式
   - 请选择导入模式.
   - 按照模版的表单编号导入1：如果该编号已经存在就提示错误.
   - 按照模版的表单编号导入2：如果该编号已经存在就直接覆盖.
   - 按照模版的表单编号导入3：如果该编号已经存在就增加@WebUser.OrgNo(组织编号)导入.
        `,_key6:`
  #### 帮助
   - 从表单库导入
  `},gpn_ptdbsrc:{_key1:"打印数据源",_key10:"我的SQL",_key11:"SQL内容",_key12:"输入支持ccbpm表达式的SQL",_key13:"参考帮助输入SQL",_key14:"自定义从表SQL",_key15:"输入编号",_key16:"输入名称",_key17:"我的SQL",_key18:"SQL内容",_key19:"输入支持ccbpm表达式的SQL",_key2:"打印数据源",_key20:"参考帮助输入SQL",_key21:"其他数据源",_key22:"插入图片",_key23:"输入编号",_key24:"输入名称",_key25:"我的SQL",_key26:"路径",_key27:"图片路径",_key28:"参考帮助",_key29:"插入饼图",_key3:"单据",_key30:"输入编号",_key31:"输入名称",_key32:"我的SQL",_key33:"饼图SQL表达式",_key34:"输入支持ccbpm表达式的SQL",_key35:"参考帮助输入SQL",_key36:"新建查询",_key37:"新建查询",_key38:"此数据源已存在",_key39:`
    #### 帮助 
    - 主表的单据
    - 未完成
     
          `,_key4:"实体",_key40:`
  #### 帮助 
   - 支持内置表达式, @WebUser.*, 是当前登陆人员信息: @WebUser.No 登陆账号, @WebUser.Name 名称, @WebUser.DeptNo 部门账号,  
   - 比如： SELECT No,Name,Tel,Email FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 支持表单主表数据表达式.
   - 比如：表单主表有@XXX字段, 编写SQL可以使用 SELECT ZZ,AA,BB FROM IIII WHERE OID=@XXX  
        `,_key41:`
  #### 帮助
   - 输入基于DataUser作为根目录的文件路径.
  `,_key5:"查询",_key6:"自定义数据源",_key7:"自定义主表SQL",_key8:"输入编号",_key9:"输入名称"},printtemplatertf:{_key1:"RTF模板",_key2:"基本属性",_key3:"名称",_key4:"生成的文件类型"},printtemplatevstoexcel:{_key1:"VSTOExcel模板",_key10:`
  #### 帮助
  - 是否允许保存？
  - 把vsto的表单作为打印模板的时候，用户打开文件，该文件是数据+模板文件.
  - 如果允许保存：用户修改后，就可以保存.
  `,_key2:"基本属性",_key3:"表单ID",_key4:"名称",_key5:"生成的文件类型",_key6:"是否允许保存生成的单据?",_key7:"数据源设置",_key8:"VSTOExcel打印模板设计器",_key9:"下载Office插件"},printtemplatevstoword:{_key1:"VSTOExcel模板",_key10:`
  #### 帮助
  - 是否允许保存？
  - 把vsto的表单作为打印模板的时候，用户打开文件，该文件是数据+模板文件.
  - 如果允许保存：用户修改后，就可以保存.
  `,_key2:"基本属性",_key3:"表单ID",_key4:"名称",_key5:"生成的文件类型",_key6:"是否允许保存生成的单据?",_key7:"数据源设置",_key8:"VSTOWord打印模板设计器",_key9:"下载Office插件"},ptdbsrc:{_key1:"打印数据源",_key10:"实体主键名称",_key11:"数据源",_key12:"查询表达式",_key13:"列属性",_key14:"没有查询到打印ID的数据",_key2:"表单ID",_key3:"表单名称",_key4:"模板ID",_key5:"数据源类型ID",_key6:"类型名称",_key7:"单据/实体ID",_key8:"单据/实体名称",_key9:"实体主键Key"},ptdbsrcbill:{_key1:"单据数据源",_key10:"单据ID",_key11:"单据名称",_key12:"关系设置",_key13:"数据源结构",_key14:"字段",_key15:"从表",_key16:"附件",_key2:"表单ID",_key3:"表单名称",_key4:"模板ID",_key5:"数据源类型ID",_key6:"类型名称",_key7:"关联主键",_key8:"主键(宿主表的字段)",_key9:"主键名称"},ptdbsrcsearch:{_key1:"查询",_key2:"查询ID",_key3:"查询名称"},ptdbsrcsql:{_key1:"SQL数据源",_key2:"表单ID",_key3:"表单名称",_key4:"模板ID",_key5:"数据源类型ID",_key6:"类型名称",_key7:"数据源",_key8:"查询表达式"}},sfdbsrc:{gpe_webapiresultmodel:{_key1:"数据标准转换模式",_key2:"数据标准转换模式",_key3:"不转换,采用标准格式.",_key4:"使用业务单元转换",_key5:`  
  #### 帮助
  - 驰骋提供的格式.
{
  code:200,
  message:'执行成功',
  data:'xxxxx'
  }

  - code=200 执行成功. code=500 执行失败, code=404 标识配置错误，没有连接.
   - 如果对方按照这个格式返回的数据,就不需要转换。
   #### 请参考
     ![输入图片说明](./resource/Admin/DBSrc/Dbsrc_resultObj.png "屏幕截图.png")  
  `,_key6:`
  #### 帮助
  - 要写一个 BuessUnit 类
  - 请参考:  BP.App.Demo.WebApi.BuessUnit_LocalWebApi_ResultObj
  - 在这个类里，把您的格式转换为驰骋的格式返回数据.
  `},gpn_apipara:{_key1:"新建",_key10:"参数名称",_key11:"SQL表达式",_key12:"参数ID",_key13:"参数名称",_key14:"Cookies(比如:token 获取后可以反复使用)",_key15:"不存储:(每次获取的时候重新计算)",_key16:"编号[",_key17:"]已经存在.",_key18:"编号[",_key19:"]已经存在.",_key2:"新建内置参数",_key20:"编号[",_key21:"]已经存在.",_key22:"编号[",_key23:"]已经存在.",_key24:`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `,_key25:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key26:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key27:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `,_key28:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `,_key29:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key3:"变量参数",_key30:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key31:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key32:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key33:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key34:`
  #### 帮助 
  - 暂无
  `,_key35:`
  #### 帮助
  - 暂无
    
  `,_key36:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key4:"参数ID",_key5:"参数名称",_key6:"存储位置",_key7:"业务单元-BuessUnit",_key8:"常量参数",_key9:"参数ID"},gpn_dbsrcsql:{_key1:"新建",_key10:"新建查询",_key11:"创建查询",_key12:"编号",_key13:"名称",_key14:"备注",_key15:"我的查询",_key16:"新建过程",_key17:"创建过程",_key18:"编号",_key19:"名称",_key2:"新建字典",_key20:"备注",_key21:"我的过程",_key22:"编号名称",_key23:"树结构",_key24:"编号[",_key25:"]已经存在.",_key26:"编号[",_key27:"]已经存在.",_key28:"编号:",_key29:"已存在.",_key3:"SQL查询字典表",_key30:`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `,_key31:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key32:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key33:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `,_key34:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `,_key35:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key36:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key37:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key38:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key39:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key4:"字典ID",_key40:`
  #### 帮助 
  - 暂无
  `,_key41:`
  #### 帮助
  - 暂无
    
  `,_key42:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key5:"字典名称",_key6:"填写SQL",_key7:"查询SQL",_key8:"查询语句",_key9:"数据结构"},gpn_dbsrcwebapi:{_key1:"新建",_key10:"新建查询",_key11:"创建查询",_key12:"编号",_key13:"名称",_key14:"备注",_key15:"我的查询",_key16:"新建过程",_key17:"创建过程",_key18:"编号",_key19:"名称",_key2:"新建字典",_key20:"备注",_key21:"我的过程",_key22:"编号名称",_key23:"树结构",_key24:"编号[",_key25:"]已经存在.",_key26:"编号[",_key27:"]已经存在.",_key28:"编号:",_key29:"已存在.",_key3:"WebApi接口字典表",_key30:`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `,_key31:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key32:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key33:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `,_key34:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `,_key35:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key36:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key37:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key38:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key39:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key4:"字典ID",_key40:`
  #### 帮助 
  - 暂无
  `,_key41:`
  #### 帮助
  - 暂无
    
  `,_key42:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key5:"字典名称",_key6:"服务链接",_key7:"路径与参数",_key8:"输入主机的后部分",_key9:"数据结构"},gpn_local:{_key1:"新建",_key10:"数据结构",_key11:"SQL查询字典表",_key12:"字典ID",_key13:"字典名称",_key14:"填写SQL",_key15:"查询SQL",_key16:"查询语句",_key17:"数据结构",_key18:"新增外部数据源字典",_key19:"请在数据源里维护.",_key2:"新建字典",_key20:"新建查询",_key21:"创建查询",_key22:"编号",_key23:"名称",_key24:"备注",_key25:"我的查询",_key26:"查询类型",_key27:"新建过程",_key28:"创建过程",_key29:"编号",_key3:"实体字典表",_key30:"名称",_key31:"我的过程",_key32:"新建枚举",_key33:"新建枚举",_key34:"枚举ID",_key35:"枚举名称",_key36:"请输入内容(比如:男,女)",_key37:"多行记录(集合查询)",_key38:"单行记录(实体查询)",_key39:"编号名称",_key4:"字典ID",_key40:"树结构",_key41:"请在数据源里维护,操作手册.https://docs.qq.com/doc/DRG52QmlyeG1kSUJE",_key42:"编号[",_key43:"]已经存在.",_key44:"编号[",_key45:"]已经存在.",_key46:"枚举值已经存在",_key47:"多个枚举值使用 , 或 @ 符号分开.",_key48:"多个枚举值使用逗号分开.",_key49:"枚举键和枚举值使用等号连接.",_key5:"字典名称",_key50:"请填写枚举键.",_key51:"请填写枚举值.",_key52:"编号:",_key53:"已存在.",_key54:`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `,_key55:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key56:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key57:`
  #### 字典表
  - 字典表也叫元数据表，具有编号,名称数据类型, 比如: 省份，片区、城市、税种，税目.
  - 字典表的内容可以让业务人员维护的表.
  - 有两种类型: 编码结构的字典表No,Name, 树结构的字典表No,Name,ParentNo.
  #### 内置字典表
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   - 这种方式，不需要创建新的表.
   - 局限性:只有No,Name类型编码表，或者No,Name,ParentNo的树结构的表.不允许扩展其他的属性.
  #### 实体字典表
   - 创建指定的表的外键表，字典的ID对应的是一个当前数据库存在的表,如果没有就自动创建这个表.
   - 用户可以定义定义其他的属性，比实体简单，是实体的一种.
   - 比如: 班级字典表，可以增加班主任、班级学生数量字段.
  `,_key58:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `,_key59:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key6:"数据结构",_key60:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key61:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key62:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key63:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key64:`
  #### 帮助 
  - 暂无
  `,_key65:`
  #### 帮助
  - 暂无
    
  `,_key66:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key7:"内置字典表",_key8:"字典ID",_key9:"字典名称"},gpn_sfdbsrc:{_key1:"创建数据源",_key10:"名称",_key11:"连接串",_key12:"SQLServer数据库",_key13:"Oracle数据库",_key14:"编号",_key15:"名称",_key16:"连接串",_key17:"Oracle数据库",_key18:"Informix数据库",_key19:"编号",_key2:"关系数据库",_key20:"名称",_key21:"连接串",_key22:"Oracle数据库",_key23:"人大金仓库R3",_key24:"编号",_key25:"名称",_key26:"连接串",_key27:"人大金仓库R3",_key28:"人大金仓库R6",_key29:"编号",_key3:"MySQL数据库",_key30:"名称",_key31:"连接串",_key32:"人大金仓库R6",_key33:"优漩",_key34:"编号",_key35:"名称",_key36:"连接串",_key37:"优漩数据库",_key38:"达梦",_key39:"编号",_key4:"编号",_key40:"名称",_key41:"连接串",_key42:"达梦",_key43:"瀚高",_key44:"编号",_key45:"名称",_key46:"连接串",_key47:"瀚高",_key48:"服务url",_key49:"WebApi模式",_key5:"名称",_key50:"编号",_key51:"名称",_key52:"主机地址",_key53:"WebApi模式",_key54:"编号已经存在",_key55:`
  #### 连接到MySQL数据库
   - 支持mysql各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=3306;Initial Catalog=testDB;User ID=root;Password=ccflow;SslMode=none;
   - **Java连接串实例**
     IP=127.0.0.1;Port=3306;DBName=testDB;Username=root;Password=ccflow;
  `,_key56:`
  #### 连接到 MSSQL 数据库
   - 支持 MSSQL 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=1433;Initial Catalog=testDB;User ID=root;Password=ccflow;SslMode=none;
   - **Java连接串实例**
     IP=127.0.0.1;Port=1433;DBName=testDB;Username=root;Password=ccflow;
  `,_key57:`
  #### 连接到 Oracle 数据库
   - 支持 Oracle 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1:1521/ORCL;User Id=CCFLOW;Password=CCFLOW123;
   - **Java连接串实例**
     IP=127.0.0.1;Port=1521;DBName=testDB;Username=root;Password=ccflow;
  `,_key58:`
  #### 连接到 KindingBase 数据库
   - 支持 KindingBase 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=54321;Initial Catalog=testDB;User ID=root;Password=ccflow;
   - **Java连接串实例**
     IP=127.0.0.1;Port=54321;DBName=testDB;Username=root;Password=ccflow;
  `,_key59:`
  #### 帮助
   - URL数据源也称为webapi数据源,微服务数据源.
   - 通过web服务获得数据源的一种方式.
   - 在数据源定义主机地址,在后面定义.
  `,_key6:"连接串",_key7:"MySQL数据库",_key8:"SQLServer数据库",_key9:"编号"},sfapipara:{_key1:"WebApi数据源参数",_key10:"表达式",_key2:"数据源",_key3:"参数ID",_key4:"参数名称",_key5:"模式",_key6:"{'@0=常量@1=业务单元@2=SQL表达式'}",_key7:"存储位置",_key8:"{'@0=存储到Cookies(比如:token)@1=(不存储)即时计算'}",_key9:"数据类型"},sfdbsrc:{_key1:"数据源",_key2:"编号",_key3:"名称",_key4:"类型",_key5:"连接",_key6:"数据对象标准转换模式",_key7:"业务单元",_key8:"名称",_key9:"连接测试"},sfdbsrclocal:{_key1:"本机数据源",_key2:"编号",_key3:"名称"},sfdbsrcsql:{_key1:"SQL数据源",_key10:"查询",_key11:"过程",_key2:"编号",_key3:"名称",_key4:"类型",_key5:"连接",_key6:"基本设置",_key7:"连接测试",_key8:"列表",_key9:"字典"},sfdbsrcwebapi:{_key1:"WebApi数据源",_key2:"编号",_key3:"名称",_key4:"类型",_key5:"连接",_key6:"基本设置",_key7:"内置参数",_key8:"帮助",_key9:`{'
  #### 字典
  - 应用的场景-外部数据源,表单下拉字段级联关系,接收人规则
  #### 查询
  - 应用的场景-pop填充,装载填充,从表填充,
  #### 过程
  - 应用的场景-流程事件,节点事件
  #### 通用配置
  - 1.请求方式分为Get、Post方法
  - 2.请求方式为Get方式时，路径的配置方式为/xxxx?UserID=@WebUser.No&Ticket=@Token&workID=@WorkID&JE=@JinE
       请求方式为Post方式时，路径的配置方式为/xxx,post内容为JSON格式,例如：
       {
          UserID:'@WebUser.No',
          Ticket:'@Token',
          WorkID:'@WorkID',
          'JE:@JinE
        }
  - 3.参数别名:当使用的位置的替换的参数值与设置的参数不一致时，需要设置参数别名,例如:@JinE=JE,ZongJinE,HuaFeiJinE@WorkID=OID,FID等
  '}`}},sfproc:{gl_sfproc:{_key1:"引用过程",_key10:"节点[",_key11:"]到节点[",_key12:"]引用了该过程",_key2:"引用类型",_key3:"说明",_key4:"表单事件",_key5:"节点事件",_key6:"流程事件",_key7:"事件",_key8:"]引用了该过程",_key9:"方向条件"},gpn_sfproc:{_key1:"创建过程",_key10:`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `,_key2:"新建过程",_key3:"创建过程",_key4:"编号",_key5:"名称",_key6:"备注",_key7:"我的过程",_key8:"选择数据源",_key9:"编号已经存在"},sfparasln:{_key1:"转化方案",_key10:"常量值",_key11:`
    #### 帮助
    - 常量是固定的值，比如：1,2,3
    - 支持ccbpm表达式，比如： @WebUser.No,  @WebUser.Name,  @WebUser.DeptNo,  @WebUser.DeptName,  @WebUser.OrgNo, 
    - 获得当前用户登录信息.
    `,_key2:"实体主键",_key3:"表单",_key4:"参数标记",_key5:"参数名",_key6:"数据类型",_key7:"数据源",_key8:"{'@Frm=表单数据@Normal=常量'}",_key9:"表单字段"},sfproc:{_key1:"过程",_key10:"格式备注",_key11:"创建信息",_key12:"备注",_key13:"创建日期",_key14:"组织编号",_key15:"排序",_key16:"执行成功",_key2:"基本信息",_key3:"编号",_key4:"名称",_key5:"数据源",_key6:"参数个数",_key7:"{'@0=无参数@1=有参数'}",_key8:"表达式",_key9:"请求模式"},sfprocsql:{_key1:"SQL过程",_key10:"测试",_key11:"测试用例",_key12:"备注",_key13:"创建日期",_key14:"组织编号",_key15:"tabOpen@原始数据:",_key2:"基本信息",_key3:"编号",_key4:"名称",_key5:"数据源",_key6:"参数个数",_key7:"{'@0=无参数@1=有参数'}",_key8:"表达式",_key9:"参数别名"},sfprocwebapi:{_key1:"WebApi过程",_key10:"POST内容",_key11:"Header内容",_key12:"参数别名",_key13:"WebApi节点名称",_key14:"测试设置",_key15:"测试参数",_key16:"备注",_key17:"创建日期",_key18:"组织编号",_key19:"接口测试",_key2:"基本信息",_key20:"测试",_key21:"引用过程",_key22:`{'
  #### 帮助
   -  Get 格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 
   - Post 格式：/xxx.do
   - 参数格式1：{Send:'@WebUser.No',WorkID:'@WorkID'}
   - 参数格式2：{Token:'@Token'}  token是数据源的常量，可以在数据源属性里配置.
   - 参数的别名:定义过程时参数的名称定义为@JE,@WorkID,当在使用的时候对应参数的名字可能发生变化这时需要使用到参数别名，例如：
   - @JE=JinE,JiaGe@WorkID=OID等
   
   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是:流程事件、节点事件.
  '}`,_key3:"编号",_key4:"名称",_key5:"数据源",_key6:"参数个数",_key7:"{'@0=无参数@1=有参数'}",_key8:"请求模式",_key9:"接口"}},sfsearch:{gpn_sfsearch:{_key1:"创建查询",_key10:`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `,_key2:"新建查询",_key3:"创建查询",_key4:"编号",_key5:"名称",_key6:"备注",_key7:"我的查询",_key8:"选择数据源",_key9:"编号已经存在"},sfcolumn:{_key1:"参数",_key2:"实体主键",_key3:"列英文名",_key4:"列中文名",_key5:"数据类型",_key6:"序"},sfcolumnsln:{_key1:"转化方案",_key2:"实体主键",_key3:"表单",_key4:"列英文名",_key5:"列中文名",_key6:"启用?",_key7:"数据类型",_key8:"转换列名"},sfsearch:{_key1:"查询",_key10:"参数别名",_key11:"请求模式",_key12:"POST内容",_key13:"Json节点",_key14:"格式备注",_key15:"参数",_key16:"创建信息",_key17:"备注",_key18:"创建日期",_key19:"组织编号",_key2:"基本信息",_key20:"排序",_key21:"参数设置",_key22:"返回列设置",_key3:"编号",_key4:"名称",_key5:"数据源",_key6:"类型",_key7:"{'@0=多行(集合查询)@1=单行(实体查询)'}",_key8:"表达式内容",_key9:"表达式说明"},sfsearchsql:{_key1:"SQL查询",_key10:"表达式说明",_key11:"参数别名",_key12:"参数个数",_key13:"{'@0=无参数@1=有1个参数@2=有多个参数'}",_key14:"测试设置",_key15:"测试参数",_key16:"备注",_key17:"创建日期",_key18:"组织编号",_key19:"测试",_key2:"基本信息",_key20:"执行测试",_key21:"列属性",_key22:"返回列:",_key23:"tabOpen@原始数据:",_key3:"编号",_key4:"名称",_key5:"数据源",_key6:"返回行数",_key7:"{'@0=多行(集合)@1=单行(单记录)'}",_key8:"表达式",_key9:"支持ccbpm表达式,比如: @WebUser.* 获得当前登录人员信息."},sfsearchwebapi:{_key1:"WebApi查询",_key10:"请求模式",_key11:"接口名称",_key12:"POST内容",_key13:"Header内容",_key14:"参数别名",_key15:"WebApi节点名称",_key16:"返回数据列",_key17:"表达式说明",_key18:"测试设置",_key19:"测试参数",_key2:"基本信息",_key20:"备注",_key21:"创建日期",_key22:"组织编号",_key23:"测试设置",_key24:"测试",_key25:"列属性",_key26:"tabOpen@该查询是一个有参数实体，请在设置里设置参数,执行保存,之后执行测试.",_key27:"tabOpen@原始数据:",_key3:"编号",_key4:"名称",_key5:"数据源",_key6:"参数个数",_key7:"{'@0=无参数@1=有参数'}",_key8:"行数",_key9:"{'@0=多行@1=单行'}"}},sftable:{db:{gpn_sftable:{_key1:"新建字典",_key10:"填写SQL",_key11:"查询SQL",_key12:"查询语句",_key13:"数据结构",_key14:"WebApi接口字典表",_key15:"字典ID",_key16:"字典名称",_key17:"服务链接",_key18:"路径与参数",_key19:"输入主机的后部分",_key2:"新建字典",_key20:"数据结构",_key21:"微服务Handler字典表",_key22:"字典ID",_key23:"字典名称",_key24:"填写内容",_key25:"查询SQL",_key26:"查询语句",_key27:"相关功能",_key28:"数据源维护",_key29:"编号名称",_key3:"内置字典表",_key30:"树结构",_key31:"编号:",_key32:"已存在.",_key33:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key34:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key35:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   
  `,_key36:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
   xxxxx
xxx      
  `,_key37:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key38:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key39:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key4:"字典ID",_key40:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key41:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key42:`
  #### 帮助 
  - 暂无
  `,_key43:`
  #### 帮助
  - 暂无
    
  `,_key44:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key5:"字典名称",_key6:"数据结构",_key7:"SQL查询字典表",_key8:"字典ID",_key9:"字典名称"},gpn_sftablelocal:{_key1:"新建字典",_key10:"填写SQL",_key11:"查询SQL",_key12:"查询语句",_key13:"数据结构",_key14:"微服务Handler字典表",_key15:"字典ID",_key16:"字典名称",_key17:"填写内容",_key18:"查询SQL",_key19:"查询语句",_key2:"新建本机字典",_key20:"JavaScript字典表",_key21:"字典ID",_key22:"字典名称",_key23:"填写方法名",_key24:"方法名",_key25:"Javascript的方法名",_key26:"编号名称",_key27:"树结构",_key28:"编号:",_key29:"已存在.",_key3:"内置字典表",_key30:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key31:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key32:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `,_key33:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `,_key34:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key35:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key36:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key37:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key38:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key39:`
  #### 帮助 
  - 暂无
  `,_key4:"字典ID",_key40:`
  #### 帮助
  - 暂无
    
  `,_key41:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key5:"字典名称",_key6:"数据结构",_key7:"SQL查询字典表",_key8:"字典ID",_key9:"字典名称"},gpn_sftablesql:{_key1:"新建字典",_key10:"编号名称",_key11:"树结构",_key12:"编号:",_key13:"已存在.",_key14:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key15:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key16:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   
  `,_key17:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
   xxxxx
xxx      
  `,_key18:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key19:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key2:"数据源类型",_key20:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key21:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key22:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key23:`
  #### 帮助 
  - 暂无
  `,_key24:`
  #### 帮助
  - 暂无
    
  `,_key25:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key3:"SQL查询字典表",_key4:"字典ID",_key5:"字典名称",_key6:"填写SQL",_key7:"查询SQL",_key8:"查询语句",_key9:"数据结构"}},entablenoname:{_key1:"实体字典表NoName",_key10:"编辑数据",_key2:"编号",_key3:"名称",_key4:"编号生成规则",_key5:"{'@0=自定义@1=流水号@2=标签的全拼@3=标签的简拼@4=按GUID生成'}",_key6:"字典表类型",_key7:"{'@0=编号名称类型@1=树结构类型'}",_key8:"备注",_key9:"创建日期"},entabletree:{_key1:"实体字典表Tree",_key10:"编辑数据",_key2:"编号",_key3:"名称",_key4:"编号生成规则",_key5:"{'@0=自定义@1=流水号@2=标签的全拼@3=标签的简拼@4=按GUID生成'}",_key6:"字典表类型",_key7:"{'@0=编号名称类型@1=树结构类型'}",_key8:"备注",_key9:"创建日期"},gpn_sftablewebapi:{_key1:"新建字典",_key10:"编号名称",_key11:"树结构",_key12:"编号:",_key13:"已存在.",_key14:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key15:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key16:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   
  `,_key17:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
   xxxxx
xxx      
  `,_key18:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key19:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key2:"数据源类型",_key20:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key21:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key22:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key23:`
  #### 帮助 
  - 暂无
  `,_key24:`
  #### 帮助
  - 暂无
    
  `,_key25:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key3:"WebApi接口字典表",_key4:"字典ID",_key5:"字典名称",_key6:"服务链接",_key7:"路径与参数",_key8:"输入主机的后部分",_key9:"数据结构"},gpn_sftablewebapipara:{_key1:"参数",_key10:"流程编号",_key11:"节点ID",_key12:"外部参数",_key13:"自定义参数",_key14:"参数Key",_key15:"参数名称",_key16:"编号名称",_key17:"树结构",_key18:"该参数已经存在.",_key19:"该参数已经存在.",_key2:"内部参数",_key20:`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `,_key21:`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `,_key22:`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   
  `,_key23:`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
   xxxxx
xxx      
  `,_key24:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key25:`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `,_key26:`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `,_key27:`
  #### 帮助
   - 调用服务获得数据.
    
  `,_key28:`
  #### 帮助
  - 调用服务获得数据.
    
  `,_key29:`
  #### 帮助 
  - 暂无
  `,_key3:"当前登陆人员账号",_key30:`
  #### 帮助
  - 暂无
    
  `,_key31:`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `,_key4:"登陆人名称",_key5:"登陆人部门编号",_key6:"调用的表单主表数据",_key7:"调用的表单主表+从表数据",_key8:"调用的表单主表+从表+附件数据",_key9:"表单ID"},sfpara:{_key1:"参数",_key10:"序号",_key2:"实体主键",_key3:"参数标记",_key4:"参数名称",_key5:"数据类型",_key6:"获取类型",_key7:"{'@0=内部@1=外部'}",_key8:"默认值",_key9:"内参表达式"},sfparaself:{_key1:"参数",_key2:"实体主键",_key3:"参数标记",_key4:"参数名称",_key5:"默认值",_key6:"获取类型",_key7:"数据类型",_key8:"序号"},sfparasql:{_key1:"参数",_key2:"实体主键",_key3:"参数标记",_key4:"参数名称",_key5:"默认值",_key6:"获取类型",_key7:"数据类型",_key8:"序号"},sfparasys:{_key1:"内置参数",_key10:"序号",_key2:"实体主键",_key3:"参数标记",_key4:"别名",_key5:"参数名称",_key6:"数据类型",_key7:"获取类型",_key8:"{'@0=内部@1=外部'}",_key9:"默认值"},sftable:{_key1:"字典表",_key10:"参数个数",_key11:"{'@0=无参数@1=有参数'}",_key12:"父级值(父级列)",_key13:"查询语句",_key14:"备注",_key15:"编号生成规则",_key16:"{'@0=自定义@1=流水号@2=标签的全拼@3=标签的简拼@4=按GUID生成'}",_key17:"创建日期",_key18:"Web服务地址",_key19:"空白(系统内置)",_key2:"编号",_key3:"名称",_key4:"数据源",_key5:"数据源类型",_key6:"字典结构",_key7:"{'@0=编号名称类型@1=树结构类型'}",_key8:"默认创建的字段名",_key9:"默认值"},sftablebpclass:{_key1:"SQL字典NoName",_key10:"创建日期",_key2:"编号",_key3:"表中文名称",_key4:"字典表类型",_key5:"{'@0=编号名称类型@1=树结构类型'}",_key6:"数据表类型",_key7:"数据源",_key8:"编号生成规则",_key9:"{'@0=自定义@1=流水号@2=标签的全拼@3=标签的简拼@4=按GUID生成'}"},sftabledtl:{_key1:"字典数据",_key2:"外键表ID",_key3:"名称",_key4:"父节点ID",_key5:"序号"},sftablehandler:{_key1:"Handler字典表",_key10:"根节点值",_key2:"编号",_key3:"名称",_key4:"数据源",_key5:"字典表类型",_key6:"{'@0=编号名称类型@1=树结构类型'}",_key7:`{'
        #### 帮助
         -  WebAPI的输入格式：@WebApiHost/DataUser/GetEmps?id=51184
         - 此处只支持用户定义好的内置参数，比如：id=51184
        #### 其它
        - 访问ccfrom提供的内置的handler,开发人员进行重写返回数据.
        - 表单在运行的时候,通过访问这个服务，携带设置的参数，解析返回的数据，展现在表单的控件上.
        '}`,_key8:"地址",_key9:` 
        #### 帮助
        - 对树形结构的字段有效.
        - 根目录的parentNo数据.
        `},sftablejs:{_key1:"JS字典表",_key2:"编号",_key3:"名称"},sftablenoname:{_key1:"内置字典表NoName",_key10:"编辑数据",_key2:"编号",_key3:"名称",_key4:"编号生成规则",_key5:"{'@0=自定义@1=流水号@2=标签的全拼@3=标签的简拼@4=按GUID生成'}",_key6:"字典表类型",_key7:"{'@0=编号名称类型@1=树结构类型'}",_key8:"备注",_key9:"创建日期"},sftablesqlnoname:{_key1:"SQL字典NoName",_key10:"参数别名",_key11:"描述",_key12:"默认值",_key13:"创建表单时:字段的默认值.",_key14:"默认字段名",_key15:"创建表单时:默认的字段名.",_key16:"创建日期",_key17:"标签",_key18:"测试设置",_key19:"测试参数",_key2:"编号",_key20:"测试备注",_key21:"验证",_key22:"测试",_key23:`tabOpen@结构数据:
`,_key3:"字典表类型",_key4:"{'@0=编号名称类型@1=树结构类型'}",_key5:"表中文名称",_key6:"参数个数",_key7:"{'@0=无参数@1=有参数'}",_key8:"数据源",_key9:"查询SQL语句"},sftablesqltree:{_key1:"SQL字典Tree",_key10:"Root节点值",_key11:"默认字段名",_key12:"描述",_key13:"默认值",_key14:"创建日期",_key15:"无参测试",_key16:"有参测试",_key17:"输入参数",_key18:"tabOpen@该字典是有参字典，请使用有参方法测试.",_key19:`tabOpen@结构数据:
`,_key2:"编号",_key20:"tabOpen@该字典是无参字典，请使用无参方法测试.",_key21:"{'tabOpen@只有一个参数的字典错误：请直接输入参数值即可，不需要@，=分割.'}",_key22:"{'tabOpen@多个参数的字典错误：格式:@key1=val1@key2=val2  现在格式:'}",_key23:`tabOpen@结构数据:
`,_key3:"字典表类型",_key4:"{'@0=编号名称类型@1=树结构类型'}",_key5:"名称",_key6:"参数个数",_key7:"{'@0=无参数@1=有参数'}",_key8:"数据源",_key9:"查询SQL语句"},sftabletree:{_key1:"内置字典表Tree",_key10:"编辑数据",_key2:"编号",_key3:"名称",_key4:"编号生成规则",_key5:"{'@0=自定义@1=流水号@2=标签的全拼@3=标签的简拼@4=按GUID生成'}",_key6:"字典表类型",_key7:"{'@0=编号名称类型@1=树结构类型'}",_key8:"备注",_key9:"创建日期"},sftablewebapinoname:{_key1:"WebAPI字典表",_key10:"接口名称",_key11:"Body内容",_key12:"Header内容",_key13:"参数别名",_key14:"WebApi节点名称",_key15:"返回数据&列对应",_key16:"编号属性No",_key17:"名称属性Name",_key18:"测试设置",_key19:"测试参数",_key2:"编号",_key20:"同步到本机",_key21:"是否同步到本机?",_key22:"本机数据表",_key23:"要同步到本机的数据表，如果没有该数据表，就回自动创建数据表，并同步数据。",_key24:"同步方式",_key25:"{'@0=清空方式@1=覆盖模式'}",_key26:"测试",_key27:"原始数据",_key28:"结构化数据",_key29:"同步数据到本机",_key3:"名称",_key30:"tabOpen@请设置测试参数,执行保存然后执行测试.",_key31:`tabOpen@
原始数据:
`,_key32:"tabOpen@请设置测试参数.",_key33:`tabOpen@
结构数据:
`,_key34:`{'
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  '}`,_key35:`{'
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  '}`,_key4:"字典表类型",_key5:"{'@0=编号名称类型@1=树结构类型'}",_key6:"数据源",_key7:"请求方式",_key8:"参数个数",_key9:"{'@0=无参数@1=有参数'}"},sftablewebapitree:{_key1:"WebAPI字典表",_key10:"请求方式",_key11:"API接口",_key12:"POST内容",_key13:"Header内容",_key14:"参数别名",_key15:"WebApi节点名称",_key16:"列对应",_key17:"编号属性No",_key18:"名称属性Name",_key19:"父级属性ParentNo",_key2:"基本信息",_key20:` 
    #### 帮助
    - 根目录的parentNo的值.
    - 系统不允许有多个根节点.
    `,_key21:"Tree根节点值",_key22:"测试设置",_key23:"测试参数",_key24:"测试设置",_key25:"原始数据",_key26:"结构化数据",_key27:"tabOpen@该字典是有参字典，请使用有参方法测试.",_key28:`tabOpen@原始数据:
`,_key29:"tabOpen@该字典是有参字典，请使用有参方法测试.",_key3:"编号",_key30:`tabOpen@结构数据:
`,_key4:"名称",_key5:"参数个数",_key6:"{'@0=无参数@1=有1个参数@2=有多个参数'}",_key7:"字典表类型",_key8:"{'@0=编号名称类型@1=树结构类型'}",_key9:"数据源"}},sftableclass:{_key1:"字典表",_key10:"显示的值(编号列)",_key11:"显示的文字(名称列)",_key12:"父级值(父级列)",_key13:"查询语句",_key14:"创建日期",_key15:"查看数据",_key2:"表英文名称",_key3:"字典表类型",_key4:"表中文名称",_key5:"默认创建的字段名",_key6:"表描述",_key7:"默认值",_key8:"数据源",_key9:"数据源表"},sharefrm:{frmorg:{_key1:"组织表单对应",_key2:"组织"},gpe_frmsharesln:{_key1:"表单共享方案",_key2:"表单共享方案",_key3:"不共享",_key4:"共享给所有组织",_key5:"共享给指定的组织",_key6:`
  #### 说明
   - 不共享
  `,_key7:`
  #### 帮助
   - 所有的组织都可以使用.
  `,_key8:`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  `}},signature:{gpn_signature:{_key1:"字段签名",_key2:"字段签名",_key3:"图片签名",_key4:"手写签名",_key5:"电子签章",_key6:`
  #### 帮助 
   ##### 上传模板
   - 请上传您的表单模板.
   ##### 选择导入模式
   - 请选择导入模式.
   - 按照模版的表单编号导入1：如果该编号已经存在就提示错误.
   - 按照模版的表单编号导入2：如果该编号已经存在就直接覆盖.
   - 按照模版的表单编号导入3：如果该编号已经存在就增加@WebUser.OrgNo(组织编号)导入.
        `,_key7:`
  #### 帮助
   - 从表单库导入
  `}},sqltemplate:{_key1:"SQL模板",_key2:"编号",_key3:"模版SQL类型",_key4:"{'@0=方向条件@1=接受人规则@2=下拉框数据过滤@3=级联下拉框@4=PopVal开窗返回值@5=人员选择器人员选择范围'}",_key5:"SQL说明",_key6:"SQL模版"},sysenum:{enumint:{_key1:"请填写编号、名称信息",_key10:"完成",_key11:"空白(系统内置)",_key12:`
  #### 帮助
  - int类型
 - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员， 1是党员，2是群众，这样就可以自己定义枚举值.
 - string类型
  - 填写格式2: @ty=团员@dy=党员@qz=群众
  - 系统解析为: ty是团员， dy是党员，qz是群众.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型或者string类型的字段，用于存储枚举的数据.
    `,_key13:`
  #### 帮助
  - 请选择一个外键字典表，如果没有请在数据源创建一个字典表.
  - 创建外键字段,必须选定外键的字典表.
  - 列出来的都是无参数的字典.

  #### 关于外键字典表
  - 具有编码，名称数据我们称为字典表，比如：片区、省份、税种、税目、部门.
  - 创建外键字典表必须依托一个数据源.
  - 从其他系统获得的数据, 
  - 外键字典表可以链接到

  #### 两种格式数据格式
  - 编号名称格式: 比如片区、省份.
  - 树结构模式: 比如部门、产品目录树.

  `,_key14:"创建成功",_key15:"名称",_key16:"编号",_key17:"配置项",_key18:"简拼",_key19:"全拼",_key2:"请填写编号、名称、配置项信息",_key20:"新建字典",_key21:"重置",_key22:"完成",_key23:"下一步",_key24:"当前步骤无帮助文档。",_key3:"请选择下方字典表.",_key4:"外键需要选择下方字典表",_key5:"枚举值已经存在",_key6:'多个枚举值使用 "," 或 "@" 符号分开.',_key7:"字段在表单已经存在",_key8:"字段在表单已经存在",_key9:"第一步"},enumstring:{_key1:"开发中"},gpn_enum:{_key1:"新建枚举",_key10:"枚举键和枚举值使用等号连接.",_key11:"请填写枚举键.",_key12:"请填写枚举值.",_key13:`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: @ty=团员@dy=党员@qz=群众
  - 例如2: @shijia=事假@bingjia=病假@hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `,_key14:`
  #### 帮助
  - 填写格式0: 事假,病假,其它
  - 填写格式1: 团员,党员,群众
  - 填写格式2: @0=团员@1=党员@2=群众
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
  `,_key2:"新建枚举",_key3:"新建枚举",_key4:"枚举ID",_key5:"枚举名称",_key6:"请输入内容(比如:男,女)",_key7:"枚举值已经存在",_key8:"多个枚举值使用 , 或 @ 符号分开.",_key9:"多个枚举值使用逗号分开."},myenum:{_key1:"枚举",_key2:"标签",_key3:"枚举值",_key4:"值",_key5:"语言"},sysenum:{_key1:"枚举",_key2:"枚举值",_key3:"值",_key4:"值",_key5:"标签",_key6:"颜色"},sysenumlang:{_key1:"枚举",_key2:"枚举值",_key3:"值",_key4:"标签"},sysenummain:{_key1:"枚举注册",_key10:"是否共享给其他组织?",_key11:"值",_key2:"编号",_key3:"使用枚举颜色",_key4:"名称",_key5:"配置信息",_key6:"语言",_key7:"是否有子集?",_key8:"枚举类型",_key9:"{'@0=Int类型枚举@1=String类型枚举'}"},sysenummainint:{_key1:"枚举值Int",_key10:"枚举值",_key11:"颜色设置",_key12:"国际化",_key13:"AI翻译辅助",_key14:"请输入要翻译的语言编号EN英语,FT繁体,JA日本",_key15:"枚举:",_key16:"翻译成功，请关闭列表。",_key2:"编号",_key3:"使用枚举颜色",_key4:"是否共享给其他组织?",_key5:"名称",_key6:"配置信息",_key7:"组织编号",_key8:"语言",_key9:"枚举键"},sysenummainstring:{_key1:"枚举值String",_key2:"编号",_key3:"名称",_key4:"是否共享给其他组织?",_key5:"配置信息",_key6:"枚举键",_key7:"枚举值"}},views:{radiobtns:{_key1:"字段",_key10:"从表",_key11:"附件",_key12:"高级设置",_key13:"请选择日期时间",_key14:"请选择日期",_key15:"是否启用",_key16:"禁用当前的配置就不生效",_key17:"启用",_key18:"禁用",_key19:"保存",_key2:"设置",_key20:"列表值",_key21:"不设置",_key22:"可用",_key23:"可用且必填",_key24:"可见",_key25:"可见且必填",_key26:"不可见",_key27:"不设置",_key28:"可用",_key29:"可用且必填",_key3:"设置值",_key30:"可见",_key31:"不可见",_key32:"不设置",_key33:"可用",_key34:"可见且必填",_key35:"可见",_key36:"不可见",_key37:"高级设置",_key38:"JS脚本",_key39:"提示信息",_key4:"字段",_key5:"设置",_key6:"表单数据",_key7:"保存成功",_key8:"列表值",_key9:"属性值"}}},glowf:{_key1:"大于",_key2:"大于等于",_key3:"小于",_key4:"小于等于",_key5:"不等于",_key6:"等于",_key7:"包含"},gpn_aifrm:{_key1:"AI表单",_key10:"请输入字段比如：电话、邮件、地址?",_key11:"选择字段",_key12:"字段分析",_key13:"选择可修复的项目",_key14:"增加图标",_key15:"给每个控件设置icon图标.",_key16:"选择可设置的字段图标",_key17:"测试数据",_key18:"为了方便测试，通过AI自动生成测试数据.",_key19:"存储",_key2:"AI表单(主表)",_key20:"AI表单(从表)",_key21:"输入提示词",_key22:"为了方便测试，通过AI自动生成测试数据.",_key23:"选择从表",_key24:"选择字段",_key25:"提示词参考",_key26:"车辆表单",_key27:"提示词",_key28:"请点击帮助参考如何输入提示词?",_key29:"选择字段",_key3:"输入提示词",_key30:"员工信息表",_key31:"提示词",_key32:"请点击帮助参考如何输入提示词?",_key33:"选择字段",_key34:"请假单",_key35:"提示词",_key36:"请点击帮助参考如何输入提示词?",_key37:"选择字段",_key38:"实体生成代码",_key39:"生成TS高代码",_key4:"提示词",_key40:"把当前表单生成TS实体代码.",_key41:"预览",_key42:"把当前表单生成TS实体代码.",_key43:"代码模板",_key44:"生成C#代码",_key45:"把当前表单生成C#实体代码.",_key46:"代码模板",_key47:"代码预览",_key48:"把当前表单生成TSEntity代码.",_key49:"代码模板",_key5:"请点击帮助参考如何输入提示词?",_key50:"生成Java代码",_key51:"把当前表单生成Java实体代码.",_key52:"代码模板",_key53:"代码预览",_key54:"把当前表单生成TSEntity代码.",_key55:"代码模板",_key56:"已经生成成功了，请把copy到您代码里.",_key57:"开发中.",_key58:`
  #### 说明
  - 为了方便测试，通过AI自动生成测试数据.
  - 用于调试，饼图、柱状图、折线图等操作.
    `,_key59:`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `,_key6:"选择字段",_key60:`
    我要做一个员工管理表单。
    基础信息包含，姓名，地址，电话，民族(汉族,回族,其他)，性别(女,男)，籍贯(山东，河北...), 备注，附件，概要说明。等基础字段，
    请提供其他的字段.
    从表有如下几个，请给出每个从表的字段。
    教育经历：
    工作经历：
    项目经历：
    `,_key61:`
    我要做一个员工请假单，请提供基础字段.
    `,_key62:`
  #### 帮助
  - 系统会根据您的提示词调用AI大模型，返回一个字段列表供您选择。
`,_key63:`
  #### 帮助
  - 我们把字段交给AI，他能够帮助您分析出来该表单的字段关系，并列表让您确认，辅助您快速准确的完成表单设计。
  - 您可以输入其他的检查要求.
  #### 内置检查内容如下.
    1. 在数值类型的字段里寻找：一个字段值是通过其他字段值通过表达式计算得来. 比如: 合计=单价*数量
    2. 在日期字段里寻找：日期字段不能输入历史日期. 
    3. 在日期字段里寻找：一个日字段大于等于另外一个日期字段.
    4. 可以在字段上增加的正则表达式. 比如：手机号，邮件，地址.
    5. 根据枚举库：把文本类型配备枚举，采用模糊匹配的模式.
    6. 根据字典库：把文本类型配备外键或者外部数据源，采用模糊匹配的模式.
    7. 在日期类型与数值类型的字段中寻找，数值=日期1-日期2 的规则. 
    8. 根据表单名称：在枚举库与字典库里寻找那些字段没有被补充上给与提示.
    `,_key64:`
    #### 帮助
    - 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
  `,_key65:`
  #### 帮助
  - 系统根据提示词，生成如下字段.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `,_key66:`
    /// <summary>
    /// 节点权限组 属性
    /// </summary>
    import { UAC } from '/@/bp/en/Map/UAC';
    import { Map } from '/@/bp/en/Map/Map';
    import { EntitiesMyPK, EntityMyPK } from '/@/bp/en/EntityMyPK';
    
    //节点权限组属性.
    export class NodeTeamAttr {
      public static readonly FK_Node = 'FK_Node';
      public static readonly FK_Team = 'FK_Team';
    }
    
    /// <summary>
    /// 节点权限组
    /// </summary>
    export class NodeTeam extends EntityMyPK {
      constructor(mypk?: string) {
        super('TS.WF.Template.NodeTeam');
        if (!!mypk) {
          this.MyPK = mypk;
        }
      }
    
      //实体的权限控制
      public override get HisUAC() {
        const uac = new UAC();
        uac.IsDelete = true;
        uac.IsUpdate = true;
        uac.IsInsert = true;
        return uac;
      }
    
      public override get EnMap() {
        // if (this._enMap != null)
        //   return this._enMap;
        const map = new Map('WF_NodeTeam', '节点权限组');
        map.AddMyPK();
    
        map.AddTBInt(NodeTeamAttr.FK_Node, 0, '节点ID', true, false);
        map.AddTBString(NodeTeamAttr.FK_Team, null, '权限组', true, false, 0, 50, 200);
    
        this._enMap = map;
        return this._enMap;
      }
    }
    
    //节点权限组s
    export class NodeTeams extends EntitiesMyPK {
      get GetNewEntity(): EntityMyPK {
        return new NodeTeam();
      }
    
      constructor() {
        super();
      }
    }
    `,_key67:`
            public override Map EnMap
            {
                get
                {
                    if (this._enMap != null)
                        return this._enMap;
    
                    Map map = new Map("Port_DeptEmp", "部门人员信息");
                    map.IndexField = DeptEmpAttr.FK_Dept;
    
                    map.AddMyPK();
                    map.AddTBString(DeptEmpAttr.FK_Dept, null, "部门", false, false, 1, 50, 1);
                    map.AddDDLEntities(DeptEmpAttr.FK_Emp, null, "操作员", new BP.Port.Emps(), false);
                    map.AddTBString(DeptEmpAttr.OrgNo, null, "组织编码", false, false, 0, 50, 50);
    
                    this._enMap = map;
                    return this._enMap;
                }
            }`,_key68:`package bp.port;
    
    import bp.da.*;
    import bp.en.*; import bp.en.Map;
    import bp.en.Map;
    
    /** 
     部门人员信息 的摘要说明。
    */
    public class DeptEmp extends EntityMyPK
    {
    
        ///#region 基本属性
      /** 
       UI界面上的访问控制
      */
      @Override
      public UAC getHisUAC()
      {
        UAC uac = new UAC();
        uac.OpenForSysAdmin();
        return uac;
      }
      /** 
       人员
      */
      public final String getEmpNo()  {
        return this.GetValStringByKey(DeptEmpAttr.FK_Emp);
      }
      public final void setEmpNo(String value) throws Exception
      {
        SetValByKey(DeptEmpAttr.FK_Emp, value);
        this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo());
      }
      /** 
       部门
      */
      public final String getDeptNo()  {
        return this.GetValStringByKey(DeptEmpAttr.FK_Dept);
      }
      public final void setDeptNo(String value) throws Exception
      {
        SetValByKey(DeptEmpAttr.FK_Dept, value);
        this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo());
      }
      public final String getOrgNo()  {
        return this.GetValStringByKey(DeptEmpAttr.OrgNo);
      }
      public final void setOrgNo(String value) throws Exception
      {
        SetValByKey(DeptEmpAttr.OrgNo, value);
      }
      public final String getStationNo()  {
        return this.GetValStringByKey(DeptEmpAttr.StationNo);
      }
      public final void setStationNo(String value) throws Exception
      {
        SetValByKey(DeptEmpAttr.StationNo, value);
      }
      public final String getStationNoT()  {
        return this.GetValStringByKey(DeptEmpAttr.StationNoT);
      }
      public final void setStationNoT(String value) throws Exception
      {
        SetValByKey(DeptEmpAttr.StationNoT, value);
      }
      public final String getDeptName()  {
        return this.GetValStringByKey(DeptEmpAttr.DeptName);
      }
      public final void setDeptName(String value) throws Exception
      {
        SetValByKey(DeptEmpAttr.DeptName, value);
      }
        ///#endregion
    
        ///#region 构造函数
      /** 
       工作部门人员信息
      */
      public DeptEmp()
      {
      }
      /**
       * 重写基类方法
       */
      @Override
      public Map getEnMap()
      {
        if (this.get_enMap() != null)
          return this.get_enMap();
    
        Map map = new Map("Port_DeptEmp", "部门人员信息");
        map.IndexField = DeptEmpAttr.FK_Dept;
    
        map.AddMyPK();
        map.AddTBString(DeptEmpAttr.FK_Dept, null, "部门", false, false, 1, 50, 1);
        map.AddDDLEntities(DeptEmpAttr.FK_Emp, null, "操作员", new bp.port.Emps(), false);
        map.AddTBString(DeptEmpAttr.OrgNo, null, "组织编码", false, false, 0, 50, 50);
    
        //For Vue3版本.
        map.AddTBString(DeptEmpAttr.DeptName, null, "部门名称(Vue3)", false, false, 0, 500, 36);
        map.AddTBString(DeptEmpAttr.StationNo, null, "岗位编号(Vue3)", false, false, 0, 500, 36);
        map.AddTBString(DeptEmpAttr.StationNoT, null, "岗位名称(Vue3)", false, false, 0, 500, 36);
    
        this.set_enMap(map);
        return this.get_enMap();
      }
    
        ///#endregion
    
      @Override
      protected boolean beforeDelete() throws Exception
      {
        bp.sys.base.Glo.WriteUserLog("删除:" + this.ToJson(), "组织数据操作");
        return super.beforeDelete();
      }
      @Override
      protected boolean beforeInsert() throws Exception
      {
        bp.sys.base.Glo.WriteUserLog("新建:" + this.ToJson(), "组织数据操作");
        return super.beforeInsert();
      }
    
      @Override
      protected void afterDelete() throws Exception
      {
        DeptEmpStations des = new DeptEmpStations();
        des.Delete("FK_Dept", this.GetValByKey("FK_Dept"), "FK_Emp", this.GetValByKey("FK_Emp"));
        super.afterDelete();
      }
    
      /** 
       更新前做的事情
       
       @return 
      */
      @Override
      protected boolean beforeUpdateInsertAction() throws Exception
      {
        if (bp.difference.SystemConfig.getCCBPMRunModel() != bp.sys.CCBPMRunModel.Single && DataType.IsNullOrEmpty(this.getOrgNo()))
        {
          this.setOrgNo(bp.web.WebUser.getOrgNo());
        }
        if (DataType.IsNullOrEmpty(this.getMyPK()) == true)
        {
          if (bp.difference.SystemConfig.getCCBPMRunModel() == bp.sys.CCBPMRunModel.SAAS)
          {
            this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo().replace(this.getOrgNo() + "_",""));
          }
          else
          {
            this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo());
          }
        }
        return super.beforeUpdateInsertAction();
      }
    }
    `,_key7:"批量增加字段",_key8:"提示词",_key9:"电话、邮件、地址"},gpn_airpt:{_key1:"表单AI白色大屏",_key10:"选择窗体",_key11:`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `,_key12:`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `,_key2:"未实现",_key3:"创建",_key4:"依据单据创建",_key5:"选择窗体",_key6:"选择实体",_key7:"类名",_key8:"存储表",_key9:"选择实体(单选)"},groupinc:{treeens_dept2empadmingrop:{_key1:"组织结构",_key10:"邮件",_key11:"账号",_key12:"头像",_key13:"账号",_key14:"名称",_key15:"岗位编号",_key16:"岗位名称",_key17:"电话",_key18:"邮件",_key19:"新建人员",_key2:"err@您好:",_key20:"组织管理,新建人员,批量删除",_key21:"组织属性,新建人员,批量删除",_key22:"新建人员,批量删除",_key23:"新建组织,组织管理,新建人员,批量删除",_key24:"组织属性,新建人员,批量删除",_key25:"编辑,删除",_key26:"请输入关键字",_key27:"角色维护",_key28:"角色",_key29:"角色维护",_key3:",非admin管理员用户不能查看.",_key30:"角色类型维护",_key31:"角色类型",_key32:"组织管理",_key33:"查询模式",_key34:"分组模式",_key35:"导入",_key36:"修改部门",_key37:"删除组织",_key38:"组织编号为",_key39:",不能删除根节点的组织。(请点击新建组织创建您的组织）",_key4:"头像",_key40:"您确定要删除该组织吗？",_key41:"新建组织",_key42:"组织属性",_key43:"您不是一级管理员，不能修改组织信息.",_key44:"您不是一级管理员，不能修改组织信息.",_key45:"新建",_key46:"新建人员",_key47:"批量删除",_key48:"删除",_key49:"您确定要删除[",_key5:"人员账号",_key50:"]吗?",_key51:"不能删除admin用户.",_key52:"不能删除管理员用户.",_key53:"成功删除",_key54:"成功删除",_key55:"编辑",_key56:"双击行",_key57:"双击行",_key58:"按钮:",_key59:"没有解析.",_key6:"名称",_key7:"岗位编号",_key8:"岗位名称",_key9:"电话"},treeens_flowsort2flowadmingrop:{_key1:"流程模板",_key10:"运维,移交",_key11:"目录属性,新建流程,导入",_key12:"编辑,删除,测试",_key13:"是",_key14:"否",_key15:"删除",_key16:"您确定要删除[",_key17:"]吗?",_key18:"编辑",_key19:"双击行",_key2:"err@您好:",_key20:"测试",_key21:"移交",_key22:"新建流程",_key23:"导入流程",_key24:"导入",_key25:"视频教程",_key26:"实例运维",_key27:"运维",_key28:"目录属性",_key29:"目录维护",_key3:",非admin管理员用户不能查看.",_key30:"没有判断的类型按钮类型:[",_key4:"编号",_key5:"名称",_key6:"存储表",_key7:"开发模式",_key8:"启动?",_key9:"创建日期"},treeens_frmsort2frmadmingrop:{_key1:"表单模板库",_key10:"查询模式",_key11:"目录维护",_key12:"删除",_key13:"批量删除",_key14:"编辑",_key15:"双击行",_key16:"新建表单",_key17:"表单",_key18:"新建项目",_key19:"导入表单",_key2:"err@您好:",_key20:"导入",_key21:"目录属性",_key22:"设置",_key23:"运行",_key24:"单据",_key25:"实体",_key26:"没有判断的类型:",_key3:",非admin管理员用户不能查看.",_key4:"编号",_key5:"名称",_key6:"表单类型",_key7:"存储表",_key8:"目录属性,新建表单,导入,实体,单据",_key9:"设置,删除,运行,"},treeens_org2empadmingrop:{_key1:"组织树",_key10:"组织属性",_key11:"编辑",_key12:"双击行",_key13:"双击行",_key14:"组织属性",_key15:"按钮:",_key16:"没有解析.",_key2:"err@您好:",_key3:",非admin管理员用户不能查看.",_key4:"编号",_key5:"名称",_key6:"部门领导",_key7:"分管领导",_key8:"联络员",_key9:"编辑,删除"}},organization:{admin2group:{dept:{_key1:"部门",_key2:"编号",_key3:"名称",_key4:"父节点编号",_key5:"隶属组织",_key6:"序号"},oaflowsort:{_key1:"流程目录权限",_key2:"组织",_key3:"管理员",_key4:"组织管理员",_key5:"流程目录"},oafrmtree:{_key1:"表单目录权限",_key2:"组织",_key3:"管理员",_key4:"组织管理员"},org:{_key1:" 独立组织",_key10:"运行中流程",_key11:"结束的流程",_key12:"增加二级管理员",_key13:"管理员编号",_key14:"二级管理员",_key15:"err@管理员编号错误.",_key16:"err@管理员已经存在.",_key17:"管理员增加成功,请关闭当前记录重新打开,请给管理员[ ",_key18:"]分配权限",_key2:"编号",_key3:"组织名称",_key4:"创始人",_key5:"名称",_key6:"流程数",_key7:"表单数",_key8:"用户数",_key9:"部门数"},orgadminer:{_key1:"组织管理员",_key2:"组织",_key3:"管理员账号",_key4:"管理员名称",_key5:"管理的流程目录",_key6:"管理的表单目录",_key7:"选择流程目录",_key8:"选择表单目录"},user:{_key1:"用户",_key10:"序号",_key11:"err@名称不能为空.",_key2:"手机号/ID",_key3:"姓名",_key4:"部门",_key5:"电话",_key6:"邮箱",_key7:"拼音",_key8:"小程序的OpenID",_key9:"公众号的OpenID"}},admingroup:{gpn_editdepts:{_key1:"修改组织部门",_key10:`
  #### 帮助
   - 当组织的部门发生变化的时候，需要重新设置组织的包含部门.
`,_key2:"选择部门",_key3:"选择部门s",_key4:"选择管理员",_key5:" @ 部门:",_key6:" ,已经隶属于组织:",_key7:"您确定要修改独立组织并把[",_key8:"]设置为管理员吗?",_key9:"您已经取消."},gpn_generorg:{_key1:"设置独立组织",_key2:"独立组织",_key3:"选择管理员",_key4:"温馨提示: 您确定要设置独立组织并把[",_key5:"]设置为管理员吗?",_key6:`
  #### 独立组织帮助 
   ##### 选择管理员
   - 请从左树右表中选择管理员.
   - 选择的管理员将会被设置为组织的管理员.
`},org:{_key1:" 独立组织",_key10:"运行中流程",_key11:"结束的流程",_key12:"大屏设置",_key13:"{'@0=使用默认@1=自定义'}",_key14:"直线组织编号",_key15:"用于控制单据,实体的查询权限,在保存的时候自动生成.",_key16:"增加管理员",_key17:"管理员编号",_key18:"管理员列表",_key19:"变更创始人",_key2:"编号",_key20:"创始人编号",_key21:"大屏设置",_key22:"高级设置",_key23:"注销组织",_key24:"更新所有组织的TreeNos",_key25:"err@创始人编号错误.",_key26:"err@创始人已经存在",_key27:"创始人变更成功.",_key28:"所有组织同步完成.",_key29:"err@管理员编号错误.",_key3:"组织名称",_key30:"err@管理员已经存在.",_key31:"管理员增加成功,请关闭当前记录重新打开,请给管理员[ ",_key32:"]分配权限",_key4:"创始人",_key5:"名称",_key6:"流程数",_key7:"表单数",_key8:"用户数",_key9:"部门数"}},gl_selectdeptlogin:{_key1:"切换组织",_key10:"当前部门已是",_key11:"请重新选择.",_key12:"批处理",_key2:"部门编号",_key3:"部门名称",_key4:"备注",_key5:"部门编号",_key6:"部门名称",_key7:"组织编号",_key8:"组织名称",_key9:"备注"},gpn_adminer:{_key1:"设置二级管理员",_key2:"选择管理员",_key3:`
  #### 帮助
   - ccbpm支持一人多部门,每个部门支持多岗位.
  #### 详细说明
   - 组织结构可以与现在的系统集成, 集成信息: https://doc.ccbpm.cn
`},gpn_changeparentno:{_key1:"调整部门上级的时候,所属组织发生变化,不能切换",_key2:"设置成功"},gpn_emp:{_key1:"新建人员",_key10:"{'@No=账号@Name=名称@Tel=电话'}",_key11:"批量导入",_key12:"导入Excel",_key13:"请上传符合格式的Excel文件.",_key14:"未获取到部门编号，请选择部门后重试.",_key15:"部门编号[",_key16:"]错误或不存在.",_key17:"人员编号[",_key18:"],已经存在.",_key19:"分配的角色不能为空.",_key2:"err@您好:",_key20:`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `,_key21:`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `,_key3:",非管理员用户不能查看.",_key4:"选择方式",_key5:"新建人员",_key6:"登录账号",_key7:"人员名称",_key8:"分配角色",_key9:"导入其他部门人员"},gpn_org:{_key1:"新建组织",_key2:"err@您好:",_key3:",非管理员用户不能执行.",_key4:"组织",_key5:"新建组织",_key6:"组织账号",_key7:"组织名称",_key8:"[一-龥]+",_key9:"不允许输入中文字符,半角字母或者下划线数字."},gpn_teamemp:{_key1:"新建人员组关联关系",_key2:"err@您好:",_key3:",非管理员用户不能查看.",_key4:"选择人员",_key5:"选择人员",_key6:"未获取到组的编号，请选择组后重试.",_key7:"组编号[",_key8:"]错误或不存在.",_key9:`
  #### 帮助
   - 从部门中选择人员添加到组中.
   - 一个人拥有多个组.
  `},treeens_dept2emp:{_key1:"err@您好:",_key10:"您确定要删除[",_key11:"]吗?",_key12:"双击行",_key13:"双击行",_key14:"导入角色",_key15:"帮助",_key2:",非管理员用户不能查看.",_key3:"岗位编号",_key4:"账号",_key5:"岗位编号",_key6:"组织编号为",_key7:",不能删除根节点的组织。(请点击新建组织创建您的组织）",_key8:"您确定要删除[",_key9:"]吗？"},treeens_team2emp:{_key1:"项目组",_key10:"电话",_key11:"邮件",_key12:"账号",_key13:"头像",_key14:"账号",_key15:"名称",_key16:"岗位编号",_key17:"岗位名称",_key18:"电话",_key19:"邮件",_key2:"err@您好:",_key20:"用户组类型,导入",_key21:"用户组类型",_key22:"新建组人员关联,帮助",_key23:"编辑,删除",_key24:"请输入关键字",_key25:"帮助",_key26:"组维护",_key27:"组",_key28:"组维护",_key29:"组维护",_key3:",非管理员用户不能查看.",_key30:"组类型维护",_key31:"组类型",_key32:"新建组人员关联",_key33:"查询模式",_key34:"分组模式",_key35:"删除",_key36:"您确定要删除[",_key37:"]吗?",_key38:"编辑",_key39:"双击行",_key4:"项目组",_key40:"双击行",_key41:"按钮:",_key42:"没有解析.",_key43:"不能删除admin用户.",_key44:"不能删除管理员用户.",_key45:"成功删除",_key46:"成功删除",_key5:"头像",_key6:"人员账号",_key7:"名称",_key8:"岗位编号",_key9:"岗位名称"}},pg_dept2emp:{_key1:"切换树结构",_key2:"切换查询模式",_key3:"组织结构",_key4:"组织结构",_key5:"切换树结构,切换查询模式"},pg_flowsort2flow:{_key1:"流程",_key10:"目录维护",_key11:" 没有判断的按钮名称: ",_key2:"新建流程,树结构,查询模式,目录维护",_key3:"流程模板",_key4:"新建流程",_key5:"新建",_key6:"切换树结构",_key7:"树结构",_key8:"切换查询模式",_key9:"查询模式"},pg_frmsort2frm:{_key1:"表单",_key10:"枚举库",_key11:" 没有判断的按钮名称: ",_key2:"表单模板",_key3:"新建表单,目录维护,切换树结构,切换查询模式,枚举库,字典库",_key4:"新建表单",_key5:"新建项目",_key6:"切换树结构",_key7:"切换查询模式",_key8:"目录维护",_key9:"字典库"},saas:{org:{_key1:"组织",_key10:"用户数",_key11:"部门数",_key12:"运行中流程",_key13:"结束的流程",_key14:"主页Url",_key15:"登陆风格",_key16:"{'@0=默认@1=样式2@2=样式3@3=样式4@4=样式5@5=样式6@6=样式7@7=样式8@8=样式9@9=样式10'}",_key17:"登陆布局",_key18:"{'@0=左@1=中@2=右'}",_key19:`
    ### 帮助
    - 用于显示在登陆后的主页上.
    - 大屏视图: /WF/Comm/DataV?EnName=DataV_HomeAdmin
    - 待办页面: /WF/GL/TodoList
    `,_key2:"编号",_key20:"检查正确性",_key21:"增加管理员",_key22:"管理员编号",_key23:"管理员",_key24:"err@saas版的检查在开发中...",_key25:"err@管理员编号错误.",_key26:"err@管理员已经存在.",_key27:"管理员增加成功,请关闭当前记录重新打开,请给管理员[ ",_key28:"]分配权限",_key3:"组织名称",_key4:"父级组织编号",_key5:"父级组织名称",_key6:"主要管理员(创始人)",_key7:"管理员名称",_key8:"流程数",_key9:"表单数"},orgadmin:{_key1:"组织",_key10:"运行中流程",_key11:"结束的流程",_key12:"主页Url",_key13:"登陆风格",_key14:"{'@0=默认@1=样式2@2=样式3@3=样式4@4=样式5@5=样式6@6=样式7@7=样式8@8=样式9@9=样式10'}",_key15:"登陆布局",_key16:"{'@0=左@1=中@2=右'}",_key17:"检查正确性",_key18:"修改主管理员",_key19:"新主管理员编号",_key2:"编号(与部门编号相同)",_key20:"增加管理员",_key21:"管理员编号",_key22:"管理员",_key23:"登录系统",_key24:"err@saas版的检查在开发中...",_key25:"err@非admin管理员，您无法执行该操作.",_key26:"err@管理员编号错误.",_key27:"修改成功,请关闭当前记录重新打开.",_key28:"err@管理员编号错误.",_key29:"err@管理员已经存在.",_key3:"组织名称",_key30:"管理员增加成功,请关闭当前记录重新打开,请给管理员[ ",_key31:"]分配权限",_key32:"err@只有admin帐号才可以执行。",_key33:"err@admin组织不能取消.",_key34:"err@在流程目录：",_key35:"有[",_key36:"]个流程没有删除。",_key37:"err@在表单目录：",_key38:"有[",_key39:"]个流程没有删除。",_key4:"主要管理员(创始人)",_key40:"info@成功注销组织,请关闭窗口刷新页面.",_key5:"管理员名称",_key6:"流程数",_key7:"表单数",_key8:"用户数",_key9:"部门数"},orguser:{_key1:"组织",_key10:"{'@0=左@1=中@2=右'}",_key2:"编号",_key3:"组织名称",_key4:"公司地址",_key5:"联系电话",_key6:"版权信息",_key7:"登陆风格",_key8:"{'@0=默认@1=样式2@2=样式3@3=样式4@4=样式5@5=样式6@6=样式7@7=样式8@8=样式9@9=样式10'}",_key9:"登陆布局"}},setting:{_key1:"系统设置",_key2:"基本信息",_key3:"账号",_key4:"名称"},system:{gl_methods:{_key1:"系统工具",_key2:"编号",_key3:"名称",_key4:"帮助",_key5:"分组"},systemsetting:{_key1:"系统管理",_key2:"账号",_key3:"基本",_key4:"系统工具",_key5:"未实现.",_key6:"未实现."}},tabs_flowapp:{_key1:"学生女",_key2:"学生男",_key3:"待办",_key4:"流程应用"},testingcontainer:{dbinfo:{_key1:"流程引擎控制表",_key10:"部门名称",_key11:"流程名称",_key12:"当前节点编号",_key13:"当前节点名称",_key14:"应完成时间",_key15:"预警时间",_key16:"到达时间",_key17:"处理时间",_key18:"是否可处理",_key19:"是否已读",_key2:"工作人员列表",_key20:"是否通过",_key21:"执行方式",_key22:"发送到该节点的人",_key23:"优先级",_key24:"挂起时间",_key25:"挂起结束时间",_key26:"挂起时长",_key27:"顺序",_key28:"参数",_key29:"类型",_key3:"流程轨迹表",_key30:"类型文本",_key31:"干流程ID",_key32:"流程ID",_key33:"开始节点编号",_key34:"开始节点名称",_key35:"结束节点编号",_key36:"结束节点名称",_key37:"发起人编号",_key38:"发起人名称",_key39:"接收人编号",_key4:"流程数据表",_key40:"接收人名称",_key41:"处理时间",_key42:"处理信息",_key5:"流程ID",_key6:"干流程ID",_key7:"处理人",_key8:"处理人名称",_key9:"部门"},flowinstance:{_key1:"人员",_key10:"待办",_key11:"分流",_key12:"未到达",_key13:"已处理",_key14:"切换用户",_key15:"人员[",_key16:"]不存在",_key17:"轨迹",_key2:"节点",_key3:"下达时间",_key4:"处理时间",_key5:"读取",_key6:"未读",_key7:"已读",_key8:"状态",_key9:"待办"},flowinstances:{_key1:"切换测试实例",_key2:"流程ID",_key3:"标题",_key4:"停留节点",_key5:"当前人员",_key6:"发起日期",_key7:"最后处理日期"},testflow:{_key1:"部门",_key2:"用户",_key3:"请输入测试人员的帐号，多个人员用逗号分开",_key4:`	
 比如:zhangsan,lisi`,_key5:`	
 帐号就是登录该系统的编号，如果输入的帐号没有发起该流程的权限，系统就会提示错误。`,_key6:"搜索",_key7:"查询",_key8:"设置测试发起人",_key9:"更多发起人"},userinfo:{_key1:"流程设计器",_key10:"重新启动",_key11:"切换测试实例",_key2:"测试账号",_key3:"测试用户名",_key4:"所在部门",_key5:"测试WorkID",_key6:"操作",_key7:"处理人列表",_key8:"切换发起人",_key9:"数据库信息"}},treeens_dbsrc:{_key1:"数据源",_key10:"结构",_key11:"模式",_key12:"备注",_key13:"新建,数据源属性,新建数据源,帮助",_key14:"编辑,删除,",_key15:"新建字典,数据源属性,新建数据源",_key16:"编号名称",_key17:"树结构",_key18:"SQL视图",_key19:"系统字典",_key2:"err@您好:",_key20:"编号",_key21:"名称",_key22:"结构",_key23:"类型",_key24:"参数",_key25:"编号",_key26:"名称",_key27:"参数",_key28:"多行(集合)",_key29:"单行(实体)",_key3:",非管理员用户不能查看.",_key30:"编号",_key31:"名称",_key32:"结构",_key33:"参数",_key34:"备注",_key35:"Int类型",_key36:"String类型",_key37:"编号",_key38:"名称",_key39:"类型",_key4:"字典",_key40:"内容",_key41:"帮助",_key42:"新建",_key43:"新建数据源",_key44:"数据源属性",_key45:"系统错误:",_key46:"目录维护",_key47:"删除",_key48:"批量删除",_key49:"您确定要删除[",_key5:"查询",_key50:"]吗?",_key51:"编辑",_key52:"双击行",_key53:"数据错误,没有获取到 EnName 主键:",_key54:"  节点:",_key55:"没有判断的类型:",_key6:"过程",_key7:"枚举",_key8:"编号",_key9:"名称"},treeens_flowsort2flow:{_key1:"流程模板",_key10:"运维,移交",_key11:"新建,AI创建,导入,目录属性",_key12:"编辑,删除,测试,",_key13:"是",_key14:"否",_key15:"删除",_key16:"您确定要删除[",_key17:"]吗?",_key18:"编辑",_key19:"双击行",_key2:"err@您好:",_key20:"测试",_key21:"移交",_key22:"AI流程",_key23:"AI创建",_key24:"新建流程",_key25:"新建",_key26:"导入流程",_key27:"导入",_key28:"视频教程",_key29:"实例运维",_key3:",非管理员用户不能查看.",_key30:"运维",_key31:"目录属性",_key32:"目录维护",_key33:"没有判断的类型按钮类型:[",_key4:"编号",_key5:"名称",_key6:"存储表",_key7:"模式",_key8:"启动?",_key9:"创建日期"},treeens_frmsort2frm:{_key1:"表单模板库",_key10:"表单属性,删除,运行,",_key11:"查询模式",_key12:"帮助",_key13:"目录维护",_key14:"删除",_key15:"批量删除",_key16:"编辑",_key17:"双击行",_key18:"新建表单",_key19:"表单",_key2:"err@您好:",_key20:"新建项目",_key21:"导入表单",_key22:"导入",_key23:"目录属性",_key24:"表单属性",_key25:"未知实体类型：",_key26:"运行",_key27:"单据",_key28:"实体单据",_key29:"实体",_key3:",非管理员用户不能查看.",_key30:"没有判断的类型:",_key4:"编号",_key5:"名称",_key6:"表单类型",_key7:"应用模式",_key8:"存储表",_key9:"新建表单,导入,目录属性,帮助,"},treeens_message:{_key1:"消息",_key2:"标题",_key3:"标题",_key4:"日期",_key5:"读取?",_key6:"发送人",_key7:"设置已读,发消息,",_key8:"编辑",_key9:"双击行"},treeens_portorg2flow:{_key1:"流程模板",_key10:"创建日期",_key11:"运维,移交",_key12:"目录属性,AI创建,新建,导入",_key13:"编辑,删除,测试,",_key14:"是",_key15:"否",_key16:"删除",_key17:"您确定要删除[",_key18:"]吗?",_key19:"编辑",_key2:"err@您好:",_key20:"双击行",_key21:"测试",_key22:"移交",_key23:"AI流程",_key24:"AI创建",_key25:"新建流程",_key26:"新建",_key27:"导入流程",_key28:"导入",_key29:"视频教程",_key3:",非管理员用户不能查看.",_key30:"实例运维",_key31:"运维",_key32:"目录属性",_key33:"目录维护",_key34:"没有判断的类型按钮类型:[",_key4:"err@仅SAAS模式可以访问此页面.",_key5:"编号",_key6:"名称",_key7:"存储表",_key8:"模式",_key9:"启动?"}},ccform:{ath:{_key1:"只允许上传图片文件!",_key10:"在线编辑",_key11:"上传的附件数量不能为空",_key12:"上传的附件数量不能为空",_key13:"类别[",_key14:"]下的附件不能为空;",_key15:"上传的附件数量不能大于",_key16:"上传的附件数量不能小于",_key17:"附件预览",_key18:"拖动功能初始化失败",_key19:"你确定要删除该文件吗?",_key2:"不允许上传exe,bat文件",_key20:"确定",_key21:"取消",_key22:"选择附件分类",_key23:"上传附件",_key24:"选择文件",_key25:"启动office文档在线编辑",_key26:"下载VSSTO安装程序",_key3:"文件类型不符合要求",_key4:"请选择类别后再上传附件",_key5:"上传的附件不能大于",_key6:"上传的附件数量不能大于",_key7:"文件上传",_key8:"确定要删除此数据吗.",_key9:"确定"},athview:{_key1:"附件预览",_key2:"全部下载"},chapterfrmsetting:{_key1:"名称",_key10:"自定义Url",_key11:"自定义表单",_key12:"字段",_key13:"全部折叠",_key14:"全部展开",_key15:"显示",_key16:"隐藏",_key2:"内容类型",_key3:"设置显示/隐藏",_key4:"目录",_key5:"目录",_key6:"目录",_key7:"从表",_key8:"目录",_key9:"附件"},chartfrm:{_key1:"设置",_key10:"输入字段的长度不能超过",_key11:`位,	
`,_key12:"字段",_key13:`值不能为空,	
`,_key14:"字段",_key15:`值不能为空,	
`,_key16:"绑定的外键枚举值丢失",_key17:"-无-",_key18:"请选择",_key19:"-无-",_key2:"封面",_key20:"图片控件[",_key21:"]信息丢失，请联系管理员",_key22:"保存成功",_key23:"ShrinkKey.length  == 0 ? '展开' : '折叠'",_key24:"刷新后问题不能解决，联系管理员",_key25:"设置",_key26:"欢迎使用章节表单",_key3:"值不能为空",_key4:"值不能为空",_key5:"值不能为空",_key6:"附件信息丢失,请联系管理员",_key7:"数据格式有误！",_key8:"保存Attr分组成功",_key9:"字段"},dev2interfaceath:{_key1:"kkfile路径:"},devform:{devconfig:{_key1:"专业模式",_key2:"专业模式",_key3:"累加模式",_key4:"绑定表单库的单表单",_key5:"绑定表单库的多表单",_key6:"SDK表单",_key7:"嵌入式表单",_key8:"物联网流程",_key9:"决策树流程"},index:{_key1:"载入表单中，请稍候..."}},dtl:{_key1:"已经选择",_key10:"左树右表导入",_key11:"自定义模式导入",_key12:"未解析",_key13:"在主表单没有找到字段[",_key14:"],请检查主表字段根据从表列求值配置是否正确",_key15:"值不能为空",_key16:"值不能为空",_key17:"新增/编辑",_key18:"新增",_key19:"新增",_key2:"拖动功能初始化失败",_key20:"没有找到指定的时间类型",_key21:"@yyyy年MM月dd日",_key22:"@yyyy年MM月dd日HH时mm分",_key23:"@yy年MM月dd日",_key24:"@yy年MM月dd日HH时mm分",_key25:"请选择需要删除的行",_key26:"字段",_key27:`值不能为空,
`,_key28:"字段",_key29:`值不能为空,
`,_key3:"关键字",_key30:"明细表[",_key31:"]第",_key32:`行必填项:
`,_key33:"字段",_key34:"保存成功",_key35:"至少含有",_key36:"条数据",_key37:"至少含有",_key38:"条数据",_key39:"数据导出",_key4:"请输入关键字",_key40:"导入发票",_key41:"选择",_key42:"数据",_key43:"选择Excel文件",_key44:"选择",_key45:"数据",_key46:"选择",_key47:"数据",_key48:"请配置自定义导入的URL",_key49:"选择",_key5:"请输入",_key50:"数据",_key51:"请选择需要编辑的行",_key52:"编辑",_key53:"绑定的外键枚举值丢失",_key54:"确定要删除选择的行吗?",_key55:"确认",_key56:"取消",_key57:"确定要删除所有行数据吗?",_key58:"确认",_key59:"取消",_key6:"从",_key60:"确定要删除选择的行吗?",_key61:"确认",_key62:"取消",_key63:"确定要删除所有行数据吗?",_key64:"确认",_key65:"取消",_key66:"确定要删除该行数据吗?",_key67:"确定",_key68:"取消",_key69:"确定要删除该行数据吗?",_key7:"到",_key70:"确定",_key71:"取消",_key72:"'请选择' + condition.label",_key73:"查询",_key74:"总计",_key8:"表格简单模式导入",_key9:"表格模式导入"},dtlbatchfrm:{_key1:"DtlFrmGener_Init获取失败:",_key10:`位,	
`,_key11:"字段",_key12:`值不能为空,	
`,_key13:"字段",_key14:`值不能为空,	
`,_key15:"绑定的外键枚举值丢失",_key16:"-无-",_key17:"请选择",_key18:"-无-",_key2:"值不能为空",_key3:"值不能为空",_key4:"值不能为空",_key5:"附件信息丢失,请联系管理员",_key6:"值不能为空",_key7:"值不能为空",_key8:"字段",_key9:"输入字段的长度不能超过"},dtlcard:{_key1:"操作",_key10:"数据",_key11:"选择",_key12:"数据",_key13:"请配置自定义导入的URL",_key14:"选择",_key15:"数据",_key16:"至少含有",_key17:"条数据",_key18:"确定要删除选择的行吗?",_key19:"确认",_key2:"新增/编辑",_key20:"取消",_key21:"确定要删除选择的行吗?",_key22:"确认",_key23:"取消",_key24:"确定要删除该行数据吗?",_key25:"确定",_key26:"取消",_key27:"新增",_key28:"删除",_key29:"编辑",_key3:"请选择需要删除的行",_key30:"导出",_key31:"导入",_key32:"导入",_key33:"导入",_key34:"Excel导入",_key35:"新增",_key36:"删除",_key37:"编辑",_key38:"导出",_key39:"导入",_key4:"请选择需要编辑的行",_key40:"导入",_key41:"导入",_key42:"Excel导入",_key43:"暂无数据",_key44:"总结",_key5:"编辑",_key6:"选择",_key7:"数据",_key8:"选择Excel文件",_key9:"选择"},dtlexcelimp:{_key1:"上传Excel",_key2:"操作说明：",_key3:"下载Excel模板",_key4:"1、制作导入模板，将从表的列名复制到Excel的第一行。",_key5:"2、填写数据。",_key6:"3、选择Excel文件点击开始导入。"},dtlfrm:{_key1:"DtlFrm_Init获取失败:",_key2:"DtlFrm_Init获取失败:",_key3:"保存成功:",_key4:"保存",_key5:"保存并新增",_key6:"删除",_key7:"关闭"},dtlimp:{_key1:"请配置数据源",_key10:"查询",_key2:"编码",_key3:"名称",_key4:"全部",_key5:"全部",_key6:"全部",_key7:"请检查配置时间的同一字段的先后顺序",_key8:"关键字",_key9:"请输入关键字"},dtlimpsimple:{_key1:"请配置查询数据源",_key2:"请输入关键字",_key3:"编码",_key4:"名称",_key5:"关键字",_key6:"查询"},dtlrpt:{_key1:"请配置明细表[",_key10:`值不能为空,
`,_key11:"明细表[",_key12:"]第",_key13:`行必填项:
`,_key14:"保存成功",_key15:"二维/三维显示设置",_key16:"输入一维字段的值已经存在,请重新输入值",_key17:"选择",_key18:"数据",_key19:"绑定的外键枚举值丢失",_key2:"]的数值字段",_key20:"-无-",_key21:"请选择",_key22:"确定要删除该行数据吗?",_key23:"确定",_key24:"取消",_key25:"新增",_key26:"保存",_key27:"设置",_key28:"导出",_key29:"导入",_key3:"请配置维度字段2的值",_key30:"新增",_key31:"保存",_key32:"设置",_key33:"导出",_key34:"导入",_key35:"总结",_key4:"操作",_key5:"操作",_key6:"操作",_key7:"字段",_key8:`值不能为空,
`,_key9:"字段"},dtlrptsetting:{_key1:"绑定的外键枚举值丢失",_key2:"-无-",_key3:"请选择"},dtlsort:{_key1:"字段",_key10:"选择",_key11:"数据",_key12:"绑定的外键枚举值丢失",_key13:"-无-",_key14:"请选择",_key15:"确定要删除该行数据吗?",_key16:"确定",_key17:"取消",_key18:"保存",_key19:"导出",_key2:`值不能为空,
`,_key20:"导入",_key21:"保存",_key22:"导出",_key23:"导入",_key24:"总结",_key3:"字段",_key4:`值不能为空,
`,_key5:"明细表[",_key6:"]第",_key7:`行必填项:
`,_key8:"保存成功",_key9:"输入一维字段的值已经存在,请重新输入值"},dtltree:{_key1:"已经选择",_key10:"没有找到指定的时间类型",_key11:"@yyyy年MM月dd日",_key12:"@yyyy年MM月dd日HH时mm分",_key13:"@yy年MM月dd日",_key14:"@yy年MM月dd日HH时mm分",_key15:"请选择需要删除的行",_key16:"字段",_key17:`值不能为空,
`,_key18:"字段",_key19:`值不能为空,
`,_key2:"没有配置固定行字段的值",_key20:"明细表[",_key21:"]第",_key22:`行必填项:
`,_key23:"保存成功",_key24:"至少含有",_key25:"条数据",_key26:"选择",_key27:"数据",_key28:"选择Excel文件",_key29:"选择",_key3:"操作",_key30:"数据",_key31:"选择",_key32:"数据",_key33:"请配置自定义导入的URL",_key34:"选择",_key35:"数据",_key36:"请选择需要编辑的行",_key37:"编辑",_key38:"绑定的外键枚举值丢失",_key39:"-无-",_key4:"没有找到",_key40:"请选择",_key41:"-无-",_key42:"确定要删除选择的行吗?",_key43:"确认",_key44:"取消",_key45:"新增",_key46:"删除",_key47:"批量编辑",_key48:"保存",_key49:"导出",_key5:"的字段属性",_key50:"导入",_key51:"导入",_key52:"导入",_key53:"Excel导入",_key54:"保存",_key55:"导出",_key56:"导入",_key57:"总计",_key6:"没有存储固定数据，请查看配置的数据集合是否 正确",_key7:"新增/编辑",_key8:"新增",_key9:"新增"},dtltreeens:{_key1:"请输入关键字",_key2:"请配置查询的SQL=",_key3:"不合法的SQL,需要配置关键字@Key SQL=",_key4:"编码",_key5:"名称",_key6:"关键字",_key7:"查询"},esignvue:{_key1:"没有重新绘制手写签名"},extmap:{_key1:"获取位置失败: ",_key2:"获取签名配置信息失败: ",_key3:"全国",_key4:"全国",_key5:"请输入地址",_key6:"请输入要搜索的位置",_key7:"查询",_key8:"确定"},frmfool:{_key1:"没有获取到表单的基本信息，请关闭页面重新打开",_key10:"最小值为",_key11:"必须要上传文件",_key12:"自定义从表必须配置完整路径，以http(s):// 开头",_key13:"从表",_key14:"没有设置URL",_key15:"图片控件[",_key16:"]信息丢失，请联系管理员",_key17:"值不能为空",_key18:"值不能为空",_key19:"字段",_key2:"父子流程组件",_key20:"的级联下拉框出现问题,级联选择了自己",_key21:"字段[",_key22:"],提示信息:",_key23:"字段[",_key24:"]输入字段的长度不能超过",_key25:`位,	
`,_key26:"字段[",_key27:"]值不能大于值[",_key28:"字段[",_key29:"]值不能小于值[",_key3:"审核",_key30:"字段",_key31:`值不能为空,	
`,_key32:"字段",_key33:`值不能为空,	
`,_key34:"字段",_key35:`值不能为空,	
`,_key36:"字段",_key37:"主表对从表列计算失败:",_key38:"绑定的外键枚举值丢失",_key39:"在线用户",_key4:"值不能为空",_key5:"值不能为空",_key6:"值不能为空",_key7:"值不能为空",_key8:"值不能为空",_key9:"附件信息丢失,请联系管理员"},frmgener:{_key1:"GenerWorkNode获取失败:",_key2:"保存成功"},frmself:{_key1:"嵌入式表单没有配置路径",_key2:"没有获取到传入到WF_GenerWorkFlow中字段AtPara包含的FrmUrl的值",_key3:"没有找到Save方法"},frmviewtoolbar:{_key1:"4列",_key10:"正在执行自动翻译请稍后....",_key11:"返回",_key12:"页面大小",_key2:"6列",_key3:"最小",_key4:"小",_key5:"中",_key6:"大",_key7:"最大",_key8:"中文",_key9:"繁体"},frmwork:{_key1:"GenerWorkNode获取失败:",_key10:"打印ZIP",_key11:"pdf在线打印与预览",_key12:"点击这里",_key13:"进行下载与在线预览",_key14:"关闭窗口",_key15:"zip在线打印与预览",_key16:"点击这里",_key17:"进行打包下载",_key18:"关闭窗口",_key19:"单据打印",_key2:"未找到zip文件, 原始数据为:",_key20:"点击这里",_key21:"进行单据下载",_key22:"关闭窗口",_key3:"打印",_key4:"打印",_key5:"打印",_key6:"保存成功",_key7:"保存",_key8:"打印Html",_key9:"打印PDF"},gpn_dtlimpexcel:{_key1:"导入",_key2:"导入",_key3:"清空方式导入",_key4:"请上传符合格式的Excel文件.",_key5:"下载模板",_key6:"导入成功",_key7:`  
#### 帮助  
  
1. **下载模板**  
   - 如遇到下载出错的情况，请联系管理员制作模板。  
     - **模板制作规则**：  
       - 将从表的列名复制到Excel的第一行。  
       ![屏幕截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/DtlImg.png)  
     - **模板文件存放位置**：  
       - 把制作好的模板文件放入后台的 \`\\DataUser\\TemplateOfImp\` 目录。  
       ![文件路径截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/FilePath.png)  
  
2. **输入数据**  
  
3. **上传Excel文件并执行导入**  
`},gpn_exportexcel:{_key1:"导出",_key2:"导出",_key3:"全部导出",_key4:"指定列导出",_key5:"请选择需要导出的字段列",_key6:`  
#### 帮助  
  

`},gpn_impexcel:{_key1:"导入",_key10:"请上传符合格式的Excel文件.",_key11:"选择Sheet",_key12:"设置关系",_key13:"主表字段",_key14:"从表字段",_key15:"导入成功",_key16:`  
#### 帮助  
  
1. **下载模板**  
   - 如遇到下载出错的情况，请联系管理员制作模板。  
     - **模板制作规则**：  
       - 将从表的列名复制到Excel的第一行。  
       ![屏幕截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/DtlImg.png)  
     - **模板文件存放位置**：  
       - 把制作好的模板文件放入后台的 \`\\DataUser\\TemplateOfImp\` 目录。  
       ![文件路径截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/FilePath.png)  
  
2. **输入数据**  
  
3. **上传Excel文件并执行导入**  
`,_key2:"导入主表",_key3:"上传文件",_key4:"请上传符合格式的Excel文件.",_key5:"选择方式",_key6:"下载模板",_key7:"导入从表",_key8:"选择从表",_key9:"上传文件"},handwriting:{_key1:"确定",_key2:"重置",_key3:"画笔粗细",_key4:"画笔颜色"},mapext:{_key1:"输入的值不能为空",_key10:"贰",_key11:"叁",_key12:"肆",_key13:"伍",_key14:"陆",_key15:"柒",_key16:"捌",_key17:"玖",_key18:"拾",_key19:"佰",_key2:"请选择枚举值",_key20:"仟",_key21:"万",_key22:"亿",_key23:"兆",_key24:"角",_key25:"分",_key26:"毫",_key27:"厘",_key28:"元",_key29:"超出最大处理数字",_key3:"请选择外键字段",_key30:"负",_key31:"元整",_key32:"-无-",_key4:"数据量太大，请检查配置是否有逻辑问题，或者您可以使用搜索多选或者pop弹出窗选择:",_key5:"请输入需要查询的SQL语句",_key6:"数据量太大，请检查配置是否有逻辑问题，或者您可以使用搜索多选或者pop弹出窗选择:",_key7:"未判断的模式",_key8:"零",_key9:"壹"},onemapattr:{_key1:"选择词汇",_key10:"选择",_key11:"选择的时间都在节假日内",_key12:"的扩展属性",_key13:"还未解析",_key14:"选择的时间都在节假日内",_key15:"的扩展属性",_key16:"还未解析",_key17:"时间限制条件",_key18:"未解析",_key19:"签字版",_key2:"最大的值",_key20:"签字版",_key21:"查看",_key22:"附件上传",_key23:"关联流程单据",_key24:"评论",_key25:"收件人名字",_key26:"邮件主题",_key27:"邮件正文",_key28:"邮件已发送",_key29:"发送邮件失败",_key3:"最小的值",_key30:"编号",_key31:"名称",_key32:"初始化失败 ",_key33:"错误:",_key34:"上传身份证解析错误:",_key4:"帮助说明",_key5:"选择地图",_key6:"禁止输入含有",_key7:"的字符,防止SQL注入",_key8:"查询结果列必须包含No,Name，请检查数据源配置",_key9:"查询结果列必须包含No,Name，请检查数据源配置"},pop:{popgrouplist:{_key1:"缺少必要的参数， 请检查分组sql 或者 列表sql 是否为空"},poplist:{_key1:"全选"},poptablesearch:{_key1:"请配置数据源",_key10:"的字符,防止SQL注入",_key11:"关键字",_key12:"查询",_key2:"请输入关键字",_key3:"编码",_key4:"名称",_key5:"全部",_key6:"全部",_key7:"全部",_key8:"请检查配置时间的同一字段的先后顺序",_key9:"禁止输入含有"},poptablesimple:{_key1:"请配置查询数据源",_key2:"请输入关键字",_key3:"编码",_key4:"名称",_key5:"禁止输入含有",_key6:"的字符,防止SQL注入",_key7:"关键字",_key8:"查询"},poptree:{_key1:"请输入关键字",_key2:"根节点[",_key3:"]没有获取到对应的子节点数据",_key4:"关键字",_key5:"查询"},poptreeens:{_key1:"请输入关键字",_key10:"无数据",_key2:"请配置查询的SQL=",_key3:"不合法的SQL,需要配置关键字@Key SQL=",_key4:"禁止输入含有",_key5:"的字符,防止SQL注入",_key6:"关键字",_key7:"查询",_key8:"全选",_key9:"全选"}},singlefrm:{_key1:"GenerWorkNode获取失败:",_key2:"绑定多表单模式的流程设计模式需要跳转到MyFlowTree页面解析",_key3:"互联网的流程设计模式还未解析"},toolbarflow:{_key1:"{'@草稿=orange'}",_key2:"{'@新工作=green'}",_key3:"{'@归档=blue'}",_key4:"{'@挂起=yellow'}",_key5:"{'@退回=red'}",_key6:"{'@移交=red'}",_key7:"{'@作废=red'}",_key8:"{'@加签=green'}",_key9:"Collect == 1 ? '取消收藏' : '收藏'"},toolbarstyle:{_key1:"默认",_key2:"表单风格",_key3:"页面刷新",_key4:"页面刷新"},usefulexpres:{_key1:"词汇",_key10:"删除",_key2:"请选择需要删除的行",_key3:"删除成功",_key4:"我的词汇",_key5:"确定要删除选择的行吗?",_key6:"确认",_key7:"取消",_key8:"系统词汇",_key9:"新增"}},comm:{basecomponent:{_key1:"此链接仅可通过OpenUrlByDrawer 打开，请检查配置",_key2:"类型:",_key3:"还未解析"},collapsegroup:{_key1:"缺少必要参数 [ EnName ]",_key2:"新增节点"},components:{frmbbs:{_key1:"评论组件表",_key10:"日期时间",_key11:"部门编号",_key12:"表单ID",_key2:"编号",_key3:"标题",_key4:"父节点",_key5:"工作ID/OID/PKVal/No",_key6:"工作ID/OID/PKVal/No",_key7:"内容",_key8:"记录人",_key9:"名称"},frmtrack:{_key1:"开发中",_key10:"数据",_key11:"记录人",_key12:"名称",_key13:"日期时间",_key14:"部门编号",_key15:"部门名称",_key16:"组件状态",_key2:"表单ID",_key3:"表单名称",_key4:"工作ID/OID",_key5:"动作编号",_key6:"动作名称",_key7:"类型",_key8:"类型(名称)",_key9:"消息"},gl_searchlinkfield:{_key1:"数据链接"}},contrastdtl:{_key1:"查询页面初始化失败，是否重试？",_key2:"[错误的日期数据]",_key3:"是",_key4:"否",_key5:"无",_key6:"文件:"},dtl:{dtl2dfixrow:{_key1:"新增",_key10:"获取实体第一维字段失败",_key11:"获取实体第二维字段失败",_key12:"保存",_key13:"保存成功",_key14:"请输入关键字",_key15:"提示",_key16:"此从表需要与主表id关联, 请先保存主表",_key17:"选择图标",_key18:"Table中富文本不可编辑",_key19:"上传 / 查看",_key2:"新建",_key20:"未知组件",_key21:"保存并使用",_key22:"取消",_key23:"确定",_key3:"保存",_key4:"删除",_key5:"图标未能选中",_key6:"请选择",_key7:"表格附件：",_key8:"缺少参数 [ EnName ]",_key9:"获取实体失败"},dtl3dsort1sort2:{_key1:"新增",_key10:"获取实体第二维字段失败",_key11:"保存",_key12:"保存成功",_key13:"请输入关键字",_key14:"提示",_key15:"此从表需要与主表id关联, 请先保存主表",_key16:"保存并使用",_key2:"新建",_key3:"保存",_key4:"删除",_key5:"缺少参数 [ EnName ]",_key6:"获取实体失败",_key7:"获取实体数值型字段失败",_key8:"获取实体第三维字段失败",_key9:"获取实体第一维字段失败"},dtlbatch:{_key1:"表格附件：",_key10:"确定删除选择项吗？",_key11:"删除成功",_key12:"保存失败",_key13:"新增",_key14:"新建",_key15:"保存",_key16:"删除",_key17:"提示",_key18:"此从表需要与主表id关联, 请先保存主表",_key19:"选择图标",_key2:"图标未能选中",_key20:"富文本不可编辑",_key21:"上传/查看",_key22:"未知组件",_key23:"合计",_key24:"保存并使用",_key25:"已选：",_key26:"个",_key27:"取消",_key28:"确定",_key3:"缺少参数 [ EnName ]",_key4:"当前表格配置了排序功能，但缺少Idx字段，排序将不会生效",_key5:"新增",_key6:"保存",_key7:"删除",_key8:"请选择要删除的数据",_key9:"提示"},dtlsearch:{_key1:"新增",_key10:"是",_key11:"否",_key12:"缺少主键,请检查实体设置",_key13:"当前表格配置了排序功能，但缺少Idx字段，排序将不会生效",_key14:"新增",_key15:"删除",_key16:"提示",_key17:"确定要删除吗?",_key18:"请选择删除项",_key19:"提示",_key2:"新建",_key20:"确定要删除吗？",_key21:"新增",_key22:"此类权限无需编辑",_key23:"更新表格高度失败:",_key24:"操作",_key25:"请输入关键字",_key26:"搜索表格内容",_key27:"提示",_key28:"此从表需要与主表id关联, 请先保存主表",_key29:"item.label || '操作按钮'",_key3:"保存",_key30:"isFullscreen ? '退出全屏' : '全屏显示'",_key31:"isFullscreen ? '退出全屏' : '全屏显示'",_key32:"上传/查看",_key33:"合计",_key34:"保存并使用",_key4:"删除",_key5:"拖动功能初始化失败",_key6:"表格附件：",_key7:"缺少参数 [ EnName ]",_key8:"获取实体失败",_key9:"页面初始化失败"}},en:{_key1:"浏览器打开弹窗失败，请允许",_key10:"【 未知打开方式，请检查 】",_key11:"取消",_key12:"确定",_key2:"发起宿主流程失败，实体不存在",_key3:"发起宿主流程失败，实体不存在",_key4:"实体对象不存在",_key5:"错误的组件url链接",_key6:"缺少参数 [ EnName ]",_key7:"非法用户",_key8:"您对[",_key9:"]没有新增权限"},enmapext:{grouplist:{_key1:"开发中"},list:{_key1:"开发中"},tree:{_key1:"开发中"},treeens:{_key1:"开发中"}},enonly:{_key1:"确定要删除吗？",_key10:"您对[",_key11:"]没有新增权限.",_key12:"保存",_key13:"删除",_key14:"设置",_key15:"保存",_key16:"设置",_key17:"附件上传",_key18:"点击或拖动到此处上传",_key2:"从表保存失败",_key3:"row 数据为空",_key4:"没有找到Entity,请检查",_key5:"您存在未填写或填写不正确的必填数据，请按照正确的格式进行填写.",_key6:"保存失败",_key7:"表格附件：",_key8:"缺少参数 [ enName ]",_key9:"非法用户"},enport:{_key1:"发起",_key2:"待办",_key3:"在途",_key4:"近期",_key5:"抄送",_key6:"单据",_key7:"确定要退出系统吗？",_key8:"`欢迎您：${user.Name}`",_key9:"退出登录"},ens:{_key1:"表格附件：",_key10:"确定删除选择项吗？",_key11:"删除成功",_key12:"保存失败",_key13:"新增",_key14:"新建",_key15:"保存",_key16:"删除",_key17:"提示",_key18:"此从表需要与主表id关联, 请先保存主表",_key19:"选择图标",_key2:"图标未能选中",_key20:"富文本不可编辑",_key21:"上传/查看",_key22:"未知组件",_key23:"合计",_key24:"保存并使用",_key25:"已选：",_key26:"个",_key27:"取消",_key28:"确定",_key3:"缺少参数 [ EnName ]",_key4:"当前表格配置了排序功能，但缺少Idx字段，排序将不会生效",_key5:"新增",_key6:"保存",_key7:"删除",_key8:"请选择要删除的数据",_key9:"提示"},entitydemo:{_key1:"开发中"},func:{_key1:"开发中"},glocomm:{_key1:"新建",_key10:"近期工作",_key11:"超时工作",_key12:"催办",_key13:"撤销发送",_key2:"删除",_key3:"修改",_key4:"编辑",_key5:"发起",_key6:"发起流程",_key7:"启动流程",_key8:"近期发起",_key9:"近期"},gpn_entityexportexcel:{_key1:"导出",_key2:"导出",_key3:"全部导出",_key4:"指定列导出",_key5:"请选择需要导出的字段列",_key6:`  
#### 帮助  
  

`},gpn_imptsentity:{_key1:"导入实体数据",_key10:"此模式会清空所有数据并进行导入，是否继续?",_key11:"导入成功",_key12:"导入成功",_key13:`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `,_key14:`
  #### 更新方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `,_key15:`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `,_key16:`
  #### 数据制作说明
   - 新建一个Excel文件，比如 AAA.xlsx,
   - 在excel的工具栏中，找到文件另存为命令，选择 (Excel 工作簿(*.xlsx))格式. 
   - 在第一行数据填入如下列 </li>
   - 测试该模版是否可用,如果可用就把该文件放到 DatUser\\TempleteOfImp\\ 
   - 如果不可用：请尝试下载一个AccessDatabaseEngine.exe 文件安装到服务器上试试.
   #### 外键字段列
   - 外键字段列，存储的是外键名称， 比如：班级字段，存储的是 '1年级' 
   - 系统导入进去的则是 001 .
   #### 枚举字段
   - 枚举字段，存储的是标签列  比如：性别字段，存储的是 '女' 
   - 系统导入进去的则是 0.
   #### 外部数据源字段
   - 需要两个列, abc 与 abcT
   - abc 存储的是编号, abcT则是中文名称.
   #### Pop字段字段列
   - 列是Pop模式的列,  需要两个字段abc, 与abcT  abc存储 编号列， abcT存储的名称列.
   - 比如：选修科目字段, 要增加一个影子字段 选修科目T, 
   - '选修科目' 是存储的外键数据, 比如:001,002  
   - '选修科目T' 是存储的外键数据, 比如:语文,数学
  `,_key2:"导入数据",_key3:"清空方式导入",_key4:"请上传符合格式的模板数据,执行之前阅读帮助.",_key5:"更新追加方式导入",_key6:"请上传符合格式的模板数据,执行之前阅读帮助.",_key7:"模板",_key8:"下载模板",_key9:"模板说明"},group:{_key1:"查询页面初始化失败，是否重试？",_key10:"全部",_key11:"全部",_key12:"序",_key13:"无",_key14:"操作",_key15:"查看详情",_key16:":查看详情",_key17:"分组条件",_key18:"分析项目",_key19:"图表",_key2:"至少选择一项分组项目",_key20:"enCfg.KeyPlaceholder || '请输入关键字'",_key21:"'请选择'",_key22:"分析",_key23:"图表",_key24:"查看",_key25:"汇总",_key26:"分组数据",_key27:"查看",_key28:"汇总",_key29:"柱状图",_key3:"至少选择一项分析条件",_key30:"柱状图",_key31:"饼图",_key32:"饼状图",_key33:"折线图",_key34:"折线图",_key4:"全部",_key5:"是",_key6:"否",_key7:"外键类名错误:",_key8:"全部",_key9:"全部"},listgroup:{_key1:"-属性",_key10:"新建",_key11:"删除",_key12:"节点移动:",_key13:"确定",_key14:"取消",_key15:"确定",_key16:"取消",_key17:"确定",_key18:"取消",_key19:"确定",_key2:"缺少必要参数 [ EnName ]",_key20:"取消",_key21:"`确定要删除模块[${node.Name}]吗？`",_key22:"`确定要删除模块[${node.Name}]吗？`",_key23:"`确定要删除[${menu.Name}]吗？`",_key24:"`确定要删除[${menu.Name}]吗？`",_key25:"属性",_key26:"属性",_key3:"删除",_key4:"删除",_key5:"删除",_key6:"删除",_key7:"删除失败，原因：",_key8:"删除失败，原因：",_key9:"新增"},one2many:{grouplist:{_key1:"缺少参数 [ EnsOfMyPK ]",_key2:"保存成功",_key3:"关键字",_key4:"查询",_key5:"保存"},list:{_key1:"缺少参数LIst [ EnsOfMyPK ]",_key2:"保存成功",_key3:"保存失败",_key4:"关键字",_key5:"查询",_key6:"保存"},tree:{_key1:"缺少参数 [ EnsOfMyPK ]",_key2:"保存成功",_key3:"关键字",_key4:"查询",_key5:"保存"},treeens:{_key1:"编号",_key2:"名称",_key3:"缺少参数 [ EnsOfMyPK ]",_key4:"缺少参数 [ EnsOfMyPK ]",_key5:"操作",_key6:"保存成功",_key7:"确定删除吗?",_key8:"删除"}},panelgroup:{_key1:"类型:",_key2:"还未解析",_key3:"缺少必要参数 [ EnName ]",_key4:"新增",_key5:"新建",_key6:"删除"},refmethodfunc:{_key1:"提示",_key2:"取消",_key3:"确定"},rpt:{_key1:"查询页面初始化失败，是否重试？",_key10:"序",_key11:"操作",_key12:"查看详情",_key13:":查看详情",_key14:"分组条件",_key15:"分析项目",_key16:"图表",_key17:"enCfg.KeyPlaceholder || '请输入关键字'",_key18:"'请选择'",_key19:"'请选择' + condition.title",_key2:"至少选择一项分组项目",_key20:"分析",_key21:"图表",_key22:"查看",_key23:"汇总",_key24:"分组数据",_key25:"查看",_key26:"汇总",_key27:"柱状图",_key28:"柱状图",_key29:"饼图",_key3:"至少选择一项分析条件",_key30:"饼状图",_key31:"折线图",_key32:"折线图",_key4:"全部",_key5:"是",_key6:"否",_key7:"外键类名错误:",_key8:"未知条件",_key9:"未知条件"},rpt2d:{_key1:"二维数据报表",_key10:"保存",_key11:"删除",_key12:"总计",_key13:"总计",_key2:"维度2",_key3:"汇总",_key4:"平均",_key5:"操作",_key6:"数据",_key7:"二维数据报表",_key8:"新增",_key9:"新建"},rpt3d:{_key1:"三维数据报表",_key10:"操作",_key11:"三维数据报表",_key12:"新增",_key13:"新建",_key14:"保存",_key15:"删除",_key16:"总计",_key17:"总计",_key2:"维度1",_key3:"维度2",_key4:"维度3",_key5:"汇总",_key6:"平均",_key7:"操作",_key8:"汇总",_key9:"平均"},search:{_key1:"查询页面初始化失败，是否重试？",_key10:"新建",_key11:"新建",_key12:"请选择要删除的行.",_key13:"确定要删除所选数据吗？",_key14:"执行成功",_key15:"是",_key16:"否",_key17:"外键类名错误:",_key18:"请选择",_key19:"密度",_key2:"分析",_key20:"更多",_key21:"默认",_key22:"紧凑",_key23:"取消",_key24:"确定",_key3:"实体编辑",_key4:"导入表格",_key5:"未找到打印内容",_key6:"打印失败",_key7:"导出表单失败，原因：未找到attrs",_key8:"数据导出",_key9:"数据较大，加载中..."},searchrpt:{_key1:"查询页面初始化失败，是否重试？",_key10:"全部",_key11:"全部",_key12:"维度3的值为空,维度2和维度3不能替换",_key13:"操作提示:该表单不存在分组内容,不可以做报表分析.",_key14:"操作提示:该表单存在一个分组内容,不可以做报表分析.",_key15:"无",_key16:"操作提示:该表单不存在分析数据,不可以做报表分析.",_key17:"请选择三个不同维度分析",_key18:"请选择两个不同维度分析",_key19:"序",_key2:"系统设置错误:缺少分析条件,请检查表单中是否含有可见的数值型字段",_key20:"查看详情",_key21:":查看详情",_key22:"分组内容",_key23:"分析数据",_key24:"分析方式",_key25:"enCfg.KeyPlaceholder || '请输入关键字'",_key26:"'请选择'",_key27:"分析",_key28:"求平均",_key29:"求和",_key3:"系统设置错误:请至少选择一个分析条件,",_key30:"查看",_key31:"汇总",_key4:"全部",_key5:"是",_key6:"否",_key7:"外键类名错误:",_key8:"全部",_key9:"全部"},setting:{auth:{_key1:"授权",_key10:"部门",_key11:"选择部门",_key12:"授权开始日期(默认当前日期)",_key13:"取回日期",_key14:"取回日期也可称为授权截至日期，是必填项，否则授权不生效。",_key15:"记录日期",_key2:"授权人",_key3:"授权人",_key4:"授权给",_key5:"名称",_key6:"授权方式",_key7:"{'@0=全部流程@1=指定流程@2=指定流程+部门'}",_key8:"流程",_key9:"选择流程"},gpe_myfrmstyle:{_key1:"表单风格",_key2:`
  #### 帮助
   - 表单风格有两种风格：经典风格,简洁风格;
   - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
   - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
   - 现在采用的是经典风格的默认模式。
   #### 运行效果图
   - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle.png "屏幕截图.png")
 `,_key3:`
 #### 帮助
  - 表单风格有两种风格;
  - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式，5.传统模式。
  - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
  - 现在采用的是经典风格的时尚模式。
  #### 运行效果图
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle1.png "屏幕截图.png")
`,_key4:`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式，5.传统模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是经典风格的黑色模式。
 #### 运行效果图
![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle2.png "屏幕截图.png")
`,_key5:`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式，5.传统模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是时尚风格的简洁清晰模式。
 #### 运行效果图
![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle3.png "屏幕截图.png")
`,_key6:`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式，5.传统模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是经典风格的简洁紧凑模式。
 #### 运行效果图
![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle4.png "屏幕截图.png")
`,_key7:`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式，5.传统模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是经典风格的传统模式。
 #### 运行效果图
![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle5.png "屏幕截图.png")
`,_key8:`

  #### 说明

   - 仅仅对当前节点启用了审批组件(或者签批组件)有效.
   - 审核组件的信息会记录到审核信息表里面.
   - 通过设置批量审批属性可以灵活的满足不同的客户需求.
   
  #### 运行效果图
  
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRole.png "屏幕截图.png")

  #### 流程案例图
  - 减刑假释流程
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow.png "屏幕截图.png")
  - 批次减刑流程
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow1.png "屏幕截图.png")

  
  #### 配置说明

  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow2.png "屏幕截图.png")

 `,_key9:`
  #### 帮助
  - 对于节点表单有效.
  - 建议使用审核组件.
  #### 其它 
  - 该功能在2022.10以后的版本取消了.
  `},gpn_auther:{_key1:"新增授权人",_key2:"请选择规则",_key3:"选择授权人",_key4:"{'@No=账号@Name=名称@Tel=电话'}",_key5:"人员[",_key6:"]已经被选择.",_key7:`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`,_key8:`
  #### 帮助
  - 自动抄送给要绑定的人员.
`,_key9:`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`},gpn_selfmenu:{_key1:"常用菜单",_key10:"收藏",_key11:`
  #### 帮助
  - 低代码顶部左侧菜单展示.
  - 如果不选择，显示默认配置，如果选择最少选择一个.
  #### 运行图例
  ![输入图片说明](./resource/WF/Comm/Setting/default.png "屏幕截图.png")  
  ![输入图片说明](./resource/WF/Comm/Setting/allocate.png "屏幕截图.png")  
  - .

`,_key2:"常用菜单",_key3:"发起",_key4:"待办",_key5:"在途",_key6:"近期",_key7:"已完成",_key8:"抄送",_key9:"草稿"},gpn_workshift:{_key1:"工作移交",_key10:`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`,_key11:`
  #### 帮助
  - 自动抄送给要绑定的人员.
`,_key12:`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`,_key2:"请选择规则",_key3:"选择待办流程",_key4:"选择被移交人",_key5:"{'@No=账号@Name=名称@Tel=电话'}",_key6:"获取待办列表失败，请检查数据源",_key7:" (标题：",_key8:"请输入移交原因",_key9:"需要输入移交原因"},gpn_workshiftbatch:{_key1:"工作批量移交",_key2:"请选择规则",_key3:"选择当事人",_key4:"{'@No=账号@Name=名称@Tel=电话'}",_key5:"要移交的流程实例",_key6:"移交给",_key7:"{'@No=账号@Name=名称@Tel=电话'}"},mysetting:{_key1:"我的设置",_key10:"{'@CH=中文@En=英文@FT=繁体@JP=日文'}",_key11:"邮件设置",_key12:"服务器类型",_key13:"邮件账号",_key14:"密码",_key15:"IMAP服务器",_key16:"端口",_key17:"SMTP服务器",_key18:"端口",_key19:"发件人名称",_key2:"基本信息",_key20:"签名",_key21:"授权",_key22:"修改密码",_key23:"设置头像",_key24:"设置签名（电子签名图片）",_key25:"上传签名",_key26:"未实现.",_key27:"未实现.",_key28:"未实现.",_key29:"新密码或旧密码不能为空,请填写完整.",_key3:"账号",_key30:"人员或流程不能为空,请选择.",_key4:"名称",_key5:"部门",_key6:"电话",_key7:"邮件",_key8:"表单风格",_key9:"系统语言"}},sftable:{ennoname:{_key1:"编号",_key10:"当前节点没有兄弟节点，不可降级",_key11:"降级成功",_key12:"当前节点不能升级，只能有一个根节点",_key13:"升级成功",_key14:"当前节点有子节点，不可删除",_key15:"删除成功",_key16:"新建同级",_key17:"新建下级",_key18:"降级",_key19:"升级",_key2:"名称",_key20:"确定删除吗",_key21:"确认",_key22:"取消",_key23:"保存",_key24:"操作",_key25:"新建同级",_key26:"新建下级",_key27:"降级",_key28:"升级",_key29:"删除",_key3:"操作",_key4:"新建同级",_key5:"新建下级",_key6:"降级",_key7:"升级",_key8:"请输入编号",_key9:"编号不能为空"},entree:{_key1:"编号",_key10:"当前节点没有兄弟节点，不可降级",_key11:"降级成功",_key12:"当前节点不能升级，只能有一个根节点",_key13:"升级成功",_key14:"当前节点有子节点，不可删除",_key15:"删除成功",_key16:"新建同级",_key17:"新建下级",_key18:"降级",_key19:"升级",_key2:"名称",_key20:"确定删除吗",_key21:"确认",_key22:"取消",_key23:"保存",_key24:"操作",_key25:"新建同级",_key26:"新建下级",_key27:"降级",_key28:"升级",_key29:"删除",_key3:"操作",_key4:"新建同级",_key5:"新建下级",_key6:"降级",_key7:"升级",_key8:"请输入编号",_key9:"编号不能为空"},sftablenoname:{_key1:"编号",_key10:"删除",_key2:"名称",_key3:"请输入编号",_key4:"编号不能为空",_key5:"请选择需要删除的数据",_key6:"确定删除这些数据吗",_key7:"新增",_key8:"保存",_key9:"新增"},sftabletree:{_key1:"编号",_key10:"当前节点没有兄弟节点，不可降级",_key11:"降级成功",_key12:"当前节点不能升级，只能有一个根节点",_key13:"升级成功",_key14:"当前节点有子节点，不可删除",_key15:"删除成功",_key16:"新建同级",_key17:"新建下级",_key18:"降级",_key19:"升级",_key2:"名称",_key20:"确定删除吗",_key21:"确认",_key22:"取消",_key23:"保存",_key24:"操作",_key25:"新建同级",_key26:"新建下级",_key27:"降级",_key28:"升级",_key29:"删除",_key3:"操作",_key4:"新建同级",_key5:"新建下级",_key6:"降级",_key7:"升级",_key8:"请输入编号",_key9:"编号不能为空"}},subcomponents:{batcheditmodal:{_key1:"请选择'数据提供列'和'需要更新的列'",_key10:"更新全部",_key11:"将某列数据导入另一列",_key12:"执行导入",_key2:"批量编辑列",_key3:"请选择需要批处理的列",_key4:"从其他列导入",_key5:"请选择数据提供列",_key6:"请选择需要更新的列",_key7:"选择列",_key8:"全选",_key9:"批量编辑"},delaysend:{_key1:"设置延期时间",_key2:"天",_key3:"小时",_key4:"分钟"},enfields:{_key1:"图标未能选中，字段[",_key10:"上一级",_key11:"取消",_key12:"确定",_key2:"] 不存在",_key3:"请选择",_key4:"验证失败",_key5:"已到第一级机构",_key6:"验证失败",_key7:"选择图标",_key8:"选择图标",_key9:"上传 / 查看"},helper:{_key1:"打开新链接查看帮助文档"},multiheader:{_key1:"开发中"},numrangepicker:{_key1:"结束值不能小于起始值",_key2:"起始值不能大于结束值",_key3:"searchNumAttr.label + '开始'",_key4:"searchNumAttr.label + '结束'"},popdisabletreeens:{_key1:"地址栏没有获取到FlowNo",_key10:"无数据",_key2:"请配置查询的SQL=",_key3:"关键字",_key4:"请输入关键字",_key5:"查询",_key6:"上一级",_key7:"全选",_key8:"无数据",_key9:"全选"},popgrouplist:{_key1:"缺少必要的参数， 请检查分组sql 或者 列表sql 是否为空",_key2:"请输入关键字",_key3:"搜索",_key4:"搜索分类",_key5:"分类搜索结果",_key6:"全局搜索结果"},poplist:{_key1:"请输入关键字",_key2:"全选",_key3:"查询",_key4:"请点击帮助根据说明进行配置"},poptree:{_key1:"地址栏没有获取到FlowNo",_key2:"关键字",_key3:"请输入关键字",_key4:"查询"},poptreeens:{_key1:"地址栏没有获取到FlowNo",_key10:"全选",_key11:"无数据",_key2:"请配置查询的SQL=",_key3:"关键字",_key4:"请输入关键字",_key5:"请输入关键字",_key6:"查询",_key7:"上一级",_key8:"全选",_key9:"无数据"},searchsubtable:{_key1:"当前实体没有从表，请配置"},selectbytable:{_key1:"名称",_key2:"名称",_key3:"名称",_key4:"'请输入' + sInfo.title",_key5:"查询",_key6:"重置"}},sys:{listgpe:{_key1:"系统模块名称",_key10:"无需输入",_key11:"无需输入",_key12:"输入相应参数",_key13:"选择枚举",_key14:"输入:",_key15:"输入:",_key16:"输入:",_key17:"输入:",_key18:"输入:",_key19:"输入:",_key2:"子模块名称",_key20:"输入:",_key21:"保存成功",_key22:"测试成功",_key23:"无需输入",_key24:"输入:",_key25:"输入:",_key26:"输入:",_key27:"输入:",_key28:"输入:",_key29:"无需输入",_key3:"用例描述(测试项)",_key30:"保存成功",_key31:"测试成功",_key4:"前置条件",_key5:"操作步骤",_key6:"输入数据说明",_key7:"预期输出",_key8:"测试结果",_key9:"无需输入"}},tabwrapper:{_key1:"未能加载页面，请检查配置，支持组件及iframe"},tree:{_key1:"缺少参数 [ EnName ]",_key10:"升级",_key11:"删除",_key12:"当前节点有子节点，确认删除吗？",_key13:"确定删除吗？",_key14:"新建同级",_key15:"新建下级",_key16:"降级",_key17:"升级",_key18:"属性",_key19:"当前节点有子节点，不可删除",_key2:"没有数据",_key20:"删除节点失败",_key21:"删除成功",_key22:"请选择删除项",_key23:"提示",_key24:"确定删除选择项吗？",_key25:"删除成功",_key26:"新节点",_key27:"新增节点成功",_key28:"当前节点没有兄弟节点，不可降级",_key29:"降级成功",_key3:"新节点",_key30:"当前节点已经是根节点，不可升级",_key31:"升级成功",_key32:"操作",_key33:"保存成功",_key34:"请选择",_key35:"新建同级",_key36:"新建下级",_key37:"降级",_key38:"升级",_key39:"属性",_key4:"新增",_key40:"确定删除吗",_key41:"确认",_key42:"取消",_key43:"新增",_key44:"保存",_key45:"操作",_key46:"新建同级",_key47:"新建下级",_key48:"降级",_key49:"升级",_key5:"保存",_key50:"属性",_key51:"删除",_key6:"删除",_key7:"新建同级",_key8:"新建下级",_key9:"降级"},treedict:{_key1:"编号",_key10:"已经是最后一条了",_key11:"已经是最后一条了",_key12:"名称不能为空",_key13:"保存成功",_key14:"有子级不能删除",_key15:"删除成功",_key16:"确定删除吗?",_key17:"名称",_key18:"顺序",_key19:"操作",_key2:"名称",_key20:"操作",_key21:"编辑",_key22:"新建同级",_key23:"新建下级",_key24:"上移",_key25:"下移",_key26:"删除",_key3:"父节点",_key4:"顺序",_key5:"操作",_key6:"缺少参数 [ EnName ]",_key7:"错误:",_key8:",请检查拼写是否正确?",_key9:"已经是第一条了"},treeens:{_key1:"新增",_key10:"无权限",_key11:"编辑",_key12:"删除",_key13:"无",_key14:"无",_key15:"无",_key16:"无",_key17:"双击行",_key18:"您没有操作权限",_key19:"正常",_key2:"新建",_key20:"禁止",_key21:"表格附件：",_key22:"查看附件",_key23:"排序",_key24:"设置",_key25:"实体编辑",_key26:"设置",_key27:"双击行",_key28:"拖动功能初始化失败",_key29:"关键字",_key3:"删除",_key30:"搜索",_key31:"密度",_key32:"expandCondition ? '隐藏条件' : '显示条件'",_key33:"目录",_key34:"默认",_key35:"紧凑",_key4:"操作失败",_key5:"操作失败",_key6:"调整父级",_key7:"双击行",_key8:"获取实体失败",_key9:"运行"},treenode:{_key1:"启用",_key2:"禁用",_key3:"启用",_key4:"禁用"},uientity:{classfactoryofdatabank:{_key1:"DBank-GetEn 没有找到文件:"},classfactoryofdatav:{_key1:"DataV-GetEn 没有找到文件:"},classfactoryofgrouppageedit:{_key1:"GPE-GetEn没有找到文件:"},classfactoryofgrouppagenew:{_key1:"GPN-GetEn 没有找到文件:"},classfactoryofpagebasetreeens:{_key1:"TreeEns-GetEn 没有找到文件:"},classfactoryofpanelgroup:{_key1:"GetEn没有判断的类名PanelGroup :"},classfactoryofrpt2d:{_key1:"Rpt2D-GetEn 没有找到文件:"},classfactoryofrpt3d:{_key1:"Rpt3D-GetEn 没有找到文件:"},classfactoryoftabs:{_key1:"Tabs-GetEn 没有找到文件:"},classfactoryofwaiguaentity:{_key1:"WGEntity-GetEn 没有找到文件:"},classfactoryofwaiguaflow:{_key1:"WaiGuaFlow-GetEn 没有找到文件:"},edit:{_key1:"开发中"},functoolbar:{_key1:"请设置延期发送的时间",_key2:"请选择下一个节点的接收人",_key3:"新增",_key4:"新建",_key5:"删除",_key6:"延期发送",_key7:"延期发送"},gpe_entity:{_key1:"编辑属性"},grouppageedit:{_key1:"]- AtPara - 没有[",_key10:"操作成功",_key11:"操作成功",_key12:"singleValue - 参数不能为空.",_key13:"参数不能为空.",_key14:"操作成功",_key15:"缺少必要参数PKVal=[",_key16:"实体[",_key17:"] 缺少实体 Entity",_key18:"实体[",_key19:"] Row 缺少字段 ",_key2:"]字段",_key20:"保存",_key21:"切换规则",_key22:"保存",_key23:"仅支持文本，数字，日期",_key24:"帮助文档",_key3:"]的实体[",_key4:" - Row中 -  缺少[",_key5:"]字段",_key6:"实体下拉框类型中，page->Tag1必须是Entities子类",_key7:`  #### 表单字段
`,_key8:"没有选中的Page",_key9:"无法获取 [ HisEntity ] , 请检查"},grouppagenew:{_key1:"加载中...",_key10:"加载分类...",_key11:"加载中...",_key12:"请选择",_key13:"请填写文件夹名称",_key14:"创建成功",_key15:"返回创建页",_key16:"currentPage.Tag3 || '请选择'",_key17:"数据源",_key18:"简拼",_key19:"全拼",_key2:"选择的页面配置不存在，请联系管理员。",_key20:"简拼",_key21:"全拼",_key22:"点击上传",_key23:"点击上传文件夹",_key24:"再次创建",_key25:"关闭",_key26:"当前步骤无帮助文档。",_key3:"操作失败",_key4:"保存中，请稍候...",_key5:"类型",_key6:"加载中...",_key7:"初始化页面配置...",_key8:"缺少必要的参数 EnName",_key9:"初始化后未能获取到 Groups 或 SubPages"},showhelp:{_key1:"显示帮助",_key2:"请扫码进行提问",_key3:"扫码提问"}}},feforward:{_key1:"未指定页面行为",_key2:"未提供凭证",_key3:"获取用户信息失败，请检查token",_key4:"正在加载，请稍侯......"},flowerror:{_key1:"错误提示",_key2:"关闭"},flowwarning:{_key1:"警告提示",_key2:"关闭"},frm:{_key1:"GenerWorkNode获取失败:",_key2:"绑定多表单模式的流程设计模式需要跳转到MyFlowTree页面解析",_key3:"互联网的流程设计模式还未解析"},frmvsto:{_key1:"查看表单",_key10:"下载VSTO安装程序",_key11:"下载VSTO安装程序",_key2:"请先填写表单",_key3:":该表单没有填写，您无法预览.",_key4:"附件预览",_key5:"处理表单",_key6:"安装插件",_key7:"KKFile预览表单",_key8:"查看经典表单",_key9:"该需要下载后安装"},generlist:{classfactoryofgenerlist:{_key1:"GL-GetEn: 没有找到文件路径",_key2:"ClassFactoryOfGenerList没有判断的类名:"},gl_authorlist:{_key1:"授权人列表",_key10:"全部流程",_key11:"全部流程",_key12:"指定流程",_key13:"指定流程+部门",_key14:"批处理",_key2:"授权人账号",_key3:"授权人名称",_key4:"授权方式",_key5:"授权到日期",_key6:"流程名称",_key7:"记录日期",_key8:"无",_key9:"无"},gl_authorlistmy:{_key1:"我的授权",_key10:"指定流程",_key11:"取消",_key12:"不授权",_key13:"全部流程授权",_key14:"指定流程授权",_key15:"批处理",_key2:"授权给",_key3:"授权给",_key4:"授权方式",_key5:"授权到日期",_key6:"流程名称",_key7:"记录日期",_key8:"全部流程",_key9:"全部流程"},gl_authortodolist:{_key1:"授权待办",_key10:"应完成时间",_key11:"接收时间",_key12:"是否读取",_key13:"标签",_key14:"无",_key15:"{'@逾期=red'}",_key16:"{'@草稿=orange'}",_key17:"{'@新工作=green'}",_key18:"{'@挂起=yellow'}",_key19:"{'@作废=red'}",_key2:"发起日期",_key20:"{'@退回=red'}",_key21:"{'@归档=blue'}",_key22:"{'@移交=red'}",_key23:"{'@加签=gree'}",_key24:"{'@抄送=blue'}",_key25:"无",_key26:"无",_key27:"无",_key28:"无",_key3:"工作ID",_key4:"标题",_key5:"发起人",_key6:"停留节点",_key7:"流程",_key8:"发起时间",_key9:"发送人"},gl_batch:{_key1:"批处理",_key2:"流程",_key3:"节点名称",_key4:"节点ID",_key5:"规则",_key6:"待办数"},gl_batchworkcheckmodel:{_key1:"批处理",_key10:"审核意见",_key11:"无",_key12:"无",_key13:"审核意见",_key2:"发送,退回",_key3:"标题",_key4:"节点ID",_key5:"节点名称",_key6:"规则",_key7:"发起人",_key8:"接收日期",_key9:"待办数量"},gl_cc:{_key1:"工作ID",_key2:"是否读取",_key3:"{'@新工作=green'}",_key4:"{'@归档=blue'}",_key5:"{'@其他=yellow'}",_key6:"节点[",_key7:"]已经删除,打开开始节点的流程信息",_key8:"批处理",_key9:"未实现"},gl_complete:{_key1:"工作ID",_key10:"{'@归档=blue'}",_key11:"{'@移交=red'}",_key12:"{'@加签=green'}",_key13:"{'@抄送=blue'}",_key14:"无",_key15:"无",_key16:"节点[",_key17:"]已经删除,打开开始节点的流程信息",_key2:"节点ID",_key3:"无",_key4:"{'@逾期=red'}",_key5:"{'@草稿=orange'}",_key6:"{'@新工作=green'}",_key7:"{'@挂起=yellow'}",_key8:"{'@废=red'}",_key9:"{'@退回=red'}"},gl_draft:{_key1:"草稿",_key2:"保存日期",_key3:"工作ID",_key4:"标题",_key5:"编写时间",_key6:"流程"},gl_fix:{_key1:"我的冻结流程",_key10:"{'@逾期=red'}",_key2:"发起日期",_key3:"工作ID",_key4:"标题",_key5:"发起人",_key6:"停留节点",_key7:"流程",_key8:"发起时间",_key9:"应完成时间"},gl_flowrpt:{_key1:"分流程查询",_key2:"名称",_key3:"编号",_key4:"说明",_key5:"目录",_key6:"操作",_key7:"没有解析:"},gl_flowtester:{_key1:"测试容器-选择发起人",_key10:"测试参数",_key11:"设置流程发起人",_key12:"请输入测试人员的帐号，多个人员用逗号分开",_key13:`	
 比如:zhangsan,lisi`,_key14:`	
 帐号就是登录该系统的编号，如果输入的帐号没有发起该流程的权限，系统就会提示错误。`,_key15:"更多发起人",_key16:"检查流程",_key17:"PC发起",_key18:"Mobile发起",_key19:"PC发起",_key2:"设置流程发起人,更多发起人,测试参数",_key20:"Mobile发起",_key3:"人员账号",_key4:"人员名称",_key5:"所在部门",_key6:"PC发起,Mobile发起",_key7:`
  #### 帮助
   - 当前的列表是可以发起当前流程的人员.
   - 一个流程被哪些人能发起在开始节点的接受人规则设置.
   - 选择一个人员,就可以以他的身份登录,并进入测试容器发起流程.
   - 当您选择一个发起人发起流程后，系统就会把该人员记录下来下次登录仅仅显示当前处理人.
   #### 其它功能
   - 设置流程发起人:如果人员太多就可以设置一个指定的发起人发起该流程.
   - 更多发起人:全部可以发起流程人员.
   - 检查流程:自动修复数据表结构,检查流程设计错误.
   `,_key8:"PC发起",_key9:"返回流程设计器"},gl_focus:{_key1:"我的关注(收藏)",_key10:"接收时间",_key11:"无",_key12:"{'@逾期=red'}",_key13:"{'@草稿=orange'}",_key14:"{'@新工作=green'}",_key15:"{'@挂起=yellow'}",_key16:"{'@作废=red'}",_key17:"{'@退回=red'}",_key18:"{'@归档=blue'}",_key19:"{'@移交=red'}",_key2:"保存日期",_key20:"{'@加签=green'}",_key21:"{'@抄送=blue'}",_key22:"节点[",_key23:"]已经删除,打开开始节点的流程信息",_key3:"工作ID",_key4:"标题",_key5:"流程",_key6:"发起人",_key7:"发起时间",_key8:"发送人",_key9:"停留节点"},gl_futuretodolist:{_key1:"未来待办",_key10:"应完成时间",_key11:"接收时间",_key12:"是否读取",_key13:"标签",_key14:"空白",_key15:"草稿",_key16:"新工作",_key17:"<font color=red>退回</font>",_key18:"<font color=blue>归档</font>",_key19:"<font color=red>移交</font>",_key2:"发起日期",_key20:"<font color=red>加签</font>",_key3:"工作ID",_key4:"标题",_key5:"发起人",_key6:"停留节点",_key7:"流程",_key8:"发起时间",_key9:"发送人"},gl_gitee:{_key1:"请支持我们Star",_key2:"点star后重新检测",_key3:"编号",_key4:"名称",_key5:"点star后重新检测"},gl_huiqianlist:{_key1:"会签主持人列表",_key10:"工作ID",_key11:"标题",_key12:"发起人",_key13:"流程",_key14:"停留节点",_key15:"发起时间",_key16:"耗时",_key17:"当前处理人",_key18:"m分",_key19:"H时m分",_key2:"发起日期",_key20:"D天H时m分",_key21:"节点[",_key22:"]已经删除,打开开始节点的流程信息",_key3:"会签主持人列表",_key4:"帮助",_key5:"工作ID",_key6:"标题",_key7:"发起人",_key8:"发起日期",_key9:"停留节点"},gl_hunguplist:{_key1:"挂起",_key10:"挂起人员",_key11:"挂起方式",_key12:"发送人",_key13:"状态",_key14:"永久挂起",_key15:"申请中",_key16:"申请通过,挂起",_key17:"申请驳回",_key18:"待审批",_key19:"同意,不同意",_key2:"发起日期",_key20:"同意",_key21:"不同意",_key22:"您确定要同意吗?",_key23:"输入要拒绝的原因？",_key3:"工作ID",_key4:"标题",_key5:"流程",_key6:"发起日期",_key7:"节点ID",_key8:"停留节点",_key9:"挂起时间"},gl_linkrefflow:{_key1:"关联流程单据",_key10:"保存",_key2:"关联流程单据",_key3:"保存",_key4:"主键",_key5:"标题",_key6:"停留节点",_key7:"发起日期",_key8:"节点[",_key9:"]已经删除,打开开始节点的流程信息"},gl_recentstart:{_key1:"我发起的",_key10:"Copy发起",_key11:"{'@逾期=red'}",_key12:"@空白",_key13:"{'@草稿=orange'}",_key14:"{'@新工作=green'}",_key15:"{'@挂起=yellow'}",_key16:"{'@删除=red'}",_key17:"{'@退回=red'}",_key18:"{'@归档=blue'}",_key19:"{'@移交=red'}",_key2:"发起日期",_key20:"{'@加签=red'}",_key21:"节点[",_key22:"]已经删除,打开开始节点的流程信息",_key23:"Copy发起",_key3:"工作ID",_key4:"标题",_key5:"流程",_key6:"停留节点",_key7:"当前处理人",_key8:"发起时间",_key9:"标签"},gl_recentwork:{_key1:"工作ID",_key10:"m分",_key11:"H时m分",_key12:"D天H时m分",_key13:"节点[",_key14:"]已经删除,打开开始节点的流程信息",_key15:"批处理",_key16:"没有处理功能",_key2:"{'@草稿=orange'}",_key3:"{'@新工作=green'}",_key4:"{'@归档=blue'}",_key5:"{'@挂起=yellow'}",_key6:"{'@退回=red'}",_key7:"{'@移交=red'}",_key8:"{'@作废=red'}",_key9:"{'@加签=red'}"},gl_returnworks:{_key1:"退回常用短语",_key10:"该字段不可修改与删除.",_key2:"常用短语",_key3:"编辑,删除",_key4:"编辑",_key5:"其他",_key6:"该字段不可修改.",_key7:"输入要拒绝的原因？",_key8:"删除",_key9:"其他"},gl_runing:{_key1:"工作ID",_key10:"{'@挂起=yellow'}",_key11:"{'@作废=red'}",_key12:"{'@退回=red'}",_key13:"{'@归档=blue'}",_key14:"{'@移交=red'}",_key15:"{'@加签=green'}",_key16:"m分",_key17:"H时m分",_key18:"D天H时m分",_key19:"节点[",_key2:"发起人",_key20:"]已经删除,打开开始节点的流程信息",_key21:"在途：我参与的工作，但是这个流程没有结束，我可以执行催办与撤销操作。",_key22:"节点[",_key23:"]已经删除,打开开始节点的流程信息",_key3:"发起日期",_key4:"停留节点",_key5:"工作ID",_key6:"无",_key7:"{'@逾期=red'}",_key8:"{'@草稿=orange'}",_key9:"{'@新工作=green'}"},gl_searchadvemp:{_key1:"高级人员查询",_key2:"编号",_key3:"名称",_key4:"说明",_key5:"目录",_key6:"没有解析:"},gl_selectgwf:{_key1:"切换测试实例",_key2:"标题",_key3:"停留节点",_key4:"当前处理人",_key5:"发起日期",_key6:"最后处理日期"},gl_start:{_key1:"说明",_key2:"目录",_key3:"没有解析:"},gl_startearyer:{_key1:"最近发起",_key10:"发起日期",_key11:"当前处理人",_key12:"目录",_key13:"操作",_key14:"启动流程,近期发起,近期参与,报表",_key2:"发起日期",_key3:"工作ID",_key4:"标题",_key5:"编号",_key6:"发起人",_key7:"流程",_key8:"停留节点",_key9:"发起人部门"},gl_system:{_key1:"编号",_key2:"名称",_key3:"图标",_key4:"err@您好:",_key5:",非管理员用户不能查看.",_key6:"业务流程",_key7:"排序",_key8:"刷新菜单显示"},gl_taskpoolapply:{_key1:"我申请下来的任务",_key10:"应完成时间",_key11:"接收时间",_key12:"是否读取",_key13:"标签",_key14:"无",_key15:"{'@逾期=red'}",_key16:"{'@草稿=orange'}",_key17:"{'@新工作=green'}",_key18:"{'@挂起=yellow'}",_key19:"{'@作废=red'}",_key2:"发起日期",_key20:"{'@退回=red'}",_key21:"{'@归档=blue'}",_key22:"{'@移交=red'}",_key23:"{'@加签=green'}",_key24:"{'@抄送=blue'}",_key25:"无",_key26:"无",_key27:"无",_key28:"无",_key29:"放入任务池",_key3:"工作ID",_key30:"放入任务池",_key31:"您确定要把该任务放入任务池吗？",_key4:"标题",_key5:"发起人",_key6:"停留节点",_key7:"流程",_key8:"发起时间",_key9:"发送人"},gl_taskpoolsharing:{_key1:"共享任务",_key10:"应完成时间",_key11:"接收时间",_key12:"是否读取",_key13:"标签",_key14:"无",_key15:"{'@逾期=red'}",_key16:"{'@草稿=orange'}",_key17:"{'@新工作=green'}",_key18:"{'@挂起=yellow'}",_key19:"{'@作废=red'}",_key2:"发起日期",_key20:"{'@退回=red'}",_key21:"{'@归档=blue'}",_key22:"{'@移交=red'}",_key23:"{'@加签=green'}",_key24:"{'@抄送=blue'}",_key25:"无",_key26:"无",_key27:"无",_key28:"无",_key29:"您确定要申请下来该任务吗？",_key3:"工作ID",_key30:"批处理",_key31:"未实现的按钮功能:",_key4:"标题",_key5:"发起人",_key6:"停留节点",_key7:"流程",_key8:"发起时间",_key9:"发送人"},gl_timeout:{_key1:"超时工作",_key10:"是否读取",_key11:"标签",_key12:"{'@逾期=red'}",_key13:"@空白",_key14:"{'@草稿=orange'}",_key15:"{'@新工作=green'}",_key16:"{'@退回=red'}",_key17:"{'@归档=blue'}",_key18:"{'@移交=red'}",_key19:"{'@加签=red'}",_key2:"发起日期",_key20:"批处理",_key3:"工作ID",_key4:"标题",_key5:"发起人",_key6:"停留节点",_key7:"流程",_key8:"发起时间",_key9:"应完成时间"},gl_todolist:{_key1:"工作ID",_key10:"{'@草稿=orange'}",_key11:"{'@新工作=green'}",_key12:"{'@挂起=yellow'}",_key13:"{'@废=red'}",_key14:"{'@退回=red'}",_key15:"{'@归档=blue'}",_key16:"{'@移交=red'}",_key17:"{'@加签=green'}",_key18:"{'@抄送=blue'}",_key19:"无",_key2:"发起人",_key20:"无",_key21:"无",_key22:"无",_key23:"批处理",_key24:"/#/CCMobile/GenerList?EnName=GL_Batch&Title=批处理",_key3:"发起日期",_key4:"标签",_key5:"工作ID",_key6:"节点ID",_key7:"是否读取",_key8:"无",_key9:"{'@逾期=red'}"},gl_todolistconfirmfalse:{_key1:"未确认待办",_key10:"发起人",_key11:"标签",_key12:"发起日期",_key13:"节点ID",_key14:"停留节点",_key15:"流程",_key16:"发送人",_key17:"应完成日期",_key18:"接收时间",_key19:"是否读取",_key2:"发起日期",_key20:"无",_key21:"{'@逾期=red'}",_key22:"{'@草稿=orange'}",_key23:"{'@新工作=green'}",_key24:"{'@挂起=yellow'}",_key25:"{'@作废=red'}",_key26:"{'@退回=red'}",_key27:"{'@归档=blue'}",_key28:"{'@移交=red'}",_key29:"{'@加签=gree'}",_key3:"工作ID",_key30:"{'@抄送=blue'}",_key31:"无",_key32:"无",_key33:"无",_key34:"无",_key4:"标题",_key5:"发起人",_key6:"发起日期",_key7:"标签",_key8:"工作ID",_key9:"标题"},gl_todolistconfirmtrue:{_key1:"确认待办",_key10:"发起人",_key11:"标签",_key12:"发起日期",_key13:"节点ID",_key14:"停留节点",_key15:"流程",_key16:"发送人",_key17:"应完成日期",_key18:"接收时间",_key19:"是否读取",_key2:"发起日期",_key20:"无",_key21:"{'@逾期=red'}",_key22:"{'@草稿=orange'}",_key23:"{'@新工作=green'}",_key24:"{'@挂起=yellow'}",_key25:"{'@作废=red'}",_key26:"{'@退回=red'}",_key27:"{'@归档=blue'}",_key28:"{'@移交=red'}",_key29:"{'@加签=gree'}",_key3:"工作ID",_key30:"{'@抄送=blue'}",_key31:"无",_key32:"无",_key33:"无",_key34:"无",_key4:"标题",_key5:"发起人",_key6:"发起日期",_key7:"标签",_key8:"工作ID",_key9:"标题"},gl_tsclassdemo:{_key1:"实体Demo",_key10:"主从表",_key11:"主从表(简历、荣誉、家庭关系)、一对多关系（选修科目）.",_key12:"业务逻辑",_key13:"业务逻辑",_key14:"级联、数值计算、输入校验、Pop返回值、自动填充、文本框快速录入。",_key15:"连接",_key16:"连接",_key17:"超链接、字段连接、左侧功能连接。",_key18:"流程组件",_key19:"流程组件",_key2:"编号",_key20:"发起多次业务流程、宿主流程、流程发起纪录列表。评论组件、日志组件、打印组件。",_key21:"外挂",_key22:"外挂",_key23:"对卡片实现增加按钮、响应按钮事件等操作。",_key24:"方法执行",_key25:"方法执行",_key26:"执行无参数方法（注销学籍）、有参数方法（调班）。",_key27:"主从表控件联动",_key28:"主从表控件联动",_key29:"主从表控件联动，如主表更新科目1名称，从表自动更新列名，从表更新成绩，主表也将汇总",_key3:"名称",_key30:"列表,单记录",_key31:"列表",_key32:"单记录",_key33:"未知事件:",_key4:"类名",_key5:"内容描述",_key6:"参数字段",_key7:"基本元素",_key8:"表单基本元素：文本、数值、枚举、外键、附件.",_key9:"主从表"},gl_workcheckworks:{_key1:"审核常用短语",_key2:"常用短语",_key3:"编辑,删除",_key4:"编辑",_key5:"请输入常用的短语",_key6:"删除"},gl_workerlist:{_key1:"切换用户",_key10:"是否读取",_key11:"是否读取",_key12:"是否可用",_key13:`
  #### 帮助
   - 当前的列表是可以发起当前流程的人员.
   - 一个流程被哪些人能发起在开始节点的接受人规则设置.
   - 选择一个人员,就可以以他的身份登录,并进入测试容器发起流程.
   - 当您选择一个发起人发起流程后，系统就会把该人员记录下来下次登录仅仅显示当前处理人.
   #### 其它功能
   - 设置流程发起人:如果人员太多就可以设置一个指定的发起人发起该流程.
   - 更多发起人:全部可以发起流程人员.
   - 检查流程:自动修复数据表结构,检查流程设计错误.
   `,_key14:"返回流程设计器",_key15:"设置流程发起人",_key16:"请输入测试人员的帐号，多个人员用逗号分开",_key17:`	
 比如:zhangsan,lisi`,_key18:`	
 帐号就是登录该系统的编号，如果输入的帐号没有发起该流程的权限，系统就会提示错误。`,_key19:"更多发起人",_key2:"人员账号",_key20:"检查流程",_key3:"人员账号",_key4:"人员名称",_key5:"节点ID",_key6:"节点名称",_key7:"是否通过",_key8:"应完成日期",_key9:"记录时间(接受工作日期)"}},gpn_startflowbyimpexcel:{_key1:"导入Excel发起流程",_key2:"选择方式",_key3:"上传Excel文件",_key4:"请上传符合格式的Excel文件.",_key5:"选择数据",_key6:`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `,_key7:`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `},message:{message:{_key1:"确认要删除吗?",_key2:"新工作",_key3:"会签邀请",_key4:"退回"}},myccgener:{_key1:"GenerWorkNode获取失败:",_key2:"保存成功",_key3:"绑定多表单模式的流程设计模式需要跳转到MyFlowTree页面解析",_key4:"互联网的流程设计模式还未解析"},myccselfform:{_key1:"嵌入式表单没有配置路径",_key2:"没有获取到传入到WF_GenerWorkFlow中字段AtPara包含的FrmUrl的值",_key3:"嵌入式表单必须配置完整路径，以http(s):// 开头",_key4:"小纸条",_key5:"消息",_key6:"业务信息",_key7:"审核信息",_key8:"业务信息",_key9:"审核信息"},mycctree:{_key1:"小纸条",_key2:"消息",_key3:"保存失败",_key4:"保存失败",_key5:"保存成功"},myfldealthread:{_key1:"退回节点",_key10:"处理人",_key11:"状态",_key12:"应完成日期",_key13:"实际完成日期",_key14:"操作",_key15:"该退回的子线程已经取消,不能再发送",_key16:"请输入要传达的信息,可以为空.",_key17:"您确定要终止该子线程吗?",_key18:"打开表单",_key19:"退回当前节点的子线程",_key2:"退回人",_key20:"可以发起子线程的节点",_key21:"运行中的子线程",_key22:"发送",_key23:"终止",_key24:"增加子线程",_key25:"终止",_key26:"已完成",_key27:"未读",_key28:"已读,未处理",_key29:"无",_key3:"日期",_key30:"表单",_key4:"退回原因",_key5:"操作",_key6:"节点编号",_key7:"节点名称",_key8:"操作",_key9:"节点"},myflowentityts:{_key1:"小纸条",_key2:"消息"},myflowgener:{_key1:"GenerWorkNode获取失败:",_key2:"保存成功",_key3:"绑定多表单模式的流程设计模式需要跳转到MyFlowTree页面解析",_key4:"互联网的流程设计模式还未解析",_key5:"小纸条",_key6:"消息提示",_key7:"关闭"},myflowselfform:{_key1:"嵌入式表单没有配置路径",_key10:"审核信息",_key2:"没有获取到传入到WF_GenerWorkFlow中字段AtPara包含的FrmUrl的值",_key3:"嵌入式表单必须配置完整路径，以http(s):// 开头",_key4:"当前表单配置为内部vue文件表单，但在节点属性中错误配置了等待iframe消息，请修改配置",_key5:"请填写审核信息",_key6:"内部vue组件没有实现Save方法",_key7:"小纸条",_key8:"消息",_key9:"业务信息"},myflowtree:{_key1:"保存失败",_key2:"小纸条",_key3:"消息",_key4:"保存失败",_key5:"保存失败",_key6:"保存成功"},myfrm:{_key1:"GenerWorkNode获取失败:",_key2:"绑定多表单模式的流程设计模式需要跳转到MyFlowTree页面解析",_key3:"互联网的流程设计模式还未解析"},myviewgener:{_key1:"GenerWorkNode获取失败:",_key2:"保存成功",_key3:"绑定多表单模式的流程设计模式需要跳转到MyFlowTree页面解析",_key4:"互联网的流程设计模式还未解析",_key5:"小纸条",_key6:"消息"},port:{_key1:"没有获取到Token值",_key2:"正在加载，请稍侯......"},rpt:{contrastdtl:{_key1:"新工作",_key2:"归档",_key3:"退回",_key4:"草稿",_key5:"移交",_key6:"加签",_key7:"空白"},groupflow:{_key1:"我参与的",_key10:"导出",_key11:"发起",_key12:"查询",_key13:"导出",_key14:"至少选择一项分组项目",_key15:"至少选择一项分析条件",_key16:"序",_key17:"(合计)",_key18:"(平均)",_key19:"操作",_key2:"我发起的",_key20:":查看详情",_key21:"请输入",_key22:"请选择范围",_key23:"请选择状态",_key24:"选择范围",_key25:"分组条件",_key26:"分析项目",_key27:"图表",_key28:"[`发起日期从`, `到`]",_key29:"分析",_key3:"全部范围",_key30:"图表",_key31:"分组数据",_key32:"查看",_key33:"汇总",_key34:"柱状图",_key35:"柱状图",_key36:"饼图",_key37:"饼状图",_key38:"折线图",_key39:"折线图",_key4:"进行中",_key5:"已完成",_key6:"其他",_key7:"全部状态",_key8:"发起",_key9:"查询"},rptflow:{_key1:"我参与的",_key10:"发起",_key11:"查询",_key12:"导出",_key13:"维度3的值为空,维度2和维度3不能替换",_key14:"操作提示:该表单不存在分组内容,不可以做报表分析.",_key15:"操作提示:该表单存在一个分组内容,不可以做报表分析.",_key16:"无",_key17:"操作提示:该表单不存在分析数据,不可以做报表分析.",_key18:"系统设置错误:缺少分析条件,请检查表单中是否含有可见的数值型字段",_key19:"系统设置错误:请至少选择一个分析条件,",_key2:"我发起的",_key20:"请选择三个不同维度分析",_key21:"请选择两个不同维度分析",_key22:"序",_key23:"请输入",_key24:"请选择范围",_key25:"请选择状态",_key26:"选择范围",_key27:"分组内容",_key28:"分析数据",_key29:"分析方式",_key3:"全部范围",_key30:"[`发起日期从`, `到`]",_key31:"分析",_key32:"求平均",_key33:"求和",_key34:"查看",_key35:"汇总",_key4:"进行中",_key5:"已完成",_key6:"全部状态",_key7:"发起",_key8:"查询",_key9:"导出"},searchflow:{_key1:"我参与的",_key10:"空白",_key11:"草稿",_key12:"新工作",_key13:"归档",_key14:"挂起",_key15:"退回",_key16:"移交",_key17:"删除",_key18:"加签",_key19:"空白",_key2:"我发起的",_key20:"请选择您需要打包下载的内容.",_key21:"流程二开",_key22:"全部",_key23:"全部",_key24:"请输入",_key25:"选择范围",_key26:"选择状态",_key27:"'请选择' + condition.label",_key28:"[`发起日期从`, `到`]",_key29:"查询",_key3:"全部范围",_key30:"分析",_key31:"发起流程",_key32:"设计",_key33:"列表设置",_key34:"流程设计",_key35:"更多",_key4:"新工作",_key5:"归档",_key6:"其他",_key7:"全部状态",_key8:"打包下载",_key9:"导出"}},sso:{_key1:"登录成功",_key2:",请重新登录"},toolbar:{_key1:"节点编号",_key10:"确定/完成",_key100:"无",_key101:"请输入作废流程的原因.",_key102:"作废成功",_key103:"请输入冻结原因",_key104:"该工作因为xxx原因，需要冻结.",_key105:"请输入解除冻结原因",_key106:"该工作因为xxx原因，需要解除冻结.",_key107:"任务分配",_key108:"保存成功",_key109:"嵌入式表单返回值格式不正确",_key11:"确定完成",_key110:"嵌入式表单未能正确保存，请检查嵌入式的页面中是否存在Save函数。",_key111:"删除后流程实例不可恢复,你确定要彻底删除流程吗?",_key112:"您确定要冻结流程吗？",_key113:"您确定要解除冻结流程吗？",_key114:"您确定要结束当前流程吗?",_key115:"您确定要作废当前流程吗?",_key116:"'预置处理人'",_key117:"指定特定的处理人处理",_key118:"撤销本次发送",_key119:"关闭",_key12:"请为节点设置预置处理人",_key120:"关闭",_key121:"在线打印与预览",_key122:"点击这里",_key123:"进行下载或在线预览",_key124:"关闭窗口",_key125:"zip在线打印与预览",_key126:"点击这里",_key127:"进行打包下载",_key128:"关闭窗口",_key129:"单据打印",_key13:"当前节点还需要为那些节点设置预置处理人",_key130:"点击这里",_key131:"进行单据下载",_key132:"关闭窗口",_key133:"天",_key134:"小时",_key135:"分钟",_key136:"延期发送",_key137:"关闭",_key138:"确定",_key139:"拒绝",_key14:"预置处理人",_key140:"同意",_key15:"预置处理人",_key16:"AI辅助审批",_key17:"请输入内容...",_key18:"确定",_key19:"请输入辅助审批的信息",_key2:"节点名称",_key20:"预置处理人",_key21:"退回",_key22:"退回",_key23:"回滚",_key24:"流转自定义",_key25:"调整未来处理人",_key26:"挂起",_key27:"子线程",_key28:"移交",_key29:"开发中...",_key3:"处理人",_key30:"轨迹",_key31:"节点时限",_key32:"先加签再发送",_key33:"加主持人",_key34:"抄送",_key35:"抄送/分享",_key36:"重要性",_key37:"二维码扫描",_key38:"评论",_key39:"备注",_key4:"下载公文正文(word)",_key40:"公文版本",_key41:"公文文件不存在",_key42:"确认",_key43:"取消确认",_key44:"未确认",_key45:"取消确认",_key46:"确认",_key47:"未找到zip文件, 原始数据为:",_key48:"打印",_key49:"打印",_key5:"下载公文正文Word",_key50:"打印",_key51:"打印",_key52:"打印单据",_key53:"其他类型还未解析",_key54:"选择下一个节点及下一个节点接受人",_key55:"关注",_key56:"取消关注",_key57:"关注",_key58:"您只有一个部门[",_key59:"],不需要切换部门",_key6:"下载公文正文(pdf)",_key60:"切换部门",_key61:"父流程表单",_key62:"没有配置超链接的URL路径",_key63:"查看表单",_key64:"请输入要传达的信息,可以为空.",_key65:"调用三方表单方法错误",_key66:"没有找到对应的流程按钮 - ",_key67:"帮助指引",_key68:"帮助指引",_key69:"公文文件不存在",_key7:"下载公文正文PDF",_key70:"公文模版",_key71:"流程已经结束",_key72:"请输入要传达的信息,可以为空.",_key73:"该节点启用了流程流转自定义，但是没有设置流程流转的方向，请点击流转自定义按钮进行设置",_key74:"请选择到达的节点",_key75:"请选择到达的节点",_key76:"设置延期发送",_key77:"设置延期发送",_key78:"消息",_key79:"请选择到达的下一个节点",_key8:"加签（主持人模式）",_key80:"请选择下一个节点的接收人",_key81:"消息",_key82:"请设置延期发送的时间",_key83:"消息",_key84:",节点未设置人员.",_key85:"节点[",_key86:"]未预设置处理人;",_key87:"先会签后发送",_key88:"选择接受人(到达节点:",_key89:"先会签后发送",_key9:"加签主持人",_key90:"选择接受人(到达节点:",_key91:"先会签后发送",_key92:"选择接受人",_key93:"先会签后发送",_key94:"选择接受人",_key95:"先会签后发送",_key96:"选择接受人",_key97:"先会签后发送",_key98:"删除流程",_key99:"请输入删除流程的原因."},tsclass:{admin:{flowadm:{_key1:"流程模版",_key10:"独立启动？",_key11:"开发模式",_key12:"{'@0=专业模式@1=极简模式@2=累加模式@3=绑定单表单@4=绑定多表单@5=SDK表单@6=嵌入式表单@7=物联网流程'}",_key13:"草稿规则",_key14:"{'@0=无(不设草稿)@1=保存到待办@2=保存到草稿箱'}",_key15:"创建时间",_key16:"组织编号",_key17:"您不能删除",_key2:"编号",_key3:"类别",_key4:"组织编号",_key5:"名称",_key6:"单号格式",_key7:"事件实体",_key8:"存储表",_key9:"标题生成规则"},flowsort:{_key1:"流程目录",_key10:"目录类型",_key11:"{'@0=目录@1=系统'}",_key12:"移动端颜色类型",_key13:"{'@0=蓝色@1=橙色@2=绿色'}",_key14:"系统信息",_key15:"系统根路径",_key16:"系统私钥",_key17:"系统公钥",_key18:"系统回调审批态的url全路径",_key19:"请求模式",_key2:"编号",_key20:"数据格式",_key21:"{'@0=From格式@1=JSON格式'}",_key22:"最大回调次数",_key23:"参数格式",_key24:"备注",_key25:"流程顺序",_key26:`
  ### 帮助
  - WebHost  该目录下的自定义表单前缀.
  - http://192.168.1.12:9090
  - 在使用sdk表单，或者嵌入模式的自定义表单的时候的前缀.
  `,_key3:"父节点No",_key4:"名称",_key5:"简称",_key6:"组织编号(0为系统组织)",_key7:"用于区分不同组织的的流程,比如:一个集团有多个子公司,每个子公司都有自己的业务流程.",_key8:"域/系统编号",_key9:"用于区分不同系统的流程,比如:一个集团有多个子系统每个子系统都有自己的流程,就需要标记那些流程是那个子系统的,比如:OA,CRM,ERP"},frmadm:{_key1:"表单属性",_key10:"表单宽度",_key11:"数据源",_key12:"目录",_key13:"表单类型",_key14:"{'@0=经典表单@3=Url表单@6=VSTOExcel表单@61=VSTOWord表单@7=实体类表单@9=WPS表单@10=章节表单'}",_key15:"表单展示方式",_key16:"{'@0=普通方式@1=页签方式'}",_key17:"图标",_key18:"业务类型",_key19:"{'@0=独立表单@1=单据@2=Dict实体@3=Tree实体@5=EntityNoName实体@100=数据源实体'}",_key2:"表单ID",_key20:"是否启用自定义js函数？",_key21:"设计者",_key22:"联系方式",_key23:"单位",_key24:"版本号",_key25:"备注",_key26:"序号",_key27:"执行成功",_key28:"执行成功",_key29:"成功执行..",_key3:"存储表",_key30:"成功执行..",_key4:"提示:",_key5:`	
1. 该表单把数据存储到那个表里.`,_key6:`	
2. 该表必须有一个int64未的OID列作为主键..`,_key7:`	
3. 如果指定了一个不存在的表,系统就会自动创建上.`,_key8:"名称",_key9:"显示列数"},frmsort:{_key1:"表单目录",_key2:"编号",_key3:"父节点No",_key4:"名称",_key5:"简称",_key6:"组织编号(0为系统组织)",_key7:"用于区分不同组织的的流程,比如:一个集团有多个子公司,每个子公司都有自己的业务流程.",_key8:"域/系统编号",_key9:"用于区分不同系统的流程,比如:一个集团有多个子系统每个子系统都有自己的流程,就需要标记那些流程是那个子系统的.比如:OA,CRM,ERP"}},ccformdemo:{_key1:"山东济南"},datav_oneflowadmin:{_key1:"管理员大屏",_key10:"节点平均工作时长(H)",_key11:"节点平均工作时长(H)",_key2:"当前需要传递过来FlowNo参数，但是没有接收到.",_key3:"我的信息",_key4:"待办",_key5:"退回",_key6:"未完成",_key7:"已完成",_key8:"待办流程分布",_key9:"待办流程分布"},datav_oneflowemp:{_key1:"流程分析",_key10:"节点平均用时",_key2:"当前需要传递过来FlowNo参数，但是没有接收到.",_key3:"我的信息",_key4:"流程待办",_key5:"流程退回",_key6:"流程未完成",_key7:"流程已完成",_key8:"待办流程分布",_key9:"待办流程分布"},flow:{_key1:"流程模版",_key10:"独立启动？",_key11:"是否计算未来处理人",_key12:"发起限制规则",_key13:"参数1",_key14:"草稿规则",_key15:"{'@0=无(不设草稿)@1=保存到待办@2=保存到草稿箱'}",_key16:"创建时间",_key17:"组织编号",_key18:"设计模式",_key19:"表单信息",_key2:"类别",_key20:"流程图标",_key21:"业务字段规则",_key22:"字段",_key23:"名称",_key24:"成功执行..",_key25:"成功执行..",_key3:"组织编号",_key4:"编号",_key5:"名称",_key6:"单号格式",_key7:"事件实体",_key8:"存储表",_key9:"标题生成规则"},flowdata:{cclist:{_key1:"抄送列表",_key10:"节点",_key11:"抄送节点ID",_key12:"抄送人",_key13:"抄送人",_key14:"抄送日期",_key15:"抄送给",_key16:"抄送给(人员名称)",_key17:"被抄送人部门",_key18:"被抄送人部门",_key19:"组织",_key2:"工作ID",_key20:"打开时间",_key21:"阅读时间",_key22:"抄送日期",_key3:"流程编号",_key4:"标题",_key5:"状态",_key6:"{'@0=未读@1=已读@2=已回复@3=删除'}",_key7:"状态",_key8:"流程",_key9:"工作节点"},generworkflowext:{_key1:"流程查询",_key10:"记录日期",_key11:"发送时间",_key12:"单据编号",_key13:"类别",_key14:"发起月份",_key15:"处理人",_key16:"时间",_key17:"实例运维",_key18:"查看工作",_key19:"彻底删除",_key2:"标题",_key20:"您确定要删除吗？包括该流程的所有数据。",_key21:"逻辑删除",_key22:"删除原因",_key23:"催办",_key24:"催办信息",_key25:"强制结束",_key26:"您确定要结束吗？",_key27:"备注",_key28:"无",_key29:"无",_key3:"发起人",_key30:"无",_key4:"发起人",_key5:"流程状态",_key6:"{'@0=运行中@1=已完成@2=其他'}",_key7:"大状态",_key8:"停留节点",_key9:"节点名称"},generworkflowmy:{_key1:"综合查询",_key10:"类别",_key11:"流程状态",_key12:"发起月份",_key13:"组织编号",_key14:"实例运维",_key15:"查看工作",_key16:"流程轨迹",_key17:"管理处理人",_key18:"移交",_key19:"要移交的人员账号多个用逗号分开",_key2:"标题",_key20:"移交原因",_key21:"增加查阅人",_key22:"要增加的人员账号多个用逗号分开",_key23:"回滚",_key24:"强制结束",_key25:"您确定要结束吗？",_key26:"备注",_key27:"逻辑删除",_key28:"删除原因",_key29:"彻底删除",_key3:"发起人",_key30:"您确定要删除吗？包括该流程的所有数据。",_key31:"高级功能",_key32:"请选择节点",_key33:"无",_key34:"无",_key35:"无",_key36:"移交",_key4:"发起人",_key5:"流程状态",_key6:"{'@0=运行中@1=已完成@2=其他'}",_key7:"当前节点",_key8:"记录日期",_key9:"单据编号"},generworkflowview:{_key1:"综合查询",_key10:"类别",_key11:"大状态",_key12:"{'@0=空白@1=草稿@2=进行中@3=已完成@4=挂起@5=退回@6=移交@7=作废@8=加签'}",_key13:"发起月份",_key14:"组织编号",_key15:"实例运维",_key16:"流程轨迹",_key17:"管理处理人",_key18:"移交",_key19:"要移交的人员账号多个用逗号分开",_key2:"标题",_key20:"移交原因",_key21:"增加查阅人",_key22:"要增加的人员账号多个用逗号分开",_key23:"回滚",_key24:"强制结束",_key25:"您确定要结束吗？",_key26:"备注",_key27:"逻辑删除",_key28:"删除原因",_key29:"彻底删除",_key3:"发起人",_key30:"您确定要删除吗？包括该流程的所有数据。",_key31:"高级功能",_key32:"请选择节点",_key33:"无",_key34:"无",_key35:"无",_key36:"移交",_key4:"发起人",_key5:"流程状态",_key6:"{'@0=运行中@1=已完成@2=其他'}",_key7:"当前节点",_key8:"记录日期",_key9:"单据编号"},gl_admingenerlist:{_key1:"管理处理人",_key10:"状态",_key11:"移除",_key12:"{'@未审批=green'}",_key13:"{'@已审批=green'}",_key14:"新增处理人",_key15:"开始节点不能增加处理人只能调整处理人",_key16:"请输入处理人的账号",_key17:"增加处理人.",_key18:"移除",_key19:"您确定要移除[",_key2:"只有审批、退回、草稿中的流程才能管理处理人,流程运行到:[",_key20:"]吗？",_key21:"未实现的按钮功能:",_key3:"],状态:[",_key4:"新增处理人",_key5:"人员账号",_key6:"人员名称",_key7:"节点编号",_key8:"节点名称",_key9:"日期"},gl_adminreback:{_key1:"回滚",_key10:"回滚到此",_key11:"回滚原因",_key12:"未实现的按钮功能:",_key2:"只有完成状态下的流程才能被回滚,流程运行到:[",_key3:"],状态:[",_key4:"人员账号",_key5:"人员名称",_key6:"节点ID",_key7:"节点名称",_key8:"日期",_key9:"回滚到此"},gpn_flowdatarecjuggle:{_key1:"数据篡改",_key10:"请选择要修改的主表字段",_key11:"修改值",_key12:"输入要修改的值",_key13:"修改原因",_key14:"修改值",_key15:"修改从表字段",_key16:"选择修改行",_key17:"选择修改行",_key18:"选择字段",_key19:"修改值",_key2:"数据纂改",_key20:"输入要修改的值",_key21:"修改原因",_key22:"修改值",_key23:"修改上传附件",_key24:"附件列表",_key25:"更新成功",_key26:"更新成功",_key27:"序号",_key3:"修改记录",_key4:"修改人",_key5:"修改日期",_key6:"修改信息",_key7:"修改原因",_key8:"历史修改记录",_key9:"修改主表字段"},gpn_resend:{_key1:"调整",_key2:"调整",_key3:"人员账号",_key4:"人员账号",_key5:"选择节点",_key6:"请输入调整原因",_key7:`
  #### 帮助
  - 调整：就是让指定的人在指定的节点有待办;
  - 请输入人员账号，注意不能是中文。 
    `,_key8:`
  #### 帮助
  - 选择要调整到的节点
  - 点击下一步，就会执行调整.
    `},selectaccper:{_key1:"选择接受/抄送人信息",_key10:"维度信息Tag",_key11:"时限-天",_key12:"时限-小时",_key13:"节点的顺序",_key14:"到达日期(计划)",_key15:"应完成日期(计划)",_key2:"接受人节点",_key3:"部门编号",_key4:"部门名称",_key5:"{'类型(@0=接受人@1=抄送人)'}",_key6:"记录人",_key7:"办理意见信息",_key8:"以后发送是否按本次计算",_key9:"顺序号(可以用于流程队列审核模式)"}},flowonesetting:{_key1:"流程",_key10:"查询分析",_key11:"查询",_key12:"分析",_key2:"基本信息",_key3:"账号",_key4:"名称",_key5:"我的流程",_key6:"待办",_key7:"在途",_key8:"已完成",_key9:"我的发起"},frmnodecomponent:{_key1:"节点表单组件",_key2:"节点ID",_key3:"节点名称"},frmsubflow:{_key1:"父子流程",_key10:"显示控制方式",_key11:"{'@0=可以看所有的子流程@1=仅仅可以看自己发起的子流程'}",_key12:"是对当前节点，一个流程实例下启动的所有子流程的数据权限查看控制。",_key13:"所有子流程结束规则",_key14:"{'@0=不处理@1=当前流程自动运行下一步@2=结束当前流程'}",_key15:"启动子流程",_key16:"连接标题",_key17:"可启动的子流程编号(多个用逗号分开)",_key18:"审批格式字段",_key19:"高度",_key2:"节点ID",_key20:"子流程",_key3:"节点名称",_key4:"子流程",_key5:"显示标签",_key6:"组件状态",_key7:"{'@0=禁用@1=启用@2=只读'}",_key8:"显示方式",_key9:"{'@0=表格方式@1=自由模式'}"},gl_msg:{_key1:"消息列表",_key10:"会签邀请",_key11:"{'@退回=red'}",_key12:"{'@催办=red'}",_key13:"{'@挂起=yellow'}",_key14:"{'@抄送=blue'}",_key15:"{'@自定义=red'}",_key16:"{'@其他=gray'}",_key17:"{'@加签=green'}",_key18:"{'@移交=red'}",_key19:"{'@拒绝挂起=red'}",_key2:"日期",_key20:"{'@错误=red'}",_key21:"{'@撤销=red'}",_key22:"无",_key23:"无",_key24:"删除",_key25:"删除",_key26:"确认要删除吗?",_key27:"取消删除",_key28:"请选择要设置已读的数据",_key29:"取消设置已读",_key3:"主键",_key30:"请选择要删除的数据",_key31:"取消删除",_key4:"标题",_key5:"日期",_key6:"流程名称",_key7:"发送人",_key8:"操作",_key9:"{'@新工作=green'}"},gl_stationrole:{_key1:"查看人员",_key2:"部门名称",_key3:"人员名称",_key4:"没有解析:",_key5:"没有解析:"},glo:{_key1:"字段:",_key2:"不是json类型,请检查引号是否半角,以及格式是否正确?"},gpe_frmtrack:{_key1:"轨迹组件",_key2:"组件状态",_key3:"禁用",_key4:"显示轨迹图",_key5:"显示轨迹表",_key6:` 
  #### 帮助
  - 

  #### 流程图
  - 

  
  `,_key7:` 
  #### 帮助
  - 只读状态下，仅仅可以查看工序，不能对工序进行编排.
  `,_key8:` 
  #### 帮助
  - 
....`},node:{_key1:"节点",_key10:"是否是客户执行节点",_key11:"模式",_key12:"节点类型",_key13:"退回节点是否现在工具栏",_key14:"发送后转向",_key15:"提示信息",_key16:"发送阻塞",_key17:"提示信息",_key18:"被阻塞提示信息",_key19:"是否发送草稿子流程？",_key2:"节点ID",_key20:"退回规则",_key21:"审核状态",_key22:"节点类型",_key23:"是否允许多人编辑",_key24:"对于需要多人处理的表单，可开启此选项，实现类似腾讯文档共同编辑的效果，需要设置为抢办模式",_key25:"节点表单ID",_key26:"抢办处理",_key27:"协作模式删除待办",_key28:"抄送规则",_key29:"X坐标",_key3:"名称",_key30:"Y坐标",_key31:"宽度",_key32:"高度",_key33:"旋转角度",_key34:"条件模式",_key35:"身份规则",_key36:"身份规则-参数",_key37:"接收人规则",_key38:"参数",_key39:"是否自动加载选择的人员",_key4:"操作提示",_key40:"协作完成规则",_key41:"协作完成阈值",_key42:"组长确认规则",_key43:"参数",_key44:"是否等待嵌入式表单消息",_key5:"步骤",_key6:"表单方案(类型)",_key7:"节点ICON",_key8:"节点类型",_key9:"流程编号"},sqltemplate:{_key1:"SQL模板",_key2:"编号",_key3:"模版SQL类型",_key4:"{'@0=方向条件@1=接受人规则@2=下拉框数据过滤@3=级联下拉框@4=PopVal开窗返回值@5=人员选择器人员选择范围'}",_key5:"SQL说明",_key6:"SQL模版"},todolist:{_key1:"待办",_key10:"停留节点",_key11:"待办人员",_key2:"工作ID",_key3:"标题",_key4:"所属流程",_key5:"接收日期",_key6:"发送人",_key7:"发起人",_key8:"发起日期",_key9:"处理人"}},views:{comm:{multititle:{_key1:"增加一级表头选择的列至少选择两列",_key10:"输入二级表头名称",_key11:"错误:名称已经存在.",_key12:"您确定要删除【",_key13:"】吗?",_key14:"二级表头包含在一级表头中请先删除",_key15:"多表头设置",_key16:"增加一级表头",_key17:"增加二级表头",_key18:"清除全部设置",_key2:"所选的列不连续！",_key3:"错误:该列已经选择过.",_key4:"输入一级表头名称",_key5:"错误:名称已经存在.",_key6:"所选的分组不可少于一列",_key7:"所选的列不连续！",_key8:"所选的列不连续！",_key9:"错误:该列已经选择过."}},enpage:{_key1:"开发中"},generlist:{_key1:"新增",_key10:"回滚到此",_key11:"密度",_key12:"'请选择'",_key13:"'请选择' + col.title",_key14:"查询",_key15:"默认",_key16:"紧凑",_key2:"新建",_key3:"删除",_key4:"设计",_key5:"打印",_key6:"导出",_key7:"归档",_key8:"作废",_key9:"选择"},tabs:{_key1:"打印",_key10:"新增",_key11:"新建",_key12:"删除",_key13:"请输入关键字",_key14:"密度",_key15:"'请选择' + col.title",_key16:"[`${dtFieldOfSearchLab}从`, `到`]",_key17:"查询",_key18:"默认",_key19:"紧凑",_key2:"导出",_key3:"表格模式",_key4:"表格模式",_key5:"分组图标",_key6:"窗口分组",_key7:"大图标",_key8:"操作",_key9:"选择"}},workopt:{accepter:{_key1:"全选",_key2:"发送",_key3:"指定特定的处理人处理",_key4:"撤销本次发送",_key5:"关闭"},accepterbyteam:{_key1:"全选",_key2:"发送",_key3:"撤销本次发送",_key4:"关闭"},allottask:{_key1:"请选择重新分配的人员",_key2:"任务分配成功",_key3:"选择分配人员:",_key4:"执行分配"},assistant:{_key1:"保存"},batch:{batchworkcheckmodel:{_key1:"请选择",_key10:"退回",_key11:"退回",_key12:"批量意见",_key13:"批量退回",_key14:"审核意见",_key15:"请填写审核意见",_key16:"请填写批量审核意见",_key17:"'批处理发送'",_key18:"批量意见",_key2:"请选择批处理的待办数据",_key3:"您有选中的流程未填写审核意见.",_key4:"返回信息",_key5:"返回信息",_key6:"请输入审核意见",_key7:"同意",_key8:"确定要执行吗？",_key9:"选择需要退回的流程数据"}},ch:{_key1:"序号",_key10:"实际完成时间",_key11:"耗时",_key12:"状态",_key13:"开始日期",_key14:"应完成日期",_key15:"剩余时间",_key16:"状态",_key17:"调整时间",_key18:"无",_key19:"正常",_key2:"节点",_key20:"DD天 HH时mm分ss秒",_key21:"正常",_key22:"逾期",_key23:"无",_key24:"无",_key25:"无",_key26:"正常",_key27:"无",_key28:"0秒",_key29:"无",_key3:"处理人",_key30:"DD天 HH时mm分ss秒",_key31:"逾期",_key32:"正常",_key33:"节点时限",_key34:"流程时限",_key35:"保存",_key4:"计划开始时间",_key5:"计划完成时间",_key6:"工天(天)",_key7:"阶段占比(%)",_key8:"总体进度(%)",_key9:"任务到达时间"},deleteflowinstance:{_key1:"删除原因",_key2:"删除原因",_key3:"删除方式",_key4:"是否删除子流程",_key5:"逻辑删除",_key6:"记录日志方式删除",_key7:"彻底删除",_key8:"删除流程",_key9:"取消"},email:{gl_emailinbox:{_key1:"收件箱",_key10:"刷新",_key2:"发件日期",_key3:"刷新",_key4:"发件人",_key5:"标题",_key6:"发件日期",_key7:"是否读取?",_key8:"{'@未读=red'}",_key9:"{'@已读=blue'}"},gl_emailoutbox:{_key1:"发件箱",_key10:"刷新",_key2:"发件日期",_key3:"刷新",_key4:"发件人",_key5:"标题",_key6:"发件日期",_key7:"是否读取?",_key8:"{'@未读=red'}",_key9:"{'@已读=blue'}"},sms:{_key1:"消息",_key2:"发送人",_key3:"接收人",_key4:"是否读取?",_key5:"发送日期",_key6:"标题",_key7:"内容"}},gl_huiqian:{_key1:"会签",_key10:"主持人/已审核",_key11:"主持人/未审批",_key12:"主持人(自己)/未审批",_key13:"主持人(自己)/已审核",_key14:"主持人/已阅",_key15:"未阅",_key16:"已阅",_key17:"移除,催办",_key18:"主持人/已审核",_key19:"已审核",_key2:"增加人员",_key20:"移除",_key21:"增加人员",_key22:"移除",_key23:"催办",_key24:"请输入催办信息",_key25:"该工作因为xxx原因，需要您优先处理.",_key3:"人员",_key4:"名称",_key5:"部门",_key6:"状态",_key7:"意见",_key8:"日期",_key9:"主持人/已阅"},gl_officetrack:{_key1:"公文版本",_key2:"节点ID",_key3:"节点名称",_key4:"处理人",_key5:"名称",_key6:"时间",_key7:"备注",_key8:"操作",_key9:"打开公文"},gl_shareflow:{_key1:"流程分享",_key2:"分享模式",_key3:"模式名称",_key4:"模式名称",_key5:"操作",_key6:"增加人员",_key7:"请输入备注信息,该信息将以消息的方式通知流程的所有参与人:"},gl_workoptnote:{_key1:"备注",_key2:"增加备注",_key3:"节点",_key4:"节点名称",_key5:"处理人",_key6:"处理时间",_key7:"备注信息",_key8:"增加备注",_key9:"请输入备注信息,该信息将以消息的方式通知流程的所有参与人:"},gpn_selectemps:{_key1:"选择会签人员",_key2:"选择人员",_key3:"选择会签人",_key4:"请选择人员"},gpn_startdocflow:{_key1:"公文模板",_key2:"公文模板",_key3:"选择公文模板",_key4:"选择公文模板进行编辑完成后保存",_key5:"导入模板",_key6:"请导入本机的文件.",_key7:`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `,_key8:`
  #### 帮助
  - 仅支持上传Word文件; 
    `},huiqian:{_key1:"会签",_key10:"选择部门",_key11:"选择发送到的角色",_key12:"执行加签",_key13:"请选择加签人",_key14:"会签成功",_key2:"工作ID",_key3:"节点ID",_key4:"操作员",_key5:"加签到人员",_key6:"加签到部门",_key7:"加签到角色",_key8:"加签内容",_key9:"选择接收人"},hunguplist:{_key1:"挂起延迟",_key10:"按时间延迟请选择延期到的时间.",_key11:"请选择延期原因.",_key2:"工作ID",_key3:"节点ID",_key4:"操作员",_key5:"延迟方式",_key6:"{'@0=无限期的延迟@1=按时间延迟'}",_key7:"延期到",_key8:"延迟原因",_key9:"提交延迟申请"},onework:{table:{_key1:"执行环节",_key10:"无",_key11:"给",_key12:"已办理",_key13:"未阅读",_key14:"已阅读",_key15:"等待处理",_key16:"打开表单",_key17:"秒",_key18:"分",_key19:"小时",_key2:"信息",_key3:"操作类型",_key4:"执行人",_key5:"开始时间",_key6:"结束时间",_key7:"历时",_key8:"无",_key9:"无"},timebase:{_key1:"MM月DD日HH时mm分",_key10:"抄送给",_key11:"抄送内容",_key12:"撤销到",_key13:"撤销给",_key14:"意见",_key15:"无",_key16:"到达节点",_key17:"到达人员",_key18:"审核意见：",_key19:"会签意见",_key2:"到达节点",_key20:"审核立场：",_key21:"到达节点",_key22:"接收人员",_key23:"催办信息",_key24:"到达节点",_key25:"接收人员",_key26:"移交信息",_key27:"挂起原因",_key28:"无",_key29:"无",_key3:"到达人员",_key30:"无",_key31:"MM月DD日HH时mm分",_key32:"无",_key33:"无",_key34:"未阅",_key35:"已阅",_key36:"未知",_key37:"无",_key38:"还剩余",_key39:"无",_key4:"无",_key40:"已超时",_key41:"还剩余",_key42:"等待处理",_key43:"处理人",_key44:"抄送人",_key45:"无",_key46:"未经过",_key47:"流程结束",_key48:"流程结束",_key49:"流程结束",_key5:"无",_key50:"表单列表",_key51:"查看表单",_key52:"查看表单",_key53:"已处理",_key54:"处理中",_key55:"待处理",_key56:"查看表单",_key57:"查看表单",_key58:"抄送给：",_key59:"子流程列表未解析",_key6:"退回到",_key60:"工作到达日期：",_key61:"工作应完成日期：",_key62:"已耗时：",_key63:"处理人：",_key64:"抄送给：",_key7:"退回给",_key8:"退回意见如下",_key9:"抄送节点"},timebaseext:{_key1:"还剩余",_key2:"已超时",_key3:"还剩余",_key4:"已超时",_key5:"还剩余",_key6:"已超时",_key7:"还剩余",_key8:"已超时"},track:{_key1:"显示ID",_key2:"隐藏ID",_key3:"是否打开？",_key4:"查看轨迹"}},preplacewoker:{_key1:"已到第一机构了",_key2:"已到第一级机构",_key3:"请选择接收人",_key4:"上一级",_key5:"确定",_key6:"取消"},pri:{_key1:"保存"},qrcode:{genercode:{_key1:"移动端链接："},scanguide:{_key1:"没有获取到Token值"}},returnwork:{_key1:"要退回到的节点:",_key2:"退回原因",_key3:"本次退回后让被退回节点直接发回给我",_key4:"全部子线程退回",_key5:"退回",_key6:"关闭",_key7:"关闭"},rollback:{_key1:"请输入回滚原因",_key2:"执行",_key3:"关闭"},selectemp:{_key1:"已到第一机构了",_key2:"已到第一级机构",_key3:"请选择接收人",_key4:"上一级",_key5:"确定",_key6:"取消"},selectempbydomain:{_key1:"当前节点设置的接收人范围为空,请联系管理员配置接收人范围",_key2:"请选择接收人",_key3:"全选",_key4:"确定",_key5:"取消"},sendandcc:{cc:{_key1:"抄送",_key10:"抄送内容",_key11:"选择接收人",_key12:"选择部门",_key13:"选择发送到的角色",_key2:"抄送",_key3:"工作ID",_key4:"节点ID",_key5:"操作员",_key6:"操作员",_key7:"抄送到人员",_key8:"抄送到部门",_key9:"抄送到岗位"},ccorshare:{_key1:"抄送/分享",_key10:"抄送内容",_key11:"工作信息",_key12:"工作ID",_key13:"标题",_key14:"节点ID",_key15:"当前节点",_key16:"选择接收人",_key17:"选择部门",_key18:"选择发送到的角色",_key19:"抄送/分享",_key2:"抄送/分享",_key20:"请选择接受人.",_key21:"正在发送请稍后...",_key3:"工作ID",_key4:"节点ID",_key5:"操作员",_key6:"操作员",_key7:"抄送到人员",_key8:"抄送到部门",_key9:"抄送到岗位"},send:{_key1:"发送",_key10:"小纸条",_key11:"发送给接受人的备注信息,其他人看不到.",_key12:"工作信息",_key13:"标题",_key14:"操作员",_key15:"操作员",_key16:"发起人",_key17:"发起日期",_key18:"当前节点",_key19:"到达节点",_key2:"发送",_key20:"到达节点ID",_key21:"处理人",_key22:"发送人",_key23:"发送日期",_key24:"限期",_key25:"工作ID",_key26:"流程耗时",_key27:"节点耗时",_key28:"选择接收人",_key29:"选择部门",_key3:"节点ID",_key30:"选择部门",_key31:"选择发送到的角色",_key32:"发送",_key33:"请选择接受人.",_key34:"正在发送请稍后...",_key35:"求角色与部门交集的情况下到部门或到到角色不能为空",_key4:"发送给",_key5:"到部门",_key6:"到角色",_key7:"是否求角色与部门的交集?",_key8:"求交集是:选择部门下的具有角色的人员集合.",_key9:"到部门领导"},sendandcc:{_key1:"发送",_key10:"小纸条",_key11:"发送给接受人的备注信息,其他人看不到.",_key12:"抄送",_key13:"抄送给",_key14:"到部门",_key15:"到角色",_key16:"抄送说明",_key17:"工作信息",_key18:"标题",_key19:"当前节点",_key2:"发送",_key20:"到达节点",_key21:"到达节点ID",_key22:"处理人",_key23:"发送人",_key24:"发送日期",_key25:"限期",_key26:"工作ID",_key27:"流程耗时",_key28:"节点耗时",_key29:"操作员",_key3:"节点ID",_key30:"操作员",_key31:"选择接收人",_key32:"选择部门",_key33:"选择部门",_key34:"选择发送到的角色",_key35:"选择接收人",_key36:"选择部门",_key37:"选择发送到的角色",_key38:"发送",_key39:"请选择接受人.",_key4:"发送给",_key40:"求角色与部门交集的情况下到部门或到到角色不能为空",_key5:"到部门",_key6:"到角色",_key7:"是否求角色与部门的交集?",_key8:"求交集是:选择部门下的具有角色的人员集合.",_key9:"到部门领导"},sendvsto:{_key1:"发送",_key10:"小纸条",_key11:"发送给接受人的备注信息,其他人看不到.",_key12:"抄送",_key13:"抄送给",_key14:"到部门",_key15:"到角色",_key16:"抄送说明",_key17:"工作信息",_key18:"标题",_key19:"当前节点",_key2:"发送",_key20:"到达节点",_key21:"到达节点ID",_key22:"处理人",_key23:"发送人",_key24:"发送日期",_key25:"限期",_key26:"工作ID",_key27:"流程耗时",_key28:"节点耗时",_key29:"操作员",_key3:"节点ID",_key30:"操作员",_key31:"选择接收人",_key32:"选择部门",_key33:"选择部门",_key34:"选择发送到的角色",_key35:"选择接收人",_key36:"选择部门",_key37:"选择发送到的角色",_key38:"发送",_key39:"请选择接受人.",_key4:"发送给",_key40:"求角色与部门交集的情况下到部门或到到角色不能为空",_key5:"到部门",_key6:"到角色",_key7:"是否求角色与部门的交集?",_key8:"求交集是:选择部门下的具有角色的人员集合.",_key9:"到部门领导"}},sendmsg:{_key1:"指定特定的处理人处理",_key2:"撤销本次发送",_key3:"关闭"},shift:{_key1:"移交",_key10:"请填写移交原因",_key11:"移交",_key2:"工作ID",_key3:"节点ID",_key4:"操作员",_key5:"接收人",_key6:"移交原因",_key7:"选择",_key8:"移交",_key9:"请选移交人"},startguide:{frms:{_key1:"请至少选择一个使用的表单",_key2:"全选",_key3:"发起流程"}},subflow:{_key1:"发起人",_key10:"归档",_key11:"挂起",_key12:"退回",_key13:"转发",_key14:"删除",_key15:"加签",_key16:"加签回复",_key17:"其它",_key18:"发起",_key19:"处理",_key2:"标题",_key3:"停留节点",_key4:"状态",_key5:"处理人",_key6:"处理时间",_key7:"启动子流程",_key8:"草稿",_key9:"新工作"},threaddtl:{_key1:"增加子线程"},tonodes:{_key1:"选择接收人",_key2:"选择接收人",_key3:"选择接收人",_key4:"发送",_key5:"关闭"},transfercustom:{_key1:"请选择",_key10:"可以动态组合的节点",_key11:"可选节点",_key12:"流转自定义必须选择一个游离态节点，当前只有一个游离态节点不能移除",_key13:"'流转自定义'",_key14:"无",_key15:"增加",_key16:"增加",_key2:"步骤",_key3:"节点",_key4:"处理人",_key5:"操作",_key6:"已运行的节点",_key7:"可以动态组合的节点",_key8:"可选节点",_key9:"已运行的节点"},tzworker:{_key1:"请选择",_key10:"当前节点的调整规则为不允许调整或者为不可移除.",_key11:"已存在请重新选择.",_key12:"1.系统将会按照表单的信息重新计算接收人、抄送人、流程运转路径。",_key13:"2.在运行调整接收人的环节，调整的信息将会被删除。",_key14:"（注：只能重置未来的节点，当前节点无法重置）",_key15:"您确定要重置吗?",_key16:"'调整未来处理人'",_key17:"重置",_key2:"节点编号",_key3:"节点名称",_key4:"处理人",_key5:"日期",_key6:"已运行的节点",_key7:"可以调整未来处理人的节点",_key8:"已运行的节点",_key9:"可以调整未来处理人的节点"},usefulexpresflow:{_key1:"请填写数据",_key2:"该数据已经存在，请重新填写"},workcheck:{_key1:"0秒",_key10:"流程结束",_key2:"m分钟ss秒",_key3:"H小时m分钟ss秒",_key4:"D天H小时m分钟ss秒",_key5:"0秒",_key6:"m分钟ss秒",_key7:"H小时m分钟ss秒",_key8:"D天H小时m分钟ss秒",_key9:"流程结束"},workcheckparse:{_key1:"(会签)",_key10:"修改",_key11:"上传",_key12:"上传",_key2:'<br>(<span style="color:Gray">会签</span>)',_key3:"退回原因：",_key4:"审批常用短语",_key5:"手写签名",_key6:"请选择您的审核立场.",_key7:"请填写审核意见",_key8:"请填写审核意见或者签字",_key9:"内容不能为空,请输入信息,或者使用常用短语选择,内容不超过2000字."},workcheckparsetrack:{_key1:"未审批",_key10:"请选择您的审核立场.",_key11:"请填写审核意见",_key12:"请填写审核意见或者签字",_key2:"(会签)",_key3:'<br>(<span style="color:Gray">会签</span>)',_key4:"退回原因：",_key5:"审批常用短语",_key6:"m分钟ss秒",_key7:"H小时m分钟ss秒",_key8:"D天H小时m分钟ss秒",_key9:"手写签名"},workcheckparsetracktime:{_key1:"未审批",_key10:"请选择您的审核立场.",_key11:"请填写审核意见",_key12:"请填写审核意见或者签字",_key2:"(会签)",_key3:'<br>(<span style="color:Gray">会签</span>)',_key4:"退回原因：",_key5:"审批常用短语",_key6:"m分钟ss秒",_key7:"H小时m分钟ss秒",_key8:"D天H小时m分钟ss秒",_key9:"手写签名"},workopt:{_key1:"工作处理器",_key2:"节点ID",_key3:"操作员"}}},y=Object.freeze(Object.defineProperty({__proto__:null,default:e},Symbol.toStringTag,{value:"Module"}));export{y as _};
