package bp.App.Qms.dts;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import bp.da.*;
import bp.tools.Json;
import bp.wf.Dev2Interface;
import net.sf.json.JSONObject;

/*
定时发起KPI流程；
 */
public class AutoKPITZ_ExtTZ_DTS {

	public Object Do() throws Exception {

		// 自动发起032号流程
		// 根据当前年度,格式2025
		String year = new SimpleDateFormat("yyyy").format(new Date()); // 2025
		// 获取当前月份1月2月。。。。格式
		String curmonth = new SimpleDateFormat("MM").format(new Date()); // 01 02 03 04 05 06 07 08 09 10 11 12
		// 获取当前月份对应的英文
		String monthData =convertMonth();


		// 根据当前年度去查询KPITZ表中目标的数据
		DataTable dt = DBAccess.RunSQLReturnTable("SELECT * FROM QMS_KPITZ WHERE BirthYear='" + year + "' AND KPIState=0  ");
		for (DataRow dr : dt.Rows) {

			//循环目标数据
			String mubiao_Sort1 = dr.getValue("Sort1").toString();
			String mubiao_Sort2 = dr.getValue("Sort2").toString();
			String muBiao = dr.getValue(monthData).toString();

			// 主表数据
			String keyVals = "@BirthYear="+year+"@YueFen=" + curmonth +
					"@Sort1=" + mubiao_Sort1+"@Sort2=" + mubiao_Sort2 +
					"@MuBiao=" + muBiao;//+ dr.getValue("person").toString();
            //从表数据
			String dtlJSON = "{'ND3201ShiJiXiangQing':[";
			String dtldata ="";
			String person ="";
			//根据年份、大类、小类、状态是1的实绩数据
			DataTable dt1 = DBAccess.RunSQLReturnTable("SELECT * FROM QMS_KPITZ WHERE BirthYear='" + year + "' AND Sort1='" + mubiao_Sort1 + "' AND Sort2='" + mubiao_Sort2 + "' AND KPIState=1  ");

			for (DataRow dr1 : dt1.Rows) {
				person= dr1.getValue("person").toString();
				keyVals+="@TianXieRen="+person;
				String shiji = dr1.getValue(monthData).toString();
				dtldata = "{'BirthYear':'" + year + "','YueFen':'" + curmonth + "','Sort1':'" + mubiao_Sort1 + "','Sort2':'" + mubiao_Sort2 + "','ShiJi':'" + shiji + "'},";
				dtlJSON += dtldata.substring(0, dtldata.length() - 1) + "]}";
			}
			Dev2Interface.Port_Login("admin");
			long workId = Dev2Interface.Node_CreateBlankWork("032");
			if (workId == 0) {
				throw new RuntimeException("创建流程失败，返回的 WorkID 无效");
			}
			AtPara at = new AtPara(keyVals);
			DataSet dsDtls = null;
			if (dtlJSON != null)
				dsDtls = Json.ToDataSet(dtlJSON);
			//  保存表单数据
			Dev2Interface.Node_SaveWork(workId, at.getHisHT(),dsDtls);
			//发送流程
			Dev2Interface.Node_SendWork("032", workId,0,person);
		}
		return "执行成功.";
}

// 用于记录已经出现过的人员ID
//			Map<String, Map<String, Object>> encounteredPersons = new HashMap<>();
//			//循环实绩数据，同一个填写人的数据生成从表数据，保存到流程从表中，发送流程
//			for (DataRow dr1 : dt1.Rows) {
//				String person= dr1.getValue("person").toString();
//				// 判断人员ID是否已经出现过
//				if (encounteredPersons.containsKey(person)) {
//					continue;
//				} else {
//					// 新增该人员ID
//					encounteredPersons.put(person, new HashMap<String, Object>());
//				}
//				String dtldata ="";
//				for (DataRow dr2 : dt1.Rows) {
//					//过滤同一个人的数据
//					if (dr1.getValue("person").toString().equals(person)) {
						// 生成从表数据
//						String shiji = dr.getValue(monthData).toString();
//						String shiji_Sort1 = dr.getValue("Sort1").toString();
//						String shiji_Sort2 = dr.getValue("Sort2").toString();
//						dtldata ="{'BirthYear':'"+year+"','YueFen':'"+monthData+"','Sort1':'"+shiji_Sort1+"','Sort2':'"+shiji_Sort2+"','ShiJi':'"+shiji+"'},";
//					}
//				}

	private static final Map<String, String> MONTH_MAP = new HashMap<String, String>() {{
		put("01", "January");
		put("02", "February");
		put("03", "March");
		put("04", "April");
		put("05", "May");
		put("06", "June");
		put("07", "July");
		put("08", "August");
		put("09", "September");
		put("10", "October");
		put("11", "November");
		put("12", "December");
	}};

	public String convertMonth() {
		String month = new SimpleDateFormat("MM").format(new Date()); // 01 02 03 04 05 06 07 08 09 10 11 12
		String monthData = MONTH_MAP.get(month);
		// 注意：原代码没有处理 monthData 为 null 的情况（即非法输入），此处保留原行为
		return monthData;
	}
}
