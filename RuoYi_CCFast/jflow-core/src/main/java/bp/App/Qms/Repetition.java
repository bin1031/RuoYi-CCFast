package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class Repetition extends EntityMyPK
{
	///#region 基本属性

	/**
	 权限控制
	*/
	@Override
	public UAC getHisUAC()
	{
		UAC uac = new UAC();
		uac.IsDelete = true;
		uac.IsUpdate = true;
		uac.IsInsert = true;
		return uac;
	}
	/**
	 重复列表
	*/
	public Repetition()
	{
	}
	public Repetition(String no) throws Exception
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

		Map map = new Map("QMS_Repetition", "重复列表");

		map.AddGroupAttr("基础信息");
		map.AddTBStringPK("MyPK", null, "编号", false, true, 3, 50, 150); //如果设置自动编号字段必须是只读的.
		map.AddTBString("RepetitionID", null, "业务单号", true, true, 3, 200, 200);
		map.AddTBString("RepetitionMyPK", null, "关联问题MyPK", false, true, 3, 200, 200);

		map.AddDDLSysEnum("ShenHeLeiXing", 0, "审核类型", true, false, "ShenHeLeiXing", "@0=过程内审@1=体系内审@2=三方审核@3=潜供方审核@4=年度供方审核@5=飞行检查@6=体系审核");
		map.AddDDLSysEnum("WenTiYanZhongDus", 0, "问题严重度", true, false, "WenTiYanZhongDus", "@0=严重不符合项@2=一般SHEN不符合项@3=建议改进项@4=0分项@5=4分项@6=6分项@7=8分项");
		map.AddTBString("WenTiYanZhongDu", null, "级别", true, true, 0, 200, 200);
		map.AddTBString("GuanLianRenWu", null, "关联任务", true, true, 3, 100, 150);
		map.AddTBString("GuanLianRenWuT", null, "关联任务T", true, true, 3, 100, 150);
		map.AddTBString("WenTiGenJinFuZeRenT", null, "问题跟进负责人", true, true, 0, 100, 200);
		map.AddTBString("WenTiGenJinFuZeRen", null, "问题跟进负责人", true, true, 0, 100, 200);
		map.AddTBString("StrZeRenBuMenT", null, "责任部门", true, true, 0, 100, 200);
		map.AddTBString("StrZeRenBuMen", null, "责任部门", true, true, 0, 100, 200);
		map.AddTBString("SQL_WTSort1", null, "1级分类", true, true, 3, 100, 150);
//		map.AddTBString("SQL_WTSort1T", null, "1级分类", true, true, 3, 100, 150);
		map.AddTBString("SQL_WTSort2", null, "2级分类", true, true, 3, 100, 150);
//		map.AddTBString("SQL_WTSort2T", null, "2级分类", true, true, 3, 100, 150);
		map.AddTBString("SQL_WTSort3", null, "3级分类", true, true, 3, 100, 150);
//		map.AddTBString("SQL_WTSort3T", null, "3级分类", true, true, 3, 100, 150);

		map.AddTBString("StrZeRenBuMenT", null, "责任部门", true, true, 0, 200, 200);
		map.AddTBString("StrZeRenBuMen", null, "责任部门", true, true, 0, 200, 200);
		map.AddTBString("ProblemID", null, "问题编号", true, true, 3, 200, 200);
		map.AddTBString("CustomerT", null, "客户", true, true, 0, 200, 200);

		map.AddTBStringDoc("WenTiMiaoShu", null, "问题描述", true, true, true);
		map.AddTBDate("RDT", null, "记录时间", true, true);
		map.AddTBString("RecNo", "@WebUser.No", "人员编号", true, true, 0, 50, 100);
		map.AddTBString("RecName", "@WebUser.Name", "人员姓名", true, true, 0, 50, 100);

		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
