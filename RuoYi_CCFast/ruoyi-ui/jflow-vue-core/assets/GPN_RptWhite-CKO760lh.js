var g=Object.defineProperty;var M=(a,n,r)=>n in a?g(a,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):a[n]=r;var e=(a,n,r)=>M(a,typeof n!="symbol"?n+"":n,r);var u=(a,n,r)=>new Promise((c,i)=>{var p=o=>{try{t(r.next(o))}catch(s){i(s)}},h=o=>{try{t(r.throw(o))}catch(s){i(s)}},t=o=>o.done?c(o.value):Promise.resolve(o.value).then(p,h);t((r=r.apply(a,n)).next())});import{X as d,cP as m,y as l,G as F,k as C}from"./entry/index-D1KiW6Ye-1772173619516.js";import{Menu as E}from"./Menu-DgDx9NPD.js";import{RptPage as N}from"./RptPage-CrRNBFp8.js";import R from"./GPNMenuExt-DPpeNqYz.js";import{b as S}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./RptSearchFKEnum-DCf9Eeqt.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./useClassFactoryLoader-BA1i4dOc.js";import"./_virtual_gpn-metadata-OfBaAZFe.js";class H extends d{constructor(){super("GPN_RptWhite");e(this,"LinkFlowFunc",`
#### 帮助
- 无
`);e(this,"Components",`
  #### 帮助.
 - 无
  `);e(this,"Search",`
  #### 帮助
  1. 查询实体：就是把Entity实体，放入查询组件/Comm/Search.vue 上实现数据的增删改查.
  1. 可以对实体按照关键字、日期时间范围、枚举外键进行查询.
  #### 步骤1. 创建实体
  1. 创建一个实体子类，根据实体特征确定继承路径，请参考 BP.Demo.* /src/bp/demo/*.*
  1. 注意命名空间不要与系统的命名空间重复.
  1. 查询条件，隐藏条件的设置与bp架构的一样.
  #### 步骤2. 注册到ClassFactory
  1. 把改实体注册到 /src/bp/da/ClassFactory 类里面.
  1. 注意Ens、En都要注册.
  1. 请参考：BP.Demo.Student 的写法.
  #### 步骤3. 按照向导创建菜单
  1. 新建菜单，选择模块，按照向导创建菜单.
  1. 测试.
  `);e(this,"Search_Ens",`
#### 帮助
- 选择一个实体类
#### 找不到您创建的TS实体类?
- 原因1：未注册到 \`/src/bp/da/ClassFactory.ts\`里面去。
- 解决：在文件\`/src/bp/da/ClassFactory.ts\`中加入您创建的TS类。
- 原因2：未使用规范的命名（classId）。
- 解决：使用系统规范的命名，以【TS.Demo.Student】为例，系统固定写法是TS.文件路径.文件名。
`);e(this,"Search_Ens_Paras",`
#### 帮助
1. 输入参数，可以作为条件的参数，该参数可以为空.
1. 比如: &FK_Dept=@WebUser.DeptNo&SortNo=xxxxx 
1. 更多的参数请参考Search.vue的设计说明.
`);e(this,"GPN",`
#### 帮助
- 无
`);e(this,"GPN_Ens",`
#### 帮助
- 无
`);e(this,"GPN_Ens_Paras",`
#### 帮助
- 无
`);e(this,"TreeEns",`
#### 帮助
- 无
`);e(this,"TabsEns",`
#### 帮助
- 无
`);e(this,"TreeEns_Ens",`
#### 帮助
- 无
`);e(this,"Desc100","暂未开放");e(this,"DocSelfUrl",`
#### 帮助
1. 可以使用相对路径，也可以使用绝对路径。
1. 用户输入的Url:  http://ccbpm.cn/MyUrl.htm
1. 打开的Url: http://ccbpm.cn/MyUrl.htm?UserNo=xxxx&Token=xxxx。

#### 自定义URL菜单 For H5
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
  - URL表示： 通过哪个路径访问上述的vue文件，可自定义，
    - 例如：需要通过上面的Search.vue 实现一个系统字典管理的链接 
    - 需要自定义个路径 /DictManage + 参数EnName=TS.FrmUI.SysEnumMain
    - 完整路径为 /DictManage?EnName=TS.FrmUI.SysEnumMain
    
- <strong>方式2： 配置url链接</strong>
  - <span style="color:red">如果配置url，指向文件填写一个空格即可</span>
  - url链接可以配置外链，以http:// 或者 https:// 开头
    外链可以为任意互联网地址，例如ccflow官网: http://ccflow.org
  - url链接也可以配置系统内部的链接，以self://开头
    系统内部链接可以配置系统工作地址，例如打开编号001的流程: self://WF/MyFlow?FK_Flow=001 

- 常用vue文件地址如下：
  - /src/WF/Comm/Search.vue 查询
  - /src/WF/Comm/Group.vue  分组

- 常用的url如下：
  - self://WF/MyFlow?FK_Flow=xxx 发起id为xxx的流程
        
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/SelfUrl.png "屏幕截图.png")
`);e(this,"DocAloneflow",`
####  创建独立运行的流程 
  - 创建流程后，系统自动对该流程的相关操作创建到菜单上去。 
  - 比如：发起流程、流程查询、分析。 
`);e(this,"DocRptwhite",`
####  信息窗/大屏(白色风格) 
  - 信息窗支持数据的图形展示，例如折线图、柱状图、饼图。
  - 支持变量文本输出，支持自定义HTLM代码的输出。
  - 是多种形式的统计分析展示功能。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Windows.png "屏幕截图.png")
`);e(this,"DocRptblue",`
#### 信息窗/大屏(蓝色风格) 
  - 支持拖拽形式组装大屏窗口。
  - 大屏组件丰富：各种图表、信息、列表、小组件、图标、图片等。
  - 数据支持静态文件上传及接口动态获取的形式。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/blueRPT.jpg "屏幕截图.png")
`);e(this,"DocTab",`
 #### Tabs页面容器 
  -  定义：每个tab下面都有一个自定义的url。
`);e(this,"DocRpt3d",`
#### 三维报表 
 - 定义：三维报表是需要指定三个数据源，通过三维关系显示数据。
#### 事例
 - 数据源：SELECT FK_Flow,RunModel,FWCSta,count(*) AS Num FROM wf_node GROUP BY FK_Flow,RunModel,FWCSta
 - 维度1：SELECT No,Name FROM WF_Flow;
 - 维度2：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='RunModel';
 - 维度3：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='FWCSta';
 
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Rpt3D.png "屏幕截图.png")
`);e(this,"DocRpt2d",`
#### 二维报表 
 - 定义：二维报表是需要指定两个数据源，通过二维关系显示数据。
`);e(this,"DocEntityNoName",`
#### 帮助 
 - 实体是管理对象，比如固定资产、合同、人力学生、项目等.
 - 实体的基础管理就是对它的增、删、改、查. 
 - 对实体的管理包括实体的流程管理、相关功能管理、方法管理三部分.
 - 实体不能绑定到流程节点上，单据与独立表单可以.
 - 通过对外提供url模式的api接口，绑定到菜单里，实体与流程的关系请参考: http://doc.ccbpm.cn
 #### 数据库字段
 - 实体数据存储在数据表里，数据表的字段分为系统字段+业务字段.
 - 比如：编号、名称、创建人、创建日期、创建人部门、创建人组织就是系统字段，实体电话、邮件、地址就是业务字段.
 - No,varchar,主键,实体编号(编号的生成规则可以自定义默认为001,002)
 - Name,varchar,实体名称
 - EntityState,int,枚举类型 -1=删除,0初始化,1=草稿,2=编辑,3=归档
 - RecNo,varchar记录人编号
 - RecName,varchar,记录人名称
 - DeptNo,varchar,记录人部门编号
 - OrgNo,varchar,记录人组织
 #### 示例-车辆管理
 - 实体列表:
 ![实体](./resource/WF/Admin/FrmLogic/EntityType5.png "屏幕截图.png")  
 - 单个记录:
 ![实体](./resource/WF/Admin/FrmLogic/EntityType5_1.png "屏幕截图.png")  
`);e(this,"DocBill",`
#### 帮助
 - 定义: 单据具有流水性质的数据，比如：报销单、请假单、出差申请单.
 - 单据与流程: 单据可以被流程节点绑定，也可从实体上发起.
 - 基本字段: 制单人Starter、制单日期RDT、单号BillNo、标题Title、状态BillState.
 - 单据编号: 可以自动定义，存储在BillNo字段中.
 - 单据标题: 可以自定义规则.
 - 单据状态: BillState 0=草稿,1=编辑中,2=退回,3=归档.
 - 单据主键: OID 是个自动生成的字段.
 - 发起人: Starter, StarterName.
 - 冗余字段: PWorkID, PFrmID父表单.
 #### 操作界面
 1. 创建一个单据数据存储到 Frm_GenerBill 一份.
 2. 待办：单据管理
 3. 我的单据: 我发起的单据，等待我审批的单据，已经创建的单据.
 4. 发起单据: 我能创建的单据列表.
 5. 单据草稿: 启动的草稿.
 6. 近期单据: 近期发起的单据.
`);e(this,"DBList",`
#### 数据源实体 
 -  定义：数据源实体就是视图，不能对数据执行：增加、删除、修改操作。
 -  具备实体的其他的功能，可以当作查询所用。
 `);e(this,"DictCopy",`
#### 复制实体（规划中）
- **功能说明**：基于已有实体/单据/字典表的定义，复制生成一个新的对象（包含字段/表结构/基础配置）。
- **适用场景**：新业务与旧业务高度相似，希望快速复用字段与配置。
- **当前状态**：该向导功能尚未实现（保存会提示“尚未实现”）。如需复制，请先在设计器/数据库层面手工处理。
`);e(this,"Bill",this.DocBill);e(this,"DictRef",`
#### 引入实体（规划中）
- **功能说明**：将已有实体/单据/字典表以“引用”的方式加入当前应用菜单（不重复创建）。
- **适用场景**：多应用共享同一份数据对象，统一维护、分应用授权。
- **当前状态**：该向导功能尚未实现（保存会提示“尚未实现”）。
`);e(this,"DictTable",`

#### 字典表 
 -  定义：只具有编号,名称两个属性的字典实体，比如：角色类型、系统类别、税种、税目、省份、片区
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/DictTable.png "屏幕截图.png")
`);e(this,"DictTableTree",`
#### 树结构字典表 
 - 定义：只具有编号,名称,父节点，三个属性的字典实体，比如：部门
`);e(this,"Task",`
#### 任务 
 - 定义：记录任务参与人，任务时间，紧急程度等事件的记事本。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Task.png "屏幕截图.png")
`);e(this,"Info",`
#### 信息发布 
 -  定义：可以编辑发布信息，信息以列表的形式展示在页面上。 
 -  也可以定义信息发布类形，比如：会议记要，工作进度，文件传达等.
#### 信息列表图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info2.png "屏幕截图.png") 
#### 信息编辑
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info.png "屏幕截图.png") 
#### 信息类型
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info3.png "屏幕截图.png") 
`);e(this,"Calendar",` 
- 定义：可以在日历上显示工作提醒如待办、在途等。 
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Calendar.png "屏幕截图.png")
`);e(this,"Notepad",`
#### 记事本 
- 定义：是一款在线记事本，可以记录生活、工作、事件。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Notepad.png "屏幕截图.png") 
`);e(this,"KnowledgeManagement",`
#### 知识库 
- 定义：各种知识的集合，方便了解和查询。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/KnowledgeManagement.png "屏幕截图.png") 
`);e(this,"DBSrcSearch",`
#### 帮助
- 把数据源查询作为视图的数据。
`);e(this,"WorkRec",`
#### 工作日志 
- 定义：记录工作的日志。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/WorkRec.png "屏幕截图.png") 
  `);this.PageTitle="新建白色大屏"}Init(){return u(this,null,function*(){this.AddGroup("E","大屏列表","icon-chart","白色、蓝色大屏，各种图形分析."),this.TextBox1_Name(m.RptWhite,"通用信息窗/大屏(白色风格)",this.DocRptwhite,"页面名称","统计分析"),this.AddIcon("icon-fire",m.RptWhite),this.TextBox1_Name(m.FlowRptWhite,"基于流程的大屏",this.DocRptwhite,"页面名称","流程统计分析"),this.SelectItemsByGroupList("FlowRptWhite.BindFlow","选择流程","",!1,l.srcFlowSorts,l.srcFlows),this.TextBox1_Name(m.BillRptWhite,"基于单据的大屏",this.DocRptwhite,"页面名称","单据统计分析"),this.SelectItemsByGroupList("BillRptWhite.BindFrm","选择单据","",!1,l.srcFrmTree,l.srcFrmListOfBill),this.TextBox1_Name(m.EnRptWhite,"基于实体的大屏",this.DocRptwhite,"页面名称","实体统计分析"),this.SelectItemsByGroupList("EnRptWhite.BindFrm","选择实体","",!1,l.srcFrmTree,l.srcFrmEntityNoName),this.TextBox1_Name(m.EntityRptWhite,"基于高代码的大屏",this.DocRptwhite,"页面名称","高代码统计分析"),this.AddTableByOptions({no:"EntityRptWhite.EnName",name:"选择实体",columns:R.TableCols(),helpDocs:"选择实体(单选)",IsMultiSelect:!1,srcOfList:yield R.GenerEnsList("Entity")})})}get SystemNo(){return this.params.SystemNo||this.RequestVal("SystemNo")||""}get SortNo(){return this.params.SortNo||this.RequestVal("SortNo")||""}GenerSorts(r){return u(this,null,function*(){return[]})}Save_TextBox_X(r,c,i,p,h){return u(this,null,function*(){const t=new E;if(t.Icon="icon-user",t.ModuleNo=c||this.SortNo,t.ModuleNoT=this.GetSortName(c),t.SystemNo=this.SystemNo,r==="RptWhite"){t.Name=i,t.MenuModel=m.RptWhite,t.IsEnable=1,t.Icon=this.GetPageIcon("RptWhite"),t.SetPara("EnName","TS.CCFast.Rpt3D"),t.SetPara("RptModel","RptWhite"),t.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",yield t.Insert(),t.UrlExt="/RptWhite"+t.No.substring(0,6)+"?PageID="+t.No,yield t.Update(),S.info("创建成功，您可以在在菜单里执行高级编辑与授权.");const o=new N;return o.No=t.No,o.Name=t.Name,o.RptModel="RptWhite",yield o.Insert(),new F(C.CloseAndReload,null)}if(r==="FlowRptWhite.BindFlow"||r==="BillRptWhite.BindFrm"||r==="EnRptWhite.BindFrm"||r==="EntityRptWhite.EnName"){const o=r.substring(0,r.indexOf("."));t.Name=this.RequestVal("tb1",o),t.MenuModel=m.RptWhite,t.IsEnable=1,t.Icon=this.GetPageIcon("RptWhite"),t.SetPara("EnName","TS.CCFast.Rpt3D"),t.SetPara("RptModel",o),t.SetPara("BindNo",i),t.SetPara("BindName",p),t.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",yield t.Insert(),t.UrlExt="/RptWhite"+t.No.substring(0,6)+"?PageID="+t.No,yield t.Update(),S.info("创建成功，您可以在在菜单里执行高级编辑与授权.");const s=new N(t.No);return s.Name=t.Name,s.RptModel=o,r==="FlowRptWhite.BindFlow"&&(s.FlowNo=i,s.FlowName=p),(r==="BillRptWhite.BindFrm"||r==="EnRptWhite.BindFrm")&&(s.FrmID=i,s.FrmName=p),r==="EntityRptWhite.EnName"&&(s.FrmID=i,s.FrmName=p),yield s.Insert(),new F(C.CloseAndReload,null)}})}}export{H as GPN_RptWhite};
