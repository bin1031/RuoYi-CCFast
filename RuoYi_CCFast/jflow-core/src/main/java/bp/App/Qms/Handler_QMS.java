package bp.App.Qms;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import javax.servlet.http.HttpServletRequest;

import bp.App.Qms.QIA.EmpLicense;
import bp.App.Qms.QIA.EmpLicenses;
import bp.App.Qms.QIA.QIATypeEmp;
import bp.App.Qms.QIA.QIATypeEmps;
import bp.App.Qms.QIA.Dict.License;
import bp.App.Qms.QIA.Dict.Licenses;
import bp.App.Qms.QIA.Dict.QIAType;
import bp.App.Qms.QIA.Dict.QIATypes;
import bp.da.*;
import bp.difference.SystemConfig;
import bp.difference.handler.CommonFileUtils;
import bp.difference.handler.DirectoryPageBase;
import bp.port.Depts;
import bp.port.Emp;
import bp.sys.*;
import bp.tools.DateUtils;
import bp.tools.Json;
import bp.web.WebUser;
import bp.wf.Dev2Interface;
import bp.wf.GenerWorkFlow;
import bp.wf.data.GERpt;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
//import org.springframework.web.bind.annotation.GetMapping;

import static bp.tools.EmailToOutLookCalendarUtils.*;

public class Handler_QMS extends DirectoryPageBase {

    public Handler_QMS() {
    }

    public String GL_CheckItem_Init() throws Exception {
        DataSet ds = new DataSet();
        // 已经存储的零件SM.
        DataTable dt = new DataTable();
        dt.TableName = "Item";
        dt.Columns.Add("xxxx");

        return Json.ToJson(ds);

    }

    public final String GL_QIA_Init() throws Exception {
        // 变量.
        Licenses licenses = new Licenses();
        licenses.RetrieveAll(); // 证书.

        QIATypeEmps qiaEmps = new QIATypeEmps();
        qiaEmps.RetrieveAll("Idx");

        EmpLicenses emplices = new EmpLicenses();
        emplices.RetrieveAll();

        /// #region 组织表结构.
        DataTable dt = new DataTable();
        dt.Columns.Add("MyPK"); // MyPK.
        dt.Columns.Add("QIATypeNo"); // 工种编号.
        dt.Columns.Add("QIATypeName"); // 工种名称.
        dt.Columns.Add("EmpNo"); // 人员
        dt.Columns.Add("EmpName");

        for (License en : licenses.ToJavaList()) {
            dt.Columns.Add("Is" + en.getNo(), String.class);
        }
//		dt.Columns.Add("IsSG"); // 按钮.
//		dt.Columns.Add("IsHG"); // 按钮.
        dt.Columns.Add("SHYLeiBie"); // 按钮.
        dt.Columns.Add("Btns"); // 按钮.
        /// #endregion 组织表结构.

        QIATypes qiaTypes = new QIATypes();
        qiaTypes.RetrieveAll(); // 查询工种.
        for (QIAType en : qiaTypes.ToJavaList()) {
            /// #region 增加上工种的信息,要求的证书做好选择.
            DataRow dataRow = dt.NewRow();
            dataRow.setValue("QIATypeNo", en.getNo());
            dataRow.setValue("QIATypeName", en.getName());
            for (License item : licenses.ToJavaList()) {
                dataRow.setValue("Is" + item.getNo(), "-");
                if (en.getLicense().contains("," + item.getNo() + ",") == true) {
                    dataRow.setValue("Is" + item.getNo(), "✔");
                }
            }
            dataRow.setValue("Btns", "增加人员");
            dt.Rows.add(dataRow);
            /// #endregion 增加上工种的信息.

            /// #region 增加上人员信息，此工种下的.
            for (QIATypeEmp item : qiaEmps.ToJavaList()) {
                if (item.getQIATypeNo().equals(en.getNo()) == false) {
                    continue;
                }

                DataRow dr = dt.NewRow();
                dr.setValue("MyPK", item.getMyPK()); // en.getNo();

                dr.setValue("QIATypeNo", ""); // en.getNo();
                dr.setValue("QIATypeName", ""); // en.getName();

                dr.setValue("EmpNo", item.getEmpNo());
                dr.setValue("EmpName", item.getEmpName());

                for (License lices : licenses.ToJavaList()) {
                    if (emplices.contains("LicenseNo", lices.getNo(), "EmpNo", item.getEmpNo()) == true) {

                        EmpLicense empLicense = new EmpLicense();
                        empLicense.Retrieve("EmpNo", item.getEmpNo(), "LicenseNo", lices.getNo());

                        //查詢人員是否已經上傳了證書
                        FrmAttachmentDBs frmAttachmentDBs = new FrmAttachmentDBs();
                        frmAttachmentDBs.Retrieve("NoOfObj", "Ath", "RefPKVal", empLicense.getPKVal());
                        if (frmAttachmentDBs.size() > 0)
                            dr.setValue("Is" + lices.getNo(), "有");
                        else
                            dr.setValue("Is" + lices.getNo(), "-");

                    } else {
                        dr.setValue("Is" + lices.getNo(), "-");
                    }
                }

//				if (item.isHG() == true) {
//					dr.setValue("IsHG", "合格");
//				} else {
//					dr.setValue("IsHG", "-");
//				}
//
//				if (item.isSG() == true) {
//					dr.setValue("IsSG", "上岗");
//				} else {
//					dr.setValue("IsSG", "-");
//				}
                if (item.getSHYLeiBie() == 2)
                    dr.setValue("SHYLeiBie", "合格审核员");
                else if (item.getSHYLeiBie() == 1)
                    dr.setValue("SHYLeiBie", "实习审核员");
                else
                    dr.setValue("SHYLeiBie", "见习审核员");

                //dr.setValue("SHYLeiBie",item.getSHYLeiBie());
                dr.setValue("Btns", "证书,修改,删除,");
                dt.Rows.add(dr);
            }
            /// #endregion 增加上人员信息.
        }
        String str = Json.ToJson(dt);
        return str;
    }

    /**
     * 发起外部审核计划变更流程
     *
     * @return
     */
    public final String Plan_StartUpdate027() throws Exception {
        String ids = this.GetRequestVal("IDs");
        long workID = Dev2Interface.Node_CreateBlankWork("027");

        // 获取nd25rpt中相关OID的表单数据，赋值给27流程的主表
        GEEntity en25Rpt = new GEEntity("ND25Rpt", ids);
        String nd = en25Rpt.GetValStringByKey("NianDu");

        GEEntity en27Rpt = new GEEntity("ND27Rpt");
        en27Rpt.SetValByKey("OID", workID);
        if (en27Rpt.RetrieveFromDBSources() > 0) {
            en27Rpt.Delete();
        }

        en27Rpt.Copy(en25Rpt);
        en27Rpt.SetValByKey("JiHuaDanHao", "JH" + getCurrentYMD() + DataType.randomThree());

        en27Rpt.SetValByKey("OID", workID);
        en27Rpt.SetValByKey("YuanWORKID", ids);
        en27Rpt.SetValByKey("YuanYeWuDanHao", en25Rpt.GetValByKey("JiHuaDanHao"));
        en27Rpt.SetValByKey("NianDu", nd);

        //en27Rpt.SetValByKey("BillNo", bp.ccbill.Dev2Interface.GenerBillNo(fl.getBillNoFormat(), String.valueOf(workID), null, "ND27Rpt"));
        en27Rpt.Insert();

        // 附件也要复制与ExtAuditPlan关联
        FrmAttachmentDBs dbs = new FrmAttachmentDBs();
        dbs.Retrieve("FK_FrmAttachment", "ND2501_AthShenHeBiaoZhunFuJian", "RefPKVal", ids);
        for (FrmAttachmentDB athdb : dbs.ToJavaList()) {
            FrmAttachmentDB dbnew = new FrmAttachmentDB();
            dbnew.Copy(athdb);
            dbnew.setMyPK(DBAccess.GenerGUID());
            dbnew.SetValByKey("RefPKVal", workID);
            dbnew.SetValByKey("FK_MapData", "ND2701");
            dbnew.SetValByKey("FK_FrmAttachment", "ND2701_AthShenHeBiaoZhunFuJian");
            dbnew.Insert();
        }

        return String.valueOf(workID);
    }

    /**
     * 发起计划变更流程
     *
     * @return
     */
    public final String Plan_StartUpdate022() throws Exception {
        String ids = this.GetRequestVal("IDs");
        long workID = Dev2Interface.Node_CreateBlankWork("022");

        // 获取nd1rpt中相关OID的表单数据，以及关联plan表中计划状态是0的任务计划，赋值给22流程的主表以及从表
        GEEntity en1Rpt = new GEEntity("ND1Rpt", ids);
        String nd = en1Rpt.GetValStringByKey("NianDu");

        GEEntity en22Rpt = new GEEntity("ND22Rpt");
        en22Rpt.SetValByKey("OID", workID);
        if (en22Rpt.RetrieveFromDBSources() > 0) {
            en22Rpt.Delete();
        }

        en22Rpt.SetValByKey("JiHuaDanHao", "JH" + getCurrentYMD() + DataType.randomThree());

        en22Rpt.SetValByKey("YuanWORKID", ids);
        en22Rpt.SetValByKey("YuanYeWuDanHao", en1Rpt.GetValByKey("JiHuaDanHao"));
        en22Rpt.SetValByKey("NianDu", nd);
        en22Rpt.Insert();

        Plans plans = new Plans();
        plans.Retrieve("WorkIDOf001", ids, "PlanSta", 0,"YF");

        GEDtls dtls = new GEDtls("ND2201JiHua");
        dtls.Retrieve(GEDtlAttr.RefPK, workID);
        // 删除之前发起时的残余数据
        if (dtls.size() > 0) {
            dtls.Delete();
        }

        for (Plan plan : plans.ToJavaList()) {
            GEDtl dtl = new GEDtl("ND2201JiHua");

            dtl.Copy(plan);

            dtl.SetValByKey("YueFen", plan.GetValStringByKey("YF")); // 月份
            // dtl.SetValByKey("SQL_ChanPinLeiBie", plan.GetValStringByKey("ProType")); // 产品类别
            // dtl.SetValByKey("SQL_ChanPinLeiBieT", plan.GetValStringByKey("ProTypeT")); // 产品类别
            // dtl.SetValByKey("SQL_ChanPinLieBiao", plan.GetValStringByKey("Product")); // 产品
            // dtl.SetValByKey("SQL_ChanPinLieBiaoT", plan.GetValStringByKey("ProductT")); // 产品
            // dtl.SetValByKey("SQL_ZhiXingBiaoZhun", plan.GetValStringByKey("Standard")); // 标准
            // dtl.SetValByKey("TiaoKuan", plan.GetValStringByKey("StandardItem")); // 条款
            // dtl.SetValByKey("SQL_KeHu", plan.GetValStringByKey("Customer")); // 客户编号
            // dtl.SetValByKey("SQL_KeHuT", plan.GetValStringByKey("CustomerText")); // 客户名称
            // dtl.SetValByKey("SQL_ShenHeYuan", plan.GetValStringByKey("CheckerNo")); // 审核人
            // dtl.SetValByKey("SQL_ShenHeYuanT", plan.GetValStringByKey("CheckerNoT")); // 审核人
            // dtl.SetValByKey("BeiZhu", plan.GetValStringByKey("BeiZhu")); // 备注
            dtl.SetValByKey("RefPK", workID);
            dtl.Insert();

        }

        return String.valueOf(workID);
    }

    /**
     * 发起体系审核计划变更流程
     *
     * @return
     */
    public final String Plan_StartUpdate023() throws Exception {
        String ids = this.GetRequestVal("IDs");
        long workID = Dev2Interface.Node_CreateBlankWork("023");

        // 获取nd1rpt中相关OID的表单数据，以及关联plan表中计划状态是0的任务计划，赋值给22流程的主表以及从表
        GEEntity en6Rpt = new GEEntity("ND6Rpt", ids);
        String nd = en6Rpt.GetValStringByKey("NianDu");

        GEEntity en23Rpt = new GEEntity("ND23Rpt");
        en23Rpt.SetValByKey("OID", workID);
        if (en23Rpt.RetrieveFromDBSources() > 0) {
            en23Rpt.Delete();
        }

        en23Rpt.Copy(en6Rpt);
        en23Rpt.SetValByKey("OID", workID);
        en23Rpt.SetValByKey("JiHuaDanHao", "JH" + getCurrentYMD() + DataType.randomThree());

        en23Rpt.SetValByKey("YuanWORKID", ids);
        en23Rpt.SetValByKey("YuanYeWuDanHao", en6Rpt.GetValByKey("JiHuaDanHao"));
        en23Rpt.SetValByKey("NianDu", nd);
        en23Rpt.Insert();

        SystemPlans plans = new SystemPlans();
        plans.Retrieve("WorkIDOf006", ids, "PlanSta", 0);

        GEDtls dtls = new GEDtls("ND2301JiHua");
        dtls.Retrieve(GEDtlAttr.RefPK, workID);
        // 删除之前发起时的残余数据
        if (dtls.size() > 0) {
            dtls.Delete();
        }

        for (SystemPlan plan : plans.ToJavaList()) {
            GEDtl dtl = new GEDtl("ND2301JiHua");

            dtl.Copy(plan);

            dtl.SetValByKey("YueFen", plan.GetValStringByKey("YF")); // 月份
            // dtl.SetValByKey("NeiWaiBuShenHe", plan.GetValStringByKey("NeiWaiBuShenHe")); // 内外部审核
            // dtl.SetValByKey("ShenHeTiXi", plan.GetValStringByKey("ShenHeTiXi")); // 审核体系
//			dtl.SetValByKey("SQL_TiXiShenHeYuan", plan.GetValStringByKey("TiXiShenHeYuan")); // 审核人
//			dtl.SetValByKey("SQL_TiXiShenHeYuanT", plan.GetValStringByKey("TiXiShenHeYuanT")); // 审核人
            // dtl.SetValByKey("BeiZhu", plan.GetValStringByKey("BeiZhu")); // 备注
            dtl.SetValByKey("RefPK", workID);
            dtl.Insert();

        }

        return String.valueOf(workID);
    }

    /**
     * 发起计划流程
     *
     * @return
     */
    public final String Plan_Start001() throws Exception {
        String ids = this.GetRequestVal("IDs");
        long workID = Dev2Interface.Node_CreateBlankWork("001");
        DBAccess.RunSQL("DELETE FROM ND101JiHua WHERE RefPK=" + workID); // 删除从表数据.

        // 插入从表数据.
        String[] strs = ids.split("[,]", -1);
        for (String str : strs) {
            Plan en = new Plan(str);
            en.setWorkIDOf001(workID);
            en.Update();

            // 写入数据流程发起数据.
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
     * 导入行动项时，先选择管理评审编号
     *
     * @return
     * @throws Exception
     */
    public String getImpGLPSList() {

        try {
            String sql = "SELECT OID as No ,YeWuDanHao as Name,SQDept as 部门名称 ,SQR as 申请人,PingShenMuDe as 评审目的,PingShenFanWei as 评审范围,PingShenHuiYiDiDian as 评审会议地点,PingShenHuiYiShiJian as 评审会议时间 FROM nd16rpt  where WFState = 3 ORDER BY RDT DESC";
            DataTable prj = DBAccess.RunSQLReturnTable(sql);
            if (prj.Rows.size() > 0)
                return Json.ToJson(prj.Rows.get(0).table);
        } catch (Exception ex) {
            return "err@获取数据出错" + ex.getMessage();
        }
        return "";
    }

    /*
     * 导入行动项
     */
    public final String ImpActionItem_Done() throws Exception {

        HttpServletRequest request = getRequest();
        long fileSize = 0;
        try {
            fileSize = CommonFileUtils.getFilesSize(request, "File_Upload");
        } catch (Exception e) {
            fileSize = CommonFileUtils.getFilesSize(request, "file");
        }
        if (fileSize == 0) {
            return "err@请选择要导入的数据信息。";
        }
        String fileName = "";
        try {
            fileName = CommonFileUtils.getOriginalFilename(request, "File_Upload");
        } catch (Exception e) {
            fileName = CommonFileUtils.getOriginalFilename(request, "file");
        }

        String prefix = fileName.substring(fileName.lastIndexOf(".") + 1);
        if (!prefix.equals("xls") && !prefix.equals("xlsx")) {

            return "err@上传的文件必须是Excel文件.";
        }

        StringBuilder errInfo = new StringBuilder();
        String ext = ".xls";
        if (fileName.contains(".xlsx")) {
            ext = ".xlsx";
        }

        // 设置文件名
        String fileNewName = DateUtils.format(new Date(), "yyyyMMddHHmmss");

        // 文件存放路径
        String filePath = SystemConfig.getPathOfTemp() + "/" + fileNewName + ext;
        try {
            CommonFileUtils.upload(request, "File_Upload", new File(filePath));
        } catch (Exception e) {
            try {
                CommonFileUtils.upload(request, "file", new File(filePath));
            } catch (Exception e1) {
                e1.printStackTrace();
                return "err@执行失败";
            }
        }

        // 从excel里面获得数据表.
        DataTable dt = DBLoad.ReadExcelFileToDataTable(filePath, 0);
        // 选择的评审ID.
        String psID = this.getRefNo();
        // 开始导入.
        for (DataRow dr : dt.Rows) {
            if (isRowEmpty(dr)) {
                continue;
            }
            //导入行动项
            ActionItem en = new ActionItem();

            en.SetValByKey("XDXDanHao", "XDX" + getCurrentYMD() + DataType.randomThree());

            //选择的评审单号
            en.SetValByKey("XuanZeGuanLiPingShen", psID);
            en.SetValByKey("XuanZeGuanLiPingShenT", DBAccess.RunSQLReturnStringIsNull("select YeWuDanHao from nd16rpt where oid =" + psID, ""));

            String StrZeRenBuMenT = dr.get("部门").toString();
            en.SetValByKey("Dept", DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Port_Dept WHERE Name='" + StrZeRenBuMenT + "'", ""));
            en.SetValByKey("DeptT", StrZeRenBuMenT);

            String actionItemDes = dr.get("行动项描述").toString();
            en.SetValByKey("ActionItemDes", actionItemDes);

            String tiChuName = dr.get("提出者").toString();
            String empname = tiChuName.split("-")[0];
            String empno = tiChuName.split("-")[1];
            // 验证账号与名字是否一致，不一致正常插入，前台列表变红提示
            Emp emp = new Emp();
            emp.Retrieve("No", empno);
            // 姓名不符 或者 没有这个账号
            if ((DataType.IsNullOrEmpty(emp.getNo()) || !emp.getName().equals(empname)) || emp == null)
                en.SetValByKey("ImpCheckSta", 1);
            else
                en.SetValByKey("ImpCheckSta", 0);
            en.SetValByKey("TiChuName", empno);
            en.SetValByKey("TiChuNameT", empname);

            String zeRenRen = dr.get("责任人").toString();
            String zeempname = zeRenRen.split("-")[0];
            String zeempno = zeRenRen.split("-")[1];
            // 验证账号与名字是否一致，不一致正常插入，前台列表变红提示
            emp = new Emp();
            emp.Retrieve("No", zeempno);
            // 姓名不符 或者 没有这个账号
            if ((DataType.IsNullOrEmpty(emp.getNo()) || !emp.getName().equals(zeempname)) || emp == null)
                en.SetValByKey("ImpCheckSta", 1);
            else
                en.SetValByKey("ImpCheckSta", 0);
            en.SetValByKey("ZeRenRen", zeempno);
            en.SetValByKey("ZeRenRenT", zeempname);

            String tiChuRiQi = dr.get("提出日期").toString();
            en.SetValByKey("TiChuRiQi", resultTime(tiChuRiQi));

            String planCloseRiQi = dr.get("预计关闭日期").toString();
            en.SetValByKey("PlanCloseRiQi", resultTime(planCloseRiQi));
            String beiZhu = dr.get("备注").toString();
            en.SetValByKey("BeiZhu", beiZhu);

            en.Insert();
        }


        return "导入成功";
    }

    /*
     * 导入日程
     */
    public final String ImpTaskRiCheng_Done() throws Exception {

        HttpServletRequest request = getRequest();
        long fileSize = 0;
        try {
            fileSize = CommonFileUtils.getFilesSize(request, "File_Upload");
        } catch (Exception e) {
            fileSize = CommonFileUtils.getFilesSize(request, "file");
        }
        if (fileSize == 0) {
            return "err@请选择要导入的数据信息。";
        }
        String fileName = "";
        try {
            fileName = CommonFileUtils.getOriginalFilename(request, "File_Upload");
        } catch (Exception e) {
            fileName = CommonFileUtils.getOriginalFilename(request, "file");
        }

        String prefix = fileName.substring(fileName.lastIndexOf(".") + 1);
        if (!prefix.equals("xls") && !prefix.equals("xlsx")) {

            return "err@上传的文件必须是Excel文件.";
        }

        StringBuilder errInfo = new StringBuilder();
        String ext = ".xls";
        if (fileName.contains(".xlsx")) {
            ext = ".xlsx";
        }

        // 设置文件名
        String fileNewName = DateUtils.format(new Date(), "yyyyMMddHHmmss");

        // 文件存放路径
        String filePath = SystemConfig.getPathOfTemp() + "/" + fileNewName + ext;
        try {
            CommonFileUtils.upload(request, "File_Upload", new File(filePath));
        } catch (Exception e) {
            try {
                CommonFileUtils.upload(request, "file", new File(filePath));
            } catch (Exception e1) {
                e1.printStackTrace();
                return "err@执行失败";
            }
        }

        try {
            // 从excel里面获得数据表.
            DataTable dt = DBLoad.ReadExcelFileToDataTable(filePath, 0);

            // 开始导入.
            for (int i = dt.Rows.size() - 1; i >= 0; i--) {
                DataRow dr = dt.Rows.get(i);
                if (isRowEmpty(dr)) {
                    continue;
                }
                TaskRiCheng en = new TaskRiCheng();

                en.setMyPK(DBAccess.GenerGUID());
                en.SetValByKey("TaskID", this.GetRequestVal("RefNo"));

                String ScheDT = dr.get("日期") instanceof String ? (String) dr.get("日期") : null;
                en.SetValByKey("ScheDT", resultTime(ScheDT));

                String ScheDTFrom = dr.get("时间从") instanceof String ? (String) dr.get("时间从") : null;
                en.SetValByKey("ScheDTFrom", ScheDTFrom);

                String ScheDTTo = dr.get("时间至") instanceof String ? (String) dr.get("时间至") : null;
                en.SetValByKey("ScheDTTo", ScheDTTo);

                String ScheAddr = dr.get("地点") instanceof String ? (String) dr.get("地点") : null;
                en.SetValByKey("ScheAddr", ScheAddr);

                String StanTiaokuan = dr.get("标准条款") instanceof String ? (String) dr.get("标准条款") : null;
                en.SetValByKey("StanTiaokuan", StanTiaokuan);

                String CheckNoteComm = dr.get("审核内容概述") instanceof String ? (String) dr.get("审核内容概述") : null;
                en.SetValByKey("CheckNoteComm", CheckNoteComm);

                String CheckDept = dr.get("迎审部门") instanceof String ? (String) dr.get("迎审部门") : null;
                String deptNo = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Port_Dept WHERE Name='" + CheckDept + "'", "");

                en.SetValByKey("CheckDept", deptNo);
                en.SetValByKey("CheckDeptT", CheckDept);


                String AuditEmp = dr.get("迎审人员") instanceof String ? (String) dr.get("迎审人员") : "";
                EmpResult empResult = getEmpResult(AuditEmp);
                en.SetValByKey("AuditEmp", empResult.empnos);
                en.SetValByKey("AuditEmpT", empResult.empnames);

                String JointAuditEmp = dr.get("抄送人员") instanceof String ? (String) dr.get("抄送人员") : "";
                empResult = getEmpResult(JointAuditEmp);
                en.SetValByKey("JointAuditEmp", empResult.empnos);
                en.SetValByKey("JointAuditEmpT", empResult.empnames);

                String checkEmp = dr.get("审核员（组织内）") instanceof String ? (String) dr.get("审核员（组织内）") : "";

                empResult = getEmpResult(checkEmp);
                en.SetValByKey("CheckEmp", empResult.empnos);
                en.SetValByKey("CheckEmpT", empResult.empnames);
                // if (!checksta) {
                // // 验证账号与名字是否一致，不一致正常插入，前台列表变红提示
                // Emp emp = new Emp();
                //
                // emp.Retrieve("No", empno);
                // // 姓名不符 或者 没有这个账号
                // if ((DataType.IsNullOrEmpty(emp.getNo()) || !Objects.equals(emp.getName(), empname)) || emp == null) {
                // en.SetValByKey("ImpCheckSta", 1);
                // checksta = true;
                // } else {
                // en.SetValByKey("ImpCheckSta", 0);
                // checksta = false;
                // }
                // }

                String CheckEmpOutOrg = dr.get("审核员（组织外）") instanceof String ? (String) dr.get("审核员（组织外）") : null;
                en.SetValByKey("CheckEmpOutOrg", CheckEmpOutOrg);

                String AuditProcess = dr.get("审核过程") instanceof String ? (String) dr.get("审核过程") : null;
                en.SetValByKey("AuditProcess", AuditProcess);

                String ProcessMetrics = dr.get("过程指标") instanceof String ? (String) dr.get("过程指标") : null;
                en.SetValByKey("ProcessMetrics", ProcessMetrics);

                String SpecialRequire = dr.get("被审核顾客特殊要求") instanceof String ? (String) dr.get("被审核顾客特殊要求") : null;
                en.SetValByKey("SpecialRequire", SpecialRequire);

                en.SetValByKey("RecNo", WebUser.getNo());
                en.SetValByKey("RecName", WebUser.getName());
                en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
                en.SetValByKey("RecDeptName", WebUser.getDeptName());
                en.SetValByKey("RDT", DataType.getCurrentDateTime());
                en.Insert();
            }
        } catch (Exception e) {
            Log.DebugWriteError("导入内审日程出错,Handler_QMS类中ImpTaskRiCheng_Done方法，出错信息：" + e.getMessage());
        }
        return "导入成功";

    }

    private static class EmpResult {
        public final String empnos;
        public final String empnames;

        public EmpResult(String empnos, String empnames) {
            this.empnos = empnos;
            this.empnames = empnames;
        }
    }

    public EmpResult getEmpResult(String empNoNames) throws Exception {

        if (DataType.IsNullOrEmpty(empNoNames))
            return new EmpResult("", "");
        String[] checkEmpArr = empNoNames == null || empNoNames.equals("") ? new String[]{""} : empNoNames.split("、");

        String empnos = "";
        String empnames = "";
        int i = 0;
        boolean checksta = false;
        for (String s : checkEmpArr) {
            if (DataType.IsNullOrEmpty(s)) {
                continue;
            }

            if (!DataType.IsNullOrEmpty(s) && s.split("-").length < 2) {
                continue;
            }

            String empname = s == null || s.equals("") ? "" : s.split("-")[0];
            String empno = s == null || s.equals("") ? "" : s.split("-")[1];
            //根据工号获取账号
            String empZh = "";
            if (!DataType.IsNullOrEmpty(empno)) {
                empZh = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Port_Emp WHERE UserID='" + empno + "'", "");
            }
            empnos += empZh;
            empnames += empname;
            if (i < checkEmpArr.length) {
                empnos += ",";
                empnames += ",";
            }
            i++;
        }
        return new EmpResult(empnos, empnames);
    }

    /*
     * 导入外审日程
     */
    public final String ImpExtTaskRiCheng_Done() throws Exception {
        HttpServletRequest request = getRequest();
        long fileSize = 0;
        try {
            fileSize = CommonFileUtils.getFilesSize(request, "File_Upload");
        } catch (Exception e) {
            fileSize = CommonFileUtils.getFilesSize(request, "file");
        }
        if (fileSize == 0) {
            return "err@请选择要导入的数据信息。";
        }
        String fileName = "";
        try {
            fileName = CommonFileUtils.getOriginalFilename(request, "File_Upload");
        } catch (Exception e) {
            fileName = CommonFileUtils.getOriginalFilename(request, "file");
        }

        String prefix = fileName.substring(fileName.lastIndexOf(".") + 1);
        if (!prefix.equals("xls") && !prefix.equals("xlsx")) {

            return "err@上传的文件必须是Excel文件.";
        }

        StringBuilder errInfo = new StringBuilder();
        String ext = ".xls";
        if (fileName.contains(".xlsx")) {
            ext = ".xlsx";
        }

        // 设置文件名
        String fileNewName = DateUtils.format(new Date(), "yyyyMMddHHmmss");

        // 文件存放路径
        String filePath = SystemConfig.getPathOfTemp() + "/" + fileNewName + ext;
        try {
            CommonFileUtils.upload(request, "File_Upload", new File(filePath));
        } catch (Exception e) {
            try {
                CommonFileUtils.upload(request, "file", new File(filePath));
            } catch (Exception e1) {
                e1.printStackTrace();
                return "err@执行失败";
            }
        }

        try {
            // 从excel里面获得数据表.
            DataTable dt = DBLoad.ReadExcelFileToDataTable(filePath, 0);

            // 开始导入.
            for (int i = dt.Rows.size() - 1; i >= 0; i--) {
                DataRow dr = dt.Rows.get(i);
                if (isRowEmpty(dr)) {
                    continue;
                }
                ExtAuditTaskRiCheng en = new ExtAuditTaskRiCheng();

                en.setMyPK(DBAccess.GenerGUID());
                en.SetValByKey("TaskID", this.GetRequestVal("RefNo"));

                String ScheDT = dr.get("日期") instanceof String ? (String) dr.get("日期") : null;
                en.SetValByKey("ScheDT", ScheDT);

                String ScheDTFrom = dr.get("时间从") instanceof String ? (String) dr.get("时间从") : null;
                en.SetValByKey("ScheDTFrom", ScheDTFrom);

                String ScheDTTo = dr.get("时间至") instanceof String ? (String) dr.get("时间至") : null;
                en.SetValByKey("ScheDTTo", ScheDTTo);

                String ScheAddr = dr.get("地点") instanceof String ? (String) dr.get("地点") : null;
                en.SetValByKey("ScheAddr", ScheAddr);

                String StanTiaokuan = dr.get("标准条款") instanceof String ? (String) dr.get("标准条款") : null;
                en.SetValByKey("StanTiaokuan", StanTiaokuan);

                String CheckNoteComm = dr.get("审核内容概述") instanceof String ? (String) dr.get("审核内容概述") : null;
                en.SetValByKey("CheckNoteComm", CheckNoteComm);

                String CheckDept = dr.get("迎审部门") instanceof String ? (String) dr.get("迎审部门") : null;
                String deptNo = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Port_Dept WHERE Name='" + CheckDept + "'", "");

                en.SetValByKey("CheckDept", deptNo);
                en.SetValByKey("CheckDeptT", CheckDept);


                String AuditEmp = dr.get("迎审人员") instanceof String ? (String) dr.get("迎审人员") : "";
                EmpResult empResult = getEmpResult(AuditEmp);
                en.SetValByKey("AuditEmp", empResult.empnos);
                en.SetValByKey("AuditEmpT", empResult.empnames);

                String JointAuditEmp = dr.get("抄送人员") instanceof String ? (String) dr.get("抄送人员") : "";
                empResult = getEmpResult(JointAuditEmp);
                en.SetValByKey("JointAuditEmp", empResult.empnos);
                en.SetValByKey("JointAuditEmpT", empResult.empnames);

                String checkEmp = dr.get("审核员（组织内）") instanceof String ? (String) dr.get("审核员（组织内）") : "";

                empResult = getEmpResult(checkEmp);
                en.SetValByKey("CheckEmp", empResult.empnos);
                en.SetValByKey("CheckEmpT", empResult.empnames);

                String CheckEmpOutOrg = dr.get("审核员（组织外）") instanceof String ? (String) dr.get("审核员（组织外）") : null;
                en.SetValByKey("CheckEmpOutOrg", CheckEmpOutOrg);

                String AuditProcess = dr.get("审核过程") instanceof String ? (String) dr.get("审核过程") : null;
                en.SetValByKey("AuditProcess", AuditProcess);

                String ProcessMetrics = dr.get("过程指标") instanceof String ? (String) dr.get("过程指标") : null;
                en.SetValByKey("ProcessMetrics", ProcessMetrics);

                String SpecialRequire = dr.get("被审核顾客特殊要求") instanceof String ? (String) dr.get("被审核顾客特殊要求") : null;
                en.SetValByKey("SpecialRequire", SpecialRequire);

                en.SetValByKey("RecNo", WebUser.getNo());
                en.SetValByKey("RecName", WebUser.getName());
                en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
                en.SetValByKey("RecDeptName", WebUser.getDeptName());
                en.SetValByKey("RDT", DataType.getCurrentDateTime());
                en.SetValByKey("ShiFouHengZhan", -1);
                en.Insert();
            }
        } catch (Exception e) {
            Log.DebugWriteError("导入外审日程出错,Handler_QMS类中ImpExtTaskRiCheng_Done方法，出错信息：" + e.getMessage());
        }
        return "导入成功";

    }

    private static boolean isRowEmpty(DataRow row) {
        for (int i = 0; i < row.columns.size(); i++) {
            Object value = row.getValue(i);
            if (!isValueEmpty(value))
                return false;
        }
        return true;
    }

    // 判断单个值是否为空
    private static boolean isValueEmpty(Object value) {
        if (value == null)
            return true;
        if (value instanceof String)
            return ((String) value).trim().isEmpty();
        if (value instanceof Collection)
            return ((Collection<?>) value).isEmpty();
        if (value instanceof Map)
            return ((Map<?, ?>) value).isEmpty();
        if (value instanceof Object[])
            return ((Object[]) value).length == 0;
        return false; // 其他类型视为非空
    }

    /*
     * 导入问题列表
     */
    public final String ImpProblem_Done() throws Exception {
        HttpServletRequest request = getRequest();
        long fileSize = 0;
        try {
            fileSize = CommonFileUtils.getFilesSize(request, "File_Upload");
        } catch (Exception e) {
            fileSize = CommonFileUtils.getFilesSize(request, "file");
        }
        if (fileSize == 0) {
            return "err@请选择要导入的数据信息。";
        }
        String fileName = "";
        try {
            fileName = CommonFileUtils.getOriginalFilename(request, "File_Upload");
        } catch (Exception e) {
            fileName = CommonFileUtils.getOriginalFilename(request, "file");
        }
        String prefix = fileName.substring(fileName.lastIndexOf(".") + 1);
        if (!prefix.equals("xls") && !prefix.equals("xlsx")) {

            return "err@上传的文件必须是Excel文件.";
        }
        StringBuilder errInfo = new StringBuilder();
        String ext = ".xls";
        if (fileName.contains(".xlsx")) {
            ext = ".xlsx";
        }
        // 设置文件名
        String fileNewName = DateUtils.format(new Date(), "yyyyMMddHHmmss");
        // 文件存放路径
        String filePath = SystemConfig.getPathOfTemp() + "/" + fileNewName + ext;
        try {
            CommonFileUtils.upload(request, "File_Upload", new File(filePath));
        } catch (Exception e) {
            try {
                CommonFileUtils.upload(request, "file", new File(filePath));
            } catch (Exception e1) {
                e1.printStackTrace();
                return "err@执行失败";
            }
        }
        // 任务ID.
        String taskID = this.getRefNo();
        // 从excel里面获得数据表.
        DataTable dt = DBLoad.ReadExcelFileToDataTable(filePath, 0);

        try {
            // 开始导入.
            for (DataRow dr : dt.Rows) {
                if (isRowEmpty(dr)) {
                    continue;
                }
                ProblemTZ en = new ProblemTZ();

//			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMdd");
//			String formattedDateTime = LocalDateTime.now().format(formatter);
                en.SetValByKey("ProblemID", "WT" + getCurrentYMD() + DataType.randomThree());

//			en.SetValByKey("ProblemID", "WT" + formattedDateTime + DBAccess.GenerGUID().substring(0, 4));
                // 任务编号
                en.SetValByKey("GuanLianRenWu", taskID);
                en.SetValByKey("GuanLianRenWuT", DBAccess.RunSQLReturnStringIsNull("SELECT TaskID FROM qms_task WHERE MyPK ='" + taskID + "'", " "));
                String[] sf = new String[]{"否", "是"};
                String[] wtyzd = new String[]{"严重不符合", " ", "一般不符合项", "建议改进项", "0分项", "4分项", "6分项", "8分项"};
                String shenHeLeiXing = DBAccess.RunSQLReturnStringIsNull("SELECT ShenHeLeiXing FROM qms_task WHERE MyPK ='" + taskID + "'", "1");
                //审核类型
                en.SetValByKey("ShenHeLeiXing", shenHeLeiXing);
//			en.SetValByKey("ShenHeLeiXing", DBAccess.RunSQLReturnStringIsNull("SELECT CASE WHEN ShenHeLeiXing = 0 THEN '过程内审' WHEN ShenHeLeiXing = 1 THEN '体系内审' WHEN ShenHeLeiXing= 2 THEN '三方审核' WHEN ShenHeLeiXing = 3 THEN '潜在供方审核' WHEN ShenHeLeiXing = 4 THEN '年度供方审核' END ShenHeLeiXing FROM qms_task WHERE MyPK ='"+taskID+"'","1"));

                en.SetValByKey("CustomerT", DBAccess.RunSQLReturnStringIsNull("SELECT CustomerT FROM qms_task WHERE MyPK ='" + taskID + "'", " "));
                en.SetValByKey("ProTypeT", DBAccess.RunSQLReturnStringIsNull("SELECT ProTypeT FROM qms_task WHERE MyPK ='" + taskID + "'", " "));
                // 获取审核类型
                //问题严重度与审核类型不匹配，将问题严重度赋值为空
                // 获取问题严重度字符串值并转换为索引
                String WenTiYanZhongDus = dr.get("问题严重度").toString();
                int wtyzdIndex = queryIndex(WenTiYanZhongDus, wtyzd);

                // 根据审核类型验证问题严重度是否有效
                boolean isValid = false;

                switch (shenHeLeiXing) {
                    case "0": // 过程内审
                        isValid = (wtyzdIndex == 4 || wtyzdIndex == 5 || wtyzdIndex == 6 || wtyzdIndex == 7);
                        break;
                    case "1": // 体系内审
                    case "2": // 三方审核
                    case "3": // 潜在供方审核
                    case "5": // 飞行检查
                    case "6": // 体系审核
                        isValid = (wtyzdIndex == 0 || wtyzdIndex == 2 || wtyzdIndex == 3);
                        break;
                    case "4": // 年度供方审核
                        isValid = (wtyzdIndex == 0 || wtyzdIndex == 2 || wtyzdIndex == 3 ||
                                wtyzdIndex == 4 || wtyzdIndex == 5 || wtyzdIndex == 6 || wtyzdIndex == 7);
                        break;
                    default:
                        isValid = false;
                        break;
                }

                // 如果问题严重度无效，则清空相关字段
                if (!isValid) {
                    en.SetValByKey("WenTiYanZhongDus", "");
                    en.SetValByKey("WenTiYanZhongDu", "");
                } else {
                    // 设置有效的问题严重度索引
                    en.SetValByKey("WenTiYanZhongDus", wtyzdIndex);

                    // 根据问题严重度索引设置级别
                    if (wtyzdIndex == 0 || wtyzdIndex == 4 || wtyzdIndex == 5) {
                        en.SetValByKey("WenTiYanZhongDu", "A");
                    } else if (wtyzdIndex == 2 || wtyzdIndex == 6) {
                        en.SetValByKey("WenTiYanZhongDu", "B");
                    } else if (wtyzdIndex == 3 || wtyzdIndex == 7) {
                        en.SetValByKey("WenTiYanZhongDu", "C");
                    } else {
                        en.SetValByKey("WenTiYanZhongDu", ""); // 处理未知索引
                    }
                }

                //先帮段1级分类是在qms_wtsort1表里是否存在，如果不存在1级赋值空，2级也赋值空
                //如果存在1级分类，则2级分类在qms_wtsort2表里是否存在，不存在则赋值空，只在与一级关联的2级中找
                //3级分类是独立的，sort3t的值在qms_wtsort3表里是否存在，如果存在则赋值，否则赋值空
                // 获取分类名称
                String sort1T = dr.get("1级分类") != null ? dr.get("1级分类").toString() : "";
                String sort2T = dr.get("2级分类") != null ? dr.get("2级分类").toString() : "";
                String sort3T = dr.get("3级分类") != null ? dr.get("3级分类").toString() : "";
                // 处理1级分类
                String sort1No = "";
                if (!sort1T.isEmpty()) {
                    // 转义防止SQL注入
                    String escapedSort1T = sort1T.replace("'", "''");
                    sort1No = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM QMS_WTSort1 WHERE Name='" + escapedSort1T + "'", "");
                }
                // 如果1级分类不存在，1级和2级都置空（2级依赖于1级）
                if (sort1No.isEmpty()) {
                    en.SetValByKey("SQL_WTSort1", "");
                    en.SetValByKey("SQL_WTSort1T", "");
                    en.SetValByKey("SQL_WTSort2", "");
                    en.SetValByKey("SQL_WTSort2T", "");
                } else {
                    // 1级分类存在，设置1级分类
                    en.SetValByKey("SQL_WTSort1", sort1No);
                    en.SetValByKey("SQL_WTSort1T", sort1T);
                    // 处理2级分类（只在当前1级分类下查找）
                    String sort2No = "";
                    if (!sort2T.isEmpty()) {
                        String escapedSort2T = sort2T.replace("'", "''");
                        sort2No = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM QMS_WTSort2 WHERE Name='" + escapedSort2T + "' AND Sort1='" + sort1No + "'", "");
                    }
                    // 设置2级分类
                    en.SetValByKey("SQL_WTSort2", sort2No);
                    en.SetValByKey("SQL_WTSort2T", sort2No.isEmpty() ? "" : sort2T);
                }
                // 处理3级分类（独立处理，与1级2级无关）
                String sort3No = "";
                if (!sort3T.isEmpty()) {
                    String escapedSort3T = sort3T.replace("'", "''");
                    sort3No = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM QMS_WTSort3 WHERE Name='" + escapedSort3T + "'", "");
                }
                // 3级分类
                en.SetValByKey("SQL_WTSort3", sort3No);
                en.SetValByKey("SQL_WTSort3T", sort3No.isEmpty() ? "" : sort3T);
                // 是否协同评审
                String ShiFouZhiXingWenTi = dr.get("是否执行问题").toString();
                int sfzxindex = queryIndex(ShiFouZhiXingWenTi, sf);
                en.SetValByKey("ShiFouZhiXingWenTi", sfzxindex);

                String WenTiMiaoShu = dr.get("问题描述") instanceof String ? (String) dr.get("问题描述") : null;
                en.SetValByKey("WenTiMiaoShu", WenTiMiaoShu);

                String checkEmp = dr.get("问题跟进负责人").toString();
                String empnos = "";
                String empnames = "";

                if (!DataType.IsNullOrEmpty(checkEmp)) {

                    String[] checkEmpArr = checkEmp == null || checkEmp.equals("") ? new String[]{""} : checkEmp.split("、");

                    int i = 0;
                    boolean checksta = false;
                    for (String s : checkEmpArr) {
                        if (DataType.IsNullOrEmpty(s)) {
                            en.SetValByKey("DataCheckSta", 1);
                            continue;
                        }

                        if (!DataType.IsNullOrEmpty(s) && s.split("-").length < 2) {
                            en.SetValByKey("DataCheckSta", 1);
                            continue;
                        }

                        String empname = s == null || s.equals("") ? "" : s.split("-")[0];
                        String empno = s == null || s.equals("") ? "" : s.split("-")[1];
                        //根据工号获取账号
                        Emp emp = new Emp();
                        String empZh = "";
                        if (!DataType.IsNullOrEmpty(empno)) {
                            empZh = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Port_Emp WHERE UserID='" + empno + "'", "");
                            emp.Retrieve("No", empZh);
                            // 姓名不符 或者 没有这个账号
                            if ((DataType.IsNullOrEmpty(emp.getNo()) || !emp.getName().equals(empname)) || emp == null)
                                en.SetValByKey("DataCheckSta", 1);
                            else
                                en.SetValByKey("DataCheckSta", 0);
                        }
                        empnos += empZh;
                        empnames += empname;
                        if (i < checkEmpArr.length - 1) {
                            empnos += ",";
                            empnames += ",";
                        }
                        i++;
                    }

                    en.SetValByKey("WenTiGenJinFuZeRen", empnos);
                    en.SetValByKey("WenTiGenJinFuZeRenT", empnames);
                } else {
                    en.SetValByKey("DataCheckSta", 1);
                    en.SetValByKey("WenTiGenJinFuZeRen", "");
                    en.SetValByKey("WenTiGenJinFuZeRenT", "");
                }

                // 导入的责任部门文字是否正常，如果不正常，将责任部门StrZeRenBuMenT赋值为空
                String StrZeRenBuMenT = dr.get("责任部门") != null ? dr.get("责任部门").toString() : "";
                String zerenbumen = DBAccess.RunSQLReturnStringIsNull("SELECT No FROM Port_Dept WHERE Name='" + StrZeRenBuMenT + "'", "");

                if (zerenbumen.equals("")) {
                    en.SetValByKey("StrZeRenBuMen", "");
                    en.SetValByKey("StrZeRenBuMenT", "");
                } else {
                    en.SetValByKey("StrZeRenBuMen", zerenbumen);
                    en.SetValByKey("StrZeRenBuMenT", StrZeRenBuMenT);
                }

                String ShiFouXieTongPingShe = dr.get("是否协同评审").toString(); // 是否协同评审
                int sfxtindex = queryIndex(ShiFouXieTongPingShe, sf);
                en.SetValByKey("ShiFouXieTongPingShe", sfxtindex);
                //条款号
                String TiaoKuanHao = dr.get("条款号") instanceof String ? (String) dr.get("条款号") : null;
                en.SetValByKey("TiaoKuanHao", TiaoKuanHao);

                //当前日期 ≤ 问题分析截至日期 ≤证据上传截止日期，如果不成立，问题分析截至日期和证据上传截止日期为空，如果成立，把导入的数据赋值到问题分析截至日期和证据上传截止日期中
                // 获取当前日期字符串
                String currentDateStr = new SimpleDateFormat("yyyy-MM-dd").format(new Date());
                // 获取并处理日期
                String wenTiFenXiStr = dr.get("问题分析截至日期") instanceof String ? (String) dr.get("问题分析截至日期") : null;
                String zhengJuShangChuanStr = dr.get("证据上传截止日期") instanceof String ? (String) dr.get("证据上传截止日期") : null;
                String wenTiFenXiDateStr = resultTime(wenTiFenXiStr);
                String zhengJuShangChuanDateStr = resultTime(zhengJuShangChuanStr);
                // 设置问题分析截至日期：只要问题分析日期≥当前日期就赋值
                if (wenTiFenXiDateStr != null && currentDateStr.compareTo(wenTiFenXiDateStr) <= 0) {
                    en.SetValByKey("WenTiFenXiJieZhiRiQi", wenTiFenXiDateStr);
                } else {
                    en.SetValByKey("WenTiFenXiJieZhiRiQi", "");
                }

                // 设置证据上传截止日期：需要同时满足两个条件才赋值
                if (wenTiFenXiDateStr != null && zhengJuShangChuanDateStr != null &&
                        currentDateStr.compareTo(wenTiFenXiDateStr) <= 0 &&
                        wenTiFenXiDateStr.compareTo(zhengJuShangChuanDateStr) <= 0) {
                    en.SetValByKey("ZhengJuShangChuanJie", zhengJuShangChuanDateStr);
                } else {
                    en.SetValByKey("ZhengJuShangChuanJie", "");
                }

                en.SetValByKey("RecNo", empnos);
                en.SetValByKey("RecName", empnames);
                en.SetValByKey("NodeName", "创建问题");
                en.SetValByKey("NodeWho", empnames);
                en.SetValByKey("RDT", DataType.getCurrentDateTime());
                en.SetValByKey("SQRQ",DataType.getCurrentDate());//申请日期，为了统计大屏的时候
                en.setFaQiLeiBie(1);
                en.setYanZhengSta(0);
                en.setRepeateSta(0);
                // int num = DBAccess.RunSQLReturnValInt("SELECT COUNT(*) AS N FROM QMS_ProblemTZ WHERE SQL_WTSort1='" + sort1 + "' AND SQL_WTSort2='" + sort2 + "' AND SQL_WTSort3='" + sort3 + "' AND GuanLianRenWu!='" + this.getRefNo() + "'");
                // if (num >= 1)
                // en.setRepeateSta(1); // 设置状态.
                // else
                // en.setRepeateSta(0); // 设置状态.
                en.Insert();
            }
        } catch (Exception e) {
            return "导入失败";
        }

        return "导入成功";
    }

//    public final String Rpt2D_DeptRate_Init() throws Exception {
//        String ny =this.getNY();
//
//        DataTable dt = new DataTable();
//        dt.Columns.Add("DeptNo");
//        dt.Columns.Add("RateNo");
//        dt.Columns.Add("Num");
//
//        Depts depts=new Depts();
//        depts.RetrieveAll();
//
//        for (int i = 0; i < depts.length(); i++) {
//            Dept dept=depts[i] as Dept;
//            for (int j = 0; j < ; j++) {
//
//                DataRow dr = dt.NewRow();
//                dr.setValue("DeptNo", depts[i].getNo());
//                dr.setValue("RateNo", depts[i].getNo());
//                dr.setValue("Num", depts[i].getNum());
//                dt.Rows.add(dr);
//            }
//        }
//
//        return bp.tools.Json.ToJson(dt);
//
//       // return bp.da.tool.json.Json
//    }

    /*
     * 导入知识库列表
     */
    public final String ImpProblem_KnowledgeTZ() throws Exception {
        HttpServletRequest request = getRequest();
        long fileSize = 0;
        try {
            fileSize = CommonFileUtils.getFilesSize(request, "File_Upload");
        } catch (Exception e) {
            fileSize = CommonFileUtils.getFilesSize(request, "file");
        }
        if (fileSize == 0) {
            return "err@请选择要导入的数据信息。";
        }
        String fileName = "";
        try {
            fileName = CommonFileUtils.getOriginalFilename(request, "File_Upload");
        } catch (Exception e) {
            fileName = CommonFileUtils.getOriginalFilename(request, "file");
        }
        String prefix = fileName.substring(fileName.lastIndexOf(".") + 1);
        if (!prefix.equals("xls") && !prefix.equals("xlsx")) {

            return "err@上传的文件必须是Excel文件.";
        }
        StringBuilder errInfo = new StringBuilder();
        String ext = ".xls";
        if (fileName.contains(".xlsx")) {
            ext = ".xlsx";
        }
        // 设置文件名
        String fileNewName = DateUtils.format(new Date(), "yyyyMMddHHmmss");
        // 文件存放路径
        String filePath = SystemConfig.getPathOfTemp() + "/" + fileNewName + ext;
        try {
            CommonFileUtils.upload(request, "File_Upload", new File(filePath));
        } catch (Exception e) {
            try {
                CommonFileUtils.upload(request, "file", new File(filePath));
            } catch (Exception e1) {
                e1.printStackTrace();
                return "err@执行失败";
            }
        }

        // 从excel里面获得数据表.
        DataTable dt = DBLoad.ReadExcelFileToDataTable(filePath, 0);

        try {
            // 开始导入.
            for (DataRow dr : dt.Rows) {
                if (isRowEmpty(dr)) {
                    continue;
                }
                KnowledgeTZ en = new KnowledgeTZ();

                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmssSSS");
                String formattedDateTime = LocalDateTime.now().format(formatter);
                en.SetValByKey("KnowledgeIP", "ZSK" + formattedDateTime + DBAccess.GenerGUID().substring(0, 4));
                String[] sf = new String[]{"Y", "N"};
                String[] shlx = new String[]{"G:表示问题按计划跟进", "Y:表示问题已经延迟，但有补救方案", "R:表示问题已经延迟，还没有补救方案", "Complete:表示问题已经关闭", "MA:表示问题不适用"};

                String Name = dr.get("主机厂") instanceof String ? (String) dr.get("主机厂") : null;
                en.SetValByKey("Name", Name);
                String ktyNoT = dr.get("产品类型").toString();
                en.SetValByKey("KTYNo", DBAccess.RunSQLReturnStringIsNull("SELECT No FROM QMS_KnowledgeType WHERE Name='" + ktyNoT + "'", "001"));
                en.SetValByKey("KTYNoT", ktyNoT);
                String PartnName = dr.get("零件名称") instanceof String ? (String) dr.get("零件名称") : null;
                en.SetValByKey("PartnName", PartnName);
                String CustomerPN = dr.get("客户零件号") instanceof String ? (String) dr.get("客户零件号") : null;
                en.SetValByKey("CustomerPN", CustomerPN);
                String FuncGroups = dr.get("职能小组") instanceof String ? (String) dr.get("职能小组") : null;
                en.SetValByKey("FuncGroups", FuncGroups);
                String SourcePprob = dr.get("问题来源") instanceof String ? (String) dr.get("问题来源") : null;
                en.SetValByKey("SourcePprob", SourcePprob);
                String PhenomenonPprob = dr.get("问题现象") instanceof String ? (String) dr.get("问题现象") : null;
                en.SetValByKey("PhenomenonPprob", PhenomenonPprob);
                String RootCause = dr.get("根本原因") instanceof String ? (String) dr.get("根本原因") : null;
                en.SetValByKey("RootCause", RootCause);
                String Scheme = dr.get("改善行动(或将来新项目建议行动)") instanceof String ? (String) dr.get("改善行动(或将来新项目建议行动)") : null;
                en.SetValByKey("Scheme", Scheme);
                String PAction = dr.get("再发防止预防行动") instanceof String ? (String) dr.get("再发防止预防行动") : null;
                en.SetValByKey("PAction", PAction);
                String ActOutput = dr.get("活动输出(DFMEA/PFMEA/图纸/DVP等)") instanceof String ? (String) dr.get("活动输出(DFMEA/PFMEA/图纸/DVP等)") : null;
                en.SetValByKey("ActOutput", ActOutput);
                String Effect = dr.get("效果确认").toString();
                int Effectindex = queryIndex(Effect, sf);
                en.SetValByKey("Effect", Effectindex);

                String AuditEmp = dr.get("负责人") instanceof String ? (String) dr.get("负责人") : "";
                EmpResult empResult = getEmpResult(AuditEmp);
                en.SetValByKey("WenTiGenJinFuZeRen", empResult.empnos);
                en.SetValByKey("WenTiGenJinFuZeRenT", empResult.empnames);

                String Estimate = dr.get("预计完成时间") instanceof String ? (String) dr.get("预计完成时间") : null;
                en.SetValByKey("Estimate", resultTime(Estimate));
                String Actual = dr.get("实际完成时间") instanceof String ? (String) dr.get("实际完成时间") : null;
                en.SetValByKey("Actual", resultTime(Actual));

                String ProblemStatus = dr.get("问题状态").toString();
                int psindex = queryIndex(ProblemStatus, shlx);
                en.SetValByKey("ProblemStatus", psindex);

                String BeiZhu = dr.get("备注") instanceof String ? (String) dr.get("备注") : null;
                en.SetValByKey("BeiZhu", BeiZhu);
                en.SetValByKey("RecNo", WebUser.getNo());
                en.SetValByKey("RecName", WebUser.getName());
                en.SetValByKey("RDT", DataType.getCurrentDateTime());
                en.SetValByKey("RecDeptNo", WebUser.getDeptNo());
                en.SetValByKey("RecDeptName", WebUser.getDeptName());
                en.Insert();
            }
        } catch (Exception e) {
            return "导入失败";
        }

        return "导入成功";
    }

    public int queryIndex(String str, String[] arr) {
        if (str == null || str.equals("")) {
            return 0;
        }

        for (int i = 0; i < arr.length; i++) {
            if (str.equals(arr[i])) {
                return i;
            }
        }
        return 0;
    }

    /**
     * 导入问题时，先选择任务编号
     *
     * @return
     * @throws Exception
     */
    public String getImpTakeList() {
        String Atype = this.GetRequestVal("Atype");
        try {
            String sql = "SELECT MyPK as No, TaskID 任务编号, CASE WHEN ShenHeLeiXing = 0 THEN '过程内审' WHEN ShenHeLeiXing = 1 THEN '体系内审' WHEN ShenHeLeiXing = 2 THEN '三方审核' WHEN ShenHeLeiXing = 3 THEN '潜在供方审核' WHEN ShenHeLeiXing = 4 THEN '年度供方审核' WHEN ShenHeLeiXing = 5 THEN '飞行检查' WHEN ShenHeLeiXing = 6 THEN '体系审核' END 审核类型,CustomerT 客户,ProTypeT 产品类型,AuditOfficerT 审核负责人,DTFrom 开始时间 FROM QMS_Task ORDER BY RDT DESC";
            DataTable prj = DBAccess.RunSQLReturnTable(sql);
            if (prj.Rows.size() > 0)
                return Json.ToJson(prj.Rows.get(0).table);
        } catch (Exception ex) {
            return "err@获取数据出错" + ex.getMessage();
        }
        return "";
    }

    // 问题校验
    public String RepetitionJY() throws Exception {
        // 加where条件，过滤掉当天的，已经校验过的
        String sql = "SELECT * FROM qms_problemtz WHERE YanZhengSta = 0";
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        if (dt.Rows.size() == 0)
            return "全部问题已校验完成！";
        for (DataRow dr : dt.Rows) {
            // 如果校验这些字段为空的时候，这边数据就跳出循环，并且不校验是否重复，为什么我的数据都为了，还校验设计为空
            if (DataType.IsNullOrEmpty(dr.get("SQL_WTSort1")) || DataType.IsNullOrEmpty(dr.get("SQL_WTSort2")) || DataType.IsNullOrEmpty(dr.get("SQL_WTSort3")) || DataType.IsNullOrEmpty(dr.get("ShenHeLeiXing")) || DataType.IsNullOrEmpty(dr.get("WenTiYanZhongDus")) || DataType.IsNullOrEmpty(dr.get("WenTiYanZhongDu")) || DataType.IsNullOrEmpty(dr.get("ShiFouZhiXingWenTi")) || DataType.IsNullOrEmpty(dr.get("WenTiGenJinFuZeRen")) || DataType.IsNullOrEmpty(dr.get("StrZeRenBuMen")) || DataType.IsNullOrEmpty(dr.get("ShiFouXieTongPingShe")) || DataType.IsNullOrEmpty(dr.get("WenTiFenXiJieZhiRiQi")) || DataType.IsNullOrEmpty(dr.get("ZhengJuShangChuanJie"))) {
                ProblemTZ problemTZ = new ProblemTZ();
                problemTZ.setMyPK(dr.get("MyPK").toString());
                problemTZ.Retrieve();
                problemTZ.SetValByKey("DataCheckSta", 1);
                problemTZ.Update();
                continue;
//				break;
            }

            // 校验重复
            String sqlYanZheng = "SELECT * FROM qms_problemtz where SQL_WTSort1='" + dr.get("SQL_WTSort1") + " ' and SQL_WTSort2='" + dr.get("SQL_WTSort2") + "' and SQL_WTSort3='" + dr.get("SQL_WTSort3") + "' and GuanLianRenWu !='" + dr.get("GuanLianRenWu") + "' and StrZeRenBuMen='" + dr.get("StrZeRenBuMen") + "' AND  YanZhengSta = 1";
            DataTable dtYanZheng = DBAccess.RunSQLReturnTable(sqlYanZheng);
            // 当条数 = 1时，这两条直接插入重复表，大于1时，插入当前数据到重复表，校验后新导入的状态变为1，重复的数据重复状态设为已重复
            // 当未校验的数据与已校验的数据完全有一条相等的数据，就要把这两条数据都要插入重复里面，并且绑定重复id是一个，同时要改变未校验数据的重复状态和验证状态，而已校验的数据，只需要改变一下重复状态
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmssSSS");
            String formattedDateTime = LocalDateTime.now().format(formatter);
            if (dtYanZheng.Rows.size() == 1) {
                String repetitionID = "CF" + getCurrentYMD() + DataType.randomThree();
//				String repetitionID = "CF" + formattedDateTime + DBAccess.GenerGUID().substring(0, 4);
                Repetition repetition = new Repetition();
                repetition.setMyPK(DBAccess.GenerGUID());
                repetition.SetValByKey("RepetitionID", repetitionID);
                repetition.SetValByKey("RepetitionMyPK", dr.get("MyPK"));
                repetition.SetValByKey("CustomerT",dr.get("CustomerT"));//客户
                repetition.SetValByKey("ShenHeLeiXing", dr.get("ShenHeLeiXing"));
                repetition.SetValByKey("WenTiYanZhongDus", dr.get("WenTiYanZhongDus"));
                repetition.SetValByKey("WenTiYanZhongDu", dr.get("WenTiYanZhongDu"));
                repetition.SetValByKey("GuanLianRenWu", dr.get("GuanLianRenWu"));
                repetition.SetValByKey("GuanLianRenWuT", dr.get("GuanLianRenWuT"));
                repetition.SetValByKey("SQL_WTSort1", dr.get("SQL_WTSort1"));
                repetition.SetValByKey("SQL_WTSort2", dr.get("SQL_WTSort2"));
                repetition.SetValByKey("SQL_WTSort3", dr.get("SQL_WTSort3"));
                repetition.SetValByKey("SQL_WTSort1T", dr.get("SQL_WTSort1T"));
                repetition.SetValByKey("SQL_WTSort2T", dr.get("SQL_WTSort2T"));
                repetition.SetValByKey("SQL_WTSort3T", dr.get("SQL_WTSort3T"));
                repetition.SetValByKey("WenTiMiaoShu", dr.get("WenTiMiaoShu"));
                repetition.SetValByKey("StrZeRenBuMen", dr.get("StrZeRenBuMen"));
                repetition.SetValByKey("StrZeRenBuMenT", dr.get("StrZeRenBuMenT"));
                repetition.SetValByKey("WenTiGenJinFuZeRen", dr.get("WenTiGenJinFuZeRen"));//问题跟进人
                repetition.SetValByKey("WenTiGenJinFuZeRenT", dr.get("WenTiGenJinFuZeRenT"));
                repetition.SetValByKey("ProblemID", dr.get("ProblemID"));//问题编号
                repetition.SetValByKey("RDT", dr.get("RDT"));
                repetition.SetValByKey("RecNo", WebUser.getNo());
                repetition.SetValByKey("RecName", WebUser.getName());
                repetition.SetValByKey("RecDeptNo", WebUser.getNo());
                repetition.SetValByKey("RecDeptName", WebUser.getName());
                repetition.Insert();
                ProblemTZ problemTZ = new ProblemTZ(dr.get("MyPK").toString());
                problemTZ.SetValByKey("YanZhengSta", 1);
                problemTZ.SetValByKey("RepeateSta", 1);
                problemTZ.SetValByKey("RepetitionID", repetitionID);
//				problemTZ.SetValByKey("RepetitionIDT", repetitionID);

                problemTZ.Update();
                // 历史数据更改
                repetition.setMyPK(DBAccess.GenerGUID());
                repetition.SetValByKey("RepetitionID", repetitionID);
                repetition.SetValByKey("RepetitionMyPK", dtYanZheng.Rows.get(0).getValue("MyPK"));
                repetition.SetValByKey("ShenHeLeiXing", dtYanZheng.Rows.get(0).getValue("ShenHeLeiXing"));
                repetition.SetValByKey("WenTiYanZhongDus", dtYanZheng.Rows.get(0).getValue("WenTiYanZhongDus"));
                repetition.SetValByKey("WenTiYanZhongDu", dtYanZheng.Rows.get(0).getValue("WenTiYanZhongDu"));
                repetition.SetValByKey("GuanLianRenWu", dtYanZheng.Rows.get(0).getValue("GuanLianRenWu"));
                repetition.SetValByKey("GuanLianRenWuT", dtYanZheng.Rows.get(0).getValue("GuanLianRenWuT"));
                repetition.SetValByKey("CustomerT", dtYanZheng.Rows.get(0).getValue("CustomerT"));//客户
                repetition.SetValByKey("SQL_WTSort1", dtYanZheng.Rows.get(0).getValue("SQL_WTSort1"));
                repetition.SetValByKey("SQL_WTSort2", dtYanZheng.Rows.get(0).getValue("SQL_WTSort2"));
                repetition.SetValByKey("SQL_WTSort3", dtYanZheng.Rows.get(0).getValue("SQL_WTSort3"));
                repetition.SetValByKey("SQL_WTSort1T", dtYanZheng.Rows.get(0).getValue("SQL_WTSort1T"));
                repetition.SetValByKey("SQL_WTSort2T", dtYanZheng.Rows.get(0).getValue("SQL_WTSort2T"));
                repetition.SetValByKey("SQL_WTSort3T", dtYanZheng.Rows.get(0).getValue("SQL_WTSort3T"));
                repetition.SetValByKey("WenTiMiaoShu", dtYanZheng.Rows.get(0).getValue("WenTiMiaoShu"));
                repetition.SetValByKey("StrZeRenBuMen", dtYanZheng.Rows.get(0).getValue("StrZeRenBuMen"));
                repetition.SetValByKey("StrZeRenBuMenT", dtYanZheng.Rows.get(0).getValue("StrZeRenBuMenT"));
                repetition.SetValByKey("WenTiGenJinFuZeRen", dtYanZheng.Rows.get(0).getValue("WenTiGenJinFuZeRen"));
                repetition.SetValByKey("WenTiGenJinFuZeRenT", dtYanZheng.Rows.get(0).getValue("WenTiGenJinFuZeRenT"));
                repetition.SetValByKey("ProblemID", dtYanZheng.Rows.get(0).getValue("ProblemID"));//问题编号
                repetition.SetValByKey("RDT", dtYanZheng.Rows.get(0).getValue("RDT"));
                repetition.SetValByKey("RecNo", WebUser.getNo());
                repetition.SetValByKey("RecName", WebUser.getName());
                repetition.SetValByKey("RecDeptNo", WebUser.getNo());
                repetition.SetValByKey("RecDeptName", WebUser.getName());
                repetition.Insert();
                // 将历史的数据这次校验后，
                ProblemTZ problemTZ1 = new ProblemTZ(dtYanZheng.Rows.get(0).getValue("MyPK").toString());
                // problemTZ1.SetValByKey("YanZhengSta", 1);
                problemTZ1.SetValByKey("RepeateSta", 1);
                problemTZ1.SetValByKey("RepetitionID", repetitionID);
//				problemTZ.SetValByKey("RepetitionIDT", repetitionID);

                problemTZ1.Update();
            }
            // 检查出来新导入的数据和历史数据不同任务重复有多个，所以需要把新导入的数据插入到重复台账上去，然后直接取历史重复数据中的RepetitionID赋值给新导入问题列表RepetitionID
            else if (dtYanZheng.Rows.size() > 1) {
                Repetition repetition = new Repetition();
                repetition.SetValByKey("RepetitionID", dtYanZheng.Rows.get(0).getValue("RepetitionID"));
                repetition.SetValByKey("RepetitionMyPK", dr.get("MyPK"));
                repetition.SetValByKey("ShenHeLeiXing", dr.get("ShenHeLeiXing"));
                repetition.SetValByKey("WenTiYanZhongDus", dr.get("WenTiYanZhongDus"));
                repetition.SetValByKey("WenTiYanZhongDu", dr.get("WenTiYanZhongDu"));
                repetition.SetValByKey("GuanLianRenWu", dr.get("GuanLianRenWu"));
                repetition.SetValByKey("GuanLianRenWuT", dr.get("GuanLianRenWuT"));
                repetition.SetValByKey("CustomerT", dr.get("CustomerT"));//客户
                repetition.SetValByKey("SQL_WTSort1", dr.get("SQL_WTSort1"));
                repetition.SetValByKey("SQL_WTSort2", dr.get("SQL_WTSort2"));
                repetition.SetValByKey("SQL_WTSort3", dr.get("SQL_WTSort3"));
                repetition.SetValByKey("SQL_WTSort1T", dr.get("SQL_WTSort1T"));
                repetition.SetValByKey("SQL_WTSort2T", dr.get("SQL_WTSort2T"));
                repetition.SetValByKey("SQL_WTSort3T", dr.get("SQL_WTSort3T"));
                repetition.SetValByKey("WenTiMiaoShu", dr.get("WenTiMiaoShu"));
                repetition.SetValByKey("StrZeRenBuMen", dr.get("StrZeRenBuMen"));
                repetition.SetValByKey("StrZeRenBuMenT", dr.get("StrZeRenBuMenT"));
                repetition.SetValByKey("WenTiGenJinFuZeRen", dr.get("WenTiGenJinFuZeRen"));
                repetition.SetValByKey("WenTiGenJinFuZeRenT", dr.get("WenTiGenJinFuZeRenT"));
                repetition.SetValByKey("ProblemID", dr.get("ProblemID"));//问题编号
                repetition.SetValByKey("RDT", dr.get("RDT"));
                repetition.SetValByKey("RecNo", WebUser.getNo());
                repetition.SetValByKey("RecName", WebUser.getName());
                repetition.SetValByKey("RecDeptNo", WebUser.getNo());
                repetition.SetValByKey("RecDeptName", WebUser.getName());
                repetition.Insert();
                // 针对新导入的数据需要更改校验状态，改成已校验和检验出已重复
                ProblemTZ problemTZ = new ProblemTZ(dr.get("MyPK").toString());
                problemTZ.SetValByKey("YanZhengSta", 1);
                problemTZ.SetValByKey("RepeateSta", 1);
                problemTZ.SetValByKey("RepetitionID", dtYanZheng.Rows.get(0).getValue("RepetitionID"));
//				problemTZ.SetValByKey("RepetitionIDT", dtYanZheng.Rows.get(0).getValue("RepetitionID"));

                problemTZ.Update();
            } else {
                ProblemTZ problemTZ = new ProblemTZ(dr.get("MyPK").toString());
                problemTZ.SetValByKey("YanZhengSta", 1);
                problemTZ.Update();
            }
            ;
        }
        return "校验成功";
    }

    /**
     * 问题批量发起
     *
     * @return
     */
    public final String Issue_batch() throws Exception {

        String ids = this.GetRequestVal("IDs");
        String[] idsArr = ids.split(",");
        // 声明一个字符串了类型的数组
        ArrayList<String> successIDs = new ArrayList<String>();// 存储成功的数据ID
        // boolean hasError = false;// 标记是否有错误发生
        Hashtable ht = new Hashtable();
        ArrayList<String> errId = new ArrayList<String>();// 错误信息
        ArrayList<String> prompt = new ArrayList<String>();// 提示信息
        int i = 0;
        for (String zhujian : idsArr) {
            String problemID = "未知单号!";
            ProblemTZ en = new ProblemTZ();
            try {
                // 获取台账的数据
                en.setMyPK(zhujian);
                en.Retrieve();
                problemID = en.GetValStrByKey("ProblemID") != null ? en.GetValStrByKey("ProblemID") : "未知单号";
                //判定该流程是否校验过
                if (en.GetValIntByKey("YanZhengSta") == 0) {
                    throw new IllegalStateException("业务单号: " + problemID + ": 未校验，不能发起批量发起");
                }

                // 1. 校验是否已启动流程
                if (en.GetValIntByKey("WTSta") != 0) {
                    throw new IllegalStateException("业务单号: " + problemID + ": 该记录已启动流程,不能重复发起");
                }

                // 申请人是谁，只能发起自己的
//				if (!en.GetValStrByKey("RecNo").equals(WebUser.getNo())) {
//					throw new IllegalStateException("业务单号: " + problemID + ": 该记录不是您创建的,您没有发起权限！");
//				}

                // 2. 校验必填字段
                if (DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort1")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort1")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort2")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort3")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("ShenHeLeiXing")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiYanZhongDus")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiYanZhongDu")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("ShiFouZhiXingWenTi")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiGenJinFuZeRen")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("StrZeRenBuMen")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("ShiFouXieTongPingShe")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiFenXiJieZhiRiQi")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("ZhengJuShangChuanJie")) ||
                        DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiMiaoShu"))) {
                    // 数据失败，需要修改验证数据是否有错状态，改成1
                    en.SetValByKey("DataCheckSta", 1);
                    en.Update();
                    throw new IllegalArgumentException("业务单号" + problemID + ": 缺少必填字段");
                }

                // 发起流程
                String keyVals = "@FaQiLeiBie=1@GuanLianWenTiID=" + en.getMyPK() +
                        "@ProblemID=" + en.GetValStrByKey("ProblemID") +
                        "@ShenHeLeiXing=" + en.GetValIntByKey("ShenHeLeiXing") +
                        "@WenTiYanZhongDus=" + en.GetValIntByKey("WenTiYanZhongDus") +
                        "@WenTiYanZhongDu=" + en.GetValStrByKey("WenTiYanZhongDu") +
                        "@GuanLianRenWu=" + en.GetValStrByKey("GuanLianRenWu") +
                        "@GuanLianRenWuT=" + en.GetValStrByKey("GuanLianRenWuT") +
                        "@SQL_WTSort2=" + en.GetValStrByKey("SQL_WTSort2") +
                        "@SQL_WTSort1=" + en.GetValStrByKey("SQL_WTSort1") +
                        "@SQL_WTSort3=" + en.GetValStrByKey("SQL_WTSort3") +
                        "@SQL_WTSort1T=" + en.GetValStrByKey("SQL_WTSort1T") +
                        "@SQL_WTSort2T=" + en.GetValStrByKey("SQL_WTSort2T") +
                        "@SQL_WTSort3T=" + en.GetValStrByKey("SQL_WTSort3T") +
                        "@ShiFouZhiXingWenTi=" + en.GetValStrByKey("ShiFouZhiXingWenTi") +
                        "@WenTiMiaoShu=" + en.GetValStrByKey("WenTiMiaoShu") +
                        "@WenTiGenJinFuZeRenT=" + en.GetValStrByKey("WenTiGenJinFuZeRenT") +
                        "@WenTiGenJinFuZeRen=" + en.GetValStrByKey("WenTiGenJinFuZeRen") +
                        "@StrZeRenBuMenT=" + en.GetValStrByKey("StrZeRenBuMenT") +
                        "@StrZeRenBuMen=" + en.GetValStrByKey("StrZeRenBuMen") +
                        "@ShiFouXieTongPingShe=" + en.GetValStrByKey("ShiFouXieTongPingShe") +
                        "@WenTiFenXiJieZhiRiQi=" + en.GetValStrByKey("WenTiFenXiJieZhiRiQi") +
                        "@ZhengJuShangChuanJie=" + en.GetValStrByKey("ZhengJuShangChuanJie")+
                        "@TiaoKuanHao=" + en.GetValStrByKey("TiaoKuanHao")+
                        "@CustomerT=" + en.GetValStrByKey("CustomerT")+
                        "@ProTypeT=" + en.GetValStrByKey("ProTypeT");

                long workId = Dev2Interface.Node_CreateBlankWork("019");
                if (workId == 0) {
                    throw new RuntimeException("创建流程失败，返回的 WorkID 无效");
                }

                en.SetValByKey("WorkIDOf019", workId);
                AtPara at = new AtPara(keyVals);

                // 4. 保存表单数据
                Dev2Interface.Node_SaveWork(workId, at.getHisHT());

                // 5. 发送流程
                try {
                    Dev2Interface.Node_SendWork("019", workId);
                } catch (Exception e) {
                    throw new RuntimeException("没有找到可接收的工作人员，请检查责任部门字段", e);
                }

                en.SetValByKey("WTSta", 1);
                en.SetValByKey("NodeName", "问题指派");//当前节点
                en.SetValByKey("FlowEndNode", 1902);//当前节点编号
                DataTable dtGWF = DBAccess.RunSQLReturnTable("SELECT WorkID,FK_Node,NodeName,TodoEmps FROM WF_GenerWorkFlow WHERE WorkID=" + workId);
                //把获取当前处理人处理一下，只需要名字
                String todoEmpsValue = dtGWF.Rows.get(0).getValue("TodoEmps").toString();
                String nodeWhoValue = todoEmpsValue; // 默认值
                String[] partsBySemicolon = todoEmpsValue.split(";");
                if (partsBySemicolon.length > 0) {
                    String firstPart = partsBySemicolon[0];
                    String[] partsByComma = firstPart.split(",");
                    if (partsByComma.length > 1) {
                        // 取逗号后的名字
                        nodeWhoValue = partsByComma[1];
                    } else {
                        // 如果没有逗号，可能整个firstPart就是名字？
                        nodeWhoValue = firstPart;
                    }
                }
                en.SetValByKey("NodeWho", nodeWhoValue);//获取当前处理人

                en.Update();
                successIDs.add(problemID);

            } catch (IllegalStateException e) {
                prompt.add(e.getMessage());
            } catch (IllegalArgumentException e) {
                errId.add(e.getMessage());
            } catch (RuntimeException e) {
                errId.add("业务单号" + problemID + ": " + e.getMessage());
            } catch (Exception e) {
                errId.add("业务单号" + problemID + ": 数据有问题 - " + e.getMessage());
            }
        }

        ht.put("errIDs", errId);//错误编号
        ht.put("successIDs", successIDs);//成功编号
        ht.put("prompt", prompt);//提醒编号
        return Json.ToJson(ht);
    }

    // ============================================================================================

    /**
     * 培训计划导入
     */
    public String uploadTraining() {
        return "";
    }

    /**
     * 售后问题导入
     */
    public String uploadAfterSale() {
        return "";
    }

    // ============================================================================================

    // execl导入数据校验日期
    public String resultTime(String data) {
        boolean dataBoolean1 = isLegalDate(data, data.length(), "yyyy-MM-dd");
        boolean dataBoolean2 = isLegalDate(data, data.length(), "yyyy-M-d");

        boolean dataBoolean3 = isLegalDate(data, data.length(), "yyyy/MM/dd");
        boolean dataBoolean4 = isLegalDate(data, data.length(), "yyyy/M/d");

        boolean dataBoolean5 = isLegalDate(data, data.length(), "yyyy'年'MM'月'dd'日'");
        boolean dataBoolean6 = isLegalDate(data, data.length(), "yyyy'年'M'月'd'日'");

        // 判断是否是数值类型
        boolean numeric = isNumeric(data);

        String resultTime = "";
        //
        if (dataBoolean1) {
            // yyyy-MM-dd 不需要转换
            resultTime = checkData(data, "yyyy-MM-dd");
        }

        if (dataBoolean2) {
            resultTime = checkData(data, "yyyy-M-d");
        }
        if (dataBoolean3) {
            resultTime = checkData(data, "yyyy/MM/dd");
        }
        if (dataBoolean4) {
            resultTime = checkData(data, "yyyy/M/d");
        }
        if (dataBoolean5) {
            resultTime = checkData(data, "yyyy'年'MM'月'dd'日'");
        }
        if (dataBoolean6) {
            resultTime = checkData(data, "yyyy'年'M'月'd'日'");
        }

        if (numeric) {
            resultTime = getTimeWithNumberToDate(data);
        }

        return resultTime;
    }

    /**
     * 日期格式校验
     */
    public boolean isLegalDate(String date, int length, String format) {
        if (date == null || date.length() != length) {
            return false;
        }
        try {
            DateFormat formatter = new SimpleDateFormat(format);
            // 设置lenient为false. 否则SimpleDateFormat会比较宽松地验证日期，比如2018-02-29会被接受，并转换成2018-03-01
            // "2019022 "|"201902 2" 这两种也能被Date转化，所以最后需要用date.equals(formatter.format(date1));
            formatter.setLenient(false);
            Date date1 = formatter.parse(date);
            return date.equals(formatter.format(date1));
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * 转换日期格式
     */
    public String checkData(String dateString, String format) {
        try {
            SimpleDateFormat sdf = new SimpleDateFormat(format);
            Date date = sdf.parse(dateString);
            String timeSring = new SimpleDateFormat("yyyy-MM-dd").format(date);
            return timeSring;
        } catch (Exception e) {
            return "";
        }
    }

    /**
     * 导入execl时 时间会变成数字 , 把数字转换时间格式
     */
    public String getTimeWithNumberToDate(String ditNumber) {

        // 需要转化的默认格式
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

        // Timestamp format must be yyyy-mm-dd hh:mm:ss
        long minTime = Timestamp.valueOf("1970-01-01 00:00:00").getTime();
        long maxTime = Timestamp.valueOf("2099-12-31 23:59:59").getTime();

        // 如果是数字 小于0则 返回
        BigDecimal bd = new BigDecimal(ditNumber);
        int days = bd.intValue();// 天数
        int mills = (int) Math.round(bd.subtract(new BigDecimal(days)).doubleValue() * 24 * 3600);

        // 获取时间
        Calendar c = Calendar.getInstance();
        c.set(1900, 0, 1);
        c.add(Calendar.DATE, days - 2);
        int hour = mills / 3600;
        int minute = (mills - hour * 3600) / 60;
        int second = mills - hour * 3600 - minute * 60;
        c.set(Calendar.HOUR_OF_DAY, hour);
        c.set(Calendar.MINUTE, minute);
        c.set(Calendar.SECOND, second);

        Date d = c.getTime();// Date
        Timestamp t = Timestamp.valueOf(dateFormat.format(c.getTime()));// Timestamp
        try {
            // 时间戳区间判断
            if (minTime <= d.getTime() && d.getTime() <= maxTime) {
                // return dateFormat.format(c.getTime()); // 返回 2025-07-17 00:00:00 格式
                return dateFormat.format(c.getTime()).substring(0, 10); // 截取一下 返回 2025-07-17
            } else {
                return "outOfRange";
            }
        } catch (Exception e) {
            System.out.println("传入日期错误" + c.getTime());
        }
        return "Error";
    }

    /**
     * 匹配字符串是否数字
     */
    public boolean isNumeric(String str) {
        Pattern pattern = Pattern.compile("^[-+]?(([0-9]+)([.]([0-9]+))?|([.]([0-9]+))?)$");
        Matcher isNum = pattern.matcher(str);
        if (!isNum.matches()) {
            // System.out.println("不是数字");
            return false;
        } else {
            // System.out.println("是数字");
            return true;
        }
    }

    //业务单号日期编码
    public String getCurrentYMD() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMdd");
        String formattedDateTime = LocalDateTime.now().format(formatter);
        return formattedDateTime;
    }

    /**
     * 选择变更KPI
     *
     * @return
     * @throws Exception
     */
    public String getKPIList() {
        String Atype = this.GetRequestVal("TypeKPI");
        try {
            String sql = "";
            if (Atype.equals("GPN_KPIBG")) {
                sql = "SELECT a.MyPK AS No, b.NAME AS 大类, c.NAME AS 小类, a.ND AS 年度, a.YF AS 月份, c.EmpNo as 填写人 FROM qms_kpidtl a, qms_kpisort1 b, qms_kpisort2 c WHERE a.Sort1 = b.No AND CONCAT(a.ND,a.YF) < DATE_FORMAT(CURDATE(), '%Y%m') AND a.Sort2 = c.No AND c.EmpNo = '" + WebUser.getNo() + "' ORDER BY MyPk DESC";
            }
            if (sql.equals("")) {
                return "err@沒有数据";
            } else {
                DataTable prj = DBAccess.RunSQLReturnTable(sql);
                return Json.ToJson(prj.Rows.get(0).table);
            }
        } catch (Exception ex) {
            return "err@获取数据出错" + ex.getMessage();
        }
    }

    /*
     * 导入KPI
     */
    public final String ImpKPI_Done() throws Exception {

        HttpServletRequest request = getRequest();
        long fileSize = 0;
        try {
            fileSize = CommonFileUtils.getFilesSize(request, "File_Upload");
        } catch (Exception e) {
            fileSize = CommonFileUtils.getFilesSize(request, "file");
        }
        if (fileSize == 0) {
            return "err@请选择要导入的数据信息。";
        }
        String fileName = "";
        try {
            fileName = CommonFileUtils.getOriginalFilename(request, "File_Upload");
        } catch (Exception e) {
            fileName = CommonFileUtils.getOriginalFilename(request, "file");
        }

        String prefix = fileName.substring(fileName.lastIndexOf(".") + 1);
        if (!prefix.equals("xls") && !prefix.equals("xlsx")) {
            return "err@上传的文件必须是Excel文件.";
        }

        StringBuilder errInfo = new StringBuilder();
        String ext = ".xls";
        if (fileName.contains(".xlsx")) {
            ext = ".xlsx";
        }

        // 设置文件名
        String fileNewName = DateUtils.format(new Date(), "yyyyMMddHHmmss");

        // 文件存放路径
        String filePath = SystemConfig.getPathOfTemp() + "/" + fileNewName + ext;
        try {
            CommonFileUtils.upload(request, "File_Upload", new File(filePath));
        } catch (Exception e) {
            try {
                CommonFileUtils.upload(request, "file", new File(filePath));
            } catch (Exception e1) {
                e1.printStackTrace();
                return "err@执行失败";
            }
        }

        // 从excel里面获得数据表.
        DataTable dt = DBLoad.ReadExcelFileToDataTable(filePath, 0);

        try {
            // 开始导入 - 按照Excel中的顺序（从上到下）
            for (int i = 0; i < dt.Rows.size(); i++) { // 改为正序循环
                DataRow dr = dt.Rows.get(i);
                if (isRowEmpty(dr)) {
                    continue;
                }
                KPITZBJ en = new KPITZBJ();

                en.setMyPK(DBAccess.GenerGUID());
                String[] lx = new String[]{"目标", "实绩"};

                int currentYear = LocalDate.now().getYear();
                en.SetValByKey("BirthYear", currentYear);

                String Sort1 = dr.get("大类") instanceof String ? (String) dr.get("大类") : null;
                en.SetValByKey("Sort1", Sort1);

                String Sort2 = dr.get("小类") instanceof String ? (String) dr.get("小类") : null;
                en.SetValByKey("Sort2", Sort2);

                String DescIt = dr.get("KPI说明") instanceof String ? (String) dr.get("KPI说明") : null;
                en.SetValByKey("DescIt", DescIt);

                String KPIState = dr.get("类型") != null ? dr.get("类型").toString() : "";
                int kpiStateindex = queryIndex(KPIState, lx);
                en.SetValByKey("KPIState", kpiStateindex);

                // 月份数据处理
                String January = dr.get("1月") != null ? dr.get("1月").toString() : null;
                en.SetValByKey("January", January);

                String February = dr.get("2月") != null ? dr.get("2月").toString() : null;
                en.SetValByKey("February", February);

                String March = dr.get("3月") != null ? dr.get("3月").toString() : null;
                en.SetValByKey("March", March);

                String April = dr.get("4月") != null ? dr.get("4月").toString() : null;
                en.SetValByKey("April", April);

                String May = dr.get("5月") != null ? dr.get("5月").toString() : null;
                en.SetValByKey("May", May);

                String June = dr.get("6月") != null ? dr.get("6月").toString() : null;
                en.SetValByKey("June", June);

                String July = dr.get("7月") != null ? dr.get("7月").toString() : null;
                en.SetValByKey("July", July);

                String August = dr.get("8月") != null ? dr.get("8月").toString() : null;
                en.SetValByKey("August", August);

                String September = dr.get("9月") != null ? dr.get("9月").toString() : null;
                en.SetValByKey("September", September);

                String October = dr.get("10月") != null ? dr.get("10月").toString() : null;
                en.SetValByKey("October", October);

                String November = dr.get("11月") != null ? dr.get("11月").toString() : null;
                en.SetValByKey("November", November);

                String December = dr.get("12月") != null ? dr.get("12月").toString() : null;
                en.SetValByKey("December", December);

                String person = dr.get("填写人") != null ? dr.get("填写人").toString() : "";
                EmpResult empResult = getEmpResult(person);
                String empno = "";
                String empname = "";
                if (empResult.empnos != null && empResult.empnos.endsWith(",")) {
                    empno = empResult.empnos.substring(0, empResult.empnos.length() - 1);
                }
                if (empResult.empnames != null && empResult.empnames.endsWith(",")) {
                    empname = empResult.empnames.substring(0, empResult.empnames.length() - 1);
                }
                en.SetValByKey("person", empno);
                en.SetValByKey("personT", empname);

                // 添加行号信息以便保持顺序（如果需要）
                en.SetValByKey("Idx", i);

                en.Insert();
            }
        } catch (Exception e) {
            e.printStackTrace(); // 添加错误日志以便调试
            return "导入失败: " + e.getMessage();
        }

        return "导入成功";

    }

    // 辅助方法：检查行是否为空
//    private boolean isRowEmpty(DataRow dr) {
//        if (dr == null) return true;
//
//        for (Object value : dr.values()) {
//            if (value != null && !value.toString().trim().isEmpty()) {
//                return false;
//            }
//        }
//        return true;
//    }


    // ========================================================

    // 在发起导入流程之前需要先进行校验
    // public static String Flow019_ForBatch(ProblemTZ en ,int i) {
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort1"))&& DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort1")) && DataType.IsNullOrEmpty(dr.get("SQL_WTSort2"))&& DataType.IsNullOrEmpty(dr.get("SQL_WTSort3"))&& DataType.IsNullOrEmpty(dr.get("ShenHeLeiXing"))&& DataType.IsNullOrEmpty(dr.get("WenTiYanZhongDus"))&& DataType.IsNullOrEmpty(dr.get("WenTiYanZhongDu"))&& DataType.IsNullOrEmpty(dr.get("ShiFouZhiXingWenTi"))&& DataType.IsNullOrEmpty(dr.get("WenTiGenJinFuZeRen"))&& DataType.IsNullOrEmpty(dr.get("StrZeRenBuMen"))&& DataType.IsNullOrEmpty(dr.get("ShiFouXieTongPingShe"))&& DataType.IsNullOrEmpty(dr.get("WenTiFenXiJieZhiRiQi"))&& DataType.IsNullOrEmpty(dr.get("ZhengJuShangChuanJie"))) {
    //// return en.GetValStrByKey("ProblemID")+"缺少必填字段";
    //// }
    //// String[] missingFields =new String[100] ;
    //// if (DataType.IsNullOrEmpty(en.GetValStrByKey("ShenHeLeiXing")))
    //// missingFields[i]=("审批类型,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiYanZhongDus")))
    //// missingFields[i]=("问题严重度,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiYanZhongDu")))
    //// missingFields[i]=("级别度,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("ShenHeLeiXing")))
    //// missingFields[i]=("关联任务,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort1")))
    //// missingFields[i]=("1级分类,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort2")))
    //// missingFields[i]=("2级分类,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("SQL_WTSort3")))
    //// missingFields[i]=("3级分类',");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("ShiFouZhiXingWenTi")))
    //// missingFields[i]=("是否执行问题,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiGenJinFuZeRen")))
    //// missingFields[i]=("问题跟进负责人,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("StrZeRenBuMen")))
    //// missingFields[i]=("责任部门,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("ShiFouXieTongPingShe")))
    //// missingFields[i]=("是否协同评审,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("WenTiFenXiJieZhiRiQi")))
    //// missingFields[i]=("问题分析截至日期,");
    //// if(DataType.IsNullOrEmpty(en.GetValStrByKey("ZhengJuShangChuanJie")))
    //// missingFields[i]=("证据上传截止日期,");
    ////
    //// return missingFields.length > 0 ? missingFields : "";
    // }

    /*外审日程与内审日程通知操作一样；
     *日程页面中的发送通知按钮操作：新增以及导入后，选择的行发送邮件给  日程中的  迎审人员以及审核员（组织内）。协同迎审  作为抄送人员。
     *日程如果有变更，再执行一下上面发送邮件的操作。
     */
    public String richengSendMessage() throws Exception {
        String subject;
        String bodyMessage = "";
        String startTime = "";
        String endTime = "";
        String location = "";
        List<String> emailTolist = new ArrayList<>();
        List<String> optionalEmailTo = new ArrayList<>();
        List<String> ccemailTolist = new ArrayList<>();
        String ids = this.GetRequestVal("IDs");

        String[] selectIds = ids.split(",");

        for (String selectid : selectIds) {
            TaskRiCheng riCheng = new TaskRiCheng(selectid);
            riCheng.Retrieve();

            Task task = new Task();
            task.Retrieve("TaskID",riCheng.GetValStringByKey("TaskID"));
            int neiWaiShen = task.GetValIntByKey("NeiWaiBuLX");
            String rdtTask = task.GetValStringByKey("RDT");//客户

            String customerT = task.GetValStringByKey("CustomerT");//客户
            int shenHeLeiXing = task.GetValIntByKey("ShenHeLeiXing");//审核类型
            String shenHeTypeText = shenHeLeiXing == 0 ? "过程内审" : shenHeLeiXing == 1 ? "体系内审" : shenHeLeiXing == 2 ? "三方审核" : shenHeLeiXing == 3 ? "潜在供方审核" : shenHeLeiXing == 4 ? "年度供方审核" : shenHeLeiXing == 5 ? "飞行检查" :  shenHeLeiXing == 6 ? "体系审核" : "未知类型";
            // DBAccess.RunSQLReturnStringIsNull("SELECT CASE WHEN ShenHeLeiXing = 0 THEN '过程审核' WHEN ShenHeLeiXing = 1 THEN '体系审核' WHEN ShenHeLeiXing= 2 THEN '三方审核' WHEN ShenHeLeiXing = 3 THEN '潜在供方审核' WHEN ShenHeLeiXing = 4 THEN '年度供方审核' WHEN ShenHeLeiXing = 5 THEN '飞行检查' END ShenHeLeiXing FROM qms_task WHERE MyPK ='"+taskID+"'"
            String product = task.GetValStringByKey("Product");//产品机型

            //日期、时间从、时间至
            String scheDT = riCheng.GetValStringByKey("ScheDT");
            String scheDTFrom = riCheng.GetValStringByKey("ScheDTFrom");
            String scheDTTo = riCheng.GetValStringByKey("ScheDTTo");

            String scheAddr = riCheng.GetValStringByKey("ScheAddr");
            String stanTiaokuan = riCheng.GetValStringByKey("StanTiaokuan");
            String checkNoteComm = riCheng.GetValStringByKey("CheckNoteComm");
            String checkDept = riCheng.GetValStringByKey("CheckDeptT");

            //迎审人员
            String auditEmp = riCheng.GetValStringByKey("AuditEmpT");
            String auditEmpNo = riCheng.GetValStringByKey("AuditEmp");
            //审核员（组织内）
            String checkEmp = riCheng.GetValStringByKey("CheckEmpT");
            String checkEmpNo = riCheng.GetValStringByKey("CheckEmp");
            //协同迎审
            String jointAuditEmp = riCheng.GetValStringByKey("JointAuditEmpT");
            String jointAuditEmpNo = riCheng.GetValStringByKey("JointAuditEmp");

            String checkEmpOutOrg = riCheng.GetValStringByKey("CheckEmpOutOrg");
            String auditProcess = riCheng.GetValStringByKey("AuditProcess");
            String processMetrics = riCheng.GetValStringByKey("ProcessMetrics");
            String specialRequire = riCheng.GetValStringByKey("SpecialRequire");

            // 发送邮件给  日程中的  迎审人员以及审核员（组织内）。协同迎审  作为抄送人员
            subject = (neiWaiShen == 0) ? (rdtTask.substring(5,7) + "月" + shenHeTypeText ) : (customerT +  shenHeTypeText +  product);
            bodyMessage = "<p>Dear All:</p>"
                    + "<p>此邮件为审核任务日程安排。</p>"
                    + "<p><strong>要求：</strong></p>"
                    + "<ol>"
                    + "<li>请按照迎审人员的要求参与迎审</li>"
                    + "<li>同时请各部门协调员转发给相关迎审人员</li>"
                    + "<li style='color: red;'>系统邮件请无需回复“接受”、“暂定“或”“拒绝”，如有时间冲突，请直接联系经营质量相关同事</li>"
                    + "</ol>"
                    + "<p>如果计划时间有变动，我们会提前通知大家，谢谢！</p>"
                    + "<br/>"
                    + "<table border='1' cellpadding='5' cellspacing='0' style='border-collapse: collapse;'>"
                    + "<tr><th>日期</th><th>时间从</th><th>时间至</th><th>地点</th>";
            if (!DataType.IsNullOrEmpty(stanTiaokuan))
                bodyMessage += "<th>标准条款</th>";
            if (!DataType.IsNullOrEmpty(checkNoteComm))
                bodyMessage += "<th>审核内容概述</th>";
            bodyMessage += "<th>迎审部门</th>";
            if (!DataType.IsNullOrEmpty(auditEmp))
                bodyMessage += "<th>迎审人员</th>";
            if (!DataType.IsNullOrEmpty(jointAuditEmp))
                bodyMessage += "<th>抄送人员</th>";
            if (!DataType.IsNullOrEmpty(checkEmp))
                bodyMessage += "<th>审核员（组织内）</th>";
            bodyMessage += 	"<th>审核员（组织外）</th>";
            if (!DataType.IsNullOrEmpty(auditProcess))
                bodyMessage += "<th>审核过程</th>";
            if (!DataType.IsNullOrEmpty(processMetrics))
                bodyMessage += "<th>过程指标</th>";
            if (!DataType.IsNullOrEmpty(specialRequire))
                bodyMessage += "<th>被审核顾客特殊要求</th>";
            bodyMessage +="</tr>";
            bodyMessage += "<tr><td>"+scheDT+"</td><td>"+scheDTFrom+"</td><td>"+scheDTTo+"</td><td>"+scheAddr+"</td>" ;

            if (!DataType.IsNullOrEmpty(stanTiaokuan))
                bodyMessage += "<td>"+stanTiaokuan+"</td>";
            if (!DataType.IsNullOrEmpty(checkNoteComm))
                bodyMessage += "<td>"+checkNoteComm+"</td>";
            bodyMessage += "<td>" + checkDept+"</td>";
            if (!DataType.IsNullOrEmpty(auditEmp))
                bodyMessage += "<td>"+ auditEmp+"</td>";
            if (!DataType.IsNullOrEmpty(jointAuditEmp))
                bodyMessage += "<td>"+ jointAuditEmp+"</td>";
            if (!DataType.IsNullOrEmpty(checkEmp))
                bodyMessage += "<td>"+ checkEmp+"</td>";
            bodyMessage += "<td>"+ checkEmpOutOrg+"</td>";
            if (!DataType.IsNullOrEmpty(auditProcess))
                bodyMessage += "<td>"+ auditProcess+"</td>";
            if (!DataType.IsNullOrEmpty(processMetrics))
                bodyMessage += "<td>"+ processMetrics+"</td>";
            if (!DataType.IsNullOrEmpty(specialRequire))
                bodyMessage += "<td>"+ specialRequire+"</td>";
            bodyMessage += "</tr></table>";

            startTime=scheDT+" "+scheDTFrom+":00";
            endTime=scheDT+" "+ scheDTTo+":00";
            location=scheAddr;

            if (!DataType.IsNullOrEmpty(auditEmpNo)) {
                String[] todoemps = auditEmpNo.split(",");
                for (String empNoName : todoemps) {
                    Emp emp = new Emp(empNoName);
                    emp.Retrieve();
                    emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                    //String ssoUlr = SignUtill.getSSOUrlEn(SystemConfig.getHostURL(), "TS.QMS.Plan.Task",emp.getNo(),task.GetValStringByKey("MyPK") );
                    //bodyMessage += "\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
                }
            }
           // emailTolist = new ArrayList<>();
            if (!DataType.IsNullOrEmpty(checkEmpNo)) {
                String[] checktodoemps = checkEmpNo.split(",");
                for (String empNoName : checktodoemps) {
                    Emp emp = new Emp(empNoName);
                    emp.Retrieve();
                    emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                   // String ssoUlr = SignUtill.getSSOUrlEn(SystemConfig.getHostURL(), "TS.QMS.Plan.Task",emp.getNo(),task.GetValStringByKey("MyPK") );

                    //送邮件且同时发送日历
                   // sendMailCan(subject, bodyMessage+"\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >", location, startTime, endTime, emailTolist);
                }
            }


            if (!DataType.IsNullOrEmpty(jointAuditEmpNo)) {
                //协同迎审  作为抄送人员
                String[] jointAuditEmps = jointAuditEmpNo.split(",");
                for (String empNoName : jointAuditEmps) {
                    Emp emp = new Emp(empNoName);
                    emp.Retrieve();
                    ccemailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                    optionalEmailTo.add(emp.getEmail());
                    // String ssoUlr = SignUtill.getSSOUrlEn(SystemConfig.getHostURL(), "TS.QMS.Plan.Task", emp.getNo(), task.GetValStringByKey("MyPK"));
                    // bodyMessage += "\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
//                    //抄送邮件
//                    sendCCMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
//                    //发送日历
//                    sendCalendar(subject, bodyMessage, location, startTime, endTime, emailTolist);
                }
            }
            //发送邮件且同时发送日历
            sendMailCan(subject, bodyMessage, location, startTime, endTime, emailTolist,optionalEmailTo,ccemailTolist);
        }

        return "发送成功";
    }

    /*
     *16管理评审流程判断是否到达子线程，如果到达返回子线程信息
     */
    public String isSubFlowGlps() {
        DataTable dt = null;
        try {
            //主干流程WorkID
            String workid = this.GetRequestVal("IDs");

            //根据主干流程WorkID，根据FID=主流程ID  而且   人员 =当前人员  加 节点ID=1607   获取1607中的WorkID ，如果存在则已经到了子线程节点
            String sql = "SELECT OID ,FID  FROM nd1607 WHERE FID =" + workid + " AND Rec = '" + WebUser.getNo() + "'";
            dt = DBAccess.RunSQLReturnTable(sql);
        } catch (Exception e) {
            Log.DebugWriteError("Handler_QMS中isSubFlowGlps方法：" + e.getMessage());

        }
        return Json.ToJson(dt);
    }

    /*
     *根据WorkID获取流程的所有参与人
     */
    public String getEmps() throws Exception {

        DataTable dt = null;
        try {
            String workid = this.GetRequestVal("WorkID");
            GenerWorkFlow generWorkFlow = new GenerWorkFlow(workid);
            return generWorkFlow.getEmps();
        } catch (Exception ex) {
            Log.DebugWriteError("Handler_QMS中getEmps方法：" + ex.getMessage());
            throw ex;
        }
    }

    /*
     * 日程导出
     * */
    public String richengExport() throws Exception {

        String savePath = "";
        try {
            String taskId = this.GetRequestVal("TaskID");

            String sql = "SELECT * FROM qms_taskricheng WHERE TaskID = '" + taskId + "'";

            DataTable dt = DBAccess.RunSQLReturnTable(sql);

            XSSFWorkbook xssfWorkbook = null;
            FileInputStream file = new FileInputStream(SystemConfig.getPathOfDataUser() + "/TempleteOfImp/Qms/ExportRiChengTemplate.xlsx");

            xssfWorkbook = new XSSFWorkbook(file);
            file.close();

            XSSFSheet sheetRC = xssfWorkbook.getSheet("日程");

            int rowI = 1;
            for (DataRow dr : dt.Rows) {
                int cellNum = 0;
                XSSFRow xssfRow = sheetRC.createRow(rowI);
                String scheDT = String.valueOf(dr.getValue("ScheDT"));

                Cell cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(scheDT);

                String scheDTFrom = String.valueOf(dr.getValue("ScheDTFrom"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(scheDTFrom);

                String scheDTTo = String.valueOf(dr.getValue("ScheDTTo"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(scheDTTo);

                String scheAddr = String.valueOf(dr.getValue("ScheAddr"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(scheAddr);

                String stanTiaokuan = String.valueOf(dr.getValue("StanTiaokuan"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(stanTiaokuan);

                String checkNoteComm = String.valueOf(dr.getValue("CheckNoteComm"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(checkNoteComm);

                String checkDept = String.valueOf(dr.getValue("CheckDeptT"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(checkDept);

                String auditEmp = String.valueOf(dr.getValue("AuditEmpT"));
                if (auditEmp != null && auditEmp.endsWith(",")) {
                    auditEmp = auditEmp.substring(0, auditEmp.length() - 1);
                }
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(auditEmp);

                String jointAuditEmp = String.valueOf(dr.getValue("JointAuditEmpT"));
                if (jointAuditEmp != null && jointAuditEmp.endsWith(",")) {
                    jointAuditEmp = jointAuditEmp.substring(0, jointAuditEmp.length() - 1);
                }
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(jointAuditEmp);

                String checkEmp = String.valueOf(dr.getValue("CheckEmpT"));
                if (checkEmp != null && checkEmp.endsWith(",")) {
                    checkEmp = checkEmp.substring(0, checkEmp.length() - 1);
                }
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(checkEmp);

                String checkEmpOutOrg = String.valueOf(dr.getValue("CheckEmpOutOrg"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(checkEmpOutOrg);

                String auditProcess = String.valueOf(dr.getValue("AuditProcess"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(auditProcess);

                String processMetrics = String.valueOf(dr.getValue("ProcessMetrics"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(processMetrics);

                String specialRequire = String.valueOf(dr.getValue("SpecialRequire"));
                cell = xssfRow.createCell(cellNum++);
                cell.setCellValue(specialRequire);

                rowI++;
            }

            String fileName = "ExportRiCheng_" + new Date().getTime() + ".xlsx";
            savePath = SystemConfig.getPathOfDataUser() + "Temp/" + fileName;
            FileOutputStream saveFile = new FileOutputStream(savePath);
            //FileStream saveFile = new FileStream(savePath, FileMode.CreateNew, FileAccess.Write);
            xssfWorkbook.write(saveFile);
            saveFile.close();
            //HttpHandlerGlo.DownloadFile(savePath, fileName);
        } catch (Exception ex) {
            throw ex;
        }
        return savePath;
    }

    /*
     * 问题导出
     * */
    public String problemTZExport() throws Exception {

        String savePath = "";
//        String exportPath = "";
        try {
            String IDs = this.GetRequestVal("IDs");
            //ids为空的话，返回所有数据
            if (IDs == null || IDs.equals("")) {
                String sql = "SELECT * FROM QMS_ProblemTZ";

                DataTable dt = DBAccess.RunSQLReturnTable(sql);

                XSSFWorkbook xssfWorkbook = null;
                FileInputStream file = new FileInputStream(SystemConfig.getPathOfDataUser() + "/TempleteOfImp/Qms/ExportProblem.xlsx");

                xssfWorkbook = new XSSFWorkbook(file);
                file.close();

                XSSFSheet sheetRC = xssfWorkbook.getSheet("问题");

                int rowI = 1;
                for (DataRow dr : dt.Rows) {
                    int cellNum = 0;
                    XSSFRow xssfRow = sheetRC.createRow(rowI);
                    //问题编号
                    String problemID = String.valueOf(dr.getValue("ProblemID"));
                    Cell cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(problemID);
                    //当前节点
                    String nodeName = String.valueOf(dr.getValue("NodeName"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(nodeName);
                    //问题描述
                    String wenTiMiaoShu = String.valueOf(dr.getValue("WenTiMiaoShu"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenTiMiaoShu);
                    //责任部门
                    String strZeRenBuMenT = String.valueOf(dr.getValue("StrZeRenBuMenT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(strZeRenBuMenT);
                    //责任人
                    String zeRenRenT = String.valueOf(dr.getValue("ZeRenRenT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(zeRenRenT);
                    //纠正
                    String jiuZheng = String.valueOf(dr.getValue("JiuZheng"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiuZheng);

                    //根因原因结果
                    String genBenYuanYinJieGuo = String.valueOf(dr.getValue("GenBenYuanYinJieGuo"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(genBenYuanYinJieGuo);

                    //纠正措施
                    String jiuZhengCuoShiYuFang = String.valueOf(dr.getValue("JiuZhengCuoShiYuFang"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiuZhengCuoShiYuFang);

                    //措施完成日期
                    String jiHuaWanChengShiJian = String.valueOf(dr.getValue("JiHuaWanChengShiJian"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiHuaWanChengShiJian);

                    //当前处理人
                    String nodeWho = String.valueOf(dr.getValue("NodeWho"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(nodeWho);

                    //问题跟进负责人
                    String wenTiGenJinFuZeRenT = String.valueOf(dr.getValue("WenTiGenJinFuZeRenT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenTiGenJinFuZeRenT);

                    //关联任务
                    String guanLianRenWuT = String.valueOf(dr.getValue("GuanLianRenWuT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(guanLianRenWuT);

                    //审核类型
                    String shenHeLeiXing = String.valueOf(dr.getValue("ShenHeLeiXing"));
                    cell = xssfRow.createCell(cellNum++);
                    String shenHeLeiXingText;
                    switch (shenHeLeiXing) {
                        case "-1":
                            shenHeLeiXingText = "";
                            break;
                        case "0":
                            shenHeLeiXingText = "过程内审";
                            break;
                        case "1":
                            shenHeLeiXingText = "体系内审";
                            break;
                        case "2":
                            shenHeLeiXingText = "三方审核";
                            break;
                        case "3":
                            shenHeLeiXingText = "潜供方审核";
                            break;
                        case "4":
                            shenHeLeiXingText = "年度供方审核";
                            break;
                        case "5":
                            shenHeLeiXingText = "飞行检查";
                            break;
                        default:
                            shenHeLeiXingText = "体系审核";
                            break;
                    }
                    cell.setCellValue(shenHeLeiXingText);

                    //问题严重度
                    String wenTiYanZhongDus = String.valueOf(dr.getValue("WenTiYanZhongDus"));
                    cell = xssfRow.createCell(cellNum++);
                    String wenTiYanZhongDusText = "";
                    switch (wenTiYanZhongDus) {
                        case "-1":
                            wenTiYanZhongDusText = "";
                            break;
                        case "0":
                            wenTiYanZhongDusText = "严重不符合项";
                            break;
                        case "2":
                            wenTiYanZhongDusText = "一般不符合项";
                            break;
                        case "3":
                            wenTiYanZhongDusText = "建议改进项";
                            break;
                        case "4":
                            wenTiYanZhongDusText = "0分项";
                            break;
                        case "5":
                            wenTiYanZhongDusText = "4分项";
                            break;
                        case "6":
                            wenTiYanZhongDusText = "6分项";
                            break;
                        default:
                            wenTiYanZhongDusText = "8分项";
                            break;
                    }
                    cell.setCellValue(wenTiYanZhongDusText);

                    //重复状态
                    String repeateSta = String.valueOf(dr.getValue("RepeateSta"));
                    cell = xssfRow.createCell(cellNum++);
                    String repeateStaText;
                    switch (repeateSta) {
                        case "-1":
                            repeateStaText = "";
                            break;
                        case "0":
                            repeateStaText = "否";
                            break;
                        default:
                            repeateStaText = "是";
                            break;
                    }
                    cell.setCellValue(repeateStaText);

                    //是否执行问题
                    String shiFouZhiXingWenTi = String.valueOf(dr.getValue("ShiFouZhiXingWenTi"));
                    cell = xssfRow.createCell(cellNum++);
                    String shiFouZhiXingWenTiText;
                    switch (shiFouZhiXingWenTi) {
                        case "-1":
                            shiFouZhiXingWenTiText = "";
                            break;
                        case "0":
                            shiFouZhiXingWenTiText = "否";
                            break;
                        default:
                            shiFouZhiXingWenTiText = "是";
                            break;
                    }
                    cell.setCellValue(shiFouZhiXingWenTiText);
                        //关联重复
                        String repetitionID = String.valueOf(dr.getValue("RepetitionID"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(repetitionID);

                        //1级分类
                        String sqlWTSort1T = String.valueOf(dr.getValue("SQL_WTSort1T"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(sqlWTSort1T);

                        //2级分类
                        String sqlWTSort2T = String.valueOf(dr.getValue("SQL_WTSort2T"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(sqlWTSort2T);

                        //3级分类
                        String sqlWTSort3T = String.valueOf(dr.getValue("SQL_WTSort3T"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(sqlWTSort3T);

                        //级别
                        String wenTiYanZhongDu = String.valueOf(dr.getValue("WenTiYanZhongDu"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(wenTiYanZhongDu);

                        //校验状态
                        String yanZhengSta = String.valueOf(dr.getValue("YanZhengSta"));
                        cell = xssfRow.createCell(cellNum++);
                        String yanZhengStaText;
                        switch (yanZhengSta) {
                            case "-1":
                                yanZhengStaText = "";
                                break;
                            case "0":
                                yanZhengStaText = "未校验";
                                break;
                            default:
                                yanZhengStaText = "已校验";
                                break;
                        }

                        cell.setCellValue(yanZhengStaText);

                        //是否记为一次整改合格数
                        String shiFouJiWeiYiCiZheng = String.valueOf(dr.getValue("ShiFouJiWeiYiCiZheng"));
                        cell = xssfRow.createCell(cellNum++);
                        String shiFouJiWeiYiCiZhengText;
                        switch (shiFouJiWeiYiCiZheng) {
                            case "-1":
                                shiFouJiWeiYiCiZhengText = "";
                                break;
                            case "0":
                                shiFouJiWeiYiCiZhengText = "否";
                                break;
                            default:
                                shiFouJiWeiYiCiZhengText = "是";
                                break;
                        }
                        cell.setCellValue(shiFouJiWeiYiCiZhengText);

                        //问题分析截至日期
                        String wenTiFenXiJieZhiRiQi = String.valueOf(dr.getValue("WenTiFenXiJieZhiRiQi"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(wenTiFenXiJieZhiRiQi);

                        //证据上传截止日期
                        String zhengJuShangChuanJie = String.valueOf(dr.getValue("ZhengJuShangChuanJie"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(zhengJuShangChuanJie);

                        //是否协同评审
                        String shiFouXieTongPingShe = String.valueOf(dr.getValue("ShiFouXieTongPingShe"));
                        cell = xssfRow.createCell(cellNum++);
                        String shiFouXieTongPingSheText;
                        switch (shiFouXieTongPingShe) {
                            case "-1":
                                shiFouXieTongPingSheText = "";
                                break;
                            case "0":
                                shiFouXieTongPingSheText = "否";
                                break;
                            default:
                                shiFouXieTongPingSheText = "是";
                                break;
                        }
                        cell.setCellValue(shiFouXieTongPingSheText);

                        //是否横展
                        String shiFouHengZhan = String.valueOf(dr.getValue("ShiFouHengZhan"));
                        cell = xssfRow.createCell(cellNum++);
                        String shiFouHengZhanText;
                        switch (shiFouHengZhan) {
                            case "-1":
                                shiFouHengZhanText = "";
                                break;
                            case "0":
                                shiFouHengZhanText = "否";
                                break;
                            default:
                                shiFouHengZhanText = "是";
                                break;
                        }
                        cell.setCellValue(shiFouHengZhanText);

                        //问题横展
                        String wenTiHengZhan = String.valueOf(dr.getValue("WenTiHengZhan"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(wenTiHengZhan);

                        //横展完成日期
                        String jiHuaWanChengRiQi2 = String.valueOf(dr.getValue("JiHuaWanChengRiQi2"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(jiHuaWanChengRiQi2);

                        //文本编号
                        String wenJianBianHaoT = String.valueOf(dr.getValue("WenJianBianHaoT"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(wenJianBianHaoT);

                        //文件名称
                        String wenJianMingCheng = String.valueOf(dr.getValue("WenJianMingCheng"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(wenJianMingCheng);

                        //版本号
                        String banBenHao = String.valueOf(dr.getValue("BanBenHao"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(banBenHao);

                        //分类路径
                        String fenLeiLuJing = String.valueOf(dr.getValue("FenLeiLuJing"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(fenLeiLuJing);

                        //流程状态
                        String liuChengZhuangTai = String.valueOf(dr.getValue("LiuChengZhuangTai"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(liuChengZhuangTai);

                        //流程状态
//                        String caoZuoYuan2T = String.valueOf(dr.getValue("CaoZuoYuan2T"));
//                        cell = xssfRow.createCell(cellNum++);
//                        cell.setCellValue(caoZuoYuan2T);

                        //创建日期
                        String rdt = String.valueOf(dr.getValue("RDT"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(rdt);

                        //纠正完成日期
                        String jiHuaWanChengRiQi = String.valueOf(dr.getValue("JiHuaWanChengRiQi"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(jiHuaWanChengRiQi);

                        //创建人姓名
                        String recName = String.valueOf(dr.getValue("RecName"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(recName);

                        //原因分析提交时间
                        String yuanYinFenXiTiJiaoSh = String.valueOf(dr.getValue("YuanYinFenXiTiJiaoSh"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(yuanYinFenXiTiJiaoSh);

                        //是否按时关闭
                        String shiFouAnShiGuanBi = String.valueOf(dr.getValue("ShiFouAnShiGuanBi"));
                        cell = xssfRow.createCell(cellNum++);
                        String shiFouAnShiGuanBiText;
                        switch (shiFouAnShiGuanBi) {
                            case "-1":
                                shiFouAnShiGuanBiText = "";
                                break;
                            case "0":
                                shiFouAnShiGuanBiText = "否";
                                break;
                            default:
                                shiFouAnShiGuanBiText = "是";
                                break;
                        }

                        cell.setCellValue(shiFouAnShiGuanBiText);

                        //证据上传时间
                        String zhengJuShangChuanShi = String.valueOf(dr.getValue("ZhengJuShangChuanShi"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(zhengJuShangChuanShi);

                        //5why
                        String fiveWhy = String.valueOf(dr.getValue("FiveWhy"));
                        cell = xssfRow.createCell(cellNum++);
                        cell.setCellValue(fiveWhy);

                        rowI++;
                    }

                    String fileName = "ExportProblem_" + new Date().getTime() + ".xlsx";
                    savePath = SystemConfig.getPathOfDataUser() + "Temp/" + fileName;
                    FileOutputStream saveFile = new FileOutputStream(savePath);
                    //FileStream saveFile = new FileStream(savePath, FileMode.CreateNew, FileAccess.Write);
                    xssfWorkbook.write(saveFile);
                    saveFile.close();
//                    exportPath = "DataUser" + File.separator+"Temp" + File.separator+ fileName;
                } else{
                // 指定行导出，前台传过来的IDs，是用逗号分隔的
                String[] idArray = IDs.split(",");

                // 构建SQL查询条件，防止SQL注入
                StringBuilder whereClause = new StringBuilder();
                for (int i = 0; i < idArray.length; i++) {
                    if (i > 0) {
                        whereClause.append(",");
                    }
                    whereClause.append("'").append(idArray[i].trim()).append("'");
                }

                String sql = "SELECT * FROM QMS_ProblemTZ WHERE MyPK IN (" + whereClause.toString() + ")";
                DataTable dt = DBAccess.RunSQLReturnTable(sql);

                if (dt.Rows.size() == 0) {
                    throw new RuntimeException("未找到对应的数据");
                }

                // 使用相同的模板
                XSSFWorkbook xssfWorkbook = null;
                FileInputStream file = new FileInputStream(SystemConfig.getPathOfDataUser() + "/TempleteOfImp/Qms/ExportProblem.xlsx");
                xssfWorkbook = new XSSFWorkbook(file);
                file.close();

                XSSFSheet sheetRC = xssfWorkbook.getSheet("问题");

                int rowI = 1;
                for (DataRow dr : dt.Rows) {
                    int cellNum = 0;
                    XSSFRow xssfRow = sheetRC.createRow(rowI);

                    // 问题编号
                    String problemID = String.valueOf(dr.getValue("ProblemID"));
                    Cell cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(problemID);

                    // 当前节点
                    String nodeName = String.valueOf(dr.getValue("NodeName"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(nodeName);

                    // 问题描述
                    String wenTiMiaoShu = String.valueOf(dr.getValue("WenTiMiaoShu"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenTiMiaoShu);

                    // 责任部门
                    String strZeRenBuMenT = String.valueOf(dr.getValue("StrZeRenBuMenT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(strZeRenBuMenT);

                    // 责任人
                    String zeRenRenT = String.valueOf(dr.getValue("ZeRenRenT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(zeRenRenT);

                    // 纠正
                    String jiuZheng = String.valueOf(dr.getValue("JiuZheng"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiuZheng);

                    // 根因原因结果
                    String genBenYuanYinJieGuo = String.valueOf(dr.getValue("GenBenYuanYinJieGuo"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(genBenYuanYinJieGuo);

                    // 纠正措施
                    String jiuZhengCuoShiYuFang = String.valueOf(dr.getValue("JiuZhengCuoShiYuFang"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiuZhengCuoShiYuFang);

                    // 措施完成日期
                    String jiHuaWanChengShiJian = String.valueOf(dr.getValue("JiHuaWanChengShiJian"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiHuaWanChengShiJian);

                    // 当前处理人
                    String nodeWho = String.valueOf(dr.getValue("NodeWho"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(nodeWho);

                    // 问题跟进负责人
                    String wenTiGenJinFuZeRenT = String.valueOf(dr.getValue("WenTiGenJinFuZeRenT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenTiGenJinFuZeRenT);

                    // 关联任务
                    String guanLianRenWuT = String.valueOf(dr.getValue("GuanLianRenWuT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(guanLianRenWuT);

                    // 审核类型
                    String shenHeLeiXing = String.valueOf(dr.getValue("ShenHeLeiXing"));
                    cell = xssfRow.createCell(cellNum++);
                    String shenHeLeiXingText;
                    switch (shenHeLeiXing) {
                        case "-1":
                            shenHeLeiXingText = "";
                            break;
                        case "0":
                            shenHeLeiXingText = "过程内审";
                            break;
                        case "1":
                            shenHeLeiXingText = "体系内审";
                            break;
                        case "2":
                            shenHeLeiXingText = "三方审核";
                            break;
                        case "3":
                            shenHeLeiXingText = "潜供方审核";
                            break;
                        case "4":
                            shenHeLeiXingText = "年度供方审核";
                            break;
                        case "5":
                            shenHeLeiXingText = "飞行检查";
                            break;
                        default:
                            shenHeLeiXingText = "体系审核";
                            break;
                    }
                    cell.setCellValue(shenHeLeiXingText);

                    // 问题严重度
                    String wenTiYanZhongDus = String.valueOf(dr.getValue("WenTiYanZhongDus"));
                    cell = xssfRow.createCell(cellNum++);
                    String wenTiYanZhongDusText = "";
                    switch (wenTiYanZhongDus) {
                        case "-1":
                            wenTiYanZhongDusText = "";
                            break;
                        case "0":
                            wenTiYanZhongDusText = "严重不符合项";
                            break;
                        case "2":
                            wenTiYanZhongDusText = "一般不符合项";
                            break;
                        case "3":
                            wenTiYanZhongDusText = "建议改进项";
                            break;
                        case "4":
                            wenTiYanZhongDusText = "0分项";
                            break;
                        case "5":
                            wenTiYanZhongDusText = "4分项";
                            break;
                        case "6":
                            wenTiYanZhongDusText = "6分项";
                            break;
                        default:
                            wenTiYanZhongDusText = "8分项";
                            break;
                    }
                    cell.setCellValue(wenTiYanZhongDusText);

                    // 重复状态
                    String repeateSta = String.valueOf(dr.getValue("RepeateSta"));
                    cell = xssfRow.createCell(cellNum++);
                    String repeateStaText;
                    switch (repeateSta) {
                        case "-1":
                            repeateStaText = "";
                            break;
                        case "0":
                            repeateStaText = "否";
                            break;
                        default:
                            repeateStaText = "是";
                            break;
                    }
                    cell.setCellValue(repeateStaText);

                    // 是否执行问题
                    String shiFouZhiXingWenTi = String.valueOf(dr.getValue("ShiFouZhiXingWenTi"));
                    cell = xssfRow.createCell(cellNum++);
                    String shiFouZhiXingWenTiText;
                    switch (shiFouZhiXingWenTi) {
                        case "-1":
                            shiFouZhiXingWenTiText = "";
                            break;
                        case "0":
                            shiFouZhiXingWenTiText = "否";
                            break;
                        default:
                            shiFouZhiXingWenTiText = "是";
                            break;
                    }
                    cell.setCellValue(shiFouZhiXingWenTiText);

                    // 关联重复
                    String repetitionID = String.valueOf(dr.getValue("RepetitionID"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(repetitionID);

                    // 条款号
                    String tiaoKuanHao = String.valueOf(dr.getValue("TiaoKuanHao"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(tiaoKuanHao);

                    // 1级分类
                    String sqlWTSort1T = String.valueOf(dr.getValue("SQL_WTSort1T"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(sqlWTSort1T);

                    // 2级分类
                    String sqlWTSort2T = String.valueOf(dr.getValue("SQL_WTSort2T"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(sqlWTSort2T);

                    // 3级分类
                    String sqlWTSort3T = String.valueOf(dr.getValue("SQL_WTSort3T"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(sqlWTSort3T);

                    // 级别
                    String wenTiYanZhongDu = String.valueOf(dr.getValue("WenTiYanZhongDu"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenTiYanZhongDu);

                    // 校验状态
                    String yanZhengSta = String.valueOf(dr.getValue("YanZhengSta"));
                    cell = xssfRow.createCell(cellNum++);
                    String yanZhengStaText;
                    switch (yanZhengSta) {
                        case "-1":
                            yanZhengStaText = "";
                            break;
                        case "0":
                            yanZhengStaText = "未校验";
                            break;
                        default:
                            yanZhengStaText = "已校验";
                            break;
                    }
                    cell.setCellValue(yanZhengStaText);

                    // 是否记为一次整改合格数
                    String shiFouJiWeiYiCiZheng = String.valueOf(dr.getValue("ShiFouJiWeiYiCiZheng"));
                    cell = xssfRow.createCell(cellNum++);
                    String shiFouJiWeiYiCiZhengText;
                    switch (shiFouJiWeiYiCiZheng) {
                        case "-1":
                            shiFouJiWeiYiCiZhengText = "";
                            break;
                        case "0":
                            shiFouJiWeiYiCiZhengText = "否";
                            break;
                        default:
                            shiFouJiWeiYiCiZhengText = "是";
                            break;
                    }
                    cell.setCellValue(shiFouJiWeiYiCiZhengText);

                    // 问题分析截至日期
                    String wenTiFenXiJieZhiRiQi = String.valueOf(dr.getValue("WenTiFenXiJieZhiRiQi"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenTiFenXiJieZhiRiQi);

                    // 证据上传截止日期
                    String zhengJuShangChuanJie = String.valueOf(dr.getValue("ZhengJuShangChuanJie"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(zhengJuShangChuanJie);

                    // 是否协同评审
                    String shiFouXieTongPingShe = String.valueOf(dr.getValue("ShiFouXieTongPingShe"));
                    cell = xssfRow.createCell(cellNum++);
                    String shiFouXieTongPingSheText;
                    switch (shiFouXieTongPingShe) {
                        case "-1":
                            shiFouXieTongPingSheText = "";
                            break;
                        case "0":
                            shiFouXieTongPingSheText = "否";
                            break;
                        default:
                            shiFouXieTongPingSheText = "是";
                            break;
                    }
                    cell.setCellValue(shiFouXieTongPingSheText);

                    // 是否横展
                    String shiFouHengZhan = String.valueOf(dr.getValue("ShiFouHengZhan"));
                    cell = xssfRow.createCell(cellNum++);
                    String shiFouHengZhanText;
                    switch (shiFouHengZhan) {
                        case "-1":
                            shiFouHengZhanText = "";
                            break;
                        case "0":
                            shiFouHengZhanText = "否";
                            break;
                        default:
                            shiFouHengZhanText = "是";
                            break;
                    }
                    cell.setCellValue(shiFouHengZhanText);

                    // 问题横展
                    String wenTiHengZhan = String.valueOf(dr.getValue("WenTiHengZhan"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenTiHengZhan);

                    // 横展完成日期
                    String jiHuaWanChengRiQi2 = String.valueOf(dr.getValue("JiHuaWanChengRiQi2"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiHuaWanChengRiQi2);

                    // 文本编号
                    String wenJianBianHaoT = String.valueOf(dr.getValue("WenJianBianHaoT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenJianBianHaoT);

                    // 文件名称
                    String wenJianMingCheng = String.valueOf(dr.getValue("WenJianMingCheng"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(wenJianMingCheng);

                    // 版本号
                    String banBenHao = String.valueOf(dr.getValue("BanBenHao"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(banBenHao);

                    // 分类路径
                    String fenLeiLuJing = String.valueOf(dr.getValue("FenLeiLuJing"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(fenLeiLuJing);

                    // 流程状态
                    String liuChengZhuangTai = String.valueOf(dr.getValue("LiuChengZhuangTai"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(liuChengZhuangTai);

                    // 操作员
                    String caoZuoYuan2T = String.valueOf(dr.getValue("CaoZuoYuan2T"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(caoZuoYuan2T);

                    // 创建日期
                    String rdt = String.valueOf(dr.getValue("RDT"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(rdt);

                    // 纠正完成日期
                    String jiHuaWanChengRiQi = String.valueOf(dr.getValue("JiHuaWanChengRiQi"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(jiHuaWanChengRiQi);

                    // 创建人姓名
                    String recName = String.valueOf(dr.getValue("RecName"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(recName);

                    // 原因分析提交时间
                    String yuanYinFenXiTiJiaoSh = String.valueOf(dr.getValue("YuanYinFenXiTiJiaoSh"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(yuanYinFenXiTiJiaoSh);

                    // 是否按时关闭
                    String shiFouAnShiGuanBi = String.valueOf(dr.getValue("ShiFouAnShiGuanBi"));
                    cell = xssfRow.createCell(cellNum++);
                    String shiFouAnShiGuanBiText;
                    switch (shiFouAnShiGuanBi) {
                        case "-1":
                            shiFouAnShiGuanBiText = "";
                            break;
                        case "0":
                            shiFouAnShiGuanBiText = "否";
                            break;
                        default:
                            shiFouAnShiGuanBiText = "是";
                            break;
                    }
                    cell.setCellValue(shiFouAnShiGuanBiText);

                    // 证据上传时间
                    String zhengJuShangChuanShi = String.valueOf(dr.getValue("ZhengJuShangChuanShi"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(zhengJuShangChuanShi);

                    // 5why
                    String fiveWhy = String.valueOf(dr.getValue("FiveWhy"));
                    cell = xssfRow.createCell(cellNum++);
                    cell.setCellValue(fiveWhy);

                    rowI++;
                }
                // 生成文件名和保存路径
                String fileName = "ExportProblem_" + new Date().getTime() + ".xlsx";
                savePath = SystemConfig.getPathOfDataUser() + "Temp/" + fileName;
                FileOutputStream saveFile = new FileOutputStream(savePath);
                xssfWorkbook.write(saveFile);
                saveFile.close();
//                exportPath = "DataUser" + File.separator+"Temp" + File.separator+ fileName;
            }
                //HttpHandlerGlo.DownloadFile(savePath, fileName);
            } catch(Exception ex){
                throw ex;
            }

              return savePath;
//            return exportPath;
        }
    /*
    * 过程计划查看流程按钮
    * */
    public final String GL_PlanFlow1_Init() throws Exception {
        String workID = this.GetRequestVal("WorkID");

        /// #region 组织表结构.
        DataTable dt = new DataTable();
        dt.Columns.Add("MyPK");
        dt.Columns.Add("FlowNo");
        dt.Columns.Add("FlowEndNode");
        dt.Columns.Add("FlowSort");
        dt.Columns.Add("JiHuaDanHao");
        dt.Columns.Add("NianDu");
        dt.Columns.Add("SQR");
        dt.Columns.Add("SQDept");
        dt.Columns.Add("Btns"); // 按钮.
        /// #endregion 组织表结构.
        try {
            //获取原计划流程的数据
           // GEEntity en = new GEEntity("ND101", );
            GERpt en = new GERpt("ND1Rpt", Long.parseLong(workID));
            DataRow dr = dt.NewRow();
            dr.setValue("MyPK", en.GetValStrByKey("OID"));
            dr.setValue("FlowNo", "001");
            dr.setValue("FlowEndNode", en.GetValStrByKey("FlowEndNode"));
            dr.setValue("FlowSort", "计划流程");
            dr.setValue("JiHuaDanHao", en.GetValStrByKey("JiHuaDanHao"));
            dr.setValue("NianDu", en.GetValStrByKey("NianDu"));
            dr.setValue("SQR", en.GetValStrByKey("SQR"));
            dr.setValue("SQDept", en.GetValStrByKey("SQDept"));
            dr.setValue("Btns", "查看");
            dt.Rows.add(dr);
            //获取变更流程中的数据
            String sql = "SELECT * FROM ND22Rpt WHERE WFState != 0 And YuanWORKID='" + workID + "'";

            DataTable dtBg = DBAccess.RunSQLReturnTable(sql);
            for (DataRow drBg : dtBg.Rows) {
                DataRow dr2 = dt.NewRow();
                dr2.setValue("MyPK", drBg.getValue("OID"));
                dr2.setValue("FlowNo", "022");
                dr2.setValue("FlowEndNode", drBg.getValue("FlowEndNode"));
                dr2.setValue("FlowSort", "计划变更流程");
                dr2.setValue("JiHuaDanHao", drBg.getValue("JiHuaDanHao"));
                dr2.setValue("NianDu", drBg.getValue("NianDu"));
                dr2.setValue("SQR", drBg.getValue("SQR"));
                dr2.setValue("SQDept", drBg.getValue("SQDept"));
                dr2.setValue("Btns", "查看");
                dt.Rows.add(dr2);
            }
        }catch(Exception e){
           Log.DebugWriteError("Handler_QMS中GL_PlanFlow1_Init报错："+e.getMessage());
        }
        return Json.ToJson(dt);
    }
    /*
     * 过程计划查看流程按钮
     * */
    public final String GL_PlanFlow6_Init() throws Exception {
        String workID = this.GetRequestVal("WorkID");

        /// #region 组织表结构.
        DataTable dt = new DataTable();
        dt.Columns.Add("MyPK");
        dt.Columns.Add("FlowNo");
        dt.Columns.Add("FlowEndNode");
        dt.Columns.Add("FlowSort");
        dt.Columns.Add("JiHuaDanHao");
        dt.Columns.Add("NianDu");
        dt.Columns.Add("SQR");
        dt.Columns.Add("SQDept");
        dt.Columns.Add("Btns"); // 按钮.
        /// #endregion 组织表结构.
        try {
            //获取原计划流程的数据
            // GEEntity en = new GEEntity("ND101", );
            GERpt en = new GERpt("ND6Rpt", Long.parseLong(workID));
            DataRow dr = dt.NewRow();
            dr.setValue("MyPK", en.GetValStrByKey("OID"));
            dr.setValue("FlowNo", "006");
            dr.setValue("FlowEndNode", en.GetValStrByKey("FlowEndNode"));
            dr.setValue("FlowSort", "计划流程");
            dr.setValue("JiHuaDanHao", en.GetValStrByKey("JiHuaDanHao"));
            dr.setValue("NianDu", en.GetValStrByKey("NianDu"));
            dr.setValue("SQR", en.GetValStrByKey("SQR"));
            dr.setValue("SQDept", en.GetValStrByKey("SQDept"));
            dr.setValue("Btns", "查看");
            dt.Rows.add(dr);
            //获取变更流程中的数据
            String sql = "SELECT * FROM ND23Rpt WHERE WFState != 0 And YuanWORKID='" + workID + "'";

            DataTable dtBg = DBAccess.RunSQLReturnTable(sql);
            for (DataRow drBg : dtBg.Rows) {
                DataRow dr2 = dt.NewRow();
                dr2.setValue("MyPK", drBg.getValue("OID"));
                dr2.setValue("FlowNo", "023");
                dr2.setValue("FlowEndNode", drBg.getValue("FlowEndNode"));
                dr2.setValue("FlowSort", "计划变更流程");
                dr2.setValue("JiHuaDanHao", drBg.getValue("JiHuaDanHao"));
                dr2.setValue("NianDu", drBg.getValue("NianDu"));
                dr2.setValue("SQR", drBg.getValue("SQR"));
                dr2.setValue("SQDept", drBg.getValue("SQDept"));
                dr2.setValue("Btns", "查看");
                dt.Rows.add(dr2);
            }
        }catch(Exception e){
            Log.DebugWriteError("Handler_QMS中GL_PlanFlow6_Init报错："+e.getMessage());
        }
        return Json.ToJson(dt);
    }

    /*
     * 外审计划查看流程按钮
     * */
    public final String GL_PlanFlowExtAuditPlan_Init() throws Exception {
        String workID = this.GetRequestVal("WorkID");

        /// #region 组织表结构.
        DataTable dt = new DataTable();
        dt.Columns.Add("MyPK");
        dt.Columns.Add("FlowNo");
        dt.Columns.Add("FlowEndNode");
        dt.Columns.Add("FlowSort");
        dt.Columns.Add("JiHuaDanHao");
        dt.Columns.Add("NianDu");
        dt.Columns.Add("SQR");
        dt.Columns.Add("SQDept");
        dt.Columns.Add("Btns"); // 按钮.
        /// #endregion 组织表结构.
        try {
            //获取原计划流程的数据
            GERpt en = new GERpt("ND25Rpt", Long.parseLong(workID));
            DataRow dr = dt.NewRow();
            dr.setValue("MyPK", en.GetValStrByKey("OID"));
            dr.setValue("FlowNo", "025");
            dr.setValue("FlowEndNode", en.GetValStrByKey("FlowEndNode"));
            dr.setValue("FlowSort", "计划流程");
            dr.setValue("JiHuaDanHao", en.GetValStrByKey("JiHuaDanHao"));
            dr.setValue("NianDu", en.GetValStrByKey("NianDu"));
            dr.setValue("SQR", en.GetValStrByKey("SQR"));
            dr.setValue("SQDept", en.GetValStrByKey("SQDept"));
            dr.setValue("Btns", "查看");
            dt.Rows.add(dr);
            //获取变更流程中的数据
            String sql = "SELECT * FROM ND27Rpt WHERE WFState != 0 And YuanWORKID='" + workID + "'";

            DataTable dtBg = DBAccess.RunSQLReturnTable(sql);
            for (DataRow drBg : dtBg.Rows) {
                DataRow dr2 = dt.NewRow();
                dr2.setValue("MyPK", drBg.getValue("OID"));
                dr2.setValue("FlowNo", "027");
                dr2.setValue("FlowEndNode", drBg.getValue("FlowEndNode"));
                dr2.setValue("FlowSort", "计划变更流程");
                dr2.setValue("JiHuaDanHao", drBg.getValue("JiHuaDanHao"));
                dr2.setValue("NianDu", drBg.getValue("NianDu"));
                dr2.setValue("SQR", drBg.getValue("SQR"));
                dr2.setValue("SQDept", drBg.getValue("SQDept"));
                dr2.setValue("Btns", "查看");
                dt.Rows.add(dr2);
            }
        }catch(Exception e){
            Log.DebugWriteError("Handler_QMS中GL_PlanFlow25_Init报错："+e.getMessage());
        }
        return Json.ToJson(dt);
    }
}
