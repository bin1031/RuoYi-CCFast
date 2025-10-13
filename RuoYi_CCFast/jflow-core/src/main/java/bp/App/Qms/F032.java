package bp.App.Qms;

import bp.da.DataType;
import bp.da.Log;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.sys.GEEntity;
import bp.wf.FlowEventBase;

import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

public class F032 extends FlowEventBase
{
	public F032() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		if (SystemConfig.getCustomerNo().equals("QMS")) {
			return "032";
		}
		return "";

	} //这个位置可以写多个流程编号 045，046，如果需要修改状态的都可以在这个位置增加流程编号

	// 重写节点运动事件.
	@Override
	public String SendWhen() throws Exception {
		//五问五答的校验
		if (this.getHisNode().getNodeID() == 3203) {
			//获取32号流程KPI流程数据
			GEEntity en3203 = new GEEntity("ND3203", this.getWorkID());//kpi数据
			en3203.Retrieve();
			String da1 = en3203.GetValStringByKey("Da1");
			String da2 = en3203.GetValStringByKey("Da2");
			String da3 = en3203.GetValStringByKey("Da3");
			String da4 = en3203.GetValStringByKey("Da4");
			String da5 = en3203.GetValStringByKey("Da5");
			String wen2 = en3203.GetValStringByKey("Wen2");
			String wen3 = en3203.GetValStringByKey("Wen3");
			String wen4 = en3203.GetValStringByKey("Wen4");
			String wen5 = en3203.GetValStringByKey("Wen5");
			// 第一优先级：检查问题是否包含答案
			if (!DataType.IsNullOrEmpty(wen2) && !wen2.contains(da1)) {
				throw new Exception("err@问2必须包含答1的全部内容（\"" + da1 + "\");如果不包含,请点击引用\"答1\"");
			} else if (!DataType.IsNullOrEmpty(wen3) && !wen3.contains(da2)) {
				throw new Exception("err@问3必须包含答2的全部内容(\"" + da2 + "\");如果不包含,请点击引用\"答2\"");
			} else if (!DataType.IsNullOrEmpty(wen4) && !wen4.contains(da3)) {
				throw new Exception("err@问4必须包含答3的全部内容(\"" + da3 + "\");如果不包含,请点击引用\"答3\"");
			} else if (!DataType.IsNullOrEmpty(wen5) && !wen5.contains(da4)) {
				throw new Exception("err@问5必须包含答4的全部内容(\"" + da4 + "\");如果不包含,请点击引用\"答4\"");
			}
			// 第二优先级：检查必填项是否为空
			else if (!DataType.IsNullOrEmpty(da2) && DataType.IsNullOrEmpty(wen2)) {
				throw new Exception("err@答2已填写，问2不能为空，请点击引用\"答1\"");
			} else if (!DataType.IsNullOrEmpty(da3) && DataType.IsNullOrEmpty(wen3)) {
				throw new Exception("err@答3已填写，问3不能为空，请点击引用\"答2\"");
			} else if (!DataType.IsNullOrEmpty(da4) && DataType.IsNullOrEmpty(wen4)) {
				throw new Exception("err@答4已填写，问4不能为空，请点击引用\"答3\"");
			} else if (!DataType.IsNullOrEmpty(da5) && DataType.IsNullOrEmpty(wen5)) {
				throw new Exception("err@答5已填写，问5不能为空，请点击引用\"答4\"");
			}
			// 第三优先级：检查问题填写后答案是否必填
			else if (!DataType.IsNullOrEmpty(wen2) && DataType.IsNullOrEmpty(da2)) {
				throw new Exception("err@问2已填写，答2必填！");
			} else if (!DataType.IsNullOrEmpty(wen3) && DataType.IsNullOrEmpty(da3)) {
				throw new Exception("err@问3已填写，答3必填！");
			} else if (!DataType.IsNullOrEmpty(wen4) && DataType.IsNullOrEmpty(da4)) {
				throw new Exception("err@问4已填写，答4必填！");
			} else if (!DataType.IsNullOrEmpty(wen5) && DataType.IsNullOrEmpty(da5)) {
				throw new Exception("err@问5已填写，答5必填！");
			}
		}

		return "";
	}

	@Override
	public String SendSuccess() throws Exception {
		try
		{
			String subject;//邮件主题
			String bodyMessage="";//邮件内容
			String startTime="";//会议开始时间和日历有关
			String endTime="";//会议结束时间和日历有关
			String location="";//会议地点和日历有关
			List<String> emailTolist = new ArrayList<>();//邮件接收人
			//发送OutLOOK邮件
			GEEntity en3201 = new GEEntity("ND3201", this.getWorkID());//问题流程数据

			subject="您有一条待办信息：KPI流程需要您处理";
			bodyMessage ="";

			startTime=DataType.getCurrentDateTimess();//当前时间
			endTime=DataType.getCurrentDateTimess();//当前时间
			location="";//地点

			String toempstr = DataType.IsNullOrEmpty(this.getJumpToEmps())? this.HisGenerWorkFlow.getTodoEmps() :this.getJumpToEmps();//接收人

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

			//发送OutLOOK邮件
//			sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);

			return super.SendSuccess();
		}
		catch (Exception ex)
		{
			Log.DebugWriteError("F032:"+ex.getMessage());
			return super.SendError();
			// throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
		}




	}

	//保存后事件
	public String SaveAfter()  {
        return "";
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
//退回后，邮件提醒
	public String ReturnAfter() throws Exception {

		try
		{
			String subject;//邮件主题
			String bodyMessage="";//邮件内容
			String startTime="";//会议开始时间和日历有关
			String endTime="";//会议结束时间和日历有关
			String location="";//会议地点和日历有关
			List<String> emailTolist = new ArrayList<>();//邮件接收人
			//发送OutLOOK邮件
			GEEntity en3201 = new GEEntity("ND3201", this.getWorkID());//问题流程数据

			subject="您有一条退回待办信息：KPI流程需要您处理";
			bodyMessage ="";

			startTime=DataType.getCurrentDateTimess();//当前时间
			endTime=DataType.getCurrentDateTimess();//当前时间
			location="";//地点

			String toempstr = DataType.IsNullOrEmpty(this.getJumpToEmps())? this.HisGenerWorkFlow.getTodoEmps() :this.getJumpToEmps();//接收人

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

			//发送OutLOOK邮件
//			sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);

			return super.ReturnAfter();
		}
		catch (Exception ex)
		{
			Log.DebugWriteError("F032:"+ex.getMessage());
			return super.SendError();
			// throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
		}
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
