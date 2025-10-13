package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 KPI台账编辑
*/
public class KPITZBJ extends EntityMyPK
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
	public KPITZBJ()
	{
	}
	public KPITZBJ(String no) throws Exception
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

		Map map = new Map("QMS_KPITZ", "KPI编辑");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();
		map.AddTBDate("BirthYear", null, "年度", true, true);
//		map.AddTBString("BirthYear", "", "年度", true, true, 0, 50, 100);

		map.AddTBString("Sort1", "", "大类", true, true, 0, 50, 100);
		map.AddTBString("Sort2", "", "小类", true, true, 0, 50, 100);
		map.AddTBString("DescIt", null, "KPI说明", true, true, 0, 200, 100);
		map.AddDDLSysEnum("KPIState", 0, "类型", true, false, "KPIState", "@0=目标@1=实绩");
		map.AddTBString("January", "", "1月", true, true, 0, 50, 100);
		map.AddTBString("February", "", "2月", true, true, 0, 50, 100);
		map.AddTBString("March", "", "3月", true, true, 0, 50, 100);
		map.AddTBString("April", "", "4月", true, true, 0, 50, 100);
		map.AddTBString("May", "", "5月", true, true, 0, 50, 100);
		map.AddTBString("June", "", "6月", true, true, 0, 50, 100);
		map.AddTBString("July", "", "7月", true, true, 0, 50, 100);
		map.AddTBString("August", "", "8月", true, true, 0, 50, 100);
		map.AddTBString("September", "", "9月", true, true, 0, 50, 100);
		map.AddTBString("October", "", "10月", true, true, 0, 50, 100);
		map.AddTBString("November", "", "11月", true, true, 0, 50, 100);
		map.AddTBString("December", "", "12月", true, true, 0, 50, 100);
		map.AddTBString("person", null, "填写人", true, false, 0, 50, 100);
		map.AddTBString("personT", null, "填写人", true, false, 0, 50, 100);
		map.AddTBInt("Idx", 0, "排序", true, false);

		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
