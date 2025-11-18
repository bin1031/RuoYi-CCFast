var S=Object.defineProperty;var A=(a,n,t)=>n in a?S(a,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[n]=t;var s=(a,n,t)=>A(a,typeof n!="symbol"?n+"":n,t);var o=(a,n,t)=>new Promise((r,N)=>{var h=e=>{try{l(t.next(e))}catch(d){N(d)}},F=e=>{try{l(t.throw(e))}catch(d){N(d)}},l=e=>e.done?r(e.value):Promise.resolve(e.value).then(h,F);l((t=t.apply(a,n)).next())});import{SysEvent as c}from"./SysEvent-DNgdWQr-.js";import{V as E,t as f,G as p,k as B,H as D}from"./entry/index-DY8n7aG7-1763381859104.js";import{Node as u}from"./Node-C1DQI_xo.js";import{b as v}from"./antd-BlWSGu0I.js";import"./vue-D0O2LKXO.js";import"./EntityNodeID-YbvEcpvC.js";class y extends E{constructor(){super("GPN_Event");s(this,"WebApi",`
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
`);s(this,"SFProc",`
  #### 帮助
  - 执行在后台封装好的过程.
`);s(this,"Docs0",`
  #### 帮助
  - 请选择数据库类型的数据源。
  - 在执行内容里填写一个存储过程名称，注意表达式支持变量。如： EXEC YourProName @OID
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/StoreProcedure.png "屏幕截图.png")  
`);s(this,"BuessUnit",`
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
`);s(this,"Event",`
#### 帮助
- 首先要写一个子类，从指定的基类上集成下来.
- 1. for c# 改基类为：BP.WF.FlowEventBase， 请参考文档尾部的代码模板。
- 2. for java 改基类为: bp.wf.FlowEventBase ， 请参考文档尾部的代码模板。
- 3. 在子类里重写这些事件, 利用这些事件完成您的业务逻辑。
`);s(this,"Docs4",`
#### 帮助
- 返回一行数据的json格式的数据源.
- 在执行内容里设置一个http://myserver/Do.aspx?DoType=aaaaa，创建一个Do.aspx 根据DoType 标记这不同的内容处理。
- 如果顺利处理了就返回空，出现异常一定要返回: Error+”异常信息。”
- 处理返回值用: this.Response.Write("Error:"+msg); 方法.
- Ccform 处理的机制是，使用 HttpWebRequest 类静默的执行URL ,然后获取返回的内容。如果检查到前几个字符是Error 就认为是异常ccform 就会抛出异常。
#### 系统参数：
- 您定义的url比如为 /App/DoUrl.aspx?ABC=123 , 系统会在之后增加一些参数，这些参数叫系统参数。实际执行的url为。
- http://yourserver/App/DoUrl.aspx?ABC=123&UserNo=xy&SID=xxxxx&FK_Dept=1010&FK_Unit=10&EntityName=ND101&EntityPK=OID&EntityPKVal=12333& FK_Event=xxxxxx
`);this.ForEntityClassID="TS.Sys.SysEvent",this.PageTitle="新建事件"}Init(){return o(this,null,function*(){if(this.RefMainEnName==="TS.WF.Template.FlowExt"){this.AddGroup("FlowExt","流程事件"),this.AddBlank("FlowOnCreateWorkID","创建工作ID后",this.HelpUn),this.AddBlank("FlowOverBefore","流程结束前",this.HelpUn),this.AddBlank("FlowOverAfter","流程结束后",this.HelpUn),this.AddBlank("BeforeFlowDel","流程删除前",this.HelpUn),this.AddBlank("AfterFlowDel","流程删除后",this.HelpUn);return}if(this.RefMainEnName==="TS.WF.Template.NodeExt"){this.AddGroup("NodeExt","节点事件"),this.AddBlank("WorkArrive","工作到达",this.HelpUn),this.AddBlank("SendWhen","当节点发送前",this.HelpUn),this.AddBlank("SendSuccess","节点发送成功时",this.HelpUn),this.AddBlank("SendError","节点发送失败时",this.HelpUn),this.AddBlank("ReturnAfter","退回后",this.HelpUn),this.AddBlank("ReturnThisNode","退回到当前节点后",this.HelpUn),this.AddBlank("UndoneBefore","当节点撤销发送前",this.HelpUn),this.AddBlank("UndoneAfter","当节点撤销发送后",this.HelpUn),this.AddBlank("WhenReadWork","工作打开后",this.HelpUn);return}if(this.RefMainEnName==="TS.Frm.MapDtlExt"){this.AddGroup("MapDtlExt","从表事件"),this.AddBlank("DtlRowSaveBefore","从表行保存前",this.HelpUn),this.AddBlank("DtlRowSaveAfter","从表行保存后",this.HelpUn),this.AddBlank("DtlRowDelBefore","从表行删除前",this.HelpUn),this.AddBlank("DtlRowDelAfter","从表行删除后",this.HelpUn);return}if(this.RefMainEnName==="TS.Frm.FrmBill"){this.AddGroup("FrmBill","单据事件"),this.AddBlank("OverBefore","归档前",this.HelpUn),this.AddBlank("OverAfter","归档后",this.HelpUn),this.AddBlank("CheckStart","启动审核",this.HelpUn),this.AddBlank("CheckOver","审核结束后",this.HelpUn),this.AddBlank("UnSend","撤销审核",this.HelpUn),this.AddBlank("Reback","回滚前",this.HelpUn),this.AddBlank("FrmLoadBefore","表单载入前",this.HelpUn),this.AddBlank("FrmLoadAfter","节点表单载入后",this.HelpUn),this.AddBlank("SaveBefore","当表单保存前",this.HelpUn),this.AddBlank("SaveAfter","当表单保存后",this.HelpUn),this.AddBlank("DeleteBefore","当表单删除前",this.HelpUn),this.AddBlank("DeleteAfter","当表单删除后",this.HelpUn),this.AddBlank("DtlRowSaveBefore","从表保存前",this.HelpUn);return}this.AddGroup("Frm","表单事件"),this.AddBlank("FrmLoadBefore","表单载入前",this.HelpUn),this.AddBlank("FrmLoadAfter","表单载入后",this.HelpUn),this.AddBlank("SaveBefore","当表单保存前",this.HelpUn),this.AddBlank("SaveAfter","当表单保存后",this.HelpUn),this.AddBlank("DeleteBefore","当表单删除前",this.HelpUn),this.AddBlank("DeleteAfter","当表单删除后",this.HelpUn)})}GenerDBSrc(){return o(this,null,function*(){const t=f.UrlSearch("TS.Sys.SFDBSrc");return new p(B.GoToUrl,t)})}GenerBuessUnit(){return o(this,null,function*(){const r=yield new D("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(r)})}GenerEventBase(){return o(this,null,function*(){const r=yield new D("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionEventBase_Init");return JSON.stringify(r)})}AdminDBSrc(){return o(this,null,function*(){const t=f.UrlSearch("TS.Sys.SFDBSrc");return new p(B.GoToUrl,t)})}Save_TextBox_X(t,r,N,h,F){return o(this,null,function*(){const l=this.RequestVal("RefPKVal"),e=new c;if(e.FK_DBSrc="无",e.EventSource=1,e.RefPKVal=l,e.EventID=r,e.EventName=yield this.GetSortName(r),e.EventDoTypeT=yield this.GetSortName(r),this.RefMainEnName.includes("TS.Frm.MapFrmFool")&&(e.EventSource=0),this.RefMainEnName.includes("TS.WF.Template.Frm")&&(e.EventSource=0),this.RefMainEnName.includes("TS.CCBill.FrmDict")&&(e.EventSource=0),this.RefMainEnName.includes("TS.CCBill.FrmEntityNoName")&&(e.EventSource=0),this.RefMainEnName.includes("TS.CCBill.FrmBill")&&(e.EventSource=0),this.RefMainEnName==="TS.WF.Template.NodeExt"&&(e.EventSource=1),this.RefMainEnName==="TS.WF.Template.FlowExt"&&(e.EventSource=2),this.RefMainEnName==="TS.Frm.MapDtlExt"&&(e.EventSource=0),e.EventDoType=t,e.EventName=this.GetPageName(t),e.DoDoc=h,e.EventSource==0&&(e.FrmID=this.RefPKVal),e.EventSource==1){const i=new u(this.RefPKVal);yield i.Retrieve(),i.NodeFrmID===""||i.NodeFrmID.lastIndexOf("ND")==0?e.FrmID="ND"+parseInt(i.FK_Flow)+"Rpt":e.FrmID=i.NodeFrmID,e.NodeID=i.NodeID,e.FlowNo=i.FK_Flow,e.RefFlowNo=i.FK_Flow}e.EventSource==2&&(e.FrmID="ND"+parseInt(this.RefPKVal)+"Rpt",e.FK_Flow=this.RefPKVal,e.RefFlowNo=this.RefPKVal);const d="TS.Sys.SysEvent";e.EventID=t,e.EventName=this.GetPageName(t);let m="xx";if(e.EventSource==0&&(m=e.FrmID+"_"+t),e.EventSource==1&&(m=e.NodeID+"_"+t),e.EventSource==2&&(m=e.FlowNo+"_"+t),e.MyPK=m,(yield e.RetrieveFromDBSources())==0)return yield e.Insert(),new p(B.GoToUrl,f.UrlEn(d,e.MyPK));v.info("该事件已经存在，不需要重复添加.")})}GenerSorts(){return o(this,null,function*(){return[]})}MyGenerSorts(){return o(this,null,function*(){return this.RefMainEnName==="TS.WF.Template.FlowExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建工作ID后"},{No:"FlowOverBefore",Name:"流程结束前"},{No:"FlowOverAfter",Name:"流程结束后"},{No:"BeforeFlowDel",Name:"流程删除前"},{No:"AfterFlowDel",Name:"流程删除后"}]):this.RefMainEnName==="TS.WF.Template.NodeExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建流程实例时"},{No:"WorkArrive",Name:"工作到达"},{No:"SendWhen",Name:"当节点发送前"},{No:"SendSuccess",Name:"节点发送成功时"},{No:"SendError",Name:"节点发送失败时"},{No:"ReturnBefore",Name:"当节点退回前"},{No:"ReturnAfter",Name:"退回后"},{No:"ReturnThisNode",Name:"退回到当前节点后"},{No:"UndoneBefore",Name:"当节点撤销发送前"},{No:"UndoneAfter",Name:"当节点撤销发送后"},{No:"WhenReadWork",Name:"工作打开后"}]):this.RefMainEnName==="TS.Frm.MapDtlExt"?Promise.resolve([{No:"DtlRowSaveBefore",Name:"从表保存前"},{No:"DtlRowSaveAfter",Name:"从表保存后"},{No:"DtlRowDelBefore",Name:"从表删除前"},{No:"DtlRowDelAfter",Name:"从表删除后"}]):this.RefMainEnName==="TS.CCBill.FrmBill"?Promise.resolve([{No:"OverBefore",Name:"归档前"},{No:"OverAfter",Name:"归档后"},{No:"CheckStart",Name:"启动审核"},{No:"CheckOver",Name:"审核结束后"},{No:"UnSend",Name:"撤销审核"},{No:"Reback",Name:"回滚前"},{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}]):Promise.resolve([{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}])})}}export{y as GPN_Event};
