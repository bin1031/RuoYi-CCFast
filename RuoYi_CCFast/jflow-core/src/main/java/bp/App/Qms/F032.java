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
	public String SendWhen()  {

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
