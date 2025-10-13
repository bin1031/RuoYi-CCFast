var _=Object.defineProperty;var U=(D,y,t)=>y in D?_(D,y,{enumerable:!0,configurable:!0,writable:!0,value:t}):D[y]=t;var R=(D,y,t)=>U(D,typeof y!="symbol"?y+"":y,t);var B=(D,y,t)=>new Promise((h,c)=>{var u=l=>{try{I(t.next(l))}catch(T){c(T)}},F=l=>{try{I(t.throw(l))}catch(T){c(T)}},I=l=>l.done?h(l.value):Promise.resolve(l.value).then(u,F);I((t=t.apply(D,y)).next())});import{WinDocModel as C}from"./WinDocModel-DHnxnqns.js";import{WindowTemplate as P}from"./WindowTemplate-ClS0GxSw.js";import{P as v,K as V,H as M,b8 as W,G as f,i as G,p as g}from"./entry/index-LSLZDryC-1760315960165.js";import{MapData as L}from"./MapData-CqRwRjLg.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";import"./EnumLab-CsLi93T0.js";class J extends v{constructor(){super("GPN_WindowFlow");R(this,"ByFlow",`
  #### 按照流程信息统计，包括如下内容
  1. 我发起的流程数据量统计。
  2. 我部门发起的流程数据.
  3. 我参与的流程.
  4. 重点是对 WF_GenerWorkFlow 表进行统计分析当前流程的数据.
  `);R(this,"ByFrm",`
  #### 帮助
   1. 我发起的流程数据量统计。
  2. 我部门发起的流程数据.
  3. 我参与的流程.
  4. 重点是对流程业务表 NDxxxRpt 统计分析.
  `);R(this,"Table1",`
  #### 帮助 -2维表格 
  - 样式
  - ![输入图片说明](./resource/CCBill/RptTabl1.png "1维度表格")  
`);R(this,"Table2",`
#### 帮助 -2维表格 
- 样式
- ![输入图片说明](./resource/CCBill/RptTabl2.png "1维度表格")  
`);R(this,"Table3",`
#### 帮助 -2维表格 
- 样式
- ![输入图片说明](./resource/CCBill/RptTabl3.png "1维度表格")  
`);R(this,"SFProc",`
  #### 帮助
  - 执行定义的过程.
  - 系统将把表单数据主表从表，都会写入到接口里面去.
`);R(this,"Docs0",`
  #### 帮助
  - 在执行内容里填写一个存储过程名称，注意表达式支持变量。如： EXEC YourProName @OID
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/StoreProcedure.png "屏幕截图.png")  
`);R(this,"BuessUnit",`
#### 帮助
- ccbpm提供了一个让后台开发人员使用的代码表达业务逻辑实现的方式,业务单元是其中的一种.
- 定义: 处理一段业务逻辑脚本, 我们称为业务单元,比如:付款,出库. 
- 这个业务模块有通用性,可以被很多流程所调用,我们把它封装为一个业务单元.
- 这个代码块从一个基类上继承下来（BP.Sys.BuessUnitBase）. 按照要求重写方法. 
- 在配置的时候，ccbpm通过基类的反射功能，放入到下拉框，方便流程设计人员进行选择配置.
#### DEMO.
- 定义一个子类，如下图:
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/UnitDemo.png "屏幕截图.png")  
- 在BP类里定义一个业务单元类 如下图中的 出库信息初始化 BuessUnitFrmND1407 ，继承自 BP.Sys.BuessUnitBase
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/BuessUnitBase.Java.png "屏幕截图.png")  
- 在后台选择这个类配置到表单事件中。

#### 配置图例
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Event.png "屏幕截图.png")  
#### 配置图例
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Event1.png "屏幕截图.png")  
#### 事件存储
 所有的事件配置信息都存储在Sys_FrmEvent表里。
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Eventcc.png "屏幕截图.png")  
`);R(this,"Docs4",`
#### 帮助
- 返回一行数据的json格式的数据源.
- 在执行内容里设置一个http://myserver/Do.aspx?DoType=aaaaa，创建一个Do.aspx 根据DoType 标记这不同的内容处理。
- 如果顺利处理了就返回空，出现异常一定要返回: Error+”异常信息。”
- 处理返回值用: this.Response.Write("Error:"+msg); 方法.
- Ccform 处理的机制是，使用 HttpWebRequest 类静默的执行URL ,然后获取返回的内容。如果检查到前几个字符是Error 就认为是异常ccform 就会抛出异常。
#### 系统参数：
- 您定义的url比如为 /App/DoUrl.aspx?ABC=123 , 系统会在之后增加一些参数，这些参数叫系统参数。实际执行的url为。
- http://yourserver/App/DoUrl.aspx?ABC=123&UserNo=xy&SID=xxxxx&FK_Dept=1010&FK_Unit=10&EntityName=ND101&EntityPK=OID&EntityPKVal=12333& FK_Event=xxxxxx
`);this.PageTitle="流程向导"}Init(){return B(this,null,function*(){console.log(this.params);const t=this.RequestVal("FlowNo"),h="ND"+Number.parseInt(t)+"Rpt",c=Number.parseInt(t+"01");this.AddGroup("Y","AI创建"),this.AddBlank("AIFrom","依据表单内容",this.ByFrm),this.SelectItemsByList("AIFrom.Frm","选择表单",this.ByFrm,!1,V.SQLOfCondByFrm(c,h)),this.Table("AIFrom.Frm.Windows","选择窗体","请选择已经生成的窗体",!0,this.GenerWindowFlowOne_Frm),this.AddBlank("AIFlow","依据流程信息",this.ByFlow),this.Table("AIFlow.Windows","选择窗体",this.ByFlow,!0,this.GenerWindowFlowOne_System),this.AddGroup("A","依据流程-表单数据"),this.SelectItemsByList("SelectType","图表分析",this.BuessUnit,!1,this.selectChartType()),this.AddIcon("icon-book-open","SelectType");const u=V.SQLOfWindowFrmNumberSQL(h),F=V.SQLOfWindowFrmFkEnumSQL(h);this.SelectItemsByList("SelectType.Group","分析内容",this.BuessUnit,!1,F),this.SelectItemsByList("SelectType.Group.NumField","分析数据",this.BuessUnit,!0,u),this.AddBlank("ChartPie","饼状图",this.BuessUnit),this.AddIcon("icon-pie-chart","ChartPie"),this.SelectItemsByList("ChartPie.Group","分析内容",this.BuessUnit,!1,F),this.SelectItemsByList("ChartPie.Group.NumField","分析数据",this.BuessUnit,!1,u),this.AddBlank("Table1","一维表格",this.Table1),this.AddIcon("glyphicon glyphicon-th-large","Table1"),this.SelectItemsByList("Table1.Group","分析内容",this.Table1,!1,F),this.SelectItemsByList("Table1.Group.NumField","分析数据",this.Table1,!0,u),this.AddBlank("Table2","二维表格",this.Table2),this.AddIcon("glyphicon glyphicon-th-list","Table2"),this.SelectItemsByList("Table1.Group","分析内容",this.Table2,!1,F),this.SelectItemsByList("Table1.Group.NumField","分析数据",this.Table2,!0,u),this.AddBlank("Table3","三维表格",this.Table3),this.AddIcon("glyphicon glyphicon-th","Table3"),this.SelectItemsByList("Table3.Group1","分析内容维度1",this.Table3,!1,F),this.SelectItemsByList("Table3.Group1.Group2","分析内容维度2",this.Table3,!1,F),this.SelectItemsByList("Table3.Group1.Group2.NumField","分析数据",this.Table3,!1,u)})}GenerWindowFlowOne_Frm(){return B(this,null,function*(){const t=new M("BP.WF.HttpHandler.WF_Admin_AI"),h=this.RequestVal("FlowNo"),c=this.RequestVal("PageID");t.AddPara("FrmID",this.RequestVal("tb1","AIFrom.Frm")),t.AddPara("PageID",c),t.AddPara("FlowNo",h),t.AddPara("AttrIDs",this.RequestVal("tb1","AIFrom.Frm.Attrs"));const u=yield t.DoMethodReturnJson("WhiteRpt_GenerWindowFlowOne_Frm");return JSON.stringify(u)})}GenerWindowFlowOne_System(){return B(this,null,function*(){const t=new M("BP.WF.HttpHandler.WF_Admin_AI"),h=this.RequestVal("FlowNo"),c=this.RequestVal("PageID");t.AddPara("FrmID",this.RequestVal("tb1","AIFrom.Frm")),t.AddPara("PageID",c),t.AddPara("FlowNo",h),t.AddPara("AttrIDs",this.RequestVal("tb1","AIFrom.Frm.Attrs"));const u=yield t.DoMethodReturnJson("WhiteRpt_GenerWindowFlowOne_System");return JSON.stringify(u)})}selectChartType(){return JSON.stringify([{No:C.ChartLine,Name:"折线图"},{No:C.ChartZZT,Name:"柱状图"}])}GenerEn(t,h,c){return B(this,null,function*(){const u=new P,F=t.split(",");for(let I=0;I<F.length;I++){const l=F[I];if(l==""||l==null)continue;const T=h+"_"+l,b=new W(T);if(yield b.Retrieve(),b.LGType==1){const o="C"+I+"Ens",p="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+b.UIBindKey+"~ ";p.replace("~","'"),u.SetValByKey(o,p);continue}c=c.replaceAll(l+",",l+"T,")}return u.Docs=c,u})}Save_TextBox_X(t,h,c,u,F){return B(this,null,function*(){if(t.includes("AIFrom.Frm.Windows")==!0){const o=new M("BP.WF.HttpHandler.WF_Admin_AI"),p=this.RequestVal("FlowNo");o.AddPara("FrmID",this.RequestVal("tb1","AIFrom.Frm")),o.AddPara("FlowNo",p),o.AddPara("PageID",this.RequestVal("PageID")),o.AddPara("Vals",c);const m=yield o.DoMethodReturnString("WhiteRpt_SaveWindows");return new f(G.CloseAndReload,m)}if(t.includes("AIFlow.Windows")==!0){const o=new M("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("FlowNo",this.RequestVal("FlowNo")),o.AddPara("PageID",this.RequestVal("PageID")),o.AddPara("Vals",c);const p=yield o.DoMethodReturnString("WhiteRpt_SaveWindows");return new f(G.CloseAndReload,p)}const I=this.RequestVal("FlowNo"),l="ND"+Number.parseInt(I)+"Rpt",T=this.RequestVal("PageID"),b=new L(l);if(yield b.RetrieveFromDBSources(),t=="Table2.Group1.Group2.NumField"){const o=this.RequestVal("tb1","Table2.Group1.Group2.NumField"),p="分析:"+this.RequestVal("tb2","Table2.Group1")+","+this.RequestVal("tb2","Table2.Group1.Group2"),m=this.RequestVal("tb1","Table2.Group1")+","+this.RequestVal("tb1","Table2.Group1.Group2");let n=`SELECT ${m} , ${o.split(",").map(e=>"sum("+e+") as "+e).join(",")} FROM  ${b.PTable} WHERE 1=1 GROUP BY ${m} `;n=n.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const s=new P;s.PageID=T,s.Name=p,s.WinDocModel="Table",s.Icon="icon-grid";const i=new L(l);yield i.RetrieveFromDBSources();const r=m.split(",");for(let e=0;e<r.length;e++){const d=r[e];if(d==""||d==null)return;const N=l+"_"+d,S=new W(N);if(yield S.Retrieve(),S.LGType==1){const E="C"+e+"Ens",q="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+S.UIBindKey+"~ ";q.replace("~","'"),s.SetValByKey(E,q);continue}n=n.replaceAll(d+",",d+"T,");const A="C"+e+"Ens";s.SetValByKey(A,` SELECT DISTINCT ${d} as No, ${d}T as Name FROM  ${i.PTable}  WHERE ${d}!='' `)}s.Docs=n;let w=this.RequestVal("tb2","Table2.Group1");w+=","+this.RequestVal("tb2","Table2.Group1.Group2"),w+=","+this.RequestVal("tb2","Table2.Group1.Group2.NumField"),s.Tag1=w,yield s.Insert();const a=g.UrlEn("TS.CCFast.Windows.WinTable",s.No);return new f(G.GoToUrl,a)}if(t=="Table1.Group.NumField"){const o=this.RequestVal("tb1","Table1.Group.NumField"),p="分析:"+this.RequestVal("tb2","Table1.Group.NumField"),m=this.RequestVal("tb1","Table1.Group");let n=`SELECT ${m} , ${o.split(",").map(a=>"sum("+a+") as "+a).join(",")} FROM  ${b.PTable} WHERE 1=1 GROUP BY ${m} `;n=n.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const s=new P;s.PageID=T,s.Name=p,s.WinDocModel="Table",s.Icon="icon-grid";const i=new L(l);yield i.RetrieveFromDBSources();const r=m.split(",");for(let a=0;a<r.length;a++){const e=r[a];if(e==""||e==null)return;const d=l+"_"+e,N=new W(d);if(yield N.Retrieve(),N.LGType==1){const A="C"+a+"Ens",E="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+N.UIBindKey+"~ ";E.replace("~","'"),s.SetValByKey(A,E);continue}n=n.replaceAll(e+",",e+"T,"),n=n.replaceAll(e+",",e+"T,");const S="C"+a+"Ens";s.SetValByKey(S,"SELECT DISTINCT "+e+" as No,"+e+"T as Name FROM "+i.PTable+" WHERE 1=1 AND length("+e+") >1")}s.Docs=n,s.Tag1=this.RequestVal("tb2","Table1.Group")+","+this.RequestVal("tb2","Table1.Group.NumField"),yield s.Insert();const w=g.UrlEn("TS.CCFast.Windows.WinTable",s.No);return new f(G.GoToUrl,w)}if(t=="SelectType.Group.NumField"){const o=this.RequestVal("tb1","SelectType"),p=this.RequestVal("tb1","SelectType.Group.NumField"),m="分析:"+this.RequestVal("tb2","SelectType.Group"),n=this.RequestVal("tb1","SelectType.Group");let s=`SELECT ${n} , ${p.split(",").map(a=>"sum("+a+") as "+a).join(",")} FROM  ${b.PTable} WHERE 1=1 GROUP BY ${n} `;s=s.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const i=new L(l);yield i.RetrieveFromDBSources();const r=new P,w=n.split(",");for(let a=0;a<w.length;a++){const e=w[a];if(e==""||e==null)continue;const d=l+"_"+e,N=new W(d);if(yield N.Retrieve(),N.LGType==1){const A="C"+a+"Ens",E="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+N.UIBindKey+"~ ";E.replace("~","'"),r.SetValByKey(A,E);continue}s=s.replaceAll(e+",",e+"T,");const S="C"+a+"Ens";r.SetValByKey(S,"SELECT DISTINCT "+e+" as No,"+e+"T as Name FROM "+i.PTable+" WHERE 1=1 AND length("+e+") >1")}if(r.Docs=s,o===C.ChartLine||o===C.ChartZZT){r.PageID=T,r.Name=m,r.WinDocModel=o,r.Icon="icon-fire",r.Docs=s,yield r.Insert();const a=g.UrlEn("TS.CCFast.Windows."+o,r.No);return new f(G.GoToUrl,a)}if(o===C.ChartPie){r.PageID=T,r.Name=m,r.WinDocModel=o,r.Icon="icon-fire",r.Docs=s,yield r.Insert();const a=g.UrlEn("TS.CCFast.Windows."+o,r.No);return new f(G.GoToUrl,a)}}if(t=="ChartPie.Group.NumField"){const o=this.RequestVal("tb1","ChartPie.Group.NumField"),p="分析:"+this.RequestVal("tb2","ChartPie.Group"),m=this.RequestVal("tb1","ChartPie.Group");let n=`SELECT ${m} , ${o.split(",").map(a=>"sum("+a+") as "+a).join(",")} FROM  ${b.PTable} WHERE 1=1 GROUP BY ${m} `;n=n.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const s=new L(l);yield s.RetrieveFromDBSources();const i=new P,r=m.split(",");for(let a=0;a<r.length;a++){const e=r[a];if(e==""||e==null)continue;const d=l+"_"+e,N=new W(d);if(yield N.Retrieve(),N.LGType==1){const A="C"+a+"Ens",E="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+N.UIBindKey+"~ ";E.replace("~","'"),i.SetValByKey(A,E);continue}n=n.replaceAll(e+",",e+"T,");const S="C"+a+"Ens";i.SetValByKey(S,"SELECT DISTINCT "+e+" as No,"+e+"T as Name FROM "+s.PTable+" WHERE 1=1 AND length("+e+") >1")}i.Docs=n,i.PageID=T,i.Name=p,i.WinDocModel="ChartPie",i.Icon="icon-fire",i.Docs=n,yield i.Insert();const w=g.UrlEn("TS.CCFast.Windows.ChartPie",i.No);return new f(G.GoToUrl,w)}})}GenerSorts(){return B(this,null,function*(){return this.RefMainEnName==="TS.WF.Template.FlowExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建工作ID后"},{No:"FlowOverBefore",Name:"流程结束前"},{No:"FlowOverAfter",Name:"流程结束后"},{No:"BeforeFlowDel",Name:"流程删除前"},{No:"AfterFlowDel",Name:"流程删除后"}]):this.RefMainEnName==="TS.WF.Template.NodeExt"?Promise.resolve([{No:"WorkArrive",Name:"工作到达"},{No:"SendWhen",Name:"当节点发送前"},{No:"SendSuccess",Name:"节点发送成功时"},{No:"SendError",Name:"节点发送失败时"},{No:"ReturnBefore",Name:"当节点退回前"},{No:"ReturnAfter",Name:"退回后"},{No:"UndoneBefore",Name:"当节点撤销发送前"},{No:"UndoneAfter",Name:"当节点撤销发送后"},{No:"WhenReadWork",Name:"工作打开后"}]):this.RefMainEnName==="TS.Frm.MapFrmFool"?Promise.resolve([{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}]):Promise.resolve([])})}}export{J as GPN_WindowFlow};
