var R=Object.defineProperty;var P=(F,W,n)=>W in F?R(F,W,{enumerable:!0,configurable:!0,writable:!0,value:n}):F[W]=n;var d=(F,W,n)=>P(F,typeof W!="symbol"?W+"":W,n);var f=(F,W,n)=>new Promise((D,m)=>{var c=C=>{try{s(n.next(C))}catch(o){m(o)}},B=C=>{try{s(n.throw(C))}catch(o){m(o)}},s=C=>C.done?D(C.value):Promise.resolve(C.value).then(c,B);s((n=n.apply(F,W)).next())});import{X as I,y as u,r as N,G as l,k as i,cd as U,v as G,B as h,cQ as O}from"./entry/index-D1KiW6Ye-1772173619516.js";import{WinDocModel as r}from"./WinDocModel-DHnxnqns.js";import{WindowTemplate as S}from"./WindowTemplate-HoBn15EY.js";import{HtmlVarDtl as T}from"./HtmlVarDtl-DpKOfT_x.js";import{SSODtl as _}from"./SSODtl-79yKaSRT.js";import{GloGenerDBSrc as A}from"./GloGenerDBSrc-nuNaDAq9.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./GenerDBSrc-BZCNG-GA.js";class y extends I{constructor(){super("GPN_Windows");d(this,"YZ_Todolist",`
  ### 预置
  - 待办：
  - 包含流程、抄送、退回、预期、移交等各种类型的待办操作.
  `);d(this,"YZ_FlowDataTodolist",`
  ### 预置
  - 待办事项：
  - 统计所有待办分组，以及每个分组的待办数量.
  `);d(this,"Desc100",`
  ### 帮助暂未开放
  `);d(this,"Desc4",`
  #### 帮助
   - 饼、柱、折线图是用图形的直观形式展示数量的发展趋势。
   - 可以通过SQL语句来查看各流程占比。
  - ![输入图片说明](./resource/CCFast/Windows/Admin/Img/LineChart.png "屏幕截图")
  暂未开放`);d(this,"YZ_Flow",`
  ### 帮助
  - 流程动态：
  - 该组件是个性化，不可编辑，关于流程基本信息状态，待办人，节点名称，时间等.
  `);d(this,"YZ_Weather",`
  ### 天气预报
  - 天气预报：
  - 该组件是个性化，不可编辑，关于当地未来五天的天气数据.
  `);d(this,"Self_Weather",`
  ### 天气预报
  - 天气预报：
  - 该组件是自定义的，可以填入五个地区,然后显示关于五个地区未来五天的天气数据.
  `);d(this,"Self_PersonState",`
  ### 人员状态
  - 人员状态：
  - 该组件是显示每个人员的状态情况数据,例如：在位、不在位、休假等.
  `);d(this,"Self_NewsCarousel",`
  ### 新闻轮播
  - 新闻轮播：
  - 该组件左侧显示特色新闻图片和标题，右侧显示新闻列表自动滚动轮播.
  - 点击新闻可跳转到详情页面.
  `);d(this,"Self_Announcement",`
  ### 公司公告
  - 公司公告：
  - 显示最新的公司公告列表，点击标题整行可打开详情页面.
  - 标题左边有小喇叭图标，标题过长自动省略.
  - 点击"更多"按钮可在弹窗中查看所有公告.
  `);d(this,"Self_TodoItems",`
  ### 待办事项
  - 待办事项：
  - 显示流程待办、事件待办、邮件待办三种类型.
  - 点击图标或名称打开弹窗显示对应的待办列表.
  - 点击列表数据打开新网页显示详细内容.
  `);d(this,"Self_CommonTools",`
  ### 常用工具
  - 常用工具：
  - 显示常用系统工具的快捷入口.
  - 点击图标或名称可跳转到对应的功能页面.
  - 支持配置显示的工具数量和跳转链接.
  `);d(this,"HelpHtml",`
  ### 文本类型
  - 文本类型
  - 创建一个文本大屏，可编辑，用文字表达自己的需求，观点等.
  `);d(this,"DescTable",`
  ### 简单表格
  - 简单表格
  - 可以通过SQL语句来查，查询出来的结果以表格的形式呈现出来.
  `);d(this,"HtmlVar_Help",`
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
`);d(this,"YZ_System_Help",`
#### 系统菜单
- **功能说明**: 显示系统菜单的快捷入口
- **功能特点**: 
  - 个性化，不可编辑
  - 显示系统的主要功能菜单
  - 方便用户快速访问系统功能
- **适用场景**: 
  - 大屏首页展示
  - 需要快速访问系统功能的场景
`);d(this,"YZ_OneFlow_Help",`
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
`);this.PageTitle="新建窗体常规向导"}Init(){this.AddGroup("A","文字类型"),this.TextArea(r.Html,"文本",this.HelpHtml,"标题","我的文本"),this.AddIcon("icon-doc","Html"),this.TextBox1_Name(r.HtmlVar,"变量文本-单数值模式",this.HtmlVar_Help,"文本内容","流程统计"),this.AddIcon("icon-fire","HtmlVar"),this.TextBox1_Name("SSO","单点登录/连接",this.Desc100,"文本内容","单点登录/连接"),this.AddIcon("icon-link","SSO"),this.AddGroup("B","图形"),this.TextBox1_Name(r.ChartLine,"折线图",this.Desc4,"输入标签","折线图1"),this.AddIcon("icon-graph","ChartLine"),this.TextBox1_Name(r.ChartPie,"饼状图",this.Desc4,"输入标签","饼状图1"),this.AddIcon("icon-pie-chart","ChartPie"),this.TextBox1_Name(r.ChartZZT,"柱状图",this.Desc4,"输入标签","柱状图1"),this.AddIcon("icon-chart","ChartZZT"),this.TextBox1_Name(r.ChartRate,"百分比扇形图",this.Desc4,"输入标签","百分比扇形图1"),this.AddIcon("icon-speedometer","ChartRate"),this.TextBox1_Name(r.ChartRing,"环形图",this.Desc4,"输入标签","环形图1"),this.AddIcon("icon-pie-chart","ChartRing"),this.TextBox1_Name(r.ChartRose,"玫瑰图",this.Desc4,"输入标签","玫瑰图1"),this.AddIcon("icon-pie-chart","ChartRose"),this.TextBox1_Name(r.ChartLineAdv,"高级折线图",this.Desc4,"输入标签","高级折线图1"),this.AddIcon("icon-graph","ChartLineAdv"),this.TextBox1_Name(r.ChartRadar,"雷达图",this.Desc4,"输入标签","雷达图1"),this.AddIcon("icon-graph","ChartRadar"),this.AddGroup("C","列表"),this.TextBox1_Name(r.Table,"简单表格",this.DescTable,"输入标签","简单表格1"),this.AddIcon("icon-book-open","Table"),this.TextBox1_Name(r.Tab,"标签页(开发中)",this.Desc100,"输入标签","标签页1"),this.TextBox2_NameNo(r.iFrame,"框架模式(beta)",this.Desc100,"","链接","输入标签","我的框架"),this.AddGroup("D","预置-公共组件"),this.AddBlank("YZ_Weather","天气预报",this.YZ_Weather,"icon-location-pin"),this.AddBlank("YZ_System","系统菜单",this.YZ_System_Help,"icon-anchor"),this.AddBlank("YZ_FlowDataTodolist","待办事项",this.YZ_FlowDataTodolist,"icon-drop"),this.AddBlank("Self_Weather","天气预报（自定义）",this.Self_Weather,"icon-location-pin"),this.AddBlank("Self_PersonState","人员状态",this.Self_PersonState,"icon-user"),this.AddBlank("Self_NewsCarousel","新闻轮播",this.Self_NewsCarousel,"icon-doc"),this.AddBlank("Self_Announcement","公司公告",this.Self_Announcement,"icon-layers"),this.AddBlank("Self_TodoItems","待办事项",this.Self_TodoItems,"icon-shuffle"),this.AddBlank("Self_CommonTools","常用工具",this.Self_CommonTools,"icon-grid"),this.AddGroup("E","预置-全体流程组件"),this.AddBlank("YZ_Todolist","待办",this.YZ_Todolist,"icon-bell"),this.AddBlank("YZ_MovementFlow","流程动态",this.YZ_Flow,"icon-drop"),this.SelectItemsByGroupList("YZ_OneFlow","单个流程",this.YZ_OneFlow_Help,!1,u.srcFlowSorts,u.srcFlows,!1)}GenerSorts(){return f(this,null,function*(){return[]})}Save_TextBox_X(n,D,m,c,B){return f(this,null,function*(){const s=this.RequestVal("PageID");if(n.includes("YZ_")==!0){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=c,o.Title=c,o.WinDocModel=n,o.Docs="内置窗口："+n,o.Icon="icon-basket-loaded",o.ColSpan=2,n=="YZ_OneFlow"&&(o.Name=c,o.Docs=m),yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows.YZWindow",o.No);return new l(i.GoToUrl,e)}if(n==="Self_Weather"){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=c,o.Title=c,o.WinDocModel=n,o.Icon="icon-basket-loaded",o.ColSpan=2,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows.Self_Weather",o.No);return new l(i.GoToUrl,e)}if(n==="Self_PersonState"){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=c,o.Title=c,o.WinDocModel=n,o.Icon="icon-user",o.ColSpan=4,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows.Self_PersonState",o.No);return new l(i.GoToUrl,e)}if(n==="Self_NewsCarousel"){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=c,o.Title=c,o.WinDocModel=n,o.Icon="icon-doc",o.ColSpan=4,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows.Self_NewsCarousel",o.No);return new l(i.GoToUrl,e)}if(n==="Self_Announcement"){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=c,o.Title=c,o.WinDocModel=n,o.Icon="icon-layers",o.ColSpan=2,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows.Self_Announcement",o.No);return new l(i.GoToUrl,e)}if(n==="Self_TodoItems"){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=c,o.Title=c,o.WinDocModel=n,o.Icon="icon-shuffle",o.ColSpan=3,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows.Self_TodoItems",o.No);return new l(i.GoToUrl,e)}if(n==="Self_CommonTools"){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=c,o.Title=c,o.WinDocModel=n,o.Icon="icon-grid",o.ColSpan=4,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows.Self_CommonTools",o.No);return new l(i.GoToUrl,e)}let C="SELECT b.Name as No, Count(*) as ~数量~ FROM Port_Emp a, Port_Dept b WHERE a.FK_Dept=b.No GROUP By b.Name  ";if(U.AppCenterDBType=="Oracle"&&(C="SELECT b.Name as No, Count(*) as 数量 FROM Port_Emp a, Port_Dept b WHERE a.FK_Dept=b.No GROUP By b.Name  "),n===r.ChartLine||n===r.ChartZZT||n===r.ChartLineAdv||n===r.ChartRadar){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=m,o.WinDocModel=n,o.Icon="icon-fire",yield o.Insert(),yield A.InitGenerDBSrc_BySQL("Rpt",o.No,"Main","Search",C);const e=N.UrlEn("TS.CCFast.Windows."+n,o.No);return new l(i.GoToUrl,e)}if(n===r.ChartPie||n===r.ChartRing||n===r.ChartRose){const o=new S;o.PageID=s,o.DBSrc="local",o.Name=m,o.WinDocModel=n,o.Icon="icon-fire",yield o.Insert(),yield A.InitGenerDBSrc_BySQL("Rpt",o.No,"Main","Search",C);const e=N.UrlEn("TS.CCFast.Windows."+n,o.No);return new l(i.GoToUrl,e)}if(n===r.Html){const{VITE_GLOB_SX_TITLE:o}=G();let e="";e+=`<b>欢迎使用${o}轻量级BI.</b>`,e+="<ul>",e+=`<li> 1. ${o}轻量级BI可以实现一般的，常用的查询分析功能。 </li>`,e+="<li> 2. 支持多种图标展示。 </li>",e+="<li> 3. 支持变量文本输出，支持自定义的html代码的输出。 </li>",e+="<li> 4. 简单易用，容易操作，需要有一定的SQL基础知识，就可以完成。 </li>",e+="</ul>";const t=new S;t.PageID=s,t.DBSrc="local",t.Name=m,t.WinDocModel=n,t.Icon="icon-fire",t.Docs=e,yield t.Insert();const a=N.UrlEn("TS.CCFast.Windows.Html",t.No);return new l(i.GoToUrl,a)}if(n===r.HtmlVar){const o=new S;o.PageID=s,o.DBSrc="local",o.Name=m,o.WinDocModel=n,o.Icon="icon-fire",yield o.Insert();const e=new T;e.DBSrc="local",e.RefPK=o.No,e.Name="待办",e.Exp0="SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0",e.FontColor="Yellow",yield e.Insert();const t=new T;t.RefPK=o.No,t.DBSrc="local",t.Name="在途",t.Exp0="SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1",t.FontColor="Blue",yield t.Insert();const a=new T;a.DBSrc="local",a.RefPK=o.No,a.Name="退回",a.Exp0="SELECT COUNT(A.WorkID) AS Num FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5 ",a.FontColor="Red",yield a.Insert();const w=new T;w.DBSrc="local",w.RefPK=o.No,w.Name="已完成",w.Exp0="SELECT COUNT(WorkID) AS Num FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3",w.FontColor="#8c531b",yield w.Insert();const E=N.UrlEn("TS.CCFast.Windows.HtmlVar",o.No);return new l(i.GoToUrl,E)}if(n===r.HtmlDtls){const o=new S;o.PageID=s,o.DBSrc="local",o.Name=m,o.WinDocModel=n,o.Icon="icon-fire",yield o.Insert();const e=new T;e.DBSrc="local",e.RefPK=o.No,e.Name="待办",e.Exp0="SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0",e.FontColor="Yellow",yield e.Insert();const t=new T;t.RefPK=o.No,t.DBSrc="local",t.Name="在途",t.Exp0="SELECT COUNT(*) AS Num FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1",t.FontColor="Blue",yield t.Insert();const a=new T;a.DBSrc="local",a.RefPK=o.No,a.Name="退回",a.Exp0="SELECT COUNT(A.WorkID) AS Num FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5 ",a.FontColor="Red",yield a.Insert();const w=new T;w.DBSrc="local",w.RefPK=o.No,w.Name="已完成",w.Exp0="SELECT COUNT(WorkID) AS Num FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3",w.FontColor="#8c531b",yield w.Insert();const E=N.UrlEn("TS.CCFast.Windows.HtmlVar",o.No);return new l(i.GoToUrl,E)}if(n===r.SSO){const o=new S;o.PageID=s,o.ColSpan=4,o.DBSrc="local",o.Name=m,o.WinDocModel=n,o.Icon="icon-link",yield o.Insert();const e=new _;e.RefPK=o.No,e.Name="OA系统",e.Icon="icon-speech",yield e.Insert();const t=new _;t.RefPK=o.No,t.Name="BPM系统",t.Icon="icon-diamond",yield t.Insert();const a=new _;a.RefPK=o.No,a.Name="ERP系统",a.Icon="icon-briefcase",yield a.Insert();const w=new _;w.RefPK=o.No,w.Name="CRM系统",w.Icon="icon-chart",yield w.Insert();const E=N.UrlEn("TS.CCFast.Windows.SSO",o.No);return new l(i.GoToUrl,E)}if(n==r.ChartRate){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=m,o.WinDocModel=n,o.Icon="icon-fire",o.ColSpan=2,o.LabOfFZ="退回数";let e="";e="SELECT Count(*) as '退回数' FROM WF_GenerWorkFlow WHERE WFState=5  ",o.SQLOfFZ=e,o.LabOfFM="运行数",e="SELECT Count(*) as '退回数' FROM WF_GenerWorkFlow WHERE WFState!=5  ",o.SQLOfFM=e,o.LabOfRate="退回率",yield o.Insert();const t=N.UrlEn("TS.CCFast.Windows."+n,o.No);return new l(i.GoToUrl,t)}if(n===r.ChartChina){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=m,o.WinDocModel=n,o.Icon="icon-chart";let e="";e="SELECT FlowName as '流程名称', Count(*) as '流程数' FROM WF_GenerWorkFlow WHERE WFState >1 GROUP BY FlowName ",o.Docs=e,yield o.Insert();const t=N.UrlEn("TS.CCFast.Windows."+n,o.No);return new l(i.GoToUrl,t)}if(n===r.Table){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=m,o.ColSpan=2,o.WinDocModel=n,o.Icon="icon-grid";let e="";e="SELECT FlowName as '流程名称', Count(*) as '流程数' FROM WF_GenerWorkFlow WHERE WFState >1 GROUP BY FlowName ",o.Docs=e,yield o.Insert();const t=N.UrlEn("TS.CCFast.Windows.Win"+n,o.No);return new l(i.GoToUrl,t)}if(n===r.Tab){const o=new S;o.DBSrc="local",o.PageID=s,o.Name=m,o.WinDocModel=n,o.Icon="icon-info",o.ColSpan=2,yield o.Insert();let e=new h("BP.CCFast.Portal.WindowExt.TabDtl");e.RefPK=o.No,e.Name="待办",e.Exp0="SELECT NodeName AS '节点名', COUNT(*) as '数量' FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=0 GROUP BY NodeName",e.FontColor="Yellow",e.WindowsShowType=0,yield e.Insert(),e=new h("BP.CCFast.Portal.WindowExt.TabDtl"),e.RefPK=o.No,e.Name="在途",e.Exp0="SELECT NodeName AS '节点名', COUNT(*) as '数量' FROM WF_GenerWorkerList WHERE FK_Emp='@WebUser.No' AND IsPass=1 GROUP BY NodeName",e.FontColor="Blue",e.WindowsShowType=1,yield e.Insert(),e=new h("BP.CCFast.Portal.WindowExt.TabDtl"),e.RefPK=o.No,e.Name="退回",e.Exp0="SELECT FlowName AS '流程名', COUNT(*) as '数量' FROM  WF_GenerWorkFlow A,  WF_GenerWorkerList B WHERE B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.WorkID=B.WorkID AND A.WFState=5  GROUP BY FlowName",e.FontColor="Red",e.WindowsShowType=2,yield e.Insert(),e=new h("BP.CCFast.Portal.WindowExt.TabDtl"),e.RefPK=o.No,e.Name="已完成",e.Exp0="SELECT FlowName AS '流程名', COUNT(*) as '数量'  FROM  WF_GenerWorkFlow  WHERE Emps LIKE '@WebUser.No' AND WFState=3  GROUP BY FlowName",e.FontColor="#8c531b",e.WindowsShowType=3,yield e.Insert();const t=N.UrlEn("TS.CCFast.Windows."+n,o.No);return new l(i.GoToUrl,t)}if(n===r.iFrame){const o=new S;o.PageID=s,o.Name=m,o.WinDocModel=n,o.Icon="icon-fire",o.Docs=c,o.ColSpan=2,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows."+n,o.No);return new l(i.GoToUrl,e)}if(n==="YZ_FlowDataTodolist"){const o=new S;o.Name=O("home.datav.flowtodolist"),o.ColSpan=4,o.WinDocModel=n,o.Icon="icon-location-pin",o.Docs=c,yield o.Insert();const e=N.UrlEn("TS.CCFast.Windows."+n,o.No);return new l(i.GoToUrl,e)}return new l(i.Error,"没有判断的PageID:"+n)})}}export{y as GPN_Windows};
