package bp.App.Qms;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.sys.GEDtl;
import bp.sys.GEDtls;
import bp.sys.GEEntity;
import bp.wf.FlowEventBase;
import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
评审管理
 */
public class F016 extends FlowEventBase
{
	public F016() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		if (SystemConfig.getCustomerNo().equals("QMS")) {
			return ",016,";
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
			GEEntity en1601 = new GEEntity("ND1601", this.getWorkID());
			// 年度、时间、地点、评审范围
			subject=en1601.GetValStringByKey("NianDu")+"年度，会议评审时间:"
					+en1601.GetValStringByKey("PingShenHuiYiShiJian")+"，会议评审地点:"
					+en1601.GetValStringByKey("PingShenHuiYiDiDian")+"，会议评审范围:"
					+en1601.GetValStringByKey("PingShenFanWei");
			bodyMessage ="业务单号："+en1601.GetValStringByKey("YeWuDanHao");

			startTime=DataType.getCurrentDateTimess();
			endTime=DataType.getCurrentDateTimess();
			location="";

			//预置的处理人,存储在this.HisGenerWorkFlow.getTodoEmps()
			String toempstr = DataType.IsNullOrEmpty(this.getJumpToEmps())? this.HisGenerWorkFlow.getTodoEmps() :this.getJumpToEmps();
			String ssoUlr ="";
			String[] todoemps =toempstr.split(";");
			for(String empNoName : todoemps){
				String[] emps = empNoName.split(",");
				Emp emp = new Emp(emps[0]);
				emp.Retrieve();
				emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
				ssoUlr = SignUtill.getSSOUrl(SystemConfig.getHostURL(), "MyView", "", emps[0],String.valueOf(this.getWorkID()),"0",String.valueOf(this.HisGenerWorkFlow.getNodeID()),"");

			}
			bodyMessage += "\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
			//发送OutLOOK邮件
			sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
			if (this.getHisNode().getNodeID() == 1601){

				String pingshenshijian = en1601.GetValStrByKey("PingShenHuiYiShiJian");
				if(!DataType.IsNullOrEmpty(pingshenshijian))
					pingshenshijian = pingshenshijian.replaceAll("-","");

				en1601.SetValByKey("YeWuDanHao", "GLPS" +pingshenshijian );

			}
			en1601.Update();
			//修改是否发送了  状态为 已发送，用于前端区分草稿数据
			DBAccess.RunSQL("Update ND16Rpt set IsSend = 1 where OID="+this.getWorkID());

		}
		catch (Exception ex)
		{
			return super.SendSuccess();
			// throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
		}
		return super.SendSuccess();
	}

	/**
	 保存后
	 */
	public String SaveAfter()
	{
		try
		{
			GEEntity en1601 = new GEEntity("ND1601", this.getWorkID());
			if (this.getHisNode().getNodeID() == 1601){

				en1601.SetValByKey("IsSend", "0");
				en1601.Update();
			}
		}
		catch (Exception ex)
		{
			return super.SaveAfter();
			// throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
		}

		return null;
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
		try {
			//过程计划、体系计划：流程结束后，需要发邮件提醒给审核员，提醒具体几月份月份有个计划执行；
			String subject;
			String bodyMessage = "";
			String startTime = "";
			String endTime = "";
			String location = "";
			List<String> emailTolist = new ArrayList<>();
			//发送成功后发送邮件
			if ("001".equals(this.getHisNode().getFlowNo())) {
				GEEntity en101 = new GEEntity("ND101", this.getWorkID());
				GEDtls dtls = new GEDtls("ND101JiHua", this.getWorkID());

				for (GEDtl dtl : dtls.ToJavaList()) {
					//获取月份、审核员
					String yf = dtl.GetValStringByKey("YueFen");
					String shenHeYuan = dtl.GetValStringByKey("SQL_ShenHeYuan");

					subject = "来自QMS：您有一条过程计划提醒信息";
					bodyMessage = "您有计划任务，需要在" + yf + "月份执行,业务单号：" + en101.GetValStringByKey("JiHuaDanHao");

					startTime = DataType.getCurrentDateTimess();
					endTime = DataType.getCurrentDateTimess();
					location = "";

					Emp emp = new Emp(shenHeYuan);
					emp.Retrieve();
					emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com

					//发送OutLOOK邮件
					sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
				}
			}
			if ("022".equals(this.getHisNode().getFlowNo())) {
				GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
				GEDtls dtls = new GEDtls("ND2201JiHua", this.getWorkID());

				for (GEDtl dtl : dtls.ToJavaList()) {
					//获取月份、审核员
					String yf = dtl.GetValStringByKey("YueFen");
					String shenHeYuan = dtl.GetValStringByKey("SQL_ShenHeYuan");

					subject = "来自QMS：您有一条过程计划变更提醒信息";
					bodyMessage = "您有计划任务，需要在" + yf + "月份执行,业务单号：" + en2201.GetValStringByKey("JiHuaDanHao");

					startTime = DataType.getCurrentDateTimess();
					endTime = DataType.getCurrentDateTimess();
					location = "";

					Emp emp = new Emp(shenHeYuan);
					emp.Retrieve();
					emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com

					//发送OutLOOK邮件
					sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
				}
			}
		}catch(Exception ex){
			Log.DebugWriteError("F016:"+ex.getMessage());
			return super.SendError();
			}
		return "";
	}


	public String ReturnBefore()
	{
		try
		{
			//退回时判断是否是子线程的退回，如果是判断从表中的是否合格，如果选择了是就不让退回，返回信息提示您已选择了合格，请重新选择。如果否，则正常退回。
			if (this.getHisNode().getNodeID() == 1605)
			{
				//获取子线程主表数据
				GEEntity en2201 = new GEEntity("ND1607", this.getWorkID());
				//获取主线程从表数据
				String sql = "SELECT ShiFouHeGe FROM nd1601pingshenguanlicongbi WHERE FID = "+en2201.GetValStringByKey("FID")+" AND CanJiaRen ='"+en2201.GetValStringByKey("Rec")+"'";
				DataTable dt = DBAccess.RunSQLReturnTable(sql);
				for (DataRow dr : dt.Rows) {
					if (Integer.parseInt(dr.getValue("ShiFouHeGe").toString()) == 0)//0  合格  1 不合格
					{
						return "err@该参会人的信息您已选择了合格，请重新选择是否合格后再执行退回操作。";
					}
				}
			}
		}catch (Exception e){
			Log.DebugWriteError("F016中ReturnBefore方法:"+e.getMessage());
			e.printStackTrace();
			return "@err:F016中ReturnBefore方法报错:"+e.getMessage();
		}

		return null;
	}
	public String ReturnAfter() throws Exception {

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
