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

import static bp.tools.EmailToOutLookCalendarUtils.*;
/*
过程、过程变更
 */
public class F001 extends FlowEventBase
{
	public F001() throws Exception {
		super();
	}
	public static String AppName="QMS";
	@Override
	public String getFlowMark()
	{
		if (SystemConfig.getCustomerNo().equals(AppName)) {
			return ",001,022,";
		}
		return "";
	} //这个位置可以写多个流程编号 045，046，如果需要修改状态的都可以在这个位置增加流程编号

	// 重写节点运动事件.
	@Override
	public String SendWhen()  {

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
			if("001".equals(this.getHisNode().getFlowNo())){

				GEEntity en101 = new GEEntity("ND101", this.getWorkID());

				subject="您有一条待办信息：过程审核计划需要您审批";
				bodyMessage ="业务单号："+en101.GetValStringByKey("JiHuaDanHao");

				startTime=DataType.getCurrentDateTimess();
				endTime=DataType.getCurrentDateTimess();
				location="";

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
			if("022".equals(this.getHisNode().getFlowNo())){

				GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());

				subject="您有一条待办信息：过程变更审核计划需要您审批";
				bodyMessage ="业务单号："+en2201.GetValStringByKey("JiHuaDanHao");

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

			if (this.getHisNode().getNodeID() == 101){
				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmssSSS");
				String formattedDateTime = LocalDateTime.now().format(formatter);

				GEEntity en101 = new GEEntity("ND101", this.getWorkID());
				if(DataType.IsNullOrEmpty(en101.GetValStringByKey("JiHuaDanHao"))){
					en101.SetValByKey("JiHuaDanHao", "JH" + formattedDateTime + DBAccess.GenerGUID().substring(0, 4));
					en101.Update();
				}
			}
			if (this.getHisNode().getNodeID() == 103)
			{
				//写入数据流程发起数据.
				GEDtls dtls = new GEDtls("ND101JiHua", this.getWorkID());

				GEEntity en101 = new GEEntity("ND101", this.getWorkID());
				String nd = en101.GetValStringByKey("NianDu");
				//String jhdh = en101.GetValStringByKey("JiHuaDanHao");
				GenerWorkFlow gwf = new GenerWorkFlow(this.getWorkID());

				Emp empStart = new Emp(gwf.getStarter());

				for (GEDtl dtl : dtls.ToJavaList())
				{

					String yf = dtl.GetValStringByKey("YueFen");
					Plan en = new Plan();
					en.setMyPK(DBAccess.GenerGUID());
					en.SetValByKey("ND", nd); //年度
					en.setWorkIDOf001 (this.getWorkID());
					en.Copy(dtl);
					en.SetValByKey("YF", yf); //月份.
					en.SetValByKey("JiHuaDanHao", "JH" + nd + yf + DataType.randomThree());//计划单号
//
//					en.SetValByKey("Customer", dtl.GetValStringByKey("SQL_KeHu")); //客户编号
//					en.SetValByKey("CustomerText", dtl.GetValStringByKey("SQL_KeHuT")); //客户名称
//					en.SetValByKey("ProType", dtl.GetValStringByKey("SQL_ChanPinLeiBie")); //产品类别
//					en.SetValByKey("ProTypeT", dtl.GetValStringByKey("SQL_ChanPinLeiBieT")); //产品类别
//					en.SetValByKey("Product", dtl.GetValStringByKey("SQL_ChanPinLieBiao")); //产品
//					en.SetValByKey("ProductT", dtl.GetValStringByKey("SQL_ChanPinLieBiaoT")); //产品
//					en.SetValByKey("Standard", SQL_Standard); //标准
//					en.SetValByKey("StandardItem", dtl.GetValStringByKey("TiaoKuan")); //条款
//					en.SetValByKey("CheckerNo", dtl.GetValStringByKey("SQL_ShenHeYuan")); //审核人
//					en.SetValByKey("CheckerNoT", dtl.GetValStringByKey("SQL_ShenHeYuanT")); //审核人
//					en.SetValByKey("BeiZhu", dtl.GetValStringByKey("BeiZhu")); //备注

					en.SetValByKey("RDT", DataType.getCurrentDateTime());
					en.SetValByKey("RecNo", empStart.getNo());
					en.SetValByKey("RecName", empStart.getName());
					en.SetValByKey("RecDeptNo", empStart.getDeptNo());
					en.SetValByKey("RecDeptName", empStart.getDeptText());

					en.Insert();
				}

			}
			if (this.getHisNode().getNodeID() == 2201)
			{
				GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
				String yuanWorkID = en2201.GetValStringByKey("YuanWORKID");

				Plans plans = new Plans();
				plans.Retrieve("WorkIDOf001", yuanWorkID, "PlanSta", 0);
				for (Plan plan : plans.ToJavaList())
				{
					//设置任务计划状态为变更中
					plan.SetValByKey("PlanSta", "3");
					plan.Update();
				}
			}
			if (this.getHisNode().getNodeID() == 2203)
			{
				//修改原Plan中的此WorkIDOf001的数据，写入变更流程走完之后的从表数据到plan中，状态为未开始
				GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
				String yuanWorkID = en2201.GetValStringByKey("YuanWORKID");
				String nd = en2201.GetValStringByKey("NianDu");
				//String jhdh = en2201.GetValStringByKey("JiHuaDanHao");

				Plans plans = new Plans();
				//获取Plan状态为3已变更的变为已废弃
				plans.Retrieve("WorkIDOf001", yuanWorkID, "PlanSta", 3);
				for (Plan plan : plans.ToJavaList())
				{
					//设置任务计划状态为已作废，列表不再显示，留存记录用
					plan.SetValByKey("PlanSta", "4");
					plan.Update();
				}

				//写入变更流程走完之后的从表数据到plan中，状态为未开始
				GEDtls dtls = new GEDtls("ND2201JiHua", this.getWorkID());

				for (GEDtl dtl : dtls.ToJavaList())
				{
					String yf = dtl.GetValStringByKey("YueFen");

					Plan en = new Plan();
					en.Copy(dtl);
					en.setMyPK(DBAccess.GenerGUID());

					en.setWorkIDOf001(Long.parseLong(yuanWorkID));

					en.SetValByKey("ND", nd); //年度
					en.SetValByKey("YF", yf); //月份.
					en.SetValByKey("JiHuaDanHao", "JH" + nd + yf + DataType.randomThree());//计划单号
					en.SetValByKey("PlanSta", 0); //计划状态:未开始
//					en.SetValByKey("Customer", dtl.GetValStringByKey("SQL_KeHu")); //客户编号
//					en.SetValByKey("CustomerText", dtl.GetValStringByKey("SQL_KeHuT")); //客户名称
//					en.SetValByKey("ProType", dtl.GetValStringByKey("SQL_ChanPinLeiBie")); //产品类别
//					en.SetValByKey("ProTypeT", dtl.GetValStringByKey("SQL_ChanPinLeiBieT")); //产品类别
//					en.SetValByKey("Product", dtl.GetValStringByKey("SQL_ChanPinLieBiao")); //产品
//					en.SetValByKey("ProductT", dtl.GetValStringByKey("SQL_ChanPinLieBiaoT")); //产品
//					en.SetValByKey("Standard", SQL_Standard); //标准
//					en.SetValByKey("StandardItem", dtl.GetValStringByKey("TiaoKuan")); //条款
//					en.SetValByKey("CheckerNo", dtl.GetValStringByKey("SQL_ShenHeYuan")); //审核人
//					en.SetValByKey("CheckerNoT", dtl.GetValStringByKey("SQL_ShenHeYuanT")); //审核人
//					en.SetValByKey("BeiZhu", dtl.GetValStringByKey("BeiZhu")); //备注
					en.SetValByKey("RDT", DataType.getCurrentDateTime());
					en.SetValByKey("RecNo", WebUser.getNo());
					en.SetValByKey("RecName", WebUser.getName());
					en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
					en.SetValByKey("RecDeptName", WebUser.getDeptName());

					en.Insert();
			}
			return super.SendSuccess();
			}
			return super.SendSuccess();
		}
		catch (Exception ex)
		{
			Log.DebugWriteError("F001:"+ex.getMessage());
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
		//过程计划、体系计划：流程结束后，需要发邮件提醒给审核员，提醒具体几月份月份有个计划执行；
		String subject;
		String bodyMessage="";
		String startTime="";
		String endTime="";
		String location="";
		List<String> emailTolist = new ArrayList<>();
		//发送成功后发送邮件
		if("001".equals(this.getHisNode().getFlowNo())){
			GEEntity en101 = new GEEntity("ND101", this.getWorkID());
			GEDtls dtls = new GEDtls("ND101JiHua", this.getWorkID());

			for (GEDtl dtl : dtls.ToJavaList()) {
				//获取月份、审核员
				String yf = dtl.GetValStringByKey("YueFen");
				String shenHeYuan = dtl.GetValStringByKey("SQL_ShenHeYuan");

				subject="来自QMS：您有一条过程计划提醒信息";
				bodyMessage ="您有计划任务，需要在"+yf+"月份执行,业务单号："+en101.GetValStringByKey("JiHuaDanHao");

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
		if("022".equals(this.getHisNode().getFlowNo())){
			GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
			GEDtls dtls = new GEDtls("ND2201JiHua", this.getWorkID());

			for (GEDtl dtl : dtls.ToJavaList()) {
				//获取月份、审核员
				String yf = dtl.GetValStringByKey("YueFen");
				String shenHeYuan = dtl.GetValStringByKey("SQL_ShenHeYuan");

				subject="来自QMS：您有一条过程计划变更提醒信息";
				bodyMessage ="您有计划任务，需要在"+yf+"月份执行,业务单号："+en2201.GetValStringByKey("JiHuaDanHao");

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
		if (this.getHisNode().getNodeID() == 2202)
		{
			GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
			String yuanWorkID = en2201.GetValStringByKey("YuanWORKID");
			Plans plans = new Plans();
			plans.Retrieve("WorkIDOf001", yuanWorkID, "PlanSta", 0);
			for (Plan plan : plans.ToJavaList())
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
