package bp.App.Qms.QIA;

import bp.App.Qms.ProTypes;
import bp.App.Qms.Products;
import bp.App.Qms.StandardItems;
import bp.App.Qms.Standards;
import bp.en.EntityMyPK;
import bp.en.EntityNoNameAttr;
import bp.en.Map;
import bp.en.UAC;

/**
 内审人员证书
*/
public class EmpLicense extends EntityMyPK
{
///#region 基本属性
	public final String getLicenseNo()
	{
		return this.GetValStringByKey("LicenseNo");
	}
	public final String getLicenseName()
	{
		return this.GetValStringByKey("LicenseName");
	}
	public final String getDTFrom()
	{
		return this.GetValStringByKey("DTFrom");
	}

	public final String getDTTo()
	{
		return this.GetValStringByKey("DTTo");
	}

	public final String getEmpNo()
	{
		return this.GetValStringByKey("EmpNo");
	}

	public final String getEmpName()
	{
		return this.GetValStringByKey("EmpName");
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
	public EmpLicense()
	{
	}
	public EmpLicense(String no) throws Exception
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

		Map map = new Map("QMS_EmpLicense", "内审人员证书");

		map.AddMyPK(); //EmpNo + LicenseNo
		map.AddTBString("EmpNo", null,"人员账号", true, true, 0, 50, 200);
		map.AddTBString("EmpName", null,"人员名称", true, true, 0, 50, 200);

		map.AddTBString("LicenseNo", null,"证书编号", true, true, 0, 50, 200);
		map.AddTBString("LicenseNoT", null,"证书名称", true, true, 0, 50, 200);

		map.AddTBDate("DTFrom", null,"日期从", true, true);
		map.AddTBDate("DTTo", null,"日期到", true, true);

		this.set_enMap(map);
		return this.get_enMap();
	}
	///#endregion
}
