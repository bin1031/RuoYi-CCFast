package bp.App.Qms;

import bp.ccoa.NotepadAttr;
import bp.da.DBAccess;
import bp.da.DataType;
import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;
import bp.web.WebUser;

/** 
 记事本
*/
public class Plan extends EntityMyPK
{
	///#region 基本属性
	public final long getWorkIDOf001()
	{
		return GetValInt64ByKey("WorkIDOf001");
	}
	public final void setWorkIDOf001(long value)
	{
		SetValByKey("WorkIDOf001", value);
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
	 客户名称
	 */
	public final String getCustomerText()
	{
		return GetValStringByKey("CustomerText");
	}
	public final void setCustomerText(String value)
	{
		SetValByKey("CustomerText", value);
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
	public Plan()
	{
	}
	public Plan(String no) throws Exception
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

		Map map = new Map("QMS_Plan", "计划");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();

		map.AddTBString("NY", "", "年月", true, true, 0, 200, 100);

		map.AddTBString("ND", "", "年度", true, true, 0, 200, 100);
		map.AddTBString("YF", "", "月份", true, true, 0, 200, 100);
		map.AddTBString("JiHuaDanHao", null, "单号", true, true, 0, 200, 100);
		map.AddDDLSysEnum("PlanSta", 0, "状态", true, false, "PlanSta", "@0=未开始@1=执行中@2=已完成");
		map.AddTBString("SQL_KeHu", "", "客户编号", true, true, 0, 200, 100);
		map.AddTBString("SQL_KeHuT", "", "名称", true, true, 0, 200, 100);
		map.AddTBString("ChanPinLeiXing", null, "产品类型", true, false, 0, 200, 100);
		map.AddTBString("ChanPinLeiXingT", null, "产品类型", false, false, 0, 200, 100);
		map.AddTBString("ChanPinJiXing", null, "产品机型",  true, false, 0, 200, 100);
		map.AddTBString("ShenHeBiaoZhun", null, "审核标准", true, false, 0, 200, 100);
		map.AddTBString("ShenHeBiaoZhunT", null, "审核标准", false, false, 0, 200, 100);
		map.AddTBString("TiaoKuan", "", "条款", true, false, 0, 200, 100);
		map.AddTBString("SQL_ShenHeYuan", null, "审核员", true, false, 0, 200, 100);
		map.AddTBString("SQL_ShenHeYuanT", null, "审核员", true, false, 0, 200, 100);
		map.AddTBString("BeiZhu", null, "备注", true, false, 0, 200, 100);
		
		map.AddGroupAttr("系统信息");
		map.AddTBDateTime("RDT", "", "创建日期", true, true);
		map.AddTBString("RecNo", "@WebUser.No", "记录人编号", true, true, 0, 200, 100);
		map.AddTBString("RecName", "@WebUser.Name", "记录人名称", true, true, 0, 200, 100);
		map.AddTBString("RecDeptNo", "@WebUser.DeptNo", "部门编号", true, true, 0, 200, 100);
		map.AddTBString("RecDeptName", "@WebUser.DeptName", "部门名称", true, true, 0, 200, 100);

		map.AddTBInt("WorkIDOf001", 0, "审批的WorkID", false, false);

		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
