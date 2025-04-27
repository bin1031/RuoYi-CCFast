var K=Object.defineProperty;var q=(y,E,a)=>E in y?K(y,E,{enumerable:!0,configurable:!0,writable:!0,value:a}):y[E]=a;var c=(y,E,a)=>q(y,typeof E!="symbol"?E+"":E,a);var A=(y,E,a)=>new Promise((l,r)=>{var N=M=>{try{e(a.next(M))}catch(G){r(G)}},P=M=>{try{e(a.throw(M))}catch(G){r(G)}},e=M=>M.done?l(M.value):Promise.resolve(M.value).then(N,P);e((a=a.apply(y,E)).next())});import{P as J,F,cu as i,G as s,l as m,bj as B,C as D,W as p,B as j,H as I}from"./entry/index-B5LEtuKi-1745719132088.js";import{Menu as g}from"./Menu-Bg8EmfMk.js";import{Func as z}from"./Func-DBHBnjVj.js";import{SFTable as b}from"./SFTable-B9Lk_N0D.js";import{useClassFactoryLoader as S}from"./useClassFactoryLoader-V-DeV53n.js";import{D as L}from"./DBAccess-BagjaTXw.js";import{GenerListEn as Q}from"./GenerListEn-CqB4e-3s.js";import{GloComm as T}from"./GloComm-BKiGzs2a.js";import{MapData as R}from"./MapData-C4XmYpUI.js";import{Flow as Z}from"./Flow-CRRxw4qn.js";import{FlowAdm as O}from"./FlowAdm-FJYiAuf1.js";import{FlowDtlView as X}from"./FlowDtlView-B9OBeo6D.js";import{buildShortUUID as Y}from"./uuid-CODpppBC.js";import{FrmDtlView as W}from"./FrmDtlView-7ZfBjhSi.js";import{GPN_NewFlow as x}from"./GPN_NewFlow-DaZ8BGKU.js";import{FlowDevModel as V}from"./EnumLab-CsLi93T0.js";import{FlowSort as ee}from"./FlowSort-CzbPXOfd.js";import{MySystem as $}from"./MySystem-CTiL_IWJ.js";import{FrmSort as te}from"./FrmSort-B2SC-lSM.js";import C from"./GPNMenuExt-Ck89kZdq.js";import{b as d}from"./antd-Dk_xkhQn.js";import"./vue-DLQVkvFQ.js";import"./PCenter-DHgek4si.js";import"./PowerCenter-BR1xzJbI.js";import"./SFDBSrc-CkRKe1Gx.js";import"./SFPara-Dfy--2d4.js";import"./SFColumn-DWxwR2iL.js";import"./DataBankBase-DAXNOg-7.js";import"./MapAttr-Cd0iXwPe.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./FrmAdm-Ccdw0vx8.js";import"./PageBaseGenerList-CvWOmLtK.js";import"./FrmTrack-DvGWnOCG.js";import"./GL_VSTOFrm-D6Zj0Mag.js";import"./MapDtl-CbXq5L6h.js";import"./PG_Module2Menu-DmonW_Su.js";import"./PageBasePanelGroup-Ddva7yj4.js";import"./Module-CFuE_ZAj.js";import"./FrameworkExt-CCcdiwaa.js";import"./BaseEntityExt-3AR52S3C.js";import"./ModuleLang-j3WuWffX.js";import"./MapFrmFool-DoLpPAIF.js";import"./GPE_PageLoadFullMainTable-DK3ntPUh.js";import"./MapExt-wcbNvJZf.js";import"./PageLoadFull-Cq5lQr5j.js";import"./PageBaseGroupEdit-D3ecndIy.js";import"./Help-D0bDMZWg.js";import"./FrmPrintTemplate-D_B762nn.js";import"./FrmPrintDB-DCFFE-ze.js";import"./MapDataVer-BxfG4_Io.js";import"./AttrString-CIM8b5vu.js";import"./AttrHide-wcipEdjd.js";import"./AttrEnum-arsKGq6a.js";import"./AttrNum-Y9b-JZzV.js";import"./AttrSFSQL-cC_CaBcx.js";import"./AttrDT-CaTaH7Op.js";import"./GPE_FrmReferencePanel-BcjudQjq.js";import"./GPN_FrmExpImp-D4Vh6stA.js";import"./Entity-BEAtareF.js";import"./Request-uMNPLPY9.js";import"./form-7E12diu0.js";import"./GroupField-D05xl50Y.js";import"./EntityOID-qP61R6ie.js";import"./download-C7u9wyui.js";import"./base64Conver-t-3tszFb.js";import"./BSEntities-DjqZBIP4.js";import"./Node-RrJiDjKR.js";import"./EntityNodeID-Fcpu07D1.js";import"./GroupFieldLang-_RH50VjL.js";import"./MapAttrLang-b7glxvyw.js";import"./MapDtlLang-C-baU92P.js";import"./FrmAttachmentLang-Bctg5hjO.js";import"./FrmAttachment-6TL_EO6K.js";import"./SysEvent-C8JH5pUm.js";import"./GPE_FrmBodySecret-CBuzpUD0.js";import"./GPE_FrmWorkModel-BERDPJ3j.js";import"./GPE_FrmType-DtZxSCrP.js";import"./SysEnumLang-CeXVwTNf.js";import"./FrmOrg-BZNKGXiU.js";import"./MenuLang-Ctlxreak.js";import"./MySystemLang-DdLkVUKd.js";class Gt extends J{constructor(){super("GPN_Menu");c(this,"LinkFlowFunc",`
#### 帮助
1. xxxxxx.
`);c(this,"Components",`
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
1. 选择一个实体类。
#### 找不到您创建的TS实体类?
- 原因1：未注册到 \`/src/bp/da/ClassFactory.ts\`里面去。
- 解决：在文件\`/src/bp/da/ClassFactory.ts\`中加入您创建的TS类。
- 原因2：未使用规范的命名（classId）。
- 解决： 使用系统规范的命名，以【TS.Demo.Student】为例，系统固定写法是TS.文件路径.文件名。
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
`);c(this,"DBSrcSearch",`
#### 帮助
- 把数据源查询作为视图的数据.
`);c(this,"WorkRec",`
#### 工作日志 
 -  定义：记录工作的日志
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/WorkRec.png "屏幕截图.png") 
  `);this.PageTitle="新建菜单",this.ForEntityClassID="TS.GPM.Menu"}Init(){return A(this,null,function*(){this.AddGroup("A","流程","","公文、请假、订单、物联网流程"),this.TextBox1_Name("JiJian","极简模式",x.JiJian,"流程名称","我的极简流程"),this.AddIcon("icon-paper-plane","JiJian"),this.TextBox1_Name("Profession","专业模式",x.Profession,"流程名称","我的专业流程"),this.AddIcon("icon-plane","Profession"),this.TextBox1_Name("RefOneFrmTree","绑定单表单",x.RefFrm,"流程名称","我的单表单流程"),this.AddIcon("icon-notebook","RefOneFrmTree"),this.SelectItemsByGroupList("RefOneFrmTree.SelectOneFrm","选择表单",x.RefFrm_SelectOneFrm,!1,F.srcFrmTree,F.srcBindFrmList);const a=T.UrlGPN("GPN_ImpFlow",this.SystemNo);this.AddGoToUrl("FlowImp","导入流程",a),this.AddIcon("icon-arrow-down-circle","FlowImp");const l=T.UrlTreeEns("TreeEns_FrmSort2Frm","");this.AddGoToUrl("Frms","表单库",l),this.AddIcon("icon-paper-plane","Frms");const r=T.UrlTreeEns("TreeEns_FlowSort2Flow","");this.AddGoToUrl("Flows","流程库",r),this.AddIcon("icon-paper-plane","Flows"),this.SelectItemsByList("LinkFlow","引入单流程组件",this.HelpTodo,!1,C.GenerFlowFunc()),this.AddIcon("icon-link","LinkFlow"),this.SelectItemsByGroupList("LinkFlow.FlowNo","选择流程",this.HelpTodo,!1,F.srcFlowSorts,F.srcFlows,!1),this.SelectItemsByList("LinkFlowFunc","引入流程菜单(系统)",this.LinkFlowFunc,!1,C.GenerFlowMenu()),this.AddIcon("icon-link","LinkFlowFunc"),this.AddGroup("B","单据","","报销单、出库单、出门单,具有单号,标题字段的表单."),this.TextBox2_NameNo(i.Bill,"创建单据",this.DocBill,"Bill_","编号","名称","维修单"),this.AddIcon("icon-event","Bill"),this.SelectItemsByList("BillLink","引入单据组件",this.HelpTodo,!1,C.BillFunc()),this.AddIcon("icon-link","BillLink"),this.SelectItemsByGroupList("BillLink.FrmID","选择单据","选择单据",!1,F.srcFrmTree,F.srcFrmListOfBill),this.FileUpload("BillImp","导入单据实体模板",this.HelpTodo,"请上传单据模板."),this.AddIcon("icon-cloud-upload","BillImp"),this.TextBox2_NameNo("AskFrm","创建调查问卷(规划中)",this.DocEntityNoName,"Tree_","编号","名称","商品类别"),this.AddIcon("icon-bubbles","AskFrm"),this.AddGroup("C","实体","","资产、学生、车辆,具有编号、名称字段的表单."),this.TextBox2_NameNo("EntityNoName","创建实体",this.DocEntityNoName,"En_","编号","名称","学生台账"),this.AddIcon("icon-notebook","EntityNoName"),this.TextBox2_NameNo("EntityTree","创建树实体(规划中)",this.DocEntityNoName,"Tree_","编号","名称","商品类别"),this.AddIcon("icon-organization","EntityTree"),this.SelectItemsByList("EntityNoNameLink","引入实体组件",this.HelpTodo,!1,C.EntityNoNameFunc()),this.AddIcon("icon-link","EntityNoNameLink"),this.SelectItemsByGroupList("EntityNoNameLink.Ref","选择实体","选择要导入的实体",!1,F.srcFrmTree,F.srcFrmEntityNoName),this.AddIcon("GenerListEn","icon-wallet"),this.SelectItemsByList("SFTable","内置字典维护","把内置字典维护的连接增加到菜单上.",!1,F.SQLSFTableSysDict),this.AddIcon("icon-link","SFTable"),this.AddGroup("D","高代码","","TS全栈配置开发,无Vue3,基于13个页面模式,写文档一样编程."),this.AddBlank("Entity","Entity数据实体",this.Search),this.AddTableByOptions({no:"Entity.EnName",name:"选择实体",columns:C.TableCols(),helpDocs:"选择实体(单选)",IsMultiSelect:!1,srcOfList:yield C.GenerEnsList("Entity")}),this.Table("Entity.EnName.componentName","组件类型",this.Search_Ens,!1,C.GenerEntitySort()),this.TextBox2_NameNo("Entity.EnName.componentName.Paras","路径及参数",this.Search_Ens_Paras,"","参数","URL定义",""),this.AddBlank("GPN","GPN新建组件",this.GPN),this.SelectItemsByList("GPN.Ens","选择实体",this.GPN_Ens,!1,yield C.GenerEnsList("GPN")),this.TextBox1_Name("GPN.Ens.Paras","可选参数",this.GPN_Ens_Paras,"参数","&1=1"),this.AddBlank("TreeEns","TreeEns树干叶子组件",this.TreeEns),this.SelectItemsByList("TreeEns.Ens","选择实体",this.TreeEns_Ens,!1,yield C.GenerEnsList("TreeEns")),this.TextBox1_Name("TreeEns.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("GL","GL通用列表组件",this.TreeEns),this.SelectItemsByList("GL.Ens","选择实体",this.TreeEns_Ens,!1,yield C.GenerEnsList("GL")),this.TextBox1_Name("GL.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("PG","PG实体分组展示组件",this.TreeEns),this.SelectItemsByList("PG.Ens","选择实体",this.TreeEns_Ens,!1,yield C.GenerEnsList("PG")),this.TextBox1_Name("PG.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("TabPage","Tabs页面",this.TabsEns),this.SelectItemsByList("TabPage.Ens","选择实体",this.TabsEns,!1,yield C.GenerEnsList("Tabs")),this.TextBox1_Name("TabPage.Ens.Paras","可选参数",this.TabsEns,"参数","&1=1"),this.AddBlank("DataV","DataV大屏实体",this.TabsEns),this.Table("DataV.Ens","选择实体",this.TabsEns,!1,yield C.GenerEnsList("DataV")),this.TextBox1_Name("DataV.Ens.Paras","可选参数",this.TabsEns,"参数","&1=1"),this.AddBlank("OpenHelp","帮助","#### 帮助地址:  - https://docs.qq.com/doc/DRGZzblhkdWlOZXFG ","icon-support"),this.AddGroup("E","大屏列表"),this.TextBox1_Name(i.RptWhite,"信息窗/大屏(白色风格)",this.DocRptwhite,"页面名称","统计分析"),this.TextBox1_Name(i.RptBlue,"信息窗/大屏(蓝色风格)",this.DocRptblue,"大屏名称","大屏展示"),this.TextBox2_NameNo("DBList","创建数据源列表",this.DBList,"DB_","编号","名称","人员台账"),this.TextBox1_Name("GenerListEn","GLEn通用列表组件",this.DBList,"输入名称","我的列表","请输入列表名称."),this.AddGroup("F","视图"),this.TextBox2_NameNo("View","自定义视图",this.HelpTodo,"View_","输入ID","输入名称","我的视图"),this.TextBox2_NameNo("FrmEntityDtlView","实体从表",this.HelpTodo,"View_","请输入视图ID","输入视图名称",""),this.SelectItemsByGroupList("FrmEntityDtlView.SelectFrm","选择实体","选择实体",!1,F.srcFrmTree,F.srcFrmEntityNoName),this.SelectItemsByList("FrmEntityDtlView.SelectFrm.Dtl","选择从表",this.HelpTodo,!1,()=>F.SQLOfDtls(this.RequestVal("tb1","FrmEntityDtlView.SelectFrm"))),this.TextBox2_NameNo("FrmBillDtlView","单据从表",this.HelpTodo,"View_","请输入视图ID","输入视图名称",""),this.SelectItemsByGroupList("FrmBillDtlView.SelectFrm","选择实体","选择实体",!1,F.srcFrmTree,F.srcFrmListBill),this.SelectItemsByList("FrmBillDtlView.SelectFrm.Dtl","选择从表",this.HelpTodo,!1,()=>F.SQLOfDtls(this.RequestVal("tb1","FrmBillDtlView.SelectFrm"))),this.TextBox3_NameNoNote("FlowDtlView","流程从表",this.HelpTodo,"View_","请输入视图ID","输入视图名称","输入流程编号","流程从表视图"),this.SelectItemsByList("FlowDtlView.SelectFlowDtl","选择从表",this.HelpTodo,!1,()=>{const N="ND"+Number.parseInt(this.RequestVal("tb3","FlowDtlView"))+"01";return F.SQLOfDtls(N)}),this.AddIcon("FlowDtlView","icon-grid"),this.TextBox2_NameNo("DBSrcSearch","数据源查询",this.DBSrcSearch,"View_","请输入视图ID","输入视图名称",""),this.SelectItemsByGroupList("DBSrcSearch.Select","选择查询",this.HelpTodo,!1,F.srcDBSrc,F.srcDBSFSearch),this.AddGroup("G","页面引用"),this.TextBox3_NameNoNote(i.SelfUrl,"自定义URL菜单",this.DocSelfUrl,null,"指向文件","链接标签","URL地址","我的链接"),this.TextBox1_Name(i.Tabs,"Tabs页面容器",this.DocTab,"名称","我的tab容器页"),this.AddGroup("H","OA应用"),this.TextBox1_Name(i.Info,"信息发布",this.Info,"名称","信息发布"),this.TextBox1_Name(i.Notepad,"记事本",this.Notepad,"名称","记事本"),this.TextBox1_Name(i.KnowledgeManagement,"知识库",this.KnowledgeManagement,"名称","知识库"),this.TextBox1_Name(i.WorkRec,"工作日志",this.WorkRec,"名称","工作日志"),this.AddIcon("icon-link","book-open"),this.AddIcon("icon-heart","Entity"),this.AddIcon("icon-docs","GPN"),this.AddIcon("icon-control-pause","TreeEns"),this.AddIcon("icon-cup","GL"),this.AddIcon("icon-layers","PG"),this.AddIcon("icon-link","SelfUrl"),this.AddIcon("icon-doc","RptWhite"),this.AddIcon("icon-drop","Tabs"),this.AddIcon("icon-docs","Rpt3D"),this.AddIcon("icon-docs","Info"),this.AddIcon("icon-doc","Notepad"),this.AddIcon("icon-layers","KnowledgeManagement"),this.AddIcon("icon-film","WorkRec")})}get SystemNo(){return this.params.SystemNo||this.RequestVal("SystemNo")||""}GenerSorts(a){return A(this,null,function*(){return[]})}Save_TextBox_X(a,l,r,N,P){return A(this,null,function*(){var v,k;if(l=this.RequestVal("SortNo"),a=="AiFlow"){const t=T.UrlGPN("GPN_AIFlow","&SystemNo="+this.SystemNo+"&ModelNo="+l);return new s(m.GoToUrl,t)}const e=new g;if(e.Icon="icon-user",e.ModuleNo=l,e.ModuleNoT=this.GetSortName(l),e.SystemNo=this.SystemNo,e.SetPara("EnName","TS.GPM.MenuGenerPage"),a=="LinkFlowFunc")return e.MenuModel=a,e.Name=N,e.No=L.GenerGUID(),e.Icon="icon-link",e.SetPara("EnName","TS.CCBill.GenerListEn"),e.Tag1=r,e.Alias=l+"_"+r,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt="/WF/Comm/GenerList?EnName="+r,yield e.Insert(),new s(m.Message,"创建成功.");if(a==="Profession"||a==="JiJian"||a=="RefOneFrmTree.SelectOneFrm"){const t=new ee;if(t.No=e.SystemNo,(yield t.IsExits())==!1){let f="CCFast";B.CCBPMRunModel!=D.Single&&(f="CCFast_"+p.OrgNo),t.No=f,(yield t.IsExits())==!1&&(t.Name="低代码流程",B.CCBPMRunModel==D.Single?t.ParentNo="1":t.ParentNo=p.OrgNo,t.OrgNo=p.OrgNo,yield t.Insert()),t.No=e.SystemNo;const h=new $;h.No=e.SystemNo,yield h.Retrieve(),t.Name=h.Name,B.CCBPMRunModel==D.Single?t.ParentNo=f:t.ParentNo=p.OrgNo,t.OrgNo=p.OrgNo,yield t.Insert()}let n=r;const o=N;let w=V.Prefessional,u="";if(a=="JiJian"?(w=V.JiJian,e.Icon="icon-paper-plane"):e.Icon="icon-plane",a=="RefOneFrmTree.SelectOneFrm"){n=this.RequestVal("tb1","RefOneFrmTree");const f=r,h=yield x.creteFlow(l,V.RefOneFrmTree,n,f,P);if(h==null)return;u=h,e.Icon="icon-bulb"}else{const f=yield x.creteFlow(t.No,w,n,o,P);if(f==null)return;u=f}e.Name=n,e.Alias="SearchFlow"+u,e.UrlPath="/src/WF/Rpt/SearchFlow.vue?FlowNo="+u,e.UrlExt=`/SearchFlow_${u}?FlowNo=${u}`,e.ModuleNo=l,e.SystemNo=this.SystemNo,e.MenuModel="RefFlow",e.FlowNo=u,e.IsEnable=1,e.SetPara("FlowNo",u),yield e.Insert();const _=T.UrlFlowD(u);return new s(m.OpenUrlByNewWindow,_)}if(a=="FrmEntityDtlView"||a=="FrmBillDtlView"){const t=new W(r);if((yield t.IsExits())==!0)return new s(m.Message,"菜单ID:["+r+"]已经存在");if(t.setPKVal(P),(yield t.RetrieveFromDBSources())==0)return new s(m.Message,"表单ID:["+P+"]不存在.")}if(a=="FrmEntityDtlView.SelectFrm.Dtl"||a=="FrmBillDtlView.SelectFrm.Dtl"){let t="FrmEntityDtlView";a=="FrmBillDtlView.SelectFrm.Dtl"&&(t="FrmBillDtlView");const n=new W;n.No=this.RequestVal("tb2",t),n.Name=this.RequestVal("tb1",t);const o=this.RequestVal("tb1",t+".SelectFrm"),w=new R(o);yield w.RetrieveFromDBSources(),n.FrmNo=w.No,n.FrmName=w.Name,n.DtlNo=r,n.DtlName=N,n.PTable=n.No,yield n.Insert(),e.MenuModel=t,e.Name=n.Name,e.FrmID=n.No,e.No=n.No,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.FrmDtlView"),e.Tag1=N,e.Alias="FrmEntityDtlView_"+n.No,e.UrlPath="/@/CCFast/CCBill/SearchDBList.vue",e.UrlExt="/FrmDtlView_"+n.No+"?EnName="+n.No,yield e.Insert();const u=new j("BP.CCBill.FrmDtlView",n.No);yield u.Retrieve(),u.DoMethodReturnString("CheckIt");const _=T.UrlEn("TS.CCBill.FrmDtlView",n.No);return new s(m.GoToUrl,_,"属性")}if(a=="FlowDtlView"){if((yield new W(r).IsExits())==!0)return new s(m.Message,"菜单ID:["+r+"]已经存在");if((yield new O(P).IsExits())==!1)return new s(m.Message,"流程编号错误:"+P)}if(a=="FlowDtlView.SelectFlowDtl"){const t=new X;t.No=this.RequestVal("tb2","FlowDtlView"),t.Name=this.RequestVal("tb1","FlowDtlView");const n=this.RequestVal("tb3","FlowDtlView"),o=new O(n);yield o.RetrieveFromDBSources(),t.FlowNo=o.No,t.DictID="ND"+Number.parseInt(o.No+"01"),t.DictName=o.Name,t.DictDtlID=r,t.DictDtlName=N,yield t.Insert(),e.MenuModel="FlowDtlView",e.Name=t.Name,e.FrmID=t.No,e.No=t.No,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.FlowDtlView"),e.Tag1=N,e.Alias="FlowDtlView_"+t.No,e.Name=t.Name,e.UrlExt="/"+t.No+"?displayMode=table&FrmID="+t.No,e.UrlPath="/src/CCFast/CCBill/SearchDict.vue",e.FrmID=t.No,e.ListModel=0,e.WorkType="0",yield e.Insert();const w=T.UrlEn("TS.CCBill.FlowDtlView",t.No);return new s(m.GoToUrl,w,"属性")}if(a=="View"){const t=new R;if(t.No=N,(yield t.IsExits())==!0)return new s(m.Message,"ID:"+N+"已经存在,请重命名.");const n=new I("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");n.AddPara("TB_Name",r),n.AddPara("TB_No",N),n.AddPara("DDL_DBSrc","local"),n.AddPara("FK_FrmSort",l),n.AddPara("EntityType",100);const o=yield n.DoMethodReturnString("NewFrmGuide_Create_DBList");if(o.includes("err@")==!0)return new s(m.Message,o);e.MenuModel=a,e.Name=r,e.FrmID=N,e.No=N,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.DBEntity"),e.Tag1=N,e.Alias="View_"+N,e.UrlPath="/@/CCFast/CCBill/SearchDBList.vue",e.UrlExt="/"+t.No+"?displayMode=table&FrmID="+t.No,yield e.Insert();const w=T.UrlEn("TS.CCBill.DBEntity",N);return new s(m.GoToUrl,w,"属性")}if(a=="GenerListEn"){e.MenuModel=a,e.Name=r;const t=new Q;t.No=L.GenerGUID(),t.Name=r,yield t.Insert(),e.No=t.No,e.Icon="icon-wallet",e.SetPara("EnName","TS.CCBill.GenerListEn"),e.Tag1=t.No,e.Alias=l+"_"+t.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/WF/Comm/GenerList_${t.No}?EnName=GL_GLEn&EnID=`+t.No+"&Title="+t.Name,e.MobileUrlExt="self://CCMobile/GenerList?EnName=GL_GLEn&EnID="+t.No+"&Title="+t.Name,yield e.Insert();const n=T.UrlEn("TS.CCBill.GenerListEn",t.No);return new s(m.GoToUrl,n,"设计通用列表")}const M=["TabPage.Ens.Paras","DataV.Ens.Paras","Entity.EnName.CompentType.Paras","Search.EnName.Paras","GPN.Ens.Paras","TreeEns.Ens.Paras","GL.Ens.Paras","PG.Ens.Paras","Tabs.Ens.Paras"],G=new Map([["DataV",{file:"/@/views/data_visualization/index.vue",urlPrefix:"/WF/Comm/DataV",MUrlPrefix:"CCMobile/DataV",factory:yield S("ClassFactoryOfDataV")}],["TabPage",{file:"/@/components/Tabs/index.vue",urlPrefix:"/WF/Comm/Tabs",MUrlPrefix:"CCMobile/Tabs",factory:yield S("ClassFactoryOfTabs")}],["Search",{file:"/@/WF/Comm/Search.vue",urlPrefix:"/WF/Comm/Search",MUrlPrefix:"CCMobile/Search",factory:yield S("ClassFactory")}],["Group",{file:"/@/WF/Comm/Group.vue",urlPrefix:"/WF/Comm/Group",factory:yield S("ClassFactory")}],["Tree",{file:"/@/WF/Comm/Tree.vue",urlPrefix:"/WF/Comm/Tree",factory:yield S("ClassFactory")}],["GPN",{file:"/@/WF/Comm/UIEntity/GroupPageNew.vue",urlPrefix:"/WF/Comm/GroupPageNew",factory:yield S("ClassFactoryOfGroupPageNew")}],["TreeEns",{file:"/@/WF/Comm/TreeEns.vue",urlPrefix:"/WF/Comm/TreeEns",factory:yield S("ClassFactoryOfPageBaseTreeEns")}],["GL",{file:"/@/WF/views/GenerList.vue",urlPrefix:"/WF/Comm/GenerList",factory:yield S("ClassFactoryOfGenerList")}],["PG",{file:"/@/WF/Comm/PanelGroup.vue",urlPrefix:"/WF/Comm/PanelGroup",factory:yield S("ClassFactoryOfPanelGroup")}]]);if(M.includes(a)){const t=a.split(".")[0],n=a.split(".")[1],o=G.get(t);if(!o)return d.error("抱歉，你输入的类型不存在"),new s(m.DoNothing,null);const{file:w,urlPrefix:u,MUrlPrefix:_,factory:f}=o,h=this.RequestVal("tb1",t+"."+n),U=yield f.GetEn(h);if(e.ModuleNo=l,e.Name=((v=U==null?void 0:U._enMap)==null?void 0:v.EnDesc)||U.PageTitle,e.Alias=l+"_"+h,e.UrlPath=w,e.UrlExt=u+"?EnName="+h+"&"+r,e.SystemNo=this.SystemNo,e.MenuModel=i.FixedUrl,_){const H=r.trim().startsWith("&")?"":"&";e.MobileUrlExt="self://"+_+"?EnName="+h+H+r}return e.IsEnable=1,h.includes("DataV_")==!0&&(e.Icon=" icon-pie-chart"),h.includes("GPN_")==!0&&(e.Icon=" icon-doc"),h.includes("Tabs_")==!0&&(e.Icon=" icon-wallet"),h.includes("GL_")==!0&&(e.Icon=" icon-playlist"),h.includes("TreeEns_")==!0&&(e.Icon=" icon-organization"),h.includes("Tree_")==!0&&(e.Icon=" icon-organization"),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a==="Entity.EnName.componentName.Paras"){const t="/@/WF/Comm/",n=this.RequestVal("tb1","Entity.EnName"),o=this.RequestVal("tb1","Entity.EnName.componentName"),u=yield(yield S("ClassFactory")).GetEn(n);if(e.ModuleNo=l,e.Name=((k=u==null?void 0:u._enMap)==null?void 0:k.EnDesc)||u.PageTitle,e.Alias=l+"_"+n,e.UrlPath=t+o+".vue",r+="",r=r.trim(),r.length===0){const _=n.lastIndexOf(".");r=n.substring(_)+o}return e.UrlExt=L.GenerGUID().substring(5)+"?EnName="+n,typeof N=="string"&&N.trim().length>0&&(e.UrlExt=r+"?EnName="+n+"&"+N.replace(/\?/g,"").replace(/^&+/g,"")),e.SystemNo=this.SystemNo,e.MenuModel=i.FixedUrl,e.IsEnable=1,o=="Group"&&(e.Icon="icon-pie-chart"),o=="Search"&&(e.Icon="icon-magnifier"),o=="Ens"&&(e.Icon="icon-pencil"),o=="TabPage"&&(e.Icon="icon-wallet"),o=="Tree"&&(e.Icon="icon-organization"),o=="En"&&(e.Icon="icon-home"),o=="EnOnly"&&(e.Icon="icon-home"),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.SelfUrl){e.ModuleNo=l,e.Name=r,e.UrlPath=N,e.UrlExt=P,e.SystemNo=this.SystemNo,e.MenuModel=i.SelfUrl,e.IsEnable=1;const t=new I("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner");return t.AddPara("name",r),t.AddPara("flag",!0),e.Alias=yield t.DoMethodReturnString("ParseStringToPinyin"),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a==="LinkFlow.FlowNo"){const t=this.RequestVal("tb1","LinkFlow"),n=r,o=new Z(n);return yield o.Retrieve(),e.MenuModel="RefFlow",t=="Home"&&(e.Name="主页:"+o.Name,e.Alias=l+"_GL_CC"+o.No,e.UrlPath="/src/WF/Comm/En.vue",e.UrlExt=`/Flow_Home_${o.No}?EnName=TS.TSClass.FlowOneSetting&PKVal=${o.No}`),t=="FlowSearch"&&(e.Name=o.Name+"查询",e.Alias="SearchFlow"+o.No,e.UrlPath="/src/WF/Rpt/SearchFlow.vue?FlowNo="+o.No,e.UrlExt=`/SearchFlow_${o.No}?FlowNo=${o.No}`,e.Icon="icon-magnifier-add"),t=="FlowGroup"&&(e.Name=o.Name+"分析",e.Icon="icon-chart",e.Alias="FlowGroup"+o.No,e.UrlPath="/src/WF/Rpt/GroupFlow.vue?FlowNo="+o.No,e.UrlExt=`/GroupFlow_${o.No}?FlowNo=${o.No}`),t=="Start"&&(e.Alias=l+"_"+n,e.UrlPath="",e.UrlExt="self://WF/MyFlow?FlowNo="+n,e.Name="发起:"+o.Name,e.Icon="icon-paper-plane",e.MobileUrlExt=`self://CCMobile/MyFlow?FlowNo=${n}&Title=待办&FK_Flow=${o.No}`),t=="Todolist"&&(e.Name="待办:"+o.Name,e.Alias=l+"_GL_Todolist"+o.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/WF/Comm/GL_Todolist_${n}?EnName=GL_Todolist&FlowNo=${o.No}`,e.Icon="icon-clock",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Todolist&FlowNo=${n}&Title=待办&FK_Flow=${o.No}`),t=="Runing"&&(e.Name="在途:"+o.Name,e.Alias=l+"_GL_Runing"+o.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/WF/Comm/GL_Running_${n}?EnName=GL_Runing&FlowNo=${o.No}`,e.Icon="icon-hourglass",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Running&FlowNo=${n}&Title=在途&FK_Flow=${o.No}`),t=="Complete"&&(e.Name="已完成:"+o.Name,e.Alias=l+"_GL_Complete"+o.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/WF/Comm/GL_Complete_${n}?EnName=GL_Complete&FlowNo=${o.No}`,e.Icon="icon-check",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Complete&FlowNo=${n}&Title=已完成&FK_Flow=${o.No}`),t=="DataV"&&(e.Name="报表"+o.Name,e.Alias=l+"_GL_DataV"+o.No,e.UrlPath="/@/WF/views/DataV.vue",e.UrlExt=`/WF/Comm/DataV_OneFlowEmp_${n}?EnName=DataV_OneFlowEmp_&FlowNo=${o.No}`+this.SystemNo,e.Icon="icon-check",e.MobileUrlExt=`self://CCMobile/DataV?EnName=GL_Complete&FlowNo=${n}&Title=已完成&FK_Flow=${o.No}`),t=="CC"&&(e.Name="抄送:"+o.Name,e.Alias=l+"GL_CC"+o.No,e.UrlPath="/@/WF/views/GenerList.vue",e.UrlExt=`/WF/Comm/GL_CC_${n}?EnName=GL_CC&FlowNo=${o.No}`,e.Icon="icon-bag",e.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_CC&FlowNo=${n}&Title=抄送&FK_Flow=${o.No}`),e.ModuleNo=l,e.SystemNo=this.SystemNo,e.MenuModel="RefFlow",e.FlowNo=o.No,e.IsEnable=1,e.SetPara("FlowNo",o.No),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a==="EntityNoNameLink.Ref"){const t=this.RequestVal("tb1","EntityNoNameLink"),n=r,o=new R(n);return yield o.Retrieve(),t=="Home"&&(e.Name="主页:"+o.Name,e.Alias=l+"_Dict_Home_"+o.No,e.UrlPath="/@/WF/Comm/En.vue",e.UrlExt=`/Dict_Home_${o.No}?EnName=TS.CCBill.EntityNoNameSettingOne&PKVal=${o.No}`),t=="Search"&&(e.Name="列表:"+o.Name,e.Alias=l+"_List_"+o.No,e.UrlPath="/@/CCFast/CCBill/SearchEntityNoName.vue",e.UrlExt=`/NoName_List_${o.No}?FrmID=${o.No}`),t=="Group"&&(e.Name="分析:"+o.Name,e.Alias=l+"_Analy_"+o.No,e.UrlPath="/@/CCFast/CCBill/SearchEntityNoName.vue",e.UrlExt=`/NoName_Analy_${o.No}?FrmID=${o.No}&displayMode=group`),t=="Rpt"&&(e.Name="报表:"+o.Name,e.Alias=l+"_Rpt_"+o.No,e.UrlPath="/@/CCFast/CCBill/SearchEntityNoName.vue",e.UrlExt=`/NoName_Rpt_${o.No}?FrmID=${o.No}&displayMode=rpt`),t=="BS"&&(e.Name="大屏:"+o.Name,e.Alias=l+"_BigScreen_"+o.No,e.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",e.UrlExt=`/NoName_BigScreen_${o.No}?PageID=FrmEntityNoName${o.No}`),e.ModuleNo=l,e.SystemNo=this.SystemNo,e.MenuModel=i.SelfUrl,e.IsEnable=1,yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a==="BillLink.FrmID"){const t=this.RequestVal("tb1","BillLink"),n=r,o=new R(n);return yield o.Retrieve(),t=="Home"&&(e.Name="主页:"+o.Name,e.Alias=l+"_Dict_Home_"+o.No,e.UrlPath="/@/WF/Comm/En.vue",e.UrlExt=`/Dict_Home_${o.No}?EnName=TS.CCBill.BillSettingOne&PKVal=${o.No}`),t=="Search"&&(e.Name="列表:"+o.Name,e.Alias=l+"_List_"+o.No,e.UrlPath="/@/CCFast/CCBill/SearchBill.vue",e.UrlExt=`/Dict_List_${o.No}?FrmID=${o.No}`),t=="Group"&&(e.Name="分析:"+o.Name,e.Alias=l+"_Analy_"+o.No,e.UrlPath="/@/CCFast/CCBill/SearchBill.vue",e.UrlExt=`/Dict_Analy_${o.No}?FrmID=${o.No}&displayMode=group`),t=="Rpt"&&(e.Name="报表:"+o.Name,e.Alias=l+"_Rpt_"+o.No,e.UrlPath="/@/CCFast/CCBill/SearchBill.vue",e.UrlExt=`/Dict_Rpt_${o.No}?FrmID=${o.No}&displayMode=rpt`),t=="BS"&&(e.Name="大屏:"+o.Name,e.Alias=l+"_BigScreen_"+o.No,e.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",e.UrlExt=`/Dict_BigScreen_${o.No}?PageID=${o.No}`),e.ModuleNo=l,e.SystemNo=this.SystemNo,e.MenuModel=i.SelfUrl,e.IsEnable=1,yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.StandAloneFlow){const t=new I("BP.WF.HttpHandler.WF_GPM_CreateMenu");t.AddPara("SortNo",l),t.AddPara("FlowName",r),t.AddPara("FlowDevModel",0),t.AddPara("ModuleNo",l);const n=yield t.DoMethodReturnString("StandAloneFlow_Save");if(typeof n=="string"&&n.startsWith("err@")){alert(n);return}return e.ModuleNo=l,e.Name=r,e.UrlExt=N,e.MenuModel=i.StandAloneFlow,yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.RptWhite)return e.Name=r,e.MenuModel=i.RptWhite,e.IsEnable=1,e.Icon="icon-screen-desktop",e.SetPara("EnName","TS.CCFast.Rpt3D"),e.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",yield e.Insert(),e.UrlExt="/RptWhite"+e.No.substring(0,6)+"?PageID="+e.No,yield e.Update(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null);if(a==="SFTable")return e.Name=N,e.MenuModel="SFTable",e.IsEnable=1,e.Icon="icon-screen-desktop",e.UrlPath="/src/WF/Admin/FrmLogic/SFTable/DictNoName.vue",yield e.Insert(),e.UrlExt="/DictNoName?FK_SFTable="+r,yield e.Update(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null);if(a===i.RptBlue){e.Name=r,e.Tag1=Y(),e.MenuModel=i.RptBlue,e.IsEnable=1,e.Icon="icon-screen-desktop",e.SetPara("EnName","TS.CCFast.RptBlue"),e.UrlPath="/src/CCFast/Views/RptBlueMain.vue",e.path="#/chart/home/"+e.Tag1,yield e.Insert(),e.UrlExt="/RptBlue"+e.No.substring(0,6)+"?PageID="+e.No,yield e.Update();const t=new I("BP.WF.HttpHandler.Third.Third_GoView");return t.AddPara("myPk",e.Tag1),yield t.DoMethodReturnString("CreateProject"),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.Tabs)return e.Name=r,e.MenuModel=i.Tabs,e.IsEnable=1,yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null);if(a===i.Rpt3D)return e.Name=r,e.Icon="icon-screen-desktop",e.MenuModel=i.Rpt3D,e.SetPara("EnName","TS.CCFast.Rpt3D"),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null);if(a===i.FlowUrl){alert("未实现");return}if(a===i.Func){const t=new z;return t.Name=r,t.FuncID=N,yield t.Insert(),e.Name=t.Name,e.MenuModel=i.Func,e.Icon="icon-energy",e.UrlExt=t.No,e.SetPara("EnName","TS.CCFast.Func"),e.SetPara("EnPKVal",t.No),e.No=t.No,yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a==="Dict"||a==="EntityNoName"||a==="Bill"){const t=new te;if(t.No=e.SystemNo,(yield t.IsExits())==!1){let n="CCFast";B.CCBPMRunModel!=D.Single&&(n="CCFast_"+p.OrgNo),t.No=n,(yield t.IsExits())==!1&&(t.Name="低代码表单",B.CCBPMRunModel==D.Single?t.ParentNo="1":t.ParentNo=p.OrgNo||"1",t.OrgNo=p.OrgNo,yield t.Insert()),t.No=e.SystemNo;const o=new $;o.No=e.SystemNo,yield o.Retrieve(),t.Name=o.Name,B.CCBPMRunModel==D.Single?t.ParentNo=n:t.ParentNo=p.OrgNo||"1",t.OrgNo=p.OrgNo,yield t.Insert()}}if(a==="Dict"){const t=N,n=r,o=new I("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");return o.AddPara("TB_No",t),o.AddPara("TB_Name",n),o.AddPara("TB_PTable",t),o.AddPara("FK_FrmSort",e.SystemNo),o.AddPara("EntityType",2),yield o.DoMethodReturnString("NewFrmGuide_Create"),e.Name=n,e.UrlExt=t+"?displayMode=table&FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchDict.vue",e.FrmID=t,e.MenuModel=i.Dict,e.ListModel=0,e.WorkType="0",e.SetPara("EnName","TS.CCBill.FrmDict"),e.SetPara("EnPKVal",t),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a==="EntityNoName"){const t=N,n=r,o=new I("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");return o.AddPara("TB_No",t),o.AddPara("TB_Name",n),o.AddPara("TB_PTable",t),o.AddPara("EntityType",5),o.AddPara("FK_FrmSort",e.SystemNo),yield o.DoMethodReturnString("NewFrmGuide_Create"),e.Name=n,e.UrlExt=t+"?displayMode=table&FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchEntityNoName.vue",e.FrmID=t,e.MenuModel=i.EntityNoName,e.ListModel=0,e.WorkType="0",e.SetPara("EnName","TS.CCBill.FrmEntityNoName"),e.SetPara("EnPKVal",t),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.DBList){const t=N,n=r,o=new I("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");o.AddPara("TB_No",t),o.AddPara("TB_Name",n),o.AddPara("TB_PTable",t),o.AddPara("EntityType",2);const w=yield o.DoMethodReturnString("NewFrmGuide_Create_DBList");if(typeof w=="string"&&w.startsWith("err@")){d.error(w);return}e.Name=n,e.UrlExt=t+"?FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchDBList.vue",e.MenuModel=i.DBList,e.FrmID=t,e.ListModel=0,e.WorkType="0",e.Icon="icon-book-open",yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权.");const u=T.UrlEn("TS.CCBill.DBList",t);return new s(m.GoToUrl,u)}if(a===i.DictCopy){alert("未翻译..");return}if(a===i.Bill){const t=N,n=r,o=new I("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");return o.AddPara("TB_No",t),o.AddPara("TB_Name",n),o.AddPara("TB_PTable",t),o.AddPara("EntityType",1),o.AddPara("FK_FrmSort",e.SystemNo),yield o.DoMethodReturnString("NewFrmGuide_Create"),e.Name=n,e.UrlExt=t+"?displayMode=table&FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchBill.vue",e.FrmID=t,e.MenuModel=i.Bill,e.ListModel=0,e.WorkType="0",e.SetPara("EnName","TS.CCBill.FrmBill"),e.SetPara("EnPKVal",t),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.DictRef){alert("未翻译..");return}if(a===i.DictTable){const t=new b;if(t.No=N,t.Name=r,t.No==r||t.Name==""){alert("err@名称与编号不能为空.");return}if(yield t.IsExits()){d.warning("编号已经存在["+t.No+"]请使用其他的编号.");return}return t.DBSrcType="SysDict",t.CodeStruct=0,yield t.Insert(),e.Name=t.Name,e.UrlExt=t.No,e.MenuModel=i.DictTable,e.SystemNo=this.SystemNo,e.SetPara("CodeStruct",0),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.DictTableTree){const t=new b;if(t.No=N,t.Name=r,t.No==r||t.Name==""){alert("err@名称与编号不能为空.");return}if(yield t.IsExits()){alert("编号已经存在["+t.No+"]请使用其他的编号.");return}return t.SrcType="SysDict",t.CodeStruct=1,e.SetPara("CodeStruct",1),yield t.Insert(),e.Name=t.Name,e.UrlExt=t.No,e.MenuModel=i.DictTableTree,yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.Task)return e.Name=r,e.UrlExt="/src/CCFast/Task/Task.htm",e.UrlPath=e.UrlExt,e.MenuModel="Task",e.Mark="Task",e.Icon="icon-note",e.SetPara("EnName","TS.GPM.MenuExt"),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null);if(a===i.Info){const t=new g;t.ModuleNo=l,t.SystemNo=this.SystemNo,t.Name=r,t.UrlExt="/src/WF/Comm/Search.vue?EnsName=TS.CCOA.CCInfo.Info",t.UrlPath=t.UrlExt,t.MenuModel="Info",t.Mark="Info",t.Icon="icon-note",t.Insert();const n=new g;return n.ModuleNo=l,n.SystemNo=this.SystemNo,n.Name=r+"类型",n.UrlExt="/src/WF/Comm/Ens.vue?EnsName=TS.CCOA.CCInfo.InfoType",n.UrlPath=n.UrlExt,n.MenuModel="Info",n.Mark="Info",n.Icon="icon-note",n.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)}if(a===i.Notepad)return e.Name=r,e.UrlExt="/src/CCOA/Notepad/Notepad.vue",e.UrlPath=e.UrlExt,e.MenuModel="Notepad",e.Mark="Notepad",e.Icon="icon-note",e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null);if(a===i.KnowledgeManagement)return e.Name=r,e.UrlExt="/src/CCOA/KnowledgeManagement/Default.vue",e.UrlPath=e.UrlExt,e.MenuModel="KnowledgeManagement",e.Mark="KnowledgeManagement",e.Icon="icon-eyeglass",e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null);if(a===i.WorkRec)return e.ModuleNo=l,e.Name=r,e.UrlPath="/src/WF/Comm/Search.vue?EnsName=TS.CCOA.WorkLog.WorkRec&1=1",e.MobileUrlExt="/@/CCMobile/Comm/Search.vue",e.UrlExt="/src/WF/Comm/Search.vue?EnsName=TS.CCOA.WorkLog.WorkRec&1=1",e.UrlPath=e.UrlExt,e.SystemNo=this.SystemNo,e.MenuModel="WorkRec",e.IsEnable=1,e.Alias=L.GenerGUID(),yield e.Insert(),d.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new s(m.CloseAndReload,null)})}}export{Gt as GPN_Menu};
