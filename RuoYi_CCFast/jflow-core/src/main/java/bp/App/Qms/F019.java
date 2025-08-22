package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataTable;
import bp.da.DataType;
import bp.da.Log;
import bp.port.Emp;
import bp.sys.GEDtl;
import bp.sys.GEDtls;
import bp.sys.GEEntity;
import bp.tools.MessageInfo;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;
import bp.wf.Node;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.*;

public class F019 extends FlowEventBase
{
	public F019() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		return "019";
	} //这个位置可以写多个流程编号 045，046，如果需要修改状态的都可以在这个位置增加流程编号

	// 重写节点运动事件.
	@Override
	public String SendWhen()  {
//		try {
//			if (this.getHisNode().getNodeID() == 1903) {
//				//获取19号流程问题流程数据
//				GEEntity en1903 = new GEEntity("ND1903", this.getWorkID());//问题流程数据
//				en1903.Retrieve();
//				String da1 = en1903.GetValStringByKey("Da1");
//				String da2 = en1903.GetValStringByKey("Da2");
//				String da3 = en1903.GetValStringByKey("Da3");
//				String da4 = en1903.GetValStringByKey("Da4");
//				String da5 = en1903.GetValStringByKey("Da5");
//				String wen2 = en1903.GetValStringByKey("Wen2");
//				String wen3 = en1903.GetValStringByKey("Wen3");
//				String wen4 = en1903.GetValStringByKey("Wen4");
//				String wen5 = en1903.GetValStringByKey("Wen5");
//				// 第一优先级：检查问题是否包含答案
//				if (!DataType.IsNullOrEmpty(wen2) && !wen2.contains(da1)) {
////					this.SucessInfo = "err@问2必须包含答1的全部内容（\\\"\" + da1 + \"\\\");如果不包含,请点击引用\\\"答1\\\"";
////					return;
//
//					throw new Exception( "err@问2必须包含答1的全部内容（\"" + da1 + "\");如果不包含,请点击引用\"答1\"");
////							"err@问2必须包含答1的全部内容（\"" + da1 + "\");如果不包含,请点击引用\"答1\"";
//				} else if (!DataType.IsNullOrEmpty(wen3) && !wen3.contains(da2)) {
//					return "err@问3必须包含答2的全部内容(\"" + da2 + "\");如果不包含,请点击引用\"答2\"";
//				} else if (!DataType.IsNullOrEmpty(wen4) && !wen4.contains(da3)) {
//					return "err@问4必须包含答3的全部内容(\"" + da3 + "\");如果不包含,请点击引用\"答3\"";
//				} else if (!DataType.IsNullOrEmpty(wen5) && !wen5.contains(da4)) {
//					return "err@问5必须包含答4的全部内容(\"" + da4 + "\");如果不包含,请点击引用\"答4\"";
//				}
//               // 第二优先级：检查必填项是否为空
//				else if (!DataType.IsNullOrEmpty(da2) && DataType.IsNullOrEmpty(wen2)) {
//					return "err@答2已填写，问2不能为空，请点击引用\"答1\"";
//				} else if (!DataType.IsNullOrEmpty(da3) && DataType.IsNullOrEmpty(wen3)) {
//					return "err@答3已填写，问3不能为空，请点击引用\"答2\"";
//				} else if (!DataType.IsNullOrEmpty(da4) && DataType.IsNullOrEmpty(wen4)) {
//					return "err@答4已填写，问4不能为空，请点击引用\"答3\"";
//				} else if (!DataType.IsNullOrEmpty(da5) && DataType.IsNullOrEmpty(wen5)) {
//					return "err@答5已填写，问5不能为空，请点击引用\"答4\"";
//				}
//               // 第三优先级：检查问题填写后答案是否必填
//				else if (!DataType.IsNullOrEmpty(wen2) && DataType.IsNullOrEmpty(da2)) {
//					return "err@问2已填写，答2必填！";
//				} else if (!DataType.IsNullOrEmpty(wen3) && DataType.IsNullOrEmpty(da3)) {
//					return "err@问3已填写，答3必填！";
//				} else if (!DataType.IsNullOrEmpty(wen4) && DataType.IsNullOrEmpty(da4)) {
//					return "err@问4已填写，答4必填！";
//				} else if (!DataType.IsNullOrEmpty(wen5) && DataType.IsNullOrEmpty(da5)) {
//					return "err@问5已填写，答5必填！";
//				}
//			}
//		}catch (Exception e){
//			Log.DebugWriteError("F019:"+e.getMessage());
//			return "@err:F019中SendWhen方法报错:"+e.getMessage();
//		}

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
			GEEntity en1901 = new GEEntity("ND1901", this.getWorkID());//问题流程数据

			subject="您有一条待办信息：问题台账需要您审批";
			bodyMessage ="业务单号："+en1901.GetValStringByKey("ProblemID");//业务单号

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
			}

			//发送OutLOOK邮件
			sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
			//整个流程都需要更新当前节点处理人，当前节点名称
			ProblemTZ problemTZ = new ProblemTZ();
			problemTZ.Retrieve("WorkIDOf019",en1901.GetValStringByKey("OID"));
			DataTable dtGWF = DBAccess.RunSQLReturnTable("SELECT WorkID,FK_Node,NodeName,TodoEmps FROM WF_GenerWorkFlow WHERE WorkID=" + this.getWorkID());
			problemTZ.SetValByKey("NodeName", en1901.GetValStringByKey("FlowEndNodeName"));//当前节点
			problemTZ.SetValByKey("NodeWho", dtGWF.Rows.get(0).getValue("TodoEmps").toString());//获取当前处理人
			problemTZ.Update();

			return super.SendSuccess();
		}
		catch (Exception ex)
		{
			Log.DebugWriteError("F019:"+ex.getMessage());
			return super.SendError();
			// throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
		}




	}

	//保存后事件
	public String SaveAfter()  {
		try
		{
			//获取19号流程问题流程数据
			GEEntity en1901 = new GEEntity("ND1901", this.getWorkID());//问题流程数据
			en1901.Retrieve();
			//整个流程都需要更新当前节点处理人，当前节点名称
			ProblemTZ problemTZ = new ProblemTZ();
			problemTZ.Retrieve("WorkIDOf019",en1901.GetValStringByKey("OID"));
			if (this.getHisNode().getNodeID() == 1901){
                //获取问题台账全部数据
				ProblemTZs problemTZs = new ProblemTZs();
				problemTZs.Retrieve("ProblemID", en1901.GetValStringByKey("ProblemID"));
				//保存后，新建问题台账,先查一下问题台账是否已经存在这个业务单号，如果不存在则新建
					if (problemTZs.size() == 0) {
						problemTZ.setMyPK(DBAccess.GenerGUID());
						problemTZ.Copy(en1901);
						problemTZ.SetValByKey("WorkIDOf019", this.getWorkID());//是否重复
						problemTZ.SetValByKey("WTSta", 0); //审批状态
						problemTZ.SetValByKey("CaoZuoYuan2", "");//措施责任人
						problemTZ.SetValByKey("RDT", en1901.GetValStringByKey("SQRQ"));//创建日期
						problemTZ.SetValByKey("NodeName", "创建问题");//当前节点
						problemTZ.Insert();
					}else {
						//更新台账中已有的台账
						problemTZ.Copy(en1901);
						problemTZ.SetValByKey("WTSta", 0); //审批状态
						problemTZ.SetValByKey("WorkIDOf019", this.getWorkID());//是否重复
						problemTZ.SetValByKey("CaoZuoYuan2", "");//措施责任人
						problemTZ.SetValByKey("RDT", en1901.GetValStringByKey("SQRQ"));//创建日期
						problemTZ.SetValByKey("NodeName", "创建问题");//当前节点
						problemTZ.Update();
					}
			} else if (this.getHisNode().getNodeID() == 1902){
				try {
					GEEntity en1902 = new GEEntity("ND19Rpt", this.getWorkID());
					en1902.Retrieve();
					problemTZ.SetValByKey("ZeRenRenT", en1902.GetValStringByKey("ZeRenRenT"));
					problemTZ.SetValByKey("ZeRenRen", en1902.GetValStringByKey("ZeRenRen"));
					problemTZ.Update();
				}catch (Exception ex){
					return "更新台账失败";
				}
			}else if(this.getHisNode().getNodeID() == 1904 || this.getHisNode().getNodeID() == 1905){

				try {
					GEEntity en1904 = new GEEntity("ND19Rpt", this.getWorkID());
					en1904.Retrieve();
					problemTZ.SetValByKey("WenJianBianHao", en1904.GetValStringByKey("WenJianBianHao"));
					problemTZ.SetValByKey("WenJianBianHaoT", en1904.GetValStringByKey("WenJianBianHaoT"));
					problemTZ.SetValByKey("WenJianMingCheng", en1904.GetValStringByKey("WenJianMingCheng"));
					problemTZ.SetValByKey("FenLeiLuJing", en1904.GetValStringByKey("FenLeiLuJing"));
					problemTZ.SetValByKey("BanBenHao", en1904.GetValStringByKey("BanBenHao"));
					problemTZ.SetValByKey("LiuChengZhuangTai", en1904.GetValStringByKey("LiuChengZhuangTai"));
					problemTZ.Update();
				}catch (Exception ex){
					return "更新台账失败";
				}
			}else if (this.getHisNode().getNodeID() == 1906) {
				try {
					GEEntity en1906 = new GEEntity("ND19Rpt", this.getWorkID());
					en1906.Retrieve();
					problemTZ.SetValByKey("GenBenYuanYinJieGuo", en1906.GetValStringByKey("GenBenYuanYinJieGuo")); //根本原因结果
					problemTZ.Update();
				}catch (Exception ex){
					return "更新台账失败";
				}
			} else if (this.getHisNode().getNodeID() == 1907) {
				try {
					GEEntity en1907 = new GEEntity("ND19Rpt", this.getWorkID());
					en1907.Retrieve();
					problemTZ.SetValByKey("WenJianBianHao", en1907.GetValStringByKey("WenJianBianHao"));
					problemTZ.SetValByKey("WenJianBianHaoT", en1907.GetValStringByKey("WenJianBianHaoT"));
					problemTZ.SetValByKey("WenJianMingCheng", en1907.GetValStringByKey("WenJianMingCheng"));
					problemTZ.SetValByKey("FenLeiLuJing", en1907.GetValStringByKey("FenLeiLuJing"));
					problemTZ.SetValByKey("BanBenHao", en1907.GetValStringByKey("BanBenHao"));
					problemTZ.SetValByKey("LiuChengZhuangTai", en1907.GetValStringByKey("LiuChengZhuangTai"));
					problemTZ.SetValByKey("ShiFouJiWeiYiCiZheng", en1907.GetValStringByKey("ShiFouJiWeiYiCiZheng")); //是否记为一次整改合格数
					problemTZ.Update();
				}catch (Exception ex){
					return "更新台账失败";
				}
			} else if (this.getHisNode().getNodeID() == 1908) {
				try {
					GEEntity en1908 = new GEEntity("ND19Rpt", this.getWorkID());
					en1908.Retrieve();
					problemTZ.SetValByKey("WTSta", 2);
					problemTZ.Update();
				}catch (Exception ex){
					return "更新台账失败";
				}

			}
		}
		catch (Exception ex)
		{
			//保存失败
			return ex.getMessage();
		}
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
//		if (this.getHisNode().getNodeID() == 2202)
//		{
//			GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
//			String yuanWorkID = en2201.GetValStringByKey("YuanWORKID");
//			Plans plans = new Plans();
//			plans.Retrieve("WorkIDOf001", yuanWorkID, "PlanSta", 0);
//			for (Plan plan : plans.ToJavaList())
//			{
//				//设置任务计划状态为未开始
//				plan.SetValByKey("PlanSta", "0");
//				plan.Update();
//			}
//		}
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
