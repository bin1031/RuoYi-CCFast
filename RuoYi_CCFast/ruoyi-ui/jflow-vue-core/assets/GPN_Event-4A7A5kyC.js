var F=Object.defineProperty;var S=(a,n,t)=>n in a?F(a,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[n]=t;var r=(a,n,t)=>S(a,typeof n!="symbol"?n+"":n,t);var l=(a,n,t)=>new Promise((i,d)=>{var h=e=>{try{o(t.next(e))}catch(f){d(f)}},D=e=>{try{o(t.throw(e))}catch(f){d(f)}},o=e=>e.done?i(e.value):Promise.resolve(e.value).then(h,D);o((t=t.apply(a,n)).next())});import{SysEvent as _}from"./SysEvent-BQ5C-aip.js";import{X as v,r as B,G as p,k as N,H as A}from"./entry/index-D1KiW6Ye-1772173619516.js";import{N as c}from"./BtnLab-B_NsLuN3.js";import{b as H}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./EntityNodeID-BY6_fOZc.js";class T extends v{constructor(){super("GPN_Event");r(this,"WebApi",`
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
`);r(this,"SFProc",`
  #### 帮助
  - 执行在后台封装好的过程.
`);r(this,"Docs0",`
  #### 帮助
  - 请选择数据库类型的数据源。
  - 在执行内容里填写一个存储过程名称，注意表达式支持变量。如： EXEC YourProName @OID
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/StoreProcedure.png "屏幕截图.png")  
`);r(this,"BuessUnit",`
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
`);r(this,"Event",`
#### 帮助
- 首先要写一个子类，从指定的基类上集成下来.
- 1. for c# 改基类为：BP.WF.FlowEventBase， 请参考文档尾部的代码模板。
- 2. for java 改基类为: bp.wf.FlowEventBase ， 请参考文档尾部的代码模板。
- 3. 在子类里重写这些事件, 利用这些事件完成您的业务逻辑。
`);r(this,"Docs4",`
#### 帮助
- 返回一行数据的json格式的数据源.
- 在执行内容里设置一个http://myserver/Do.aspx?DoType=aaaaa，创建一个Do.aspx 根据DoType 标记这不同的内容处理。
- 如果顺利处理了就返回空，出现异常一定要返回: Error+”异常信息。”
- 处理返回值用: this.Response.Write("Error:"+msg); 方法.
- Ccform 处理的机制是，使用 HttpWebRequest 类静默的执行URL ,然后获取返回的内容。如果检查到前几个字符是Error 就认为是异常ccform 就会抛出异常。
#### 系统参数：
- 您定义的url比如为 /App/DoUrl.aspx?ABC=123 , 系统会在之后增加一些参数，这些参数叫系统参数。实际执行的url为。
- http://yourserver/App/DoUrl.aspx?ABC=123&UserNo=xy&SID=xxxxx&FK_Dept=1010&FK_Unit=10&EntityName=ND101&EntityPK=OID&EntityPKVal=12333& FK_Event=xxxxxx
`);r(this,"FlowOnCreateWorkID_Help",`
#### 创建工作ID后
- **功能说明**: 在流程创建工作ID后触发的事件
- **触发时机**: 流程实例创建时，WorkID生成后
- **适用场景**: 需要在流程创建时执行初始化操作
`);r(this,"FlowOverBefore_Help",`
#### 流程结束前
- **功能说明**: 在流程结束前触发的事件
- **触发时机**: 流程即将结束，但还未完全结束
- **适用场景**: 需要在流程结束前执行清理或验证操作
`);r(this,"FlowOverAfter_Help",`
#### 流程结束后
- **功能说明**: 在流程结束后触发的事件
- **触发时机**: 流程完全结束后
- **适用场景**: 需要在流程结束后执行后续处理，如发送通知、更新数据等
`);r(this,"BeforeFlowDel_Help",`
#### 流程删除前
- **功能说明**: 在流程删除前触发的事件
- **触发时机**: 流程即将被删除
- **适用场景**: 需要在流程删除前执行清理操作
`);r(this,"AfterFlowDel_Help",`
#### 流程删除后
- **功能说明**: 在流程删除后触发的事件
- **触发时机**: 流程删除完成后
- **适用场景**: 需要在流程删除后执行后续处理
`);r(this,"WorkArrive_Help",`
#### 工作到达
- **功能说明**: 当工作到达节点时触发的事件
- **触发时机**: 工作流转到当前节点时
- **适用场景**: 需要在工作到达时执行初始化操作，如发送通知、自动处理等
`);r(this,"SendWhen_Help",`
#### 当节点发送前
- **功能说明**: 在节点发送工作前触发的事件
- **触发时机**: 用户点击发送按钮，但还未真正发送
- **适用场景**: 需要在发送前进行验证、数据检查等操作
`);r(this,"SendSuccess_Help",`
#### 节点发送成功时
- **功能说明**: 在节点发送成功时触发的事件
- **触发时机**: 工作成功发送到下一节点后
- **适用场景**: 需要在发送成功后执行后续处理，如记录日志、发送通知等
`);r(this,"SendError_Help",`
#### 节点发送失败时
- **功能说明**: 在节点发送失败时触发的事件
- **触发时机**: 工作发送失败时
- **适用场景**: 需要在发送失败时执行错误处理，如记录错误、发送告警等
`);r(this,"ReturnAfter_Help",`
#### 退回后
- **功能说明**: 在工作被退回后触发的事件
- **触发时机**: 工作被退回完成后
- **适用场景**: 需要在退回后执行处理，如通知发起人、更新状态等
`);r(this,"ReturnThisNode_Help",`
#### 退回到当前节点后
- **功能说明**: 在工作被退回到当前节点后触发的事件
- **触发时机**: 工作被退回到当前节点后
- **适用场景**: 需要在退回到当前节点后执行处理
`);r(this,"UndoneBefore_Help",`
#### 当节点撤销发送前
- **功能说明**: 在节点撤销发送前触发的事件
- **触发时机**: 用户点击撤销按钮，但还未真正撤销
- **适用场景**: 需要在撤销前进行验证或提示
`);r(this,"UndoneAfter_Help",`
#### 当节点撤销发送后
- **功能说明**: 在节点撤销发送后触发的事件
- **触发时机**: 工作撤销发送完成后
- **适用场景**: 需要在撤销后执行处理，如恢复数据、发送通知等
`);r(this,"WhenReadWork_Help",`
#### 工作打开后
- **功能说明**: 在工作被打开后触发的事件
- **触发时机**: 用户打开工作查看时
- **适用场景**: 需要在打开工作时执行处理，如记录查看日志、更新状态等
`);r(this,"DtlRowSaveBefore_Help",`
#### 从表行保存前
- **功能说明**: 在从表行保存前触发的事件
- **触发时机**: 用户保存从表行数据，但还未真正保存
- **适用场景**: 需要在保存前进行数据验证、计算等操作
`);r(this,"DtlRowSaveAfter_Help",`
#### 从表行保存后
- **功能说明**: 在从表行保存后触发的事件
- **触发时机**: 从表行数据保存完成后
- **适用场景**: 需要在保存后执行处理，如更新关联数据、发送通知等
`);r(this,"DtlRowDelBefore_Help",`
#### 从表行删除前
- **功能说明**: 在从表行删除前触发的事件
- **触发时机**: 用户删除从表行，但还未真正删除
- **适用场景**: 需要在删除前进行验证或提示
`);r(this,"DtlRowDelAfter_Help",`
#### 从表行删除后
- **功能说明**: 在从表行删除后触发的事件
- **触发时机**: 从表行删除完成后
- **适用场景**: 需要在删除后执行处理，如清理关联数据等
`);r(this,"OverBefore_Help",`
#### 归档前
- **功能说明**: 在单据归档前触发的事件
- **触发时机**: 单据即将归档，但还未完全归档
- **适用场景**: 需要在归档前进行验证或处理
`);r(this,"OverAfter_Help",`
#### 归档后
- **功能说明**: 在单据归档后触发的事件
- **触发时机**: 单据归档完成后
- **适用场景**: 需要在归档后执行处理，如更新状态、发送通知等
`);r(this,"CheckStart_Help",`
#### 启动审核
- **功能说明**: 在启动审核时触发的事件
- **触发时机**: 单据开始审核流程时
- **适用场景**: 需要在启动审核时执行处理，如初始化审核数据等
`);r(this,"CheckOver_Help",`
#### 审核结束后
- **功能说明**: 在审核结束后触发的事件
- **触发时机**: 审核流程完成后
- **适用场景**: 需要在审核结束后执行处理，如更新状态、发送通知等
`);r(this,"UnSend_Help",`
#### 撤销审核
- **功能说明**: 在撤销审核时触发的事件
- **触发时机**: 审核被撤销时
- **适用场景**: 需要在撤销审核时执行处理，如恢复状态等
`);r(this,"Reback_Help",`
#### 回滚前
- **功能说明**: 在回滚前触发的事件
- **触发时机**: 单据即将回滚，但还未真正回滚
- **适用场景**: 需要在回滚前进行验证或处理
`);r(this,"FrmLoadBefore_Help",`
#### 表单载入前
- **功能说明**: 在表单载入前触发的事件
- **触发时机**: 表单即将加载，但还未显示
- **适用场景**: 需要在表单加载前进行数据准备、权限检查等
`);r(this,"FrmLoadAfter_Help",`
#### 表单载入后
- **功能说明**: 在表单载入后触发的事件
- **触发时机**: 表单加载完成后
- **适用场景**: 需要在表单加载后执行处理，如初始化控件、设置默认值等
`);r(this,"SaveBefore_Help",`
#### 当表单保存前
- **功能说明**: 在表单保存前触发的事件
- **触发时机**: 用户点击保存按钮，但还未真正保存
- **适用场景**: 需要在保存前进行数据验证、计算等操作
`);r(this,"SaveAfter_Help",`
#### 当表单保存后
- **功能说明**: 在表单保存后触发的事件
- **触发时机**: 表单数据保存完成后
- **适用场景**: 需要在保存后执行处理，如更新关联数据、发送通知等
`);r(this,"DeleteBefore_Help",`
#### 当表单删除前
- **功能说明**: 在表单删除前触发的事件
- **触发时机**: 用户删除表单，但还未真正删除
- **适用场景**: 需要在删除前进行验证或提示
`);r(this,"DeleteAfter_Help",`
#### 当表单删除后
- **功能说明**: 在表单删除后触发的事件
- **触发时机**: 表单删除完成后
- **适用场景**: 需要在删除后执行处理，如清理关联数据等
`);this.ForEntityClassID="TS.Sys.SysEvent",this.PageTitle="新建事件"}Init(){return l(this,null,function*(){if(this.RefMainEnName==="TS.WF.Template.FlowExt"){this.AddGroup("FlowExt","流程事件"),this.AddBlank("FlowOnCreateWorkID","创建工作ID后",this.FlowOnCreateWorkID_Help),this.AddBlank("FlowOverBefore","流程结束前",this.FlowOverBefore_Help),this.AddBlank("FlowOverAfter","流程结束后",this.FlowOverAfter_Help),this.AddBlank("BeforeFlowDel","流程删除前",this.BeforeFlowDel_Help),this.AddBlank("AfterFlowDel","流程删除后",this.AfterFlowDel_Help);return}if(this.RefMainEnName==="TS.WF.Template.NodeExt"){this.AddGroup("NodeExt","节点事件"),this.AddBlank("WorkArrive","工作到达",this.WorkArrive_Help),this.AddBlank("SendWhen","当节点发送前",this.SendWhen_Help),this.AddBlank("SendSuccess","节点发送成功时",this.SendSuccess_Help),this.AddBlank("SendError","节点发送失败时",this.SendError_Help),this.AddBlank("ReturnAfter","退回后",this.ReturnAfter_Help),this.AddBlank("ReturnThisNode","退回到当前节点后",this.ReturnThisNode_Help),this.AddBlank("UndoneBefore","当节点撤销发送前",this.UndoneBefore_Help),this.AddBlank("UndoneAfter","当节点撤销发送后",this.UndoneAfter_Help),this.AddBlank("WhenReadWork","工作打开后",this.WhenReadWork_Help);return}if(this.RefMainEnName==="TS.Frm.MapDtlExt"){this.AddGroup("MapDtlExt","从表事件"),this.AddBlank("DtlRowSaveBefore","从表行保存前",this.DtlRowSaveBefore_Help),this.AddBlank("DtlRowSaveAfter","从表行保存后",this.DtlRowSaveAfter_Help),this.AddBlank("DtlRowDelBefore","从表行删除前",this.DtlRowDelBefore_Help),this.AddBlank("DtlRowDelAfter","从表行删除后",this.DtlRowDelAfter_Help);return}if(this.RefMainEnName==="TS.CCBill.FrmBill"){this.AddGroup("FrmBill","单据事件"),this.AddBlank("OverBefore","归档前",this.OverBefore_Help),this.AddBlank("OverAfter","归档后",this.OverAfter_Help),this.AddBlank("CheckStart","启动审核",this.CheckStart_Help),this.AddBlank("CheckOver","审核结束后",this.CheckOver_Help),this.AddBlank("UnSend","撤销审核",this.UnSend_Help),this.AddBlank("Reback","回滚前",this.Reback_Help),this.AddBlank("FrmLoadBefore","表单载入前",this.FrmLoadBefore_Help),this.AddBlank("FrmLoadAfter","节点表单载入后",this.FrmLoadAfter_Help),this.AddBlank("SaveBefore","当表单保存前",this.SaveBefore_Help),this.AddBlank("SaveAfter","当表单保存后",this.SaveAfter_Help),this.AddBlank("DeleteBefore","当表单删除前",this.DeleteBefore_Help),this.AddBlank("DeleteAfter","当表单删除后",this.DeleteAfter_Help),this.AddBlank("DtlRowSaveBefore","从表保存前",this.DtlRowSaveBefore_Help);return}this.AddGroup("Frm","表单事件"),this.AddBlank("FrmLoadBefore","表单载入前",this.FrmLoadBefore_Help),this.AddBlank("FrmLoadAfter","表单载入后",this.FrmLoadAfter_Help),this.AddBlank("SaveBefore","当表单保存前",this.SaveBefore_Help),this.AddBlank("SaveAfter","当表单保存后",this.SaveAfter_Help),this.AddBlank("DeleteBefore","当表单删除前",this.DeleteBefore_Help),this.AddBlank("DeleteAfter","当表单删除后",this.DeleteAfter_Help)})}GenerDBSrc(){return l(this,null,function*(){const t=B.UrlSearch("TS.Sys.SFDBSrc");return new p(N.GoToUrl,t)})}GenerBuessUnit(){return l(this,null,function*(){const i=yield new A("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(i)})}GenerEventBase(){return l(this,null,function*(){const i=yield new A("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionEventBase_Init");return JSON.stringify(i)})}AdminDBSrc(){return l(this,null,function*(){const t=B.UrlSearch("TS.Sys.SFDBSrc");return new p(N.GoToUrl,t)})}Save_TextBox_X(t,i,d,h,D){return l(this,null,function*(){const o=this.RefPKVal;if(!o)return new p(N.Error,"缺少参数：RefPKVal");const e=new _;if(e.FK_DBSrc="无",e.RefPKVal=o,e.EventID=t,e.EventName=this.GetPageName(t),e.EventDoType=d||"None",e.EventDoTypeT=d||"不执行",e.DoDoc=h||"",e.EventSource=0,this.RefMainEnName==="TS.WF.Template.NodeExt"&&(e.EventSource=1),this.RefMainEnName==="TS.WF.Template.FlowExt"&&(e.EventSource=2),e.EventSource==0&&(e.FrmID=o),e.EventSource==1){const s=new c(o);yield s.Retrieve(),s.NodeFrmID===""||s.NodeFrmID.lastIndexOf("ND")==0?e.FrmID="ND"+parseInt(s.FK_Flow)+"Rpt":e.FrmID=s.NodeFrmID,e.NodeID=s.NodeID,e.FlowNo=s.FK_Flow,e.RefFlowNo=s.FK_Flow}e.EventSource==2&&(e.FrmID="ND"+parseInt(o)+"Rpt",e.FK_Flow=o,e.RefFlowNo=o);const f="TS.Sys.SysEvent";let m="xx";if(e.EventSource==0&&(m=e.FrmID+"_"+t),e.EventSource==1&&(m=e.NodeID+"_"+t),e.EventSource==2&&(m=e.FlowNo+"_"+t),e.MyPK=m,(yield e.RetrieveFromDBSources())==0)return yield e.Insert(),new p(N.GoToUrl,B.UrlEn(f,e.MyPK));H.info("该事件已经存在，不需要重复添加.")})}GenerSorts(){return l(this,null,function*(){return[]})}MyGenerSorts(){return l(this,null,function*(){return this.RefMainEnName==="TS.WF.Template.FlowExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建工作ID后"},{No:"FlowOverBefore",Name:"流程结束前"},{No:"FlowOverAfter",Name:"流程结束后"},{No:"BeforeFlowDel",Name:"流程删除前"},{No:"AfterFlowDel",Name:"流程删除后"}]):this.RefMainEnName==="TS.WF.Template.NodeExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建流程实例时"},{No:"WorkArrive",Name:"工作到达"},{No:"SendWhen",Name:"当节点发送前"},{No:"SendSuccess",Name:"节点发送成功时"},{No:"SendError",Name:"节点发送失败时"},{No:"ReturnBefore",Name:"当节点退回前"},{No:"ReturnAfter",Name:"退回后"},{No:"ReturnThisNode",Name:"退回到当前节点后"},{No:"UndoneBefore",Name:"当节点撤销发送前"},{No:"UndoneAfter",Name:"当节点撤销发送后"},{No:"WhenReadWork",Name:"工作打开后"}]):this.RefMainEnName==="TS.Frm.MapDtlExt"?Promise.resolve([{No:"DtlRowSaveBefore",Name:"从表保存前"},{No:"DtlRowSaveAfter",Name:"从表保存后"},{No:"DtlRowDelBefore",Name:"从表删除前"},{No:"DtlRowDelAfter",Name:"从表删除后"}]):this.RefMainEnName==="TS.CCBill.FrmBill"?Promise.resolve([{No:"OverBefore",Name:"归档前"},{No:"OverAfter",Name:"归档后"},{No:"CheckStart",Name:"启动审核"},{No:"CheckOver",Name:"审核结束后"},{No:"UnSend",Name:"撤销审核"},{No:"Reback",Name:"回滚前"},{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}]):Promise.resolve([{No:"FrmLoadBefore",Name:"表单载入前"},{No:"FrmLoadAfter",Name:"节点表单载入后"},{No:"SaveBefore",Name:"当表单保存前"},{No:"SaveAfter",Name:"当表单保存后"},{No:"DeleteBefore",Name:"当表单删除前"},{No:"DeleteAfter",Name:"当表单删除后"}])})}}export{T as GPN_Event};
