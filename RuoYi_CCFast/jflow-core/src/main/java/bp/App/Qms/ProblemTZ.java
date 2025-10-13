package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/** 
 记事本
*/
public class ProblemTZ extends EntityMyPK
{
	///#region 基本属性
	public final long getWorkIDOf006()
	{
		return GetValInt64ByKey("WorkIDOf006");
	}
	public final void setWorkIDOf006(long value)
	{
		SetValByKey("WorkIDOf006", value);
	}
	public final int getRepeateSta()
	{
		return GetValIntByKey("RepeateSta");
	}
	public final void setRepeateSta(int value)
	{
		SetValByKey("RepeateSta", value);
	}
	public final int getYanZhengSta()
	{
		return GetValIntByKey("YanZhengSta");
	}
	public final void setYanZhengSta(int value)
	{
		SetValByKey("YanZhengSta", value);
	}
	public final int getFaQiLeiBie()
	{
		return GetValIntByKey("FaQiLeiBie");
	}
	public final void setFaQiLeiBie(int value)
	{
		SetValByKey("FaQiLeiBie", value);
	}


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
	 问题列表
	*/
	public ProblemTZ()
	{
	}
	public ProblemTZ(String no) throws Exception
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

		Map map = new Map("QMS_ProblemTZ", "问题列表");

		map.AddGroupAttr("基础信息");
		map.AddMyPK();
//		map.AddTBStringPK("MyPK", null, "编号", false, true, 3, 50, 150); //如果设置自动编号字段必须是只读的.
		map.AddTBString("ProblemID", null, "业务单号", true, true, 3, 200, 200);

		map.AddDDLSysEnum("ShenHeLeiXing", 0, "审核类型", true, false, "ShenHeLeiXing", "@0=过程内审@1=体系内审@2=三方审核@3=潜供方审核@4=年度供方审核@5=飞行检查@6=体系审核");
		map.AddDDLSysEnum("WenTiYanZhongDus", -1, "问题严重度", true, false, "WenTiYanZhongDus", "@0=严重不符合项@2=一般不符合项@3=建议改进项@4=0分项@5=4分项@6=6分项@7=8分项");
		map.AddTBString("CustomerT", null, "客户", true, true, 0, 200, 200);
		map.AddTBString("ProTypeT", null, "产品类型", true, true, 0, 200, 200);
		map.AddTBString("NodeName", null, "当前节点", true, true, 0, 200, 200);
		map.AddTBString("NodeWho", null, "当前处理人", true, true, 0, 200, 200);
		map.AddTBString("WenTiYanZhongDu", null, "级别", true, true, 0, 200, 200);
		map.AddTBString("GuanLianRenWu", null, "关联任务", true, true, 3, 100, 150);
		map.AddTBString("GuanLianRenWuT", null, "关联任务T", true, true, 3, 100, 150);

		map.AddTBString("RepetitionID", null, "关联重复", true, true, 3, 200, 200);
//		map.AddTBString("RepetitionIDT", null, "关联重复T", true, true, 3, 200, 200);

		map.AddDDLSysEnum("DataCheckSta", 0, "验证数据是否有错", true, false, "DataCheckSta", "@0=没有问题@1=验证失败");

		map.AddTBString("SQL_WTSort1", null, "1级分类", true, true, 3, 100, 150);
		map.AddTBString("SQL_WTSort1T", null, "1级分类", true, true, 3, 100, 150);

		map.AddTBString("SQL_WTSort2", null, "2级分类", true, true, 3, 100, 150);
		map.AddTBString("SQL_WTSort2T", null, "2级分类", true, true, 3, 100, 150);

		map.AddTBString("SQL_WTSort3", null, "3级分类", true, true, 3, 100, 150);
		map.AddTBString("SQL_WTSort3T", null, "3级分类", true, true, 3, 100, 150);

		map.AddDDLSysEnum("YanZhengSta", 0, "验证状态", true, false, "YanZhengSta", "@0=未校验@1=已校验");
		map.AddDDLSysEnum("RepeateSta", 0, "重复状态", true, false, "RepeateSta", "@0=否@1=是");

		map.AddDDLSysEnum("ShiFouZhiXingWenTi", 0, "是否执行问题", true, false, "ShiFouZhiXingWenTi", "@0=否@1=是");

		map.AddTBStringDoc("WenTiMiaoShu", null, "问题描述", true, true, true);
		map.AddTBString("WenTiGenJinFuZeRenT", null, "问题跟进负责人", true, true, 0, 200, 200);
		map.AddTBString("WenTiGenJinFuZeRen", null, "问题跟进负责人", true, true, 0, 200, 200);
		map.AddDDLSysEnum("ImpCheckSta", 0, "批量导入的验证状态", true, false, "ImpCheckSta", "@0=没有问题@1=验证失败");
		map.AddTBString("StrZeRenBuMenT", null, "责任部门", true, true, 0, 100, 200);
		map.AddTBString("StrZeRenBuMen", null, "责任部门", true, true, 0, 100, 200);
		map.AddTBString("ZeRenRenT", null, "责任人", false, true, 0, 100, 200);
		map.AddTBString("ZeRenRen", null, "责任人", true, true, 0, 100, 200);
		map.AddDDLSysEnum("ShiFouXieTongPingShe", 0, "是否协同评审", true, false, "ShiFouXieTongPingShe", "@0=否@1=是");
		map.AddTBString("TiaoKuanHao", null, "条款号", true, true, 0, 100, 200);
		map.AddTBDate("WenTiFenXiJieZhiRiQi", null, "问题分析截至日期", true, true);
		map.AddTBDate("ZhengJuShangChuanJie", null, "证据上传截止日期", true, true);
		map.AddTBStringDoc("JiuZheng", null, "纠正", true, true, true);
		map.AddTBDate("JiHuaWanChengRiQi", null, "纠正完成日期", true, true);
		map.AddTBStringDoc("GenBenYuanYinJieGuo", null, "根本原因结果", true, true, false);

		map.AddGroupAttr("5why");
//		map.AddTBStringDoc("Wen1", null, "问1 为什么：", true, true, false);
//		map.AddTBStringDoc("Da1", null, "答1 因为：", true, true, false);
//		map.AddTBStringDoc("Wen2", null, "问2 为什么：", true, true, false);
//		map.AddTBStringDoc("Da2", null, "答2 因为：", true, true, false);
//		map.AddTBStringDoc("Wen3", null, "问3 为什么：", true, true, false);
//		map.AddTBStringDoc("Da3", null, "答3 因为：", true, true, false);
//		map.AddTBStringDoc("Wen4", null, "问4 为什么：", true, true, false);
//		map.AddTBStringDoc("Da4", null, "答4 因为：", true, true, false);
//		map.AddTBStringDoc("Wen5", null, "问5 为什么：", true, true, false);
//		map.AddTBStringDoc("Da5", null, "答5 因为：", true, true, false);
		map.AddTBStringDoc("FiveWhy", null, "5Why", true, true, false);

		map.AddTBStringDoc("JiuZhengCuoShiYuFang", null, "纠正措施", true, true, true);
		map.AddTBDate("JiHuaWanChengShiJian", null, "措施完成日期", true, true);
//		map.AddTBString("CaoZuoYuan2", null, "措施操作员", true, true, 3, 50, 150);
//		map.AddTBString("CaoZuoYuan2T", null, "措施操作员", true, true, 3, 50, 150);

		map.AddDDLSysEnum("ShiFouHengZhan", -1, "是否横展", true, false, "ShiFouHengZhan", "@-1无@0=否@1=是");
//		map.AddDDLSysEnum("ShiFouChaoShi", 0, "是否超时", true, false, "ShiFouChaoShi", "@0=否@1=是");
		map.AddTBStringDoc("WenTiHengZhan", null, "问题横展", true, true, true);
		map.AddTBDate("JiHuaWanChengRiQi2", null, "横展完成日期", true, true);
		map.AddTBInt("FlowEndNode", 0, "当前节点", false, true);

		map.AddGroupAttr("流程");
//		map.AddTBString("SuoShuLiuCheng", null, "所属流程", true, true, 3, 100, 150);
		map.AddTBString("WenJianBianHao", null, "文件编号", false, true, 3, 100, 150);
		map.AddTBString("WenJianBianHaoT", null, "文件编号", true, true, 3, 100, 150);

		map.AddTBString("WenJianMingCheng", null, "文件名称", true, true, 3, 100, 150);
		map.AddTBString("FenLeiLuJing", null, "分类路径", true, true, 3, 100, 150);
		map.AddTBString("BanBenHao", null, "版本号", true, true, 3, 50, 150);
		map.AddTBString("LiuChengZhuangTai", null, "文件审批状态", true, true, 3, 50, 150);
		map.AddTBInt("WorkIDOf019", 0, "工作ID", false, true);
		map.AddTBString("FlowEmps", null, "参与人", false, true, 0, 300, 100);
		map.AddDDLSysEnum("FaQiLeiBie", 0, "发起类别", true, false, "FaQiLeiBie", "@0=新发起@1=导入发起");
		map.AddDDLSysEnum("ShiFouJiWeiYiCiZheng", -1, "是否记为一次整改合格数", true, false, "ShiFouJiWeiYiCiZheng", "@0=否@1=是");
		map.AddTBDateTime("YuanYinFenXiTiJiaoSh", null, "原因分析提交时间", true, true);
		map.AddDDLSysEnum("ShiFouAnShiGuanBi", -1, "是否按时关闭", true, false, "ShiFouAnShiGuanBi", "@0=否@1=是");
		map.AddTBDateTime("ZhengJuShangChuanShi", null, "证据上传时间", true, true);

		map.AddDDLSysEnum("WTSta", 0, "审批状态", true, false, "WTSta", "@0=草稿@1=审批中@2=审核完成");
		map.AddTBDateTime("RDT", null, "创建日期", true, true);
		map.AddTBDate("SQRQ", null, "申请日期", true, true);

		map.AddTBString("RecNo", "@WebUser.No", "审核人编号", true, true, 0, 50, 100);
		map.AddTBString("RecName", "@WebUser.Name", "审核人姓名", true, true, 0, 50, 100);

		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
