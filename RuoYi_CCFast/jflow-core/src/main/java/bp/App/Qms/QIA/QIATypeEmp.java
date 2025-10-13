package bp.App.Qms.QIA;

import bp.en.EntityMyPK;
import bp.en.EntityNoNameAttr;
import bp.en.Map;
import bp.en.UAC;

/**
 内审人员证书
*/
public class QIATypeEmp extends EntityMyPK
{
///#region 基本属性
public final boolean isHG()
{
	return this.GetValBooleanByKey("IsHG");
}
	public final void setHG(boolean value)
	{
		this.SetValByKey("IsHG", value);
	}
	public final boolean isSG()
	{
		return this.GetValBooleanByKey("IsSG");
	}
	public final void setSG(boolean value)
	{
		this.SetValByKey("IsSG", value);
	}
	public final String getQIATypeNo()
	{
		return this.GetValStringByKey("QIATypeNo");
	}
	public final String getQIATypeName()
	{
		return this.GetValStringByKey("QIATypeName");
	}
	public final String getEmpNo()
	{
		return this.GetValStringByKey("EmpNo");
	}
	public final String getEmpName()
	{
		return this.GetValStringByKey("EmpName");
	}
	public final int getSHYLeiBie()
	{
		return this.GetValIntByKey("SHYLeiBie");
	}
	public final String getLicenseNo()
	{
		return this.GetValStringByKey("LicenseNo");
	}
	public final String getLicenseName()
	{
		return this.GetValStringByKey("LicenseName");
	}

///#endregion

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
	 内审人员证书
	*/
	public QIATypeEmp()
	{
	}
	public QIATypeEmp(String no) throws Exception
	{
		SetValByKey(EntityNoNameAttr.No, no);
		Retrieve();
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

		Map map = new Map("QMS_QIATypeEmp", "人员工种对应");

		map.AddMyPK(); //QIATypeNo + EmpNo

		map.AddTBString("QIATypeNo", null, "工种类型编号", true, true, 0, 50, 200);
		map.AddTBString("QIATypeName", null, "工种类型名称", true, true, 0, 50, 200);

		map.AddTBString("EmpNo", null, "人员账号", true, true, 0, 50, 200);
		map.AddTBString("EmpName", null, "人员名称", true, true, 0, 50, 200);

		map.AddTBString("LicenseNo", null, "证书编号s", true, true, 0, 50, 200);
		map.AddTBString("LicenseName", null, "证书名称s", true, true, 0, 50, 200);

		map.AddBoolean("IsHG", false, "证书合格?", true, true);
		map.AddBoolean("IsSG", false, "上岗?", true, true);
		map.AddDDLSysEnum("SHYLeiBie", 0, "审核员类别", true, true, "SHYLeiBie", "@0=见习审核员@1=实习审核员@2=合格审核员");
		map.AddTBDate("DTFrom", null, "日期从", true, true);
		map.AddTBDate("DTTo", null, "日期到", true, true);
		map.AddTBInt("Idx", 0, "显示顺序", true, false);
		this.set_enMap(map);
		return this.get_enMap();
	}
	///#endregion
}
