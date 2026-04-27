package bp.sys;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.en.Row;
import bp.tools.Json;
import bp.tools.StringUtils;
import bp.web.WebUser;
import net.sf.json.JSONObject;

import java.util.Hashtable;

public class GloGenerDBSrc {

    ///#region A. 执行实例-获得结果
    /**
     * 执行Porc
     *
     * @param en
     * @param paras 参数
     * @return 执行结果
     */
    public static String ExecGenerDBSrc_SFProc(GenerDBSrc en, Hashtable paras) throws Exception {
        if (en.getDoWay().equals("None") == true) {
            return ""; // 可能未启用
        }

        if (en.getDBModel().equals("SFProc") == false) {
            throw new RuntimeException("err@当前不是执行的过程，无法返回结果. DBModel=" + en.getDBModel());
        }

        if (paras == null) {
            paras = new Hashtable();
        }

        if (en.getDoWay().equals("SelfSQL") == true) {
            String doc = en.getDoc();
            doc = Glo.DealExp(doc, paras);

            //   doc = bp.da.DataType.DealSQLExpHT(doc, paras);
            SFDBSrc dbsrc = new SFDBSrc(en.getDBSrc());
            int i = dbsrc.RunSQL(doc);
            return "";
        }

        if (en.getDoWay().equals("SelfWebApiGet") == true) {
            return ExecGenerDBSrc_SFTableSearch_SelfWebApiGet(en, paras);
        }

        if (en.getDoWay().equals("SelfWebApiPost") == true) {
            return ExecGenerDBSrc_SFTableSearch_SelfWebApiPost(en, paras);
        }

        if (en.getDoWay().equals("SFProc") == true) {
            SFProc porc = new SFProc(en.getDoc());
            return porc.Exec(paras);
        }

        if (en.getDoWay().equals("EventBase") == true) {
            //// 获取事件类.
            String evName = en.getDoc();
            bp.sys.base.EventBase ev = null;
            try {
                ev = bp.en.ClassFactory.GetEventBase(evName);
            } catch (RuntimeException ex) {
                throw new RuntimeException("@事件名称:" + evName + "拼写错误，或者系统不存在。说明：事件所在的类库必须是以BP.开头，并且类库的BP.xxx.dll。");
            }
            if (ev == null) {
                throw new RuntimeException("@事件名称:" + evName + "拼写错误，或者系统不存在。说明：事件所在的类库必须是以BP.开头，并且类库的BP.xxx.dll。");
            }

            Row myrow = new Row();
            for (Object key : paras.keySet()) {
                myrow.put((String) key, paras.get(key));
            }
            //开始执行.
            ev.setSysPara(myrow);
            ev.Do();
            String str = ev.SucessInfo;
            if(DataType.IsNullOrEmpty(str))
                str = "";
            if (str.contains("err@") == true) {
                throw new RuntimeException(str);
            }
            return str;
        }

        if (en.getDoWay().equals("BuessUnit") == true) {
            BuessUnitBase enBuesss = bp.sys.base.Glo.GetBuessUnitEntityByEnName(en.getDoc());
            if (enBuesss == null) {
                throw new RuntimeException("err@没有实例化业务单元实体:[" + en.getDoc() + "]请检查，该类是否移除? ");
            }
            enBuesss.WorkID = paras.get("WorkID") != null ? Long.parseLong(paras.get("WorkID").toString()) : 0;
            enBuesss.EventID = paras.get("EventSource") != null ? paras.get("EventSource").toString() : "";
            enBuesss.BodyDoc = Json.ToJson(paras);

            Object tempVar = enBuesss.DoIt();
            String val2 = tempVar instanceof String ? (String) tempVar : null;
            if(DataType.IsNullOrEmpty(val2)) val2 = "";
            return val2;
        }

        throw new RuntimeException("err@没有判断的数据：" + en.getDoWay());
    }
    ///#endregion B. 执行实例-获得结果.

// #region B. 执行实例获得数据源.

    /// <summary>
    /// 获得
    /// </summary>
    /// <param name="en"></param>
    /// <param name="paras"></param>
    /// <returns></returns>
    public static DataTable ExecGenerDBSrc_SFTableSearch(GenerDBSrc en, Hashtable paras) throws Exception {
        if (en.getDoWay().equals("None") == true)
            return new DataTable(); // 可能未启用

        if (en.getDBModel().equals("SFProc") == true)
            throw new Exception("err@当前是过程，不能返回 DataTable.");

        if (paras == null) paras = new Hashtable();

        String data = "";
        if (en.getDoWay().equals("SelfSQL") == true) {
            String doc = en.getDoc();
            if (DataType.IsNullOrEmpty(en.getDoc()) == true)
                throw new Exception("err@没有配置数据源SQL不能加载");
            if (paras.containsKey("PageIdx") == true && (en.getMarkID().equals("Pop.TableInit") || en.getMarkID().equals("Pop.TablePageNum")))
                doc = GetTableSearch(en, paras);
            else doc = Glo.DealExp(doc, paras);
            SFDBSrc dbsrc = new SFDBSrc(en.getDBSrc());
            return dbsrc.RunSQLReturnTable(doc);
        }

        if (en.getDoWay().equals("SelfWebApiGet") == true) {
            String data1 = ExecGenerDBSrc_SFTableSearch_SelfWebApiGet(en, paras);
            return bp.tools.Json.ToDataTable(data1);
        }

        if (en.getDoWay().equals("SelfWebApiPost") == true) {
            String data2 = ExecGenerDBSrc_SFTableSearch_SelfWebApiPost(en, paras);
            return bp.tools.Json.ToDataTable(data2);
        }

        if (en.getDoWay().equals("SearchDBSrc") == true) {
            SFSearch sfSearch = new SFSearch(en.getDoc());
            return sfSearch.GenerHisDataTable(paras);
        }

        if (en.getDoWay().equals("SFTableDBSrc") == true) {
            SFTable table = new SFTable(en.getDoc());
            return table.GenerHisDataTable(paras);
        }

        // 静态的数据.
        if (en.getDoWay().equals("StaticData")) {
            String doc = en.getDoc();
            DataTable dt = new DataTable();
            if(DataType.IsNullOrEmpty(doc))
                return dt;
            data = Glo.DealSQLExpHT(doc, paras);
            data = data.replace("\n","");
            dt =  bp.tools.Json.ToDataTable(data);
            if(dt.Rows.isEmpty())
                return dt;
            if((paras.containsKey("Key") ||  paras.containsKey("key") || paras.containsKey("KEY"))&& dt.Columns.size()>=3){
                //默认第三个节点就是对key数据的过滤
                String columnName = dt.Columns.get(2).ColumnName;
                String val = "";
                for (Object key : paras.keySet())
                {
                    if(key == null)
                        continue;
                    if(key.toString().toLowerCase().equals("key")){
                        if(paras.get(key)==null || paras.get(key).toString().equals(""))
                            continue;
                        val = paras.get(key).toString();
                        break;
                    }
                }
                if(DataType.IsNullOrEmpty(val))
                    return dt;
                DataRow[] drs = dt.Select(columnName+"='"+val+"'");
                DataTable dtt = dt.clone();
                for(DataRow dr : drs){
                    dtt.Rows.add(dr);
                }
                return dtt;
            }else{
                //dt.Columns.Add(doc);
                //dt.Rows.get(0).setValue(doc, data);
                return dt;
            }
//            return bp.tools.Json.ToDataTable(data);
        }
        throw new Exception("err@没有判断的数据");
    }

    public static ResultObj GenerDBSrc_ResultObj(GenerDBSrc en, Hashtable paras) {
        ResultObj resultObj = new ResultObj();
        try {
            DataTable dt = ExecGenerDBSrc_SFTableSearch(en, paras);

            String json = bp.tools.Json.ToJson(dt);
            resultObj.data = json;
            resultObj.code = 200;

            return resultObj;
        } catch (Exception ex) {
            resultObj.code = 500;
            resultObj.message = "编号:No=" + en.getMyPK() + ",异常信息:err:" + ex.getMessage();
            return resultObj;
        }
    }

    public static ResultObj GenerDBSrc_ResultObj(String no, Hashtable paras) throws Exception {
        GenerDBSrc en = new GenerDBSrc(no);
        return GenerDBSrc_ResultObj(en, paras);
    }

    private static String ExecGenerDBSrc_SFTableSearch_SelfWebApiGet(GenerDBSrc en, Hashtable paras) throws Exception {

        String url = en.GetValByKey("Url").toString();
        url = Glo.DealExp(url, paras);

        SFDBSrc src = new SFDBSrc(en.getDBSrc());
        url = src.getConnString() + "/" + url;
        url = url.replace("\\\\", "\\");
        url = url.replace("\\\\", "\\");

        if (url.toLowerCase().indexOf("token") == -1) {
            if (url.contains("?")) {
                url += "&Token=" + WebUser.getToken();
            } else {
                url += "?Token=" + WebUser.getToken();
            }
        }

        String data = bp.tools.HttpClientUtil.doGet(url);
        if (data.startsWith("err@"))
            throw new RuntimeException(data);
        try {
            JSONObject jsonObject = JSONObject.fromObject(data);
            ResultObj obj = new ResultObj();
            obj.code = jsonObject.getInt("code"); // 200=执行成功, 404=配置错误，500=执行错误.
            obj.message = jsonObject.getString("message");
            obj.data = jsonObject.getString("data");
            if (obj.code == 200 || obj.code == 0)
                return obj.data;
            throw new RuntimeException(obj.message + ":" + obj.data);
        } catch (Exception ex) {
            return data;
        }
    }

    private static String ExecGenerDBSrc_SFTableSearch_SelfWebApiPost(GenerDBSrc en, Hashtable paras) throws Exception {
        String url = en.GetValByKey("Url").toString();
        url = Glo.DealExp(url, paras);

        SFDBSrc src = new SFDBSrc(en.getDBSrc());
        url = src.getConnString() + "/" + url;
        url = url.replace("\\\\", "\\");
        url = url.replace("\\\\", "\\");

        if (url.toLowerCase().indexOf("token") == -1) {
            if (url.contains("?")) {
                url += "&Token=" + WebUser.getToken();
            } else {
                url += "?a=b&Token=" + WebUser.getToken(); // 修改点：拼接 ?a=b
            }
        }

        String body = Glo.DealExp(en.getBodyDoc(), paras);
        String head = Glo.DealExp(en.getHeadDoc(), paras);

        ResultObj data = bp.en.OverrideFile.Data_WebApi_GenerStandReturnObj("Post", url, body, head);
        if (data.code == 200)
            return data.data;
        throw new Exception(data.message + " " + data.data);

    }
    //#endregion B.执行实例获得数据源.

    //#region C.初始化数据

    /// <summary>
    /// 获得数据源实体,根据markID,dbModel,实体主键.
    /// </summary>
    /// <param name="markID"></param>
    /// <param name="dbModel"></param>
    /// <param name="pkVal"></param>
    /// <returns></returns>
    /// <exception cref="Exception"></exception>
    ///

    public static GenerDBSrc GenerDBSrc_InitData(String markID, String dbModel, String pkVal, String projectID) throws Exception {
        //定义变量.
        String objPKVal1 = ""; //操作对象的主键值1(一级对象), PageID,

        GenerDBSrc en = new GenerDBSrc();
        en.SetValByKey("MarkID", markID);
        en.SetValByKey("DoWay", "None");
        en.SetValByKey("DBModel", dbModel); //数据模式.
        en.SetValByKey("RefPKVal", pkVal); //关联的主键.
        if(StringUtils.isNotBlank(projectID)) {
            en.SetValByKey("ProjectID", projectID); // 关联的大屏 ID
            en.SetValByKey("WidgetID", pkVal);
        }


        ///#region 检查是否是1级对象
        //检查是否是1级对象? 表单:
        objPKVal1 = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Sys_MapData WHERE No='" + pkVal + "'", null);
        if (objPKVal1 != null) {
            en.setMyPK("Frm." + pkVal + "." + markID);
            if (en.RetrieveFromDBSources() == 0) {
                en.SetValByKey("ObjModel", "Frm"); //模式.
                en.SetValByKey("FrmID", pkVal);
                en.SetValByKey("OperID1", pkVal);
                en.Insert();
            }
            return en;
        }

        //报表:
        objPKVal1 = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Sys_Rpt WHERE No='" + pkVal + "'", null);
        if (objPKVal1 != null) {
            en.setMyPK("Rpt" + pkVal + "." + markID);
            if (en.RetrieveFromDBSources() == 0) {
                en.SetValByKey("ObjModel", "Rpt"); //模式.
                en.SetValByKey("RptID", pkVal);
                en.SetValByKey("OperID1", pkVal);
                en.Insert();
            }
            return en;
        }

        //流程:
        objPKVal1 = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM WF_Flow WHERE No='" + pkVal + "'", null);
        if (objPKVal1 != null) {
            en.setMyPK("Flow." + pkVal + "." + markID);
            if (en.RetrieveFromDBSources() == 0) {
                en.SetValByKey("ObjModel", "Flow"); //模式.
                en.SetValByKey("FlowNo", pkVal);
                en.SetValByKey("OperID1", pkVal);
                en.Insert();
            }
            return en;
        }
        //接收人
        if (DataType.IsNumStr(pkVal) && markID.equals("ByGenerDBSrc")) {
            int objPKVal = DBAccess.RunSQLReturnValInt("SELECT NodeID FROM WF_Node WHERE NodeID=" + pkVal, 0);
            if (objPKVal != 0) {
                en.setMyPK("Accepter." + pkVal + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Accepter"); //模式.
                    en.SetValByKey("NodeID", pkVal);
                    en.SetValByKey("OperID1", pkVal);
                    en.Insert();
                }
                return en;
            }
        }

        ///#endregion 检查是否是1级对象
        // 可视化设计器小部件 (Visual Designer Widget):
        if (markID.equals("VDWidget")) {
            en.setMyPK("VDWidget." + pkVal + "." + markID);
            if (en.RetrieveFromDBSources() == 0) {
                en.SetValByKey("ObjModel", "VDWidget"); //模式.
                en.SetValByKey("OperID1", pkVal);
                en.Insert();
            }
            return en;
        }

        ///#region 检查是否是2级对象
        //节点:
        if (DataType.IsNumStr(pkVal) == true) {
            objPKVal1 = DBAccess.RunSQLReturnStringIsNull("SELECT FK_Flow FROM WF_Node WHERE NodeID='" + pkVal + "'", null);
            if (objPKVal1 != null) {
                en.setMyPK("Node." + pkVal + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Node"); //模式.
                    en.SetValByKey("NodeID", pkVal);
                    en.SetValByKey("OperID1", objPKVal1);
                    en.SetValByKey("OperID1", pkVal);
                    en.Insert();
                }
                return en;
            }
        }
        //字段:
        objPKVal1 = DBAccess.RunSQLReturnStringIsNull("SELECT FK_MapData FROM Sys_MapAttr WHERE MyPK='" + pkVal + "'", null);
        if (objPKVal1 != null) {
            en.setMyPK("Frm." + pkVal + "." + markID);
            if (en.RetrieveFromDBSources() == 0) {
                en.SetValByKey("ObjModel", "Frm"); //模式.
                en.SetValByKey("FrmID", objPKVal1);
                en.SetValByKey("OperID1", pkVal);
                en.Insert();
                if (markID.equals("MultipleChoiceSmall") || markID.equals("SingleChoiceSmall")) {
                    MapExt mapExt = new MapExt();
                    mapExt.setFrmID(objPKVal1);
                    mapExt.setExtModel(markID);
                    mapExt.setExtType(markID);
                    mapExt.setAttrOfOper(pkVal.replace(objPKVal1 + "_", ""));
                    mapExt.setMyPK(objPKVal1 + "_" + markID);
                    if (mapExt.getIsExits() == false)
                        mapExt.Insert();
                }


            }
            return en;
        }
        //窗口:
        objPKVal1 = DBAccess.RunSQLReturnStringIsNull("SELECT PageID FROM GPM_WindowTemplate WHERE No='" + pkVal + "'", null);
        if (objPKVal1 != null) {
            en.setMyPK("Rpt." + objPKVal1 + "." + pkVal + "." + markID);
            if (en.RetrieveFromDBSources() == 0) {
                en.SetValByKey("ObjModel", "Rpt"); //模式.
                en.SetValByKey("RptID", objPKVal1);
                en.SetValByKey("OperID1", pkVal);
                en.Insert();
            }
            return en;
        }

        //MapExt:
        MapExt me = new MapExt();
        me.setMyPK(pkVal);
        if (me.RetrieveFromDBSources() == 1) {
            if (me.getExtModel().equals("Pop") == true || me.getExtModel().equals("Cascader") == true || me.getExtModel().equals("FieldPopShowDtl")==true) {
                // AttrOfOper 是字段的 KeyOfEn.
                en.setMyPK("Frm." + me.getFrmID() + "_" + me.getAttrOfOper() + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Frm"); //模式.
                    en.SetValByKey("FrmID", me.getFrmID());
                    en.SetValByKey("OperID1", me.getFrmID() + "_" + me.getAttrOfOper());
                    en.SetValByKey("OperID2", me.getAttrOfOper());
                    en.Insert();
                }
                return en;
            }

            //控件-填充.
            if (me.getExtModel().equals("FullDataDtl") == true
                    || me.getExtModel().equals("ActiveDDL") == true
                    || me.getExtModel().equals("DDLFullCtrl") == true
                    || me.getExtModel().equals("TBFullCtrl") == true
                    || me.getExtModel().equals("AutoFullDLL") == true
                    || me.getExtModel().equals("MultipleChoiceSearch") == true
                    || me.getExtModel().equals("MultipleChoiceList")) {
                // AttrOfOper 是字段的 KeyOfEn.
                if (me.getExtModel().equals("ActiveDDL") == true && DataType.IsNullOrEmpty(me.getTag1()) == false) {
                    me.setTag1("");
                    me.Update();
                }
                if (markID.equals("FullDataBody") || markID.equals("TBFullCtrl") || DataType.IsNullOrEmpty(me.getTag1()))
                    en.setMyPK("Frm." + me.getFrmID() + "_" + me.getAttrOfOper() + "." + markID);
                else
                    en.setMyPK("Frm." + me.getFrmID() + "_" + me.getAttrOfOper() + "." + me.getTag1() + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Frm"); //模式.
                    en.SetValByKey("FrmID", me.getFrmID());
                    en.SetValByKey("OperID1", me.getAttrOfOper());
                    en.SetValByKey("OperID2", me.getTag1());
                    en.Insert();
                }
                return en;
            }
            if (me.getExtModel().equals("FullDataDDL") == true || me.getExtModel().equals("FullDataAth") == true) {
                // AttrOfOper 是字段的 KeyOfEn.
                en.setMyPK("Frm." + me.getFrmID() + "_" + me.getAttrOfOper() + "." + me.getTag1() + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Frm"); //模式.
                    en.SetValByKey("FrmID", me.getFrmID());
                    en.SetValByKey("OperID1", me.getAttrOfOper());
                    en.SetValByKey("OperID2", me.getTag1());
                    en.Insert();
                }
                return en;
            }

            throw new RuntimeException("err@没有解析的类型,请增加GloGenerDBSrc:" + me.getExtModel());

        }
        ///#endregion 检查是否是1级对象
        FrmEvent frmEvent = new FrmEvent();
        frmEvent.setMyPK(pkVal);
        if (frmEvent.RetrieveFromDBSources() == 1) {
            if (frmEvent.getNodeID() != 0) {
                en.setMyPK("Node." + frmEvent.getNodeID() + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Node"); //模式.
                    en.SetValByKey("FlowNo", frmEvent.getFlowNo());
                    en.SetValByKey("NodeID", frmEvent.getNodeID());
                    en.SetValByKey("OperID1", markID);
                    en.Insert();
                }
                return en;
            }

            if (DataType.IsNullOrEmpty(frmEvent.getFlowNo()) == false) {
                en.setMyPK("Flow." + frmEvent.getFlowNo() + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Flow"); //模式.
                    en.SetValByKey("FlowNo", frmEvent.getFlowNo());
                    en.SetValByKey("OperID1", markID);
                    en.Insert();
                }
                return en;
            }

            if (DataType.IsNullOrEmpty(frmEvent.getFrmID()) == false) {
                en.setMyPK("Frm." + frmEvent.getFrmID() + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Frm"); //模式.
                    en.SetValByKey("FrmID", frmEvent.getFrmID());
                    en.SetValByKey("OperID1", markID);
                    en.Insert();
                }
                return en;
            }
        }

        // 检查是条件表达式.
        String sql = "SELECT FK_Node,FK_Flow,ToNodeID,FrmID,CondType,MyPK FROM WF_Cond WHERE MyPK='" + pkVal + "' ";
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        if (dt.Rows.size() == 1) {
            String myPK = dt.Rows.get(0).getValue("MyPK") instanceof String ? (String) dt.Rows.get(0).getValue("MyPK") : null;
            String flowNo = dt.Rows.get(0).getValue("FK_Flow") instanceof String ? (String) dt.Rows.get(0).getValue("FK_Flow") : null;
            String nodeID = dt.Rows.get(0).getValue("FK_Node") instanceof String ? (String) dt.Rows.get(0).getValue("FK_Node") : null;
            String toNodeID = dt.Rows.get(0).getValue("ToNodeID") instanceof String ? (String) dt.Rows.get(0).getValue("ToNodeID") : null;
            int condType = Integer.parseInt(dt.Rows.get(0).getValue("CondType").toString());
            //方向条件=2.流程完成条件=1, 抄送=4 , 启动子流程=3. 节点完成条件=0
            if (condType == 2 || condType == 1 || condType == 4 || condType == 3 || condType == 0) {
                en.setMyPK("Node." + myPK + "." + markID);
                if (en.RetrieveFromDBSources() == 0) {
                    en.SetValByKey("ObjModel", "Node"); //模式.
                    en.SetValByKey("NodeID", nodeID);
                    en.SetValByKey("FlowNo", flowNo);
                    en.Insert();
                }
                return en;
            }
        }

        // 检查是 htmldtlval 条件表达式.
        sql = "SELECT MyPK FROM GPM_WindowTemplateDtl WHERE MyPK='" + pkVal + "' ";
        dt = DBAccess.RunSQLReturnTable(sql);
        if (dt.Rows.size() == 1)
        {
            String myPK = dt.Rows.get(0).getValue("MyPK").toString();
            en.setMyPK("WindowTemplateDtl." + myPK + "." + markID);
            if (en.RetrieveFromDBSources() == 0)
            {
                en.SetValByKey("ObjModel", "WindowTemplateDtl"); //模式.
                en.Insert();
            }
            return en;
        }

        //增加方法
        sql = " SELECT No From Frm_Method WHERE No='" + pkVal + "' ";
        dt = DBAccess.RunSQLReturnTable(sql);
        if (dt.Rows.size() == 1){
            en.setMyPK("Method." + pkVal + "." + markID);
            if (en.RetrieveFromDBSources() == 0)
            {
                en.SetValByKey("ObjModel", "Method"); //模式.
                en.Insert();
            }
            return en;
        }
        throw new RuntimeException("err@没有判断模式:PKVal:" + pkVal + ",DBModel:" + dbModel + ",MarkID:" + markID);
    }

    public static void InitGenerDBSrc_SelfSQL(String objID, String markID, String dbModel, String sql) throws Exception {
        InitGenerDBSrc(objID, dbModel, "SelfSQL", markID, "local", sql);
    }

    public static void InitGenerDBSrc_SFTable(String objID, String markID, String dbModel, String tableID) throws Exception {
        InitGenerDBSrc(objID, dbModel, "SFTableDBSrc", markID, "local", tableID);
    }

    public static void InitGenerDBSrc(String pkVal, String dbModel, String doWay, String markID, String dbSrc, String doc, String bodyDoc) throws Exception {
        InitGenerDBSrc(pkVal, dbModel, doWay, markID, dbSrc, doc, bodyDoc, "");
    }

    public static void InitGenerDBSrc(String pkVal, String dbModel, String doWay, String markID, String dbSrc, String doc) throws Exception {
        InitGenerDBSrc(pkVal, dbModel, doWay, markID, dbSrc, doc, "", "");
    }

    public static void InitGenerDBSrc(String pkVal, String dbModel, String doWay, String markID, String dbSrc, String doc, String bodyDoc, String headDoc) throws Exception {
        GenerDBSrc en = GloGenerDBSrc.GenerDBSrc_InitData(markID, dbModel, pkVal, "");

        //属于单个属性的,都可以放入Doc 字段里.
        if (doWay.equals("SelfSQL") || doWay.equals("SFProc") || doWay.equals("BuessUnit")
                || doWay.equals("EventBase") || doWay.equals("StaticData") || doWay.equals("SearchDBSrc") || doWay.equals("SFTableDBSrc")) {
            en.SetValByKey("DoWay", doWay); //内容.
            en.SetValByKey("DBModel", dbModel);
            en.SetValByKey("DBSrc", dbSrc);
            en.SetValByKey("Doc", doc); //内容.
            en.Update();
        }

        // 接口模式.
        if (doWay.equals("SelfWebApiGet") || doWay.equals("SelfWebApiPost")) {

            en.SetValByKey("DoWay", doWay); //内容.
            en.SetValByKey("DBModel", dbModel);
            en.SetValByKey("DBSrc", dbSrc);

            en.SetValByKey("Doc", doc); //内容.
            en.SetValByKey("BodyDoc", bodyDoc);
            en.SetValByKey("HeadDoc", headDoc);
            en.Update();
        }
    }

    /// #endregion C.初始化数据
    //#region 针对Pop弹窗表格模式需要个性化处理一下
    private static String GetTableSearch(GenerDBSrc en, Hashtable paras) throws Exception {
        int pageIdx = paras.get("PageIdx") != null ? Integer.parseInt(paras.get("PageIdx").toString()) : 10;
        String sql = en.getDoc();
        int pageSize = paras.get("PageSize") != null ? Integer.parseInt(paras.get("PageSize").toString()) : 10;//默认一页显示十行
        //如果数据源不包含PageIdx
        boolean isHavePageIdx = sql.indexOf("PageIdx") == -1 ? false : true;
        if (sql.toLowerCase().indexOf("where") == -1)
            sql += " WHERE 1=1";
        sql = bp.wf.Glo.DealExp(sql, null);
        //#region 替换参数
        if (paras != null) {
            for (Object item : paras.keySet()) {
                String key = item != null ? item.toString() : "";
                if (DataType.IsNullOrEmpty(key))
                    continue;
                if (key.equals("PageSize") || key.equals("PageIdx")) {
                    sql = sql.replace("@" + key, paras.get(key).toString());
                    if (key.equals("PageIdx"))
                        pageIdx = Integer.parseInt(paras.get(key).toString());
                    if (key.equals("PageSize"))
                        pageSize = Integer.parseInt(paras.get(key).toString());
                    continue;
                }
                String val = paras.get(key) != null ? paras.get(key).toString() : "";
                if (key.equals("Key") || key.equals("key") || key.equals("KEY")) {
                    sql = sql.replace("@Key", val).replace("@key", val).replace("@KEY", val);
                    continue;
                }
                if (key.startsWith("DTFrom_")) {
                    String key1 = key.replace("DTFrom_", "");
                    if (DataType.IsNullOrEmpty(val) == true) {
                        if (sql.contains("@" + key) == true) {
                            sql = sql.replace(key1 + ">='@" + key + "'", "1=1");
                            sql = sql.replace(key1 + ">'@" + key + "'", "1=1");
                        }
                    } else {
                        sql = sql.replace("@" + key, val);
                    }
                    continue;
                }
                if (key.startsWith("DTTo_")) {
                    String key1 = key.replace("DTTo_", "");
                    if (DataType.IsNullOrEmpty(val) == true) {
                        if (sql.contains("@" + key) == true) {
                            sql = sql.replace(key1 + "<='@" + key + "'", "1=1");
                            sql = sql.replace(key1 + "<'@" + key + "'", "1=1");
                        }
                    } else {
                        sql = sql.replace("@" + key, val);
                    }
                    continue;
                }
                //下拉框的解析
                if (val.equals("")) {
                    sql = sql.replace(key + "=@" + key, "1=1");
                    sql = sql.replace(key + "='@" + key + "'", "1=1");
                }
                sql = sql.replace("@" + key, val);
            }
        }

        //#endregion 替换参数
        if (en.getMarkID().equals("Pop.TablePageNum"))
            return sql;
        int fromPage = (pageIdx - 1) * pageSize;
        if (SystemConfig.isMySQLFamily(SystemConfig.getAppCenterDBType())) {
            sql = "SELECT * From(" + sql + ") A LIMIT " + fromPage + ", " + pageSize;
        }
        //不包含分页查询
        if (isHavePageIdx == false) {

            if (SystemConfig.getAppCenterDBType() == DBType.Oracle || SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
                    || SystemConfig.getAppCenterDBType() == DBType.KingBaseR6 || SystemConfig.getAppCenterDBType() == DBType.DM
                    || SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle) {
                int beginIndex = (pageIdx - 1) * pageSize + 1;
                int endIndex = pageIdx * pageSize;
                sql = "SELECT * FROM ( SELECT A.*, ROWNUM RN " + "FROM (" + sql + ") A WHERE ROWNUM <= " + endIndex + " ) WHERE RN >=" + beginIndex;
            }
        }
        return sql;
    }
    //#endregion 针对Pop弹窗表格模式需要个性化处理一下
}