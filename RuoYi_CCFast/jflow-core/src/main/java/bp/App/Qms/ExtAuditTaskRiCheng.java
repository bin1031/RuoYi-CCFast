package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class ExtAuditTaskRiCheng extends EntityMyPK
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
	public ExtAuditTaskRiCheng()
	{
	}
	public ExtAuditTaskRiCheng(String no) throws Exception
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

		Map map = new Map("QMS_TaskRiCheng", "计划");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();

		map.AddMyPK();
		map.AddTBString("TaskID", null, "TaskID", true, false, 0, 100, 1000, true);
		map.AddTBDateTime("ScheDT", null, "日期", true, false);
		map.AddTBDateTime("ScheDTFrom", null, "日期从", true, false);
		map.AddTBDateTime("ScheDTTo", null, "日期到", true, false);
		map.AddTBString("ScheAddr", null, "地点", true, false, 0, 100, 200, true);
		map.AddTBString("StanTiaokuan", null, "标准条款", true, false, 0, 100, 100, true);
		map.AddTBString("CheckNoteComm", null, "审核内容概述", true, false, 0, 100, 100, true);
		map.AddTBString("CheckDept", null, "迎审部门", true, false, 0, 100, 100, true);
		map.AddTBString("CheckDeptT", null, "迎审部门", true, false, 0, 100, 100, true);
		map.AddTBString("AuditEmp", null, "迎审人员", true, false, 0, 200, 100, true);
		map.AddTBString("AuditEmpT", null, "迎审人员", true, false, 0, 200, 100, true);
		map.AddTBString("AuditEmp", null, "迎审人员", true, false, 0, 200, 100, true);
		map.AddTBString("AuditEmpT", null, "迎审人员", true, false, 0, 200, 100, true);
		map.AddTBString("JointAuditEmp", null, "协同迎审", true, false, 0, 100, 200, true);
		map.AddTBString("JointAuditEmpT", null, "协同迎审", true, false, 0, 100, 200, true);
		map.AddTBString("CheckEmp", null, "审核员（组织内）", true, false, 0, 100, 50, true);
		map.AddTBString("CheckEmpT", null, "审核员（组织内）", true, false, 0, 100, 50, true);
		map.AddTBString("CheckEmpOutOrg", null, "审核员（组织外）", true, false, 0, 100, 50, true);
		map.AddTBString("CheckEmpOutOrgT", null, "审核员（组织外）", true, false, 0, 100, 50, true);
		map.AddTBString("AuditProcess", null, "审核过程", true, false, 0, 100, 50, true);

		map.AddTBString("ProcessMetrics", null, "过程指标", true, false, 0, 100, 50, true);
		map.AddTBString("SpecialRequire", null, "被审核顾客特殊要求", true, false, 0, 100, 50, true);

		map.AddGroupAttr("系统信息");
		map.AddTBDateTime("RDT", "", "创建日期", true, true);
		map.AddTBString("RecNo", "@WebUser.No", "记录人编号", true, true, 0, 200, 100);
		map.AddTBString("RecName", "@WebUser.Name", "记录人名称", true, true, 0, 200, 100);
		map.AddTBString("RecDeptNo", "@WebUser.DeptNo", "部门编号", true, true, 0, 200, 100);
		map.AddTBString("RecDeptName", "@WebUser.DeptName", "部门名称", true, true, 0, 200, 100);
		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
