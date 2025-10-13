package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class Task extends EntityMyPK
{
	///#region 基本属性
	///#region 基本属性
	public final long getWorkIDOf001()
	{
		return GetValInt64ByKey("WorkIDOf001");
	}
	public final void setWorkIDOf001(long value)
	{
		SetValByKey("WorkIDOf001", value);
	}
	public final int getTaskSta()
	{
		return GetValIntByKey("TaskSta");
	}
	public final void setTaskSta(int value)
	{
		SetValByKey("TaskSta", value);
	}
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
	public Task()
	{
	}
	public Task(String no) throws Exception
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

		Map map = new Map("QMS_Task", "任务");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();
		map.AddTBString("TaskID", "", "任务", true, true, 0, 200, 100);

		map.AddTBString("ND", "", "年度", true, true, 0, 200, 100);
		map.AddTBString("YF", "", "月份", true, true, 0, 200, 100);

		map.AddTBString("BillNo", "", "月份", true, true, 0, 200, 100);
		map.AddTBInt("WorkIDOf001", 0, "审批的WorkID", false, false);

		map.AddDDLSysEnum("TaskSta", 0, "状态", true, false, "TaskSta", "@0=未完成@1=执行中@2=已完成");
		map.AddTBString("Customer", "", "客户编号", true, true, 0, 200, 100);
		map.AddTBString("CustomerT", "", "名称", true, true, 0, 200, 100);
		map.AddDDLEntities("ProType", null, "产品类型", new ProTypes(), false);
		map.AddDDLEntities("ProTypeT", null, "产品类型", new ProTypes(), false);
		map.AddDDLEntities("Product", null, "产品", new Products(), false);
		map.AddDDLEntities("Standard", null, "标准", new Standards(), false);
		map.AddDDLSysEnum("ShenHeLeiXing", 0, "任务类型", false, true, "ShenHeLeiXing", "@0=过程内审@1=体系内审@2=三方审核@3=潜供方审核@4=年度供方审核@5=飞行检查@6=体系审核");
		map.AddDDLSysEnum("NeiWaiBuLX", 0, "区分内外部任务类型", false, false, "NeiWaiBuLX", "@0=内部@1=外部");
		// map.AddDDLEntities("StandardItem", null, "条款", new StandardItems(), false);
		map.AddTBString("StandardItem", "", "条款", true, true, 0, 200, 100);
		map.AddTBString("CheckerNo", "", "审核人", true, true, 0, 200, 100);
		map.AddDDLSysEnum("IsFinish", 0, "是否完成", true, true,  "IsFinish","@0=否@1=是");
		map.AddTBString("ShenHeRenYuan", null, "审核人员", true, false, 0, 200, 200, true);
		map.AddTBString("ShenHeRenYuanT", null, "审核人员", true, false, 0, 200, 200, true);
		map.AddTBString("AuditSystem", null, "审核标准", true, false, 0, 200, 200);
		map.AddTBString("AuditSystemT", null, "审核标准", false, false, 0, 200, 200);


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
