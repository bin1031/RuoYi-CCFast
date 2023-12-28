var A=Object.defineProperty;var _=(E,C,n)=>C in E?A(E,C,{enumerable:!0,configurable:!0,writable:!0,value:n}):E[C]=n;var r=(E,C,n)=>(_(E,typeof C!="symbol"?C+"":C,n),n);var w=(E,C,n)=>new Promise((i,s)=>{var u=h=>{try{e(n.next(h))}catch(p){s(p)}},f=h=>{try{e(n.throw(h))}catch(p){s(p)}},e=h=>h.done?i(h.value):Promise.resolve(h.value).then(u,f);e((n=n.apply(E,C)).next())});import{fc as B,g_ as a,g$ as D,h0 as U,h1 as W,gZ as g,s as l,eZ as m,ad as d,d8 as L,H as y}from"./index-68beeb37.js";import{Func as k}from"./Func-9c0b6a9b.js";import{SFTable as I}from"./SFTable-39daafd0.js";import{Emps as O}from"./Emp-48e60462.js";import{useClassFactoryLoader as N}from"./useClassFactoryLoader-f02868d6.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";import"./Dept-8ffaefb6.js";import"./EntityTree-6e9638ce.js";import"./assign-960eb551.js";import"./_createAssigner-bd5a8e39.js";import"./DeptEmp-8a410cd1.js";import"./DeptEmpStation-912134e2.js";class M extends B{constructor(){super("GPN_Menu");r(this,"Components",`
  #### 帮助.
  1. xxxx
  2. xxxx
  #### 效果图.
  
  `);r(this,"Search",`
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
  `);r(this,"Search_Ens",`
    #### 帮助.
    1. 选择一个实体类.
    #### 为会没有有找到?
    1. 没有注册到 /src/bp/da/ClassFactory.ts里面去.
    2. 注册进去了，使用了系统命名空间.
    `);r(this,"Search_Ens_Paras",`
  #### 帮助.
  1. 输入参数,可以作为条件的参数,改参数可以为空.
  1. 比如: &FK_Dept=@WebUser.DeptNo&SortNo=xxxxx 
  1. 更多的参数请参考Search.vue的设计说明.
  `);r(this,"GPN",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
  `);r(this,"GPN_Ens",`
    #### 帮助.
    1. 暂无
    #### 效果图.
    1. 暂无
    `);r(this,"GPN_Ens_Paras",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
  `);r(this,"TreeEns",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
  `);r(this,"TreeEns_Ens",`
  #### 帮助.
  1. 暂无
  #### 效果图.
  1. 暂无
    `);r(this,"Desc100","暂未开放");r(this,"DocSelfUrl",`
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
1. 菜单连接： http://ccbpm.cn/MyUrl.htm   
1. 菜单连接： http://ccbpm.cn/MyUrl.htm  

1. 链接： /src/WF/Comm/Search?EnsName=TS.ZS.Projcets 查询
1. 链接： /src/WF/Comm/Group?EnsName=TS.ZS.Projcets  分析
1. 链接： /src/WF/MyFlow?FK_Flow=001 发起指定的流程. 
        
#### 效果图
![输入图片说明](/src/CCFast/GPM/CCMenu/Img/SelfUrl.png "屏幕截图.png")
  `);r(this,"DocAloneflow",`
####  创建独立运行的流程 
  - 创建流程后，系统自动对该流程的相关操作创建到菜单上去。 
  - 比如：发起流程，流程查询、分析。 
 
  `);r(this,"DocRptwhite",`
####  信息窗/大屏(白色风格) 
  - 信息窗支持数据的图形展示，比如折线图、柱状图、饼图。
  - 支持变量文本输出，支持自定义HTLM代码的输出。
  - 是多种形式的统计分析展示功能。
#### 效果图
![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Windows.png "屏幕截图.png")

  `);r(this,"DocRptblue",`
  
####  *信息窗/大屏(蓝色风格) 
  
  - 信息窗支持数据的图形展示，比如折线图、柱状图、饼图。
  - 支持变量文本输出，支持自定义HTLM代码的输出。
  - 是多种形式的统计分析展示功能。
  #### 效果图
![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Windows.png "屏幕截图.png")
  
  `);r(this,"DocTab",`
  
  #### Tabs页面容器 
   -  定义：每个tab下面都有一个自定义的url。
  #### 效果图
   - ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Tabs.png "屏幕截图.png")
   `);r(this,"DocRpt3d",`
  
  #### 三维报表 
     
   - 定义：三维报表是需要指定三个数据源，通过三维关系显示数据。
  #### 事例
    
   - 数据源：SELECT FK_Flow,RunModel, FWCSta ,count(*) AS Num FROM wf_node GROUP BY FK_Flow,RunModel,FWCSta
   - 维度1：SELECT No,Name FROM WF_Flow ;
   - 维度2：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='RunModel';
   - 维度3：SELECT IntKey AS No, Lab as Name FROM sys_enum WHERE EnumKey='FWCSta';
   
  #### 效果图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Rpt3D.png "屏幕截图.png")
   
    `);r(this,"DocDict",`
  
  #### 创建实体 
      
   - 定义: 实体也叫台账或者列表，就是存储管理的对象，具有编号与名称两个必要的属性
   - 比如: 学生台账、固定资产台账、员工台帐
   - 该功能，提供了对实体的增删改查，对列表的操作，对单行记录的操作。

  #### 效果图1
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/DictEn.png "屏幕截图.png")
  #### 效果图2
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Dict.png "屏幕截图.png")
     `);r(this,"DBList",`
  
  #### 数据源实体 
   -  定义：数据源实体就是视图，不能对数据执行，增加，删除，修改操作。
   -  具备实体的其他的功能，可以当作查询所用。
   `);r(this,"DictCopy",`
   #### 复制实体
   - 定义：自动启动工作流程，一个流程的开始节点的填写与发起是在特定规则的设置下自动发起的流程。
   - 解释：通常模式下的流程启动是手工的启动，就是用户从一个发起列表，点击流程名字，就启动了该流程。但是有的时候，是系统自动发起该流程。
   - 应用场景：
      1 周例会流程，用户希望每个周都要启动例会通知流程这个启动是让系统自动发起而非人工发起。
   `);r(this,"Bill",this.DictCopy);r(this,"DictRef","");r(this,"DictTable",`
  
  #### 字典表 
   -  定义：只具有编号,名称两个属性的字典实体，比如：角色类型、系统类别、税种、税目、省份、片区
 
  #### 效果图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/DictTable.png "屏幕截图.png")
   
   `);r(this,"DictTableTree",`
  
  #### 树结构字典表 
   -  定义：只具有编号,名称,父节点，三个属性的字典实体，比如：部门
   `);r(this,"Task",`
  #### 任务 
   -  定义：记录任务参与人，任务时间，紧急程度等事件的记事本。
  #### 效果图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Task.png "屏幕截图.png")
   `);r(this,"Info",`
  
  #### 信息发布 
    
   -  定义：可以编辑发布信息，信息以列表的形式展示在页面上。 
   -  也可以定义信息发布类形，比如：会议记要，工作进度，文件传达等 
  
  #### 信息列表图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Info2.png "屏幕截图.png") 
  #### 信息编辑
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Info.png "屏幕截图.png") 
  #### 信息类型
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Info3.png "屏幕截图.png") 
   
   `);r(this,"Calendar",`
   
     
    -  定义：可以在日历上编辑记事，工作提醒等。
  #### 效果图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Calendar.png "屏幕截图.png")
    
    `);r(this,"Notepad",`
    
  #### 记事本 
      
     -  定义：是一款在线记事本，可以记录生活，工作，事件。
  #### 效果图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/Notepad.png "屏幕截图.png") 
 
     `);r(this,"KnowledgeManagement",`
   
  #### 知识库 
     
   -  定义：各种知识的集合，方便了解和查询

  #### 效果图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/KnowledgeManagement.png "屏幕截图.png") 
  
 
    
    `);r(this,"WorkRec",`
   
  #### 工作日志 
     
   -  定义：记录工作的日志
  #### 效果图
  ![输入图片说明](/src/CCFast/GPM/CCMenu/Img/WorkRec.png "屏幕截图.png") 
   
    `);this.PageTitle="新建菜单",this.ForEntityClassID="TS.GPM.Menu"}Init(){return w(this,null,function*(){this.AddGroup("E","系统实体"),this.AddBlank("Entity","Entity数据实体",this.Search),this.SelectItemsByList("Entity.EnName","选择实体",this.Search_Ens,!1,yield M.GenerEnsList("Entity")),this.SelectItemsByList("Entity.EnName.componentName","组件类型",this.Search_Ens,!1,this.GenerEntitySort()),this.TextBox2_NameNo("Entity.EnName.componentName.Paras","路径及参数",this.Search_Ens_Paras,"","参数","URL定义",""),this.AddBlank("GPN","GPN新建组件",this.GPN),this.SelectItemsByList("GPN.Ens","选择实体",this.GPN_Ens,!1,yield M.GenerEnsList("GPN")),this.TextBox1_Name("GPN.Ens.Paras","可选参数",this.GPN_Ens_Paras,"参数","&1=1"),this.AddBlank("TreeEns","TreeEns树干叶子组件",this.TreeEns),this.SelectItemsByList("TreeEns.Ens","选择实体",this.TreeEns_Ens,!1,yield M.GenerEnsList("TreeEns")),this.TextBox1_Name("TreeEns.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("GL","GL通用列表组件",this.TreeEns),this.SelectItemsByList("GL.Ens","选择实体",this.TreeEns_Ens,!1,yield M.GenerEnsList("GL")),this.TextBox1_Name("GL.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddBlank("PG","PG实体分组展示组件",this.TreeEns),this.SelectItemsByList("PG.Ens","选择实体",this.TreeEns_Ens,!1,yield M.GenerEnsList("PG")),this.TextBox1_Name("PG.Ens.Paras","可选参数",this.Search_Ens,"参数","&1=1"),this.AddGroup("A","通用功能"),this.TextBox3_NameNoNote(a.SelfUrl,"自定义URL菜单",this.DocSelfUrl,"","指向文件","链接标签","URL地址","我的链接"),this.TextBox1_Name(a.RptWhite,"信息窗/大屏(白色风格)",this.DocRptwhite,"页面名称","统计分析"),this.TextBox1_Name(a.Tabs,"Tabs页面容器",this.DocTab,"名称","我的tab容器页"),this.TextBox1_Name(a.Rpt3D,"三维报表",this.DocRpt3d,"名称","三维报表"),this.AddGroup("B","实体单据"),this.TextBox2_NameNo(a.Dict,"创建实体",this.DocDict,"Dict_","编号","名称","学生台账"),this.TextBox2_NameNo(a.DBList,"数据源实体",this.DBList,"DB_","编号","名称","消费账单"),this.AddGroup("D","OA应用"),this.TextBox1_Name(a.Info,"信息发布",this.Info,"名称","信息发布"),this.TextBox1_Name(a.Notepad,"记事本",this.Notepad,"名称","记事本"),this.TextBox1_Name(a.KnowledgeManagement,"知识库",this.KnowledgeManagement,"名称","知识库")})}GenerEntitySort(){return JSON.stringify([{No:"Search",Name:"查询组件Search"},{No:"Batch",Name:"批处理组件Batch"},{No:"Ens",Name:"批量修改组件Ens"}])}get SystemNo(){return this.params.SystemNo||this.RequestVal("SystemNo")||""}GenerSorts(n){return w(this,null,function*(){if(n==="xxxxx")throw new Error("");let i=this.SystemNo;if(i==""||i==null){const u=this.RequestVal("RefPKVal"),f=new D;f.No=u,(yield f.RetrieveFromDBSources())==0?i=this.params.RefPKVal:i=f.SystemNo}const s=new U;return yield s.Retrieve(W.SystemNo,i,"Idx"),s})}static GenerEnsList(n){return w(this,null,function*(){if(n==="GPN")return yield(yield N("ClassFactoryOfGroupPageNew")).toJSON([]);if(n==="TreeEns")return(yield N("ClassFactoryOfPageBaseTreeEns")).toJSON([]);if(n==="GL")return yield(yield N("ClassFactoryOfGenerList")).toJSON([]);if(n==="PG")return(yield N("ClassFactoryOfPanelGroup")).toJSON([]);if(n==="Entity")return yield(yield N("ClassFactory")).toJSON([]);const i=new O;return yield i.RetrieveAll(),JSON.stringify(i)})}Save_TextBox_X(n,i,s,u,f){return w(this,null,function*(){var G,R;const e=new g;e.Icon="icon-user",e.ModuleNo=i,e.ModuleNoT=this.GetSortName(i),e.SystemNo=this.SystemNo,e.SetPara("EnName","TS.GPM.MenuGenerPage");const h=["Entity.EnName.CompentType.Paras","Search.EnName.Paras","GPN.Ens.Paras","TreeEns.Ens.Paras","GL.Ens.Paras","PG.Ens.Paras"],p=new Map([["Search",{file:"/@/WF/Comm/Search.vue",urlPrefix:"/WF/Comm/Search",factory:yield N("ClassFactory")}],["GPN",{file:"/@/WF/Comm/UIEntity/GroupPageNew.vue",urlPrefix:"/WF/Comm/GroupPageNew",factory:yield N("ClassFactoryOfGroupPageNew")}],["TreeEns",{file:"/@/WF/Comm/TreeEns.vue",urlPrefix:"/WF/Comm/TreeEns",factory:yield N("ClassFactoryOfPageBaseTreeEns")}],["GL",{file:"/@/WF/views/GenerList.vue",urlPrefix:"/WF/Comm/GenerList",factory:yield N("ClassFactoryOfGenerList")}],["PG",{file:"/@/WF/Comm/PanelGroup.vue",urlPrefix:"/WF/Comm/PanelGroup",factory:yield N("ClassFactoryOfPanelGroup")}]]);if(h.includes(n)){const t=n.split(".")[0],o=n.split(".")[1],c=p.get(t);if(!c)return l.error("抱歉，你输入的类型不存在"),new m(d.DoNothing,null);const{file:S,urlPrefix:P,factory:T}=c,x=this.RequestVal("tb1",t+"."+o),F=yield T.GetEn(x);return e.ModuleNo=i,e.Name=((G=F==null?void 0:F._enMap)==null?void 0:G.EnDesc)||F.PageTitle,e.Alias=i+"_"+x,e.UrlPath=S,e.UrlExt=P+"?EnName="+x+"&"+s,e.SystemNo=this.SystemNo,e.MenuModel=a.FixedUrl,e.IsEnable=1,yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n==="Entity.EnName.componentName.Paras"){const t="/@/WF/Comm/",o=this.RequestVal("tb1","Entity.EnName"),c=this.RequestVal("tb1","Entity.EnName.componentName"),P=yield(yield N("ClassFactory")).GetEn(o);if(e.ModuleNo=i,e.Name=((R=P==null?void 0:P._enMap)==null?void 0:R.EnDesc)||P.PageTitle,e.Alias=i+"_"+o,e.UrlPath=t+c+".vue",s+="",s=s.trim(),s.length===0){const T=o.lastIndexOf(".");s=o.substring(T)+c}return e.UrlExt=s+"?EnName="+o,typeof u=="string"&&u.trim().length>0&&(e.UrlExt=s+"?EnName="+o+"&"+u.replace(/\?/g,"").replace(/^&+/g,"")),e.SystemNo=this.SystemNo,e.MenuModel=a.FixedUrl,e.IsEnable=1,yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.SelfUrl){e.ModuleNo=i,e.Name=s,e.UrlPath=u,e.UrlExt=f,e.SystemNo=this.SystemNo,e.MenuModel=a.SelfUrl,e.IsEnable=1;const t=new y("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner");return t.AddPara("name",s),t.AddPara("flag",!0),e.Alias=yield t.DoMethodReturnString("ParseStringToPinyin"),yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.StandAloneFlow){const t=new y("BP.WF.HttpHandler.WF_GPM_CreateMenu");t.AddPara("SortNo",i),t.AddPara("FlowName",s),t.AddPara("FlowDevModel",0),t.AddPara("ModuleNo",i);const o=yield t.DoMethodReturnString("StandAloneFlow_Save");if(typeof o=="string"&&o.startsWith("err@")){alert(o);return}return e.ModuleNo=i,e.Name=s,e.UrlExt=u,e.MenuModel=a.StandAloneFlow,yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.RptWhite)return e.Name=s,e.MenuModel=a.RptWhite,e.IsEnable=1,e.Icon="icon-screen-desktop",e.SetPara("EnName","TS.CCFast.Rpt3D"),e.UrlPath="/src/CCFast/Views/RptWhiteMain.vue",yield e.Insert(),e.UrlExt="/rptWhite"+e.No.substring(0,6)+"?PageID="+e.No,yield e.Update(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null);if(n===a.RptBlue)return e.Name=s,e.MenuModel=a.RptBlue,e.IsEnable=1,e.Icon="icon-screen-desktop",e.SetPara("EnName","TS.CCFast.Rpt3D"),yield e.Insert(),e.UrlExt=`${window.location.origin}/goview.html#/chart/home/${e.No}`,yield e.Update(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null);if(n===a.Tabs)return e.Name=s,e.MenuModel=a.Tabs,e.IsEnable=1,yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null);if(n===a.Rpt3D)return e.Name=s,e.Icon="icon-screen-desktop",e.MenuModel=a.Rpt3D,e.SetPara("EnName","TS.CCFast.Rpt3D"),yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null);if(n===a.FlowUrl){alert("未实现");return}if(n===a.Func){const t=new k;return t.Name=s,t.FuncID=u,yield t.Insert(),e.Name=t.Name,e.MenuModel=a.Func,e.Icon="icon-energy",e.UrlExt=t.No,e.SetPara("EnName","TS.CCFast.Func"),e.SetPara("EnPKVal",t.No),e.No=t.No,yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.Dict){const t=u,o=s,c=new y("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");return c.AddPara("TB_No",t),c.AddPara("TB_Name",o),c.AddPara("TB_PTable",t),c.AddPara("FK_FrmSort",this.SystemNo),c.AddPara("EntityType",2),yield c.DoMethodReturnString("NewFrmGuide_Create"),e.Name=o,e.UrlExt=t+"&FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchDict.vue",e.FrmID=t,e.MenuModel=a.Dict,e.ListModel=0,e.WorkType="0",e.SetPara("EnName","TS.CCBill.FrmDict"),e.SetPara("EnPKVal",t),yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.DBList){const t=u,o=s,c=new y("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");c.AddPara("TB_No",t),c.AddPara("TB_Name",o),c.AddPara("TB_PTable",t),c.AddPara("FK_FrmSort",this.SystemNo),c.AddPara("EntityType",2);const S=yield c.DoMethodReturnString("NewFrmGuide_Create_DBList");if(typeof S=="string"&&S.startsWith("err@")){l.error(S);return}return e.Name=o,e.UrlExt=t+"?FrmID="+t,e.UrlPath="/src/CCFast/CCBill/SearchDBList.vue",e.MenuModel=a.DBList,e.ListModel=0,e.WorkType="0",e.Icon="icon-book-open",yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.DictCopy){alert("未翻译..");return}if(n===a.Bill){alert("未翻译..");return}if(n===a.DictRef){alert("未翻译..");return}if(n===a.DictTable){const t=new I;if(t.No=u,t.Name=s,t.No==s||t.Name==""){alert("err@名称与编号不能为空.");return}if(yield t.IsExits()){l.warning("编号已经存在["+t.No+"]请使用其他的编号.");return}return t.DBSrcType="SysDict",t.CodeStruct=0,yield t.Insert(),e.Name=t.Name,e.UrlExt=t.No,e.MenuModel=a.DictTable,e.SystemNo=this.SystemNo,e.SetPara("CodeStruct",0),yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.DictTableTree){const t=new I;if(t.No=u,t.Name=s,t.No==s||t.Name==""){alert("err@名称与编号不能为空.");return}if(yield t.IsExits()){alert("编号已经存在["+t.No+"]请使用其他的编号.");return}return t.SrcType="SysDict",t.CodeStruct=1,e.SetPara("CodeStruct",1),yield t.Insert(),e.Name=t.Name,e.UrlExt=t.No,e.MenuModel=a.DictTableTree,yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.Task)return e.Name=s,e.UrlExt="/src/CCFast/Task/Task.htm",e.MenuModel="Task",e.Mark="Task",e.Icon="icon-note",e.SetPara("EnName","TS.GPM.MenuExt"),yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null);if(n===a.Info){const t=new g;t.ModuleNo=i,t.SystemNo=this.SystemNo,t.Name=s,t.UrlExt="/src/WF/Comm/Search.vue?EnsName=TS.CCOA.CCInfo.Info",t.MenuModel="Info",t.Mark="Info",t.Icon="icon-note",t.Insert();const o=new g;return o.ModuleNo=i,o.SystemNo=this.SystemNo,o.Name=s+"类型",o.UrlExt="/src/WF/Comm/Ens.vue?EnsName=TS.CCOA.CCInfo.InfoType",o.MenuModel="Info",o.Mark="Info",o.Icon="icon-note",o.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)}if(n===a.Notepad)return e.Name=s,e.UrlExt="/src/CCFast/Notepad/Notepad.htm",e.MenuModel="Notepad",e.Mark="Notepad",e.Icon="icon-note",e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null);if(n===a.KnowledgeManagement)return e.Name=s,e.UrlExt="/src/CCFast/KnowledgeManagement/Default.htm",e.MenuModel="KnowledgeManagement",e.Mark="KnowledgeManagement",e.Icon="icon-eyeglass",e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null);if(n===a.WorkRec)return e.ModuleNo=i,e.Name=s,e.UrlPath="/@/WF/Comm/Search.vue",e.UrlExt="/WF/Comm/Search?EnName=TS.CCOA.WorkLog.WorkRec&1=1",e.SystemNo=this.SystemNo,e.MenuModel="FixedUrl",e.IsEnable=1,e.Alias=L.GenerGUID(),yield e.Insert(),l.info("创建成功，您可以在在菜单里执行高级编辑与授权."),new m(d.CloseAndReload,null)})}}export{M as GPN_Menu};
