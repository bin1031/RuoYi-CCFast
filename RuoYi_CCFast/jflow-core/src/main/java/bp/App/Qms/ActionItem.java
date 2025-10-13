package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class ActionItem extends EntityMyPK
{

	/**
	 权限控制
	*/
	@Override
	public UAC getHisUAC()
	{
		UAC uac = new UAC();
		uac.IsUpdate = false;
		uac.IsInsert = false;
		return uac;
	}
	/**
	 计划
	*/
	public ActionItem()
	{
	}
	public ActionItem(String no) throws Exception
	{
		this.setMyPK(no);
		this.Retrieve();
	}
	/** 
	 重写基类方法
	*/
	@Override
	public Map getEnMap()
	{
		if (this.get_enMap() != null)
		{
			return this.get_enMap();
		}
		Map map = new Map("QMS_ActionItem", "行动项");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();
		map.AddTBString("XDXDanHao", null, "业务单号", true, true, 0, 200, 150);
		map.AddTBString("Dept", null, "部门", true, false, 0, 200, 150);
		//map.SetPopTree("Dept", GloWF.srcDeptLazily, "0", true, "600px", "800px", "选择部门", "icon-people", false, true);
		map.AddTBString("DeptT", null, "部门", false, false, 0, 200, 100);

		map.AddTBString("ActionItemDes", null, "行动项描述", true, false, 0, 200, 400, true);

		map.AddTBString("TiChuName", null, "提出者", true, false, 0, 200, 100);
		//map.SetPopTreeEns("TiChuName", GloWF.srcDeptLazily, "@WebUser.DeptNo", GloWF.srcEmpLazily, GloWF.srcEmpSearchKey, true, "800px", "600px", "负责人", "icon-people", "1", true, true);
		map.AddTBString("TiChuNameT", null, "提出者", false, false, 0, 200, 100);

		map.AddTBString("ZeRenRen", null, "责任人", true, false, 0, 200, 100);
		//map.SetPopTreeEns("ZeRenRen", GloWF.srcDeptLazily, "@WebUser.DeptNo", GloWF.srcEmpLazily, GloWF.srcEmpSearchKey, true, "800px", "600px", "负责人", "icon-people", "1", true, true);
		map.AddTBString("ZeRenRenT", null, "责任人", false, false, 0, 200, 100);
		map.AddTBString("FlowEndNode", null, "当前节点", false, true, 3, 200, 100);
		map.AddTBString("FlowEndNodeName", null, "当前节点名称", false, true, 3, 200, 100);
		map.AddTBDate("TiChuRiQi", "@RDT", "提出日期", true, true);
		map.AddTBDate("PlanCloseRiQi", "", "预计关闭日期", true, true);
		map.AddTBDate("CloseRiQi", "", "关闭日期", true, true);
		map.AddDDLSysEnum("ActionItemSta", 0, "状态", true, true, "ActionItemSta", "@0=进行中@1=完成@2=超期");
		map.AddTBString("BeiZhu", null, "备注", true, false, 0, 200, 100, true);
		map.AddTBInt("WorkIDOf030", 0, "审批的WorkID", false, false);
		map.AddDDLSysEnum("IsFlowSta", 0, "流程是否已发起状态", false, true, "ActionItemSta", "@0=未发起@1=已发起");

		map.AddDDLSysEnum("ImpCheckSta", 0, "验证状态", true, true, "ImpCheckSta", "@0=验证成功@1=验证失败");

		map.AddTBString("RecNo", "@WebUser.No", "记录人编号", false, false, 0, 200, 100);
		map.AddTBString("RecName", "@WebUser.Name", "申请人", false, true, 0, 200, 100);
		map.AddTBString("RecDeptNo", "@WebUser.DeptNo", "申请部门编号", false, true, 0, 200, 100);
		map.AddTBString("RecDeptName", "@WebUser.DeptName", "部门名称", false, true, 0, 200, 100);

		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
