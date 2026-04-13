import{CF as e,Dh as t,GM as n,SF as r,VN as i,WF as a,ZP as o,dP as s,fP as c,kL as l,kh as u,rF as d}from"./mobile-app-CtoiDAbU.js";import{n as f}from"./WindowTemplate-CVOvz2S-.js";import{n as p,r as m,t as h}from"./HtmlVarDtl-UEv3Yull.js";import{GLDBView as g}from"./GLDBView-CIWcnC3P.js";import{n as _,r as v,t as y}from"./WinTarget-Mu_78WLk.js";import{t as b}from"./WinDocModel-CU2F_DrA.js";import{SSODtl as x}from"./SSODtl-nTdhFjDV.js";var S=class extends c{constructor(){super(`GPN_Windows`),this.PageTitle=`新建窗体常规向导`}Init(){this.AddGroup(`A`,`文字类型`),this.TextArea(b.Html,`文本`,this.HelpHtml,`标题`,`我的文本`),this.AddIcon(`icon-doc`,`Html`),this.TextBox1_Name(b.HtmlVar,`变量文本-单数值模式`,this.HtmlVar_Help,`文本内容`,`流程统计`),this.AddIcon(`icon-fire`,`HtmlVar`),this.TextBox1_Name(`SSO`,`单点登录/连接`,this.Desc100,`文本内容`,`单点登录/连接`),this.AddIcon(`icon-link`,`SSO`),this.AddGroup(`B`,`图形`),this.TextBox1_Name(b.ChartLine,`折线图`,this.Desc4,`输入标签`,`折线图1`),this.AddIcon(`icon-graph`,`ChartLine`),this.TextBox1_Name(b.ChartPie,`饼状图`,this.Desc4,`输入标签`,`饼状图1`),this.AddIcon(`icon-pie-chart`,`ChartPie`),this.TextBox1_Name(b.ChartZZT,`柱状图`,this.Desc4,`输入标签`,`柱状图1`),this.AddIcon(`icon-chart`,`ChartZZT`),this.TextBox1_Name(b.ChartRate,`百分比扇形图`,this.Desc4,`输入标签`,`百分比扇形图1`),this.AddIcon(`icon-speedometer`,`ChartRate`),this.TextBox1_Name(b.ChartRing,`环形图`,this.Desc4,`输入标签`,`环形图1`),this.AddIcon(`icon-pie-chart`,`ChartRing`),this.TextBox1_Name(b.ChartRose,`玫瑰图`,this.Desc4,`输入标签`,`玫瑰图1`),this.AddIcon(`icon-pie-chart`,`ChartRose`),this.TextBox1_Name(b.ChartLineAdv,`高级折线图`,this.Desc4,`输入标签`,`高级折线图1`),this.AddIcon(`icon-graph`,`ChartLineAdv`),this.TextBox1_Name(b.ChartRadar,`雷达图`,this.Desc4,`输入标签`,`雷达图1`),this.AddIcon(`icon-graph`,`ChartRadar`),this.AddGroup(`C`,`列表`),this.TextBox1_Name(b.Table,`简单表格`,this.DescTable,`输入标签`,`简单表格1`),this.AddIcon(`icon-book-open`,`Table`),this.TextBox1_Name(b.Tab,`标签页(开发中)`,this.Desc100,`输入标签`,`标签页1`),this.TextBox2_NameNo(b.iFrame,`框架模式(beta)`,this.Desc100,``,`链接`,`输入标签`,`我的框架`),this.AddGroup(`D`,`预置-公共组件`),this.AddBlank(`YZ_Weather`,`天气预报`,this.YZ_Weather,`icon-location-pin`),this.AddBlank(`YZ_System`,`系统菜单`,this.YZ_System_Help,`icon-anchor`),this.AddBlank(`YZ_FlowDataTodolist`,`待办事项`,this.YZ_FlowDataTodolist,`icon-drop`),this.AddBlank(`Self_Weather`,`天气预报（自定义）`,this.Self_Weather,`icon-location-pin`),this.AddBlank(`Self_PersonState`,`人员状态`,this.Self_PersonState,`icon-user`),this.AddBlank(`Self_NewsCarousel`,`新闻轮播`,this.Self_NewsCarousel,`icon-doc`),this.AddBlank(`Self_Announcement`,`公司公告`,this.Self_Announcement,`icon-layers`),this.AddBlank(`Self_TodoItems`,`待办事项`,this.Self_TodoItems,`icon-shuffle`),this.AddBlank(`Self_CommonTools`,`常用工具`,this.Self_CommonTools,`icon-grid`),this.AddGroup(`E`,`预置-全体流程组件`),this.AddBlank(`YZ_Todolist`,`待办`,this.YZ_Todolist,`icon-bell`),this.AddBlank(`YZ_MovementFlow`,`流程动态`,this.YZ_Flow,`icon-drop`),this.SelectItemsByGroupList(`YZ_OneFlow`,`单个流程`,this.YZ_OneFlow_Help,!1,o.srcFlowSorts,o.srcFlows,!1)}async GenerSorts(){return[]}async CreateWinTarget(t){let n=new g;if(n.No=`WinTarget_`+t,n.Name=`人员信息`,await n.IsExits()==1)return new s(d.Error,`ID已经存在`);n.FK_FrmSort=``,n.SetPara(`DBViewSrcModel`,`Search`),n.SetPara(`EnName`,`TS.CCBill.GLDBViewSQL`),await n.Insert();let a=new y(t);await a.RetrieveFromDBSources(),a.TargetModel=`ViewNoPage`,a.SetValByKey(_.OpenModel,v.Drawer),a.SetValByKey(_.WinW,60),a.SetValByKey(_.WinH,500),a.TargetModel=`ViewNoPage`,a.TargetEnName=n.No,await a.Update();let o=`Frm.${n.No}.Main`,c=new u;if(c.MyPK=o,await c.RetrieveFromDBSources()==0){c.SetValByKey(`FrmID`,n.No),c.SetValByKey(`MarkID`,`Main`),c.SetValByKey(`DoWay`,`SelfSQL`),c.SetValByKey(`ObjModel`,`Frm`),c.SetValByKey(`DBSrc`,`local`);let t=``;t=e.CCBPMRunModel==r.Single?`SELECT A.No, A.Name, A.Tel,A.Email   FROM Port_Emp A, Port_Dept B WHERE A.FK_Dept=B.No AND B.Name='@Key'`:`SELECT A.No, A.Name, A.Tel ,A.Email   FROM Port_Emp A, Port_Dept B WHERE A.FK_Dept=B.No  AND A.OrgNo='@WebUser.OrgNo' AND B.Name='@Key' `,c.SetValByKey(`Doc`,t),c.Insert()}let l=new i(`BP.CCBill.SearchBillView`);l.setPK(n.No),await l.Retrieve(),await l.DoMethodReturnString(`CheckGLGenerList`)}async Save_TextBox_X(r,o,c,u,g){let _=this.RequestVal(`PageID`);if(r.includes(`YZ_`)==1){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=u,e.Title=u,e.WinDocModel=r,e.Docs=`内置窗口：`+r,e.Icon=`icon-basket-loaded`,e.ColSpan=2,r==`YZ_OneFlow`&&(e.Name=u,e.Docs=c),await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.YZWindow`,e.No);return new s(d.GoToUrl,t)}if(r===`Self_Weather`){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=u,e.Title=u,e.WinDocModel=r,e.Icon=`icon-basket-loaded`,e.ColSpan=2,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.Self_Weather`,e.No);return new s(d.GoToUrl,t)}if(r===`Self_PersonState`){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=u,e.Title=u,e.WinDocModel=r,e.Icon=`icon-user`,e.ColSpan=4,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.Self_PersonState`,e.No);return new s(d.GoToUrl,t)}if(r===`Self_NewsCarousel`){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=u,e.Title=u,e.WinDocModel=r,e.Icon=`icon-doc`,e.ColSpan=4,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.Self_NewsCarousel`,e.No);return new s(d.GoToUrl,t)}if(r===`Self_Announcement`){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=u,e.Title=u,e.WinDocModel=r,e.Icon=`icon-layers`,e.ColSpan=2,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.Self_Announcement`,e.No);return new s(d.GoToUrl,t)}if(r===`Self_TodoItems`){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=u,e.Title=u,e.WinDocModel=r,e.Icon=`icon-shuffle`,e.ColSpan=3,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.Self_TodoItems`,e.No);return new s(d.GoToUrl,t)}if(r===`Self_CommonTools`){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=u,e.Title=u,e.WinDocModel=r,e.Icon=`icon-grid`,e.ColSpan=4,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.Self_CommonTools`,e.No);return new s(d.GoToUrl,t)}let v=`SELECT b.Name as No, Count(*) as ~数量~ FROM Port_Emp a, Port_Dept b WHERE a.FK_Dept=b.No GROUP By b.Name  `;if(e.AppCenterDBType==`Oracle`&&(v=`SELECT b.Name as No, Count(*) as 数量 FROM Port_Emp a, Port_Dept b WHERE a.FK_Dept=b.No GROUP By b.Name  `),r===b.ChartLine||r===b.ChartZZT||r===b.ChartLineAdv||r===b.ChartRadar){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=c,e.WinDocModel=r,e.Icon=`icon-fire`,await e.Insert(),await this.CreateWinTarget(e.No),await t.InitGenerDBSrc_BySQL(`Rpt`,e.No,`Main`,`Search`,v);let i=n.UrlEn(`TS.CCFast.Windows.`+r,e.No);return new s(d.GoToUrl,i)}if(r===b.ChartPie||r===b.ChartRing||r===b.ChartRose){let e=new f;e.PageID=_,e.DBSrc=`local`,e.Name=c,e.WinDocModel=r,e.Icon=`icon-fire`,await e.Insert(),await this.CreateWinTarget(e.No),await t.InitGenerDBSrc_BySQL(`Rpt`,e.No,`Main`,`Search`,v);let i=n.UrlEn(`TS.CCFast.Windows.`+r,e.No);return new s(d.GoToUrl,i)}if(r===b.Html){let{VITE_GLOB_SX_TITLE:e}=l(),t=``;t+=`<b>欢迎使用${e}轻量级BI.</b>`,t+=`<ul>`,t+=`<li> 1. ${e}轻量级BI可以实现一般的，常用的查询分析功能。 </li>`,t+=`<li> 2. 支持多种图标展示。 </li>`,t+=`<li> 3. 支持变量文本输出，支持自定义的html代码的输出。 </li>`,t+=`<li> 4. 简单易用，容易操作，需要有一定的SQL基础知识，就可以完成。 </li>`,t+=`</ul>`;let i=new f;i.PageID=_,i.DBSrc=`local`,i.Name=c,i.WinDocModel=r,i.Icon=`icon-fire`,i.Docs=t,await i.Insert();let a=n.UrlEn(`TS.CCFast.Windows.Html`,i.No);return new s(d.GoToUrl,a)}if(r===b.HtmlVar){let e=new f;e.PageID=_,e.DBSrc=`local`,e.Name=c,e.WinDocModel=r,e.Icon=`icon-fire`,await e.Insert();let t=new m;if(await t.Retrieve(p.RefPK,e.No),t.length===0){let t=new h;t.DBSrc=`local`,t.RefPK=e.No,t.Name=`待办`,t.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0`,t.FontColor=`Yellow`,await t.Insert();let n=new h;n.RefPK=e.No,n.DBSrc=`local`,n.Name=`在途`,n.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1`,n.FontColor=`Blue`,await n.Insert();let r=new h;r.DBSrc=`local`,r.RefPK=e.No,r.Name=`退回`,r.Exp0=`SELECT COUNT(A.WorkID) AS Num FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5 `,r.FontColor=`Red`,await r.Insert();let i=new h;i.DBSrc=`local`,i.RefPK=e.No,i.Name=`已完成`,i.Exp0=`SELECT COUNT(WorkID) AS Num FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3`,i.FontColor=`#8c531b`,await i.Insert()}let i=n.UrlEn(`TS.CCFast.Windows.HtmlVar`,e.No);return new s(d.GoToUrl,i)}if(r===b.HtmlDtls){let e=new f;e.PageID=_,e.DBSrc=`local`,e.Name=c,e.WinDocModel=r,e.Icon=`icon-fire`,await e.Insert();let t=new m;if(await t.Retrieve(p.RefPK,e.No),t.length===0){let t=new h;t.DBSrc=`local`,t.RefPK=e.No,t.Name=`待办`,t.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0`,t.FontColor=`Yellow`,await t.Insert();let n=new h;n.RefPK=e.No,n.DBSrc=`local`,n.Name=`在途`,n.Exp0=`SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1`,n.FontColor=`Blue`,await n.Insert();let r=new h;r.DBSrc=`local`,r.RefPK=e.No,r.Name=`退回`,r.Exp0=`SELECT COUNT(A.WorkID) AS Num FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5 `,r.FontColor=`Red`,await r.Insert();let i=new h;i.DBSrc=`local`,i.RefPK=e.No,i.Name=`已完成`,i.Exp0=`SELECT COUNT(WorkID) AS Num FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3`,i.FontColor=`#8c531b`,await i.Insert()}let i=n.UrlEn(`TS.CCFast.Windows.HtmlVar`,e.No);return new s(d.GoToUrl,i)}if(r===b.SSO){let e=new f;e.PageID=_,e.ColSpan=4,e.DBSrc=`local`,e.Name=c,e.WinDocModel=r,e.Icon=`icon-link`,await e.Insert();let t=new x;t.RefPK=e.No,t.Name=`OA系统`,t.Icon=`icon-speech`,await t.Insert();let i=new x;i.RefPK=e.No,i.Name=`BPM系统`,i.Icon=`icon-diamond`,await i.Insert();let a=new x;a.RefPK=e.No,a.Name=`ERP系统`,a.Icon=`icon-briefcase`,await a.Insert();let o=new x;o.RefPK=e.No,o.Name=`CRM系统`,o.Icon=`icon-chart`,await o.Insert();let l=n.UrlEn(`TS.CCFast.Windows.SSO`,e.No);return new s(d.GoToUrl,l)}if(r==b.ChartRate){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=c,e.WinDocModel=r,e.Icon=`icon-fire`,e.ColSpan=2,e.LabOfFZ=`退回数`;let t=``;t=`SELECT Count(*) as '退回数' FROM WF_GenerWorkFlow WHERE WFState=5  `,e.SQLOfFZ=t,e.LabOfFM=`运行数`,t=`SELECT Count(*) as '退回数' FROM WF_GenerWorkFlow WHERE WFState!=5  `,e.SQLOfFM=t,e.LabOfRate=`退回率`,await e.Insert();let i=n.UrlEn(`TS.CCFast.Windows.`+r,e.No);return new s(d.GoToUrl,i)}if(r===b.ChartChina){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=c,e.WinDocModel=r,e.Icon=`icon-chart`;let t=``;t=`SELECT FlowName as '流程名称', Count(*) as '流程数' FROM WF_GenerWorkFlow WHERE WFState >1 GROUP BY FlowName `,e.Docs=t,await e.Insert();let i=n.UrlEn(`TS.CCFast.Windows.`+r,e.No);return new s(d.GoToUrl,i)}if(r===b.Table){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=c,e.ColSpan=2,e.WinDocModel=r,e.Icon=`icon-grid`;let t=``;t=`SELECT FlowName as '流程名称', Count(*) as '流程数' FROM WF_GenerWorkFlow WHERE WFState >1 GROUP BY FlowName `,e.Docs=t,await e.Insert();let i=n.UrlEn(`TS.CCFast.Windows.Win`+r,e.No);return new s(d.GoToUrl,i)}if(r===b.Tab){let e=new f;e.DBSrc=`local`,e.PageID=_,e.Name=c,e.WinDocModel=r,e.Icon=`icon-info`,e.ColSpan=2,await e.Insert();let t=new i(`BP.CCFast.Portal.WindowExt.TabDtl`);t.RefPK=e.No,t.Name=`待办`,t.Exp0=`SELECT NodeName AS '节点名', COUNT(*) as '数量' FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0 GROUP BY NodeName`,t.FontColor=`Yellow`,t.WindowsShowType=0,await t.Insert(),t=new i(`BP.CCFast.Portal.WindowExt.TabDtl`),t.RefPK=e.No,t.Name=`在途`,t.Exp0=`SELECT NodeName AS '节点名', COUNT(*) as '数量' FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1 GROUP BY NodeName`,t.FontColor=`Blue`,t.WindowsShowType=1,await t.Insert(),t=new i(`BP.CCFast.Portal.WindowExt.TabDtl`),t.RefPK=e.No,t.Name=`退回`,t.Exp0=`SELECT FlowName AS '流程名', COUNT(*) as '数量' FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5  GROUP BY FlowName`,t.FontColor=`Red`,t.WindowsShowType=2,await t.Insert(),t=new i(`BP.CCFast.Portal.WindowExt.TabDtl`),t.RefPK=e.No,t.Name=`已完成`,t.Exp0=`SELECT FlowName AS '流程名', COUNT(*) as '数量'  FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3  GROUP BY FlowName`,t.FontColor=`#8c531b`,t.WindowsShowType=3,await t.Insert();let a=n.UrlEn(`TS.CCFast.Windows.`+r,e.No);return new s(d.GoToUrl,a)}if(r===b.iFrame){let e=new f;e.PageID=_,e.Name=c,e.WinDocModel=r,e.Icon=`icon-fire`,e.Docs=u,e.ColSpan=2,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.`+r,e.No);return new s(d.GoToUrl,t)}if(r===`YZ_FlowDataTodolist`){let e=new f;e.Name=a(`home.datav.flowtodolist`),e.ColSpan=4,e.WinDocModel=r,e.Icon=`icon-location-pin`,e.Docs=u,await e.Insert();let t=n.UrlEn(`TS.CCFast.Windows.`+r,e.No);return new s(d.GoToUrl,t)}return new s(d.Error,`没有判断的PageID:`+r)}YZ_Todolist=`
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