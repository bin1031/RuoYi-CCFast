package bp.wf.template;

import bp.da.*;
import bp.web.*;
import bp.en.*;
import bp.sys.*;
import bp.wf.*;
import bp.wf.Glo;
import bp.wf.port.WFEmp;

/**
 消息推送
 */
public class PushMsg extends EntityMyPK
{

	///#region 基本属性
	/**
	 流程编号
	 */
	public final String getFlowNo()
	{
		return this.GetValStringByKey(PushMsgAttr.FlowNo);
	}
	public final void setFlowNo(String value)
	{
		this.SetValByKey(PushMsgAttr.FlowNo, value);
	}


	public final String getPushWayNo()
	{
		return this.GetValStringByKey(PushMsgAttr.PushWayNo);
	}
	public final void setPushWayNo(String value)
	{
		this.SetValByKey(PushMsgAttr.PushWayNo, value);
	}

	/**
	 事件
	 */
	public final String getEventNo()
	{
		return this.GetValStringByKey(PushMsgAttr.EventNo);
	}
	public final void setEventNo(String value)
	{
		this.SetValByKey(PushMsgAttr.EventNo, value);
	}

	/**
	 节点
	 */
	public final int getNodeID()
	{
		return this.GetValIntByKey(PushMsgAttr.NodeID);
	}
	public final void setNodeID(int value)
	{
		this.SetValByKey(PushMsgAttr.NodeID, value);
	}
	public final String getPushDoc()  {
		String s = this.GetValStringByKey(PushMsgAttr.PushDoc);
		if (DataType.IsNullOrEmpty(s) == true)
		{
			s = "";
		}
		return s;
	}
	public final void setPushDoc(String value)
	{
		this.SetValByKey(PushMsgAttr.PushDoc, value);
	}
	public final String getTag()  {
		String s = this.GetValStringByKey(PushMsgAttr.Tag);
		if (DataType.IsNullOrEmpty(s) == true)
		{
			s = "";
		}
		return s;
	}
	public final void setTag(String value)
	{
		this.SetValByKey(PushMsgAttr.Tag, value);
	}

	///#endregion


	///#region 事件消息.
	/**
	 邮件推送方式
	 */
	public final int getIsEnableEmail()
	{
		return this.GetValIntByKey(PushMsgAttr.IsEnableEmail);
	}
	public final void setIsEnableEmail(int value)
	{
		this.SetValByKey(PushMsgAttr.IsEnableEmail, value);
	}

	/**
	 邮件地址
	 */
	public final String getMailAddress()
	{
		return this.GetValStringByKey(PushMsgAttr.MailAddress);
	}
	public final void setMailAddress(String value)
	{
		this.SetValByKey(PushMsgAttr.MailAddress, value);
	}
	/**
	 邮件标题.
	 */
	public final String getMailTitle()  {
		String str = this.GetValStrByKey(PushMsgAttr.MailTitle);
		if (DataType.IsNullOrEmpty(str) == false)
		{
			return str;
		}
		switch (this.getEventNo())
		{
			case EventListNode.WorkArrive:
				return "新工作{{Title}},发送人@WebUser.No,@WebUser.Name";
			case EventListNode.SendSuccess:
				return "新工作{{Title}},发送人@WebUser.No,@WebUser.Name";
			case EventListNode.ShitAfter:
				return "移交来的新工作{{Title}},移交人@WebUser.No,@WebUser.Name";
			case EventListNode.ReturnAfter:
				return "被退回来{{Title}},退回人@WebUser.No,@WebUser.Name";
			case EventListNode.UndoneAfter:
				return "工作被撤销{{Title}},发送人@WebUser.No,@WebUser.Name";
			case EventListNode.AskerReAfter:
				return "加签新工作{{Title}},发送人@WebUser.No,@WebUser.Name";
			case EventListFlow.FlowOverAfter:
				return "流程{{Title}}已经结束,处理人@WebUser.No,@WebUser.Name";
			case EventListFlow.AfterFlowDel:
				return "流程{{Title}}已经删除,处理人@WebUser.No,@WebUser.Name";
			case EventListFlow.FlowOnCreateWorkID:
				return "流程{{Title}}已创建实例,处理人@WebUser.No,@WebUser.Name";
			default:
				throw new RuntimeException("@该事件类型没有定义默认的消息模版:" + this.getEventNo());

		}
	}
	/**
	 Email节点s
	 */
	public final String getMailNodes()
	{
		return this.GetValStringByKey(PushMsgAttr.MailNodes);
	}
	public final void setMailNodes(String value)
	{
		this.SetValByKey(PushMsgAttr.MailNodes, value);
	}
	/**
	 邮件标题
	 */
	public final String getMailTitleReal()  {
		String str = this.GetValStrByKey(PushMsgAttr.MailTitle);
		return str;
	}
	public final void setMailTitleReal(String value)
	{
		this.SetValByKey(PushMsgAttr.MailTitle, value);
	}
	/**
	 邮件内容
	 */
	public final String getMailDocReal()
	{
		return this.GetValStrByKey(PushMsgAttr.MailDoc);
	}
	public final void setMailDocReal(String value)
	{
		this.SetValByKey(PushMsgAttr.MailDoc, value);
	}
	public final String getMailDoc()  {
		String str = this.GetValStrByKey(PushMsgAttr.MailDoc);
		if (DataType.IsNullOrEmpty(str) == false)
		{
			return str;
		}
		switch (this.getEventNo())
		{
			case EventListNode.WorkArrive:
				str += "\t\n您好:";
				str += "\t\n    有新工作{{Title}}需要您处理, 点击这里打开工作报告{Url} .";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n致! ";
				str += "\t\n    @WebUser.No, @WebUser.Name";
				str += "\t\n    @RDT";
				break;
			case EventListNode.SendSuccess:

				str += "\t\nHi,您好您有新工作.";
				str += "\t\n    标题:{{Title}} .";
				str += "\t\n    单号:{{BillNo}} .";
				str += "\t\n    详细信息:请打开工作{Url} ";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n 致!! ";
				str += "\t\n    @WebUser.No, @WebUser.Name";
				str += "\t\n    @RDT";
				break;
			case EventListNode.ReturnAfter:
				str += "\t\n您好:";
				str += "\t\n    工作{{Title}}被退回来了, 点击这里打开工作报告{Url} .";
				str += "\t\n    退回意见: \t\n ";
				str += "\t\n    {  @ReturnMsg }";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n 致! ";
				str += "\t\n    @WebUser.No,@WebUser.Name";
				str += "\t\n    @RDT";
				break;
			case EventListNode.ShitAfter:
				str += "\t\n 您好:";
				str += "\t\n    移交给您的工作{{Title}}, 点击这里打开工作{Url} .";
				str += "\t\n 致! ";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n    @WebUser.No,@WebUser.Name";
				str += "\t\n    @RDT";
				break;
			case EventListNode.UndoneAfter:
				str += "\t\n您好:";
				str += "\t\n    移交给您的工作{{Title}}, 点击这里打开工作报告{Url} .";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n 致! ";
				str += "\t\n    @WebUser.No,@WebUser.Name";
				str += "\t\n    @RDT";
				break;
			case EventListNode.AskerReAfter: //加签.
				str += "\t\n您好:";
				str += "\t\n    移交给您的工作{{Title}}, 点击这里打开报告{Url} .";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n ";
				str += "\t\n 致! ";
				str += "\t\n    @WebUser.No,@WebUser.Name";
				str += "\t\n    @RDT";
				break;
			case EventListFlow.FlowOverAfter: //流程结束后.
				str += "\t\n您好:";
				str += "\t\n    工作{{Title}}已经结束, 点击这里打开工作报告{Url} .";
				str += "\t\n 致! ";
				str += "\t\n    @WebUser.No,@WebUser.Name";
				str += "\t\n    @RDT";
				break;
			default:
				throw new RuntimeException("@该事件类型没有定义默认的消息模版:" + this.getEventNo());

		}
		return str;
	}
	/**
	 短信接收人字段
	 */
	public final String getSMSField()
	{

		String str =  this.GetValStringByKey(PushMsgAttr.SMSField);
		if (DataType.IsNullOrEmpty(str) == true)
			str = this.GetValStringByKey("PushWayExp1");
		return str;

	}
	public final void setSMSField(String value)
	{
		this.SetValByKey(PushMsgAttr.SMSField, value);
	}
	public final String getSMSNodes()
	{
		String str= this.GetValStringByKey(PushMsgAttr.SMSNodes);
		if (DataType.IsNullOrEmpty(str) == true)
			str = this.GetValStringByKey("PushWayExp1");
		return str;
	}
	public final void setSMSNodes(String value)
	{
		this.SetValByKey(PushMsgAttr.SMSNodes, value);
	}
	public final String getSMSPushModel()
	{
		return this.GetValStringByKey(PushMsgAttr.SMSPushModel);
	}
	public final void setSMSPushModel(String value)
	{
		this.SetValByKey(PushMsgAttr.SMSPushModel, value);
	}
	/**
	 短信提醒方式
	 */
	public final int getIsEnableSMS()
	{
		return this.GetValIntByKey(PushMsgAttr.IsEnableSMS);
	}
	public final void setIsEnableSMS(int value)
	{
		this.SetValByKey(PushMsgAttr.IsEnableSMS, value);
	}
	/**
	 短信模版内容
	 */
	public final String getSMSDocReal()  {
		String str = this.GetValStrByKey(PushMsgAttr.SMSDoc);
		return str;
	}
	public final void setSMSDocReal(String value)
	{
		this.SetValByKey(PushMsgAttr.SMSDoc, value);
	}
	/**
	 短信模版内容
	 */
	public final String getSMSDoc()  {
		String str = this.GetValStrByKey(PushMsgAttr.SMSDoc);
		if (DataType.IsNullOrEmpty(str) == false)
		{
			return str;
		}

		switch (this.getEventNo())
		{
			case EventListNode.WorkArrive:
			case EventListNode.SendSuccess:
				str = "有新工作{{Title}}需要您处理, 发送人:@WebUser.No, @WebUser.Name,打开{Url} .";
				break;
			case EventListNode.ReturnAfter:
				str = "工作{{Title}}被退回,退回人:@WebUser.No, @WebUser.Name,打开{Url} .";
				break;
			case EventListNode.ShitAfter:
				str = "移交工作{{Title}},移交人:@WebUser.No, @WebUser.Name,打开{Url} .";
				break;
			case EventListNode.UndoneAfter:
				str = "工作撤销{{Title}},撤销人:@WebUser.No, @WebUser.Name,打开{Url}.";
				break;
			case EventListNode.AskerReAfter: //加签.
				str = "工作加签{{Title}},加签人:@WebUser.No, @WebUser.Name,打开{Url}.";
				break;
			case EventListFlow.FlowOverAfter: //加签.
				str = "流程{{Title}}已经结束,最后处理人:@WebUser.No, @WebUser.Name,打开{Url}.";
				break;
			case EventListFlow.FlowOnCreateWorkID:
				return "流程{{Title}}已创建实例,处理人@WebUser.No,@WebUser.Name";
			default:
				throw new RuntimeException("@该事件类型没有定义默认的消息模版:" + this.getEventNo());

		}
		return str;
	}
	public final void setSMSDoc(String value)
	{
		this.SetValByKey(PushMsgAttr.SMSDoc, value);
	}
	/**
	 按照指定的SQL
	 */
	public final String getBySQL()
	{
		return this.GetValStrByKey(PushMsgAttr.BySQL);
	}
	public final void setBySQL(String value)
	{
		this.SetValByKey(PushMsgAttr.BySQL, value);
	}
	/**
	 发送给指定的人员，人员之间以逗号分割
	 */
	public final String getByEmps()
	{
		String str =  this.GetValStrByKey(PushMsgAttr.ByEmps);
		if (DataType.IsNullOrEmpty(str) == true)
			str = this.GetValStringByKey("PushWayExp1");
		return str;
	}
	public final void setByEmps(String value)
	{
		this.SetValByKey(PushMsgAttr.ByEmps, value);
	}

	///#endregion


	///#region 构造方法
	/**
	 消息推送
	 */
	public PushMsg()  {
	}
	/**
	 重写基类方法
	 */
	@Override
	public bp.en.Map getEnMap() {
		if (this.get_enMap() != null)
		{
			return this.get_enMap();
		}

		Map map = new Map("WF_PushMsg", "消息推送");



		map.AddMyPK();

		map.AddTBString(PushMsgAttr.FlowNo, null, "流程", true, false, 0, 5, 10);
		map.AddTBInt(PushMsgAttr.NodeID, 0, "节点", true, false);
		map.AddTBString(PushMsgAttr.EventNo, null, "事件标记", true, false, 0, 20, 10);
		map.AddTBString(PushMsgAttr.EventName, null, "事件名称", true, false, 0, 20, 10);

		map.AddTBString(PushMsgAttr.PushWayNo, null, "推送方式编号", true, false, 0, 50, 10);
		map.AddTBString(PushMsgAttr.PushWayName, null, "推送方式名称", true, false, 0, 100, 10);

		//map.AddDDLSysEnum(PushMsgAttr.PushWayNo, 0, "推送方式", true, false, PushMsgAttr.PushWayNo,
		//    "@0=按照指定节点的工作人员@1=按照指定的工作人员@2=按照指定的工作角色@3=按照指定的部门@4=按照指定的SQL@5=按照系统指定的字段");
		//设置内容.
		map.AddTBString(PushMsgAttr.PushDoc, null, "推送保存内容", true, false, 0, 3500, 10);
		map.AddTBString(PushMsgAttr.Tag, null, "Tag", true, false, 0, 500, 10);

		map.AddTBInt(PushMsgAttr.IsEnableSMS, 1, "短消息发送方式", true, true);
		map.AddTBString(PushMsgAttr.SMSField, null, "短消息字段", true, false, 0, 100, 10);
		map.AddTBStringDoc(PushMsgAttr.SMSDoc, null, "短消息内容模版", true, false, true);
		map.AddTBString(PushMsgAttr.SMSNodes, null, "SMS节点s", true, false, 0, 100, 10);

		// 邮件,站内消息,短信,钉钉,微信,WebServices.
		map.AddTBString(PushMsgAttr.SMSPushModel, "", "短消息发送设置", true, false, 0, 50, 10);

		map.AddBoolean(PushMsgAttr.IsEnableEmail, true, "启用邮件?", true, true);
		map.AddTBString(PushMsgAttr.MailAddress, null, "邮件字段", true, false, 0, 100, 10);
		map.AddTBString(PushMsgAttr.MailTitle, null, "邮件标题模版", true, false, 0, 200, 20, true);
		map.AddTBStringDoc(PushMsgAttr.MailDoc, null, "邮件内容模版", true, false, true);
		map.AddTBString(PushMsgAttr.MailNodes, null, "Mail节点s", true, false, 0, 100, 10);

		map.AddTBString(PushMsgAttr.BySQL, null, "按照SQL计算", true, false, 0, 500, 10);
		map.AddTBString(PushMsgAttr.ByEmps, null, "发送给指定的人员", true, false, 0, 100, 10);
		map.AddTBString(PushMsgAttr.PushWayExp1, null, "表达式1", true, true, 0, 2000, 100);
		map.AddTBString(PushMsgAttr.PushWayExp2, null, "表达式2", true, true, 0, 2000, 100);
		map.AddTBString(PushMsgAttr.RefPKVal, null, "关联的PK", false, false, 0, 20, 10);
		map.AddTBInt(PushMsgAttr.DD, 0, "钉钉", true, true);
		map.AddTBInt(PushMsgAttr.WeChat, 0, "微信", true, true);
		map.AddTBAtParas(500);


		this.set_enMap(map);
		return this.get_enMap();
	}

	///#endregion


	/**
	 生成提示信息.

	 @return
	 */
	private String generAlertMessage = null;
	/**
	 执行消息发送

	 param currNode 当前节点
	 param en 数据实体
	 param atPara 参数
	 param objs 发送返回对象
	 param jumpToNode 跳转到的节点
	 @return 执行成功的消息
	 */

	public final String DoSendMessage(Node currNode, Entity en, String atPara, SendReturnObjs objs, Node jumpToNode) throws Exception {
		return DoSendMessage(currNode, en, atPara, objs, jumpToNode, null, Long.parseLong(en.getPKVal().toString()));
	}

	public final String DoSendMessage(Node currNode, Entity en, String atPara, SendReturnObjs objs) throws Exception {
		return DoSendMessage(currNode, en, atPara, objs, null, null, Long.parseLong(en.getPKVal().toString()));
	}

	public final String DoSendMessage(Node currNode, Entity en, String atPara, SendReturnObjs objs
			, Node jumpToNode, String jumpToEmps,long workID) throws Exception {
		if (en == null)
		{
			return "";
		}


		///#region 处理参数.
		Row r = en.getRow();
		try
		{
			//系统参数.
			r.SetValByKey("FK_MapData", en.getClassID());
		}
		catch (java.lang.Exception e)
		{
			r.put("FK_MapData", en.getClassID());
		}

		if (atPara != null)
		{
			AtPara ap = new AtPara(atPara);
			for (String s : ap.getHisHT().keySet())
			{
				try
				{
					r.SetValByKey(s, ap.GetValStrByKey(s));
				}
				catch (java.lang.Exception e2)
				{
					r.put(s, ap.GetValStrByKey(s));
				}
			}
		}

		//生成标题.
		long workid = workID;
		String title = "标题";
		if (en.getRow().containsKey("Title") == true)
		{
			title = en.GetValStringByKey("Title"); // 获得工作标题.
			if (DataType.IsNullOrEmpty(title))
			{
				title = DBAccess.RunSQLReturnStringIsNull("SELECT Title FROM WF_GenerWorkFlow WHERE WorkID=" + workID, "标题");
			}
		}
		else
		{
			title = DBAccess.RunSQLReturnStringIsNull("SELECT Title FROM WF_GenerWorkFlow WHERE WorkID=" + workID, "标题");
		}

		//生成URL.
		String HostVue3URL = Glo.getHostVue3URL();

		String sid = DBAccess.GenerGUID(0, null, null) + "_" + workid + "_{EmpStr}_" + currNode.getNodeID();

		String openWorkURl = "";

		if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
		{
			//openWorkURl = hostUrl + "/App/Portal/GuideWeiXin.aspx?DoType=OpenWork&WorkID=" + workid + "&FK_Flow=" + currNode.FK_Flow + "&GUID=" + WebUser.SID;
			openWorkURl = "";
		}
		else
		{
			openWorkURl = HostVue3URL + "#/WF/Port?DoWhat=OF&Token=" + sid;
		}

		openWorkURl = openWorkURl.replace("//", "/");
		openWorkURl = openWorkURl.replace("http:/", "http://");

		///#endregion

		// 有可能是退回信息. 翻译.
		if (jumpToEmps == null)
		{
			if (atPara != null)
			{
				AtPara ap = new AtPara(atPara);
				jumpToEmps = ap.GetValStrByKey("SendToEmpIDs");
			}
		}

		//发送消息
		String msg = this.SendMessage(title, en, currNode, workid, jumpToEmps, openWorkURl, objs, r, jumpToNode);

		return msg;
	}
	/**
	 发送消息

	 param title 标题
	 param en 数据实体
	 param currNode 当前节点
	 param workid 流程WorkId
	 param jumpToEmps 下一个节点的接收人
	 param openUrl 打开链接的URL
	 param objs 发送返回的对象
	 param r 表单数据HashTable
	 @return
	 */
	private String SendMessage(String title, Entity en, Node currNode, long workid, String jumpToEmps, String openUrl, SendReturnObjs objs, Row r, Node jumpToNode) throws Exception {
        //推送类型开关
        String PushType="SMS"+this.getIsEnableSMS()+",EMAIL"+this.getIsEnableEmail()+",DD"+this.GetValIntByKey(PushMsgAttr.DD)+",WeChat"+this.GetValIntByKey(PushMsgAttr.WeChat)+",Msg"+this.GetValIntByKey(PushMsgAttr.Msg)+",WebServices"+this.GetValIntByKey(PushMsgAttr.WebServices);
		// 节点提醒规则(来自WF_Node)，用于写入Sys_SMS与前端提醒.
		int alertModel = currNode.GetValIntByKey("AlertModel");
		int alertPlacement = currNode.GetValIntByKey("AlertPlacement");
		int alertIsSound = currNode.GetValIntByKey("AlertIsSound");
		int alertSpace = currNode.GetValIntByKey("AlertSpace");
		if (alertSpace <= 0)
			alertSpace = 30;
		String atParas = "@FK_Flow=" + currNode.getFlowNo() + "@WorkID=" + workid + "@NodeID=" + currNode.getNodeID()
				+ "@FK_Node=" + currNode.getNodeID()+ "@PushType=" + PushType
				+ "@AlertModel=" + alertModel
				+ "@AlertPlacement=" + alertPlacement
				+ "@AlertIsSound=" + alertIsSound
				+ "@AlertSpace=" + alertSpace;


		String generAlertMessage = ""; //定义要返回的提示消息.
		String mailTitle = this.getMailTitle(); // 邮件标题.
		String smsDoc = this.getSMSDoc(); //消息模板.

		///#region 邮件标题
		mailTitle = this.getMailTitle();
		mailTitle = mailTitle.replace("{Title}", title);
		mailTitle = mailTitle.replace("@WebUser.No", WebUser.getNo());
		mailTitle = mailTitle.replace("@WebUser.Name", WebUser.getName());

		///#endregion 邮件标题

		///#region  处理消息内容
		String stayNodeName = resolveStayNodeDisplayName(currNode, jumpToNode, objs, workid);
		smsDoc = smsDoc.replace("{Title}", title);
		smsDoc = smsDoc.replace("{FlowName}", currNode.getFlowName());
		smsDoc = smsDoc.replace("{NodeName}", stayNodeName);
		smsDoc = smsDoc.replace("{Url}", openUrl);
		smsDoc = smsDoc.replace("{url}", openUrl);
		smsDoc = smsDoc.replace("@WebUser.No", WebUser.getNo());
		smsDoc = smsDoc.replace("@WebUser.Name", WebUser.getName());
		smsDoc = smsDoc.replace("@WorkID", en.getPKVal().toString());
		smsDoc = smsDoc.replace("@OID", en.getPKVal().toString());

		/*如果仍然有没有替换下来的变量.*/
		if (smsDoc.contains("@") == true)
		{
			smsDoc = Glo.DealExp(smsDoc, en, null);
		}

		String returnMsgExtra = "";
		if (this.getEventNo().equals(EventListNode.ReturnAfter))
		{
			Paras ps = new Paras();
			if(DataType.IsNullOrEmpty(this.getFlowNo()))
				this.setFlowNo(r.GetValStrByKey("FK_Flow"));
			ps.SQL = "SELECT Msg,EmpFrom FROM ND"+Integer.parseInt(this.getFlowNo())+"Track WHERE (ActionType=2 OR ActionType=201) AND WorkID=" + bp.difference.SystemConfig.getAppCenterDBVarStr() + "WorkID  ORDER BY RDT DESC";
			ps.Add(TrackAttr.WorkID, Long.parseLong(en.getPKVal().toString()));
			DataTable retunWdt = DBAccess.RunSQLReturnTable(ps);
			if (retunWdt.Rows.size() != 0)
			{
				returnMsgExtra = retunWdt.Rows.get(0).getValue(0).toString();
				if (DataType.IsNullOrEmpty(this.getSMSDocReal()) == false)
					smsDoc = smsDoc.replace("ReturnMsg", returnMsgExtra);
			}
		}

		if (DataType.IsNullOrEmpty(this.getMailTitleReal()))
			mailTitle = buildFriendlyMailTitle(this.getEventNo(), currNode);
		if (DataType.IsNullOrEmpty(this.getSMSDocReal()))
			smsDoc = buildFriendlySmsDoc(this.getEventNo(), stayNodeName, returnMsgExtra);

		///#endregion 处理消息内容

		String toEmpIDs = "";
		///#region 表单字段作为接受人
		if (this.getPushWayNo().equals("Field")==true)
		{
			/*从字段里取数据. */
			String toEmp = r.GetValStrByKey(this.GetValStringByKey("PushWayExp1"));
			//修改内容
			smsDoc = smsDoc.replace("{EmpStr}", toEmp);
			openUrl = openUrl.replace("{EmpStr}", toEmp);

			//发送消息
			Dev2Interface.Port_SendMessage(toEmp, smsDoc, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);
			return "@已向:{" + toEmp + "}发送提醒信息.";
		}

		///#endregion 表单字段作为接受人


		///#region 如果发送给指定的节点处理人,就计算出来直接退回,任何方式的处理人都是一致的.
		if (this.getPushWayNo().equals("NodeWorker")==true)
		{
			/*如果向指定的字段作为发送邮件的对象, 从字段里取数据. */
			String[] nodes = this.getSMSNodes().split("[,]", -1);

			String msg = "";
			for (String nodeID : nodes)
			{
				if (DataType.IsNullOrEmpty(nodeID) == true)
				{
					continue;
				}

				String sql = "SELECT EmpFromT AS Name,EmpFrom AS No FROM ND" + Integer.parseInt(this.getFlowNo()) + "Track A  WHERE  A.ActionType=1 AND A.WorkID=" + workid + " AND A.NDFrom=" + nodeID;
				DataTable dt = DBAccess.RunSQLReturnTable(sql);
				if (dt.Rows.size() == 0)
				{
					continue;
				}

				for (DataRow dr : dt.Rows)
				{
					String empName = dr.getValue("Name").toString();
					String empNo = dr.getValue("No").toString();


					// 因为要发给不同的人，所有需要clone 一下，然后替换发送.
					Object tempVar = smsDoc;
					String smsDocReal = tempVar instanceof String ? (String)tempVar : null;
					smsDocReal = smsDocReal.replace("{EmpStr}", empName);
					openUrl = openUrl.replace("{EmpStr}", empNo);

					String paras = "@FK_Flow=" + this.getFlowNo() + "@WorkID=" + workid + "@FK_Node=" + this.getNodeID() + "_" + empNo;

					//发送消息.
					Dev2Interface.Port_SendMessage(empNo, smsDocReal, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);
					//处理短消息.
					toEmpIDs += empName + ",";
				}
			}
			return "@已向:{" + toEmpIDs + "}发送了短消息提醒.";
		}

		///#endregion 如果发送给指定的节点处理人, 就计算出来直接退回, 任何方式的处理人都是一致的.


		///#region 按照SQL计算
		if (this.getPushWayNo().equals("BySQL")==true)
		{
			String bySQL = this.getBySQL();
			String pushWayExp1 = this.GetValStringByKey("PushWayExp1");
			String pushWayExp2 = this.GetValStringByKey("PushWayExp2");
			boolean isVue3 = false;
			if (DataType.IsNullOrEmpty(pushWayExp1) == false && DataType.IsNullOrEmpty(pushWayExp2) == false)
			{
				bySQL = pushWayExp2;
				isVue3 = true;
			}
			if (DataType.IsNullOrEmpty(this.getBySQL()) == true && isVue3 == false)
				return "按照指定的SQL发送消息，SQL数据不能为空";
			DataTable dt = null;
			bySQL = bySQL.replace("~", "'");
			//替换SQL中的参数
			bySQL = bySQL.replace("@WebUser.No", WebUser.getNo());
			bySQL = bySQL.replace("@WebUser.Name", WebUser.getName());
			bySQL = bySQL.replace("@WebUser.DeptNameOfFull", WebUser.getDeptNameOfFull());
			bySQL = bySQL.replace("@WebUser.DeptName", WebUser.getDeptName());
			bySQL = bySQL.replace("@WebUser.FK_Dept", WebUser.getDeptNo());
			bySQL = bySQL.replace("@WebUser.DeptNo", WebUser.getDeptNo());
			bySQL = bySQL.replace("@WebUser.OrgNo", WebUser.getOrgNo());
			bySQL = bySQL.replace("@WebUser.OrgName", WebUser.getOrgName());
			/*如果仍然有没有替换下来的变量.*/
			if (bySQL.contains("@") == true)
				bySQL = Glo.DealExp(bySQL, en, null);

			if (isVue3 == false){

				dt = DBAccess.RunSQLReturnTable(bySQL);
			}
			else
			{
				SFDBSrc dbsrc = new SFDBSrc(pushWayExp1);
				dt = dbsrc.RunSQLReturnTable(bySQL);
			}
			for (DataRow dr : dt.Rows)
			{
				String empName = dr.getValue("Name").toString();
				String empNo = dr.getValue("No").toString();

				// 因为要发给不同的人，所有需要clone 一下，然后替换发送.
				Object tempVar2 = smsDoc;
				String smsDocReal = tempVar2 instanceof String ? (String)tempVar2 : null;
				smsDocReal = smsDocReal.replace("{EmpStr}", empName);
				openUrl = openUrl.replace("{EmpStr}", empNo);

				String paras = "@FK_Flow=" + this.getFlowNo() + "@WorkID=" + workid + "@FK_Node=" + this.getNodeID() + "_" + empNo;

				//发送消息
				Dev2Interface.Port_SendMessage(empNo, smsDocReal, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);

				//处理短消息.
				toEmpIDs += empName + ",";
			}
			return "@已向:{" + toEmpIDs + "}发送了短消息提醒.";
		}
		///#endregion 按照SQL计算

		///#region 发送给指定的接收人
		if (this.getPushWayNo().equals("SpecEmpNo") == true)
		{
			if (DataType.IsNullOrEmpty(this.getByEmps()) == true)
			{
				return "发送给指定的人员，则人员集合不能为空。";
			}

			//以逗号分割开
			String[] toEmps = this.getByEmps().split("[,]", -1);
			for (String empNo : toEmps)
			{
				if (DataType.IsNullOrEmpty(empNo) == true)
				{
					continue;
				}
				bp.wf.port.WFEmp emp = new bp.wf.port.WFEmp(empNo);
				// 因为要发给不同的人，所有需要clone 一下，然后替换发送.
				Object tempVar3 = smsDoc;
				String smsDocReal = tempVar3 instanceof String ? (String)tempVar3 : null;
				smsDocReal = smsDocReal.replace("{EmpStr}", emp.getName());
				openUrl = openUrl.replace("{EmpStr}", emp.getNo());
				String receiveEmpNo = empNo;
				if(bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS) {
					receiveEmpNo = emp.getUserID();
				}
				//发送消息
				Dev2Interface.Port_SendMessage(receiveEmpNo, smsDocReal, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);
				//处理短消息.
				toEmpIDs += emp.getName() + ",";
			}
			return "@已向:{" + toEmpIDs + "}发送了短消息提醒.";
		}

		///#endregion 发送给指定的接收人


		///#region 发送给流程发起人
		if (this.getPushWayNo().equals("Starter") == true)
		{
			String starter=WebUser.getNo();
			String starterName = WebUser.getName();
			if(this.getEventNo().equals(EventListFlow.FlowOnCreateWorkID)==false){
				GenerWorkFlow gwf = new GenerWorkFlow(workid);
				starter=gwf.getStarter();
				starterName = gwf.getStarterName();
			}
			Object tempVar4 = smsDoc;
			String smsDocReal = tempVar4 instanceof String ? (String)tempVar4 : null;
			smsDocReal = smsDocReal.replace("{EmpStr}", starterName);
			openUrl = openUrl.replace("{EmpStr}", starter);
			//发送消息
			Dev2Interface.Port_SendMessage(starter, smsDocReal, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);
			//处理短消息.
			toEmpIDs += starterName + ",";
			return "@已向:{" + toEmpIDs + "}发送了短消息提醒.";
		}
		///#endregion 发送给流程发起人
		///#region 不同的消息事件，接收人不同的处理

		///#region 工作到达、退回、移交、撤销
		if ((this.getEventNo().equals(EventListNode.WorkArrive) || this.getEventNo().equals(EventListNode.ReturnAfter) || this.getEventNo().equals(EventListNode.ShitAfter) || this.getEventNo().equals(EventListNode.UndoneAfter)  || this.getEventNo().equals(EventListNode.UnReturnAfter)) && DataType.IsNullOrEmpty(jumpToEmps) == false)
		{
			/*当前节点的处理人.*/
			toEmpIDs = jumpToEmps;
			String toEmpNames = "";
			String[] myEmpStrs = toEmpIDs.split("[,]", -1);
			for (String empNo : myEmpStrs)
			{
				if (DataType.IsNullOrEmpty(empNo))
				{
					continue;
				}
				WFEmp emp = new WFEmp(empNo);
				// 因为要发给不同的人，所有需要clone 一下，然后替换发送.
				Object tempVar5 = smsDoc;
				String smsDocReal = tempVar5 instanceof String ? (String)tempVar5 : null;
				smsDocReal = smsDocReal.replace("{EmpStr}", empNo);
				openUrl = openUrl.replace("{EmpStr}", empNo);
				toEmpNames+=emp.getName()+",";
				String receiveEmpNo = empNo;
				if(bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS) {
					receiveEmpNo = emp.getUserID();
				}
				Dev2Interface.Port_SendMessage(receiveEmpNo, smsDocReal, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);
			}
			return "@已向:{" + toEmpNames + "}发送提醒信息.";
		}

		///#endregion 工作到达、退回、移交、撤销


		///#region 节点发送成功后
		if (this.getEventNo().equals(EventListNode.SendSuccess) && objs != null && objs.getVarAcceptersID() != null)
		{
			/*如果向接受人发送消息.*/
			toEmpIDs = objs.getVarAcceptersID();
			String toEmpNames = objs.getVarAcceptersName();
			String[] myEmpStrs = toEmpIDs.split("[,]", -1);
			for (String empNo : myEmpStrs)
			{
				if (DataType.IsNullOrEmpty(empNo))
				{
					continue;
				}

				// 因为要发给不同的人，所有需要clone 一下，然后替换发送.
				Object tempVar6 = smsDoc;
				String smsDocReal = tempVar6 instanceof String ? (String)tempVar6 : null;
				smsDocReal = smsDocReal.replace("{EmpStr}", empNo);
				openUrl = openUrl.replace("{EmpStr}", empNo);
				Dev2Interface.Port_SendMessage(empNo, smsDocReal, mailTitle, this.getEventNo(), "WKAlt" + objs.getVarToNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);

			}
			return "@已向:{" + toEmpNames + "}发送提醒信息.";
		}

		///#endregion 节点发送成功后


		///#region 流程结束后、流程删除后
		if (this.getEventNo().equals(EventListFlow.FlowOverAfter) || this.getEventNo().equals(EventListFlow.AfterFlowDel))
		{
			/*向所有参与人发送消息. */
			DataTable dt = DBAccess.RunSQLReturnTable("SELECT Emps,TodoEmps FROM WF_GenerWorkFlow WHERE WorkID=" + workid);
			if (dt.Rows.size() == 0)
			{
				return "";
			}
			String empsStrs = "";
			String toEmpNames = "";
			for (DataRow dr : dt.Rows)
			{
				empsStrs += dr.getValue("Emps");
				String todoEmps = dr.getValue("TodoEmps").toString();
				if (DataType.IsNullOrEmpty(todoEmps) == false)
				{
					String[] strs = todoEmps.split("[;]", -1);
					todoEmps = "";
					for (String str : strs)
					{
						if (DataType.IsNullOrEmpty(str) == true || empsStrs.contains(str) == true)
						{
							continue;
						}
						empsStrs += str.split("[,]", -1)[0] + "@";
						toEmpNames += str.split("[,]", -1)[1] + ",";
					}
				}
			}
			String[] myEmpStrs = empsStrs.split("[@]", -1);
			String empNo = "";
			for (String str : myEmpStrs)
			{
				if (DataType.IsNullOrEmpty(str))
				{
					continue;
				}

				empNo = str;
				if (str.indexOf(",") != -1)
				{
					empNo = str.split("[,]", -1)[0];
				}

				// 因为要发给不同的人，所有需要clone 一下，然后替换发送.
				Object tempVar7 = smsDoc;
				String smsDoccReal = tempVar7 instanceof String ? (String)tempVar7 : null;
				smsDoccReal = smsDoccReal.replace("{EmpStr}", empNo);
				openUrl = openUrl.replace("{EmpStr}", empNo);
				//发送消息
				Dev2Interface.Port_SendMessage(empNo, smsDoccReal, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);
			}
			return "@已向:{" + empsStrs + "}发送提醒信息.";
		}

		///#endregion 流程结束后、流程删除后


		///#region 节点预警、逾期
		if (this.getEventNo().equals(EventListNode.NodeWarning) || this.getEventNo().equals(EventListNode.NodeOverDue))
		{
			//获取当前节点的接收人
			GenerWorkFlow gwf = new GenerWorkFlow(workid);
			String[] myEmpStrs = gwf.getTodoEmps().split("[;]", -1);
			toEmpIDs="";
			for (String emp : myEmpStrs)
			{
				if (DataType.IsNullOrEmpty(emp))
				{
					continue;
				}
				String[] empA = emp.split("[,]", -1);
				if (DataType.IsNullOrEmpty(empA[0]) == true || WebUser.getNo().equals(empA[0]))
				{
					continue;
				}
				if(empA.length == 2)
					toEmpIDs+=empA[1]+",";
				// 因为要发给不同的人，所有需要clone 一下，然后替换发送.
				Object tempVar8 = smsDoc;
				String smsDocReal = tempVar8 instanceof String ? (String)tempVar8 : null;
				smsDocReal = smsDocReal.replace("{EmpStr}", empA[0]);
				openUrl = openUrl.replace("{EmpStr}", empA[0]);
				Dev2Interface.Port_SendMessage(empA[0], smsDocReal, mailTitle, this.getEventNo(), "WKAlt" + currNode.getNodeID() + "_" + workid, WebUser.getNo(), openUrl, this.getSMSPushModel(), workid, null, atParas);
			}
			return "@已向:{" + toEmpIDs + "}发送了短消息提醒.";
		}
		///#endregion 节点预警、逾期

		///#endregion 不同的消息事件，接收人不同的处理

		return "";
	}

	private static String friendlyMsgPrefix(String eventNo) {
		if (DataType.IsNullOrEmpty(eventNo))
			return "通知";
		switch (eventNo) {
			case EventListNode.WorkArrive:
			case EventListNode.SendSuccess:
			case EventListNode.SendWhen:
				return "待办";
			case EventListNode.ReturnAfter:
			case EventListNode.ReturnThisNode:
				return "退回";
			case EventListNode.UndoneAfter:
				return "撤销";
			case EventListNode.ShitAfter:
				return "移交";
			case EventListNode.AskerReAfter:
			case EventListNode.AskerAfter:
				return "加签";
			case EventListNode.PressAfter:
				return "催办";
			case EventListNode.CCAfter:
				return "抄送";
			case EventListNode.WhenReadWork:
				return "通知";
			case EventListFlow.FlowOverAfter:
				return "完成";
			case EventListFlow.FlowOnCreateWorkID:
				return "通知";
			case EventListFlow.AfterFlowDel:
				return "删除";
			case EventListNode.NodeWarning:
			case EventListNode.FlowWarning:
				return "预警";
			case EventListNode.NodeOverDue:
			case EventListNode.FlowOverDue:
				return "逾期";
			case EventListNode.UnReturnAfter:
				return "撤销退回";
			default:
				return "通知";
		}
	}

	private static String friendlyBodyVerb(String eventNo) {
		if (DataType.IsNullOrEmpty(eventNo))
			return "发起";
		switch (eventNo) {
			case EventListNode.ReturnAfter:
			case EventListNode.ReturnThisNode:
				return "退回";
			case EventListNode.UndoneAfter:
				return "撤销";
			case EventListNode.UnReturnAfter:
				return "撤销退回";
			case EventListNode.ShitAfter:
				return "移交给您";
			case EventListNode.AskerReAfter:
				return "发起加签";
			case EventListNode.PressAfter:
				return "发起催办";
			case EventListNode.CCAfter:
				return "抄送给您";
			case EventListNode.WorkArrive:
			case EventListNode.SendSuccess:
			case EventListNode.SendWhen:
				return "发起";
			case EventListFlow.FlowOverAfter:
				return "完成处理";
			case EventListFlow.FlowOnCreateWorkID:
				return "创建流程实例";
			case EventListFlow.AfterFlowDel:
				return "删除流程";
			case EventListNode.WhenReadWork:
				return "打开工作";
			case EventListNode.NodeWarning:
			case EventListNode.FlowWarning:
				return "触发预警";
			case EventListNode.NodeOverDue:
			case EventListNode.FlowOverDue:
				return "已逾期";
			default:
				return "发起";
		}
	}

	private static String friendlyBodyCta(String eventNo) {
		if (DataType.IsNullOrEmpty(eventNo))
			return "请「查看详情」。";
		switch (eventNo) {
			case EventListNode.ReturnAfter:
			case EventListNode.ReturnThisNode:
			case EventListNode.UndoneAfter:
			case EventListNode.UnReturnAfter:
				return "请「查看详情」了解具体情况。";
			case EventListNode.CCAfter:
			case EventListNode.PressAfter:
			case EventListNode.WhenReadWork:
			case EventListFlow.FlowOverAfter:
			case EventListFlow.FlowOnCreateWorkID:
			case EventListFlow.AfterFlowDel:
			case EventListNode.NodeWarning:
			case EventListNode.FlowWarning:
			case EventListNode.NodeOverDue:
			case EventListNode.FlowOverDue:
				return "请「查看详情」。";
			default:
				return "请「立即处理」。";
		}
	}

	private String buildFriendlyMailTitle(String eventNo, Node currNode) {
		String prefix = friendlyMsgPrefix(eventNo);
		String orgName = WebUser.getOrgName();
		if (orgName == null)
			orgName = "";
		orgName = orgName.trim();
		String flowName = currNode.getFlowName();
		if (flowName == null)
			flowName = "";
		if (DataType.IsNullOrEmpty(orgName))
			return "【" + prefix + "】" + flowName;
		return "【" + prefix + "】" + orgName + " · " + flowName;
	}

	/**
	 * 收件人视角下流程停留的节点名称：优先跳转目标节点、发送结果中的到达节点，其次实例当前节点。
	 */
	private String resolveStayNodeDisplayName(Node currNode, Node jumpToNode, SendReturnObjs objs, long workid) throws Exception {
		if (jumpToNode != null) {
			String n = jumpToNode.getName();
			return n != null ? n : "";
		}
		if (objs != null) {
			int toId = objs.getVarToNodeID();
			if (toId != 0) {
				String nm = objs.getVarToNodeName();
				if (DataType.IsNullOrEmpty(nm) == false && nm.equals("没有找到变量.") == false)
					return nm;
				Node n = new Node(toId);
				if (n.RetrieveFromDBSources() == 1) {
					String name = n.getName();
					return name != null ? name : "";
				}
			}
		}
		try {
			GenerWorkFlow gwf = new GenerWorkFlow(workid);
			String nm = gwf.getNodeName();
			if (DataType.IsNullOrEmpty(nm) == false)
				return nm;
			int nid = gwf.getNodeID();
			if (nid != 0) {
				Node n = new Node(nid);
				if (n.RetrieveFromDBSources() == 1) {
					String name = n.getName();
					return name != null ? name : "";
				}
			}
		}
		catch (java.lang.Exception ex) {
			// 实例不存在等情况，退回发送侧节点名
		}
		String name = currNode.getName();
		return name != null ? name : "";
	}

	private String buildFriendlySmsDoc(String eventNo, String stayNodeName, String returnMsgExtra) {
		String senderName = WebUser.getName();
		if (DataType.IsNullOrEmpty(senderName))
			senderName = "系统";
		String sendTime = DataType.getCurrentDateTime();
		String deptFull = WebUser.getDeptNameOfFull();
		if (DataType.IsNullOrEmpty(deptFull))
			deptFull = WebUser.getDeptName();
		if (deptFull == null)
			deptFull = "";
		deptFull = deptFull.trim();
		String nodeName = stayNodeName;
		if (nodeName == null)
			nodeName = "";
		StringBuilder sb = new StringBuilder();
		sb.append(senderName);
		if (DataType.IsNullOrEmpty(deptFull) == false)
			sb.append("（").append(deptFull).append("）");
		sb.append(" 于 ").append(sendTime).append(" ").append(friendlyBodyVerb(eventNo))
				.append("，当前流程节点：").append(nodeName).append("。\n\n").append(friendlyBodyCta(eventNo));
		if (DataType.IsNullOrEmpty(returnMsgExtra) == false)
			sb.append("\n\n退回说明：").append(returnMsgExtra);
		return sb.toString();
	}

	/**
	 发送短信到其它节点的处理人.
	 */
	private void SendShortMessageToSpecNodeWorks()  {
	}
	@Override
	protected boolean beforeUpdateInsertAction() throws Exception {
		//  this.setMyPK(this.FK_Event + "_" + this.FK_Node + "_" + this.PushWay;


		//  string sql = "UPDATE WF_PushMsg SET FK_Flow=(SELECT FK_Flow FROM WF_Node WHERE NodeID= WF_PushMsg.FK_Node)";
		// DBAccess.RunSQL(sql);

		return super.beforeUpdateInsertAction();
	}
}
