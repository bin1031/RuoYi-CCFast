package bp.wf.httphandler;


import bp.da.DataRow;
import bp.da.DataTable;
import bp.da.DataType;
import bp.da.Log;
import bp.sys.MapAttr;
import bp.sys.MapAttrs;
import bp.tools.StringUtils;
import net.sf.json.JSONArray;
import net.sf.json.JSONNull;
import net.sf.json.JSONObject;

import javax.swing.plaf.nimbus.AbstractRegionPainter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Iterator;
import java.util.concurrent.atomic.AtomicReference;

/**
 * 页面功能实体
 */
public class WF_Admin_AI extends bp.difference.handler.DirectoryPageBase {
    // #region AI表单.
    /// <summary>
/// 根据提示信息生成字段.
/// </summary>
/// <returns></returns>
//	public String AiFrm_GenerAttrs() throws Exception {
//		String words = this.GetRequestVal("Words");
//		String frmID = this.getFrmID();
//
//		// 根据words 根据表单ID. 生成一个 具有 No,Name的 json.
//
//		//假设生成如下字段.
//		MapAttrs attrs = new MapAttrs();
//		attrs.Retrieve("FK_MapData",frmID);
//
//		DataTable dt = attrs.ToDataTableField();
//		dt.Columns.get("KeyOfEn").setColumnName("No");
//		dt.Columns.get("Name").setColumnName("Name");
//		return bp.tools.Json.ToJson(dt);
//	}

    public String AiFrm_GenerAttrs() throws Exception {
        String words = this.GetRequestVal("Words");
        if (StringUtils.isNotEmpty(words)==false)
            return "";
        String frmID = this.getFrmID();
        // 根据words 根据表单ID. 生成一个 具有 No,Name的 json.
        MapAttrs attrs = new MapAttrs();
        attrs.Retrieve("FK_MapData", frmID);
        String strs=",";
        for (MapAttr attr: attrs.ToJavaList()  ) {
            strs+=attr.getName()+",";
        }
        //调用接口.
       // return

        DataTable dt = new DataTable();
        dt.Columns.Add("No");
        dt.Columns.Add("Name");
        dt.Columns.Add("KeyOfEN");
        dt.Columns.Add("DataType");
        dt.Columns.Add("minLen");
        dt.Columns.Add("maxLen");

        return "正在开发中";

//            String responseJson = readFromJsonFile("/Users/mac/dev/Zhoupeng/ccflowai_vehicle.json");
//        String responseJson = "[]";
//            JSONArray columns = converToArrayFromZhipuAI(responseJson);
//            if (columns != null && columns.size() > 0) {
//                Iterator<JSONObject> it = columns.iterator();
//                while (it.hasNext()) {
//                    JSONObject o1 = (JSONObject) it.next();
//                    if (o1==null)
//                        continue;
//                    String cnname = (String) o1.get("cnname");
//                    if (strs.contains(","+cnname+",")==true)
//                        continue;
//
//                        String name = (String) o1.get("name");
//                        String datatype = (String) o1.get("datatype");
//                        Object length = o1.get("length");
//
//                        DataRow row = configRows(dt, frmID, name, cnname, datatype, length);
//                        if (row != null) {
//                            dt.Rows.add(row);
//                        }
//                }
//            }
//        DataTable dt = attrs.ToDataTableField();
//        dt.Columns.get("KeyOfEn").setColumnName("No");
//        dt.Columns.get("Name").setColumnName("Name");
//        return bp.tools.Json.ToJson(dt);
    }

    private DataRow configRows(DataTable dt, String frmID, String name, String cnname, String datatype, Object lenObj) throws Exception {
        int minLen = 0;
        int maxLen = 10;

        int datatypeInt = DataType.AppString;
        switch (datatype.toUpperCase()) {
            case "VARCHAR":
            case "TEXT":
                datatypeInt = DataType.AppString;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "DATE":
                datatypeInt = DataType.AppDate;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "DATETIME":
                datatypeInt = DataType.AppDateTime;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "INT":
                datatypeInt = DataType.AppInt;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "DECIMAL":
            case "FLOAT":
                datatypeInt = DataType.AppFloat;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    String[] array = lenStr.split(",");
                    if (array != null && array.length > 1) {
                        maxLen = Integer.parseInt(array[0]);
                        minLen = Integer.parseInt(array[1]);
                    } else {
                        try {
                            maxLen = Integer.parseInt(lenStr);
                        } catch (Exception e) {
                        }
                    }
                }
                break;
            default:
        }
        DataRow row = saveRow(dt, frmID, name, cnname, datatypeInt, minLen, maxLen);
        return row;
    }

    private DataRow saveRow(DataTable dt, String frmID, String name, String cnname, int datatype, int minLen, int maxLen) throws Exception {
        DataRow dr = dt.NewRow();
        dr.setValue("No", buildAttr (name, cnname, datatype, minLen, maxLen));
//                name + "*" + cnname + "*" + datatype + "*" + minLen + "*" + maxLen);
        dr.setValue("Name", cnname);
        dr.setValue("KeyOfEN", name);
        dr.setValue("DataType", datatype);
        dr.setValue("minLen", minLen);
        dr.setValue("maxLen", maxLen);

        return dr;
    }

    private MapAttr configAttrs(String frmID, String name, String cnname, String datatype, Object lenObj) throws Exception {
        int minLen = 0;
        int maxLen = 10;

        int datatypeInt = DataType.AppString;
        switch (datatype.toUpperCase()) {
            case "VARCHAR":
            case "TEXT":
                datatypeInt = DataType.AppString;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "DATE":
                datatypeInt = DataType.AppDate;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "DATETIME":
                datatypeInt = DataType.AppDateTime;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "INT":
                datatypeInt = DataType.AppInt;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    try {
                        maxLen = Integer.parseInt(lenStr);
                    } catch (Exception e) {
                    }
                }
                break;
            case "DECIMAL":
            case "FLOAT":
                datatypeInt = DataType.AppFloat;
                if (lenObj != null && JSONNull.getInstance() != lenObj) {
                    String lenStr = "" + lenObj;
                    String[] array = lenStr.split(",");
                    if (array != null && array.length > 1) {
                        maxLen = Integer.parseInt(array[0]);
                        minLen = Integer.parseInt(array[1]);
                    } else {
                        try {
                            maxLen = Integer.parseInt(lenStr);
                        } catch (Exception e) {
                        }
                    }
                }
                break;
            default:
        }
        MapAttr attr = saveAttrs(frmID, name, cnname, datatypeInt, minLen, maxLen, false);
        return attr;
    }

    private MapAttr saveAttrs(String frmID, String name, String cnname, int datatype, int minLen, int maxLen, boolean toSave) throws Exception {
        MapAttr attr = new MapAttr();

        String mypk = frmID + "_" + name;
        attr.setMyPK(mypk);
        if (attr.RetrieveFromDBSources() == 1)
            return null;

        attr.SetValByKey("FK_MapData", frmID);
        attr.setKeyOfEn(name);
        attr.setName(cnname);
        attr.setMyDataType(datatype);
//        attr.setMyDataType(DataType.AppString);
        attr.setMinLen(minLen);
        attr.setMaxLen(maxLen); //最大长度.

        if (toSave) {
            attr.Insert();
        }
        return attr;
    }

    private JSONObject findAttr(JSONArray array, String findKey, String findValue) {
        AtomicReference<JSONObject> result = new AtomicReference<>(new JSONObject());
        array.forEach(obj -> {
            if (findValue.equals(((JSONObject) obj).getString(findKey))) {
                result.set((JSONObject) obj);
            }
        });
        return result.get();
    }

    private String buildAttr(String name, String cnname, int datatype, int minLen, int maxLen) {
        String splitChar = "*";
        return name + splitChar + cnname + splitChar+ datatype + splitChar + minLen + splitChar + maxLen;
    }

    /// <summary>
    /// 保存字段.
    /// </summary>
    /// <returns></returns>
    public String AiFrm_SaveAttrs() throws Exception {
        String frmID = this.GetRequestVal("FrmID"); //所有的字段.
//        String attrsJson = this.GetRequestVal("Attrs"); //所有的字段.
        String selectedAttrs = this.GetRequestVal("SelectedAttrs");

        Arrays.asList(selectedAttrs.split(",")).forEach(attr -> {
            String noStr = attr;  // xinming*姓名*varchar(100)*100
            String[] array = noStr.split("\\*");
            if (array != null && array.length >= 5) {
                String name = array[0];
                String cnname = array[1];
                int datatype = Integer.parseInt(array[2]);
                int minLen = Integer.parseInt(array[3]);
                int maxLen = Integer.parseInt(array[4]);

                try {
                    saveAttrs(frmID, name, cnname, datatype, minLen, maxLen, true);
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        });
        return "保存成功，请刷新表单显示增加的字段.";
    }

    //for debug
    private String readFromJsonFile(String filePath) {
        try {
            byte[] jsonData = Files.readAllBytes(Paths.get(filePath));
            return new String(jsonData);
        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }

    private JSONArray converToArrayFromZhipuAI(String jsonStr) {
        JSONObject jsonObj = JSONObject.fromObject(jsonStr);
        if (jsonObj.size() > 0) {
            Log.DebugWriteInfo(String.format("json size: %d", jsonObj.size()));
        }

        JSONArray jsonList = new JSONArray();

        Iterator<Object> it = jsonObj.keys();
        while (it.hasNext()) {
            String key = (String) it.next();
            if ("columns".equals(key) || "fields".equals((key))) {
                jsonList = jsonObj.getJSONArray(key);
                if (jsonList != null) {
                    Log.DebugWriteInfo(jsonList.toString());
                }
            } else {
                JSONObject o1 = (JSONObject) jsonObj.get(key); //jsonObj.getJSONObject(key);

                if (o1 != null) {
                    Iterator<Object> it11 = o1.keys();
                    while (o1 != null && it11.hasNext()) {
                        String key11 = (String) it11.next();
                        if ("columns".equals(key11) || "fields".equals((key11))) {
                            jsonList = o1.getJSONArray(key11);
                            if (jsonList != null) {
                                Log.DebugWriteInfo(jsonList.toString());
                            }
                        }
                    }
                }
            }
        }
        if (jsonList != null) {
            Log.DebugWriteInfo(String.format("array size: %d", jsonList.size()));
        }
        return jsonList;
    }

    /**
     * 构造函数
     */
    public WF_Admin_AI() {
    }

}
