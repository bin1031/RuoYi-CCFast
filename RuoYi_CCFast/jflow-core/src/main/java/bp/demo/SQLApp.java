package bp.demo;

import java.util.Hashtable;

public class SQLApp {
	public SQLApp() {
	}

	public static String Gener_App(String mark, Hashtable ht) throws Exception {
		// 产品规范管理
		if (mark.startsWith("App_Product_Plan") == true) {
			return productPlan(mark, ht);
		}
		// 需求清单管理
		if (mark.startsWith("App_ProductRequirementList") == true) {
			return productPlan(mark, ht);
		}

		// 审核计划管理
		if (mark.startsWith("App_ProductExaminePlan") == true) {
			return productPlan(mark, ht);
		}

		// 获取人员信息
		if (mark.startsWith("App_User_Info") == true) {
			return productPlan(mark, ht);
		}

		throw new Exception("err@没有判断的SQL标记:" + mark);
	}

	public static String productPlan(String mark, Hashtable ht) throws Exception {
		String key = null;
		if (ht != null && ht.containsKey("Key") == true) {
			key = ht.get("Key").toString();
		}

		switch (mark) {
		// 产品规范管理 级联赋值
		case "App_Product_Plan":
			return "SELECT No,LJH as 零件号,LJMC as 零件名称 FROM QMS_Part";
		case "App_Product_PlanFull":
			return "select LJH, LJMC from QMS_Part where No = '" + key + "'";

		// 需求清单管理 级联赋值
		case "App_ProductRequirementList":
			return "SELECT No,KHBM as 客户编码,KHMC as 客户名称, LJH as 零件号,LJMC as 零件名称 FROM QMS_Part";
		case "App_ProductRequirementListFull":
			return "select KHBM, KHMC, LJH, LJMC from QMS_Part where No = '" + key + "'";

		// 审核计划管理 级联赋值
		case "App_ProductExaminePlan":
			return "SELECT No,KHBM as 客户编码,KHMC as 客户名称,CPLX as 产品, LJH as 零件号,LJMC as 零件名称,ZDYLJMC AS 自定义零件名称 FROM QMS_ProductCustomerGroup";
		case "App_ProductExaminePlanFull":
			return "select KHBM, KHMC,CPLX, LJH, LJMC, ZDYLJMC from QMS_ProductCustomerGroup where No = '" + key + "'";

		// 获取人员
		case "App_User_Info":
			return "SELECT No, Name as 检验员 from Port_Emp";
		case "App_User_InfoFull":
			return "select Name as JYY from Port_Emp where No = '" + key + "'";
		default:
			break;
		}

		throw new Exception("err@没有判断的SQL标记:" + mark);
	}

}
