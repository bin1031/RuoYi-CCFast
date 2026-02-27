package bp.ccbill;

import bp.ccbill.template.Collection;
import bp.da.DBAccess;
import bp.da.DataColumn;
import bp.da.DataTable;
import bp.da.DataType;
import bp.en.*;
import bp.sys.*;

import java.math.BigDecimal;

public class SearchBillView extends EntityNoName {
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
    public SearchBillView()
    {
    }
    /**
     数据源实体

     @param no 映射编号
     */
    public SearchBillView(String no) throws Exception {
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

        ///#region 基本属性.
        map.AddGroupAttr("基本属性");
        map.AddTBStringPK(MapDataAttr.No, null, "编号", true, true, 1, 190, 20);
        map.AddTBString(MapDataAttr.Name, null, "名称", true, false, 0, 200, 20, true);
        map.AddDDLSysEnum(MapDataAttr.FrmType, 0, "表单类型", true, true, "BillFrmType", "@0=经典表单@1=自由表单@8=开发者表单");
        ///#endregion 基本属性.

        ///#region 数据源.
        map.AddGroupAttr("数据源");
        map.AddTBString(MapDataAttr.DBSrc, null, "数据源", false, false, 0, 600, 20);
        map.AddTBString(MapDataAttr.ExpEn, null, "SQL", false, false, 0, 600, 20, true);
        map.AddTBString(MapDataAttr.ExpList, null, "SQL", false, false, 0, 600, 20, true);

        ///#endregion 数据源.

        //增加参数字段.
        map.AddTBAtParas(4000);

        this.set_enMap(map);
        return this.get_enMap();
    }
    ///#endregion
    public final void InsertToolbarBtns() throws Exception {
        //删除已经存在的.
        DBAccess.RunSQL("DELETE FROM Frm_Collection WHERE FrmID='" + this.getNo() + "'");
        //列表权限
        //查询
        Collection collection = new Collection();
        collection.setFrmID(this.getNo());
        collection.setMethodID("Search");
        collection.setName("查询");
        collection.setMethodModel("Search");
        collection.setMark("Search");
        collection.setNo(collection.getFrmID() + "_" + collection.getMethodID());
        collection.SetValByKey("Idx", 0);
        collection.SetPara("IsDel",0);
        collection.Insert();

        collection = new Collection();
        collection.setFrmID(this.getNo());
        collection.setMethodID("Group");
        collection.setName("分析");
        collection.setMethodModel("Group");
        collection.setMark("Group");
        collection.setNo(collection.getFrmID() + "_" + collection.getMethodID());
        collection.SetValByKey("Idx", 3);
        collection.SetValByKey("IsEnable", false);
        collection.SetPara("IsDel",0);
        collection.Insert();

        //导出
        collection = new Collection();
        collection.setFrmID(this.getNo());
        collection.setMethodID("ExpExcel");
        collection.setName("导出Excel");
        collection.setMethodModel("ExpExcel");
        collection.setMark("ExpExcel");
        collection.setNo(collection.getFrmID() + "_" + collection.getMethodID());
        collection.SetValByKey("Idx", 4);
        collection.SetPara("IsDel",0);
        collection.Insert();

        collection = new Collection();
        collection.setFrmID(this.getNo());
        collection.setMethodID("RPT");
        collection.setName("报表");
        collection.setMethodModel("RPT");
        collection.setMark("RPT");
        collection.setNo(collection.getFrmID() + "_" + collection.getMethodID());
        collection.SetValByKey("Idx", 8);
        collection.SetValByKey("IsEnable", false);
        collection.SetPara("IsDel",0);
        collection.Insert();


    }
    /**
     TS方法调用.

     @return
     */
    public final String CheckIt()
    {

        try
        {
            String sql = "";
            String exp = this.GetValStrByKey("ExpEn").replace("~", "'");
            DataTable dt = null;
            String myPK = "Frm." + this.getNo() + ".SearchBillView.Main";
            GenerDBSrc src = new GenerDBSrc();
            src.setMyPK(myPK); //初始化一笔数据.
            if (src.RetrieveFromDBSources() ==0){
                exp = exp.replace("~", "'");
                exp = exp.replace("~", "'");
                exp = exp.replace("~", "'");
                exp = exp.replace("~", "'");
                exp = exp.replace("~", "'");
                SFDBSrc dbSrc = new SFDBSrc();
                dbSrc.setNo(this.GetValStrByKey("DBSrc"));
                int i = dbSrc.RetrieveFromDBSources();
                if(i == 0)
                    dbSrc.setNo("local");
                sql = "SELECT * FROM (" + exp + ") A WHERE 1=2 ";
                dt = dbSrc.RunSQLReturnTable(sql);
            }else{
                dt = GloGenerDBSrc.ExecGenerDBSrc_SFTableSearch(src, null);
            }

            String msg = "";
            String cols = ",OID,Title,DeptNo,BillNo,";
            String[] strs = cols.split("[,]", -1);
            for (String str : strs)
            {
                if (DataType.IsNullOrEmpty(str) == true)
                {
                    continue;
                }
                if (dt.Columns.contains(str) == false)
                {
                    msg += "" + str + ",";
                }
            }
            if (DataType.IsNullOrEmpty(msg) == false)
            {
                return "err@请检查SQL查询语句不符合要求，如下列不存在:" + msg;
            }
            ///#endregion 检查列是否完整.

            ///#region 3.创建新字段.
            for (DataColumn dc : dt.Columns)
            {
                MapAttr attr = new MapAttr();
                attr.setMyPK(this.getNo() + "_" + dc.ColumnName);
                if (attr.RetrieveFromDBSources() == 1)
                {
                    continue;
                }

                attr.setKeyOfEn(this.getNo());
                attr.setKeyOfEn(dc.ColumnName);
                String name = dc.ColumnName;
                if(name.equals("Tel")) name="电话";
                if(name.equals("DeptT")) name="部门名称";
                if(name.equals("EmpSta")) name="人员状态";
                if(name.equals("Email")) name="邮件";
                //获得列的中文名字.
                name = DBAccess.RunSQLReturnStringIsNull("SELECT Name FROM Sys_MapAttr WHERE KeyOfEn='" + dc.ColumnName + "' AND FK_MapData='"+this.getNo()+"'", name);
                attr.setName(name);
                attr.setFrmID(this.getNo());

                if (dc.DataType == Integer.class)
                {
                    attr.setMyDataType(DataType.AppInt);
                }

                if (dc.DataType == Float.class)
                {
                    attr.setMyDataType(DataType.AppFloat);
                }

                if (dc.DataType == java.math.BigDecimal.class)
                {
                    attr.setMyDataType(DataType.AppDouble);
                }

                if (dc.ColumnName.equals("OID") || dc.ColumnName.equals("Rec") || dc.ColumnName.equals("AtPara") || dc.ColumnName.equals("OrgNo") || dc.ColumnName.equals("RDT") || dc.ColumnName.equals("BillState") || dc.ColumnName.equals("FID") || dc.ColumnName.equals("FK_Dept"))
                {
                    attr.setUIVisible(false);
                    attr.setEditType(EditType.UnDel);
                    attr.setUIVisible(false);
                }
                else if (dc.ColumnName.equals("Title"))
                {
                    attr.setEditType(EditType.UnDel);
                }
                else if (dc.ColumnName.equals("EmpSta"))
                {
                   attr.setMyDataType(DataType.AppInt);
                   attr.setLGType(FieldTypeS.Enum);
                   attr.setUIContralType(UIContralType.DDL);
                   attr.setUIBindKey("EmpSta");
                   new SysEnums("EmpSta","@0=启用@1=禁用");
                }
                else
                {
                }
                //设置不能删除.
                if (cols.contains("," + attr.getKeyOfEn() + ",") == true)
                {
                    attr.setEditType(EditType.UnDel);
                }
                attr.Insert();
                msg += "增加字段:" + dc.ColumnName;
            }
            ///#endregion 创建字段.

            ///#region 4.删除没有的字段.
            MapAttrs attrs = new MapAttrs();
            attrs.Retrieve("FK_MapData", this.getNo());
            for (MapAttr attr : attrs.ToJavaList())
            {
                if (dt.Columns.contains(attr.getKeyOfEn()) == true)
                {
                    continue;
                }
                attr.Delete(); //删除他.
                msg += "@字段：" + attr.getKeyOfEn() + " - " + attr.getName() + "被删除.";
            }
            ///#endregion 创建字段.
            this.SetValByKey(MapDataAttr.ExpList,this.GetValByKey(MapDataAttr.ExpEn));
            this.Update();
            MapData mapData = new MapData(this.getNo());
            mapData.ClearCache();
            return "检查成功:" + msg;
        }
        catch (Exception ex)
        {
            return "err@" + ex.getMessage();
        }
    }
    public final String CheckGLGenerList()
    {

        try
        {
            //#region 如果数据源没有数据，就初始化一笔数据.
            String myPK = "Frm." + this.getNo() + ".Main";
            GenerDBSrc src = new GenerDBSrc();
            src.setMyPK(myPK); //初始化一笔数据.
            if (src.RetrieveFromDBSources() == 0)
            {
                src.SetValByKey("FrmID", this.getNo());
                src.SetValByKey("MarkID", "Main");
                src.SetValByKey("DoWay", "SelfSQL");
                src.SetValByKey("ObjModel", "Frm");
                src.SetValByKey("DBSrc", "local");
                String sql = "";
                if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                    sql = "SELECT A.No as OID, A.No as BillNo, a.Name AS Title, A.Tel,A.Email , A.FK_Dept as DeptNo, B.Name AS DeptT, A.EmpSta  FROM Port_Emp A, Port_Dept B WHERE A.FK_Dept=B.No ";
                else
                    sql = "SELECT A.No as OID, A.No as BillNo, a.Name AS Title, A.Tel ,A.Email , A.FK_Dept as DeptNo, B.Name AS DeptT, A.EmpSta  FROM Port_Emp A, Port_Dept B WHERE A.FK_Dept=B.No  AND A.OrgNo='@WebUser.OrgNo' ";

                src.SetValByKey("Doc", sql);
                src.Insert();
                this.SetPara("EnName", "TS.CCBill.GLDBViewSQL");
                this.Update();
            }
            //#endregion 如果数据源没有数据，就初始化一笔数据.

            DataTable dt = GloGenerDBSrc.ExecGenerDBSrc_SFTableSearch(src, null);
            String msg = "";
            for(DataColumn dc : dt.Columns)
            {
                MapAttr attr = new MapAttr();
                attr.setMyPK(this.getNo() + "_" + dc.ColumnName);
                if (attr.RetrieveFromDBSources() == 1)
                {
                    continue;
                }
                attr.setKeyOfEn(this.getNo());
                attr.setKeyOfEn(dc.ColumnName);

                //获得列的中文名字.
                String name = DBAccess.RunSQLReturnStringIsNull("SELECT Name FROM Sys_MapAttr WHERE KeyOfEn='" + dc.ColumnName + "'", dc.ColumnName);
                attr.setName(name);
                attr.setFrmID(this.getNo());

                if (dc.DataType == Integer.class)
                attr.setMyDataType(DataType.AppInt);

                if (dc.DataType == Float.class)
                attr.setMyDataType(DataType.AppFloat);

                if (dc.DataType == BigDecimal.class)
                    attr.setMyDataType(DataType.AppDouble);

                if (dc.ColumnName.equals("OID") || dc.ColumnName.equals("Rec") || dc.ColumnName.equals("AtPara") || dc.ColumnName.equals("OrgNo") || dc.ColumnName.equals("RDT") || dc.ColumnName.equals("BillState") || dc.ColumnName.equals("FID") || dc.ColumnName.equals("FK_Dept"))
                {
                    attr.setUIVisible(false);
                    attr.setEditType(EditType.UnDel);
                    attr.setUIVisible(false);
                }
                else if (dc.ColumnName.equals("Title"))
                {
                    attr.setEditType(EditType.UnDel);
                }
                else
                {
                }
                attr.Insert();
                msg += "增加字段:" + dc.ColumnName;
            }

            MapAttrs attrs = new MapAttrs();
            attrs.Retrieve("FK_MapData", this.getNo());
            for(MapAttr attr : attrs.ToJavaList())
            {
                if (dt.Columns.contains(attr.getKeyOfEn()) == true)
                    continue;
                attr.Delete(); //删除他.
                msg += "@字段：" + attr.getKeyOfEn() + " - " + attr.getName() + "被删除.";
            }
            return "检查成功:" + msg;
        }
        catch (Exception ex)
        {
            return "err@" + ex.getMessage();
        }
    }
}

