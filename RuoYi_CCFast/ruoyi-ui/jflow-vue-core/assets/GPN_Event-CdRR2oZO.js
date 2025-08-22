var u=Object.defineProperty;var p=(s,o,t)=>o in s?u(s,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[o]=t;var N=(s,o,t)=>p(s,typeof o!="symbol"?o+"":o,t);var l=(s,o,t)=>new Promise((i,a)=>{var m=e=>{try{c(t.next(e))}catch(r){a(r)}},D=e=>{try{c(t.throw(e))}catch(r){a(r)}},c=e=>e.done?i(e.value):Promise.resolve(e.value).then(m,D);c((t=t.apply(s,o)).next())});import{P as v,L as S,H as f,q as F,G as E,k as B,D as d}from"./entry/index-DvfQ_1dU-1755742809327.js";import{SysEvent as h}from"./SysEvent-BkOAzYJl.js";import{Node as x}from"./Node-Dls6-VXJ.js";import"./vue-DIUZ-5Ar.js";import"./antd-DgRu8-Aq.js";import"./EntityNodeID-Da_1N8pu.js";class W extends v{constructor(){super("GPN_Event");N(this,"WebApi",`
  #### 帮助
  - 执行WebApi定义的逻辑业务.
  #### Demo
  - 设置的: http://192.168.10:1000/xx?JinE=@JinE
  - 系统执行的: http://192.168.10:1000/xx?JinE=1001&WrokID=1000&FlowNo=009&NodeID=905&Token=xxxxxx
  - 说明：系统就会自动补充上系统参数. WorkID,FlowNo,NodeID,Token 数据.
  -  如果配置了@+字段名,系统就会自动替换下来.
  #### 返回值约定
  - err@xxxxxx 错误信息，抛出的异常信息.
  - info@xxxxx 执行成功的信息.
  - 其他的信息，系统也会提示出来按照info@计算。
`);N(this,"SFProc",`
  #### 帮助
  - 执行在后台封装好的过程.
`);N(this,"Docs0",`
  #### 帮助
  - 请选择数据库类型的数据源。
  - 在执行内容里填写一个存储过程名称，注意表达式支持变量。如： EXEC YourProName @OID
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/StoreProcedure.png "屏幕截图.png")  
`);N(this,"BuessUnit",`
#### 帮助
- ccbpm提供了一个让后台开发人员使用的代码表达业务逻辑实现的方式,业务单元是其中的一种.
- 定义: 处理一段业务逻辑脚本, 我们称为业务单元,比如:付款,出库. 
- 这个业务模块有通用性,可以被很多流程所调用,我们把它封装为一个业务单元.
- 这个代码块从一个基类上继承下来（BP.Sys.BuessUnitBase）. 按照要求重写方法. 
- 在配置的时候，ccbpm通过基类的反射功能，放入到下拉框，方便流程设计人员进行选择配置.
#### DEMO
- 定义一个子类，如下图:
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/UnitDemo.png "屏幕截图.png")  
- 在BP类里定义一个业务单元类 如下图中的 出库信息初始化 BuessUnitFrmND1407 ，继承自 BP.Sys.BuessUnitBase
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/BuessUnitBase.Java.png "屏幕截图.png")  
- 在后台选择这个类配置到表单事件中。
`);N(this,"Event",`
#### 帮助
- 首先要写一个子类，从指定的基类上集成下来.
- 1. for c# 改基类为：BP.WF.FlowEventBase， 请参考文档尾部的代码模板。
- 2. for java 改基类为: bp.wf.FlowEventBase ， 请参考文档尾部的代码模板。
- 3. 在子类里重写这些事件, 利用这些事件完成您的业务逻辑。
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
`);this.ForEntityClassID="TS.Sys.SysEvent",this.PageTitle="新建事件"}Init(){return l(this,null,function*(){this.AddGroup("A","新建事件"),this.TextSQL("2","数据源模式",this.Docs0,"输入过程名称:","","比如:excec mypro"),this.SelectItemsByList("7","业务单元-BuessUnit",this.BuessUnit,!1,yield this.GenerBuessUnit()),this.SelectItemsByGroupList("9","执行自定义过程",this.SFProc,!1,S.srcDBSrc,S.srcSFProc),this.SelectItemsByList("6","事件类-EventBase",this.BuessUnit,!1,yield this.GenerEventBase()),this.TextBox1_Name("8","执行WebApi",this.WebApi,"请求接口名称","我的WebApi接口","比如:执行付款,修改成删除状态"),this.AddGroup("B","数据源管理"),this.AddFunction("ToUrl","数据源维护ToUrl",this.AdminDBSrc)})}GenerBuessUnit(){return l(this,null,function*(){const i=yield new f("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(i)})}GenerEventBase(){return l(this,null,function*(){const i=yield new f("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionEventBase_Init");return JSON.stringify(i)})}AdminDBSrc(){return l(this,null,function*(){const t=F.UrlSearch("TS.Sys.SFDBSrc");return new E(B.GoToUrl,t)})}Save_TextBox_X(t,i,a,m,D){return l(this,null,function*(){const c=this.RequestVal("RefPKVal"),e=new h;e.FK_DBSrc="无",e.EventSource=1,e.RefPKVal=c,e.EventID=i,e.EventName=yield this.GetSortName(i),this.RefMainEnName.includes("TS.Frm.MapFrmFool")&&(e.EventSource=0),this.RefMainEnName.includes("TS.WF.Template.Frm")&&(e.EventSource=0),this.RefMainEnName.includes("TS.CCBill.FrmDict")&&(e.EventSource=0),this.RefMainEnName.includes("TS.CCBill.FrmEntityNoName")&&(e.EventSource=0),this.RefMainEnName.includes("TS.CCBill.FrmBill")&&(e.EventSource=0),this.RefMainEnName==="TS.WF.Template.NodeExt"&&(e.EventSource=1),this.RefMainEnName==="TS.WF.Template.FlowExt"&&(e.EventSource=2),this.RefMainEnName==="TS.Frm.MapDtlExt"&&(e.EventSource=0),e.EventDoType=t,e.EventDoTypeT=this.GetPageName(t),e.DoDoc=m,e.MyPK=d.GenerGUID();let r="TS.Sys.SysEventDBSrc";if(t=="2"&&(e.FK_DBSrc=a),t=="7"&&(r="TS.Sys.SysEventBuessUnit",e.DoDoc=a,e.FK_DBSrc=m),t=="6"){r="TS.Sys.SysEventEventBase";const n=a.split("@")[0];e.DoDoc=n,e.DoDocT=m,e.EventDoTypeT=m}if(t=="9"&&(r="TS.Sys.SysEventSFProc",e.DoDoc=a,e.DoDocT=m),t=="8"&&(r="TS.Sys.SysEventSFWebApi",e.DoDoc=a,e.Remark=a),e.EventSource==0&&(e.FrmID=this.RefPKVal),e.EventSource==1){const n=new x(this.RefPKVal);yield n.Retrieve(),n.NodeFrmID===""||n.NodeFrmID.lastIndexOf("ND")==0?e.FrmID="ND"+parseInt(n.FK_Flow)+"Rpt":e.FrmID=n.NodeFrmID,e.NodeID=n.NodeID,e.FlowNo=n.FK_Flow,e.RefFlowNo=n.FK_Flow}return e.EventSource==2&&(e.FrmID="ND"+parseInt(this.RefPKVal)+"Rpt",e.FK_Flow=this.RefPKVal,e.RefFlowNo=this.RefPKVal),e.SetPara("EnName",r),yield e.Insert(),new E(B.GoToUrl,F.UrlEn(r,e.MyPK))})}GenerSorts(){return l(this,null,function*(){return this.RefMainEnName==="TS.WF.Template.FlowExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建工作ID后"},{No:"FlowOverBefore",Name:"流程结束前"},{No:"FlowOverAfter",Name:"流程结束后"},{No:"BeforeFlowDel",Name:"流程删除前"},{No:"AfterFlowDel",Name:"流程删除后"}]):this.RefMainEnName==="TS.WF.Template.NodeExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建流程实例时"},{No:"WorkArrive",Name:"工作到达"},{No:"SendWhen",Name:"当节点发送前"},{No:"SendSuccess",Name:"节点发送成功时"},{No:"SendError",Name:"节点发送失败时"},{No:"ReturnBefore",Name:"当节点退回前"},{No:"ReturnAfter",Name:"退回后"},{No:"ReturnThisNode",Name:"退回到当前节点后"},{No:"UndoneBefore",Name:"当节点撤销发送前"},{No:"UndoneAfter",Name:"当节点撤销发送后"},{No:"WhenReadWork",Name:"工作打开后"}]):this.RefMainEnName==="TS.Frm.MapDtlExt"?Promise.resolve([{No:"DtlRowSaveBefore",Name:"从表保存前"},{No:"DtlRowSaveAfter",Name:"从表保存后"},{No:"DtlRowDelBefore",Name:"从表删除前"},{No:"DtlRowDelAfter",Name:"从表删除后"}]):this.RefMainEnName==="TS.CCBill.FrmBill"?Promise.resolve([{No:"OverBefore",Name:"归档前"},{No:"OverAfter",Name:"归档后"},{No:"CheckStart",Name:"启动审核"},{No:"CheckOver",Name:"审核结束后"},{No:"UnSend",Name:"撤销审核"},{No:"Reback",Name:"回滚前"},{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}]):Promise.resolve([{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}])})}}export{W as GPN_Event};
