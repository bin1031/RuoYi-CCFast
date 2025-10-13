package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class ExtAuditCheckListDtl extends EntityMyPK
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
	public ExtAuditCheckListDtl()
	{
	}
	public ExtAuditCheckListDtl(String no) throws Exception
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

		Map map = new Map("QMS_CheckList", "二方/三方审核工作清单");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();

		map.AddMyPK();
		map.AddMyPK();
		map.AddTBString("TaskID", null, "任务ID", false, false, 0, 600, 600);
		map.AddTBString("RefPK", null, "任务外键", false, false, 0, 100, 100);
		map.AddTBString("CheckListTask", null, "任务", false, false, 0, 600, 600);

		map.AddDDLEntities("Sort1", null, "大类", new CheckListSort1s(), true);
		map.AddDDLEntities("Sort2", null, "大类", new CheckListSort2s(), true);

		map.AddTBString("SupervisorEmp", null, "负责人", true, false, 0, 50, 20, false);

		map.AddTBDateTime("PlanComDate", null, "计划完成日期", false, false);
		map.AddDDLSysEnum("ComSta", 0, "完成状态", true, true, "ComSta", "@0=进行中@1=已完成");

		map.AddTBString("BeiZhu", null, "备注", true, false, 0, 20, 20);
		
		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
