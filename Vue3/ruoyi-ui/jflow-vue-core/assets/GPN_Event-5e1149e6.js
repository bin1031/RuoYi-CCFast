var u=Object.defineProperty;var E=(s,o,t)=>o in s?u(s,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[o]=t;var N=(s,o,t)=>(E(s,typeof o!="symbol"?o+"":o,t),t);var i=(s,o,t)=>new Promise((a,m)=>{var c=e=>{try{F(t.next(e))}catch(n){m(n)}},D=e=>{try{F(t.throw(e))}catch(n){m(n)}},F=e=>e.done?a(e.value):Promise.resolve(e.value).then(c,D);F((t=t.apply(s,o)).next())});import{SysEvent as v}from"./SysEvent-a3d35760.js";import{fc as h,eZ as l,ad as S,d8 as B,H as p}from"./index-68beeb37.js";import{GloComm as d}from"./GloComm-98065291.js";import{Node as f}from"./Node-f6973868.js";import"./FrmTrack-e5ed3376.js";import"./EntityNodeID-63d9a7e3.js";class w extends h{constructor(){super("GPN_Event");N(this,"WebApi",`
  #### 帮助
  - 执行定义的过程.
  - 系统将把表单数据主表从表，都会写入到接口里面去.
`);N(this,"SFProcedure",`
  #### 帮助
  - 执行定义的过程.
  - 系统将把表单数据主表从表，都会写入到接口里面去.
`);N(this,"Docs0",`
  #### 帮助
  - 在执行内容里填写一个存储过程名称，注意表达式支持变量。如： EXEC YourProName @OID
  #### 运行图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/StoreProcedure.png "屏幕截图.png")  
`);N(this,"BuessUnit",`
#### 帮助
- ccbpm提供了一个让后台开发人员使用的代码表达业务逻辑实现的方式,业务单元是其中的一种.
- 定义: 处理一段业务逻辑脚本, 我们称为业务单元,比如:付款,出库. 
- 这个业务模块有通用性,可以被很多流程所调用,我们把它封装为一个业务单元.
- 这个代码块从一个基类上继承下来（BP.Sys.BuessUnitBase）. 按照要求重写方法. 
- 在配置的时候，ccbpm通过基类的反射功能，放入到下拉框，方便流程设计人员进行选择配置.
#### DEMO.
- 定义一个子类，如下图:
![输入图片说明](/resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/UnitDemo.png "屏幕截图.png")  
- 在BP类里定义一个业务单元类 如下图中的 出库信息初始化 BuessUnitFrmND1407 ，继承自 BP.Sys.BuessUnitBase
![输入图片说明](/resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/BuessUnitBase.Java.png "屏幕截图.png")  
- 在后台选择这个类配置到表单事件中。

#### 配置图例
![输入图片说明](/resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Event.png "屏幕截图.png")  
#### 配置图例
![输入图片说明](/resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Event1.png "屏幕截图.png")  
#### 事件存储
 所有的事件配置信息都存储在Sys_FrmEvent表里。
![输入图片说明](/resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Eventcc.png "屏幕截图.png")  
`);N(this,"Docs4",`
#### 帮助
- 返回一行数据的json格式的数据源.
- 在执行内容里设置一个http://myserver/Do.aspx?DoType=aaaaa，创建一个Do.aspx 根据DoType 标记这不同的内容处理。
- 如果顺利处理了就返回空，出现异常一定要返回: Error+”异常信息。”
- 处理返回值用: this.Response.Write("Error:"+msg); 方法.
- Ccform 处理的机制是，使用 HttpWebRequest 类静默的执行URL ,然后获取返回的内容。如果检查到前几个字符是Error 就认为是异常ccform 就会抛出异常。
#### 系统参数：
- 您定义的url比如为 /App/DoUrl.aspx?ABC=123 , 系统会在之后增加一些参数，这些参数叫系统参数。实际执行的url为。
- http://yourserver/App/DoUrl.aspx?ABC=123&UserNo=xy&SID=xxxxx&FK_Dept=1010&FK_Unit=10&EntityName=ND101&EntityPK=OID&EntityPKVal=12333& FK_Event=xxxxxx
`);this.ForEntityClassID="TS.Sys.SysEvent",this.PageTitle="新建事件"}Init(){return i(this,null,function*(){this.AddGroup("A","新建事件"),this.TextSQL("SFDBSrc","数据源模式",this.Docs0,"输入过程名称:","","比如:excec mypro"),this.SelectItemsByList("7","业务单元-BuessUnit",this.BuessUnit,!1,yield this.GenerBuessUnit()),this.SelectItemsByList("9","执行自定义过程",this.SFProcedure,!1,"SELECT No,Name FROM Sys_SFProcedure "),this.SelectItemsByList("6","事件类-EventBase",this.BuessUnit,!1,yield this.GenerEventBase()),this.TextBox1_Name("8","执行WebApi",this.WebApi,"请输入url","http://"),this.AddGroup("B","数据源管理"),this.AddFunction("ToUrl","数据源维护ToUrl",this.AdminDBSrc)})}GenerBuessUnit(){return i(this,null,function*(){const a=yield new p("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(a)})}GenerEventBase(){return i(this,null,function*(){const a=yield new p("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(a)})}AdminDBSrc(){return i(this,null,function*(){const t=d.UrlSearch("TS.Sys.SFDBSrc");return new l(S.GoToUrl,t)})}Save_TextBox_X(t,a,m,c,D){return i(this,null,function*(){const F=this.RequestVal("RefPKVal"),e=new v;e.EventSource=1,e.RefPKVal=F,e.EventID=a,e.EventName=yield this.GetSortName(a),this.RefMainEnName==="Frm"&&(e.EventSource=0),this.RefMainEnName==="TS.WF.Template.NodeExt"&&(e.EventSource=1),this.RefMainEnName==="TS.WF.Template.FlowExt"&&(e.EventSource=2),e.EventDoType=t,e.EventDoTypeT=this.GetPageName(t),e.DoDoc=c,e.MyPK=B.GenerGUID();let n="TS.Sys.SysEvent";if(t=="7"&&(n="TS.Sys.SysEventBuessUnit",e.DoDoc=c,e.FK_DBSrc=m),t=="9"){if(n="TS.Sys.SysEventSFProcedure",e.DoDoc=m,e.DoDocT=c,e.EventSource==0&&(e.FrmID=this.RefPKVal),e.EventSource==1){const r=new f(e.RefPKVal);yield r.Retrieve(),r.NodeFrmID===""||r.NodeFrmID.lastIndexOf("ND")==0?e.FrmID="ND"+parseInt(r.FK_Flow)+"Rpt":e.FrmID=r.NodeFrmID}e.EventSource==2&&(e.FrmID="ND"+parseInt(this.RefPKVal)+"Rpt")}if(t=="8"){if(n="TS.Sys.SysEventSFWebApi",e.DoDoc=m,e.EventSource==0&&(e.FrmID=this.RefPKVal),e.EventSource==1){const r=new f(e.RefPKVal);yield r.Retrieve(),r.NodeFrmID===""||r.NodeFrmID.lastIndexOf("ND")==0?e.FrmID="ND"+parseInt(r.FK_Flow)+"Rpt":e.FrmID=r.NodeFrmID,e.FK_Node=r.NodeID,e.FK_Flow=r.FK_Flow}e.EventSource==2&&(e.FrmID="ND"+parseInt(this.RefPKVal)+"Rpt",e.FK_Flow=this.RefPKVal)}return e.SetPara("EnName",n),yield e.Insert(),new l(S.GoToUrl,d.UrlEn(n,e.MyPK))})}GenerSorts(){return i(this,null,function*(){return this.RefMainEnName==="TS.WF.Template.FlowExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建工作ID后"},{No:"FlowOverBefore",Name:"流程结束前"},{No:"FlowOverAfter",Name:"流程结束后"},{No:"BeforeFlowDel",Name:"流程删除前"},{No:"AfterFlowDel",Name:"流程删除后"}]):this.RefMainEnName==="TS.WF.Template.NodeExt"?Promise.resolve([{No:"WorkArrive",Name:"工作到达"},{No:"SendWhen",Name:"当节点发送前"},{No:"SendSuccess",Name:"节点发送成功时"},{No:"SendError",Name:"节点发送失败时"},{No:"ReturnBefore",Name:"当节点退回前"},{No:"ReturnAfter",Name:"退回后"},{No:"UndoneBefore",Name:"当节点撤销发送前"},{No:"UndoneAfter",Name:"当节点撤销发送后"},{No:"WhenReadWork",Name:"工作打开后"}]):this.RefMainEnName==="TS.Frm.MapFrmFool"?Promise.resolve([{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}]):Promise.resolve([])})}}export{w as GPN_Event};
