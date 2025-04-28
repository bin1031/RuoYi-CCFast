package bp.da;

import bp.sys.CCBPMRunModel;
import bp.web.WebUser;

import java.util.Hashtable;

public class SQLDBSrc {
    public SQLDBSrc() { }

    public static String Gener_DBSrc(String mark, Hashtable ht) throws Exception {
        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();

        switch (mark)
        {
            case "DBSrc_EnumMain": //  //枚举列表
                if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                    return "SELECT No,Name FROM Sys_EnumMain WHERE Name!='' ";
                return "SELECT No,Name FROM Sys_EnumMain WHERE OrgNo='" + WebUser.getOrgNo() + "' AND Name!='' ";
            default:
                break;
        }

        //字典
        if (mark.equals("DBSrc_SQLSFTable") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No, Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable";
            return "SELECT No,Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable WHERE OrgNo='" + WebUser.getOrgNo() + "' ";
        }

        //字典
        if (mark.equals("DBSrc_SFTableSysDict") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return " SELECT No, Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable WHERE DBSrcType='SysDict' ";
            return "SELECT No,Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable WHERE OrgNo='" + WebUser.getOrgNo() + "' AND DBSrcType='SysDict'  ";
        }
        //数据源
        if (mark.equals("DBSrc_SFTable") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name FROM Sys_SFTable";
            else
                return "SELECT No,Name FROM Sys_SFTable  WHERE OrgNo='" + WebUser.getOrgNo() + "'";
        }
        //枚举
        if (mark.equals("DBSrc_Enums") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
                return "SELECT No,Name FROM Sys_EnumMain";
            else
                return "SELECT No,Name FROM Sys_EnumMain WHERE OrgNo='" + WebUser.getOrgNo() + "'";
        }
        //数据源
        if (mark.equals("DBSrc_DBSrc") == true)
        {
            return "SELECT No,Name FROM Sys_SFDBSrc ";
        }
        //查询
        if (mark.equals("DBSrc_DBSFSearch") == true)
        {
            return "SELECT No,Name, FK_SFDBSrc FROM Sys_SFSearch";
        }
        //过程
        if (mark.equals("DBSrc_SFProc") == true)
        {
            return "SELECT No,Name, FK_SFDBSrc FROM Sys_SFProc";
        }
        //节点属性 绑定字典 AccepterRoleBindSFTable 请选择字典
        if (mark.equals("DBSrc_BindSFTable") == true)
        {
            return "SELECT No,Name FROM Sys_SFTable WHERE CodeStruct=0";
        }
        //ARWebAPI 绑定WebAPI
        if (mark.equals("DBSrc_WebAPISFTable") == true)
        {
            return "SELECT No,Name From Sys_SFTable WHERE DBSrcType='WebAPI'";
        }
        throw new Exception("err@没有判断的标记:" + mark);
    }
}
