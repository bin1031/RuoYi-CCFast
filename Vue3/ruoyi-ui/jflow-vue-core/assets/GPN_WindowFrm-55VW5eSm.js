var g=Object.defineProperty;var U=(b,E,r)=>E in b?g(b,E,{enumerable:!0,configurable:!0,writable:!0,value:r}):b[E]=r;var d=(b,E,r)=>U(b,typeof E!="symbol"?E+"":E,r);var B=(b,E,r)=>new Promise((N,D)=>{var C=n=>{try{l(r.next(n))}catch(T){D(T)}},I=n=>{try{l(r.throw(n))}catch(T){D(T)}},l=n=>n.done?N(n.value):Promise.resolve(n.value).then(C,I);l((r=r.apply(b,E)).next())});import{WinDocModel as f}from"./WinDocModel-zZJesMX6.js";import{WindowTemplate as G}from"./WindowTemplate-4A5JToZg.js";import{P as v,G as L,l as w}from"./entry/index-UPvV1eud-1744855712139.js";import{MapAttr as M}from"./MapAttr-CqupD4Td.js";import{MapData as A}from"./MapData-B1KZs4To.js";import{GloComm as W}from"./GloComm-C0mZ-cog.js";import"./vue-DEq9IAYv.js";import"./antd-CuKVyN6-.js";import"./Events-D9tOL1Ad.js";import"./EnumLab-CsLi93T0.js";import"./FrmTrack-D07gdNul.js";import"./DBAccess-C4BVhNyY.js";import"./SFTable-BAPQE70w.js";import"./SFDBSrc-BXTNwHWr.js";import"./SFPara-De14j-ew.js";import"./SFColumn-BQ49BbaL.js";import"./DataBankBase-CesfW9TG.js";import"./GloDBSrcHelper-CD3_17zK.js";class ae extends v{constructor(){super("GPN_WindowFrm");d(this,"Table1",`
  #### 帮助 -2维表格 
  - 样式
  - ![输入图片说明](./resource/CCBill/RptTabl1.png "1维度表格")  
`);d(this,"Table2",`
#### 帮助 -2维表格 
- 样式
- ![输入图片说明](./resource/CCBill/RptTabl2.png "1维度表格")  
`);d(this,"Table3",`
#### 帮助 -2维表格 
- 样式
- ![输入图片说明](./resource/CCBill/RptTabl3.png "1维度表格")  
`);d(this,"SFProc",`
  #### 帮助
  - 执行定义的过程.
  - 系统将把表单数据主表从表，都会写入到接口里面去.
`);d(this,"Docs0",`
  #### 帮助
  - 在执行内容里填写一个存储过程名称，注意表达式支持变量。如： EXEC YourProName @OID
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/StoreProcedure.png "屏幕截图.png")  
`);d(this,"BuessUnit",`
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
`);d(this,"Docs4",`
#### 帮助
- 返回一行数据的json格式的数据源.
- 在执行内容里设置一个http://myserver/Do.aspx?DoType=aaaaa，创建一个Do.aspx 根据DoType 标记这不同的内容处理。
- 如果顺利处理了就返回空，出现异常一定要返回: Error+”异常信息。”
- 处理返回值用: this.Response.Write("Error:"+msg); 方法.
- Ccform 处理的机制是，使用 HttpWebRequest 类静默的执行URL ,然后获取返回的内容。如果检查到前几个字符是Error 就认为是异常ccform 就会抛出异常。
#### 系统参数：
- 您定义的url比如为 /App/DoUrl.aspx?ABC=123 , 系统会在之后增加一些参数，这些参数叫系统参数。实际执行的url为。
- http://yourserver/App/DoUrl.aspx?ABC=123&UserNo=xy&SID=xxxxx&FK_Dept=1010&FK_Unit=10&EntityName=ND101&EntityPK=OID&EntityPKVal=12333& FK_Event=xxxxxx
`);this.PageTitle="表单(实体&单据)向导"}Init(){return B(this,null,function*(){this.AddGroup("A","新建窗体"),this.SelectItemsByList("SelectType","图表分析",this.BuessUnit,!1,this.selectChartType());const r=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE MyDataType IN (2,3,5,8) 
    AND LGType=0 AND FK_MapData='${this.RequestVal("FrmID")}'
     AND KeyOfEn NOT IN ('OID','FID','PWorkID','BillState','WFState','WFSta')
     UNION
     SELECT 'MyCountNum' as No, '条数' as Name FROM WF_Emp WHERE No='admin' 
     `,N=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE MyDataType IN (2,1) 
     AND UIContralType in (1,3) AND FK_MapData='${this.RequestVal("FrmID")}' `;this.SelectItemsByList("SelectType.Group","分析内容",this.BuessUnit,!1,N),this.SelectItemsByList("SelectType.Group.NumField","分析数据",this.BuessUnit,!0,r),this.AddBlank("ChartPie","饼状图",this.BuessUnit),this.SelectItemsByList("ChartPie.Group","分析内容",this.BuessUnit,!1,N),this.SelectItemsByList("ChartPie.Group.NumField","分析数据",this.BuessUnit,!1,r),this.AddBlank("Table1","1维表格",this.Table1),this.SelectItemsByList("Table1.Group","分析内容",this.Table1,!1,N),this.SelectItemsByList("Table1.Group.NumField","分析数据",this.Table1,!0,r),this.AddBlank("Table2","二维表格",this.Table2),this.SelectItemsByList("Table1.Group","分析内容",this.Table2,!1,N),this.SelectItemsByList("Table1.Group.NumField","分析数据",this.Table2,!0,r),this.AddBlank("Table3","三维表格",this.Table3),this.SelectItemsByList("Table3.Group1","分析内容维度1",this.Table3,!1,N),this.SelectItemsByList("Table3.Group1.Group2","分析内容维度2",this.Table3,!1,N),this.SelectItemsByList("Table3.Group1.Group2.NumField","分析数据",this.Table3,!1,r),this.AddGroup("B","内置分析(开发中)"),this.AddBlank("Num0","总数",this.HelpTodo),this.AddBlank("Num1","归档数",this.HelpTodo),this.AddBlank("Num2","编辑数",this.HelpTodo),this.AddBlank("FrmTrack","轨迹动态",this.HelpTodo)})}selectChartType(){return JSON.stringify([{No:f.ChartLine,Name:"折线图"},{No:f.ChartZZT,Name:"柱状图"}])}GenerEn(r,N,D){return B(this,null,function*(){const C=new G,I=r.split(",");for(let l=0;l<I.length;l++){const n=I[l];if(n==""||n==null)continue;const T=N+"_"+n,u=new M(T);if(yield u.Retrieve(),u.LGType==1){const F="C"+l+"Ens",m="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+u.UIBindKey+"~ ";m.replace("~","'"),C.SetValByKey(F,m);continue}D=D.replaceAll(n+",",n+"T,")}return C.Docs=D,C})}Save_TextBox_X(r,N,D,C,I){return B(this,null,function*(){const l=this.RequestVal("FrmID"),n=this.RequestVal("PageID"),T=new A(l);if(yield T.RetrieveFromDBSources(),r=="Table2.Group1.Group2.NumField"){const u=this.RequestVal("tb1","Table2.Group1.Group2.NumField"),F="分析:"+this.RequestVal("tb2","Table2.Group1")+","+this.RequestVal("tb2","Table2.Group1.Group2"),m=this.RequestVal("tb1","Table2.Group1")+","+this.RequestVal("tb1","Table2.Group1.Group2");let o=`SELECT ${m} , ${u.split(",").map(e=>"sum("+e+") as "+e).join(",")} FROM  ${T.PTable} WHERE 1=1 GROUP BY ${m} `;o=o.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const t=new G;t.PageID=n,t.Name=F,t.WinDocModel="Table",t.Icon="icon-grid";const i=new A(l);yield i.RetrieveFromDBSources();const a=m.split(",");for(let e=0;e<a.length;e++){const c=a[e];if(c==""||c==null)return;const p=l+"_"+c,S=new M(p);if(yield S.Retrieve(),S.LGType==1){const h="C"+e+"Ens",P="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+S.UIBindKey+"~ ";P.replace("~","'"),t.SetValByKey(h,P);continue}o=o.replaceAll(c+",",c+"T,");const R="C"+e+"Ens";t.SetValByKey(R,` SELECT DISTINCT ${c} as No, ${c}T as Name FROM  ${i.PTable}  WHERE ${c}!='' `)}t.Docs=o;let y=this.RequestVal("tb2","Table2.Group1");y+=","+this.RequestVal("tb2","Table2.Group1.Group2"),y+=","+this.RequestVal("tb2","Table2.Group1.Group2.NumField"),t.Tag1=y,yield t.Insert();const s=W.UrlEn("TS.CCFast.Windows.WinTable",t.No);return new L(w.GoToUrl,s)}if(r=="Table1.Group.NumField"){const u=this.RequestVal("tb1","Table1.Group.NumField"),F="分析:"+this.RequestVal("tb2","Table1.Group.NumField"),m=this.RequestVal("tb1","Table1.Group");let o=`SELECT ${m} , ${u.split(",").map(s=>"sum("+s+") as "+s).join(",")} FROM  ${T.PTable} WHERE 1=1 GROUP BY ${m} `;o=o.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const t=new G;t.PageID=n,t.Name=F,t.WinDocModel="Table",t.Icon="icon-grid";const i=new A(l);yield i.RetrieveFromDBSources();const a=m.split(",");for(let s=0;s<a.length;s++){const e=a[s];if(e==""||e==null)return;const c=l+"_"+e,p=new M(c);if(yield p.Retrieve(),p.LGType==1){const R="C"+s+"Ens",h="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+p.UIBindKey+"~ ";h.replace("~","'"),t.SetValByKey(R,h);continue}o=o.replaceAll(e+",",e+"T,"),o=o.replaceAll(e+",",e+"T,");const S="C"+s+"Ens";t.SetValByKey(S,"SELECT DISTINCT "+e+" as No,"+e+"T as Name FROM "+i.PTable+" WHERE 1=1 AND length("+e+") >1")}t.Docs=o,t.Tag1=this.RequestVal("tb2","Table1.Group")+","+this.RequestVal("tb2","Table1.Group.NumField"),yield t.Insert();const y=W.UrlEn("TS.CCFast.Windows.WinTable",t.No);return new L(w.GoToUrl,y)}if(r=="SelectType.Group.NumField"){const u=this.RequestVal("tb1","SelectType"),F=this.RequestVal("tb1","SelectType.Group.NumField"),m="分析:"+this.RequestVal("tb2","SelectType.Group"),o=this.RequestVal("tb1","SelectType.Group");let t=`SELECT ${o} , ${F.split(",").map(s=>"sum("+s+") as "+s).join(",")} FROM  ${T.PTable} WHERE 1=1 GROUP BY ${o} `;t=t.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const i=new A(l);yield i.RetrieveFromDBSources();const a=new G,y=o.split(",");for(let s=0;s<y.length;s++){const e=y[s];if(e==""||e==null)continue;const c=l+"_"+e,p=new M(c);if(yield p.Retrieve(),p.LGType==1){const R="C"+s+"Ens",h="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+p.UIBindKey+"~ ";h.replace("~","'"),a.SetValByKey(R,h);continue}t=t.replaceAll(e+",",e+"T,");const S="C"+s+"Ens";a.SetValByKey(S,"SELECT DISTINCT "+e+" as No,"+e+"T as Name FROM "+i.PTable+" WHERE 1=1 AND length("+e+") >1")}if(a.Docs=t,u===f.ChartLine||u===f.ChartZZT){a.PageID=n,a.Name=m,a.WinDocModel=u,a.Icon="icon-fire",a.Docs=t,yield a.Insert();const s=W.UrlEn("TS.CCFast.Windows."+u,a.No);return new L(w.GoToUrl,s)}if(u===f.ChartPie){a.PageID=n,a.Name=m,a.WinDocModel=u,a.Icon="icon-fire",a.Docs=t,yield a.Insert();const s=W.UrlEn("TS.CCFast.Windows."+u,a.No);return new L(w.GoToUrl,s)}}if(r=="ChartPie.Group.NumField"){const u=this.RequestVal("tb1","ChartPie.Group.NumField"),F="分析:"+this.RequestVal("tb2","ChartPie.Group"),m=this.RequestVal("tb1","ChartPie.Group");let o=`SELECT ${m} , ${u.split(",").map(s=>"sum("+s+") as "+s).join(",")} FROM  ${T.PTable} WHERE 1=1 GROUP BY ${m} `;o=o.replace("sum(MyCountNum) as MyCountNum","count(*) as MyNum");const t=new A(l);yield t.RetrieveFromDBSources();const i=new G,a=m.split(",");for(let s=0;s<a.length;s++){const e=a[s];if(e==""||e==null)continue;const c=l+"_"+e,p=new M(c);if(yield p.Retrieve(),p.LGType==1){const R="C"+s+"Ens",h="SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey= ~"+p.UIBindKey+"~ ";h.replace("~","'"),i.SetValByKey(R,h);continue}o=o.replaceAll(e+",",e+"T,");const S="C"+s+"Ens";i.SetValByKey(S,"SELECT DISTINCT "+e+" as No,"+e+"T as Name FROM "+t.PTable+" WHERE 1=1 AND length("+e+") >1")}i.Docs=o,i.PageID=n,i.Name=F,i.WinDocModel="ChartPie",i.Icon="icon-fire",i.Docs=o,yield i.Insert();const y=W.UrlEn("TS.CCFast.Windows.ChartPie",i.No);return new L(w.GoToUrl,y)}})}GenerSorts(){return B(this,null,function*(){return this.RefMainEnName==="TS.WF.Template.FlowExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建工作ID后"},{No:"FlowOverBefore",Name:"流程结束前"},{No:"FlowOverAfter",Name:"流程结束后"},{No:"BeforeFlowDel",Name:"流程删除前"},{No:"AfterFlowDel",Name:"流程删除后"}]):this.RefMainEnName==="TS.WF.Template.NodeExt"?Promise.resolve([{No:"WorkArrive",Name:"工作到达"},{No:"SendWhen",Name:"当节点发送前"},{No:"SendSuccess",Name:"节点发送成功时"},{No:"SendError",Name:"节点发送失败时"},{No:"ReturnBefore",Name:"当节点退回前"},{No:"ReturnAfter",Name:"退回后"},{No:"UndoneBefore",Name:"当节点撤销发送前"},{No:"UndoneAfter",Name:"当节点撤销发送后"},{No:"WhenReadWork",Name:"工作打开后"}]):this.RefMainEnName==="TS.Frm.MapFrmFool"?Promise.resolve([{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}]):Promise.resolve([])})}}export{ae as GPN_WindowFrm};
