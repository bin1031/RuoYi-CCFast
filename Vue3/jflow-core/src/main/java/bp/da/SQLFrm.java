package bp.da;

import bp.sys.CCBPMRunModel;
import bp.web.WebUser;

import java.util.Hashtable;

public class SQLFrm {
    public SQLFrm() { }

    public static String Gener_Frm(String mark, Hashtable ht )
    {
        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();

        //节点编号。
        if (mark.equals("Frm_NodeFrmList") == true)
        {
            if (bp.difference.SystemConfig.getAppCenterDBType() == DBType.MySQL || bp.difference.SystemConfig.getAppCenterDBType() == DBType.MSSQL)
                return "SELECT CONCAT('ND',NodeID) as No, Name FROM WF_Node WHERE FK_Flow='" + ht.get("FK_Flow") + "'";
            else if (bp.difference.SystemConfig.getAppCenterDBType() == DBType.Oracle)
                return "SELECT CONCAT(\"ND\",NodeID) as No, Name FROM WF_Node WHERE FK_Flow='" + ht.get("FK_Flow") + "'";
            else
                return "SELECT  CONCAT('ND',NodeID) as No, Name FROM WF_Node WHERE FK_Flow='" + ht.get("FK_Flow") + "'";
        }

        //表单列表
        if (mark.equals("Frm_FrmList") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData ";
            else
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo= '" + WebUser.getOrgNo() + "' ";
        }
        //表单树
        if (mark.equals("Frm_FrmTree") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No, Name, ParentNo FROM Sys_FormTree  ";
            else
                return "SELECT No, Name,ParentNo FROM Sys_FormTree WHERE OrgNo= '" + WebUser.getOrgNo() + "' ";
        }
        //表单实体
        if (mark.equals("Frm_FrmEntityNoName") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=5";
            else
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE  EntityType=5 AND OrgNo= '" + WebUser.getOrgNo() + "' ";
        }
        //绑定表单列表
        if (mark.equals("Frm_BindFrmList") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1 or EntityType=1 or EntityType=2 or EntityType=0";
            else
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo='" + WebUser.getOrgNo() + "' AND  (EntityType=1 or EntityType=1 or EntityType=2) ";
        }
        //单据表单列表
        if (mark.equals("Frm_FrmListOfDictBill") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1 OR EntityType=5";
            else
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo='" + WebUser.getOrgNo() + "'  AND (EntityType=1 OR EntityType=5) ";
        }
        //单据引用列表
        if (mark.equals("Frm_FrmListOfBill") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1";
            else
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo='" + WebUser.getOrgNo() + "' AND EntityType=1  ";
        }
        //实体列表
        if (mark.equals("Frm_FrmDictList") == true)
        {
            return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=2 OR EntityType=5";
        }
        //单据表单列表
        if (mark.equals("Frm_FrmListBill") == true)
        {
            return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1";
        }
        //根据EntityType表单列表
        if (mark.equals("Frm_FrmListByEntityType") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType IN (0,1)";
            else
                return "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType IN (0,1) AND OrgNo='" + WebUser.getOrgNo() + "'";
        }
        //数值类型的字段
        if (mark.equals("Frm_MapAttrNumberFields") == true)
        {
            return "SELECT KeyOfEn as No, CONCAT(KeyOfEn,' ',Name) Name FROM Sys_MapAttr WHERE FK_MapData='" + ht.get("Doc") + "' AND UIContralType=0 AND MyDataType IN (2,3,5,8)  AND KeyOfEn NOT IN ('OID','FID')";
        }
        //选择字段
        if (mark.equals("Frm_MapAttrDTFields") == true)
        {
            return "SELECT KeyOfEn as No, CONCAT(KeyOfEn,' ',Name) Name FROM Sys_MapAttr WHERE FK_MapData='" + ht.get("Doc") + "' AND UIContralType=0 AND MyDataType IN (6,7)  AND KeyOfEn NOT IN ('OID','FID')";
        }
        //表单字段
        if (mark.equals("Frm_FrmFields") == true)
        {
            return "SELECT KeyOfEn as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData='" + ht.get("FrmID") + "' AND UIVisible=1 ORDER BY GroupID, Idx";
        }
        //表单分组
        if (mark.equals("Frm_FrmGroups") == true)
        {
            return "SELECT OID as No, Lab as Name  FROM Sys_GroupField WHERE FrmID='" + key + "' ORDER BY OID, Idx";
        }
        //字段列表
        if (mark.equals("Frm_MapAttrs") == true)
        {
            return "SELECT MyPK as No, CONCAT(MyPK,' ',Name) as Name FROM Sys_MapAttr WHERE FK_MapData='" + key + "' AND KeyOfEn NOT IN ('OID','FID','AtPara')";
        }
        //检查字段
        if (mark.equals("Frm_CheckField") == true)
        {
            return "SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE UIContralType=14 AND FK_MapData='" + ht.get("FK_Frm") + "'";
        }
        //字段分组
        if (mark.equals("Frm_GroupField") == true)
        {
            return "SELECT OID as No, Lab as Name  FROM Sys_GroupField WHERE FrmID='" + key + "' ORDER BY Idx ";
        }
        //字段
        if (mark.equals("Frm_Fields") == true)
        {
            return "SELECT KeyOfEn as No, Name, GroupID as GroupNo FROM Sys_MapAttr WHERE FK_MapData='" + key + "'  AND KeyOfEn NOT IN('OID','Title','StarterName','Starter','FK_Dept','OrgNo','RDT','BillState','BillNo','AtPara','FID')  AND UIVisible = 1 ORDER BY GroupID, Idx";
        }
        //表单字段
        if (mark.equals("Frm_FrmFields_M") == true)
        {
            return "SELECT KeyOfEn as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData='" + key + "'  AND KeyOfEn NOT IN ('OID','Title','StarterName','Starter','FK_Dept','OrgNo','RDT','BillState','BillNo','AtPara','FID')  AND UIVisible=1 ORDER BY GroupID, Idx ";
        }
        //单据分组
        if (mark.equals("Frm_DictGroups_M") == true)
        {
            return "SELECT KeyOfEn as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData='" + key + "'  AND UIVisible=1 ORDER BY GroupID, Idx ";
        }
        return null;
    }
}
