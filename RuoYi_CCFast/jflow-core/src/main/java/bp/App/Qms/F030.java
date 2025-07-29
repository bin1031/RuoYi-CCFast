package bp.App.Qms;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.sys.FrmAttachmentDB;
import bp.sys.FrmAttachmentDBs;
import bp.sys.GEEntity;
import bp.tools.DateUtils;
import bp.web.WebUser;
import bp.wf.FlowEventBase;

import java.time.LocalDateTime;
import java.util.Date;

public class F030 extends FlowEventBase
{
	public F030() throws Exception {
		super();
	}

	@Override
	public String getFlowMark()
	{
		return ",030,";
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
			if (this.getHisNode().getNodeID() == 3001)
			{
				String XDXDanHao = this.GetValStr("XDXDanHao");

				// 如果业务单号为空，代表不是从台账过来的数据，是点工具栏按钮直接发起的流程
				if (DataType.IsNullOrEmpty(XDXDanHao))
				{
					String danhao = "XDX" + DateUtils.format(new Date(), "yyyyMMddHHmmss") + DBAccess.GenerGUID().substring(0, 4);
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
					en.Insert();

				}
				else
				{
					//修改台账已发起状态为1
					ActionItem en = new ActionItem();
					en.Retrieve("XDXDanHao", XDXDanHao);
					en.SetValByKey("WorkIDOf030", this.getWorkID());
					en.SetValByKey("IsFlowSta", 1);
					en.Update();

				}
			}
			if (this.getHisNode().getNodeID() == 3002)
			{
				//02节点发送说明证据已上传，回写证据上传日期
				ActionItem en = new ActionItem();
				en.SetValByKey("CloseRiQi", DataType.getCurrentDate());
				en.Update();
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
