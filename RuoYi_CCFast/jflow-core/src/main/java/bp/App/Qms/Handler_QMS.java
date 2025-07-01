package bp.App.Qms;

import bp.App.Qms.QIA.*;
import bp.App.Qms.QIA.Dict.License;
import bp.App.Qms.QIA.Dict.Licenses;
import bp.App.Qms.QIA.Dict.QIATypes;
import bp.App.Qms.QIA.Dict.QIAType;
import bp.da.DBAccess;
import bp.da.DataRow;
import bp.da.DataTable;
import bp.sys.GEDtl;
import bp.sys.GEDtlAttr;
import bp.sys.GEDtls;
import bp.sys.GEEntity;

public class Handler_QMS extends bp.difference.handler.DirectoryPageBase{

    public Handler_QMS() {
    }
    /**
     发起计划流程
     @return
     */
    public final String Plan_Start001() throws Exception {
        String ids = this.GetRequestVal("IDs");
        long workID = bp.wf.Dev2Interface.Node_CreateBlankWork("001");
        DBAccess.RunSQL("DELETE FROM ND101JiHua WHERE RefPK=" + workID); //删除从表数据.

        //插入从表数据.
        String[] strs = ids.split("[,]", -1);
        for (String str : strs)
        {
            Plan en = new Plan(str);
            en.setWorkIDOf001(workID);
            en.Update();

            //写入数据流程发起数据.
            GEDtl dtl = new GEDtl("ND101JiHua");
            dtl.SetValByKey("RefPK", workID);
            dtl.SetValByKey("JiHuaID", str);
            dtl.SetValByKey("CustomerText", en.getCustomerText());

            dtl.Copy(en);
            dtl.Insert();
        }
        return String.valueOf(workID);
    }

    /**
     发起计划变更流程
     @return
     */
    public final String Plan_StartUpdate022() throws Exception {
        String ids = this.GetRequestVal("IDs");
        long workID = bp.wf.Dev2Interface.Node_CreateBlankWork("022");

        //获取nd1rpt中相关OID的表单数据，以及关联plan表中计划状态是0的任务计划，赋值给22流程的主表以及从表
        GEEntity en1Rpt = new GEEntity("ND1Rpt", ids);
        String nd = en1Rpt.GetValStringByKey("NianDu");

        GEEntity en22Rpt = new GEEntity("ND22Rpt");
        en22Rpt.SetValByKey("OID", workID);
        if (en22Rpt.RetrieveFromDBSources() > 0) {
            en22Rpt.Delete();
        }
        en22Rpt.SetValByKey("YuanWORKID", ids);
        en22Rpt.SetValByKey("YuanYeWuDanHao", en1Rpt.GetValByKey("BillNo"));
        en22Rpt.SetValByKey("NianDu", nd);
        en22Rpt.Insert();

        Plans plans = new Plans();
        plans.Retrieve("WorkIDOf001", ids, "PlanSta", 0);

        GEDtls dtls = new GEDtls("ND2201JiHua");
        dtls.Retrieve(GEDtlAttr.RefPK, workID);
        //删除之前发起时的残余数据
        if (dtls.size() > 0) {
            dtls.Delete();
        }

        for (Plan plan : plans.ToJavaList()) {
            GEDtl dtl = new GEDtl("ND2201JiHua");

            dtl.Copy(plan);

            dtl.SetValByKey("YueFen", plan.GetValStringByKey("YF")); //月份
            dtl.SetValByKey("SQL_ChanPinLeiBie", plan.GetValStringByKey("ProType")); //产品类别
            dtl.SetValByKey("SQL_ChanPinLeiBieT", plan.GetValStringByKey("ProTypeT")); //产品类别
            dtl.SetValByKey("SQL_ChanPinLieBiao", plan.GetValStringByKey("Product")); //产品
            dtl.SetValByKey("SQL_ChanPinLieBiaoT", plan.GetValStringByKey("ProductT")); //产品
            dtl.SetValByKey("SQL_ZhiXingBiaoZhun", plan.GetValStringByKey("Standard")); //标准
            dtl.SetValByKey("TiaoKuan", plan.GetValStringByKey("StandardItem")); //条款
            dtl.SetValByKey("SQL_KeHu", plan.GetValStringByKey("Customer")); //客户编号
            dtl.SetValByKey("SQL_KeHuT", plan.GetValStringByKey("CustomerText")); //客户名称
            dtl.SetValByKey("SQL_ShenHeYuan", plan.GetValStringByKey("CheckerNo")); //审核人
            dtl.SetValByKey("SQL_ShenHeYuanT", plan.GetValStringByKey("CheckerNoT")); //审核人

            dtl.SetValByKey("RefPK", workID);
            dtl.Insert();

        }

        return String.valueOf(workID);
    }

    public final String GL_QIA_Init() throws Exception {
        //变量.
        Licenses licenses = new Licenses();
        licenses.RetrieveAll(); //证书.

        QIATypeEmps qiaEmps = new QIATypeEmps();
        qiaEmps.RetrieveAll();

        EmpLicenses emplices = new EmpLicenses();
        emplices.RetrieveAll();

        ///#region 组织表结构.
        DataTable dt = new DataTable();
        dt.Columns.Add("MyPK"); //MyPK.
        dt.Columns.Add("QIATypeNo"); //工种编号.
        dt.Columns.Add("QIATypeName"); //工种名称.
        dt.Columns.Add("EmpNo"); //人员
        dt.Columns.Add("EmpName");

        for (License en : licenses.ToJavaList())
        {
            dt.Columns.Add("Is" + en.getNo(), String.class);
        }
        dt.Columns.Add("IsSG"); //按钮.
        dt.Columns.Add("IsHG"); //按钮.
        dt.Columns.Add("Btns"); //按钮.
        ///#endregion 组织表结构.

        QIATypes qiaTypes = new QIATypes();
        qiaTypes.RetrieveAll(); //查询工种.

        for (QIAType en : qiaTypes.ToJavaList())
        {
            ///#region 增加上工种的信息,要求的证书做好选择.
            DataRow dataRow = dt.NewRow();
            dataRow.set("QIATypeNo", en.getNo());
            dataRow.set("QIATypeName", en.getName());
            for (License item : licenses.ToJavaList())
            {
                dataRow.set("Is" + item.getNo(), "-");
                if (en.getLicense().contains("," + item.getNo() + ",") == true)
                {
                    dataRow.set("Is" + item.getNo(), "✔");
                }
            }
            dataRow.set("Btns", "增加人员");
            dt.Rows.add(dataRow);
            ///#endregion 增加上工种的信息.

            ///#region 增加上人员信息，此工种下的.
            for (QIATypeEmp item : qiaEmps.ToJavaList())
            {
                if (item.getQIATypeNo().equals(en.getNo()) == false)
                {
                    continue;
                }

                DataRow dr = dt.NewRow();
                dr.set("MyPK", item.getMyPK()); // en.getNo();

                dr.set("QIATypeNo", ""); // en.getNo();
                dr.set("QIATypeName", ""); // en.Name;

                dr.set("EmpNo", item.getEmpNo());
                dr.set("EmpName", item.getEmpName());

                for (License lices : licenses.ToJavaList())
                {
                    if (emplices.contains("LicenseNo", lices.getNo(), "EmpNo", item.getEmpNo()) == true)
                    {
                        dr.set("Is" + lices.getNo(), "有");
                    }
                    else
                    {
                        dr.set("Is" + lices.getNo(), "-");
                    }
                }

                if (item.isHG() == true)
                {
                    dr.set("IsHG", "合格");
                }
                else
                {
                    dr.set("IsHG", "-");
                }

                if (item.isSG() == true)
                {
                    dr.set("IsSG", "上岗");
                }
                else
                {
                    dr.set("IsSG", "-");
                }

                dr.set("Btns", "证书,修改,删除,");
                dt.Rows.add(dr);
            }
            ///#endregion 增加上人员信息.
        }
        String str = bp.tools.Json.ToJson(dt);
        return str;
    }

}
