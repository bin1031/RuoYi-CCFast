package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class ExtAuditPlan extends EntityMyPK
{
	///#region 基本属性
	public final long getWorkIDOf025()
	{
		return GetValInt64ByKey("WorkIDOf025");
	}
	public final void setWorkIDOf025(long value)
	{
		SetValByKey("WorkIDOf025", value);
	}
	public final int getPlanSta()
	{
		return GetValIntByKey("PlanSta");
	}
	public final void setPlanSta(int value)
	{
		SetValByKey("PlanSta", value);
	}
	public final String getND()
	{
		return GetValStringByKey("ND");
	}
	public final void setND(String value)
	{
		SetValByKey("ND", value);
	}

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
	public ExtAuditPlan()
	{
	}
	public ExtAuditPlan(String no) throws Exception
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
		Map map = new Map("QMS_ExtAuditPlan", "外审计划");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();

		map.AddTBString("JiHuaDanHao", null, "计划单号", true, true, 0, 200, 100);
		map.AddTBString("NianDu", "", "年度", true, true, 0, 200, 100);
		map.AddTBString("SQR", "", "申请人", true, true, 0, 200, 100);
		map.AddTBString("SQDept", "", "申请人部门", true, true, 0, 200, 100);
		map.AddTBString("KeHu", "", "客户", true, true, 0, 200, 100);
		map.AddDDLSysEnum("WaiShenShenHeLeiXing", 0, "审核类型", true, true, "WFState", "@0=潜在供方审核@1=年度供方审核");
		map.AddTBString("ShenHeBiaoZhun", "", "审核标准", true, true, 0, 200, 100);
		map.AddTBString("ChanPinLeiXing", "", "产品类型", true, true, 0, 200, 100);
		map.AddTBString("TuiJianXiangMu", "", "推荐项目", true, true, 0, 200, 100);
		map.AddTBDateTime("YuJiShenHeShiJian", "", "预计审核时间", false, true);
		map.AddDDLSysEnum("WaiShenShenHeDiDian", 0, "审核地点", true, true, "WFState", "@0=富赛@1=西威");
		map.AddDDLSysEnum("WFState", 0, "流程状态", true, false, "WFState", "@1=草稿@2=运行中@3=已审批");
		map.AddDDLSysEnum("PlanSta", 0, "计划任务状态", true, false, "PlanSta", "@0=未开始@1=进行中@2=已完成@3=变更中@4=已作废");
		map.AddTBInt("WorkIDOf025", 0, "审批的WorkID", false, false);
		map.AddTBString("Str", "", "客户经理", true, true, 0, 200, 100);
		map.AddTBString("StrT", "", "客户经理", true, true, 0, 200, 100);
		map.AddTBString("StrOQMFuZeRen", "", "OQM负责人", true, true, 0, 200, 100);
		map.AddTBString("StrOQMFuZeRenT", "", "OQM负责人", true, true, 0, 200, 100);
		map.AddTBString("YingShenXiangMu", "", "迎审项目", true, true, 0, 200, 100);
		map.AddTBString("AthShenHeBiaoZhunFuJian", "", "审核标准附件", true, true, 0, 200, 100);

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
