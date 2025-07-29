package bp.App.Qms;

import bp.en.*;

/** 
 记事本
*/
public class AuditSystem extends EntityNoName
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
	public AuditSystem()
	{
	}
	public AuditSystem(String no) throws Exception
	{
		SetValByKey(EntityNoNameAttr.No,no);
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
		Map map = new Map("QMS_AuditSystem", "审核体系");

		map.AddTBStringPK("No", null, "编号", true, true, 3, 3, 3);
		map.AddTBString("Name", null, "名称", true, false, 0, 50, 200);
		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
