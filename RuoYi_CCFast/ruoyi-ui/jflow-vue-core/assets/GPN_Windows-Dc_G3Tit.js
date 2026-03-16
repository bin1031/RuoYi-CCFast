import"./wf-app-BffwM3uj.js";import{CM as e,Sj as t,TM as n,_A as r,_m as i,aM as a,nM as o,rj as s,tF as c,tP as l,vm as u,xj as d}from"./mobile-app-B7PGQM-Z.js";import{n as f}from"./WindowTemplate-BEY8Au-_.js";import{n as p,r as m,t as h}from"./HtmlVarDtl-CgWm09BT.js";import"./GL_VSTOFrm-DIpkFlpD.js";import{GLDBView as g}from"./GLDBView-C4kOJfGB.js";import{n as _,r as v,t as y}from"./WinTarget-DqhtdoIe.js";import{t as b}from"./WinDocModel-CNpTjnp-.js";import{SSODtl as x}from"./SSODtl-DTtziC_-.js";var S=class extends t{constructor(){super(`GPN_Windows`),this.PageTitle=`新建窗体常规向导`}Init(){this.AddGroup(`A`,`文字类型`),this.TextArea(b.Html,`文本`,this.HelpHtml,`标题`,`我的文本`),this.AddIcon(`icon-doc`,`Html`),this.TextBox1_Name(b.HtmlVar,`变量文本-单数值模式`,this.HtmlVar_Help,`文本内容`,`流程统计`),this.AddIcon(`icon-fire`,`HtmlVar`),this.TextBox1_Name(`SSO`,`单点登录/连接`,this.Desc100,`文本内容`,`单点登录/连接`),this.AddIcon(`icon-link`,`SSO`),this.AddGroup(`B`,`图形`),this.TextBox1_Name(b.ChartLine,`折线图`,this.Desc4,`输入标签`,`折线图1`),this.AddIcon(`icon-graph`,`ChartLine`),this.TextBox1_Name(b.ChartPie,`饼状图`,this.Desc4,`输入标签`,`饼状图1`),this.AddIcon(`icon-pie-chart`,`ChartPie`),this.TextBox1_Name(b.ChartZZT,`柱状图`,this.Desc4,`输入标签`,`柱状图1`),this.AddIcon(`icon-chart`,`ChartZZT`),this.TextBox1_Name(b.ChartRate,`百分比扇形图`,this.Desc4,`输入标签`,`百分比扇形图1`),this.AddIcon(`icon-speedometer`,`ChartRate`),this.TextBox1_Name(b.ChartRing,`环形图`,this.Desc4,`输入标签`,`环形图1`),this.AddIcon(`icon-pie-chart`,`ChartRing`),this.TextBox1_Name(b.ChartRose,`玫瑰图`,this.Desc4,`输入标签`,`玫瑰图1`),this.AddIcon(`icon-pie-chart`,`ChartRose`),this.TextBox1_Name(b.ChartLineAdv,`高级折线图`,this.Desc4,`输入标签`,`高级折线图1`),this.AddIcon(`icon-graph`,`ChartLineAdv`),this.TextBox1_Name(b.ChartRadar,`雷达图`,this.Desc4,`输入标签`,`雷达图1`),this.AddIcon(`icon-graph`,`ChartRadar`),this.AddGroup(`C`,`列表`),this.TextBox1_Name(b.Table,`简单表格`,this.DescTable,`输入标签`,`简单表格1`),this.AddIcon(`icon-book-open`,`Table`),this.TextBox1_Name(b.Tab,`标签页(开发中)`,this.Desc100,`输入标签`,`标签页1`),this.TextBox2_NameNo(b.iFrame,`框架模式(beta)`,this.Desc100,``,`链接`,`输入标签`,`我的框架`),this.AddGroup(`D`,`预置-公共组件`),this.AddBlank(`YZ_Weather`,`天气预报`,this.YZ_Weather,`icon-location-pin`),this.AddBlank(`YZ_System`,`系统菜单`,this.YZ_System_Help,`icon-anchor`),this.AddBlank(`YZ_FlowDataTodolist`,`待办事项`,this.YZ_FlowDataTodolist,`icon-drop`),this.AddBlank(`Self_Weather`,`天气预报（自定义）`,this.Self_Weather,`icon-location-pin`),this.AddBlank(`Self_PersonState`,`人员状态`,this.Self_PersonState,`icon-user`),this.AddBlank(`Self_NewsCarousel`,`新闻轮播`,this.Self_NewsCarousel,`icon-doc`),this.AddBlank(`Self_Announcement`,`公司公告`,this.Self_Announcement,`icon-layers`),this.AddBlank(`Self_TodoItems`,`待办事项`,this.Self_TodoItems,`icon-shuffle`),this.AddBlank(`Self_CommonTools`,`常用工具`,this.Self_CommonTools,`icon-grid`),this.AddGroup(`E`,`预置-全体流程组件`),this.AddBlank(`YZ_Todolist`,`待办`,this.YZ_Todolist,`icon-bell`),this.AddBlank(`YZ_MovementFlow`,`流程动态`,this.YZ_Flow,`icon-drop`),this.SelectItemsByGroupList(`YZ_OneFlow`,`单个流程`,this.YZ_OneFlow_Help,!1,o.srcFlowSorts,o.srcFlows,!1)}async GenerSorts(){return[]}async CreateWinTarget(t){let r=new g;if(r.No=`WinTarget_`+t,r.Name=`人员信息`,await r.IsExits()==1)return new d(a.Error,`ID已经存在`);r.FK_FrmSort=``,r.SetPara(`DBViewSrcModel`,`Search`),r.SetPara(`EnName`,`TS.CCBill.GLDBViewSQL`),await r.Insert();let i=new y(t);await i.RetrieveFromDBSources(),i.TargetModel=`ViewNoPage`,i.SetValByKey(_.OpenModel,v.Drawer),i.SetValByKey(_.WinW,60),i.SetValByKey(_.WinH,500),i.TargetModel=`ViewNoPage`,i.TargetEnName=r.No,await i.Update();let o=`Frm.${r.No}.Main`,c=new u;if(c.MyPK=o,await c.RetrieveFromDBSources()==0){c.SetValByKey(`FrmID`,r.No),c.SetValByKey(`MarkID`,`Main`),c.SetValByKey(`DoWay`,`SelfSQL`),c.SetValByKey(`ObjModel`,`Frm`),c.SetValByKey(`DBSrc`,`local`);let t=``;t=n.CCBPMRunModel==e.Single?`SELECT A.No, A.Name, A.Tel,A.Email   FROM Port_Emp A, Port_Dept B WHERE A.FK_Dept=B.No AND B.Name='@Key'`:`SELECT A.No, A.Name, A.Tel ,A.Email   FROM Port_Emp A, Port_Dept B WHERE A.FK_Dept=B.No  AND A.OrgNo='@WebUser.OrgNo' AND B.Name='@Key' `,c.SetValByKey(`Doc`,t),c.Insert()}let l=new s(`BP.CCBill.SearchBillView`);l.setPK(r.No),await l.Retrieve(),await l.DoMethodReturnString(`CheckGLGenerList`)}async Save_TextBox_X(e,t,o,u,g){let _=this.RequestVal(`PageID`);if(e.includes(`YZ_`)==1){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=u,t.Title=u,t.WinDocModel=e,t.Docs=`内置窗口：`+e,t.Icon=`icon-basket-loaded`,t.ColSpan=2,e==`YZ_OneFlow`&&(t.Name=u,t.Docs=o),await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.YZWindow`,t.No);return new d(a.GoToUrl,n)}if(e===`Self_Weather`){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=u,t.Title=u,t.WinDocModel=e,t.Icon=`icon-basket-loaded`,t.ColSpan=2,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.Self_Weather`,t.No);return new d(a.GoToUrl,n)}if(e===`Self_PersonState`){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=u,t.Title=u,t.WinDocModel=e,t.Icon=`icon-user`,t.ColSpan=4,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.Self_PersonState`,t.No);return new d(a.GoToUrl,n)}if(e===`Self_NewsCarousel`){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=u,t.Title=u,t.WinDocModel=e,t.Icon=`icon-doc`,t.ColSpan=4,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.Self_NewsCarousel`,t.No);return new d(a.GoToUrl,n)}if(e===`Self_Announcement`){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=u,t.Title=u,t.WinDocModel=e,t.Icon=`icon-layers`,t.ColSpan=2,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.Self_Announcement`,t.No);return new d(a.GoToUrl,n)}if(e===`Self_TodoItems`){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=u,t.Title=u,t.WinDocModel=e,t.Icon=`icon-shuffle`,t.ColSpan=3,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.Self_TodoItems`,t.No);return new d(a.GoToUrl,n)}if(e===`Self_CommonTools`){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=u,t.Title=u,t.WinDocModel=e,t.Icon=`icon-grid`,t.ColSpan=4,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.Self_CommonTools`,t.No);return new d(a.GoToUrl,n)}let v=`SELECT b.Name as No, Count(*) as ~数量~ FROM Port_Emp a, Port_Dept b WHERE a.FK_Dept=b.No GROUP By b.Name  `;if(n.AppCenterDBType==`Oracle`&&(v=`SELECT b.Name as No, Count(*) as 数量 FROM Port_Emp a, Port_Dept b WHERE a.FK_Dept=b.No GROUP By b.Name  `),e===b.ChartLine||e===b.ChartZZT||e===b.ChartLineAdv||e===b.ChartRadar){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=o,t.WinDocModel=e,t.Icon=`icon-fire`,await t.Insert(),await this.CreateWinTarget(t.No),await i.InitGenerDBSrc_BySQL(`Rpt`,t.No,`Main`,`Search`,v);let n=r.UrlEn(`TS.CCFast.Windows.`+e,t.No);return new d(a.GoToUrl,n)}if(e===b.ChartPie||e===b.ChartRing||e===b.ChartRose){let t=new f;t.PageID=_,t.DBSrc=`local`,t.Name=o,t.WinDocModel=e,t.Icon=`icon-fire`,await t.Insert(),await this.CreateWinTarget(t.No),await i.InitGenerDBSrc_BySQL(`Rpt`,t.No,`Main`,`Search`,v);let n=r.UrlEn(`TS.CCFast.Windows.`+e,t.No);return new d(a.GoToUrl,n)}if(e===b.Html){let{VITE_GLOB_SX_TITLE:t}=c(),n=``;n+=`<b>欢迎使用${t}轻量级BI.</b>`,n+=`<ul>`,n+=`<li> 1. ${t}轻量级BI可以实现一般的，常用的查询分析功能。 </li>`,n+=`<li> 2. 支持多种图标展示。 </li>`,n+=`<li> 3. 支持变量文本输出，支持自定义的html代码的输出。 </li>`,n+=`<li> 4. 简单易用，容易操作，需要有一定的SQL基础知识，就可以完成。 </li>`,n+=`</ul>`;let i=new f;i.PageID=_,i.DBSrc=`local`,i.Name=o,i.WinDocModel=e,i.Icon=`icon-fire`,i.Docs=n,await i.Insert();let s=r.UrlEn(`TS.CCFast.Windows.Html`,i.No);return new d(a.GoToUrl,s)}if(e===b.HtmlVar){let t=new f;t.PageID=_,t.DBSrc=`local`,t.Name=o,t.WinDocModel=e,t.Icon=`icon-fire`,await t.Insert();let n=new m;if(await n.Retrieve(p.RefPK,t.No),n.length===0){let e=new h;e.DBSrc=`local`,e.RefPK=t.No,e.Name=`待办`,e.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0`,e.FontColor=`Yellow`,await e.Insert();let n=new h;n.RefPK=t.No,n.DBSrc=`local`,n.Name=`在途`,n.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1`,n.FontColor=`Blue`,await n.Insert();let r=new h;r.DBSrc=`local`,r.RefPK=t.No,r.Name=`退回`,r.Exp0=`SELECT COUNT(A.WorkID) AS Num FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5 `,r.FontColor=`Red`,await r.Insert();let i=new h;i.DBSrc=`local`,i.RefPK=t.No,i.Name=`已完成`,i.Exp0=`SELECT COUNT(WorkID) AS Num FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3`,i.FontColor=`#8c531b`,await i.Insert()}let i=r.UrlEn(`TS.CCFast.Windows.HtmlVar`,t.No);return new d(a.GoToUrl,i)}if(e===b.HtmlDtls){let t=new f;t.PageID=_,t.DBSrc=`local`,t.Name=o,t.WinDocModel=e,t.Icon=`icon-fire`,await t.Insert();let n=new m;if(await n.Retrieve(p.RefPK,t.No),n.length===0){let e=new h;e.DBSrc=`local`,e.RefPK=t.No,e.Name=`待办`,e.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0`,e.FontColor=`Yellow`,await e.Insert();let n=new h;n.RefPK=t.No,n.DBSrc=`local`,n.Name=`在途`,n.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1`,n.FontColor=`Blue`,await n.Insert();let r=new h;r.DBSrc=`local`,r.RefPK=t.No,r.Name=`退回`,r.Exp0=`SELECT COUNT(A.WorkID) AS Num FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5 `,r.FontColor=`Red`,await r.Insert();let i=new h;i.DBSrc=`local`,i.RefPK=t.No,i.Name=`已完成`,i.Exp0=`SELECT COUNT(WorkID) AS Num FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3`,i.FontColor=`#8c531b`,await i.Insert()}let i=r.UrlEn(`TS.CCFast.Windows.HtmlVar`,t.No);return new d(a.GoToUrl,i)}if(e===b.SSO){let t=new f;t.PageID=_,t.ColSpan=4,t.DBSrc=`local`,t.Name=o,t.WinDocModel=e,t.Icon=`icon-link`,await t.Insert();let n=new x;n.RefPK=t.No,n.Name=`OA系统`,n.Icon=`icon-speech`,await n.Insert();let i=new x;i.RefPK=t.No,i.Name=`BPM系统`,i.Icon=`icon-diamond`,await i.Insert();let s=new x;s.RefPK=t.No,s.Name=`ERP系统`,s.Icon=`icon-briefcase`,await s.Insert();let c=new x;c.RefPK=t.No,c.Name=`CRM系统`,c.Icon=`icon-chart`,await c.Insert();let l=r.UrlEn(`TS.CCFast.Windows.SSO`,t.No);return new d(a.GoToUrl,l)}if(e==b.ChartRate){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=o,t.WinDocModel=e,t.Icon=`icon-fire`,t.ColSpan=2,t.LabOfFZ=`退回数`;let n=``;n=`SELECT Count(*) as '退回数' FROM WF_GenerWorkFlow WHERE WFState=5  `,t.SQLOfFZ=n,t.LabOfFM=`运行数`,n=`SELECT Count(*) as '退回数' FROM WF_GenerWorkFlow WHERE WFState!=5  `,t.SQLOfFM=n,t.LabOfRate=`退回率`,await t.Insert();let i=r.UrlEn(`TS.CCFast.Windows.`+e,t.No);return new d(a.GoToUrl,i)}if(e===b.ChartChina){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=o,t.WinDocModel=e,t.Icon=`icon-chart`;let n=``;n=`SELECT FlowName as '流程名称', Count(*) as '流程数' FROM WF_GenerWorkFlow WHERE WFState >1 GROUP BY FlowName `,t.Docs=n,await t.Insert();let i=r.UrlEn(`TS.CCFast.Windows.`+e,t.No);return new d(a.GoToUrl,i)}if(e===b.Table){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=o,t.ColSpan=2,t.WinDocModel=e,t.Icon=`icon-grid`;let n=``;n=`SELECT FlowName as '流程名称', Count(*) as '流程数' FROM WF_GenerWorkFlow WHERE WFState >1 GROUP BY FlowName `,t.Docs=n,await t.Insert();let i=r.UrlEn(`TS.CCFast.Windows.Win`+e,t.No);return new d(a.GoToUrl,i)}if(e===b.Tab){let t=new f;t.DBSrc=`local`,t.PageID=_,t.Name=o,t.WinDocModel=e,t.Icon=`icon-info`,t.ColSpan=2,await t.Insert();let n=new s(`BP.CCFast.Portal.WindowExt.TabDtl`);n.RefPK=t.No,n.Name=`待办`,n.Exp0=`SELECT NodeName AS '节点名', COUNT(*) as '数量' FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0 GROUP BY NodeName`,n.FontColor=`Yellow`,n.WindowsShowType=0,await n.Insert(),n=new s(`BP.CCFast.Portal.WindowExt.TabDtl`),n.RefPK=t.No,n.Name=`在途`,n.Exp0=`SELECT NodeName AS '节点名', COUNT(*) as '数量' FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1 GROUP BY NodeName`,n.FontColor=`Blue`,n.WindowsShowType=1,await n.Insert(),n=new s(`BP.CCFast.Portal.WindowExt.TabDtl`),n.RefPK=t.No,n.Name=`退回`,n.Exp0=`SELECT FlowName AS '流程名', COUNT(*) as '数量' FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5  GROUP BY FlowName`,n.FontColor=`Red`,n.WindowsShowType=2,await n.Insert(),n=new s(`BP.CCFast.Portal.WindowExt.TabDtl`),n.RefPK=t.No,n.Name=`已完成`,n.Exp0=`SELECT FlowName AS '流程名', COUNT(*) as '数量'  FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3  GROUP BY FlowName`,n.FontColor=`#8c531b`,n.WindowsShowType=3,await n.Insert();let i=r.UrlEn(`TS.CCFast.Windows.`+e,t.No);return new d(a.GoToUrl,i)}if(e===b.iFrame){let t=new f;t.PageID=_,t.Name=o,t.WinDocModel=e,t.Icon=`icon-fire`,t.Docs=u,t.ColSpan=2,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.`+e,t.No);return new d(a.GoToUrl,n)}if(e===`YZ_FlowDataTodolist`){let t=new f;t.Name=l(`home.datav.flowtodolist`),t.ColSpan=4,t.WinDocModel=e,t.Icon=`icon-location-pin`,t.Docs=u,await t.Insert();let n=r.UrlEn(`TS.CCFast.Windows.`+e,t.No);return new d(a.GoToUrl,n)}return new d(a.Error,`没有判断的PageID:`+e)}YZ_Todolist=`
  ### 预置
  - 待办：
  - 包含流程、抄送、退回、预期、移交等各种类型的待办操作.
  `;YZ_FlowDataTodolist=`
  ### 预置
  - 待办事项：
  - 统计所有待办分组，以及每个分组的待办数量.
  `;Desc100=`
  ### 帮助暂未开放
  `;Desc4=`
  #### 帮助
   - 饼、柱、折线图是用图形的直观形式展示数量的发展趋势。
   - 可以通过SQL语句来查看各流程占比。
  - ![输入图片说明](./resource/CCFast/Windows/Admin/Img/LineChart.png "屏幕截图")
  暂未开放`;YZ_Flow=`
  ### 帮助
  - 流程动态：
  - 该组件是个性化，不可编辑，关于流程基本信息状态，待办人，节点名称，时间等.
  `;YZ_Weather=`
  ### 天气预报
  - 天气预报：
  - 该组件是个性化，不可编辑，关于当地未来五天的天气数据.
  `;Self_Weather=`
  ### 天气预报
  - 天气预报：
  - 该组件是自定义的，可以填入五个地区,然后显示关于五个地区未来五天的天气数据.
  `;Self_PersonState=`
  ### 人员状态
  - 人员状态：
  - 该组件是显示每个人员的状态情况数据,例如：在位、不在位、休假等.
  `;Self_NewsCarousel=`
  ### 新闻轮播
  - 新闻轮播：
  - 该组件左侧显示特色新闻图片和标题，右侧显示新闻列表自动滚动轮播.
  - 点击新闻可跳转到详情页面.
  `;Self_Announcement=`
  ### 公司公告
  - 公司公告：
  - 显示最新的公司公告列表，点击标题整行可打开详情页面.
  - 标题左边有小喇叭图标，标题过长自动省略.
  - 点击"更多"按钮可在弹窗中查看所有公告.
  `;Self_TodoItems=`
  ### 待办事项
  - 待办事项：
  - 显示流程待办、事件待办、邮件待办三种类型.
  - 点击图标或名称打开弹窗显示对应的待办列表.
  - 点击列表数据打开新网页显示详细内容.
  `;Self_CommonTools=`
  ### 常用工具
  - 常用工具：
  - 显示常用系统工具的快捷入口.
  - 点击图标或名称可跳转到对应的功能页面.
  - 支持配置显示的工具数量和跳转链接.
  `;HelpHtml=`
  ### 文本类型
  - 文本类型
  - 创建一个文本大屏，可编辑，用文字表达自己的需求，观点等.
  `;DescTable=`
  ### 简单表格
  - 简单表格
  - 可以通过SQL语句来查，查询出来的结果以表格的形式呈现出来.
  `;HtmlVar_Help=`
#### 变量文本-单数值模式
- **功能说明**: 创建一个显示单个数值的文本组件，支持通过SQL查询获取数据
- **适用场景**: 
  - 显示待办数量、在途数量等统计信息
  - 显示单个关键指标
- **操作步骤**:
  1. 输入文本内容（标签）
  2. 系统会自动创建默认的SQL查询示例
  3. 可以修改SQL查询来获取不同的数据
- **注意事项**: 
  - SQL查询必须返回单个数值
  - 支持使用系统变量，如：@WebUser.No
`;YZ_System_Help=`
#### 系统菜单
- **功能说明**: 显示系统菜单的快捷入口
- **功能特点**: 
  - 个性化，不可编辑
  - 显示系统的主要功能菜单
  - 方便用户快速访问系统功能
- **适用场景**: 
  - 大屏首页展示
  - 需要快速访问系统功能的场景
`;YZ_OneFlow_Help=`
#### 单个流程
- **功能说明**: 选择并显示单个流程的相关数据
- **操作步骤**:
  1. 从流程分类树中选择流程分类
  2. 从流程列表中选择具体的流程
  3. 系统会自动创建流程相关的窗体
- **适用场景**: 
  - 需要展示特定流程数据的场景
  - 流程数据分析和统计
- **注意事项**: 
  - 只能选择已存在的流程
  - 选择流程后，系统会自动生成相关的窗体配置
`};export{S as GPN_Windows};