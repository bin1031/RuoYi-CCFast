import{Lh as e,Pa as t,Sj as n,_A as r,aM as i,nM as a,qu as o,xj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends n{constructor(){super(`GPN_PushMsg`),this.PageTitle=`推送对象选择方式`,this.ForEntityClassID=`TS.WF.PushMsg`}async Init(){this.AddGroup(`A`,`推送对象选择方式`),this.AddBlank(`TodoEmps`,`当事人`,this.TodoEmps);let t=this.RefPKVal,n=new o(t);await n.RetrieveFromDBSources()==0&&(n.NodeID=Number.parseInt(t+`01`),await n.RetrieveFromDBSources());let r=n.FK_Flow,i=`ND`+parseInt(r)+`Rpt`;n.FormType==e.SheetTree?(this.SelectItemsByList(`Frm`,`表单上的字段作为接受对象`,``,!1,a.SQLOfCondByFrm(t,i)),this.SelectItemsByGroupList(`Frm.Field`,`选择表单字段`,this.Field,!1,()=>a.SQLOfPushMsgFields(this.RequestVal(`tb1`,`Frm`)),()=>a.SQLOfPushMsgSrcList(this.RequestVal(`tb1`,`Frm`)))):(i=n.NodeFrmID||`ND`+t,this.SelectItemsByGroupList(`Field`,`表单上的字段作为接受对象`,this.Field,!1,a.SQLOfPushMsgFields(i),a.SQLOfPushMsgSrcList(i))),this.SelectItemsByList(`NodeWorker`,`其他节点的处理人`,this.NodeWorker,!0,a.SQLOfNodesOfFlow(r)),this.SelectItemsByTreeEns(`SpecEmpNo`,`发给指定的人`,this.SpecEmpNo,!0,a.srcDepts,a.srcDeptRoot,a.srcEmps,``),this.AddBlank(`Starter`,`开始节点的发起人`,this.Starter),this.TextSQL(`BySQL`,`按照SQL计算`,this.BySQL,`请输入查询SQL语句`,``,`请阅读帮助,注意格式.`)}async GenerSorts(){return this.RequestVal(`MsgModel`)==`NodeMsg`?Promise.resolve([{No:`SendWhen`,Name:`当节点发送前`},{No:`SendSuccess`,Name:`节点发送成功时`},{No:`ReturnAfter`,Name:`当节点退回后`},{No:`UndoneAfter`,Name:`当节点撤销发送后`},{No:`WhenReadWork`,Name:`工作打开后`}]):Promise.resolve([{No:`FlowOnCreateWorkID`,Name:`创建工作ID后`},{No:`FlowOverAfter`,Name:`流程结束后`},{No:`AfterFlowDel`,Name:`流程删除后`},{No:`FlowWarning`,Name:`整体流程预警`},{No:`FlowOverDue`,Name:`整体流程逾期`}])}async Save_TextBox_X(e,n,a,c,l){let u=this.RequestVal(`NodeID`);u||=this.RequestVal(`RefPKVal`);let d=new o(u);await d.RetrieveFromDBSources()==0&&(d.NodeID=Number.parseInt(u+`01`),await d.RetrieveFromDBSources());let f=new t;return f.FlowNo=d.FK_Flow,f.NodeID=u,f.RefPKVal=u,f.EventNo=n,f.EventName=await this.GetSortName(n),f.PushWayExp1=a,f.PushWayExp2=c,e===`TodoEmps`&&f.SetPara(`EnName`,`TS.WF.NMGener`),e===`Starter`&&f.SetPara(`EnName`,`TS.WF.NMGener`),e===`Field`&&f.SetPara(`EnName`,`TS.WF.NMField`),e===`NodeWorker`&&f.SetPara(`EnName`,`TS.WF.NMNodeWorker`),e===`SpecEmpNo`&&f.SetPara(`EnName`,`TS.WF.NMSpecEmpNo`),e===`BySQL`&&f.SetPara(`EnName`,`TS.WF.NMBySQL`),f.PushWayNo=e,f.PushWayName=this.GetPageName(e),f.EventNo===`WorkArrive`&&(f.PushWayNo=e,e===`TodoEmps`?f.PushWayName=`工作处理人`:f.PushWayName=this.GetPageName(e),f.SMSDoc=`新工作到达`),f.EventNo===`SendSuccess`&&(f.PushWayNo=e,e===`TodoEmps`?f.PushWayName=`下一步骤工作处理人`:f.PushWayName=this.GetPageName(e),f.SMSDoc=`来自流程{FlowName}节点{NodeName}发送人{@WebUser.Name}的新工作{url}`,f.MailTitle=`标题{Title}-发送人{@WebUser.Name}`,f.MailDoc=`标题{Title}来自流程{FlowName}节点{NodeName}发送人{@WebUser.Name}的新工作{url}`),f.EventNo===`ReturnAfter`&&(f.PushWayNo=e,e===`TodoEmps`?f.PushWayName=`退回的工作接收人`:f.PushWayName=this.GetPageName(e),f.SMSDoc=`工作退回{Titile} - {url}`,f.MailTitle=`工作退回,{Title}-退回人{@WebUser.Name}`,f.MailDoc=`工作退回，标题{Title}来自流程{FlowName}节点{NodeName}退回人{@WebUser.Name} - {url}`),f.EventNo===`UndoneAfter`&&(f.PushWayNo=e,e===`TodoEmps`?f.PushWayName=`撤销前的工作处理人`:f.PushWayName=this.GetPageName(e),f.SMSDoc=`工作被撤销{Titile} - {url}`,f.MailTitle=`工作被撤销,{Title}-撤销人{@WebUser.Name}`,f.MailDoc=`工作被撤销,标题{Title}来自流程{FlowName}节点{NodeName}撤销人{@WebUser.Name} - {url}`),f.EventNo===`WhenReadWork`&&(f.PushWayNo=e,e===`TodoEmps`?f.PushWayName=`工作处理人`:f.PushWayName=this.GetPageName(e),f.SMSDoc=`工作被读取{Titile} - {url}`,f.MailTitle=`工作被读取,{Title}-读取人{@WebUser.Name}`,f.MailDoc=`工作被读取,标题{Title}来自流程{FlowName}节点{NodeName}读取人{@WebUser.Name} - {url}`),await f.Insert(),new s(i.GoToUrl,r.UrlEn(f.GetParaString(`EnName`,``),f.PKVal))}TodoEmps=`
  #### 帮助
  - 定义: 当事人，就是操作流程后要影响的人，就叫当事人.
  - 退回: 退回给的人就是当事人.
  - 发送: 接收人就是当事人.
  - 移交: 被移交的人.
  - 撤销: 撤销前的处理人.
`;Field=`
#### 帮助
- 定义: 流程表单上的字段采集的操作员信息作为消息的接收人.
#### 解释
- 在节点表单上增加一个字段，该字段采集的是人员信息，如果有多个人员就用逗号分开.
- 系统在发送的时间，从NDxxRpt表里获取该字段的信息作为接收人.
`;NodeWorker=`
 #### 帮助
 - 定义: 选择一个或者多个节点，这个节点的处理人就是消息的接收人.
 - 注意: 选择的节点一定是当前节点以前的节点，不能选择未来的节点.
 #### 其它
 - 可以多选节点.
 `;SpecEmpNo=`
  #### 帮助
  - 发送给指定人员，可以多选.
  #### 其它
  - 人员必须是组织结构里面的人员，就是Port_Emp表里的人员.
    
`;Starter=`
  #### 帮助
  - 向开始节点处理人发送消息.
  - 开始节点就是申请人、启动人.
`;BySQL=`
#### 帮助
 - 输入一个SQL查询语句, 返回的是No、Name两个列：人员编号、人员名称.
 - 这些账号必须在组织结构表里.
 - 系统就会发送给这些人.
 #### 其它
 - SQL语句支持ccbpm表达式.
 - 比如：发送给自己本部门的人员 select No,Name FROM Port_Emp where FK_Dept='@WebUser.DeptNo'
`};export{c as GPN_PushMsg};