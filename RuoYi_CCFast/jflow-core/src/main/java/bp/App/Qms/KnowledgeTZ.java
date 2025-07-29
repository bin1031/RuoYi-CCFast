package bp.App.Qms;

import bp.en.EntityNoName;
import bp.en.EntityNoNameAttr;
import bp.en.Map;
import bp.en.UAC;

/**
 * Emp 的摘要说明。
 */
public class KnowledgeTZ extends EntityNoName {

	///#region 构造方法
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
	 知识库
	 */
	public KnowledgeTZ()
	{
	}
	public KnowledgeTZ(String no) throws Exception {
		SetValByKey(EntityNoNameAttr.No, no);
		Retrieve();
	}

	/**
	 * 重写基类方法
	 */
	@Override
	public Map getEnMap() {
		if (this.get_enMap() != null) {
			return this.get_enMap();
		}
		Map map = new Map("QMS_KnowledgeTZ", "知识库");

		map.AddGroupAttr("过往问题信息");
		map.AddTBStringPK("No", null, "编号", false, true, 4, 4, 80); //如果设置自动编号字段必须是只读的.
		map.AddTBString("KnowledgeIP", null, "业务单号", true, false, 0, 200, 80);
		map.AddTBString("Name", null, "主机厂", true, false, 0, 200, 80);
		map.AddTBString("KTYNo", null, "产品类型", true, true, 3, 100, 150);
		map.AddTBString("KTYNoT", null, "产品类型", true, true, 3, 100, 150);
		map.AddTBString("PartnName", null, "零件名称", true, false, 1, 200, 100, false);
		map.AddTBString("CustomerPN", null, "客户零件号", true, false, 1, 200, 100, false);
		map.AddTBString("FuncGroups", null, "职能小组", true, false, 1, 200, 100, false);
		map.AddTBString("SourcePprob", null, "问题来源", true, false, 1, 200, 100, false);
		map.AddTBString("PhenomenonPprob", null, "问题现象", true, false, 1, 200, 100, false);
		map.AddTBStringDoc("RootCause", null, "根本原因", true, false, true); //大块文本
		map.AddTBStringDoc("Scheme", null, "改善行动(或将来新项目建议行动)", true, false, true); //大块文本

		map.AddGroupAttr("新项目再发防止行动");
		map.AddTBString("PAction", null, "再发防止预防行动", true, false, 1, 200, 100, true);
		map.AddTBString("ActOutput", null, "活动输出(DFMEA/PFMEA/图纸/DVP等)", true, false, 1, 200, 100, false);
		map.AddDDLSysEnum("Effect", 0, "效果确认", true, true, "Effect", "@0=Y@1=N");
		map.AddTBString("FZR", null, "负责人", true, false, 0, 200, 100);
		map.AddTBString("FZRT", null, "负责人", false, false, 0, 200, 100);
		map.AddTBDate("Estimate", null, "预计完成时间", true, false);
		map.AddTBDate("Actual", null, "实际完成时间", true, false);
		map.AddDDLSysEnum(
				"ProblemStatus",
				0,
				"问题状态",
				true,
				true,
				"ProblemStatus",
				"@0=G:表示问题按计划跟进@1=Y:表示问题已经延迟,但有补救方案@2=R:表示问题已经延迟,还没有补救方案@3=Complete:表示问题已经关闭@4=MA:表示问题不适用");
		map.AddTBStringDoc("BeiZhu", null, "备注", true, false, true); //大块文本
		map.AddTBDateTime("RDT", null, "记录日期", true, true);
		map.AddTBString("RecNo", "@WebUser.No", "记录人编号", true, true, 0, 200, 100);
		map.AddTBString("RecName", "@WebUser.Name", "记录人名称", true, true, 0, 200, 100);
		this.set_enMap(map);
		return this.get_enMap();
	}

}
