package bp.App.Qms;

import bp.da.Log;
import bp.difference.SystemConfig;
import bp.sys.GEEntity;
import bp.wf.FlowEventBase;


public class F031 extends FlowEventBase
{
	public F031() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		if (SystemConfig.getCustomerNo().equals("QMS")) {
			return "031";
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
		try
		{
			//把变更数值复制到KPIDtl表
			if (this.getHisNode().getNodeID() == 3101){

				GEEntity en3101 = new GEEntity("ND3101", this.getWorkID());
				en3101.Retrieve();
				KPIDtl en = new KPIDtl();
				en.setMyPK(en3101.GetValStringByKey("GuanLianKPI").toString());
				en.Retrieve();
				en.SetValByKey("Cent", en3101.GetValFloatByKey("BianGengZhi"));
				en.Update();
			}

			return super.SendSuccess();
		}
		catch (RuntimeException ex)
		{
			Log.DebugWriteError("F031:"+ex.getMessage());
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
