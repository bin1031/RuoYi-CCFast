package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class SystemPlan extends EntityMyPK
{
	///#region 基本属性
	public final long getWorkIDOf006()
	{
		return GetValInt64ByKey("WorkIDOf006");
	}
	public final void setWorkIDOf006(long value)
	{
		SetValByKey("WorkIDOf006", value);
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
	public final String getYF()
	{

		return GetValStringByKey("YF");
	}
	public final void setYF(String value)
	{
		SetValByKey("YF", value);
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
	public SystemPlan()
	{
	}
	public SystemPlan(String no) throws Exception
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

		Map map = new Map("QMS_SystemPlan", "审核计划");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();
		map.AddTBString("ND", "", "年度", true, true, 0, 200, 100);

		map.AddTBString("YF", null, "月份", true, true, 0, 200, 100);
		map.AddDDLSysEnum("PlanSta", 0, "计划任务状态", true, false, "PlanSta", "@0=未开始@1=进行中@2=已完成@3=变更中@4=已作废");
		map.AddDDLSysEnum("NeiWaiBuShenHe", 0, "内外部审核", true, false, "NeiWaiBuShenHe", "@0=内部@1=外部");
		map.AddTBString("JiHuaDanHao", null, "单号", true, true, 0, 200, 100);
		map.AddTBString("ShenHeTiXi", null, "审核体系", true, false,0,200,100);
		map.AddTBString("ShenHeTiXiT", null, "审核体系", true, false,0,200,100);
		map.AddTBString("SQL_TiXiShenHeYuan", null, "审核员", false, false, 0, 200, 100);
		map.AddTBString("SQL_TiXiShenHeYuanT", null, "审核员", true, false, 0, 50, 100);
		map.AddTBInt("WorkIDOf006", 0, "审批的WorkID", false, false);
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
