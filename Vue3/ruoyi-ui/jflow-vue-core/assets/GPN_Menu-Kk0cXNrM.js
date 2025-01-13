var V=Object.defineProperty;var k=(T,h,i)=>h in T?V(T,h,{enumerable:!0,configurable:!0,writable:!0,value:i}):T[h]=i;var c=(T,h,i)=>k(T,typeof h!="symbol"?h+"":h,i);var D=(T,h,i)=>new Promise((r,n)=>{var N=f=>{try{e(i.next(f))}catch(P){n(P)}},C=f=>{try{e(i.throw(f))}catch(P){n(P)}},e=f=>f.done?r(f.value):Promise.resolve(f.value).then(N,C);e((i=i.apply(T,h)).next())});import{bb as b,cu as s,aS as y,b3 as H,G as l,l as m,H as S}from"./entry/index-C_RM7np7-1736749489674.js";import{Module as $,Modules as O,ModuleAttr as K}from"./Module-CrTnRfi9.js";import{Menu as G}from"./Menu-D3BoTzq2.js";import{Func as q}from"./Func-B8yaXnME.js";import{SFTable as U}from"./SFTable-CVRf2lVj.js";import{useClassFactoryLoader as d}from"./useClassFactoryLoader-DpQTT3_A.js";import{D as B}from"./DBAccess-09yUeO86.js";import{GenerListEn as J}from"./GenerListEn-BtoMWfYR.js";import{GloComm as M}from"./GloComm-CLviCZho.js";import{MapData as x}from"./MapData-BbxVr6fM.js";import{Flow as j}from"./Flow-BaDZ1W-u.js";import{DictDtlView as g}from"./DictDtlView-pKZKTnVG.js";import{FlowAdm as L}from"./FlowAdm-BgIGcCfa.js";import{FlowDtlView as z}from"./FlowDtlView-Mdy2acW3.js";import{buildShortUUID as Z}from"./uuid-CODpppBC.js";import{b as u}from"./antd-Bx0gJLvA.js";import"./vue-CFLg8W-6.js";import"./PCenter-8GakYUvU.js";import"./PowerCenter-DbMkMcyy.js";import"./SFDBSrc-EUpGZjhG.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./MapAttr-DpxWWG8_.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./FrmAdm-BdDJAyjX.js";import"./EnumLab-CsLi93T0.js";import"./PageBaseGenerList-BsNvn0uE.js";import"./FrmTrack-Drld-fOL.js";import"./GL_VSTOFrm-p2UxEqQJ.js";import"./MapDtl-DvtOT4G7.js";class p extends b{constructor(){super("GPN_Menu");c(this,"Components",`
  #### 帮助.
  1. xxxx
  2. xxxx
  #### 效果图.
  
  `);c(this,"Search",`
  #### 帮助.
  1. 查询实体:就是把Entity实体,放入查询组件/Comm/Search.vue 上实现数据的增删改查.
  1. 可以对实体进行，把关键字，日期时间范围，枚举外键进行查询.
  #### 效果图.
  1. xxxx
  1. xxxx
  #### 步骤1. 创建实体.
  1. 创建一个实体子类,根据实体特征确定继承路径, 请参考 BP.Demo.* /src/bp/demo/*.*
  1. 注意命名空间不要与系统的命名空间重复.
  1. 查询条件,隐藏条件的设置与bp架构的一样.
  #### 步骤2. 注册到ClassFactory.
  1. 把改实体注册到 /src/bp/da/ClassFactory  类里面.
  1. 注意Ens, En 都要注册.
  1. 请参考:BP.Demo.Student 的写法.
  #### 步骤3. 按照向导创建菜单.
  1. 新建菜单，选择模块，按照向导创建菜单.
  2. 测试.
  `);c(this,"Search_Ens",`
    #### 帮助.
    1. 选择一个实体类.
    #### 为会没有有找到?
    1. 没有注册到 /src/bp/da/ClassFactory.ts里面去.
    2. 注册进去了，使用了系统命名空间.
    `);c(this,"Search_Ens_Paras",`
  #### 帮助.
  1. 输入参数,可以作为条件的参数,改参数可以为空.
  1. 比如: &FK_Dept=@WebUser.DeptNo&SortNo=xxxxx 
  1. 更多的参数请参考Search.vue的设计说明.
  `);c(this,"GPN",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
  `);c(this,"GPN_Ens",`
    #### 帮助.
    1. 暂无
    #### 效果图.
    1. 暂无
    `);c(this,"GPN_Ens_Paras",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
  `);c(this,"TreeEns",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
  `);c(this,"TabsEns",`
    #### 帮助.
    1. 暂无
    #### 效果图.
    1. 暂无
    `);c(this,"TreeEns_Ens",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
    `);c(this,"Desc100","暂未开放");c(this,"DocSelfUrl",`
#### 帮助
1. 可以使用相对路径，也可以使用绝对路径。
1. 用户输入的Url:  http://ccbpm.cn/MyUrl.htm
1. 打开的Url : http://ccbpm.cn/MyUrl.htm?UserNo=xxxx&Token=xxxx。
1. SID就类似于token, UserNo就是当前登录用户的编号。


#### 自定义URL菜单 For H5
1. 菜单连接： http://ccbpm.cn/MyUrl.htm   
1. 菜单连接： http://ccbpm.cn/MyUrl.htm  
1. H5链接： /WF/Comm/Search.htm?EnsName=TS.ZS.Projcets 查询
1. H5链接： /WF/Comm/Group.htm?EnsName=TS.ZS.Projcets  分析
1. H5链接： /WF/MyFlow.htm?FK_Flow=001 发起指定的流程. 

#### 自定义URL菜单 For Vue3.x

- <strong>vue3菜单支持<span style="color:red">两种</span>配置</strong>
- <span style="color:red">配置后需要刷新页面</span>
- <strong>方式1：配置打开的vue文件和参数</strong>

  - 此方式本质就是构建vue的路由， 需要填写指向文件和链接
  - 指向文件是系统存在的vue文件， 表示下方链接实际由这个文件来处理
    - /src/WF/Comm/Search.vue
  - URL表示： 通过哪个路径访问上述的vue文件 可自定义，
    - 例如：需要通过上面的Search.vue 实现一个系统字典管理的链接 
    - 需要自定义个路径 /DictManage + 参数EnName=TS.FrmUI.SysEnumMain
    - 完整路径为 /DictManage?EnName=TS.FrmUI.SysEnumMain
    

- <strong>方式2： 配置url链接</strong>
  - <span style="color:red">如果配置url，指向文件填写一个空格即可</span>
  - url链接可以配置外链，以http:// 或者 https:// 开头
    外链可以为任意互联网地址 - 例如ccflow官网: http://ccflow.org
  - url链接也可以配置系统内部的链接， 以self://开头
    系统内部链接可以配置系统工作地址 - 例如打开编号001的流程: self://WF/MyFlow?FK_Flow=001 

- 常用vue文件地址如下：
  - /src/WF/Comm/Search.vue 查询
  - /src/WF/Comm/Group.vue  分组

- 常用的url如下：
  - self://WF/MyFlow?FK_Flow=xxx 发起id为xxx的流程
        
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/SelfUrl.png "屏幕截图.png")
  `);c(this,"DocAloneflow",`
####  创建独立运行的流程 
  - 创建流程后，系统自动对该流程的相关操作创建到菜单上去。 
  - 比如：发起流程，流程查询、分析。 
 
  `);c(this,"DocRptwhite",`
####  信息窗/大屏(白色风格) 
  - 信息窗支持数据的图形展示，比如折线图、柱状图、饼图。
  - 支持变量文本输出，支持自定义HTLM代码的输出。
  - 是多种形式的统计分析展示功能。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Windows.png "屏幕截图.png")

  `);c(this,"DocRptblue",`
  
#### 信息窗/大屏(蓝色风格) 
  
  - 支持拖拽形式组装大屏窗口
  - 大屏组件丰富:各种图表,信息,列表,小组件,图标,图片等
  - 数据支持静态文件上传及接口动态获取的形式
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/blueRPT.jpg "屏幕截图.png")
  
  `);c(this,"DocTab",`
  
  #### Tabs页面容器 
   -  定义：每个tab下面都有一个自定义的url。
  #### 效果图
   - ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Tabs.png "屏幕截图.png")
   `);c(this,"DocRpt3d",`
  
  #### 三维报表 
     
   - 定义：三维报表是需要指定三个数据源，通过三维关系显示数据。
  #### 事例
    
   - 数据源：SELECT FK_Flow,RunModel, FWCSta ,count(*) AS Num FROM wf_node GROUP BY FK_Flow,RunModel,FWCSta
   - 维度1：SELECT No,Name FROM WF_Flow ;
   - 维度2：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='RunModel';
   - 维度3：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='FWCSta';
   
  #### 效果图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Rpt3D.png "屏幕截图.png")
   
    `);c(this,"DocEntityNoName",`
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
       
     `);c(this,"DocBill",`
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
       
     `);c(this,"DBList",`
  
  #### 数据源实体 
   -  定义：数据源实体就是视图，不能对数据执行，增加，删除，修改操作。
   -  具备实体的其他的功能，可以当作查询所用。
   `);c(this,"DictCopy",`
   #### 复制实体
   - 定义：自动启动工作流程，一个流程的开始节点的填写与发起是在特定规则的设置下自动发起的流程。
   - 解释：通常模式下的流程启动是手工的启动，就是用户从一个发起列表，点击流程名字，就启动了该流程。但是有的时候，是系统自动发起该流程。
   - 应用场景：
      1 周例会流程，用户希望每个周都要启动例会通知流程这个启动是让系统自动发起而非人工发起。
   `);c(this,"Bill",this.DictCopy);c(this,"DictRef","");c(this,"DictTable",`
  
  #### 字典表 
   -  定义：只具有编号,名称两个属性的字典实体，比如：角色类型、系统类别、税种、税目、省份、片区
 
  #### 效果图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/DictTable.png "屏幕截图.png")
   
   `);c(this,"DictTableTree",`
  
  #### 树结构字典表 
   -  定义：只具有编号,名称,父节点，三个属性的字典实体，比如：部门
   `);c(this,"Task",`
  #### 任务 
   -  定义：记录任务参与人，任务时间，紧急程度等事件的记事本。
  #### 效果图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Task.png "屏幕截图.png")
   `);c(this,"Info",`
  
  #### 信息发布 
    
   -  定义：可以编辑发布信息，信息以列表的形式展示在页面上。 
   -  也可以定义信息发布类形，比如：会议记要，工作进度，文件传达等 
  
  #### 信息列表图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info2.png "屏幕截图.png") 
  #### 信息编辑
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info.png "屏幕截图.png") 
  #### 信息类型
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info3.png "屏幕截图.png") 
   
   `);c(this,"Calendar",`
   
     
    -  定义：可以在日历上编辑记事，工作提醒等。
  #### 效果图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Calendar.png "屏幕截图.png")
    
    `);c(this,"Notepad",`
    
  #### 记事本 
      
     -  定义：是一款在线记事本，可以记录生活，工作，事件。
  #### 效果图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Notepad.png "屏幕截图.png") 
 
     `);c(this,"KnowledgeManagement",`
   
  #### 知识库 
     
   -  定义：各种知识的集合，方便了解和查询

  #### 效果图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/KnowledgeManagement.png "屏幕截图.png") 
  
 
    
    `);c(this,"WorkRec",`
   
  #### 工作日志 
     
   -  定义：记录工作的日志
  #### 效果图
  ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/WorkRec.png "屏幕截图.png") 
   
    `);this.PageTitle="新建菜单",this.ForEntityClassID="TS.GPM.Menu"}Init(){return D(this,null,function*(){this.AddGroup("B","实体单据"),this.TextBox2_NameNo("EntityNoName","创建实体",this.DocEntityNoName,"En_","编号","名称","学生台账"),this.TextBox2_NameNo(s.Bill,"创建单据",this.DocBill,"Bill_","编号","名称","维修单"),this.TextBox2_NameNo("DBList","创建数据源实体",this.DBList,"DB_","编号","名称","人员台账"),this.TextBox1_Name("GenerListEn","GLEn通用列表组件",this.DBList,"输入名称","我的列表","请输入列表名称."),this.AddIcon("GenerListEn","icon-wallet"),this.TextBox2_NameNo("EntityTree","创建树实体-Tree",this.DocEntityNoName,"Tree_","编号","名称","商品类别"),this.AddGroup("Z","视图"),this.TextBox2_NameNo("View","自定义",this.HelpTodo,"View_","输入ID","输入名称","我的视图"),this.TextBox3_NameNoNote("DictDtlView","实体从表",this.HelpTodo,"ViewFrmDtl_","请输入视图ID","输入视图名称","请输入表单ID","实体从表视图"),this.SelectItemsByList("DictDtlView.SelectFrmDtl","选择从表",this.HelpTodo,!1,()=>`SELECT No, Name FROM Sys_MapDtl WHERE FK_MapData='${this.RequestVal("tb3","DictDtlView")}' `),this.AddIcon("DictDtlView","icon-grid"),this.TextBox3_NameNoNote("FlowDtlView","流程从表",this.HelpTodo,"ViewFrmDtl_","请输入视图ID","输入视图名称","输入流程编号","流程从表视图"),this.SelectItemsByList("FlowDtlView.SelectFlowDtl","选择从表",this.HelpTodo,!1,()=>`SELECT No, Name FROM Sys_MapDtl WHERE FK_MapData='${"ND"+Number.parseInt(this.RequestVal("tb3","FlowDtlView"))+"01"}' `),this.AddIcon("FlowDtlView","icon-grid"),this.AddGroup("E","高代码"),this.AddBlank("Entity","Entity数据实体",this.Search),this.AddTableByOptions({no:"Entity.EnName",name:"选择实体",columns:[{title:"类名",key:"Name",width:120},{title:"ClassID",key:"No",width:140},{title:"存储表",key:"PTable",width:140}],helpDocs:"选择实体(单选)",IsMultiSelect:!1,srcOfList:yield p.GenerEnsList("Entity")}),this.Table("Entity.EnName.componentName","组件类型",this.Search_Ens,!1,this.GenerEntitySort()),this.TextBox2_NameNo("Entity.EnName.componentName.Paras","路径及参数",this.Search_Ens_Paras,"","参数","URL定义",""),this.AddBlank("GPN","GPN新建组件",this.GPN),this.SelectItemsByList("GPN.Ens","选择实体",this.GPN_Ens,!1,yield p.GenerEnsList("GPN")),this.TextBox1_Name("GPN.Ens.Paras","可选参数",this.GPN_Ens_Paras,"参数","&1=1"),this.AddBlank("TreeEns","TreeEns树干叶子组件",this.TreeEns),this.SelectItemsByList("TreeEns.Ens","选择实体",this.TreeEns_Ens,!1,yield p.GenerEnsList("TreeEns")),this.TextBox1_Name("TreeEns.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("GL","GL通用列表组件",this.TreeEns),this.SelectItemsByList("GL.Ens","选择实体",this.TreeEns_Ens,!1,yield p.GenerEnsList("GL")),this.TextBox1_Name("GL.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("PG","PG实体分组展示组件",this.TreeEns),this.SelectItemsByList("PG.Ens","选择实体",this.TreeEns_Ens,!1,yield p.GenerEnsList("PG")),this.TextBox1_Name("PG.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("TabPage","Tabs页面",this.TabsEns),this.SelectItemsByList("TabPage.Ens","选择实体",this.TabsEns,!1,yield p.GenerEnsList("Tabs")),this.TextBox1_Name("TabPage.Ens.Paras","可选参数",this.TabsEns,"参数","&1=1"),this.AddBlank("DataV","大屏实体",this.TabsEns),this.Table("DataV.Ens","选择实体",this.TabsEns,!1,yield p.GenerEnsList("DataV")),this.TextBox1_Name("DataV.Ens.Paras","可选参数",this.TabsEns,"参数","&1=1"),this.AddGroup("A","通用功能"),this.TextBox3_NameNoNote(s.SelfUrl,"自定义URL菜单",this.DocSelfUrl,null,"指向文件","链接标签","URL地址","我的链接"),this.TextBox1_Name(s.RptWhite,"信息窗/大屏(白色风格)",this.DocRptwhite,"页面名称","统计分析"),this.TextBox1_Name(s.RptBlue,"信息窗/大屏(蓝色风格)",this.DocRptblue,"大屏名称","大屏展示"),this.TextBox1_Name(s.Tabs,"Tabs页面容器",this.DocTab,"名称","我的tab容器页"),this.AddGroup("F","页面引用"),this.SelectItemsByList("LinkFlow","流程功能",this.HelpTodo,!1,this.GenerFlowFunc()),this.SelectItemsByGroupList("LinkFlow.FlowNo","选择流程",this.HelpTodo,!1,y.srcFlowSorts,y.srcFlows,!1),this.SelectItemsByList("EntityNoNameLink","实体功能",this.HelpTodo,!1,this.EntityNoNameFunc()),this.SelectItemsByGroupList("EntityNoNameLink.Ref","选择实体","选择要导入的实体",!1,y.srcFrmTree,y.srcFrmEntityNoName),this.SelectItemsByList("BillLink","单据功能",this.HelpTodo,!1,this.BillFunc()),this.SelectItemsByGroupList("BillLink.Ref","选择单据","选择单据",!1,y.srcFrmTree,y.srcFrmListOfBill),this.SelectItemsByList("SFTable","内置字典维护","把内置字典维护的连接增加到菜单上.",!1,y.SQLSFTableSysDict),this.AddGroup("D","OA应用"),this.TextBox1_Name(s.Info,"信息发布",this.Info,"名称","信息发布"),this.TextBox1_Name(s.Notepad,"记事本",this.Notepad,"名称","记事本"),this.TextBox1_Name(s.KnowledgeManagement,"知识库",this.KnowledgeManagement,"名称","知识库"),this.TextBox1_Name(s.WorkRec,"工作日志",this.WorkRec,"名称","工作日志"),this.AddIcon("icon-link","book-open"),this.AddIcon("icon-heart","Entity"),this.AddIcon("icon-docs","GPN"),this.AddIcon("icon-control-pause","TreeEns"),this.AddIcon("icon-cup","GL"),this.AddIcon("icon-layers","PG"),this.AddIcon("icon-link","SelfUrl"),this.AddIcon("icon-doc","RptWhite"),this.AddIcon("icon-drop","Tabs"),this.AddIcon("icon-docs","Rpt3D"),this.AddIcon("icon-docs","Info"),this.AddIcon("icon-doc","Notepad"),this.AddIcon("icon-layers","KnowledgeManagement"),this.AddIcon("icon-film","WorkRec")})}EntityNoNameFunc(){return JSON.stringify([{No:"Home",Name:"实体主页:通过En组件链接到列表、分析、报表、大屏链接."},{No:"Search",Name:"列表:链接到流程实例分析."},{No:"Group",Name:"分析:分组分析数据."},{No:"Rpt",Name:"报表:2维,3维报表"},{No:"BS",Name:"大屏:BS可以定制化分析内容."},{No:"MyEntityNoName",Name:"新建实体"}])}BillFunc(){return JSON.stringify([{No:"Home",Name:"实体主页:通过En组件链接到列表、分析、报表、大屏链接."},{No:"Search",Name:"列表:查询单据."},{No:"Group",Name:"分析:分组分析数据."},{No:"Rpt",Name:"报表:2维,3维报表"},{No:"BS",Name:"大屏:BS可以定制化分析内容."},{No:"NewBill",Name:"新建单据."},{No:"Todolist",Name:"待办"}])}GenerFlowFunc(){return JSON.stringify([{No:"FlowSearch",Name:"查询Search,链接到流程实例查询"},{No:"FlowGroup",Name:"分析Group:链接到流程实例分析."},{No:"Start",Name:"发起Start:发起指定的流程."},{No:"Todolist",Name:"待办Todolist:查看指定流程的待办."},{No:"Runing",Name:"在途Runing:查看指定流程的在途."},{No:"Complete",Name:"已完成GL_Complete:查看指定流程的已经完成的."},{No:"Home",Name:"流程主页Home:查看流程主页."}])}GenerEntitySort(){return JSON.stringify([{No:"Search",Name:"查询组件Search"},{No:"Batch",Name:"批处理组件Batch"},{No:"Ens",Name:"批量修改组件Ens"},{No:"Group",Name:"统计分析组件Group"},{No:"Tree",Name:"树实体组件Tree"}])}get SystemNo(){return this.params.SystemNo||this.RequestVal("SystemNo")||""}GenerSorts(i){return D(this,null,function*(){if(i==="xxxxx")throw new Error("");let r=this.SystemNo;if(r==""||r==null){const N=this.RequestVal("RefPKVal"),C=new $;C.No=N,(yield C.RetrieveFromDBSources())==0?r=this.params.RefPKVal:r=C.SystemNo}const n=new O;return yield n.Retrieve(K.SystemNo,r,"Idx"),n})}static GenerEnsList(i){return D(this,null,function*(){if(i==="GPN")return yield(yield d("ClassFactoryOfGroupPageNew")).toJSON([]);if(i==="Tabs")return yield(yield d("ClassFactoryOfTabs")).toJSON([]);if(i==="TreeEns")return(yield d("ClassFactoryOfPageBaseTreeEns")).toJSON([]);if(i==="GL")return yield(yield d("ClassFactoryOfGenerList")).toJSON([]);if(i==="PG")return(yield d("ClassFactoryOfPanelGroup")).toJSON([]);if(i==="Entity")return yield(yield d("ClassFactory")).toJSON([]);if(i==="DataV")return yield(yield d("ClassFactoryOfDataV")).toJSON([]);const r=new H;return yield r.RetrieveAll(),JSON.stringify(r)})}Save_TextBox_X(i,r,n,N,C){return D(this,null,function*(){var R,A;const e=new G;if(e.Icon="icon-user",e.ModuleNo=r,e.ModuleNoT=this.GetSortName(r),e.SystemNo=this.SystemNo,e.SetPara("EnName","TS.GPM.MenuGenerPage"),i=="DictDtlView"){const t=new g(n);if((yield t.IsExits())==!0)return new l(m.Message,"菜单ID:["+n+"]已经存在");if(t.setPKVal(C),(yield t.RetrieveFromDBSources())==0)return new l(m.Message,"表单ID:["+C+"]不存在.")}if(i=="DictDtlView.SelectFrmDtl"){const t=new g;t.No=this.RequestVal("tb2","DictDtlView"),t.Name=this.RequestVal("tb1","DictDtlView");const o=this.RequestVal("tb3","DictDtlView"),a=new x(o);yield a.RetrieveFromDBSources(),t.DictID=a.No,t.DictName=a.Name,t.DictDtlID=n,t.DictDtlName=N,yield t.Insert(),e.MenuModel="DictDtlView",e.Name=t.Name,e.FrmID=t.No,e.No=t.No,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.DictDtlView"),e.Tag1=N,e.Alias="DictDtlView_"+t.No,e.UrlPath="/@/CCFast/CCBill/SearchDict.vue",e.UrlExt="/DictDtlView_"+t.No+"?EnName="+t.No,yield e.Insert();const w=M.UrlEn("TS.CCBill.DictDtlView",t.No);return new l(m.GoToUrl,w,"属性")}if(i=="FlowDtlView"){if((yield new g(n).IsExits())==!0)return new l(m.Message,"菜单ID:["+n+"]已经存在");if((yield new L(C).IsExits())==!1)return new l(m.Message,"流程编号错误:"+C)}if(i=="FlowDtlView.SelectFlowDtl"){const t=new z;t.No=this.RequestVal("tb2","FlowDtlView"),t.Name=this.RequestVal("tb1","FlowDtlView");const o=this.RequestVal("tb3","FlowDtlView"),a=new L(o);yield a.RetrieveFromDBSources(),t.FlowNo=a.No,t.DictID="ND"+Number.parseInt(a.No+"01"),t.DictName=a.Name,t.DictDtlID=n,t.DictDtlName=N,yield t.Insert(),e.MenuModel="FlowDtlView",e.Name=t.Name,e.FrmID=t.No,e.No=t.No,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.FlowDtlView"),e.Tag1=N,e.Alias="FlowDtlView_"+t.No,e.Name=t.Name,e.UrlExt="/"+t.No+"?displayMode=table&FrmID="+t.No,e.UrlPath="/src/CCFast/CCBill/SearchDict.vue",e.FrmID=t.No,e.ListModel=0,e.WorkType="0",yield e.Insert();const w=M.UrlEn("TS.CCBill.FlowDtlView",t.No);return new l(m.GoToUrl,w,"属性")}if(i=="View"){const t=new x;if(t.No=N,(yield t.IsExits())==!0)return new l(m.Message,"ID:"+N+"已经存在,请重命名.");const o=new S("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");o.AddPara("TB_Name",n),o.AddPara("TB_No",N),o.AddPara("DDL_DBSrc","local"),o.AddPara("FK_FrmSort",r),o.AddPara("EntityType",100);const a=yield o.DoMethodReturnString("NewFrmGuide_Create_DBList");if(a.includes("err@")==!0)return new l(m.Message,a);e.MenuModel=i,e.Name=n,e.FrmID=N,e.No=N,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.DBEntity"),e.Tag1=N,e.Alias="View_"+N,e.UrlPath="/@/WF/views/Search.vue",e.UrlExt="/WF/Comm/Search?EnName="+N,yield e.Insert();const w=M.UrlEn("TS.CCBill.DBEntity",N);return new l(m.GoToUrl,w,"属性")}if(i=="GenerListEn"){e.MenuModel=i,e.Name=n;const t=new J;t.No=B.GenerGUID(),t.Name=n,yield t.Insert(),e.No=t.No,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.GenerListEn"),e.Tag1=t.No,e.Alias=r+"_"+t.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/WF/Comm/GenerList_${t.No}?EnName=GL_GLEn&EnID=`+t.No+"&Title="+t.Name,e.MobileUrlExt="self://CCMobile/GenerList?EnName=GL_GLEn&EnID="+t.No+"&Title="+t.Name,yield e.Insert();const o=M.UrlEn("TS.CCBill.GenerListEn",t.No);return new l(m.GoToUrl,o,"设计通用列表")}const f=["TabPage.Ens.Paras","DataV.Ens.Paras","Entity.EnName.CompentType.Paras","Search.EnName.Paras","GPN.Ens.Paras","TreeEns.Ens.Paras","GL.Ens.Paras","PG.Ens.Paras","Tabs.Ens.Paras"],P=new Map([["DataV",{file:"/@/views/data_visualization/index.vue",urlPrefix:"/WF/Comm/DataV",MUrlPrefix:"CCMobile/DataV",factory:yield d("ClassFactoryOfDataV")}],["TabPage",{file:"/@/components/Tabs/index.vue",urlPrefix:"/WF/Comm/Tabs",MUrlPrefix:"CCMobile/Tabs",factory:yield d("ClassFactoryOfTabs")}],["Search",{file:"/@/WF/Comm/Search.vue",urlPrefix:"/WF/Comm/Search",MUrlPrefix:"CCMobile/Search",factory:yield d("ClassFactory")}],["Group",{file:"/@/WF/Comm/Group.vue",urlPrefix:"/WF/Comm/Group",factory:yield d("ClassFactory")}],["Tree",{file:"/@/WF/Comm/Tree.vue",urlPrefix:"/WF/Comm/Tree",factory:yield d("ClassFactory")}],["GPN",{file:"/@/WF/Comm/UIEntity/GroupPageNew.vue",urlPrefix:"/WF/Comm/GroupPageNew",factory:yield d("ClassFactoryOfGroupPageNew")}],["TreeEns",{file:"/@/WF/Comm/TreeEns.vue",urlPrefix:"/WF/Comm/TreeEns",factory:yield d("ClassFactoryOfPageBaseTreeEns")}],["GL",{file:"/@/WF/views/GenerList.vue",urlPrefix:"/WF/Comm/GenerList",factory:yield d("ClassFactoryOfGenerList")}],["PG",{file:"/@/WF/Comm/PanelGroup.vue",urlPrefix:"/WF/Comm/PanelGroup",factory:yield d("ClassFactoryOfPanelGroup")}]]);if(f.includes(i)){const t=i.split(".")[0],o=i.split(".")[1],a=P.get(t);if(!a)return u.error("抱歉，你输入的类型不存在"),new l(m.DoNothing,null);const{file:w,urlPrefix:E,MUrlPrefix:_,factory:W}=a,F=this.RequestVal("tb1",t+"."+o),I=yield W.GetEn(F);if(e.ModuleNo=r,e.Name=((R=I==null?void 0:I._enMap)==null?void 0:R.EnDesc)||I.PageTitle,e.Alias=r+"_"+F,e.UrlPath=w,e.UrlExt=E+"?EnName="+F+"&"+n,e.SystemNo=this.SystemNo,e.MenuModel=s.FixedUrl,_){const v=n.trim().startsWith("&")?"":"&";e.MobileUrlExt="self://"+_+"?EnName="+F+v+n}return e.IsEnable=1,F.includes("DataV_")==!0&&(e.Icon=" icon-pie-chart"),F.includes("GPN_")==!0&&(e.Icon=" icon-doc"),F.includes("Tabs_")==!0&&(e.Icon=" icon-wallet"),F.includes("GL_")==!0&&(e.Icon=" icon-playlist"),F.includes("TreeEns_")==!0&&(e.Icon=" icon-organization"),F.includes("Tree_")==!0&&(e.Icon=" icon-organization"),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i==="Entity.EnName.componentName.Paras"){const t="/@/WF/Comm/",o=this.RequestVal("tb1","Entity.EnName"),a=this.RequestVal("tb1","Entity.EnName.componentName"),E=yield(yield d("ClassFactory")).GetEn(o);if(e.ModuleNo=r,e.Name=((A=E==null?void 0:E._enMap)==null?void 0:A.EnDesc)||E.PageTitle,e.Alias=r+"_"+o,e.UrlPath=t+a+".vue",n+="",n=n.trim(),n.length===0){const _=o.lastIndexOf(".");n=o.substring(_)+a}return e.UrlExt=B.GenerGUID().substring(5)+"?EnName="+o,typeof N=="string"&&N.trim().length>0&&(e.UrlExt=n+"?EnName="+o+"&"+N.replace(/\?/g,"").replace(/^&+/g,"")),e.SystemNo=this.SystemNo,e.MenuModel=s.FixedUrl,e.IsEnable=1,a=="Group"&&(e.Icon="icon-pie-chart"),a=="Search"&&(e.Icon="icon-magnifier"),a=="Ens"&&(e.Icon="icon-pencil"),a=="TabPage"&&(e.Icon="icon-wallet"),a=="Tree"&&(e.Icon="icon-organization"),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.SelfUrl){e.ModuleNo=r,e.Name=n,e.UrlPath=N,e.UrlExt=C,e.SystemNo=this.SystemNo,e.MenuModel=s.SelfUrl,e.IsEnable=1;const t=new S("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner");return t.AddPara("name",n),t.AddPara("flag",!0),e.Alias=yield t.DoMethodReturnString("ParseStringToPinyin"),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i==="LinkFlow.FlowNo"){const t=this.RequestVal("tb1","LinkFlow"),o=n,a=new j(o);return yield a.Retrieve(),e.MenuModel="RefFlow",t=="Home"&&(e.Name="主页:"+a.Name,e.Alias=r+"_GL_CC"+a.No,e.UrlPath="/src/WF/Comm/En.vue",e.UrlExt=`/Flow_Home_${a.No}?EnName=TS.TSClass.FlowOneSetting&PKVal=${a.No}`),t=="FlowSearch"&&(e.Name=a.Name+"查询",e.Alias="SearchFlow"+a.No,e.UrlPath="/src/WF/Rpt/SearchFlow.vue?FlowNo="+a.No,e.UrlExt=`/SearchFlow_${a.No}?FlowNo=${a.No}`,e.Icon="icon-magnifier-add"),t=="FlowGroup"&&(e.Name=a.Name+"分析",e.Icon="icon-chart",e.Alias="FlowGroup"+a.No,e.UrlPath="/src/WF/Rpt/GroupFlow.vue?FlowNo="+a.No,e.UrlExt=`/GroupFlow_${a.No}?FlowNo=${a.No}`),t=="Start"&&(e.Alias=r+"_"+o,e.UrlPath="",e.UrlExt="self://WF/MyFlow?FlowNo="+o,e.Name="发起:"+a.Name,e.Icon="icon-paper-plane",e.MobileUrlExt=`self://CCMobile/MyFlow?FlowNo=${o}&Title=待办&FK_Flow=${a.No}`),t=="Todolist"&&(console.log(a.Name),e.Name="待办:"+a.Name,e.Alias=r+"_GL_Todolist"+a.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/GL_Todolist_${o}?EnName=GL_Todolist&FlowNo=${a.No}`,e.Icon="icon-clock",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Todolist&FlowNo=${o}&Title=待办&FK_Flow=${a.No}`),t=="Runing"&&(e.Name="在途:"+a.Name,e.Alias=r+"_GL_Runing"+a.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/GL_Running_${o}?EnName=GL_Runing&FlowNo=${a.No}`,e.Icon="icon-hourglass",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Running&FlowNo=${o}&Title=在途&FK_Flow=${a.No}`),t=="Complete"&&(e.Name="已完成:"+a.Name,e.Alias=r+"_GL_Complete"+a.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/GL_Complete_${o}?EnName=GL_Complete&FlowNo=${a.No}`,e.Icon="icon-check",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Complete&FlowNo=${o}&Title=已完成&FK_Flow=${a.No}`),t=="CC"&&(e.Name="抄送:"+a.Name,e.Alias=r+"GL_CC"+a.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/GL_CC_${o}?EnName=GL_CC&FlowNo=${a.No}`,e.Icon="icon-bag",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_CC&FlowNo=${o}&Title=抄送&FK_Flow=${a.No}`),e.ModuleNo=r,e.SystemNo=this.SystemNo,e.MenuModel="RefFlow",e.FlowNo=a.No,e.IsEnable=1,e.SetPara("FlowNo",a.No),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i==="EntityNoNameLink.FrmID"){const t=this.RequestVal("tb1","EntityNoNameLink"),o=n,a=new x(o);return yield a.Retrieve(),t=="Home"&&(e.Name="主页:"+a.Name,e.Alias=r+"_Dict_Home_"+a.No,e.UrlPath="/@/WF/Comm/En.vue",e.UrlExt=`/Dict_Home_${a.No}?EnName=TS.CCBill.DictSettingOne&PKVal=${a.No}`),t=="Search"&&(e.Name="列表:"+a.Name,e.Alias=r+"_List_"+a.No,e.UrlPath="/@/CCFast/CCBill/SearchEntityNoName.vue",e.UrlExt=`/Dict_List_${a.No}?FrmID=${a.No}`),t=="Group"&&(e.Name="分析:"+a.Name,e.Alias=r+"_Analy_"+a.No,e.UrlPath="/@/CCFast/CCBill/SearchDict.vue",e.UrlExt=`/Dict_Analy_${a.No}?FrmID=${a.No}&displayMode=group`),t=="Rpt"&&(e.Name="报表:"+a.Name,e.Alias=r+"_Rpt_"+a.No,e.UrlPath="/@/CCFast/CCBill/SearchDict.vue",e.UrlExt=`/Dict_Rpt_${a.No}?FrmID=${a.No}&displayMode=rpt`),t=="BS"&&(e.Name="大屏:"+a.Name,e.Alias=r+"_BigScreen_"+a.No,e.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",e.UrlExt=`/Dict_BigScreen_${a.No}?PageID=${a.No}`),e.ModuleNo=r,e.SystemNo=this.SystemNo,e.MenuModel=s.SelfUrl,e.IsEnable=1,yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i==="BillLink.FrmID"){const t=this.RequestVal("tb1","BillLink"),o=n,a=new x(o);return yield a.Retrieve(),t=="Home"&&(e.Name="主页:"+a.Name,e.Alias=r+"_Dict_Home_"+a.No,e.UrlPath="/@/WF/Comm/En.vue",e.UrlExt=`/Dict_Home_${a.No}?EnName=TS.CCBill.BillSettingOne&PKVal=${a.No}`),t=="Search"&&(e.Name="列表:"+a.Name,e.Alias=r+"_List_"+a.No,e.UrlPath="/@/CCFast/CCBill/SearchBill.vue",e.UrlExt=`/Dict_List_${a.No}?FrmID=${a.No}`),t=="Group"&&(e.Name="分析:"+a.Name,e.Alias=r+"_Analy_"+a.No,e.UrlPath="/@/CCFast/CCBill/SearchBill.vue",e.UrlExt=`/Dict_Analy_${a.No}?FrmID=${a.No}&displayMode=group`),t=="Rpt"&&(e.Name="报表:"+a.Name,e.Alias=r+"_Rpt_"+a.No,e.UrlPath="/@/CCFast/CCBill/SearchBill.vue",e.UrlExt=`/Dict_Rpt_${a.No}?FrmID=${a.No}&displayMode=rpt`),t=="BS"&&(e.Name="大屏:"+a.Name,e.Alias=r+"_BigScreen_"+a.No,e.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",e.UrlExt=`/Dict_BigScreen_${a.No}?PageID=${a.No}`),e.ModuleNo=r,e.SystemNo=this.SystemNo,e.MenuModel=s.SelfUrl,e.IsEnable=1,yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.StandAloneFlow){const t=new S("BP.WF.HttpHandler.WF_GPM_CreateMenu");t.AddPara("SortNo",r),t.AddPara("FlowName",n),t.AddPara("FlowDevModel",0),t.AddPara("ModuleNo",r);const o=yield t.DoMethodReturnString("StandAloneFlow_Save");if(typeof o=="string"&&o.startsWith("err@")){alert(o);return}return e.ModuleNo=r,e.Name=n,e.UrlExt=N,e.MenuModel=s.StandAloneFlow,yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.RptWhite)return e.Name=n,e.MenuModel=s.RptWhite,e.IsEnable=1,e.Icon="icon-screen-desktop",e.SetPara("EnName","TS.CCFast.Rpt3D"),e.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",yield e.Insert(),e.UrlExt="/RptWhite"+e.No.substring(0,6)+"?PageID="+e.No,yield e.Update(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null);if(i==="SFTable")return e.Name=N,e.MenuModel="SFTable",e.IsEnable=1,e.Icon="icon-screen-desktop",e.UrlPath="/src/WF/Admin/FrmLogic/SFTable/DictNoName.vue",yield e.Insert(),e.UrlExt="/DictNoName?FK_SFTable="+n,yield e.Update(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null);if(i===s.RptBlue){e.Name=n,e.Tag1=Z(),e.MenuModel=s.RptBlue,e.IsEnable=1,e.Icon="icon-screen-desktop",e.SetPara("EnName","TS.CCFast.RptBlue"),e.UrlPath="/src/CCFast/Views/RptBlueMain.vue",e.path="#/chart/home/"+e.Tag1,yield e.Insert(),e.UrlExt="/RptBlue"+e.No.substring(0,6)+"?PageID="+e.No,yield e.Update();const t=new S("bp.wf.httphandler.third.Third_GoView");t.AddPara("myPk",e.Tag1);const o=yield t.DoMethodReturnString("CreateProject");return console.log(o),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.Tabs)return e.Name=n,e.MenuModel=s.Tabs,e.IsEnable=1,yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null);if(i===s.Rpt3D)return e.Name=n,e.Icon="icon-screen-desktop",e.MenuModel=s.Rpt3D,e.SetPara("EnName","TS.CCFast.Rpt3D"),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null);if(i===s.FlowUrl){alert("未实现");return}if(i===s.Func){const t=new q;return t.Name=n,t.FuncID=N,yield t.Insert(),e.Name=t.Name,e.MenuModel=s.Func,e.Icon="icon-energy",e.UrlExt=t.No,e.SetPara("EnName","TS.CCFast.Func"),e.SetPara("EnPKVal",t.No),e.No=t.No,yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i==="Dict"){const t=N,o=n,a=new S("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");return a.AddPara("TB_No",t),a.AddPara("TB_Name",o),a.AddPara("TB_PTable",t),a.AddPara("EntityType",2),yield a.DoMethodReturnString("NewFrmGuide_Create"),e.Name=o,e.UrlExt=t+"?displayMode=table&FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchDict.vue",e.FrmID=t,e.MenuModel=s.Dict,e.ListModel=0,e.WorkType="0",e.SetPara("EnName","TS.CCBill.FrmDict"),e.SetPara("EnPKVal",t),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i==="EntityNoName"){const t=N,o=n,a=new S("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");return a.AddPara("TB_No",t),a.AddPara("TB_Name",o),a.AddPara("TB_PTable",t),a.AddPara("EntityType",5),yield a.DoMethodReturnString("NewFrmGuide_Create"),e.Name=o,e.UrlExt=t+"?displayMode=table&FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchEntityNoName.vue",e.FrmID=t,e.MenuModel=s.EntityNoName,e.ListModel=0,e.WorkType="0",e.SetPara("EnName","TS.CCBill.FrmEntityNoName"),e.SetPara("EnPKVal",t),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.DBList){const t=N,o=n,a=new S("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");a.AddPara("TB_No",t),a.AddPara("TB_Name",o),a.AddPara("TB_PTable",t),a.AddPara("EntityType",2);debugger;const w=yield a.DoMethodReturnString("NewFrmGuide_Create_DBList");if(typeof w=="string"&&w.startsWith("err@")){u.error(w);return}e.Name=o,e.UrlExt=t+"?FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchDBList.vue",e.MenuModel=s.DBList,e.FrmID=t,e.ListModel=0,e.WorkType="0",e.Icon="icon-book-open",yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权.");const E=M.UrlEn("TS.CCBill.DBList",t);return new l(m.GoToUrl,E)}if(i===s.DictCopy){alert("未翻译..");return}if(i===s.Bill){const t=N,o=n,a=new S("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");return a.AddPara("TB_No",t),a.AddPara("TB_Name",o),a.AddPara("TB_PTable",t),a.AddPara("EntityType",1),yield a.DoMethodReturnString("NewFrmGuide_Create"),e.Name=o,e.UrlExt=t+"?displayMode=table&FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchBill.vue",e.FrmID=t,e.MenuModel=s.Bill,e.ListModel=0,e.WorkType="0",e.SetPara("EnName","TS.CCBill.FrmBill"),e.SetPara("EnPKVal",t),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.DictRef){alert("未翻译..");return}if(i===s.DictTable){const t=new U;if(t.No=N,t.Name=n,t.No==n||t.Name==""){alert("err@名称与编号不能为空.");return}if(yield t.IsExits()){u.warning("编号已经存在["+t.No+"]请使用其他的编号.");return}return t.DBSrcType="SysDict",t.CodeStruct=0,yield t.Insert(),e.Name=t.Name,e.UrlExt=t.No,e.MenuModel=s.DictTable,e.SystemNo=this.SystemNo,e.SetPara("CodeStruct",0),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.DictTableTree){const t=new U;if(t.No=N,t.Name=n,t.No==n||t.Name==""){alert("err@名称与编号不能为空.");return}if(yield t.IsExits()){alert("编号已经存在["+t.No+"]请使用其他的编号.");return}return t.SrcType="SysDict",t.CodeStruct=1,e.SetPara("CodeStruct",1),yield t.Insert(),e.Name=t.Name,e.UrlExt=t.No,e.MenuModel=s.DictTableTree,yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.Task)return e.Name=n,e.UrlExt="/src/CCFast/Task/Task.htm",e.MenuModel="Task",e.Mark="Task",e.Icon="icon-note",e.SetPara("EnName","TS.GPM.MenuExt"),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null);if(i===s.Info){const t=new G;t.ModuleNo=r,t.SystemNo=this.SystemNo,t.Name=n,t.UrlExt="/src/WF/Comm/Search.vue?EnsName=TS.CCOA.CCInfo.Info",t.MenuModel="Info",t.Mark="Info",t.Icon="icon-note",t.Insert();const o=new G;return o.ModuleNo=r,o.SystemNo=this.SystemNo,o.Name=n+"类型",o.UrlExt="/src/WF/Comm/Ens.vue?EnsName=TS.CCOA.CCInfo.InfoType",o.MenuModel="Info",o.Mark="Info",o.Icon="icon-note",o.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)}if(i===s.Notepad)return e.Name=n,e.UrlExt="/src/CCFast/Notepad/Notepad.htm",e.MenuModel="Notepad",e.Mark="Notepad",e.Icon="icon-note",e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null);if(i===s.KnowledgeManagement)return e.Name=n,e.UrlExt="/src/CCFast/KnowledgeManagement/Default.htm",e.MenuModel="KnowledgeManagement",e.Mark="KnowledgeManagement",e.Icon="icon-eyeglass",e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null);if(i===s.WorkRec)return e.ModuleNo=r,e.Name=n,e.UrlPath="/@/WF/Comm/Search.vue",e.MobileUrlExt="/@/CCMobile/Comm/Search.vue",e.UrlExt="/WF/Comm/Search?EnName=TS.CCOA.WorkLog.WorkRec&1=1",e.SystemNo=this.SystemNo,e.MenuModel="WorkRec",e.IsEnable=1,e.Alias=B.GenerGUID(),yield e.Insert(),u.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new l(m.CloseAndReload,null)})}}export{p as GPN_Menu};
