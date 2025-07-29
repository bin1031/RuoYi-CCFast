package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.port.Emp;
import bp.sys.*;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;

public class F025 extends FlowEventBase
{
	public F025() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		return ",025,027,";
	} //这个位置可以写多个流程编号 045，046，如果需要修改状态的都可以在这个位置增加流程编号

	// 重写节点运动事件.
	@Override
	public String SendWhen() {
		return "";
	}

	@Override
	public String SendSuccess() throws Exception {
		try
		{

			if (this.getHisNode().getNodeID() == 2503)
			{
				//写入数据流程发起数据.
				GEEntity en101 = new GEEntity("ND25Rpt", this.getWorkID());

				ExtAuditPlan en = new ExtAuditPlan();
				en.setMyPK (DBAccess.GenerGUID());
				en.Copy(en101);
				en.SetValByKey("WorkIDOF025", this.getWorkID());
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
				String yuanWorkID = en2701.GetValStringByKey("YuanWorkID");

				ExtAuditPlans plans = new ExtAuditPlans();
				plans.Retrieve("WorkIDOF025", yuanWorkID, "PlanSta", 0);
				for (ExtAuditPlan plan : plans.ToJavaList())
				{
					//设置任务计划状态为变更中
					plan.SetValByKey("PlanSta", "3");
					plan.Update();
				}
			}
			if (this.getHisNode().getNodeID() == 2703)
			{
				//修改原ExtAuditPlan中的此WorkIDOF025的数据，写入变更流程27走完之后数据到ExtAuditPlan中，状态为未开始
				GEEntity en2701 = new GEEntity("ND2701", this.getWorkID());
				String yuanWorkID = en2701.GetValStringByKey("YuanWorkID");

				ExtAuditPlans plans = new ExtAuditPlans();
				plans.Retrieve("WorkIDOF025", yuanWorkID, "PlanSta", 3);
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
				en.SetValByKey("PlanSta", "0");
				en.SetValByKey("WFState", "3");
				en.SetValByKey("WorkIDOF025", this.getWorkID());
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
			return super.SendSuccess();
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
			plans.Retrieve("WorkIDOF025", yuanWorkID, "PlanSta", 0);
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
