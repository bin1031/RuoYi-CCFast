package bp.ccbill;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.da.Paras;
import bp.difference.SystemConfig;
import bp.en.*;
import bp.sys.*;

public class FlowDtlView extends EntityNoName
{
    @Override
    public UAC getHisUAC()
    {
        UAC uac = new UAC();
        uac.OpenForAppAdmin();
        uac.IsDelete = false;
        uac.IsInsert = false;
        return uac;
    }
    /**
     数据源实体
     */
    public FlowDtlView()
    {
    }
    /**
     数据源实体

     @param no 映射编号
     */
    public FlowDtlView(String no) throws Exception {
        super(no);
    }
    /**
     EnMap

     */
    @Override
    public Map getEnMap()
    {
        if (this.get_enMap() != null)
        {
            return this.get_enMap();
        }
        Map map = new Map("Sys_MapData", "数据源实体");

        map.setCodeStruct("4");

         //#region 基本属性.
        map.AddGroupAttr("基本属性");
        map.AddTBStringPK(MapDataAttr.No, null, "编号", true, true, 1, 190, 20);
        map.AddTBString(MapDataAttr.Name, null, "名称", true, false, 0, 200, 20, true);
        //#endregion 基本属性.

        //#region 数据源.

        map.AddGroupAttr("SQL数据源");
        map.AddTBString("FlowNo", null, "FlowNo", true, true, 0, 10, 20);
        map.AddTBString("DictID", null, "实体ID", true, true, 0, 100, 20);
        map.AddTBString("DictName", null, "实体名称", true, true, 0, 100, 20);
        map.AddTBString("DictDtlID", null, "从表ID", true, true, 0, 100, 20);
        map.AddTBString("DictDtlName", null, "从表名称", true, true, 0, 100, 20);

        map.AddTBStringDoc("ExpEn", null, "主表字段", true, false, true);
        map.AddTBStringDoc("DtlFields", null, "从表字段", true, false, true);
        //#endregion 数据源.
        map.AddTBString(MapDataAttr.DBSrc, "local", "数据源", true, true, 0, 100, 100);
        map.AddTBStringDoc(MapDataAttr.ExpEn, null, "实体数据源表达式", true, false, true);
        map.AddTBStringDoc(MapDataAttr.ExpList, null, "列表数据源", true, false, true);
        //增加参数字段.
        map.AddTBAtParas(4000);
        this.set_enMap(map);
        return this.get_enMap();
    }
    ///#endregion

    public final String CheckIt() throws Exception {
        try
        {
            //#region 0.变量定义.
            String frmID = "ND" + Integer.parseInt(this.GetValStringByKey("FlowNo")) + "01";  //主表ID.
            String dtlID = this.GetValStringByKey("DictDtlID"); //从表ID.

            MapData md = new MapData(frmID);
            MapAttrs mdAttrs = new MapAttrs("ND" + Integer.parseInt(this.GetValStringByKey("FlowNo")) + "Rpt");

            MapDtl dtl = new MapDtl(dtlID);
            MapAttrs dtlAttrs = new MapAttrs(dtlID);
            // 现有的字段.
            MapAttrs attrs = new MapAttrs(this.getNo());

            String select = "SELECT B.OID,B.OID BillNo, A.Title, A.FlowStarter as Starter,'' StarterName, A.FK_Dept, A.FK_Dept OrgNo,A.FlowStartRDT as RDT, A.WFState as BillState,A.AtPara,A.FID ";
            String from = new StringBuilder(" FROM ")
				.append(md.getPTable())
				.append(" A, ")
				.append(dtl.getPTable())
				.append(" B ")
				.toString();
            String where = " WHERE A.OID=B.RefPK AND A.WFState >1 ";
            //#endregion 0.变量定义.

            //#region 1. 处理公共字段.
            String pubs = ",OID,Title,StarterName,Starter,FK_Dept,OrgNo,RDT,BillState,BillNo,AtPara,FID,";
            String[] strs = pubs.split(","); //从表ID.
            for(String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                    continue;
                //当前数据源里是否存在
                MapAttr attr = (MapAttr)attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                if (attr == null)
                {
                    if (str.equals("BillState") == true)
                    {
                        MapAttr temp = new MapAttr();
                        temp.setName("BillState");
                        temp.setKeyOfEn("BillState");
                        temp.setMyDataType(DataType.AppInt);
                        temp.SetValByKey("FK_MapData", this.getNo());
                        temp.setMyPK(temp.getFrmID() + "_" + temp.getKeyOfEn());
                        temp.setUIVisible(false);
                        temp.DirectInsert();
                        continue;
                    }

                    //从实体里获取该属性.
                    MapAttr mdattr = (MapAttr)mdAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                    if (mdattr == null)
                        continue;

                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.DirectInsert();
                }
            }
            //#endregion 1. 处理公共字段.

            //#region 2. 主表字段..
            StringBuilder mainTableBuilder = new StringBuilder();
            strs = this.GetValStringByKey("ExpEn").split(","); //从表ID.
            for(String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                    continue;

                //从实体里获取该属性.
                MapAttr mdattr = (MapAttr)mdAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                //当前数据源里是否存在
                MapAttr attr = (MapAttr)attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                //说明 源的Frm已经删除了.
                if (mdattr == null)
                {
                    if (attr != null)
                    {
                        attr.Delete(); //如果当前映射里还有,就把他删除掉.
                        continue;
                    }
                }

                if (attr == null)
                {
                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.Insert();

                    //检查是否是外键字段.
                    if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getMyDataType() == DataType.AppString)
                    {
                        mdattr.setMyPK(mdattr.getFrmID() + "_" + str + "T");
                        mdattr.setUIVisible(false);
                        mdattr.setUIContralType(UIContralType.TB);
                        mdattr.setKeyOfEn(str + "T");
                        mdattr.DirectInsert();
                    }
                }
                //增加到查询里.
                mainTableBuilder.append(",A.").append(str);

                //判单是否是外键字段.
                if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getUIContralType() == UIContralType.DDL && mdattr.getMyDataType() == DataType.AppString)
                {
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(A.")
						.append(str)
						.append(") >=1 ")
						.toString();
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(A.")
						.append(str)
						.append("T) >=1 ")
						.toString();
                }
            }
            String mainTable = mainTableBuilder.toString();
            //#endregion 2. 主表字段.

            // #region 3. 从表字段.
            StringBuilder dtlTableBuilder = new StringBuilder();
            strs = this.GetValStringByKey("DtlFields").split(","); //从表ID.
            for(String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                    continue;

                //从实体里获取该属性.
                MapAttr mdattr = (MapAttr)dtlAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                //当前数据源里是否存在
                MapAttr attr = (MapAttr)attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                //说明 源的Frm已经删除了.
                if (mdattr == null)
                {
                    if (attr != null)
                    {
                        attr.Delete(); //如果当前映射里还有,就把他删除掉.
                        continue;
                    }
                }

                if (attr == null)
                {
                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.Insert();

                    //检查是否是外键字段.
                    if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getMyDataType() == DataType.AppString && mdattr.getLGType() != FieldTypeS.Enum )
                    {
                        mdattr.setMyPK(mdattr.getFrmID() + "_" + str + "T");
                        mdattr.setKeyOfEn(str + "T"); //增加为影子字段.
                        mdattr.setUIVisible(false);
                        mdattr.setUIContralType(UIContralType.TB);
                        mdattr.DirectInsert();
                    }
                }
                dtlTableBuilder.append(",B.").append(str);
                //判单是否是外键字段.
                if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getUIContralType() == UIContralType.DDL && mdattr.getMyDataType() == DataType.AppString && mdattr.getLGType() != FieldTypeS.Enum)
                {
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(B.")
						.append(str)
						.append(") >=1 ")
						.toString();
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(B.")
						.append(str)
						.append("T) >=1 ")
						.toString();
                }
            }
            String dtlTable = dtlTableBuilder.toString();
            //#endregion 2. 主表字段..

            //#region 4.重新创建视图.
            if (DBAccess.IsExitsObject(this.getNo()) == true)
            {
                try
                {
                    DBAccess.RunSQL("DROP VIEW " + this.getNo());
                }
                catch(Exception e)
                {
                    DBAccess.RunSQL("DROP TABLE " + this.getNo());
                }
            }

            //增加影子字段.
            attrs = new MapAttrs();
            attrs.Retrieve("FK_MapData", this.getNo());
            StringBuilder tFieldsBuilder = new StringBuilder();
            for(MapAttr attr : attrs.ToJavaList())
            {
                //如果是外键，外部数据源字段.
                if (attr.getMyDataType()== DataType.AppString && attr.getUIContralType()== UIContralType.DDL && DataType.IsNullOrEmpty(attr.getUIBindKey()) == false && attr.getLGType() != FieldTypeS.Enum)
                {
                    tFieldsBuilder.append(",").append(attr.getKeyOfEn()).append("T");
                }
            }
            String tFields = tFieldsBuilder.toString();

            String exp = new StringBuilder(select)
				.append(mainTable)
				.append(dtlTable)
				.append(tFields)
				.append(from)
				.append(where)
				.toString(); //查询表达式.
            try
            {
                String sql = new StringBuilder("CREATE VIEW ")
					.append(this.getNo())
					.append(" AS ")
					.append(exp)
					.toString();
                DBAccess.RunSQL(sql);
            }
            catch (Exception ex)
            {
                return "err@表达式错误：无法创建视图." + ex.getMessage();
            }
            //#endregion 4.重新创建视图..

            //#region 5.删除没有的字段.
            attrs = new MapAttrs();
            attrs.Retrieve("FK_MapData", this.getNo());

            String allFields = new StringBuilder(",")
				.append(pubs)
				.append(this.GetValStringByKey("ExpEn"))
				.append(",")
				.append(this.GetValStringByKey("DtlFields"))
				.append(",")
				.toString();
            for(MapAttr attr : attrs.ToJavaList())
            {
                if (allFields.contains("," + attr.getKeyOfEn() + ",") == true)
                    continue;

                //如果是影子字段.
                if (attr.getMyDataType() == DataType.AppString && attr.getUIContralType() == UIContralType.TB
                        && attr.getUIVisible() == false && DataType.IsNullOrEmpty(attr.getUIBindKey()) == false)
                {
                    //判断主字段是否存在？ 不存在就删除.
                    String key = attr.getKeyOfEn().substring(0, attr.getKeyOfEn().length() - 1);
                    MapAttr myattr1 = (MapAttr)attrs.GetEntityByKey("KeyOfEn", key);
                    if (myattr1 == null)
                        attr.Delete();
                    continue;
                }
                attr.Delete();
            }
            //#endregion 5.删除没有的字段.

            //#region 6.创建数据源
            this.SetValByKey("DBSrc", "local");
            this.SetValByKey("ExpEn", new StringBuilder("SELECT * From ")
				.append(this.getNo())
				.append(" WHERE OID='@Key'")
				.toString());
            this.SetValByKey("ExpList", new StringBuilder("SELECT * From ")
				.append(this.getNo())
				.toString());
            this.Update();
            //#endregion 6.创建数据源

            //#region 检查.
            // GEEntity ge = new GEEntity(this.No);
            // ge.OID = 1900;
            //  int i = ge.RetrieveFromDBSources();
            //#endregion 检查.

            return "检查成功";
        }
        catch (Exception ex)
        {
            return "err@" + ex.getMessage();
        }
    }
    /**
     TS方法调用.
     @return
     */
    public final String CheckIt_EntityNoName()
    {
        try
        {
            ///#region 0.变量定义.
            String frmID = this.GetValStringByKey("FrmNo"); //主表ID.
            String dtlID = this.GetValStringByKey("DtlNo"); //从表ID.

            MapData md = new MapData(frmID);
            MapAttrs mdAttrs = new MapAttrs(frmID);

            MapDtl dtl = new MapDtl(dtlID);
            MapAttrs dtlAttrs = new MapAttrs(dtlID);

            //先检查表单，从表的表的字段
            GEEntityNoName ge = new GEEntityNoName(frmID);
            ge.CheckPhysicsTable();
            GEDtl ged = new GEDtl(dtlID);
            ged.CheckPhysicsTable();

            // 现有的字段.
            MapAttrs attrs = new MapAttrs();
            attrs.Delete("FK_MapData", this.getNo());

            Paras ps = new Paras();
            ps.SQL = new StringBuilder("SELECT OID FROM Sys_GroupField WHERE FrmID=")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("FrmID AND CtrlType=''")
				.toString();
            ps.Add("FrmID", this.getNo());
            long grouID = DBAccess.RunSQLReturnValInt(ps, 0);
            if (grouID == 0)
            {
                GroupField gf = new GroupField();
                gf.setLab("基本信息");
                gf.setFrmID(this.getNo());
                gf.Insert();
                grouID = gf.getOID();
            }
            String select = "SELECT B.OID, A.No as BillNo,A.Name as Title,A.RecName as StarterName,A.RecNo AS Starter,A.DeptNo,A.OrgNo,A.RDT,A.EntityState as BillState,A.AtPara, 0 as FID";
            String from = new StringBuilder(" FROM ")
				.append(md.getPTable())
				.append(" A, ")
				.append(dtl.getPTable())
				.append(" B ")
				.toString();
            String where = " WHERE A.No=B.RefPK AND A.EntityState >=1  ";
            String pubs = ",No,Name,StarterName,Starter,DeptNo,OrgNo,RDT,EntityState,AtPara,";

            ///#endregion 0.变量定义.

            ///#region 1. 处理公共字段.
            String[] strs = pubs.split("[,]", -1); //从表ID.
            for (String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                {
                    continue;
                }
                //当前数据源里是否存在
                Object tempVar = attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr attr = (MapAttr)((tempVar instanceof MapAttr) ? tempVar : null);
                if (attr == null)
                {
                    //从实体里获取该属性.
                    Object tempVar2 = mdAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                    MapAttr mdattr = (MapAttr)((tempVar2 instanceof MapAttr) ? tempVar2 : null);
                    if (mdattr == null)
                    {
                        continue;
                    }
                    if (str.equals("No"))
                    {
                        mdattr.setKeyOfEn("BillNo");
                    }
                    if (str.equals("Name"))
                    {
                        mdattr.setKeyOfEn("Title");
                    }
                    if (str.equals("RecName"))
                    {
                        mdattr.setKeyOfEn("StarterName");
                    }
                    if (str.equals("RecNo"))
                    {
                        mdattr.setKeyOfEn("Starter");
                    }
                    if (str.equals("EntityState"))
                    {
                        mdattr.setKeyOfEn("BillState");
                    }

                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.setGroupID(grouID);
                    mdattr.DirectInsert();
                }
            }
            //增加OID字段
            MapAttr mapattr = new MapAttr();
            mapattr.setFrmID(this.getNo());
            mapattr.setKeyOfEn("OID");
            mapattr.setName("OID");
            mapattr.setMyDataType(DataType.AppInt);
            mapattr.setUIContralType(UIContralType.TB);
            mapattr.setLGType(FieldTypeS.Normal);
            mapattr.setUIVisible(false);
            mapattr.setUIIsEnable(false);
            mapattr.setDefVal("0");
            mapattr.setEditType(EditType.Readonly);
            mapattr.setMyPK(mapattr.getFrmID() + "_OID");
            mapattr.setGroupID(grouID);
            mapattr.DirectInsert();
            ///#endregion 1. 处理公共字段.

            ///#region 2. 主表字段..
            StringBuilder mainTableBuilder = new StringBuilder();
            strs = this.GetValStringByKey("FrmFields").split("[,]", -1); //从表ID.
            for (String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                {
                    continue;
                }

                //从实体里获取该属性.
                Object tempVar3 = mdAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr mdattr = (MapAttr)((tempVar3 instanceof MapAttr) ? tempVar3 : null);
                //当前数据源里是否存在
                Object tempVar4 = attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr attr = (MapAttr)((tempVar4 instanceof MapAttr) ? tempVar4 : null);
                //说明 源的Frm已经删除了.
                if (mdattr == null)
                {
                    if (attr != null)
                    {
                        attr.Delete(); //如果当前映射里还有,就把他删除掉.
                        continue;
                    }
                    continue;
                }

                if (attr == null)
                {
                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.setGroupID(grouID);
                    mdattr.Insert();

                    //检查是否是外键字段.
                    if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getMyDataType() == DataType.AppString)
                    {
                        mdattr.setMyPK(mdattr.getFrmID() + "_" + str + "T");
                        mdattr.setUIVisible(false);
                        mdattr.setUIContralType(UIContralType.TB);
                        mdattr.setKeyOfEn(str + "T");
                        mdattr.setGroupID(grouID);
                        mdattr.DirectInsert();
                    }
                }
                //增加到查询里.
                mainTableBuilder.append(",A.").append(str);
                //判单是否是外键字段.
                if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getUIContralType() == UIContralType.DDL && mdattr.getMyDataType() == DataType.AppString)
                {
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(A.")
						.append(str)
						.append(") >=1 ")
						.toString();
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(A.")
						.append(str)
						.append("T) >=1 ")
						.toString();
                }
            }
            String mainTable = mainTableBuilder.toString();
            ///#endregion 2. 主表字段.

            ///#region 3. 从表字段.
            StringBuilder dtlTableBuilder = new StringBuilder();
            strs = this.GetValStringByKey("DtlFields").split("[,]", -1); //从表ID.
            for (String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                {
                    continue;
                }

                //从实体里获取该属性.
                Object tempVar5 = dtlAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr mdattr = (MapAttr)((tempVar5 instanceof MapAttr) ? tempVar5 : null);
                //当前数据源里是否存在
                Object tempVar6 = attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr attr = (MapAttr)((tempVar6 instanceof MapAttr) ? tempVar6 : null);
                //说明 源的Frm已经删除了.
                if (mdattr == null)
                {
                    if (attr != null)
                    {
                        attr.Delete(); //如果当前映射里还有,就把他删除掉.
                        continue;
                    }
                    continue;
                }

                if (attr == null)
                {
                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.setGroupID(grouID);
                    mdattr.Insert();

                    //检查是否是外键字段.
                    if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getMyDataType() == DataType.AppString)
                    {
                        mdattr.setMyPK(mdattr.getFrmID() + "_" + str + "T");
                        mdattr.setUIVisible(false);
                        mdattr.setKeyOfEn(str + "T"); //增加为影子字段.
                        mdattr.setUIBindKey("");
                        mdattr.setUIContralType(UIContralType.TB);
                        mdattr.setGroupID(grouID);
                        mdattr.DirectInsert();
                    }
                }
                dtlTableBuilder.append(",B.").append(str);
                //判单是否是外键字段.
                if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getUIContralType() == UIContralType.DDL && mdattr.getMyDataType() == DataType.AppString)
                {
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(B.")
						.append(str)
						.append(") >=1 ")
						.toString();
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(B.")
						.append(str)
						.append("T) >=1 ")
						.toString();
                }
            }
            String dtlTable = dtlTableBuilder.toString();
            ///#endregion 2. 主表字段..

            ///#region 4.重新创建视图.
            if (DBAccess.IsExitsObject(this.getNo()) == true)
            {
                try
                {
                    DBAccess.RunSQL("DROP VIEW " + this.getNo());
                }
                catch (Exception e)
                {
                    DBAccess.RunSQL("DROP TABLE " + this.getNo());
                }
            }

            //增加影子字段.
            attrs = new MapAttrs();
            attrs.Retrieve("FK_MapData", this.getNo());
            StringBuilder tFieldsBuilder = new StringBuilder();
            for (MapAttr attr : attrs.ToJavaList())
            {
                //如果是外键，外部数据源字段.
                if (attr.getMyDataType() == DataType.AppString && attr.getUIContralType() == UIContralType.DDL && DataType.IsNullOrEmpty(attr.getUIBindKey()) == false)
                {
                    tFieldsBuilder.append(",").append(attr.getKeyOfEn()).append("T");
                }
            }
            String tFields = tFieldsBuilder.toString();

            String exp = new StringBuilder(select)
				.append(mainTable)
				.append(dtlTable)
				.append(tFields)
				.append(from)
				.append(where)
				.toString(); //查询表达式.
            try
            {
                String sql = new StringBuilder("CREATE VIEW ")
					.append(this.getNo())
					.append(" AS ")
					.append(exp)
					.toString();
                DBAccess.RunSQL(sql);
            }
            catch (RuntimeException ex)
            {
                return "err@表达式错误：无法创建视图." + ex.getMessage();
            }
            ///#endregion 4.重新创建视图..

            ///#region 5.删除没有的字段.

            String allFields = new StringBuilder(",")
				.append(pubs)
				.append(this.GetValStringByKey("FrmFields"))
				.append(",")
				.append(this.GetValStringByKey("DtlFields"))
				.append(",")
				.toString();
            for (MapAttr attr : attrs.ToJavaList())
            {
                if (allFields.contains("," + attr.getKeyOfEn() + ",") == true)
                {
                    continue;
                }

                //如果是影子字段.
                if (attr.getMyDataType() == DataType.AppString && attr.getUIContralType() == UIContralType.TB && attr.getUIVisible() == false && DataType.IsNullOrEmpty(attr.getUIBindKey()) == false)
                {
                    //判断主字段是否存在？ 不存在就删除.
                    String key = attr.getKeyOfEn().substring(0, attr.getKeyOfEn().length() - 1);
                    Object tempVar7 = attrs.GetEntityByKey("KeyOfEn", key);
                    MapAttr myattr1 = (MapAttr)((tempVar7 instanceof MapAttr) ? tempVar7 : null);
                    if (myattr1 == null)
                    {
                        attr.Delete();
                    }
                    continue;
                }
            }
            ///#endregion 5.删除没有的字段.

            ///#region 6.创建数据源
            this.SetValByKey("DBSrc", "local");
            this.SetValByKey("ExpEn", new StringBuilder("SELECT * From ")
				.append(this.getNo())
				.append(" WHERE OID='@Key'")
				.toString());
            this.SetValByKey("ExpList", new StringBuilder("SELECT * From ")
				.append(this.getNo())
				.toString());
            this.Update();
            ///#endregion 6.创建数据源
            return "检查成功";
        }
        catch (Exception ex)
        {
            return "err@" + ex.getMessage();
        }
    }
    /**
     单据检查

     @return
     */
    public final String CheckIt_Bill()
    {
        try
        {
            ///#region 0.变量定义.
            String frmID = this.GetValStringByKey("FrmNo"); //主表ID.
            String dtlID = this.GetValStringByKey("DtlNo"); //从表ID.

            MapData md = new MapData(frmID);
            MapAttrs mdAttrs = new MapAttrs(frmID);

            MapDtl dtl = new MapDtl(dtlID);
            MapAttrs dtlAttrs = new MapAttrs(dtlID);

            //先检查表单，从表的表的字段
            GEEntity ge = new GEEntity(frmID);
            ge.CheckPhysicsTable();
            GEDtl ged = new GEDtl(dtlID);
            ged.CheckPhysicsTable();
            // 现有的字段.
            MapAttrs attrs = new MapAttrs();
            attrs.Delete("FK_MapData", this.getNo());

            Paras ps = new Paras();
            ps.SQL = new StringBuilder("SELECT OID FROM Sys_GroupField WHERE FrmID=")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("FrmID AND CtrlType=''")
				.toString();
            ps.Add("FrmID", this.getNo());
            long grouID = DBAccess.RunSQLReturnValInt(ps, 0);
            if (grouID == 0)
            {
                GroupField gf = new GroupField();
                gf.setLab("基本信息");
                gf.setFrmID(this.getNo());
                gf.Insert();
                grouID = gf.getOID();
            }
            String select = "SELECT B.OID,A.Title,A.StarterName,A.Starter,A.DeptNo,A.OrgNo,A.RDT,A.BillState,A.BillNo,A.AtPara,A.FID";
            String from = new StringBuilder(" FROM ")
				.append(md.getPTable())
				.append(" A, ")
				.append(dtl.getPTable())
				.append(" B ")
				.toString();
            String where = " WHERE A.OID=B.RefPK AND A.BillState >=1  ";

            ///#region 1. 处理公共字段.
            String pubs = ",OID,Title,StarterName,Starter,DeptNo,OrgNo,RDT,BillState,BillNo,AtPara,FID,";
            String[] strs = pubs.split("[,]", -1); //从表ID.
            for (String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                {
                    continue;
                }
                //当前数据源里是否存在
                Object tempVar = attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr attr = (MapAttr)((tempVar instanceof MapAttr) ? tempVar : null);
                if (attr == null)
                {
                    //从实体里获取该属性.
                    Object tempVar2 = mdAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                    MapAttr mdattr = (MapAttr)((tempVar2 instanceof MapAttr) ? tempVar2 : null);
                    if (mdattr == null)
                    {
                        continue;
                    }

                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.setGroupID(grouID);
                    mdattr.DirectInsert();
                }
            }
            ///#endregion 1. 处理公共字段.
            ///#region 2. 主表字段..
            StringBuilder mainTableBuilder = new StringBuilder();
            strs = this.GetValStringByKey("FrmFields").split("[,]", -1); //从表ID.
            for (String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                {
                    continue;
                }

                //从实体里获取该属性.
                Object tempVar3 = mdAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr mdattr = (MapAttr)((tempVar3 instanceof MapAttr) ? tempVar3 : null);
                //当前数据源里是否存在
                Object tempVar4 = attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr attr = (MapAttr)((tempVar4 instanceof MapAttr) ? tempVar4 : null);
                //说明 源的Frm已经删除了.
                if (mdattr == null)
                {
                    if (attr != null)
                    {
                        attr.Delete(); //如果当前映射里还有,就把他删除掉.
                        continue;
                    }
                    continue;
                }

                if (attr == null)
                {
                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.setGroupID(grouID);
                    mdattr.Insert();

                    //检查是否是外键字段.
                    if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getMyDataType() == DataType.AppString)
                    {
                        mdattr.setMyPK(mdattr.getFrmID() + "_" + str + "T");
                        mdattr.setUIVisible(false);
                        mdattr.setUIContralType(UIContralType.TB);
                        mdattr.setKeyOfEn(str + "T");
                        mdattr.setGroupID(grouID);
                        mdattr.DirectInsert();
                    }
                }
                //增加到查询里.
                mainTableBuilder.append(",A.").append(str);
                //判单是否是外键字段.
                if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getUIContralType() == UIContralType.DDL && mdattr.getMyDataType() == DataType.AppString)
                {
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(A.")
						.append(str)
						.append(") >=1 ")
						.toString();
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(A.")
						.append(str)
						.append("T) >=1 ")
						.toString();
                }
            }
            String mainTable = mainTableBuilder.toString();
            ///#endregion 2. 主表字段.

            ///#region 3. 从表字段.
            StringBuilder dtlTableBuilder = new StringBuilder();
            strs = this.GetValStringByKey("DtlFields").split("[,]", -1); //从表ID.
            for (String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                {
                    continue;
                }

                //从实体里获取该属性.
                Object tempVar5 = dtlAttrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr mdattr = (MapAttr)((tempVar5 instanceof MapAttr) ? tempVar5 : null);
                //当前数据源里是否存在
                Object tempVar6 = attrs.GetEntityByKey(MapAttrAttr.KeyOfEn, str);
                MapAttr attr = (MapAttr)((tempVar6 instanceof MapAttr) ? tempVar6 : null);
                //说明 源的Frm已经删除了.
                if (mdattr == null)
                {
                    if (attr != null)
                    {
                        attr.Delete(); //如果当前映射里还有,就把他删除掉.
                        continue;
                    }
                    continue;
                }

                if (attr == null)
                {
                    mdattr.setFrmID(this.getNo());
                    mdattr.setMyPK(mdattr.getFrmID() + "_" + str);
                    mdattr.setGroupID(grouID);
                    mdattr.Insert();

                    //检查是否是外键字段.
                    if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getMyDataType() == DataType.AppString)
                    {
                        mdattr.setMyPK(mdattr.getFrmID() + "_" + str + "T");
                        mdattr.setUIVisible(false);
                        mdattr.setKeyOfEn(str + "T"); //增加为影子字段.
                        mdattr.setUIBindKey("");
                        mdattr.setUIContralType(UIContralType.TB);
                        mdattr.setGroupID(grouID);
                        mdattr.DirectInsert();
                    }
                }
                dtlTableBuilder.append(",B.").append(str);
                //判单是否是外键字段.
                if (DataType.IsNullOrEmpty(mdattr.getUIBindKey()) == false && mdattr.getUIContralType() == UIContralType.DDL && mdattr.getMyDataType() == DataType.AppString)
                {
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(B.")
						.append(str)
						.append(") >=1 ")
						.toString();
                    where = new StringBuilder(where)
						.append(" AND ")
						.append(bp.difference.SystemConfig.getAppCenterDBLengthStr())
						.append("(B.")
						.append(str)
						.append("T) >=1 ")
						.toString();
                }
            }
            String dtlTable = dtlTableBuilder.toString();
            ///#endregion 2. 主表字段..

            ///#region 4.重新创建视图.
            if (DBAccess.IsExitsObject(this.getNo()) == true)
            {
                try
                {
                    DBAccess.RunSQL("DROP VIEW " + this.getNo());
                }
                catch (Exception e)
                {
                    DBAccess.RunSQL("DROP TABLE " + this.getNo());
                }
            }

            //增加影子字段.
            attrs = new MapAttrs();
            attrs.Retrieve("FK_MapData", this.getNo());
            StringBuilder tFieldsBuilder = new StringBuilder();
            for (MapAttr attr : attrs.ToJavaList())
            {
                //如果是外键，外部数据源字段.
                if (attr.getMyDataType() == DataType.AppString && attr.getUIContralType() == UIContralType.DDL && DataType.IsNullOrEmpty(attr.getUIBindKey()) == false)
                {
                    tFieldsBuilder.append(",").append(attr.getKeyOfEn()).append("T");
                }
            }
            String tFields = tFieldsBuilder.toString();

            String exp = new StringBuilder(select)
				.append(mainTable)
				.append(dtlTable)
				.append(tFields)
				.append(from)
				.append(where)
				.toString(); //查询表达式.
            try
            {
                String sql = new StringBuilder("CREATE VIEW ")
					.append(this.getNo())
					.append(" AS ")
					.append(exp)
					.toString();
                DBAccess.RunSQL(sql);
            }
            catch (RuntimeException ex)
            {
                return "err@表达式错误：无法创建视图." + ex.getMessage();
            }
            ///#endregion 4.重新创建视图..

            ///#region 5.删除没有的字段.

            String allFields = new StringBuilder(",")
				.append(pubs)
				.append(this.GetValStringByKey("FrmFields"))
				.append(",")
				.append(this.GetValStringByKey("DtlFields"))
				.append(",")
				.toString();
            for (MapAttr attr : attrs.ToJavaList())
            {
                if (allFields.contains("," + attr.getKeyOfEn() + ",") == true)
                {
                    continue;
                }

                //如果是影子字段.
                if (attr.getMyDataType() == DataType.AppString && attr.getUIContralType() == UIContralType.TB && attr.getUIVisible() == false && DataType.IsNullOrEmpty(attr.getUIBindKey()) == false)
                {
                    //判断主字段是否存在？ 不存在就删除.
                    String key = attr.getKeyOfEn().substring(0, attr.getKeyOfEn().length() - 1);
                    Object tempVar7 = attrs.GetEntityByKey("KeyOfEn", key);
                    MapAttr myattr1 = (MapAttr)((tempVar7 instanceof MapAttr) ? tempVar7 : null);
                    if (myattr1 == null)
                    {
                        attr.Delete();
                    }
                    continue;
                }
            }
            ///#endregion 5.删除没有的字段.

            ///#region 6.创建数据源
            this.SetValByKey("DBSrc", "local");
            this.SetValByKey("ExpEn", new StringBuilder("SELECT * From ")
				.append(this.getNo())
				.append(" WHERE OID='@Key'")
				.toString());
            this.SetValByKey("ExpList", new StringBuilder("SELECT * From ")
				.append(this.getNo())
				.toString());
            this.Update();
            ///#endregion 6.创建数据源

            return "检查成功";
        }
        catch (Exception ex)
        {
            return "err@" + ex.getMessage();
        }
    }

}
