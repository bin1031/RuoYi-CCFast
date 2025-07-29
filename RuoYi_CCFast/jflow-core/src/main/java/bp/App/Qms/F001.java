package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.port.Emp;
import bp.sys.GEDtl;
import bp.sys.GEDtls;
import bp.sys.GEEntity;
import bp.sys.MapData;
import bp.tools.MessageInfo;
import bp.wf.Dev2Interface;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.*;

public class F001 extends FlowEventBase
{
	public F001() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		return ",001,022,";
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
			String subject="计划流程";
			String bodyMessage="通知：您有待办信息需要处理";
			String startTime="";
			String endTime="";
			String location="";
			String emailTo="";
			String mypk="";
			//发送OutLOOK邮件
			//sendMailTest();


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
				String jhdh = en101.GetValStringByKey("JiHuaDanHao");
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
					en.SetValByKey("JiHuaDanHao", jhdh);//计划单号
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
				String jhdh = en2201.GetValStringByKey("JiHuaDanHao");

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
					en.SetValByKey("JiHuaDanHao", jhdh);//计划单号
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

					en.Insert();
			}
			return super.SendSuccess();
			}
			return super.SendSuccess();
		}
		catch (Exception ex)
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
