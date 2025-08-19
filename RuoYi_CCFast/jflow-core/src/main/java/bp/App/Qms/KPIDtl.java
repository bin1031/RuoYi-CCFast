package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class KPIDtl extends EntityMyPK
{
	///#region 基本属性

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
	public KPIDtl()
	{
	}
	public KPIDtl(String no) throws Exception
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

		Map map = new Map("QMS_KPIDtl", "KPI考核");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();



		map.AddTBString("ND", "", "年度", true, true, 0, 200, 100);
		map.AddTBString("NY", "", "年月", true, true, 0, 200, 100);
		map.AddTBString("YF", "", "月份", true, true, 0, 200, 100);
		map.AddTBString("Sort1", null, "大类", true, false, 0, 200, 100);
		map.AddTBString("Sort1T", null, "大类", false, false, 0, 200, 100);
		map.AddTBString("Sort2", null, "小类", true, false, 0, 200, 100);
		map.AddTBString("Sort2T", null, "小类", false, false, 0, 200, 100);
		map.AddTBFloat("Cent", 0, "本月分值", true, false);
		map.AddTBString("Msg", "", "消息", true, true, 0, 200, 100);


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
