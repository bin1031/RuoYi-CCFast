package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class ExtAuditTask extends EntityMyPK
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
	public ExtAuditTask()
	{
	}
	public ExtAuditTask(String no) throws Exception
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
		Map map = new Map("QMS_Task", "外审任务");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();
		map.AddTBString("RecNo", "@WebUser.No", "记录人编号", false, true, 0, 200, 100);
		map.AddTBString("RecName", "@WebUser.Name", "申请人", true, true, 0, 200, 100);
		map.AddTBDateTime("RDT", "@RDT", "申请时间", true, true);
		map.AddTBString("TaskID", null, "任务编号", true, true, 0, 200, 100, false);
		map.AddTBString("AuditOfficer", null, "审核负责人", true, false, 0, 200, 100);
		map.AddDDLSysEnum("TaskSta", 0, "任务状态", true, true, "TaskSta", "@0=执行中@1=已完成");
		map.AddDDLSysEnum("IsFinish", 0, "是否完成", true, true, "IsFinish", "@0=否@1=是");
		//map.SetPopTreeEns("AuditOfficer", GloWF.srcDeptLazily, "@WebUser.DeptNo", GloWF.srcEmpLazily, GloWF.srcEmpSearchKey, true, "800px", "600px", "负责人", "icon-people", "1", true, true);
		map.AddDDLSysEnum("ShenHeLeiXing", 2, "任务类型", false, true, "ShenHeLeiXing", "@0=过程内审@1=体系内审@2=三方审核@3=潜供方审核@4=年度供方审核@5=飞行检查@6=体系审核");
		map.AddTBDate("DTFrom", null, "开始时间", true, false);
		map.AddTBDate("DTTo", null, "结束时间", true, false);
		map.AddTBString("ProType", null, "产品类型", true, false, 0, 200, 200);
		//map.SetPopTable("ProType", "Ens://TS.QMS.ProType/No,Name/", true, "500px","400px", "选择产品类型", "icon-people","1","编号,名称",);
		map.AddTBString("Customer", null, "客户/机构", true, true, 0, 200, 200);
		map.AddTBString("CustomerT", null, "客户/机构", false, true, 3, 200, 150);
		map.AddTBString("Product", null, "产品机型", true, false, 0, 200, 200);

		map.AddDDLSysEnum("WaiShenShenHeDiDian", 0, "审核地点", true, true, "WaiShenShenHeDiDian", "@0=富赛@1=西威");
		map.AddDDLSysEnum("WaiShenRenWuLX", 0, "审核类型", true, true, "WaiShenRenWuLX", "@0=三方审核@1=潜供方审核@2=年度供方审核@3=体系审核@4=飞行检查");
		map.AddTBString("WaiBuShenHeRenYuan", null, "外部审核人员", true, false, 0, 200, 200,true);
		map.AddTBString("AuditPlanId", null, "外部审核计划单号", true, false, 0, 200, 200);map.AddDDLSysEnum("IsPlan", 0, "是否计划内", true, true, "IsPlan", "@0=否@1=是");

		//map.AddDDLEntities("Customer", null, "客户编号", new Customer(), true, null, false);
		//map.AddAthMulti("AuditFile", "审核依据", true, true, "*.*", 200, "0", true);
		map.AddTBStringDoc("Docs", null, "审核目的", true, false, true);

		// 这三个字段触发条件，需要再次编辑，也就是存在PK

		//map.AddMyFile("TaskFile", "报告上传", true, true, "*.*", 200, "0", true);
		map.AddTBString("CheckComment", null, "审核结果", true, false, 0, 200, 100, true);
		map.AddTBString("RecDeptNo", "@WebUser.DeptNo", "申请部门编号", false, true, 0, 200, 100);
		map.AddTBString("RecDeptName", "@WebUser.DeptName", "部门名称", true, true, 0, 200, 100);
		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
