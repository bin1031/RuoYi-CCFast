package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.da.Log;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.sys.GEDtl;
import bp.sys.GEDtls;
import bp.sys.GEEntity;
import bp.web.WebUser;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;
/*
体系、体系变更
 */
public class F006 extends FlowEventBase
{
	public F006() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		if (SystemConfig.getCustomerNo().equals("QMS")) {
			return ",006,023,";
		}
		return "";

	} //这个位置可以写多个流程编号 045，046，如果需要修改状态的都可以在这个位置增加流程编号

	// 重写节点运动事件.
	@Override
	public String SendWhen() {
		return "";
	}

	@Override
	public String SendSuccess() throws Exception {
		String subject;
		String bodyMessage="";
		String startTime="";
		String endTime="";
		String location="";
		List<String> emailTolist = new ArrayList<>();
		try
		{
			//发送成功后发送邮件
			if("006".equals(this.getHisNode().getFlowNo())){

				GEEntity en601 = new GEEntity("ND601", this.getWorkID());

				subject="您有一条待办信息：体系审核计划需要您审批";
				bodyMessage ="业务单号："+en601.GetValStringByKey("JiHuaDanHao");

				startTime=DataType.getCurrentDateTimess();
				endTime=DataType.getCurrentDateTimess();
				location="";
				//预置的处理人,存储在this.HisGenerWorkFlow.getTodoEmps()
				String toempstr = DataType.IsNullOrEmpty(this.getJumpToEmps())? this.HisGenerWorkFlow.getTodoEmps() :this.getJumpToEmps();

				String[] todoemps =toempstr.split(";");
				for(String empNoName : todoemps){
					String[] emps = empNoName.split(",");
					Emp emp = new Emp(emps[0]);
					emp.Retrieve();
					emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
					String ssoUlr = SignUtill.getSSOUrl(SystemConfig.getHostURL(), "MyView", "", emps[0],String.valueOf(this.getWorkID()),"0",String.valueOf(this.HisGenerWorkFlow.getNodeID()),"");
					bodyMessage += "\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
					//发送OutLOOK邮件
					sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
				}

			}
			//发送成功后发送邮件
			if("023".equals(this.getHisNode().getFlowNo())){

				GEEntity en2301 = new GEEntity("ND2301", this.getWorkID());

				subject="您有一条待办信息：体系变更审核计划需要您审批";
				bodyMessage ="业务单号："+en2301.GetValStringByKey("JiHuaDanHao");

				startTime=DataType.getCurrentDateTimess();
				endTime=DataType.getCurrentDateTimess();
				location="";
				//预置的处理人,存储在this.HisGenerWorkFlow.getTodoEmps()
				String toempstr = DataType.IsNullOrEmpty(this.getJumpToEmps())? this.HisGenerWorkFlow.getTodoEmps() :this.getJumpToEmps();

				String[] todoemps =toempstr.split(";");
				for(String empNoName : todoemps){
					String[] emps = empNoName.split(",");
					Emp emp = new Emp(emps[0]);
					emp.Retrieve();
					emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
					String ssoUlr = SignUtill.getSSOUrl(SystemConfig.getHostURL(), "MyView", "", emps[0],String.valueOf(this.getWorkID()),"0",String.valueOf(this.HisGenerWorkFlow.getNodeID()),"");
					bodyMessage += "\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
					//发送OutLOOK邮件
					sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
				}
			}

			if (this.getHisNode().getNodeID() == 601){
				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmssSSS");
				String formattedDateTime = LocalDateTime.now().format(formatter);

				GEEntity en601 = new GEEntity("ND601", this.getWorkID());
				if(DataType.IsNullOrEmpty(en601.GetValStringByKey("JiHuaDanHao"))){
					en601.SetValByKey("JiHuaDanHao", "JH" + formattedDateTime + DBAccess.GenerGUID().substring(0, 4));
					en601.Update();
				}
			}
			if (this.getHisNode().getNodeID()== 603)
			{
				//写入数据流程发起数据.
				GEDtls dtls = new GEDtls("ND601JiHua", this.getWorkID());

				GEEntity en101 = new GEEntity("ND601", this.getWorkID());
				String nd = en101.GetValStringByKey("NianDu");
				//String jhdh = en101.GetValStringByKey("JiHuaDanHao");

				GenerWorkFlow gwf = new GenerWorkFlow(this.getWorkID());

				Emp empStart = new Emp(gwf.getStarter());

				for (GEDtl dtl : dtls.ToJavaList())
				{
					String yf = dtl.GetValStringByKey("SQL_YueFen");
					SystemPlan en = new SystemPlan();
					en.Copy(dtl);
					en.setMyPK ( DBAccess.GenerGUID());
					en.setWorkIDOf006 (this.getWorkID());
					en.SetValByKey("ND", nd); //年度
					en.SetValByKey("YF", yf); //月份.
					en.SetValByKey("JiHuaDanHao", "JH" + nd + yf + DataType.randomThree());//计划单号
					en.SetValByKey("RDT", DataType.getCurrentDateTime());
					en.SetValByKey("RecNo", WebUser.getNo());
					en.SetValByKey("RecName", WebUser.getName());
					en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
					en.SetValByKey("RecDeptName", WebUser.getDeptName());
					//en.SetValByKey("NeiWaiBuShenHe", dtl.GetValStringByKey("NeiWaiBuShenHe")); //内外部审核
					//en.SetValByKey("ShenHeTiXi", dtl.GetValStringByKey("ShenHeTiXi")); //审核体系
					// en.SetValByKey("ShenHeTiXiT", dtl.GetValStringByKey("ShenHeTiXiT"));//审核体系
					//en.SetValByKey("TiXiShenHeYuan", dtl.GetValStringByKey("SQL_TiXiShenHeYuan")); //审核人
					//en.SetValByKey("TiXiShenHeYuanT", dtl.GetValStringByKey("SQL_TiXiShenHeYuanT")); //审核人
					//en.SetValByKey("BeiZhu", dtl.GetValStringByKey("BeiZhu")); //备注
					en.Insert();
				}

			}
			if (this.getHisNode().getNodeID()== 2301)
			{
				GEEntity en2301 = new GEEntity("ND2301", this.getWorkID());
				String yuanWorkID = en2301.GetValStringByKey("YuanWORKID");

				SystemPlans plans = new SystemPlans();
				plans.Retrieve("WorkIDOF006", yuanWorkID, "PlanSta", 0);
				for (SystemPlan plan : plans.ToJavaList())
				{
					//设置任务计划状态为变更中
					plan.SetValByKey("PlanSta", "3");
					plan.Update();
				}
			}
			if (this.getHisNode().getNodeID()== 2303)
			{
				//修改原Plan中的此WorkIDOF006的数据，写入变更流程走完之后的从表数据到plan中，状态为未开始
				GEEntity en2301 = new GEEntity("ND2301", this.getWorkID());
				String yuanWorkID = en2301.GetValStringByKey("YuanWORKID");
				String nd = en2301.GetValStringByKey("NianDu");
				//String jhdh = en2301.GetValStringByKey("JiHuaDanHao");

				SystemPlans plans = new SystemPlans();
				plans.Retrieve("WorkIDOF006", yuanWorkID, "PlanSta", 3);
				for (SystemPlan plan : plans.ToJavaList())
				{
					//设置任务计划状态为已作废，列表不再显示，留存记录用
					plan.SetValByKey("PlanSta", "4");
					plan.Update();
				}

				//写入变更流程走完之后的从表数据到plan中，状态为未开始
				GEDtls dtls = new GEDtls("ND2301JiHua", this.getWorkID());

				for (GEDtl dtl : dtls.ToJavaList())
				{
					String yf = dtl.GetValStringByKey("YueFen");

					SystemPlan en = new SystemPlan();
					en.Copy(dtl);

					en.setMyPK(DBAccess.GenerGUID());

					en.setWorkIDOf006 (Long.parseLong(yuanWorkID));
					en.SetValByKey("ND", nd); //年度
					en.SetValByKey("YF", yf); //月份.
					en.SetValByKey("JiHuaDanHao", "JH" + nd + yf + DataType.randomThree());//计划单号

//					en.SetValByKey("NeiWaiBuShenHe", dtl.GetValStringByKey("NeiWaiBuShenHe")); //内外部审核
//					en.SetValByKey("ShenHeTiXi", dtl.GetValStringByKey("ShenHeTiXi")); //审核体系
//					en.SetValByKey("TiXiShenHeYuan", dtl.GetValStringByKey("SQL_TiXiShenHeYuan")); //审核人
//					en.SetValByKey("TiXiShenHeYuanT", dtl.GetValStringByKey("SQL_TiXiShenHeYuanT")); //审核人
//					en.SetValByKey("BeiZhu", dtl.GetValStringByKey("BeiZhu")); //备注
					en.SetValByKey("RDT", DataType.getCurrentDateTime());
					en.SetValByKey("RecNo", WebUser.getNo());
					en.SetValByKey("RecName", WebUser.getName());
					en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
					en.SetValByKey("RecDeptName", WebUser.getDeptName());

					en.Insert();
				}
			}
			return super.SendSuccess();
		}
		catch (RuntimeException ex)
		{
			Log.DebugWriteError("F006:"+ex.getMessage());
			return super.SendError();
			// throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
		}

	}
	/**
	 * 删除后
	 *
	 * @return
	 */
	@Override
	public String AfterFlowDel()
	{
		return null;
	}

	/**
	 * 删除前
	 *
	 * @return
	 */
	@Override
	public String BeforeFlowDel()
	{
		return null;
	}

	/**
	 * 结束后
	 *
	 * @return
	 */
	@Override
	public String FlowOverAfter() throws Exception {
        //体系计划：流程结束后，需要发邮件提醒给审核员，提醒具体几月份月份有个计划执行；
		String subject;
		String bodyMessage="";
		String startTime="";
		String endTime="";
		String location="";
		List<String> emailTolist = new ArrayList<>();
		//发送成功后发送邮件
		if("006".equals(this.getHisNode().getFlowNo())){
			GEEntity en601 = new GEEntity("ND601", this.getWorkID());
			GEDtls dtls = new GEDtls("ND601JiHua", this.getWorkID());

			for (GEDtl dtl : dtls.ToJavaList()) {
				//获取月份、审核员
				String yf = dtl.GetValStringByKey("SQL_YueFen");
				String shenHeYuan = dtl.GetValStringByKey("SQL_TiXiShenHeYuan");

				subject="来自QMS：您有一条体系计划提醒信息";
				bodyMessage ="您有计划任务，需要在"+yf+"月份执行,业务单号："+en601.GetValStringByKey("JiHuaDanHao");

				startTime=DataType.getCurrentDateTimess();
				endTime=DataType.getCurrentDateTimess();
				location="";

				Emp emp = new Emp(shenHeYuan);
				emp.Retrieve();
				emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
				String ssoUlr = SignUtill.getSSOUrlSearch(SystemConfig.getHostURL(), "TS.QMS.Plan.Task", emp.getNo());
				bodyMessage += "\n\n<h1>请创建任务</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
				//发送OutLOOK邮件
				sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
			}
		}
		if("023".equals(this.getHisNode().getFlowNo())){
			GEEntity en2301 = new GEEntity("ND2301", this.getWorkID());
			GEDtls dtls = new GEDtls("ND2301JiHua", this.getWorkID());

			for (GEDtl dtl : dtls.ToJavaList()) {
				//获取月份、审核员
				String yf = dtl.GetValStringByKey("SQL_YueFen");
				String shenHeYuan = dtl.GetValStringByKey("SQL_TiXiShenHeYuan");

				subject="来自QMS：您有一条体系计划变更提醒信息";
				bodyMessage ="您有计划任务，需要在"+yf+"月份执行,业务单号："+en2301.GetValStringByKey("JiHuaDanHao");

				startTime=DataType.getCurrentDateTimess();
				endTime=DataType.getCurrentDateTimess();
				location="";

				Emp emp = new Emp(shenHeYuan);
				emp.Retrieve();
				emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
				String ssoUlr = SignUtill.getSSOUrlSearch(SystemConfig.getHostURL(), "TS.QMS.Plan.Task", emp.getNo());
				bodyMessage += "\n\n<h1>请创建任务</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
				//发送OutLOOK邮件
				sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
			}
		}

		return "";
	}

	public String ReturnAfter() throws Exception {
		if (this.getHisNode().getNodeID()== 2302)
		{
			GEEntity en2301 = new GEEntity("ND2301", this.getWorkID());
			String yuanWorkID = en2301.GetValStringByKey("YuanWorkID");
			SystemPlans plans = new SystemPlans();
			plans.Retrieve("WorkIDOF006", yuanWorkID, "PlanSta", 0);
			for (SystemPlan plan : plans.ToJavaList())
			{
				//设置任务计划状态为未开始
				plan.SetValByKey("PlanSta", "0");
				plan.Update();
			}
		}

		return super.ReturnAfter();
	}

	/**
	 * 结束前
	 *
	 * @return
	 */
	@Override
	public String FlowOverBefore()
	{
		return null;
	}

	// 重写事件，完成业务逻辑.
}
