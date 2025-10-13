package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.da.Log;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.sys.FrmAttachmentDB;
import bp.sys.FrmAttachmentDBs;
import bp.sys.GEEntity;
import bp.tools.DateUtils;
import bp.web.WebUser;
import bp.wf.FlowEventBase;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Random;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
行动项
 */
public class F030 extends FlowEventBase
{
	public F030() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		if (SystemConfig.getCustomerNo().equals("QMS")) {
			return ",030,";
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
			if("030".equals(this.getHisNode().getFlowNo())){

				GEEntity en3001 = new GEEntity("ND30Rpt", this.getWorkID());

				subject="您有一条待办信息：行动项流程审批需要您审批";
				bodyMessage ="业务单号："+en3001.GetValStringByKey("XDXDanHao");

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

			if (this.getHisNode().getNodeID() == 3001)
			{
				String XDXDanHao = this.GetValStr("XDXDanHao");

				// 如果业务单号为空，代表不是从台账过来的数据，是点工具栏按钮直接发起的流程
				if (DataType.IsNullOrEmpty(XDXDanHao))
				{
					Random random = new Random();
					String randomNum = String.format("%03d", random.nextInt(10000));
					String danhao = "XDX" + DateUtils.format(new Date(), "yyyyMMdd") + randomNum;
					GEEntity en3001 = new GEEntity("ND30Rpt", this.getWorkID());
					en3001.Retrieve();
					en3001.SetValByKey("XDXDanHao",danhao);
					en3001.Update();

					//回写到台账表，显示到台账,修改台账已发起状态为1
					ActionItem en = new ActionItem();
					en.setMyPK(DBAccess.GenerGUID());
					en.Copy(en3001);
					en.SetValByKey("XDXDanHao", danhao);
					en.SetValByKey("IsFlowSta", 1);
					en.SetValByKey("WorkIDOf030",this.getWorkID());
					en.SetValByKey("RecNo", WebUser.getNo());
					en.SetValByKey("RecName", WebUser.getName());
					en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
					en.SetValByKey("RecDeptName", WebUser.getDeptName());
					en.SetValByKey("RDT", DataType.getCurrentDateTime());
					en.Insert();

				}
				else
				{
					//修改台账已发起状态为1
					ActionItem en = new ActionItem();
					en.Retrieve("XDXDanHao", XDXDanHao);
					en.SetValByKey("WorkIDOf030", this.getWorkID());
					en.SetValByKey("FlowEndNode", this.HisGenerWorkFlow.getNodeID());
					en.SetValByKey("FlowEndNodeName", this.HisGenerWorkFlow.getNodeName());
					en.SetValByKey("IsFlowSta", 1);
					en.SetValByKey("RDT", DataType.getCurrentDateTime());
					en.Update();

				}
			}
			if (this.getHisNode().getNodeID() == 3002)
			{
				//02节点发送说明证据已上传，回写证据上传日期
				ActionItem en = new ActionItem();
				en.Retrieve("WorkIDOf030",this.getWorkID());
				en.SetValByKey("CloseRiQi", DataType.getCurrentDate());
				en.SetValByKey("FlowEndNode", this.HisGenerWorkFlow.getNodeID());
				en.SetValByKey("FlowEndNodeName", this.HisGenerWorkFlow.getNodeName());
				en.Update();

				// 附件也要复制与ExtAuditPlan关联
				FrmAttachmentDBs dbs = new FrmAttachmentDBs();
				dbs.Retrieve("FK_FrmAttachment", "ND3002_AthZhengJuShangChuan", "RefPKVal", this.getWorkID());
				for (FrmAttachmentDB athdb : dbs.ToJavaList())
				{
					FrmAttachmentDB dbnew = new FrmAttachmentDB();
					dbnew.Copy(athdb);
					dbnew.setMyPK( DBAccess.GenerGUID());
					dbnew.SetValByKey("RefPKVal", en.getMyPK());
					dbnew.SetValByKey("FK_MapData", "TS.QMS.ActionItem");
					dbnew.SetValByKey("FK_FrmAttachment", "TS.QMS.ActionItem_AthShangChuanZhengJu");
					dbnew.Insert();

				}
			}
			if (this.getHisNode().getNodeID() == 3003)
			{
				ActionItem en = new ActionItem();
				en.Retrieve("WorkIDOf030",this.getWorkID());
				en.SetValByKey("FlowEndNode", this.HisGenerWorkFlow.getNodeID());
				en.SetValByKey("FlowEndNodeName", this.HisGenerWorkFlow.getNodeName());
				en.Update();

			}
			return super.SendSuccess();
		}
		catch (RuntimeException ex)
		{
			Log.DebugWriteError("F030:"+ex.getMessage());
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

		//流程完成后回写行动项状态为完成
		ActionItem en = new ActionItem();
		en.SetValByKey("ActionItemSta", 1);
		en.Update();
		return "";
	}

	public String ReturnAfter() throws Exception {
		if (this.getHisNode().getNodeID() == 3001)
		{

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
