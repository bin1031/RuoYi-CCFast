package bp.ents;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.en.*;
import bp.en.Map;
import bp.sys.*;
import bp.tools.StringUtils;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.Locale;


public class Glo
{
	private static final ObjectMapper JSON_MAPPER = new ObjectMapper();

	/**
	 是否存在

	 @param classID
	*/
	public static boolean IsExitMap(String classID)
	{
		return Cache.IsExitMapTS(classID);
	}
	public static Map SetMap(String classID, String mapData) throws Exception {
		if (mapData == null)
		{
			throw new RuntimeException("err@classID=[" + classID + "]的mapData不能为空.");
		}
		JsonNode json = JSON_MAPPER.readTree(mapData);

		Map myMap = new Map();


			///#region 主表信息.
		String physicsTable = json.path("PhysicsTable").asText("");
		if (SystemConfig.getAppCenterDBType().equals(DBType.KingBaseR3)|| SystemConfig.getAppCenterDBType().equals(DBType.KingBaseR6ForMySQL) || SystemConfig.getAppCenterDBType().equals(DBType.KingBaseR6))
		{
			if (physicsTable.equals("Sys_Enum")) {
				physicsTable += "s";
			}
		}
		myMap.setPhysicsTable(physicsTable);
		myMap.setEnDesc(json.path("EnDesc").asText(""));
		myMap.setCodeStruct(json.path("CodeStruct").asText(""));
		myMap.ParaFields = json.path("ParaFields").asText("");
		if (DataType.IsNullOrEmpty(myMap.ParaFields) == true)
		{
			myMap.ParaFields = null; //参数字段.
		}
		myMap.FJSavePath = json.path("FJSavePath").asText("");
			///#endregion 主表信息.


			///#region 字段集合
		String attrs = JSON_MAPPER.writeValueAsString(json.path("attrs"));
		DataTable dtAttrs = bp.tools.Json.ToDataTable(attrs);
		for (DataRow dr : dtAttrs.Rows)
		{
			int myDataType = Integer.parseInt(dr.getValue("MyDataType").toString());
			FieldType myFieldType = FieldType.forValue(Integer.parseInt(dr.getValue("MyFieldType").toString()));

			Attr attr = new Attr();
			String key = dr.getValue("Key").toString();
			attr.setKey(key);
			attr.setDesc(dr.getValue("Desc").toString());
			attr.setField(dr.getValue("Field").toString());
			attr.HelperUrl = dr.getValue("HelperUrl").toString();

			attr.setUIBindKey( dr.getValue("UIBindKey").toString());
			attr.setUIRefKeyText(dr.getValue("UIRefKeyText").toString());
			attr.setUIRefKeyValue( dr.getValue("UIRefKeyValue").toString());

			attr.UITag = dr.getValue("UITag").toString(); //枚举字段.

			attr.setItIsSupperText( Integer.parseInt(dr.getValue("IsSupperText").toString()));
			//.最小长度
			attr.setMinLength( Integer.parseInt(dr.getValue("MinLength").toString()));
			attr.setMaxLength(Integer.parseInt(dr.getValue("MaxLength").toString())); //.最大长度
			attr.setUIWidth(Integer.parseInt(dr.getValue("UIWidth").toString())); //.宽度.

			attr.setDefaultVal(dr.getValue("_defaultVal").toString()); //.默认值.
			if (dr.getValue("UIVisible").toString().equals("false"))
				attr.setUIVisible(false);
			else
				attr.setUIVisible(true);
			if (dr.getValue("UIIsLine").toString().equals("false"))
				attr.UIIsLine =false;
			else
				attr.UIIsLine =true;


			attr.HelperUrl = dr.getValue("HelperUrl").toString();
			key = key.toUpperCase();
			if((physicsTable.toUpperCase().equals("SYS_MAPEXT") == true ||physicsTable.toUpperCase().equals("WF_COND") == true) &&(key.equals("TAG1") || key.equals("TAG2") || key.equals("TAG3") || key.equals("TAG4")))
				attr.setMyDataType( DataType.AppString);
			else
				attr.setMyDataType( myDataType); //类型.
			attr.setMyFieldType( myFieldType);
			attr.setUIContralType(UIContralType.forValue(Integer.parseInt(dr.getValue("UIContralType").toString())));
			myMap.AddAttr(attr);
		}

			///#endregion 字段集合


			///#region 查询条件.

		//日期
		myMap.DTSearchKey = json.path("DTSearchKey").asText("");
		myMap.DTSearchLabel = json.path("DTSearchLabel").asText("");
		myMap.DTSearchWay = DTSearchWay.forValue(Integer.parseInt(json.path("DTSearchWay").asText("0")));

		//数值类型的范围.
		myMap.SearchFieldsOfNum = json.path("SearchFieldsOfNum").asText("");

		//字段查询条件
		String fields = json.get("searchFields")==null?null:JSON_MAPPER.writeValueAsString(json.get("searchFields"));
		if(fields!=null){
			DataTable dt = bp.tools.Json.ToDataTable(fields);
			String searchFields="";
			for (DataRow dr : dt.Rows)
			{
				searchFields+="@"+dr.getValue("label").toString()+"="+dr.getValue("searchKey").toString();
			}
			myMap.SearchFields=searchFields;
		}
		//查询条件 - 枚举外键的集合.
		String ass = JSON_MAPPER.writeValueAsString(json.path("searchFKEnums"));
		DataTable dtAss = bp.tools.Json.ToDataTable(ass);
		for (DataRow dr : dtAss.Rows)
		{
			myMap.AddSearchAttr(dr.getValue("AttrKey").toString());
		}

		//查询条件 - 枚举外键的集合.
		ass = JSON_MAPPER.writeValueAsString(json.path("searchNormals"));
		DataTable dtNor = bp.tools.Json.ToDataTable(ass);
		for (DataRow dr : dtNor.Rows)
		{
			SearchNormal sn = new SearchNormal();
			sn.setKey(dr.getValue("Key").toString()); //  key || '';
			sn.setLab(dr.getValue("Lab").toString()); //  lab || '';
			sn.setRefAttrKey(dr.getValue("RefAttrKey").toString()); //  refAttr || '';
			sn.setDefaultSymbol(dr.getValue("DefaultSymbol").toString()); //  DefaultSymbol || '';
			sn.setDefaultVal(dr.getValue("DefaultVal").toString()); // defaultValue || '';
			sn.setTBWidth(Integer.parseInt(dr.getValue("TBWidth").toString())); // tbwidth || 120;
			sn.setItIsHidden(Boolean.parseBoolean(dr.getValue("IsHidden").toString())); // !!isHidden;
			myMap.getSearchNormals().Add(sn);
		}

			///#endregion 查询条件.

		String rms = JSON_MAPPER.writeValueAsString(json.path("rms"));
		DataTable dtrms = bp.tools.Json.ToDataTable(rms);
		for(DataRow dr : dtrms.Rows)
		{
			if ((int)dr.getValue("RefMethodType") == 6)
			{
				String classId = dr.getValue("RefDtlClsID").toString();
				String refDtlClsId = dr.getValue("RefDtlClsID").toString();
				if(StringUtils.isEmpty(classId) || StringUtils.isEmpty(refDtlClsId)) {
					continue;
				}
				myMap.AddDtl(dr.getValue("RefDtlClsID").toString(), dr.getValue("RefDtlRefPK").toString(),
						dr.getValue("GroupName").toString());
			}
		}

		return myMap;

		//移除该en的缓存
//		Cache.ClearSQL(classID);

	}
	/**
	 获得map的方法

	 @param tsClassID
	 @return
	*/
	public static Map GenerMap(String tsClassID)
	{
		if (tsClassID == null)
			throw new RuntimeException("err@错误：tsClassID 不能为null. ");
		String caseTsClassID = tsClassID;
		Map map = Cache.GetMapTS(caseTsClassID);
		if (map != null)
			return map;
		throw new RuntimeException("err@没有找到 " + tsClassID + " 的map。");
	}

}
