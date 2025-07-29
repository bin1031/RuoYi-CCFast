package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.port.Emp;
import bp.sys.GEDtl;
import bp.sys.GEDtls;
import bp.sys.GEEntity;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class F006 extends FlowEventBase
{
	public F006() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		return ",006,023,";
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
				String jhdh = en101.GetValStringByKey("JiHuaDanHao");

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
					en.SetValByKey("JiHuaDanHao", jhdh);//计划单号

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
				String jhdh = en2301.GetValStringByKey("JiHuaDanHao");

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
					en.SetValByKey("JiHuaDanHao", jhdh);//计划单号

//					en.SetValByKey("NeiWaiBuShenHe", dtl.GetValStringByKey("NeiWaiBuShenHe")); //内外部审核
//					en.SetValByKey("ShenHeTiXi", dtl.GetValStringByKey("ShenHeTiXi")); //审核体系
//					en.SetValByKey("TiXiShenHeYuan", dtl.GetValStringByKey("SQL_TiXiShenHeYuan")); //审核人
//					en.SetValByKey("TiXiShenHeYuanT", dtl.GetValStringByKey("SQL_TiXiShenHeYuanT")); //审核人
//					en.SetValByKey("BeiZhu", dtl.GetValStringByKey("BeiZhu")); //备注
					en.SetValByKey("RDT", DataType.getCurrentDateTime());

					en.Insert();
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
