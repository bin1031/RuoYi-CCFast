package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.da.Log;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.sys.*;
import bp.web.WebUser;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;

import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
外审
 */
public class F025 extends FlowEventBase
{
	public F025() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		if (SystemConfig.getCustomerNo().equals("QMS")) {
			return ",025,027,";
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
			if("025".equals(this.getHisNode().getFlowNo())){

				GEEntity en2501 = new GEEntity("ND2501", this.getWorkID());

				subject="您有一条待办信息：外审流程需要您审批";
				bodyMessage ="业务单号："+en2501.GetValStringByKey("JiHuaDanHao");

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
			if("027".equals(this.getHisNode().getFlowNo())){

				GEEntity en2701 = new GEEntity("ND2701", this.getWorkID());

				subject="您有一条待办信息：外审变更流程需要您审批";
				bodyMessage ="业务单号："+en2701.GetValStringByKey("JiHuaDanHao");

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
				}

				//发送OutLOOK邮件
				sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
			}

			if (this.getHisNode().getNodeID() == 2503)
			{
				//写入数据流程发起数据.
				GEEntity en101 = new GEEntity("ND25Rpt", this.getWorkID());
				String jhdh = en101.GetValStringByKey("JiHuaDanHao");

				ExtAuditPlan en = new ExtAuditPlan();
				en.setMyPK (DBAccess.GenerGUID());
				en.Copy(en101);
				en.SetValByKey("WorkIDOf025", this.getWorkID());
				en.SetValByKey("JiHuaDanHao", jhdh);//计划单号
				en.SetValByKey("RDT", en101.GetValStringByKey("SQRQ"));
				en.SetValByKey("RecNo", en101.GetValStringByKey("FlowStarter"));
				en.SetValByKey("RecName",DBAccess.RunSQLReturnVal("SELECT No FROM Port_Emp WHERE No = '" + en101.GetValStringByKey("SQR")+"'"));
				en.SetValByKey("RecDeptNo",en101.GetValStringByKey("FK_Dept"));
				en.SetValByKey("RecDeptName", en101.GetValStringByKey("FK_DeptName"));
				en.Insert();

				// 附件也要复制与ExtAuditPlan关联
				FrmAttachmentDBs dbs = new FrmAttachmentDBs();
				dbs.Retrieve("FK_FrmAttachment", "ND2501_AthShenHeBiaoZhunFuJian", "RefPKVal", this.getWorkID());
				for (FrmAttachmentDB athdb : dbs.ToJavaList())
				{
					FrmAttachmentDB dbnew = new FrmAttachmentDB();
					dbnew.Copy(athdb);
					dbnew.setMyPK( DBAccess.GenerGUID());
					dbnew.SetValByKey("RefPKVal", en.getMyPK());
					dbnew.SetValByKey("FK_MapData", "TS.QMS.ExtAuditPlan");
					dbnew.SetValByKey("FK_FrmAttachment", "TS.QMS.ExtAuditPlan_AthShenHeBiaoZhunFuJian");
					dbnew.Insert();

				}

			}
			if (this.getHisNode().getNodeID() == 2701)
			{
				GEEntity en2701 = new GEEntity("ND2701", this.getWorkID());
				String yuanWorkID = en2701.GetValStringByKey("YuanWORKID");

				ExtAuditPlans plans = new ExtAuditPlans();
				plans.Retrieve("WorkIDOf025", yuanWorkID, "PlanSta", 0);
				for (ExtAuditPlan plan : plans.ToJavaList())
				{
					//设置任务计划状态为变更中
					plan.SetValByKey("PlanSta", "3");
					plan.Update();
				}
			}
			if (this.getHisNode().getNodeID() == 2703)
			{
				//修改原ExtAuditPlan中的此WorkIDOf025的数据，写入变更流程27走完之后数据到ExtAuditPlan中，状态为未开始
				GEEntity en2701 = new GEEntity("ND2701", this.getWorkID());
				String yuanWorkID = en2701.GetValStringByKey("YuanWORKID");
				String jhdh = en2701.GetValStringByKey("JiHuaDanHao");
				ExtAuditPlans plans = new ExtAuditPlans();
				plans.Retrieve("WorkIDOf025", yuanWorkID, "PlanSta", 3);
				for (ExtAuditPlan plan : plans.ToJavaList())
				{
					//设置任务计划状态为已作废，列表不再显示，留存记录用
					plan.SetValByKey("PlanSta", "4");
					plan.Update();
				}

				//写入变更流程走完之后的从表数据到plan中，状态为未开始
				ExtAuditPlan en = new ExtAuditPlan();
				en.setMyPK(DBAccess.GenerGUID());
				en.Copy(en2701);
				en.SetValByKey("JiHuaDanHao", jhdh);//计划单号
				en.SetValByKey("PlanSta", "0");
				en.SetValByKey("WFState", "3");
				en.SetValByKey("WorkIDOf025", this.getWorkID());
				en.SetValByKey("RDT", DataType.getCurrentDateTime());
				en.SetValByKey("RecNo", WebUser.getNo());
				en.SetValByKey("RecName", WebUser.getName());
				en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
				en.SetValByKey("RecDeptName", WebUser.getDeptName());
				en.Insert();

				// 附件也要复制与ExtAuditPlan关联
				FrmAttachmentDBs dbs = new FrmAttachmentDBs();
				dbs.Retrieve("FK_FrmAttachment", "ND2701_AthShenHeBiaoZhunFuJian", "RefPKVal", this.getWorkID());
				for (FrmAttachmentDB athdb : dbs.ToJavaList())
				{
					FrmAttachmentDB dbnew = new FrmAttachmentDB();
					dbnew.Copy(athdb);
					dbnew.setMyPK( DBAccess.GenerGUID());
					dbnew.SetValByKey("RefPKVal", en.getMyPK());
					dbnew.SetValByKey("FK_MapData", "TS.QMS.ExtAuditPlan");
					dbnew.SetValByKey("FK_FrmAttachment", "TS.QMS.ExtAuditPlan_AthShenHeBiaoZhunFuJian");
					dbnew.Insert();

				}

			}
			return super.SendSuccess();
		}
		catch (RuntimeException ex)
		{
			Log.DebugWriteError("F025:"+ex.getMessage());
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


		return "";
	}

	public String ReturnAfter() throws Exception {
		if (this.getHisNode().getNodeID() == 2703)
		{
			GEEntity en2701 = new GEEntity("ND2701", this.getWorkID());
			String yuanWorkID = en2701.GetValStringByKey("YuanWorkID");
			ExtAuditPlans plans = new ExtAuditPlans();
			plans.Retrieve("WorkIDOf025", yuanWorkID, "PlanSta", 0);
			for (ExtAuditPlan plan : plans.ToJavaList())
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
