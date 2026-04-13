const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/storage-jSatMdJe.js","assets/wf-app-CAdl_I1Q.js","assets/mobile-app-CtoiDAbU.js","assets/rolldown-runtime-Bhmf7a9N.js","assets/mobile-app-C_ErsEO4.css","assets/wf-app-BIq0iiu4.css"])))=>i.map(i=>d[i]);
import{Tl as e,xl as t,yl as n}from"./wf-app-CAdl_I1Q.js";import{$I as r,$g as i,Bu as a,CF as o,Em as s,GM as c,NF as l,SF as u,TN as d,Ud as f,VN as p,Vd as m,XM as h,YP as g,ZP as _,af as v,dP as y,fP as b,gj as x,i_ as S,kh as C,ls as w,mj as T,ms as E,oB as D,rF as O,sO as k,uO as A}from"./mobile-app-CtoiDAbU.js";import{t as j}from"./MySystem-BrEHAkM0.js";import{Rpt2DLowCode as M}from"./Rpt2DLowCode-BPE7sJ7U.js";import{Rpt3DLowCodeForDBSrc as N}from"./Rpt3DLowCodeForDBSrc-Bmp0QtaU.js";import{Rpt3DLowCodeForSQL as P}from"./Rpt3DLowCodeForSQL-BFLe92tf.js";import{FlowDtlView as F}from"./FlowDtlView-B0oXiI5_.js";import{FrmDtlView as I}from"./FrmDtlView-B-wtTqNU.js";import{GLDBView as L}from"./GLDBView-CIWcnC3P.js";import{GenerListEn as R}from"./GenerListEn-Ce9SifAA.js";import{Func as z}from"./Func-DMd5tsHV.js";import{t as B}from"./RptPage-gajKAnmz.js";var V=void 0,H=async()=>V||(V=new Map([[`DataV`,{file:`/@/views/data_visualization/index.vue`,urlPrefix:`/WF/Comm/DataV`,MUrlPrefix:`CCMobile/DataV`,factory:await f(`ClassFactoryOfDataV`)}],[`TabPage`,{file:`/@/components/Tabs/index.vue`,urlPrefix:`/WF/Comm/Tabs`,MUrlPrefix:`CCMobile/Tabs`,factory:await f(`ClassFactoryOfTabs`)}],[`Rpt2D`,{file:`/@/WF/Comm/Rpt2D.vue`,urlPrefix:`/WF/Comm/Rpt2D`,MUrlPrefix:`CCMobile/Rpt2D`,factory:await f(`ClassFactoryOfRpt2D`)}],[`Rpt3D`,{file:`/@/WF/Comm/Rpt3D.vue`,urlPrefix:`/WF/Comm/Rpt3D`,MUrlPrefix:`CCMobile/Rpt3D`,factory:await f(`ClassFactoryOfRpt3D`)}],[`Search`,{file:`/@/WF/Comm/Search.vue`,urlPrefix:`/WF/Comm/Search`,MUrlPrefix:`CCMobile/Search`,factory:await f(`ClassFactory`)}],[`Group`,{file:`/@/WF/Comm/Group.vue`,urlPrefix:`/WF/Comm/Group`,factory:await f(`ClassFactory`)}],[`Tree`,{file:`/@/WF/Comm/Tree.vue`,urlPrefix:`/WF/Comm/Tree`,factory:await f(`ClassFactory`)}],[`GPN`,{file:`/@/WF/Comm/UIEntity/GroupPageNew.vue`,urlPrefix:`/WF/Comm/GroupPageNew`,factory:await f(`ClassFactoryOfGroupPageNew`)}],[`TreeEns`,{file:`/@/WF/Comm/TreeEns.vue`,urlPrefix:`/WF/Comm/TreeEns`,factory:await f(`ClassFactoryOfPageBaseTreeEns`)}],[`GanttEns`,{file:`/@/WF/Comm/GanttEns.vue`,urlPrefix:`/WF/Comm/GanttEns`,factory:await f(`ClassFactoryOfPageBaseGanttEns`)}],[`GL`,{file:`/@/WF/views/GenerList.vue`,urlPrefix:`/WF/Comm/GenerList`,factory:await f(`ClassFactoryOfGenerList`)}],[`PG`,{file:`/@/WF/Comm/PanelGroup.vue`,urlPrefix:`/WF/Comm/PanelGroup`,factory:await f(`ClassFactoryOfPanelGroup`)}]]),V),U=class extends b{constructor(){super(`GPN_Menu`),this.PageTitle=`新建菜单`,this.ForEntityClassID=`TS.GPM.Menu`}async Init(){this.AddGroup(`A`,`流程`,``,`公文、请假、订单、物联网流程等.`),this.TextBox1_Name(`JiJian`,`极简模式`,e.JiJian,`流程名称`,`我的极简流程`),this.AddIcon(`icon-paper-plane`,`JiJian`),this.TextBox1_Name(`Profession`,`专业模式`,e.Profession,`流程名称`,`我的专业流程`),this.AddIcon(`icon-plane`,`Profession`),this.TextBox1_Name(`RefOneFrmTree`,`绑定单表单模式`,e.RefFrm,`流程名称`,`我的单表单流程`),this.SelectItemsByGroupList(`RefOneFrmTree.SelectOneFrm`,`选择表单`,e.RefFrm_SelectOneFrm,!1,_.srcFrmTree,_.srcBindFrmList),this.AddIcon(`icon-notebook`,`RefOneFrmTree`),this.TextBox1_Name(`FrmTree`,`绑定多表单模式`,e.FrmTree_SelectFrms,`流程名称`,`我的多表单流程`),this.SelectItemsByGroupList(`FrmTree.SelectFrms`,`选择表单`,e.FrmTree_SelectFrms,!0,_.srcFrmTree,_.srcBindFrmList),this.AddIcon(`icon-layers`,`FrmTree`);let t=c.UrlGPN(`GPN_ImpFlow`,this.SystemNo);this.AddGoToUrl(`FlowImp`,`导入流程`,t,`请上传流程模板.`),this.AddIcon(`icon-arrow-down-circle`,`FlowImp`),this.SelectItemsByList(`LinkFlow`,`引入单流程组件`,this.LinkFlow,!1,m.GenerFlowFunc()),this.AddIcon(`icon-link`,`LinkFlow`),this.SelectItemsByGroupList(`LinkFlow.FlowNo`,`选择流程`,this.LinkFlow_FlowNo,!1,_.srcFlowSorts,_.srcFlows,!1),this.SelectItemsByList(`LinkFlowFunc`,`引入流程菜单(系统)`,this.LinkFlowFunc,!1,m.GenerFlowMenu()),this.AddIcon(`icon-link`,`LinkFlowFunc`),this.AddGroup(`B`,`单据`,``,`报销单、出库单、出门单，具有单号、标题字段的表单. 记录事情的经过、具有时间、地点、任务、具有叙事文性质。`),this.TextBox3_NameNoNote(l.Bill,`创建单据`,this.DocBill,`Bill_`,`编号`,`名称`,`存储表`,``),this.AddIcon(`icon-event`,`Bill`),this.SelectItemsByList(`Bill.IsAI`,`借助AI?`,`是否借助AI生成表单?`,!1,m.GenerAI()),this.SelectItemsByList(`BillLink`,`引入单据组件`,this.BillLink,!1,m.BillFunc()),this.AddIcon(`icon-link`,`BillLink`),this.SelectItemsByGroupList(`BillLink.FrmID`,`选择单据`,`选择单据`,!1,_.srcFrmTree,_.srcFrmListOfBill),this.FileUpload(`BillImp`,`导入单据模板`,this.BillImp,`请上传单据模板,如果模板中的编号已在表单库中存在,就提示错误该表单已经存在数据库中,不能导入`),this.AddIcon(`icon-cloud-upload`,`BillImp`),this.AddGroup(`C`,`实体`,``,`资产、学生、车辆，具有编号、名称字段的表单，管理相关的业务活动，描述事物的属性，具有说明文性质。`),this.TextBox3_NameNoNote(`EntityNoName`,`创建实体`,this.DocEntityNoName,`Entity_`,`实体ID`,`实体名称`,`存储表`,``),this.AddIcon(`icon-notebook`,`EntityNoName`),this.SelectItemsByList(`EntityNoName.IsAI`,`借助AI?`,`是否借助AI生成表单?`,!1,m.GenerAI()),this.TextBox2_NameNo(`EntityTree`,`创建树实体`,this.EntityTree_Help,`Tree_`,`编号`,`名称`,`商品类别`),this.AddIcon(`icon-organization`,`EntityTree`),this.SelectItemsByList(`EntityNoNameLink`,`引入实体组件`,this.EntityNoNameLink,!1,m.EntityNoNameFunc()),this.AddIcon(`icon-link`,`EntityNoNameLink`),this.SelectItemsByGroupList(`EntityNoNameLink.Ref`,`选择实体`,`选择要导入的实体`,!1,_.srcFrmTree,_.srcFrmEntityNoName),this.FileUpload(`EntityNoNameImp`,`导入实体模板`,this.EntityNoNameImp,`请上传实体模板,如果模板中的编号已在表单库中存在,就提示错误该表单已经存在数据库中,不能导入`),this.AddIcon(`icon-cloud-upload`,`EntityNoNameImp`),this.AddGroup(`U`,`字典管理`,``,`用于存储系统中不常变动的“键值对”数据，比如商品类别、省份、职位、大类、小类等.`),this.TextBox2_NameNo(`CreateSFTableNoName`,`创建编号名称字典表`,this.EntityTree_Help,`En_`,`编号`,`名称`,`省份、大类、小类`),this.TextBox2_NameNo(`CreateSFTableTree`,`创建树结构字典表`,this.EntityTree_Help,`Tree_`,`编号`,`名称`,`商品类别`),this.SelectItemsByList(`SFTable`,`引入字典维护`,`把字典维护的连接增加到菜单上.`,!1,_.SQLSFTableSysDict),this.AddIcon(`icon-link`,`SFTable`),this.AddGroup(`P`,`工程`,``,`项目管理、甘特图、任务跟踪、里程碑管理.`),this.TextBox1_Name(`PrjNew`,`新建工程模板`,this.PrjNew_Help,`模板名称`,`我的工程模板`),this.AddIcon(`icon-layers`,`PrjNew`),this.AddGroup(`W`,`活动(开发中)`,``,`调查问卷、外部订单、样表、外部用户信息采集.`),this.TextBox2_NameNo(`AskBill`,`表单(调查表,申报单)`,` 
    ##### 场景
    - 通过分享连接，让外部用户填写表单用于数据采集.
    - 客户调查: 让客户进行完成满意度调查.
    - 客户订单：让客户完成订单的填写，提交到后台审核.
    `,`AskFrm_`,`编号`,`名称`,`信息采集单`),this.AddIcon(`icon-people`,`AskBill`),this.SelectItemsByList(`AskBill.UserType`,`用户类型`,this.LinkFlowFunc,!1,m.AskFrmUserModel()),this.SelectItemsByList(`AskBill.UserType.DBTime`,`采集次数`,this.LinkFlowFunc,!1,m.AskFrmDBTime()),this.TextBox2_NameNo(`AskExam`,`考卷(样表,试卷,测评.)`,this.AskExam_Help,`AskFrm_`,`编号`,`名称`,`考卷测评`),this.AddIcon(`icon-bubbles`,`AskExam`),this.SelectItemsByList(`AskExam.UserType`,`用户类型`,this.LinkFlowFunc,!1,m.AskFrmUserModel()),this.SelectItemsByList(`AskExam.UserType.DBTime`,`采集次数`,this.LinkFlowFunc,!1,m.AskFrmDBTime()),this.TextBox1_Name(`AskFlow`,`流程(订单,审批.)`,this.AskFlow_Help,`名称`,`订单流程`,`请输入流程名称，比如活动申报、订单、建议反馈.`),this.AddIcon(`icon-paper-plane`,`AskFlow`),this.SelectItemsByList(`AskFlow.UserType`,`用户类型`,this.LinkFlowFunc,!1,m.AskFrmUserModel()),this.SelectItemsByList(`AskFlow.UserType.DBTime`,`采集次数`,this.LinkFlowFunc,!1,m.AskFrmDBTime()),this.AddHelp(`askFrmHelp`,`帮助`,`https://docs.qq.com/doc/DRFZyd3NzWW9TV1Fv`),this.AddGroup(`E`,`大屏列表`,`icon-chart`,`白色、蓝色大屏，各种图形分析.`),this.Table(l.RptBlue,`绑定/创建数据大屏`,`通用信息窗/大屏(蓝色风格)`,!1,async()=>{let e=(await(await r(async()=>{let{storageService:e}=await import(`./storage-jSatMdJe.js`);return{storageService:e}},__vite__mapDeps([0,1,2,3,4,5]))).storageService.getProjectList()).map(e=>({No:e.id,Name:e.name}));return e.unshift({No:`NEW`,Name:`【 创建新大屏 】`}),JSON.stringify(e)}),this.TextBox1_Name(l.RptBlue+`.Name`,`菜单名称`,`请输入在左侧菜单中显示的名称`,`菜单名称`,`大屏展示`),this.AddIcon(`icon-fire`,l.RptBlue+`.Name`);let n=c.UrlGPN(`GPN_RptWhite`,``,`&SystemNo=`+this.SystemNo+`&SortNo=`+this.SortNo);this.AddGoToUrl(`RptWhite`,`通用信息窗/大屏(白色风格)`,n,this.DocRptwhite),this.AddIcon(`icon-fire`,l.RptWhite),this.TextBox2_NameNo(`DBList`,`创建数据源列表`,this.DBList,`DB_`,`编号`,`名称`,`人员台账`),this.TextBox1_Name(`GenerListEn`,`GLEn通用列表组件`,this.GenerListEn,`输入名称`,`我的列表`,`请输入列表名称.`),this.AddIcon(`icon-wallet`,`GenerListEn`),this.AddGroup(`J`,`视图`,`icon-eyeglass`,`用数据源配置列表、查询、左树右表、甘特图数据展现.`),this.TextBox2_NameNo(`GLDBView`,`不分页视图`,this.DBList,`GL_`,`编号`,`名称`,`人员列表`),this.AddIcon(`icon-eye`,`GLDBView`),this.TextBox2_NameNo(`SearchBillView`,`分页视图`,this.DBList,`Search_`,`编号`,`名称`,`员工查询`),this.TextBox2_NameNo(`TreeEnsDBView`,`左树右表`,this.DBList,`TreeEns_`,`编号`,`名称`,`组织结构`),this.AddIcon(`icon-eyeglass`,`SearchBillView`),this.AddIcon(`icon-organization`,`TreeEnsDBView`),this.TextBox1_Name(`Rpt3DLowCode`,`三维交叉报表`,this.DocRpt3d,`名称`,`三维交叉报表`),this.SelectItemsByList(`Rpt3DLowCode.DBModel`,`选择数据源方式`,this.Rpt3DLowCode_DBModel_Help,!1,m.DBSrcModelGener()),this.TextBox1_Name(l.Rpt2DLowCode,`二维交叉报表`,this.DocRpt2d,`名称`,`二维交叉报表`),this.SelectItemsByList(`Rpt2DLowCode.DBModel`,`选择数据源方式`,this.Rpt2DLowCode_DBModel_Help,!1,m.DBSrcModelGener()),this.AddGroup(`D`,`高代码`,``,`TS全栈配置开发，基于13个页面模式解析，写文档一样编程.`),this.AddBlank(`Entity`,`Entity数据实体`,this.Search),this.AddTableByOptions({no:`Entity.EnName`,name:`选择实体`,columns:m.TableCols(),helpDocs:`选择实体(单选)`,IsMultiSelect:!1,srcOfList:await m.GenerEnsList(`Entity`)}),this.Table(`Entity.EnName.componentName`,`组件类型`,this.Search_Ens,!1,m.GenerEntitySort()),this.TextBox2_NameNo(`Entity.EnName.componentName.Paras`,`路径及参数`,this.Search_Ens_Paras,``,`参数`,`URL定义`,`&abc=1`),this.AddBlank(`GPN`,`GPN新建组件`,this.GPN),this.SelectItemsByList(`GPN.Ens`,`选择实体`,this.GPN_Ens,!1,`GPNMenuExt.GenerEnsList.GPN`),this.TextBox1_Name(`GPN.Ens.Paras`,`可选参数`,this.GPN_Ens_Paras,`参数`,`&1=1`),this.AddBlank(`TreeEntity`,`Tree实体组件`,this.TreeEns),this.AddTableByOptions({no:`TreeEntity.EnName`,name:`选择实体`,columns:m.TableCols(),helpDocs:`选择实体(单选)`,IsMultiSelect:!1,srcOfList:await m.GenerEnsList(`TreeEntity`)}),this.Table(`TreeEntity.EnName.componentName`,`组件类型`,this.Search_Ens,!1,m.GenerTreeEntitySort()),this.TextBox2_NameNo(`TreeEntity.EnName.componentName.Paras`,`路径及参数`,this.TreeEntity_Paras,``,`参数`,`URL定义`,``),this.AddBlank(`TreeEns`,`TreeEns树干叶子组件`,this.TreeEns),this.SelectItemsByList(`TreeEns.Ens`,`选择实体`,this.TreeEns_Ens,!1,`GPNMenuExt.GenerEnsList.TreeEns`),this.TextBox1_Name(`TreeEns.Ens.Paras`,`可选参数`,this.TreeEns_Paras,`参数`,`&1=1`),this.AddBlank(`GanttEns`,`GanttEns甘特图组件`,this.GanttEns),this.SelectItemsByList(`GanttEns.Ens`,`选择实体`,this.GanttEns_Ens,!1,`GPNMenuExt.GenerEnsList.GanttEns`),this.TextBox1_Name(`GanttEns.Ens.Paras`,`可选参数`,this.GanttEns_Paras,`参数`,`&1=1`),this.AddBlank(`GL`,`GL通用列表组件`,this.TreeEns),this.SelectItemsByList(`GL.Ens`,`选择实体`,this.TreeEns_Ens,!1,`GPNMenuExt.GenerEnsList.GL`),this.TextBox1_Name(`GL.Ens.Paras`,`可选参数`,this.GL_Paras,`参数`,`&1=1`),this.AddBlank(`PG`,`PG实体分组展示组件`,this.TreeEns),this.SelectItemsByList(`PG.Ens`,`选择实体`,this.TreeEns_Ens,!1,`GPNMenuExt.GenerEnsList.PG`),this.TextBox1_Name(`PG.Ens.Paras`,`可选参数`,this.PG_Paras,`参数`,`&1=1`),this.AddBlank(`TabPage`,`Tabs页面`,this.TabsEns),this.SelectItemsByList(`TabPage.Ens`,`选择实体`,this.TabsEns,!1,`GPNMenuExt.GenerEnsList.Tabs`),this.TextBox1_Name(`TabPage.Ens.Paras`,`可选参数`,this.TabsEns,`参数`,`&1=1`),this.AddBlank(`DataV`,`DataV大屏实体`,this.DocRptwhite),this.Table(`DataV.Ens`,`选择实体`,this.DocRptwhite,!1,await m.GenerEnsList(`DataV`)),this.TextBox1_Name(`DataV.Ens.Paras`,`可选参数`,this.DocRptwhite,`参数`,`&1=1`),this.AddBlank(`Rpt2D`,`2维报表`,this.Rpt2DHelp),this.SelectItemsByList(`Rpt2D.Ens`,`选择实体`,this.Rpt2DHelp,!1,`GPNMenuExt.GenerEnsList.Rpt2D`),this.TextBox1_Name(`Rpt2D.Ens.Paras`,`可选参数`,this.Rpt2DHelp,`参数`,`&1=1`),this.AddBlank(`Rpt3D`,`3维报表`,this.Rpt3DHelp),this.SelectItemsByList(`Rpt3D.Ens`,`选择实体`,this.Rpt3DHelp,!1,`GPNMenuExt.GenerEnsList.Rpt3D`),this.TextBox1_Name(`Rpt3D.Ens.Paras`,`可选参数`,this.Rpt3DHelp,`参数`,`&1=1`);let i=c.UrlGPN(`GPN_AIFrm`,``,`&From=GPN_MenuHardCode`);this.AddGoToUrl(`AiToolHardCode`,`AI工具`,i,`根据提示词或截图生成高代码实体，预览后可下载 ZIP（含 .ts/.cs/.java）。`),this.AddIcon(`icon-magic-wand`,`AiToolHardCode`),this.AddBlank(`OpenHelp`,`帮助`,`#### 帮助地址:  - https://docs.qq.com/doc/DRGZzblhkdWlOZXFG `,`icon-support`),this.AddGroup(`G`,`页面引用`),this.TextBox3_NameNoNote(l.SelfUrl,`自定义URL菜单`,this.DocSelfUrl,null,`指向文件`,`链接标签`,`URL地址`,`我的链接`),this.TextBox1_Name(l.Tabs,`Tabs页面容器`,this.DocTab,`名称`,`我的tab容器页`),this.AddGroup(`F`,`工具视图`),this.TextBox2_NameNo(`FrmEntityDtlView`,`实体从表`,this.FrmEntityDtlView,`View_`,`请输入视图ID`,`输入视图名称`,``),this.SelectItemsByGroupList(`FrmEntityDtlView.SelectFrm`,`选择实体`,`选择实体`,!1,_.srcFrmTree,_.srcFrmEntityNoName),this.SelectItemsByList(`FrmEntityDtlView.SelectFrm.Dtl`,`选择从表`,this.FrmEntityDtlView_Dtl,!1,()=>_.SQLOfDtls(this.RequestVal(`tb1`,`FrmEntityDtlView.SelectFrm`))),this.TextBox2_NameNo(`FrmBillDtlView`,`单据从表`,this.FrmBillDtlView,`View_`,`请输入视图ID`,`输入视图名称`,``),this.SelectItemsByGroupList(`FrmBillDtlView.SelectFrm`,`选择实体`,`选择实体`,!1,_.srcFrmTree,_.srcFrmListBill),this.SelectItemsByList(`FrmBillDtlView.SelectFrm.Dtl`,`选择从表`,this.FrmBillDtlView_Dtl,!1,()=>_.SQLOfDtls(this.RequestVal(`tb1`,`FrmBillDtlView.SelectFrm`))),this.TextBox3_NameNoNote(`FlowDtlView`,`流程从表`,this.FlowDtlView,`View_`,`请输入视图ID`,`输入视图名称`,`输入流程编号`,`流程从表视图`),this.SelectItemsByList(`FlowDtlView.SelectFlowDtl`,`选择从表`,this.FlowDtlView_Dtl,!1,()=>{let e=`ND`+Number.parseInt(this.RequestVal(`tb3`,`FlowDtlView`))+`01`;return _.SQLOfDtls(e)}),this.AddIcon(`icon-grid`,`FlowDtlView`),this.AddGroup(`H`,`OA应用`,``,`办公OA常用功能.`),this.TextBox1_Name(l.Info,`信息发布(新闻公告)`,this.Info,`名称`,`信息发布`),this.TextBox1_Name(`Schedule`,`日程`,this.Calendar,`名称`,`日程`),this.TextBox1_Name(l.Calendar,`日历`,this.Calendar,`名称`,`日历`),this.TextBox1_Name(l.Notepad,`记事本`,this.Notepad,`名称`,`记事本`),this.TextBox2_NameNo(l.KnowledgeManagement,`知识库`,this.KnowledgeManagement,`Knowled_`,`知识编号`,`名称`,`知识库`),this.TextBox1_Name(l.WorkRec,`工作日志`,this.WorkRec,`名称`,`工作日志`),this.AddBlank(`NetDisk`,`网盘`,this.NetDisk,`icon-cloud-upload`),this.AddBlank(`Message`,`消息/邮件`,this.Message,`icon-bubbles`),this.AddIcon(`icon-heart`,`Entity`),this.AddIcon(`icon-fire`,`GPN`),this.AddIcon(`icon-control-pause`,`TreeEns`),this.AddIcon(`icon-calendar`,`GanttEns`),this.AddIcon(`icon-cup`,`GL`),this.AddIcon(`icon-layers`,`PG`),this.AddIcon(`icon-link`,`SelfUrl`),this.AddIcon(`icon-doc`,`RptWhite`),this.AddIcon(`icon-drop`,`Tabs`),this.AddIcon(`icon-social-spotify`,`Rpt3D`),this.AddIcon(`icon-feed`,`Info`),this.AddIcon(`icon-doc`,`Notepad`),this.AddIcon(`icon-layers`,`KnowledgeManagement`),this.AddIcon(`icon-film`,`WorkRec`)}get SystemNo(){return this.params.SystemNo||this.RequestVal(`SystemNo`)||``}get SortNo(){return this.params.SortNo||this.RequestVal(`SortNo`)||``}async GenerSorts(e){return[]}async Save_TextBox_X(r,m,_,b,V){if(m=this.RequestVal(`SortNo`),r==`AiFlow`){let e=c.UrlGPN(`GPN_AIFlow`,`&SystemNo=`+this.SystemNo+`&ModelNo=`+m);return new y(O.GoToUrl,e)}let U=new v;if(U.Icon=`icon-user`,U.ModuleNo=m,U.ModuleNoT=this.GetSortName(m),U.SystemNo=this.SystemNo,U.SetPara(`EnName`,`TS.GPM.MenuGenerPage`),r==`GLDBView`){let e=new L;if(e.No=b,e.Name=_,await e.IsExits()==1)return new y(O.Error,`ID已经存在`);e.FK_FrmSort=m,e.SetPara(`DBViewSrcModel`,`Search`),e.SetValByKey(`ExpEn`,_),e.SetPara(`ExpName`,b),await e.Insert();let t=new p(`BP.CCBill.SearchBillView`);t.setPK(e.No),await t.Retrieve(),await t.DoMethodReturnString(`CheckGLGenerList`),U.MenuModel=`GLDBView`,U.Name=e.Name,U.FrmID=e.No,U.No=h.GenerGUID(),U.Icon=`icon-eyeglass`,U.SetPara(`EnName`,`TS.CCBill.GLDBView`),U.Tag1=e.No,U.Alias=`GLDBView_`+e.No,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/`+e.No+`?EnName=GL_DBGenerList&displayMode=table&FrmID=`+e.No,await U.Insert();let n=c.UrlEn(`TS.CCBill.GLDBView`,e.No);return new y(O.GoToUrl,n,`属性`)}if(r==`SearchBillView`){let e=new i;if(e.No=b,await e.IsExits()==1)return new y(O.Message,`ID:`+b+`已经存在,请重命名.`);let t=new x(`BP.WF.HttpHandler.WF_Admin_CCFormDesigner`);t.AddPara(`TB_Name`,_),t.AddPara(`TB_No`,b),t.AddPara(`DDL_DBSrc`,`local`),t.AddPara(`FK_FrmSort`,m),t.AddPara(`EntityType`,100);let n=await t.DoMethodReturnString(`NewFrmGuide_Create_DBList`);if(n.includes(`err@`)==1)return new y(O.Message,n);U.MenuModel=r,U.Name=_,U.FrmID=b,U.No=b,U.Icon=`icon-eye`,U.SetPara(`EnName`,`TS.CCBill.SearchBillView`),U.Tag1=b,U.Alias=`SearchBillView_`+b,U.UrlPath=`/@/CCFast/CCBill/SearchDBList.vue`,U.UrlExt=`/`+e.No+`?displayMode=table&FrmID=`+e.No,await U.Insert();let a=c.UrlEn(`TS.CCBill.SearchBillView`,b);return new y(O.GoToUrl,a,`属性`)}if(r==`TreeEnsDBView`){let e=new E;e.No=b,await e.IsExits()==0?(e.Name=_,e.FK_FrmSort=m,e.SetValByKey(`Note`,`No=编号,Name=名称,Email=邮件,Tel=电话`),e.SetValByKey(`IsLazy`,`1`),e.SetValByKey(`RootNo`,`0`),e.SetPara(`Note`,`No=编号,Name=名称,Email=邮件,Tel=电话`),e.SetPara(`IsLazy`,`1`),e.SetPara(`RootNo`,`0`),await e.Insert()):(await e.Retrieve(),e.Name=_,await e.Update());let t=new x(`BP.CCFast.Handler_CCFast`);t.AddPara(`PKVal`,e.No),t.AddPara(`MarkID`,`TreeEnsDBView.Tree`),t.AddPara(`DBModel`,`Search`);let n=await t.DoMethodReturnString(`GenerDBSrc_InitData`);if(n?.MyPK){let e=new C(n.MyPK);await e.Retrieve(),e.SetValByKey(`DoWay`,`SelfSQL`),e.SetValByKey(`Doc`,`SELECT No,Name,ParentNo, 'icon-home' as Icon From Port_Dept Where ParentNo='@Key'`),await e.Update()}let i=new x(`BP.CCFast.Handler_CCFast`);i.AddPara(`PKVal`,e.No),i.AddPara(`MarkID`,`TreeEnsDBView.Dtl`),i.AddPara(`DBModel`,`Search`);let a=await i.DoMethodReturnString(`GenerDBSrc_InitData`);if(a?.MyPK){let e=new C(a.MyPK);await e.Retrieve(),e.SetValByKey(`DoWay`,`SelfSQL`),e.SetValByKey(`Doc`,`SELECT No,Name,Email,Tel FROM Port_Emp WHERE FK_Dept='@Key'`),await e.Update()}let o=new x(`BP.CCFast.Handler_CCFast`);o.AddPara(`PKVal`,e.No),o.AddPara(`MarkID`,`TreeEnsDBView.Search`),o.AddPara(`DBModel`,`Search`);let s=await o.DoMethodReturnString(`GenerDBSrc_InitData`);if(s?.MyPK){let e=new C(s.MyPK);await e.Retrieve(),e.SetValByKey(`DoWay`,`SelfSQL`),e.SetValByKey(`Doc`,`SELECT No,Name,Email,Tel FROM Port_Emp Where No like '%@Key%' OR Name like '%@Key%'`),await e.Update()}U.MenuModel=r,U.Name=_,U.FrmID=b,U.No=b,U.Icon=`icon-organization`,U.SetPara(`EnName`,`TS.CCBill.TreeEnsDBView`),U.Tag1=b,U.Alias=`TreeEnsDBView_`+b,U.UrlPath=`/@/CCFast/DBView/TreeEnsDBView.vue`,U.UrlExt=`/`+e.No+`?displayMode=table&FrmID=`+e.No,await U.Insert();let l=c.UrlEn(`TS.CCBill.TreeEnsDBView`,b);return new y(O.GoToUrl,l,`属性`)}if(r==`LinkFlowFunc`)return console.log(`LinkFlowFunc`,b),U.MenuModel=r,U.Name=b,U.No=h.GenerGUID(),U.Icon=`icon-link`,U.SetPara(`EnName`,`TS.CCBill.GenerListEn`),U.Tag1=_,U.Alias=m+`_`+_,_.startsWith(`GL_`)?(U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/GL/${_.replace(`GL_`,``)}?No=${U.No}&EnName=${_}&Title=${b}`,U.MobileUrlExt=`/src/CCMobile/GenerList.vue`):_.startsWith(`TreeEns_`)?(U.UrlPath=`/@/WF/Comm/TreeEns.vue`,U.UrlExt=`/WF/Comm/TreeEns?EnName=${_}&No=${U.No}`):_.startsWith(`GanttEns_`)?(U.UrlPath=`/@/WF/Comm/GanttEns.vue`,U.UrlExt=`/WF/Comm/GanttEns?EnName=${_}&No=${U.No}`):_.startsWith(`GPN_`)&&(U.UrlPath=`/@/WF/Comm/UIEntity/GroupPageNew.vue`,U.UrlExt=`/WF/Comm/GroupPageNew_${_}?EnName=${_}&No=${U.No}`),await U.Insert(),new y(O.Message,`创建成功.`);if(r===`Schedule`)return U.Name=_,U.MenuModel=`Schedule`,U.IsEnable=1,U.Icon=`icon-notebook`,U.SetPara(`EnName`,`TS.CCOA.Schedule`),U.UrlPath=`/src/App/CCOA/Schedule/Schedule.vue`,await U.Insert(),U.UrlExt=`/Schedule`+U.No.substring(0,6)+`?PageID=`+U.No,await U.Update(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===`Profession`||r===`JiJian`||r==`RefOneFrmTree.SelectOneFrm`||r==`FrmTree.SelectFrms`){let t=new k;if(t.No=U.SystemNo,await t.IsExits()==0){let e=`CCFast`;o.CCBPMRunModel!=u.Single&&(e=`CCFast_`+T.OrgNo),t.No=e,await t.IsExits()==0&&(t.Name=`低代码流程`,o.CCBPMRunModel==u.Single?t.ParentNo=`1`:t.ParentNo=T.OrgNo,t.OrgNo=T.OrgNo,await t.Insert()),t.No=U.SystemNo;let n=new j;n.No=U.SystemNo,await n.Retrieve(),t.Name=n.Name,o.CCBPMRunModel==u.Single?t.ParentNo=e:t.ParentNo=T.OrgNo,t.OrgNo=T.OrgNo,await t.Insert()}let n=_,i=b,a=S.Prefessional,s=``;if(U.Icon=this.GetPageIcon(r),r==`JiJian`&&(a=S.JiJian),r==`RefOneFrmTree.SelectOneFrm`){n=this.RequestVal(`tb1`,`RefOneFrmTree`);let r=_,i=await e.creteFlow(t.No,S.RefOneFrmTree,n,r,V);if(i==null)return new y(O.Error,`创建流程失败，请检查表单/名称等参数。`);s=i,U.Icon=`icon-bulb`}else if(r==`FrmTree.SelectFrms`){n=this.RequestVal(`tb1`,`FrmTree`);let t=_,r=await e.creteFlow(m,S.FrmTree,n,t,V);if(r==null)return new y(O.Error,`创建流程失败，请检查表单/名称等参数。`);s=r,U.Icon=`icon-bulb`}else{let r=await e.creteFlow(t.No,a,n,i,V);if(r==null)return new y(O.Error,`创建流程失败，请检查URL/名称等参数。`);s=r}U.Name=n,U.Alias=`SearchFlow`+s,U.UrlPath=`/src/WF/Rpt/SearchFlow.vue?FlowNo=`+s,U.UrlExt=`/SearchFlow_${s}?FlowNo=${s}`,U.MobileUrlExt=`/src/CCMobile/Rpt/SearchFlow.vue?FlowNo=`+s,U.ModuleNo=m,U.SystemNo=this.SystemNo,U.MenuModel=`RefFlow`,U.FlowNo=s,U.IsEnable=1,U.SetPara(`FlowNo`,s),await U.Insert();let l=c.UrlFlowD(s);return new y(O.OpenUrlByNewWindow,l)}if(r==`FrmEntityDtlView`||r==`FrmBillDtlView`){let e=new I(_);if(await e.IsExits()==1)return new y(O.Message,`菜单ID:[`+_+`]已经存在`);if(e.setPKVal(b),await e.RetrieveFromDBSources()==1)return new y(O.Message,`表单ID:[`+b+`]已存在.`)}if(r==`FrmEntityDtlView.SelectFrm.Dtl`||r==`FrmBillDtlView.SelectFrm.Dtl`){let e=`FrmEntityDtlView`;r==`FrmBillDtlView.SelectFrm.Dtl`&&(e=`FrmBillDtlView`);let t=new I;t.No=this.RequestVal(`tb2`,e),t.Name=this.RequestVal(`tb1`,e);let n=new i(this.RequestVal(`tb1`,e+`.SelectFrm`));await n.RetrieveFromDBSources(),t.FrmNo=n.No,t.FrmName=n.Name,t.DtlNo=_,t.DtlName=b,t.PTable=t.No,await t.Insert(),U.MenuModel=e,U.Name=t.Name,U.FrmID=t.No,U.No=t.No,U.Icon=`icon-wallet`,U.SetPara(`EnName`,`TS.CCBill.FrmDtlView`),U.Tag1=b,U.Alias=`FrmEntityDtlView_`+t.No,U.UrlPath=`/@/CCFast/CCBill/SearchDBList.vue`,U.UrlExt=`/FrmDtlView_`+t.No+`?EnName=`+t.No,await U.Insert();let a=new p(`BP.CCBill.FrmDtlView`,t.No);await a.Retrieve(),a.DoMethodReturnString(`CheckIt`);let o=c.UrlEn(`TS.CCBill.FrmDtlView`,t.No);return new y(O.GoToUrl,o,`属性`)}if(r==`FlowDtlView`){if(await new I(_).IsExits()==1)return new y(O.Message,`菜单ID:[`+_+`]已经存在`);if(await new A(V).IsExits()==0)return new y(O.Message,`流程编号错误:`+V)}if(r==`FlowDtlView.SelectFlowDtl`){let e=new F;e.No=this.RequestVal(`tb2`,`FlowDtlView`),e.Name=this.RequestVal(`tb1`,`FlowDtlView`);let t=new A(this.RequestVal(`tb3`,`FlowDtlView`));await t.RetrieveFromDBSources(),e.FlowNo=t.No,e.DictID=`ND`+Number.parseInt(t.No+`01`),e.DictName=t.Name,e.DictDtlID=_,e.DictDtlName=b,await e.Insert(),U.MenuModel=`FlowDtlView`,U.Name=e.Name,U.FrmID=e.No,U.No=e.No,U.Icon=`icon-wallet`,U.SetPara(`EnName`,`TS.CCBill.FlowDtlView`),U.Tag1=b,U.Alias=`FlowDtlView_`+e.No,U.Name=e.Name,U.UrlExt=`/`+e.No+`?displayMode=table&FrmID=`+e.No,U.UrlPath=`/src/CCFast/CCBill/SearchDict.vue`,U.FrmID=e.No,U.ListModel=0,U.WorkType=`0`,await U.Insert();let n=c.UrlEn(`TS.CCBill.FlowDtlView`,e.No);return new y(O.GoToUrl,n,`属性`)}if(r==`GenerListEn`){U.MenuModel=r,U.Name=_;let e=new R;e.No=h.GenerGUID(),e.Name=_,await e.Insert(),U.No=e.No,U.Icon=`icon-wallet`,U.SetPara(`EnName`,`TS.CCBill.GenerListEn`),U.Tag1=e.No,U.Alias=m+`_`+e.No,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GenerList_${e.No}?EnName=GL_GLEn&EnID=`+e.No+`&Title=`+e.Name,U.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_GLEn&EnID=`+e.No+`&Title=`+e.Name,await U.Insert();let t=c.UrlEn(`TS.CCBill.GenerListEn`,e.No);return new y(O.GoToUrl,t,`设计通用列表`)}if([`TabPage.Ens.Paras`,`DataV.Ens.Paras`,`Rpt2D.Ens.Paras`,`Rpt3D.Ens.Paras`,`Search.EnName.Paras`,`GPN.Ens.Paras`,`TreeEns.Ens.Paras`,`GanttEns.Ens.Paras`,`GL.Ens.Paras`,`PG.Ens.Paras`,`Tabs.Ens.Paras`].includes(r)){let e=r.split(`.`)[0],t=r.split(`.`)[1],n=(await H()).get(e);if(!n)return D.error(`抱歉，你输入的类型不存在`),new y(O.DoNothing,null);let{file:i,urlPrefix:a,MUrlPrefix:o,factory:s}=n,c=this.RequestVal(`tb1`,e+`.`+t),u=await s.GetEn(c);if(U.ModuleNo=m,U.Name=u?._enMap?.EnDesc||u.PageTitle,U.Alias=m+`_`+c+h.GenerGUID(),U.UrlPath=i,U.UrlExt=a+`?EnName=`+c+`&`+_+h.GenerGUID(),U.SystemNo=this.SystemNo,U.MenuModel=l.FixedUrl,o){let e=_.trim().startsWith(`&`)?``:`&`;U.MobileUrlExt=`self://`+o+`?EnName=`+c+e+_}return U.IsEnable=1,U.Icon=this.GetPageIcon(e),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`Entity.EnName.componentName.Paras`){let e=this.RequestVal(`tb1`,`Entity.EnName`),t=this.RequestVal(`tb1`,`Entity.EnName.componentName`),n=await(await f(`ClassFactory`)).GetEn(e);if(U.ModuleNo=m,U.Name=n?._enMap?.EnDesc||n.PageTitle,U.Alias=m+`_`+e,U.UrlPath=`/@/WF/Comm/`+t+`.vue`,_+=``,_=_.trim(),_.length===0){let n=e.lastIndexOf(`.`);_=e.substring(n)+t}return U.UrlExt=h.GenerGUID().substring(5)+`?EnName=`+e,typeof b==`string`&&b.trim().length>0&&(U.UrlExt=_+`_`+t+`?EnName=`+e+`&`+b.replace(/\?/g,``).replace(/^&+/g,``)),U.SystemNo=this.SystemNo,U.MenuModel=l.FixedUrl,U.IsEnable=1,t==`Group`&&(U.Icon=`icon-pie-chart`),t==`Search`&&(U.Icon=`icon-magnifier`),t==`SearchRpt`&&(U.Icon=`icon-credit-card`),t==`Ens`&&(U.Icon=`icon-pencil`),t==`TabPage`&&(U.Icon=`icon-wallet`),t==`Tree`&&(U.Icon=`icon-organization`),t==`SearchTree`&&(U.Icon=`icon-organization`),t==`EditTree`&&(U.Icon=`icon-organization`),t==`En`&&(U.Icon=`icon-home`),t==`EnOnly`&&(U.Icon=`icon-home`),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`TreeEntity.EnName.componentName.Paras`){let e=this.RequestVal(`tb1`,`TreeEntity.EnName`),t=this.RequestVal(`tb1`,`TreeEntity.EnName.componentName`),n=await(await f(`ClassFactory`)).GetEn(e);if(U.ModuleNo=m,U.Name=n?._enMap?.EnDesc||n.PageTitle,U.Alias=m+`_`+e,U.UrlPath=`/@/WF/Comm/Tree/`+t+`.vue`,_+=``,_=_.trim(),_.length===0){let n=e.lastIndexOf(`.`);_=e.substring(n)+t}return U.UrlExt=h.GenerGUID().substring(5)+`?EnName=`+e,typeof b==`string`&&b.trim().length>0&&(U.UrlExt=_+`_`+t+`?EnName=`+e+`&`+b.replace(/\?/g,``).replace(/^&+/g,``)),U.SystemNo=this.SystemNo,U.MenuModel=l.FixedUrl,U.IsEnable=1,t==`SearchTree`&&(U.Icon=`icon-pie-chart`),t==`EditTree`&&(U.Icon=`icon-magnifier`),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===l.SelfUrl){U.ModuleNo=m,U.Name=_,U.UrlPath=b,U.UrlExt=V,U.SystemNo=this.SystemNo,U.MenuModel=l.SelfUrl,U.IsEnable=1;let e=new x(`BP.WF.HttpHandler.WF_Admin_FoolFormDesigner`);return e.AddPara(`name`,_),e.AddPara(`flag`,!0),U.Alias=await e.DoMethodReturnString(`ParseStringToPinyin`),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`LinkFlow.FlowNo`){let e=this.RequestVal(`tb1`,`LinkFlow`),t=_,n=new a(t);return await n.Retrieve(),U.MenuModel=`RefFlow`,e==`Home`&&(U.Name=`主页:`+n.Name,U.Alias=m+`_GL_CC`+n.No,U.UrlPath=`/src/WF/Comm/En.vue`,U.UrlExt=`/Flow_Home_${n.No}?EnName=TS.TSClass.FlowOneSetting&PKVal=${n.No}`),e==`FlowSearch`&&(U.Name=n.Name+`查询`,U.Alias=`SearchFlow`+n.No,U.UrlPath=`/src/WF/Rpt/SearchFlow.vue?FlowNo=`+n.No,U.UrlExt=`/SearchFlow_${n.No}?FlowNo=${n.No}`,U.MobileUrlExt=`/src/CCMobile/Rpt/SearchFlow.vue?FlowNo=${n.No}`,U.Icon=`icon-magnifier-add`),e==`FlowGroup`&&(U.Name=n.Name+`分析`,U.Icon=`icon-chart`,U.Alias=`FlowGroup`+n.No,U.UrlPath=`/src/WF/Rpt/GroupFlow.vue?FlowNo=`+n.No,U.UrlExt=`/GroupFlow_${n.No}?FlowNo=${n.No}`),e==`Start`&&(U.Alias=m+`_`+t,U.UrlPath=``,U.UrlExt=`self://WF/MyFlow?FlowNo=`+t,U.Name=`发起:`+n.Name,U.Icon=`icon-paper-plane`,U.MobileUrlExt=`self://CCMobile/MyFlow?FlowNo=${t}&Title=待办&FK_Flow=${n.No}`),e==`Todolist`&&(console.log(n.Name),U.Name=`待办:`+n.Name,U.Alias=m+`_GL_Todolist`+n.No,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GL_Todolist_${t}?EnName=GL_Todolist&FlowNo=${n.No}`,U.Icon=`icon-clock`,U.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Todolist&FlowNo=${t}&Title=待办&FK_Flow=${n.No}`),e==`Runing`&&(U.Name=`在途:`+n.Name,U.Alias=m+`_GL_Runing`+n.No,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GL_Running_${t}?EnName=GL_Runing&FlowNo=${n.No}`,U.Icon=`icon-hourglass`,U.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Running&FlowNo=${t}&Title=在途&FK_Flow=${n.No}`),e==`Complete`&&(U.Name=`已完成:`+n.Name,U.Alias=m+`_GL_Complete`+n.No,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GL_Complete_${t}?EnName=GL_Complete&FlowNo=${n.No}`,U.Icon=`icon-check`,U.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_Complete&FlowNo=${t}&Title=已完成&FK_Flow=${n.No}`),e==`DataV`&&(U.Name=`报表`+n.Name,U.Alias=m+`_GL_DataV`+n.No,U.UrlPath=`/@/views/data_visualization/index.vue`,U.UrlExt=`/WF/Comm/DataV?EnName=DataV_OneFlowEmp&FlowNo=${n.No}&`+this.SystemNo,U.Icon=`icon-check`,U.MobileUrlExt=`self://CCMobile/DataV?EnName=GL_Complete&FlowNo=${t}&Title=已完成&FK_Flow=${n.No}`,U.MenuModel=`FixedUrl`),e==`CC`&&(U.Name=`抄送:`+n.Name,U.Alias=m+`GL_CC`+n.No,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GL_CC_${t}?EnName=GL_CC&FlowNo=${n.No}`,U.Icon=`icon-bag`,U.MobileUrlExt=`self://CCMobile/GenerList?EnName=GL_CC&FlowNo=${t}&Title=抄送&FK_Flow=${n.No}`),e==`GPN_StartFlowByImpExcel`&&(U.Name=`Excel发起:`+n.Name,U.Alias=m+`GPN_StartFlowByImpExcel`+n.No,U.UrlPath=(await H())?.get(`GPN`)?.file||``,U.UrlExt=`/WF/Comm/GPN_StartFlowByImpExcel_${n.No}?EnName=GPN_StartFlowByImpExcel&FlowNo=${n.No}`,U.Icon=`icon-bag`),U.ModuleNo=m,U.SystemNo=this.SystemNo,e!=`DataV`&&(U.MenuModel=`RefFlow`),U.FlowNo=n.No,U.IsEnable=1,U.SetPara(`FlowNo`,n.No),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`EntityNoNameLink.Ref`){let e=this.RequestVal(`tb1`,`EntityNoNameLink`),t=new i(_);if(await t.Retrieve(),e==`Home`&&(U.Name=`主页:`+t.Name,U.Alias=m+`_Dict_Home_`+t.No,U.UrlPath=`/@/WF/Comm/En.vue`,U.UrlExt=`/Dict_Home_${t.No}?EnName=TS.CCBill.EntityNoNameSettingOne&PKVal=${t.No}`),e==`Search`&&(U.Name=`列表:`+t.Name,U.Alias=m+`_List_`+t.No,U.UrlPath=`/@/CCFast/CCBill/SearchEntityNoName.vue`,U.UrlExt=`/NoName_List_${t.No}?FrmID=${t.No}`),e==`Group`&&(U.Name=`分析:`+t.Name,U.Alias=m+`_Analy_`+t.No,U.UrlPath=`/@/CCFast/CCBill/SearchEntityNoName.vue`,U.UrlExt=`/NoName_Analy_${t.No}?FrmID=${t.No}&displayMode=group`),e==`Rpt`&&(U.Name=`报表:`+t.Name,U.Alias=m+`_Rpt_`+t.No,U.UrlPath=`/@/CCFast/CCBill/SearchEntityNoName.vue`,U.UrlExt=`/NoName_Rpt_${t.No}?FrmID=${t.No}&displayMode=rpt`),e==`BS`){U.Name=`大屏:`+t.Name,U.Alias=m+`_BigScreen_`+t.No,U.UrlPath=`/src/CCFast/Views/RptWhiteMain.vue`,U.UrlExt=`/NoName_BigScreen_${t.No}?PageID=FrmEntityNoName${t.No}`;let e=new B(`FrmEntityNoName`+t.No);e.FrmID=t.No,e.FrmName=t.Name,e.RptModel=`EnRptWhite`,await e.RetrieveFromDBSources()==0?await e.Insert():(e.FrmID=t.No,e.FrmName=t.Name,e.Update())}return U.ModuleNo=m,U.SystemNo=this.SystemNo,U.MenuModel=l.SelfUrl,U.IsEnable=1,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`BillLink.FrmID`){let e=this.RequestVal(`tb1`,`BillLink`),t=new i(_);if(await t.Retrieve(),e==`Home`&&(U.Name=`主页:`+t.Name,U.Alias=m+`_Dict_Home_`+t.No,U.UrlPath=`/@/WF/Comm/En.vue`,U.UrlExt=`/Dict_Home_${t.No}?EnName=TS.CCBill.BillSettingOne&PKVal=${t.No}`),e==`Search`&&(U.Name=`列表:`+t.Name,U.Alias=m+`_List_`+t.No,U.UrlPath=`/@/CCFast/CCBill/SearchBill.vue`,U.UrlExt=`/Dict_List_${t.No}?FrmID=${t.No}`),e==`Group`&&(U.Name=`分析:`+t.Name,U.Alias=m+`_Analy_`+t.No,U.UrlPath=`/@/CCFast/CCBill/SearchBill.vue`,U.UrlExt=`/Dict_Analy_${t.No}?FrmID=${t.No}&displayMode=group`),e==`Rpt`&&(U.Name=`报表:`+t.Name,U.Alias=m+`_Rpt_`+t.No,U.UrlPath=`/@/CCFast/CCBill/SearchBill.vue`,U.UrlExt=`/Dict_Rpt_${t.No}?FrmID=${t.No}&displayMode=rpt`),e==`BS`){U.Name=`大屏:`+t.Name,U.Alias=m+`_BigScreen_`+t.No,U.UrlPath=`/src/CCFast/Views/RptWhiteMain.vue`,U.UrlExt=`/Dict_BigScreen_${t.No}?PageID=${t.No}`;let e=new B(t.No);e.FrmID=t.No,e.FrmName=t.Name,e.RptModel=`BillRptWhite`,await e.IsExits()==0?await e.Insert():await e.Update()}return U.ModuleNo=m,U.SystemNo=this.SystemNo,U.MenuModel=l.SelfUrl,U.IsEnable=1,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`BillImp`||r===`EntityNoNameImp`)try{let e=new w;if(e.No=U.SystemNo,await e.IsExits()==0){let t=`CCFast`;o.CCBPMRunModel!=u.Single&&(t=`CCFast_`+T.OrgNo),e.No=t,await e.IsExits()==0&&(e.Name=`低代码表单`,o.CCBPMRunModel==u.Single?e.ParentNo=`1`:e.ParentNo=T.OrgNo||`1`,e.OrgNo=T.OrgNo,await e.Insert()),e.No=U.SystemNo;let n=new j;n.No=U.SystemNo,await n.Retrieve(),e.Name=n.Name,o.CCBPMRunModel==u.Single?e.ParentNo=t:e.ParentNo=T.OrgNo||`1`,e.OrgNo=T.OrgNo,await e.Insert()}let t=new x(`BP.WF.HttpHandler.WF_Admin_Template`);t.AddFile(this.UploadFile),t.AddPara(`RB_ImpType`,0),t.AddPara(`FrmSort`,this.SystemNo),t.AddPara(`EntityType`,r===`BillImp`?`1`:`5`);let n=await t.DoMethodReturnString(`ImpFrmLocal_Done`);if(n.includes(`err@`))return new y(O.Error,n);let i=Array.isArray(n)?n[0]:n;return U.Name=i.Name,U.FrmID=i.No,U.UrlExt=i.No+`?displayMode=table&FrmID=`+i.No,r===`BillImp`&&(U.UrlPath=`/src/CCFast/CCBill/SearchBill.vue`,U.MenuModel=l.Bill,U.SetPara(`EnName`,`TS.CCBill.FrmBill`),U.Icon=this.GetPageIcon(`Bill`)),r===`EntityNoNameImp`&&(U.UrlPath=`/src/CCFast/CCBill/SearchEntityNoName.vue`,U.MenuModel=l.EntityNoName,U.SetPara(`EnName`,`TS.CCBill.FrmEntityNoName`),U.Icon=this.GetPageIcon(`EntityNoName`)),U.ListModel=0,U.WorkType=`0`,U.SetPara(`EnPKVal`,i.No),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}catch(e){return new y(O.Error,e)}if(r===l.StandAloneFlow){let e=new x(`BP.WF.HttpHandler.WF_GPM_CreateMenu`);e.AddPara(`SortNo`,m),e.AddPara(`FlowName`,_),e.AddPara(`FlowDevModel`,0),e.AddPara(`ModuleNo`,m);let t=await e.DoMethodReturnString(`StandAloneFlow_Save`);return typeof t==`string`&&t.startsWith(`err@`)?new y(O.Error,t):(U.ModuleNo=m,U.Name=_,U.UrlExt=b,U.MenuModel=l.StandAloneFlow,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null))}if(r===`RptWhite`){let e=c.UrlGPN(`GPN_RptWhite`,``,``);return new y(O.GoToUrl,e)}if(r===`FlowRptWhite.BindFlow`||r===`BillRptWhite.BindFrm`||r===`EnRptWhite.BindFrm`||r===`EntityRptWhite.EnName`){let e=r.substring(0,r.indexOf(`.`));U.Name=this.RequestVal(`tb1`,e),U.MenuModel=l.RptWhite,U.IsEnable=1,U.Icon=this.GetPageIcon(`RptWhite`),U.SetPara(`EnName`,`TS.CCFast.Rpt3D`),U.SetPara(`RptModel`,e),U.SetPara(`BindNo`,_),U.SetPara(`BindName`,b),U.UrlPath=`/src/CCFast/Views/RptWhiteMain.vue`,await U.Insert(),U.UrlExt=`/RptWhite`+U.No.substring(0,6)+`?PageID=`+U.No,await U.Update(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`);let t=new B(U.No);return t.Name=U.Name,t.RptModel=e,r===`FlowRptWhite.BindFlow`&&(t.FlowNo=_,t.FlowName=b),(r===`BillRptWhite.BindFrm`||r===`EnRptWhite.BindFrm`)&&(t.FrmID=_,t.FrmName=b),r===`EntityRptWhite.EnName`&&(t.FrmID=_,t.FrmName=b),await t.Insert(),new y(O.CloseAndReload,null)}if(r==`EntityTree`){let e=new d;e.Name=_,e.No=b,e.FK_SFDBSrc=`local`,e.DBSrcType=`EnTable`,e.DBType=0,e.FK_Val=b,e.CodeStruct=1,e.CodeStruct==0?e.SetPara(`EnName`,`TS.FrmUI.EnTableNoName`):e.SetPara(`EnName`,`TS.FrmUI.EnTableTree`),await e.Insert();let t=new p(`BP.Sys.SFTable`,e.No);return await t.Retrieve(),await t.DoMethodReturnString(`CheckEnTable`),await t.DoMethodReturnString(`GenerDataOfJson`),U.Name=_,U.MenuModel=`SFTable`,U.IsEnable=1,U.Icon=this.GetPageIcon(`SFTable`),U.UrlPath=`/src/WF/Comm/SFTable/EnTree.vue`,U.UrlExt=`/SFTableEnTree_${h.GenerGUID()}?FK_SFTable=${b}`,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`CreateSFTableNoName`||r==`CreateSFTableTree`){let e=new d;e.Name=_,e.No=b,e.TableDesc=V,e.RDT=g.CurrentDateTime,e.FK_SFDBSrc=`local`,e.DBSrcType=`EnTable`,e.DBType=0,e.FK_Val=e.No,e.CodeStruct=r===`CreateSFTableNoName`?0:1,e.CodeStruct==0?e.SetPara(`EnName`,`TS.FrmUI.EnTableNoName`):e.SetPara(`EnName`,`TS.FrmUI.EnTableTree`),await e.Insert();let t=new p(`BP.Sys.SFTable`,e.No);return await t.Retrieve(),await t.DoMethodReturnString(`CheckEnTable`),await t.DoMethodReturnString(`GenerDataOfJson`),U.Name=_,U.MenuModel=`SFTable`,U.IsEnable=1,U.Icon=this.GetPageIcon(`SFTable`),U.Alias=`SFTableNoName_${_}_${h.GenerGUID()}`,e.CodeStruct==0?U.UrlPath=`/src/WF/Comm/SFTable/EnNoName.vue`:U.UrlPath=`/src/WF/Comm/SFTable/EnTree.vue`,U.UrlExt=`/SFTableNoName_${h.GenerGUID()}?FK_SFTable=${b}`,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`SFTable`){U.Name=b,U.MenuModel=`SFTable`,U.IsEnable=1,U.Icon=this.GetPageIcon(`SFTable`),U.Alias=`SFTableNoName_${_}_${h.GenerGUID()}`;let e=new d(_);return await e.RetrieveFromDBSources(),e.DBSrcType==`EnTable`?e.CodeStruct==0?U.UrlPath=`/src/WF/Comm/SFTable/EnNoName.vue`:U.UrlPath=`/src/WF/Comm/SFTable/EnTree.vue`:e.CodeStruct==0?U.UrlPath=`/src/WF/Comm/SFTable/SFTableNoName.vue`:U.UrlPath=`/src/WF/Comm/SFTable/SFTableTree.vue`,e.CodeStruct==0?U.UrlExt=`/SFTableNoName_${h.GenerGUID()}?FK_SFTable=${_}`:U.UrlExt=`/SFTableTree_${h.GenerGUID()}?FK_SFTable=${_}`,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===l.NetDisk)return U.InitMenu(`TreeEns_DirectoryTree2FileDtl`,`网盘`,this.GetPageIcon(`NetDisk`)),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===`Message`)return U.InitMenu(`TreeEns_Message`,`消息/邮件`,this.GetPageIcon(`Message`)),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===`RptBlue.Name`){let e=this.RequestVal(`tb1`,l.RptBlue),r=_;if(U.Name=r,U.Tag1=e===`NEW`?s():e,U.MenuModel=l.RptBlue,U.IsEnable=1,U.Icon=this.GetPageIcon(`RptBlue`)||`icon-fire`,U.SetPara(`EnName`,`TS.VD.VDProject`),U.UrlPath=`/src/WF/Admin/VisualDesigner/Preview.vue`,U.path=`#/DataVisual/Preview?id=`+U.Tag1,await U.Insert(),U.UrlExt=`/VDP/${U.Tag1}?id=${U.Tag1}`,await U.Update(),e===`NEW`){let e=n.createProject(r,{description:``,categoryNo:``,enableAuth:!1,status:t.Published});if(e.id=U.Tag1,await n.saveProject(e)){D.success(`创建成功，即将打开大屏编辑器...`);let t=`${window.location.origin+window.location.pathname}#/DataVisual/Designer?id=${e.id}`;window.open(t,`_blank`)}else D.error(`创建大屏模板失败`)}else D.success(`绑定大屏模板成功.`);return new y(O.CloseAndReload,null)}if(r===l.Tabs)return U.Name=_,U.MenuModel=l.Tabs,U.IsEnable=1,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===`Rpt3DLowCode.DBModel`){if(U.ModuleNo=m,U.SystemNo=this.SystemNo,U.Name=this.RequestVal(`tb1`,`Rpt3DLowCode`),U.Icon=this.GetPageIcon(`Rpt3DLowCode`),U.MenuModel=l.Rpt3DLowCode,_==`Self`?U.SetPara(`EnName`,`TS.CCFast.Rpt3DLowCodeForSQL`):U.SetPara(`EnName`,`TS.CCFast.Rpt3DLowCodeForDBSrc`),await U.Insert(),U.UrlExt=`/WF/Comm/Rpt3D`+h.GenerGUID()+`?EnName=Rpt3D_GenerLowCode&RptID=`+U.No,U.UrlPath=`/@/WF/Comm/Rpt3D.vue`,U.Alias=U.No,await U.Update(),_==`Self`){let e=new P;e.No=U.No,e.Name=U.Name,e.RptType=`Rpt3D`,e.DBModel=_,e.Init_Default(),await e.Insert()}else{let e=new N;e.No=U.No,e.Name=U.Name,e.RptType=`Rpt3D`,e.DBModel=_,e.Init_Default(),await e.Insert()}return D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload)}if(r===`Rpt2DLowCode.DBModel`){U.ModuleNo=m,U.SystemNo=this.SystemNo,U.Name=this.RequestVal(`tb1`,`Rpt2DLowCode`),U.Icon=this.GetPageIcon(`Rpt2DLowCode`),U.MenuModel=l.Rpt2DLowCode,U.SetPara(`EnName`,`TS.CCFast.Rpt2DLowCode`),await U.Insert(),U.UrlExt=`/WF/Comm/Rpt2D`+h.GenerGUID()+`?EnName=Rpt2D_GenerLowCode&RptID=`+U.No,U.UrlPath=`/@/WF/Comm/Rpt2D.vue`,U.Alias=U.No,await U.Update();let e=new M;return e.No=U.No,e.Name=U.Name,e.RptType=`Rpt2D`,e.DBModel=_,e.Init_Default(),await e.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload)}if(r===l.FlowUrl)return new y(O.Error,`该功能尚未实现：流程URL菜单。`);if(r===l.Func){let e=new z;return e.Name=_,e.FuncID=b,await e.Insert(),U.Name=e.Name,U.MenuModel=l.Func,U.Icon=this.GetPageIcon(`Func`),U.UrlExt=e.No,U.SetPara(`EnName`,`TS.CCFast.Func`),U.SetPara(`EnPKVal`,e.No),U.No=e.No,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`Dict`||r===`EntityNoName`||r===`Bill`){let e=new w;if(e.No=U.SystemNo,await e.IsExits()==0){let t=`CCFast`;o.CCBPMRunModel!=u.Single&&(t=`CCFast_`+T.OrgNo),e.No=t,await e.IsExits()==0&&(e.Name=`低代码表单`,o.CCBPMRunModel==u.Single?e.ParentNo=`1`:e.ParentNo=T.OrgNo||`1`,e.OrgNo=T.OrgNo,await e.Insert()),e.No=U.SystemNo;let n=new j;n.No=U.SystemNo,await n.Retrieve(),e.Name=n.Name,o.CCBPMRunModel==u.Single?e.ParentNo=t:e.ParentNo=T.OrgNo||`1`,e.OrgNo=T.OrgNo,await e.Insert()}}if(r===`Dict`){let e=b,t=_,n=new x(`BP.WF.HttpHandler.WF_Admin_CCFormDesigner`);return n.AddPara(`TB_No`,e),n.AddPara(`TB_Name`,t),n.AddPara(`TB_PTable`,e),n.AddPara(`FK_FrmSort`,U.SystemNo),n.AddPara(`EntityType`,2),await n.DoMethodReturnString(`NewFrmGuide_Create`),U.Name=t,U.UrlExt=e+`?displayMode=table&FrmID=`+e,U.UrlPath=`/src/CCFast/CCBill/SearchDict.vue`,U.FrmID=e,U.MenuModel=l.Dict,U.ListModel=0,U.WorkType=`0`,U.SetPara(`EnName`,`TS.CCBill.FrmDict`),U.SetPara(`EnPKVal`,e),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`EntityNoName`){let e=b,t=_,n=V,r=new x(`BP.WF.HttpHandler.WF_Admin_CCFormDesigner`);r.AddPara(`TB_No`,e),r.AddPara(`TB_Name`,t),r.AddPara(`TB_PTable`,n),r.AddPara(`EntityType`,5),r.AddPara(`FK_FrmSort`,U.SystemNo),await r.DoMethodReturnString(`NewFrmGuide_Create`),U.Name=t,U.UrlExt=e+`?displayMode=table&FrmID=`+e,U.UrlPath=`/src/CCFast/CCBill/SearchEntityNoName.vue`,U.FrmID=e,U.MenuModel=l.EntityNoName,U.ListModel=0,U.WorkType=`0`,U.SetPara(`EnName`,`TS.CCBill.FrmEntityNoName`),U.SetPara(`EnPKVal`,e),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`)}if(r===`EntityNoName.IsAI`){if(_==`0`)return new y(O.CloseAndReload,null);let e=this.RequestVal(`tb2`,`EntityNoName`),t=c.UrlGPN(`GPN_AIFrm`,``,`&From=Menu&FrmID=`+e);return new y(O.GoToUrl,t)}if(r===l.DBList){let e=b,t=_,n=new x(`BP.WF.HttpHandler.WF_Admin_CCFormDesigner`);n.AddPara(`TB_No`,e),n.AddPara(`TB_Name`,t),n.AddPara(`TB_PTable`,e),n.AddPara(`EntityType`,2);let r=await n.DoMethodReturnString(`NewFrmGuide_Create_DBList`);if(typeof r==`string`&&r.startsWith(`err@`))return new y(O.Error,r);U.Name=t,U.UrlExt=e+`?FrmID=`+e,U.UrlPath=`/src/CCFast/CCBill/SearchDBList.vue`,U.MenuModel=l.DBList,U.FrmID=e,U.ListModel=0,U.WorkType=`0`,U.Icon=this.GetPageIcon(`DBList`),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`);let i=c.UrlEn(`TS.CCBill.DBList`,e);return new y(O.GoToUrl,i)}if(r===l.DictCopy)return new y(O.Error,`该功能尚未实现：复制实体。`);if(r===l.Bill){let e=b,t=_,n=V,r=new x(`BP.WF.HttpHandler.WF_Admin_CCFormDesigner`);r.AddPara(`TB_No`,e),r.AddPara(`TB_Name`,t),r.AddPara(`TB_PTable`,n),r.AddPara(`EntityType`,1),r.AddPara(`FK_FrmSort`,U.SystemNo),await r.DoMethodReturnString(`NewFrmGuide_Create`),U.Name=t,U.UrlExt=e+`?displayMode=table&FrmID=`+e,U.UrlPath=`/src/CCFast/CCBill/SearchBill.vue`,U.FrmID=e,U.MenuModel=l.Bill,U.ListModel=0,U.WorkType=`0`,U.SetPara(`EnName`,`TS.CCBill.FrmBill`),U.SetPara(`EnPKVal`,e),U.Icon=this.GetPageIcon(`Bill`),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`)}if(r===`Bill.IsAI`){if(_==`0`)return new y(O.CloseAndReload,null);let e=this.RequestVal(`tb2`,`Bill`),t=c.UrlGPN(`GPN_AIFrm`,``,`&From=Menu&FrmID=`+e);return new y(O.GoToUrl,t)}if(r.includes(`DBTime`)==1&&(r.includes(`AskBill`)||r.includes(`AskFlow`)||r.includes(`AskExam`))){let t=``,n=``,i=``,a=``;if(r.includes(`AskExam`)&&(t=this.RequestVal(`tb2`,`AskExam`)),r.includes(`AskBill`)&&(t=this.RequestVal(`tb2`,`AskBill`)),r.includes(`AskFlow`)&&(t=this.RequestVal(`tb1`,`AskFlow`)),r.includes(`AskExam`)&&(n=this.RequestVal(`tb1`,`AskExam`)),r.includes(`AskBill`)&&(n=this.RequestVal(`tb1`,`AskBill`)),r.includes(`AskFlow`)&&(n=this.RequestVal(`tb1`,`AskFlow`)),r.includes(`AskExam`)&&(i=this.RequestVal(`tb1`,`AskExam.UserType`)),r.includes(`AskBill`)&&(i=this.RequestVal(`tb1`,`AskBill.UserType`)),r.includes(`AskFlow`)&&(i=this.RequestVal(`tb1`,`AskFlow.UserType`)),r.includes(`AskBill`)&&(a=`AskBill`),r.includes(`AskExam`)&&(a=`AskExam`),r.includes(`AskFlow`)&&(a=`AskFlow`),r.includes(`AskFlow`)==0){let e=new x(`BP.WF.HttpHandler.WF_Admin_CCFormDesigner`);e.AddPara(`TB_No`,t),e.AddPara(`TB_Name`,n),e.AddPara(`TB_PTable`,t),r.includes(`AskBill`)==1?e.AddPara(`EntityType`,4):e.AddPara(`EntityType`,6),e.AddPara(`FK_FrmSort`,U.SystemNo),e.AddPara(`AskFrmApp`,a),e.AddPara(`AskFrmUserType`,i),e.AddPara(`AskFrmDBTime`,_);let o=await e.DoMethodReturnString(`NewFrmGuide_Create`);if(typeof o==`string`&&o.includes(`err@`)==1)return new y(O.Close,o)}if(r.includes(`AskFlow`)==1){let n=new k;if(n.No=U.SystemNo,await n.IsExits()==0){let e=`CCFast`;o.CCBPMRunModel!=u.Single&&(e=`CCFast_`+T.OrgNo),n.No=e,await n.IsExits()==0&&(n.Name=`低代码流程`,o.CCBPMRunModel==u.Single?n.ParentNo=`1`:n.ParentNo=T.OrgNo,n.OrgNo=T.OrgNo,await n.Insert()),n.No=U.SystemNo;let t=new j;t.No=U.SystemNo,await t.Retrieve(),n.Name=t.Name,o.CCBPMRunModel==u.Single?n.ParentNo=e:n.ParentNo=T.OrgNo,n.OrgNo=T.OrgNo,await n.Insert()}let r=this.RequestVal(`tb1`,`AskFlow`),s=b,c=S.Prefessional;U.Icon=this.GetPageIcon(a),c=S.JiJian;let l=await e.creteFlow(n.No,c,r,s,V);if(l==null)return new y(O.Error,`创建流程失败，请检查URL/名称等参数。`);let d=new A;d.No=l,await d.Retrieve(),d.IsCanStart=0,d.SetPara(`AskFrmDBTime`,_),d.SetPara(`AskFrmUserType`,i),await d.Update();let f=new x(`BP.CCBill.AskFrm.HttpHandlerFrmAsk`);f.AddPara(`FrmID`,`ND`+parseInt(l)+`Rpt`),await f.DoMethodReturnString(`CheckAskFrm`),f.AddPara(`FrmID`,`ND`+parseInt(l)+`01`),await f.DoMethodReturnString(`CheckAskFrm`),t=l}return U.Name=n,U.FrmID=t,a===`AskFlow`&&(U.FlowNo=t),U.MenuModel=`AskFrm`,U.ListModel=0,U.WorkType=`0`,U.SetPara(`EnName`,`TS.CCBill.`+a),U.SetPara(`EnPKVal`,t),U.SetPara(`AskFrmApp`,a),U.Icon=this.GetPageIcon(`AskFrm`),U.Tag1=t,U.Alias=`askFrm_`+t,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/`+t+`?EnName=GL_`+a+`&displayMode=table&FrmID=`+t+`&FlowNo=`+t,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===l.DictRef)return new y(O.Error,`该功能尚未实现：引入实体。`);if(r===l.DictTable){let e=new d;return e.No=b,e.Name=_,e.No==_||e.Name==``?new y(O.Error,`名称与编号不能为空。`):await e.IsExits()?new y(O.Error,`编号已经存在[`+e.No+`]，请使用其他的编号。`):(e.DBSrcType=`SysDict`,e.CodeStruct=0,await e.Insert(),U.Name=e.Name,U.UrlExt=e.No,U.MenuModel=l.DictTable,U.SystemNo=this.SystemNo,U.SetPara(`CodeStruct`,0),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null))}if(r===l.DictTableTree){let e=new d;return e.No=b,e.Name=_,e.No==_||e.Name==``?new y(O.Error,`名称与编号不能为空。`):await e.IsExits()?new y(O.Error,`编号已经存在[`+e.No+`]，请使用其他的编号。`):(e.SrcType=`SysDict`,e.CodeStruct=1,U.SetPara(`CodeStruct`,1),await e.Insert(),U.Name=e.Name,U.UrlExt=e.No,U.MenuModel=l.DictTableTree,await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null))}if(r===l.Task)return U.Name=_,U.UrlExt=`/src/CCFast/Task/Task.htm`,U.UrlPath=U.UrlExt,U.MenuModel=`Task`,U.Mark=`Task`,U.Icon=this.GetPageIcon(`Task`),U.SetPara(`EnName`,`TS.GPM.MenuExt`),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===l.Info){let e=new v;return e.ModuleNo=m,e.SystemNo=this.SystemNo,e.Name=_,e.Icon=this.GetPageIcon(`Info`),e.InitMenu(`GL_InfoList`,_,this.GetPageIcon(`Info`)),await e.Insert(),new y(O.CloseAndReload,null)}if(r===l.WorkRec){let e=new v;return e.ModuleNo=m,e.SystemNo=this.SystemNo,e.Name=_,e.Icon=this.GetPageIcon(`WorkRec`),e.InitMenuSearch(`TS.CCOA.WorkRec`,_,``,e.Icon),await e.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===`Schedule`)return U.InitMenuEns(`TS.CCOA.Schedule`,`日程`,`&1=1`,this.GetPageIcon(`Schedule`)),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===l.Calendar)return U.Name=_,U.MenuModel=`Calendar`,U.IsEnable=1,U.Icon=this.GetPageIcon(`Calendar`),U.SetPara(`EnName`,`TS.CCOA.CalendarDBSrc`),U.UrlPath=`/src/App/CCOA/Calendar/Calendar.vue`,U.MobileUrlExt=`/src/App/CCOA/Calendar/CCFastMobile/CalendarMobile.vue`,await U.Insert(),U.UrlExt=`/Calendar`+U.No.substring(0,6)+`?PageID=`+U.No,await U.Update(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===l.Notepad)return U.InitMenu(`TreeEns_Notepad`,`记事本`,this.GetPageIcon(`Notepad`)),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r===l.KnowledgeManagement){let e=new x(`BP.CCOA.HttpHandler.CCOA_Knowledge`);return e.AddPara(`KnowledgeNo`,b),await e.DoMethodReturnJson(`Knowledge_IsExits`),U.Name=_,U.KnowledgeNo=b,U.FrmID=b,U.UrlExt=`/KnowledgeManagement_`+U.KnowledgeNo+`?PageID=`+U.KnowledgeNo,U.UrlPath=`/src/CCOA/KnowledgeManagement/Default.vue`,U.MobileUrlExt=`/src/CCOA/KnowledgeManagement/CCFastMobile/Default.vue`,U.MenuModel=`KnowledgeManagement`,U.Mark=`KnowledgeManagement`,U.Icon=`icon-eyeglass`,U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}if(r===l.WorkRec)return U.ModuleNo=m,U.Name=_,U.UrlPath=`/src/WF/Comm/Search.vue?EnsName=TS.CCOA.WorkLog.WorkRec&1=1`,U.MobileUrlExt=`/@/CCMobile/Comm/Search.vue`,U.UrlExt=`/src/WF/Comm/Search.vue?EnsName=TS.CCOA.WorkLog.WorkRec&1=1`,U.UrlPath=U.UrlExt,U.SystemNo=this.SystemNo,U.MenuModel=`WorkRec`,U.IsEnable=1,U.Alias=h.GenerGUID(),await U.Insert(),D.info(`创建成功，您可以在在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null);if(r==`PrjNew`){let e=_;if(!e)return new y(O.Error,`请输入工程模板名称.`);let t=new x(`BP.CCPrj.HttpHandler.WF_Admin_CCPrj`);t.AddPara(`Name`,e),t.AddPara(`SortNo`,m);let n=await t.DoMethodReturnString(`Prj_CreateTemplate`)+``;return!n||n.includes(`err@`)?new y(O.Error,n||`创建工程模板失败.`):(U.Name=e,U.Alias=`SearchPrj`+n,U.UrlPath=`/src/CCFast/CCPrj/SearchPrj.vue?PrjNo=`+n,U.UrlExt=`/SearchPrj_${n}?PrjNo=${n}`,U.ModuleNo=m,U.SystemNo=this.SystemNo,U.MenuModel=`RefPrj`,U.IsEnable=1,U.SetPara(`PrjNo`,n),U.Icon=`icon-layers`,await U.Insert(),new y(O.CloseAndReload,null))}if(r==`PrjImp`)return new y(O.Message,`开发中`);if(r===`LinkPrj.PrjNo`){let e=this.RequestVal(`tb1`,`LinkPrj`),t=_,n=b;return U.MenuModel=`RefPrj`,e==`PrjSearch`&&(U.Name=n+`查询`,U.Alias=`SearchPrj`+t,U.UrlPath=`/src/CCFast/CCPrj/SearchPrj.vue?PrjNo=`+t,U.UrlExt=`/SearchPrj_${t}?PrjNo=${t}`,U.Icon=`icon-magnifier-add`),e==`Start`&&(U.Alias=m+`_PrjStart_`+t,U.UrlPath=``,U.UrlExt=`self://CCFast/CCPrj/MyPrj?PrjNo=`+t,U.Name=`发起:`+n,U.Icon=`icon-paper-plane`),e==`Todolist`&&(U.Name=`待办:`+n,U.Alias=m+`_GL_PrjTodolist`+t,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GL_PrjTodolist_${t}?EnName=GL_PrjTodolist&PrjNo=${t}`,U.Icon=`icon-clock`),e==`Runing`&&(U.Name=`在途:`+n,U.Alias=m+`_GL_PrjRuning`+t,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GL_PrjRuning_${t}?EnName=GL_PrjRuning&PrjNo=${t}`,U.Icon=`icon-hourglass`),e==`Complete`&&(U.Name=`已完成:`+n,U.Alias=m+`_GL_PrjComplete`+t,U.UrlPath=`/@/WF/views/GenerList.vue`,U.UrlExt=`/WF/Comm/GL_PrjComplete_${t}?EnName=GL_PrjComplete&PrjNo=${t}`,U.Icon=`icon-check`),U.ModuleNo=m,U.SystemNo=this.SystemNo,U.IsEnable=1,U.SetPara(`PrjNo`,t),await U.Insert(),D.info(`创建成功，您可以在菜单里执行高级编辑与授权.`),new y(O.CloseAndReload,null)}}LinkFlowFunc=`
#### 引入流程菜单(系统)
- **功能说明**: 将系统内置的流程相关菜单快速引入到当前菜单中
- **适用场景**: 需要快速添加流程的标准操作菜单，如流程查询、待办、在途等
- **操作步骤**:
  1. 选择要引入的流程菜单类型（如：流程查询、待办列表、在途流程等）
  2. 系统会自动创建对应的菜单项
  3. 菜单创建后可在菜单管理中进一步编辑和授权
- **注意事项**: 
  - 引入的菜单会自动关联到指定的流程
  - 菜单创建后需要设置权限才能正常使用
`;LinkFlow=`
#### 引入单流程组件
- **功能说明**: 为指定的流程创建各种操作菜单，包括主页、查询、分析、发起、待办、在途、已完成等
- **适用场景**: 
  - 需要为流程创建完整的操作菜单体系
  - 快速配置流程的标准功能入口
- **可创建的菜单类型**:
  - **Home**: 流程主页，显示流程的基本信息和设置
  - **FlowSearch**: 流程查询，查询该流程的所有实例
  - **FlowGroup**: 流程分析，对流程数据进行统计分析
  - **Start**: 发起流程，创建新的流程实例
  - **Todolist**: 待办列表，显示该流程的待办任务
  - **Runing**: 在途流程，显示正在运行中的流程实例
  - **Complete**: 已完成，显示已完成的流程实例
  - **DataV**: 流程大屏，以数据可视化方式展示流程数据
  - **CC**: 抄送列表，显示该流程的抄送记录
  - **GPN_StartFlowByImpExcel**: Excel发起，通过Excel批量发起流程
- **操作步骤**:
  1. 选择要创建的菜单类型
  2. 选择对应的流程
  3. 系统自动创建菜单并关联流程
`;LinkFlow_FlowNo=`
#### 选择流程
- **功能说明**: 从流程库中选择要关联的流程
- **操作说明**: 
  - 左侧显示流程分类树，右侧显示该分类下的所有流程
  - 选择流程后，系统会根据之前选择的菜单类型创建对应的菜单项
- **注意事项**: 
  - 只能选择已存在的流程
  - 流程编号将自动关联到菜单中
`;Components=`
#### 组件说明
- **功能说明**: 高代码开发模式下的各种页面组件
- **组件类型**: 
  - Entity: 实体查询组件
  - GPN: 新建组件
  - TreeEns: 树实体组件
  - GL: 通用列表组件
  - PG: 实体分组展示组件
  - TabPage: Tabs页面容器
  - DataV: 大屏数据可视化组件
  - Rpt2D: 二维报表组件
  - Rpt3D: 三维报表组件
`;Search=`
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
  `;Search_Ens=`
#### 帮助
- 选择一个实体类
#### 找不到您创建的TS实体类?
- 原因1：未注册到 \`/src/bp/da/ClassFactory.ts\`里面去。
- 解决：在文件\`/src/bp/da/ClassFactory.ts\`中加入您创建的TS类。
- 原因2：未使用规范的命名（classId）。
- 解决：使用系统规范的命名，以【TS.Demo.Student】为例，系统固定写法是TS.文件路径.文件名。
`;Search_Ens_Paras=`
#### 帮助
1. 输入参数，可以作为条件的参数，该参数可以为空.
2. 比如: &FK_Dept=@WebUser.DeptNo&SortNo=xxxxx 
3. 更多的参数请参考Search.vue的设计说明.
`;TreeEntity_Paras=`
#### 帮助
1. 输入参数，可以作为条件的参数，该参数可以为空.
2. 比如: &FK_Dept=@WebUser.DeptNo&SortNo=xxxxx 
`;GPN=`
 #### 帮助
   - GPN是高代码实体配置的一种模式。
   - 创建实体继承PageBaseGroupNew。
   - 适用场景 比如：新建人员，新建表单，新建流程。
     创建一个实体的时候，需要采集一些参数，然后执行一段逻辑代码完成功能的实现操作。
 #### 案例说明
   - 新建动作比较常用，处理一个功能也可以使用新建，采集用户的输入字段或者附件，然后执行后台方法。
   - 常用的有：新建菜单、新建流程、新建表单、新建人员，如上图。
   - 一个实体在创建的时候，不同的类别要求输入的参数不一样.
 #### 效果图
   - 当前页面就是GPN页面创建还有流程中，创建流程也是该模式创建
  `;GPN_Ens=`
#### 选择实体
- **功能说明**: 选择要用于GPN新建组件的实体类
- **操作说明**: 
  - 从实体列表中选择一个已注册的实体类
  - 实体类必须继承自 \`PageBaseGroupNew\`
  - 实体类必须在 \`ClassFactory\` 中注册
- **注意事项**: 
  - 如果找不到您创建的实体类，请检查是否已在 \`/src/bp/da/ClassFactory.ts\` 中注册
  - 实体类的命名规范: TS.文件路径.文件名
- **示例**: TS.Demo.Student 表示路径为 \`/src/bp/demo/\` 下的 \`Student.ts\` 文件
`;GPN_Ens_Paras=`
#### 可选参数
- **功能说明**: 为GPN组件设置URL参数，这些参数会作为查询条件传递给组件
- **参数格式**: 
  - 使用 \`&\` 连接多个参数
  - 支持系统变量，如 \`@WebUser.DeptNo\`、\`@WebUser.OrgNo\` 等
- **示例**: 
  - \`&FK_Dept=@WebUser.DeptNo\`: 自动过滤当前用户部门的数据
  - \`&SortNo=001&Status=1\`: 设置分类编号和状态
  - \`&1=1\`: 表示无限制条件（可选，用于占位）
- **注意事项**: 
  - 参数可以为空
  - 参数会在组件加载时自动解析并应用
`;TreeEns=`
 #### 帮助
   - TreeEns是高代码实体配置的一种模式。
   - 创建实体继承PageBaseTreeEns。
   - TreeEns: Tree 是树， Ens是实体。
     数与实体组合的页面称为TreeEns, 
     组织结构维护：部门树与人员。流程维护：流程类别与流程。表单维护：表单类别与表单，的应用场景都符合这个模式。

 #### 应用场景
   - 左侧树右侧表格数据，用类别，明细的数据展现。
   - 比如：组织结构维护、流程、表单、数据源等。
   - 左侧树结构维护，可以新增，删除，修改节点。

 #### 效果图
   - 流程、组织页面
  `;GanttEns=`
#### 帮助
- GanttEns 为甘特图组件，与 TreeEns 同属高代码实体配置模式。
- 创建实体继承 \`PageBaseGanttEns\`，配置任务数据源、时间字段、左侧列与按钮。
- 菜单解析后与 TreeEns 一致：选中菜单项打开甘特图页面，左侧可选树/列表，右侧为甘特条。

#### 应用场景
- 项目任务甘特、排产计划、进度视图等。
- 与 TreeEns 相同：在「高代码」下选择「GanttEns甘特图组件」，选择实体并可选参数即可生成菜单。
  `;GanttEns_Ens=`
#### 选择实体
- **功能说明**: 选择要用于 GanttEns 组件的实体类
- **操作说明**:
  - 从列表中选择一个已注册的甘特图实体类
  - 实体类必须继承自 \`PageBaseGanttEns\`
  - 实体类需在 \`ClassFactoryOfPageBaseGanttEns\` 扫描路径下（类名前缀 \`GanttEns_\`）
- **适用场景**: 项目任务甘特、排产、计划视图等
  `;GanttEns_Paras="\n#### 可选参数\n- **功能说明**: 为 GanttEns 组件设置 URL 参数，会作为查询条件传递给组件\n- **参数格式**: 使用 `&` 连接多个参数，支持系统变量如 `@WebUser.DeptNo`\n- **示例**: `&1=1` 表示无限制条件\n  ";TabsEns=`
#### Tabs页面组件
- **功能说明**: 创建一个包含多个标签页的页面容器，每个标签页可以关联不同的URL
- **适用场景**: 
  - 需要将多个相关功能组织在一个页面中
  - 通过标签页切换不同的功能模块
  - 提供多步骤操作的界面
- **操作步骤**:
  1. 选择要使用的实体类（继承自 \`PageBaseTabs\`）
  2. 设置可选参数
  3. 系统创建Tabs容器菜单
- **注意事项**: 
  - Tabs容器创建后，需要在菜单管理中为每个Tab配置具体的URL
  - 每个Tab可以指向不同的页面或功能
`;Rpt2DHelp=`
 #### 帮助
   - 2维报表是高代码实体配置的一种模式。
   - 创建实体继承Rpt2DBase，设置维度可以是枚举或外键类型。
   - 可以自定义按钮、颜色、失焦事件等。
 #### 效果图
 ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Rpt2D.png "2D报表.png")   
  `;Rpt3DHelp=`
 #### 帮助
   - 3维报表是高代码实体配置的一种模式。
   - 创建实体继承Rpt3DBase，设置维度可以是枚举或外键类型。
   - 可以自定义按钮、颜色、失焦事件等。
 #### 效果图
 ![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/BRpt3D.png "3D报表.png")   
  `;TreeEns_Ens=`
#### 选择实体
- **功能说明**: 选择要用于TreeEns组件的实体类
- **操作说明**: 
  - 从实体列表中选择一个已注册的实体类
  - 实体类必须继承自 \`PageBaseTreeEns\`
  - 实体类必须在 \`ClassFactory\` 中注册
- **适用场景**: 
  - 组织结构管理（部门树+人员列表）
  - 流程管理（流程分类+流程列表）
  - 表单管理（表单分类+表单列表）
- **注意事项**: 
  - 如果找不到您创建的实体类，请检查是否已在 \`/src/bp/da/ClassFactory.ts\` 中注册
  - 实体类需要实现树形结构和实体列表的数据获取逻辑
`;Desc100=`暂未开放`;DocSelfUrl=`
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
`;DocAloneflow=`
####  创建独立运行的流程 
  - 创建流程后，系统自动对该流程的相关操作创建到菜单上去。 
  - 比如：发起流程、流程查询、分析。 
`;DocRptwhite=`
####  信息窗/大屏(白色风格) 
  - 信息窗支持数据的图形展示，例如折线图、柱状图、饼图。
  - 支持变量文本输出，支持自定义HTLM代码的输出。
  - 是多种形式的统计分析展示功能。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Windows.png "屏幕截图.png")
`;DocRptblue=`
#### 信息窗/大屏(蓝色风格) 
  - 支持拖拽形式组装大屏窗口。
  - 大屏组件丰富：各种图表、信息、列表、小组件、图标、图片等。
  - 数据支持静态文件上传及接口动态获取的形式。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/blueRPT.jpg "屏幕截图.png")
`;DocTab=`
 #### Tabs页面容器 
  -  定义：每个tab下面都有一个自定义的url。
`;DocRpt3d=`
#### 三维报表 
 - 定义：三维报表是需要指定三个数据源，通过三维关系显示数据。
#### 事例
 - 数据源：SELECT FK_Flow,RunModel,FWCSta,count(*) AS Num FROM wf_node GROUP BY FK_Flow,RunModel,FWCSta
 - 维度1：SELECT No,Name FROM WF_Flow;
 - 维度2：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='RunModel';
 - 维度3：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='FWCSta';
 
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Rpt3D.png "屏幕截图.png")
`;DocRpt2d=`
#### 二维报表 
 - 定义：二维报表是需要指定两个数据源，通过二维关系显示数据。
`;DocEntityNoName=`
#### 帮助
 - 实体是指具有管理意义的数据对象，比如固定资产、合同、人员、学生、项目等。
 - 实体的基本管理包括数据的新增、删除、修改和查询（即“增删改查”）。
 - 对实体的管理可细分为：流程管理、相关功能管理和方法管理三个方面。
 - 实体本身不能直接绑定到流程节点，单据和独立表单则可以。
 - 系统通过提供基于URL的API接口，将实体管理功能集成到菜单中。关于实体与流程的详细关系，请参考：http://doc.ccbpm.cn
#### 数据库字段
 - 实体数据存储在对应的数据表中，数据表的字段分为“系统字段”和“业务字段”两类。
 - 例如：编号、名称、创建人、创建日期、创建人部门、创建人组织等为系统字段；电话、邮件、地址等为业务字段。
 - No，varchar，主键，实体编号（编号生成规则可自定义，默认为001、002等）
 - Name，varchar，实体名称
 - EntityState，int，枚举类型：-1=删除，0=初始化，1=草稿，2=编辑中，3=归档
 - RecNo，varchar，记录人编号
 - RecName，varchar，记录人名称
 - DeptNo，varchar，记录人部门编号
 - OrgNo，varchar，记录人组织编号
 #### 示例-车辆管理
 - 实体列表:
 ![实体](./resource/WF/Admin/FrmLogic/EntityType5.png "屏幕截图.png")  
 - 单个记录:
 ![实体](./resource/WF/Admin/FrmLogic/EntityType5_1.png "屏幕截图.png")  
`;DocBill=`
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
`;DBList=`
#### 数据源实体 
 -  定义：数据源实体就是视图，不能对数据执行：增加、删除、修改操作。
 -  具备实体的其他的功能，可以当作查询所用。
 `;DictCopy=`
#### 复制实体（规划中）
- **功能说明**：基于已有实体/单据/字典表的定义，复制生成一个新的对象（包含字段/表结构/基础配置）。
- **适用场景**：新业务与旧业务高度相似，希望快速复用字段与配置。
- **当前状态**：该向导功能尚未实现（保存会提示“尚未实现”）。如需复制，请先在设计器/数据库层面手工处理。
`;Bill=this.DocBill;DictRef=`
#### 引入实体（规划中）
- **功能说明**：将已有实体/单据/字典表以“引用”的方式加入当前应用菜单（不重复创建）。
- **适用场景**：多应用共享同一份数据对象，统一维护、分应用授权。
- **当前状态**：该向导功能尚未实现（保存会提示“尚未实现”）。
`;DictTable=`

#### 字典表 
 -  定义：只具有编号,名称两个属性的字典实体，比如：角色类型、系统类别、税种、税目、省份、片区
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/DictTable.png "屏幕截图.png")
`;DictTableTree=`
#### 树结构字典表 
 - 定义：只具有编号,名称,父节点，三个属性的字典实体，比如：部门
`;Task=`
#### 任务 
 - 定义：记录任务参与人，任务时间，紧急程度等事件的记事本。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Task.png "屏幕截图.png")
`;Info=`
#### 信息发布 
 -  定义：可以编辑发布信息，信息以列表的形式展示在页面上。 
 -  也可以定义信息发布类形，比如：会议记要，工作进度，文件传达等.
#### 信息列表图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info2.png "屏幕截图.png") 
#### 信息编辑
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info.png "屏幕截图.png") 
#### 信息类型
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Info3.png "屏幕截图.png") 
`;Calendar=` 
- 定义：可以在日历上显示工作提醒如待办、在途等。 
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Calendar.png "屏幕截图.png")
`;Notepad=`
#### 记事本 
- 定义：是一款在线记事本，可以记录生活、工作、事件。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/Notepad.png "屏幕截图.png") 
`;KnowledgeManagement=`
#### 知识库 
- 定义：各种知识的集合，方便了解和查询。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/KnowledgeManagement.png "屏幕截图.png") 
`;DBSrcSearch=`
#### 帮助
- 把数据源查询作为视图的数据。
`;WorkRec=`
#### 工作日志 
- 定义：记录工作的日志。
#### 效果图
![输入图片说明](./resource/CCFast/GPM/CCMenu/Img/WorkRec.png "屏幕截图.png") 
  `;BillLink=`
#### 引入单据组件
- **功能说明**: 为指定的单据创建各种操作菜单，包括主页、列表、分析、报表、大屏等
- **适用场景**: 
  - 需要为单据创建完整的操作菜单体系
  - 快速配置单据的标准功能入口
- **可创建的菜单类型**:
  - **Home**: 单据主页，显示单据的基本信息和设置
  - **Search**: 单据列表，查询该单据的所有记录
  - **Group**: 单据分析，对单据数据进行统计分析
  - **Rpt**: 单据报表，以报表形式展示单据数据
  - **BS**: 单据大屏，以数据可视化方式展示单据数据
- **操作步骤**:
  1. 选择要创建的菜单类型
  2. 选择对应的单据
  3. 系统自动创建菜单并关联单据
`;BillImp=`
#### 导入单据模板
- **功能说明**: 通过上传模板文件快速创建单据表单
- **适用场景**: 
  - 已有现成的单据模板文件
  - 需要批量导入多个单据
  - 从其他系统迁移单据定义
- **操作步骤**:
  1. 准备单据模板文件（XML格式）
  2. 点击上传按钮选择模板文件
  3. 系统自动解析模板并创建单据
- **注意事项**: 
  - 模板中的编号如果已在表单库中存在，系统会提示错误
  - 模板文件必须符合系统规定的格式
  - 导入前请确保模板文件格式正确
- **模板格式**: 
  - 支持系统导出的单据模板格式
  - 包含表单结构、字段定义、从表等信息
`;EntityNoNameLink=`
#### 引入实体组件
- **功能说明**: 为指定的实体创建各种操作菜单，包括主页、列表、分析、报表、大屏等
- **适用场景**: 
  - 需要为实体创建完整的操作菜单体系
  - 快速配置实体的标准功能入口
- **可创建的菜单类型**:
  - **Home**: 实体主页，显示实体的基本信息和设置
  - **Search**: 实体列表，查询该实体的所有记录
  - **Group**: 实体分析，对实体数据进行统计分析
  - **Rpt**: 实体报表，以报表形式展示实体数据
  - **BS**: 实体大屏，以数据可视化方式展示实体数据
- **操作步骤**:
  1. 选择要创建的菜单类型
  2. 选择对应的实体
  3. 系统自动创建菜单并关联实体
`;EntityNoNameImp=`
#### 导入实体模板
- **功能说明**: 通过上传模板文件快速创建实体表单
- **适用场景**: 
  - 已有现成的实体模板文件
  - 需要批量导入多个实体
  - 从其他系统迁移实体定义
- **操作步骤**:
  1. 准备实体模板文件（XML格式）
  2. 点击上传按钮选择模板文件
  3. 系统自动解析模板并创建实体
- **注意事项**: 
  - 模板中的编号如果已在表单库中存在，系统会提示错误
  - 模板文件必须符合系统规定的格式
  - 导入前请确保模板文件格式正确
- **模板格式**: 
  - 支持系统导出的实体模板格式
  - 包含表单结构、字段定义等信息
`;GenerListEn=`
#### GLEn通用列表组件
- **功能说明**: 创建一个通用的列表组件，可以灵活配置列表的显示方式和功能
- **适用场景**: 
  - 需要自定义列表的显示列、排序、筛选等功能
  - 需要为不同实体创建统一的列表展示
  - 需要配置列表的操作按钮和批量操作
- **特点**: 
  - 支持灵活的列配置
  - 支持多种数据源
  - 支持自定义操作按钮
  - 支持批量操作
- **操作步骤**:
  1. 输入列表名称
  2. 系统创建列表组件
  3. 在菜单管理中进一步配置列表的详细属性
- **注意事项**: 
  - 列表创建后需要在菜单管理中配置数据源和显示列
  - 可以关联到实体、单据或数据源
`;FrmEntityDtlView=`
#### 实体从表视图
- **功能说明**: 创建一个视图用于展示实体的从表数据
- **适用场景**: 
  - 需要查看实体的关联从表数据
  - 需要为从表数据创建独立的查询界面
  - 需要管理实体与从表的关联关系
- **操作步骤**:
  1. 输入视图ID和视图名称
  2. 选择主表实体
  3. 选择从表
  4. 系统自动创建视图并加入菜单
- **注意事项**: 
  - 视图ID必须唯一
  - 只能选择已存在的实体和从表
  - 视图创建后会自动生成对应的菜单
`;FrmEntityDtlView_Dtl=`
#### 选择从表
- **功能说明**: 从已选择实体的从表列表中选择一个从表
- **操作说明**: 
  - 系统会自动列出所选实体的所有从表
  - 选择从表后，系统会创建对应的视图
- **注意事项**: 
  - 只能选择已定义的从表
  - 如果实体没有从表，列表将为空
`;FrmBillDtlView=`
#### 单据从表视图
- **功能说明**: 创建一个视图用于展示单据的从表数据
- **适用场景**: 
  - 需要查看单据的关联从表数据
  - 需要为从表数据创建独立的查询界面
  - 需要管理单据与从表的关联关系
- **操作步骤**:
  1. 输入视图ID和视图名称
  2. 选择主表单据
  3. 选择从表
  4. 系统自动创建视图并加入菜单
- **注意事项**: 
  - 视图ID必须唯一
  - 只能选择已存在的单据和从表
  - 视图创建后会自动生成对应的菜单
`;FrmBillDtlView_Dtl=`
#### 选择从表
- **功能说明**: 从已选择单据的从表列表中选择一个从表
- **操作说明**: 
  - 系统会自动列出所选单据的所有从表
  - 选择从表后，系统会创建对应的视图
- **注意事项**: 
  - 只能选择已定义的从表
  - 如果单据没有从表，列表将为空
`;FlowDtlView=`
#### 流程从表视图
- **功能说明**: 创建一个视图用于展示流程的从表数据
- **适用场景**: 
  - 需要查看流程的关联从表数据
  - 需要为从表数据创建独立的查询界面
  - 需要管理流程与从表的关联关系
- **操作步骤**:
  1. 输入视图ID、视图名称和流程编号
  2. 系统自动列出该流程的所有从表
  3. 选择从表
  4. 系统自动创建视图并加入菜单
- **注意事项**: 
  - 视图ID必须唯一
  - 流程编号必须正确
  - 只能选择已定义的从表
  - 视图创建后会自动生成对应的菜单
`;FlowDtlView_Dtl=`
#### 选择从表
- **功能说明**: 从已输入流程的从表列表中选择一个从表
- **操作说明**: 
  - 系统会根据输入的流程编号自动列出该流程的所有从表
  - 选择从表后，系统会创建对应的视图
- **注意事项**: 
  - 流程编号必须正确
  - 只能选择已定义的从表
  - 如果流程没有从表，列表将为空
`;NetDisk=`
#### 网盘
- **功能说明**: 创建一个网盘功能菜单，用于文件的上传、下载、管理和分享
- **适用场景**: 
  - 需要为组织或用户提供文件存储和管理功能
  - 需要实现文件的在线预览和下载
  - 需要管理文件的权限和分享
- **功能特点**: 
  - 支持文件夹的创建和管理
  - 支持文件的上传和下载
  - 支持文件的在线预览
  - 支持文件的分享和权限控制
- **操作说明**: 
  - 创建菜单后，用户可以通过菜单访问网盘功能
  - 网盘采用树形结构组织文件和文件夹
  - 支持文件的搜索和筛选
- **注意事项**: 
  - 网盘功能需要配置存储路径
  - 建议设置合理的文件大小限制
  - 注意文件的安全性和权限控制
`;Message=`
#### 消息/邮件
- **功能说明**: 创建一个消息或邮件功能菜单，用于系统内部的消息通信
- **适用场景**: 
  - 需要实现系统内部的消息通知
  - 需要提供邮件发送和接收功能
  - 需要管理消息的收发记录
- **功能特点**: 
  - 支持消息的发送和接收
  - 支持消息的分类和标签
  - 支持消息的搜索和筛选
  - 支持消息的已读/未读状态
- **操作说明**: 
  - 创建菜单后，用户可以通过菜单访问消息功能
  - 消息采用树形结构组织（收件箱、发件箱、草稿箱等）
  - 支持消息的批量操作
- **注意事项**: 
  - 消息功能需要配置邮件服务器（如果使用邮件功能）
  - 建议设置合理的消息存储策略
  - 注意消息的隐私和安全
`;TreeEns_Paras=`
#### 可选参数
- **功能说明**: 为TreeEns组件设置URL参数，这些参数会作为查询条件传递给组件
- **参数格式**: 
  - 使用 \`&\` 连接多个参数
  - 支持系统变量，如 \`@WebUser.DeptNo\`、\`@WebUser.OrgNo\` 等
- **示例**: 
  - \`&FK_Dept=@WebUser.DeptNo\`: 自动过滤当前用户部门的数据
  - \`&SortNo=001&Status=1\`: 设置分类编号和状态
  - \`&1=1\`: 表示无限制条件（可选，用于占位）
- **注意事项**: 
  - 参数可以为空
  - 参数会在组件加载时自动解析并应用
  - TreeEns组件会将这些参数应用到树节点和实体列表的查询中
`;GL_Paras=`
#### 可选参数
- **功能说明**: 为GL通用列表组件设置URL参数，这些参数会作为查询条件传递给组件
- **参数格式**: 
  - 使用 \`&\` 连接多个参数
  - 支持系统变量，如 \`@WebUser.DeptNo\`、\`@WebUser.OrgNo\` 等
- **示例**: 
  - \`&FK_Dept=@WebUser.DeptNo\`: 自动过滤当前用户部门的数据
  - \`&SortNo=001&Status=1\`: 设置分类编号和状态
  - \`&1=1\`: 表示无限制条件（可选，用于占位）
- **注意事项**: 
  - 参数可以为空
  - 参数会在组件加载时自动解析并应用
  - GL组件会将这些参数应用到列表数据的查询中
`;PG_Paras=`
#### 可选参数
- **功能说明**: 为PG实体分组展示组件设置URL参数，这些参数会作为查询条件传递给组件
- **参数格式**: 
  - 使用 \`&\` 连接多个参数
  - 支持系统变量，如 \`@WebUser.DeptNo\`、\`@WebUser.OrgNo\` 等
- **示例**: 
  - \`&FK_Dept=@WebUser.DeptNo\`: 自动过滤当前用户部门的数据
  - \`&SortNo=001&Status=1\`: 设置分类编号和状态
  - \`&1=1\`: 表示无限制条件（可选，用于占位）
- **注意事项**: 
  - 参数可以为空
  - 参数会在组件加载时自动解析并应用
  - PG组件会将这些参数应用到分组数据的查询中
`;EntityTree_Help=`
#### 创建树实体（规划中）
- **功能说明**: 创建具有树形结构的实体，用于表示具有层级关系的数据
- **状态**: 功能规划中
- **预期功能**: 
  - 支持创建树形结构的实体
  - 支持父子关系的维护
  - 支持树形数据的展示和操作
- **使用场景**: 
  - 商品分类管理
  - 组织架构管理
  - 地区管理
- **注意事项**: 
  - 功能尚未实现
  - 敬请期待
`;AskExam_Help=`
#### 考卷（样表、试卷、测评）
- **功能说明**: 创建考卷类型的活动表单，用于考试、测评等场景
- **操作步骤**:
  1. 输入考卷编号和名称
  2. 选择用户类型（内部用户/外部用户）
  3. 选择采集次数（单次/多次）
  4. 系统会自动创建考卷表单
- **使用场景**: 
  - 在线考试
  - 问卷调查
  - 测评评估
- **注意事项**: 
  - 考卷编号必须以"AskFrm_"开头
  - 可以设置用户类型和采集次数限制
  - 支持外部用户访问（如果选择外部用户类型）
`;AskFlow_Help=`
#### 流程（订单、审批）
- **功能说明**: 创建流程类型的活动表单，用于订单、审批等场景
- **操作步骤**:
  1. 输入流程名称
  2. 选择用户类型（内部用户/外部用户）
  3. 选择采集次数（单次/多次）
  4. 系统会自动创建流程表单
- **使用场景**: 
  - 订单提交
  - 活动申报
  - 建议反馈
  - 审批流程
- **注意事项**: 
  - 流程名称应该清晰描述流程用途
  - 可以设置用户类型和采集次数限制
  - 支持外部用户访问（如果选择外部用户类型）
`;Rpt3DLowCode_DBModel_Help=`
#### 选择数据源方式（三维交叉报表）
- **功能说明**: 为三维交叉报表选择数据源获取方式
- **数据源方式**: 
  - **SQL模式**: 使用SQL语句直接查询数据
  - **WebApi模式**: 通过WebApi接口获取数据
  - **查询模式**: 使用已配置的查询数据源
- **操作说明**: 
  - 从下拉列表中选择数据源方式
  - 选择后需要进一步配置数据源参数
- **注意事项**: 
  - 不同数据源方式需要不同的配置
  - SQL模式需要编写SQL语句
  - WebApi模式需要配置接口地址和参数
  - 查询模式需要选择已配置的查询
`;Rpt2DLowCode_DBModel_Help=`
#### 选择数据源方式（二维交叉报表）
- **功能说明**: 为二维交叉报表选择数据源获取方式
- **数据源方式**: 
  - **SQL模式**: 使用SQL语句直接查询数据
  - **WebApi模式**: 通过WebApi接口获取数据
  - **查询模式**: 使用已配置的查询数据源
- **操作说明**: 
  - 从下拉列表中选择数据源方式
  - 选择后需要进一步配置数据源参数
- **注意事项**: 
  - 不同数据源方式需要不同的配置
  - SQL模式需要编写SQL语句
  - WebApi模式需要配置接口地址和参数
  - 查询模式需要选择已配置的查询
`;PrjNew_Help=`
#### 新建工程模板
- **功能说明**: 创建一个新的工程模板，输入模板名称后自动创建模板记录并打开模板设计器
- **操作步骤**:
  1. 输入工程模板名称
  2. 系统自动创建 Prj_Prj 记录
  3. 自动打开工程模板设计器（EditPrj.vue）进行节点编辑
- **注意事项**:
  - 创建后可在模板设计器中编辑节点树结构
  - 模板需要配置 BillNoFormat（单据编号格式）和 TitleRole（标题生成规则）
`;PrjImp_Help=`
#### 导入工程模板
- **功能说明**: 从 JSON 文件导入工程模板
- **操作步骤**:
  1. 选择工程模板 JSON 文件
  2. 系统自动解析并创建 Prj_Prj 和 Prj_Node 记录
- **注意事项**:
  - 如果模板编号已存在，会提示错误
  - 导入后可在模板设计器中修改
`;LinkPrj_Help=`
#### 引入工程组件
- **功能说明**: 为指定的工程模板创建各种操作菜单，包括查询、发起、待办、在途、已完成等
- **适用场景**:
  - 需要为工程模板创建完整的操作菜单体系
  - 快速配置工程的标准功能入口
- **可创建的菜单类型**:
  - **PrjSearch**: 工程查询，查询该模板的所有工程实例
  - **Start**: 发起工程，基于模板创建新工程实例
  - **Todolist**: 待办列表，显示该工程模板的待办任务
  - **Runing**: 在途工程，显示进行中的工程实例
  - **Complete**: 已完成，显示已完成的工程实例
- **操作步骤**:
  1. 选择要创建的菜单类型
  2. 选择对应的工程模板
  3. 系统自动创建菜单并关联工程模板
`;LinkPrj_PrjNo_Help=`
#### 选择工程模板
- **功能说明**: 从工程模板库中选择要关联的工程模板
- **操作说明**:
  - 左侧显示工程类别树，右侧显示该类别下的所有工程模板
  - 选择模板后，系统会根据之前选择的菜单类型创建对应的菜单项
- **注意事项**:
  - 只能选择已存在的工程模板
  - 模板编号将自动关联到菜单中
`};export{U as GPN_Menu};