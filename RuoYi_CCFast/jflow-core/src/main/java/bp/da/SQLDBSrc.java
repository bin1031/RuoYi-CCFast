package bp.da;

import bp.difference.SystemConfig;
import bp.sys.CCBPMRunModel;
import bp.sys.SFTable;
import bp.web.WebUser;

import java.util.Hashtable;

public class SQLDBSrc {
    public SQLDBSrc() { }

    public static Paras Gener_DBSrc(String mark, Hashtable ht) throws Exception {
        Paras paras = new Paras();
        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();
        String dbStr = bp.difference.SystemConfig.getAppCenterDBVarStr();
        if (mark.equals("DBSrc_EnumMain") == true) {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name FROM Sys_EnumMain WHERE Name IS NOT NULL ";
                return paras;
            }
            paras.SQL = "SELECT No,Name FROM Sys_EnumMain WHERE Name IS NOT NULL AND OrgNo=" + dbStr+ "OrgNo ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }

        //字典
        if (mark.equals("DBSrc_SQLSFTable") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No, Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable  WHERE IsPara=0";
                return paras;
            }
            paras.SQL = "SELECT No,Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable WHERE OrgNo=" + dbStr+ "OrgNo  AND IsPara=0 ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }

        //枚举、外键
        if (mark.equals("DBSrc_EnumMainAndSFTable"))
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name, 0 AS GroupNo FROM Sys_EnumMain WHERE Name IS NOT NULL UNION  SELECT No, Name, 1 as GroupNo FROM Sys_SFTable  WHERE IsPara=0";
                return paras;
            }
            paras.SQL = "SELECT No,Name, 0 AS GroupNo FROM Sys_EnumMain WHERE Name IS NOT NULL AND OrgNo=" + dbStr+ "OrgNo UNION SELECT No,Name, 1 as GroupNo FROM Sys_SFTable WHERE OrgNo=" + dbStr+ "OrgNo  AND IsPara=0";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }

        if (mark.equals("DBSrc_EnumSFTableGroup"))
        {
            paras.SQL =  "SELECT 0 AS No, '枚举' AS Name FROM WF_Emp WHERE No = 'admin' UNION SELECT 1 AS No, '外键' AS Name FROM WF_Emp WHERE No = 'admin'";
            return paras;
        }
        //字典
        if (mark.equals("DBSrc_SFTableSysDict") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = " SELECT No, Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable WHERE DBSrcType='SysDict' OR  DBSrcType='EnTable' ";  //@hongyan.
                return paras;
            }
            paras.SQL = "SELECT No,Name, FK_SFDBSrc as GroupNo FROM Sys_SFTable WHERE OrgNo=" + dbStr+ "OrgNo AND (DBSrcType='SysDict' OR  DBSrcType='EnTable')";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //数据源
        if (mark.equals("DBSrc_SFTable") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name FROM Sys_SFTable";
                return paras;
            }
            paras.SQL = "SELECT No,Name FROM Sys_SFTable  WHERE OrgNo=" + dbStr+ "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //枚举
        if (mark.equals("DBSrc_Enums") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name FROM Sys_EnumMain";
                return paras;
            }
            paras.SQL = "SELECT No,Name FROM Sys_EnumMain WHERE OrgNo=" + dbStr+ "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //数据源
        if (mark.equals("DBSrc_DBSrc") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_SFDBSrc ";
            return paras;
        }
        //查询
        if (mark.equals("DBSrc_DBSFSearch") == true)
        {
            paras.SQL = "SELECT No,Name, FK_SFDBSrc FROM Sys_SFSearch";
            return paras;
        }
        //过程
        if (mark.equals("DBSrc_SFProc") == true)
        {
            paras.SQL = "SELECT No,Name, FK_SFDBSrc FROM Sys_SFProc";
            return paras;
        }

        //节点属性 绑定字典 AccepterRoleBindSFTable 请选择字典
        if (mark.equals("DBSrc_BindSFTable") == true)
        {
            paras.SQL = "SELECT No,Name,FK_SFDBSrc FROM Sys_SFTable WHERE CodeStruct=0 "; //@hongyan
            return paras;
        }
        //ARWebAPI 绑定WebAPI
        if (mark.equals("DBSrc_WebAPISFTable") == true)
        {
            paras.SQL = "SELECT No,Name,FK_SFDBSrc From Sys_SFTable WHERE DBSrcType='WebAPI'"; //@hongyan
            return paras;
        }
        //表单条件 CondFrmEnum const 操作的值.
        if (mark.equals("DBSrc_CondFrmEnum") == true)
        {
            paras.SQL = "SELECT IntKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey=" + dbStr+ "EnumKey Order by IntKey";
            paras.Add("EnumKey", ht.get("Tag1"));
            return paras;
        }
        //表单条件 CondFrmEnumString const 操作的值.
        if (mark.equals("DBSrc_CondFrmEnumString") == true)
        {
            paras.SQL = "SELECT StrKey as No, Lab as Name FROM Sys_Enum WHERE EnumKey=" + dbStr+ "EnumKey Order by IntKey";
            paras.Add("EnumKey", ht.get("Tag1"));
            return paras;
        }
        //表单条件 CondFrmFK 外键 const 操作的值.
        if (mark.equals("DBSrc_CondFrmFK") == true)
        {
            SFTable sfTable = new SFTable(ht.get("Tag1").toString());
            paras.SQL = sfTable.getSelectStatement();
            return paras;
        }
        //请选择一个字典表 MapExt 请选择字典
        if (mark.equals("DBSrc_MapExtSelectSFTable") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_SFTable WHERE IsPara=" + dbStr+ "IsPara  AND No!='Blank' AND CodeStruct=" + dbStr+ "CodeStruct ";
            paras.Add("IsPara", ht.get("isPara"));
            paras.Add("CodeStruct", ht.get("codeStruct"));
            return paras;
        }
        //查询
        if (mark.equals("DBSrc_SFSearch") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_SFSearch";
            return paras;
        }
        //模板导入 GPN_FrmExpImp 导入表结构
        if (mark.equals("DBSrc_SelectItemsByList") == true)
        {
            paras.SQL = "SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 AND DBSrcType!='WebApi'";
            return paras;
        }
        //级联下拉框 GPEActiveDDLSFTable 查询出来有参数的字典
        if (mark.equals("DBSrc_ActiveDDLSFTable") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_SFTable WHERE IsPara=1 ";
            return paras;
        }
        //级联下拉框 GPEAutoFullDDLSFTable 填充过滤 字典表
        if (mark.equals("DBSrc_ActiveDDLDoc") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_SFTable WHERE No!='Blank' AND IsPara=0 ";
            return paras;
        }
        //填充从表 FullDDLSFTable 查询
        if (mark.equals("DBSrc_FullDDL") == true)
        {
            paras.SQL = "SELECT No, Name FROM Sys_SFTable WHERE IsPara=1 or IsPara=0  ";
            return paras;
        }
        //单实体平铺 PopList 字典表(无参)
        if (mark.equals("DBSrc_PopList") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_SFTable WHERE No!='Blank' AND CodeStruct=0 AND IsPara=0";
            return paras;
        }

        if (mark.equals("DBSrc_EnSFTable") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name FROM Sys_SFTable WHERE DBSrcType='EnTable'";
                return paras;
            }
            paras.SQL = "SELECT No,Name FROM Sys_SFTable  WHERE DBSrcType='EnTable' AND OrgNo=" + dbStr+ "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        throw new Exception("err@没有判断的标记:" + mark);
    }
}
