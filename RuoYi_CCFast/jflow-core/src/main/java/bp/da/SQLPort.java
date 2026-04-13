package bp.da;

import bp.sys.CCBPMRunModel;
import bp.web.WebUser;

import java.util.Hashtable;

public class SQLPort {
    public SQLPort()
    {
    }
    public static Paras Gener_Port(String mark, Hashtable ht)
    {
        Paras paras = new Paras();
        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();
        String dbStr = bp.difference.SystemConfig.getAppCenterDBVarStr();
        //部门树懒加载。
        if (mark.equals("Port_DeptLazily") == true)
        {
            paras.SQL = "SELECT No,Name,ParentNo FROM Port_Dept WHERE ParentNo=" + dbStr + "Key OR No=" + dbStr + "Key Order By Idx ";
            paras.Add("Key", key);
            return paras; }
        //根据部门获得人员
        if (mark.equals("Port_EmpsByDeptNo") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS)
            {
                paras.SQL = " SELECT B.No  AS No,B.Name AS Name  FROM Port_DeptEmp A, Port_Emp B  WHERE A.FK_Emp=B.No AND A.FK_Dept =" + dbStr + "Key Order By B.Idx ";
                paras.Add("Key", key);
                return paras;
            }
            paras.SQL = "SELECT UserID as No,Name FROM Port_Emp WHERE FK_Dept=" + dbStr + "Key Order By Idx ";
            paras.Add("Key", key);
            return paras;
        }
        //搜索人员账号
        if (mark.equals("Port_EmpSearchKey") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
            {
                paras.SQL = "SELECT UserID as No,Name FROM Port_Emp WHERE Name LIKE " + dbStr + "SearchKey AND OrgNo=" + dbStr + "OrgNo Order By Idx ";
                paras.Add("SearchKey", "%" + key + "%");
                paras.Add("OrgNo", WebUser.getOrgNo());
                return paras;
            }
            paras.SQL = " SELECT B.No,B.Name FROM Port_DeptEmp A, Port_Emp B WHERE A.FK_Emp=B.No AND Name LIKE " + dbStr + "SearchKey Order By B.Idx  ";
            paras.Add("SearchKey", "%" + key + "%");
            return paras;
        }

        if (mark.equals("Port_EmpStationSearchKey") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS)
            {
                paras.SQL = " SELECT B.No,B.Name,B.UserID,A.DeptName ,A.StationNoT AS StationName FROM Port_DeptEmp A, Port_Emp B WHERE A.FK_Emp=B.No AND (B.Name LIKE " + dbStr + "SearchKey OR B.PinYin LIKE " + dbStr + "SearchKey) Order By B.Idx  ";
                paras.Add("SearchKey", "%" + key + "%");
                return paras;
            }
            paras.SQL = "SELECT B.UserID AS No,B.Name,A.DeptName ,A.StationNoT AS StationName FROM Port_DeptEmp A, Port_Emp B WHERE A.FK_Emp=B.No AND (B.Name LIKE " + dbStr + "SearchKey OR B.PinYin LIKE " + dbStr + "SearchKey) AND B.OrgNo=" + dbStr + "OrgNo Order By Idx ";
            paras.Add("SearchKey", "%" + key + "%");
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }


        //部门
        if (mark.equals("Port_Depts") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,ParentNo FROM Port_Dept Order by Idx ";
                return paras;
            }
            paras.SQL = "SELECT No,Name,ParentNo FROM Port_Dept WHERE OrgNo=" + dbStr + "OrgNo Order by Idx ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;  }

        //组
        if (mark.equals("Port_Teams") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single) {
                paras.SQL = "SELECT No,Name,ParentNo FROM Port_Team Order by Idx ";
                return paras;
            }
            paras.SQL = "SELECT No,Name,ParentNo FROM Port_Team WHERE OrgNo=" + dbStr + "OrgNo Order by Idx ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras; }


        //人员信息
        if (mark.equals("Port_Emps") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_Dept GroupNo FROM Port_Emp Order By Idx ";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_Dept GroupNo FROM Port_Emp WHERE OrgNo=" + dbStr + "OrgNo Order by Idx ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras; }
        //岗位类型
        if (mark.equals("Port_StationTypes"))
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No, Name FROM Port_StationType Order by Idx ";
                return paras;
            }
            paras.SQL = "SELECT No,Name FROM Port_StationType WHERE OrgNo = " + dbStr + "OrgNo Order by Idx ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;}
        //岗位
        if (mark.equals("Port_Stations"))
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_StationType AS GroupNo FROM Port_Station Order By Idx ";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_StationType AS GroupNo FROM Port_Station WHERE OrgNo= " + dbStr + "OrgNo Order By Idx ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;}
        //组织列表
        if (mark.equals("Port_Orgs"))
        {
            paras.SQL = "SELECT No,Name FROM Port_Org WHERE No != " + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //人员信息 GenerListEn  beforeInsert
        if (mark.equals("Port_EmpByDept"))
        {
            paras.SQL = "SELECT No,Name,Tel,Email FROM Port_Emp WHERE FK_Dept=" + dbStr + "DeptNo";
            paras.Add("DeptNo", WebUser.getDeptNo());
            return paras;
        }
        //组织列表   流程复制 选择租户
        if (mark.equals("Port_SelectOrgs"))
        {
            paras.SQL = "SELECT No,Name FROM port_org WHERE ParentNo = 100";
            return paras;
        }
        //设置二级管理员 GPN_Adminer 选择管理员
        if (mark.equals("Port_SelectAdminer"))
        {
            paras.SQL = "SELECT No,Name,ParentNo FROM Port_Dept WHERE ParentNo=" + dbStr + "Key OR No=" + dbStr + "Key UNION  SELECT No,Name,ParentNo FROM Port_Dept WHERE ParentNo IN ( SELECT No FROM Port_Dept WHERE ParentNo=" + dbStr + "Key OR No=" + dbStr + "Key)";
            paras.Add("Key", key);
            return paras;
        }
        //设置二级管理员 GPN_Adminer 选择管理员
        if (mark.equals("Port_AdminerEmpByDept"))
        {
            paras.SQL = "SELECT No,Name FROM Port_Emp B WHERE FK_Dept=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }

        //查看人员 GL_StationRole
        if (mark.equals("Port_StationRole"))
        {
            paras.SQL = "SELECT C.Name AS DeptName, B.Name FROM Port_DeptEmpStation A , Port_Emp B, Port_Dept C WHERE A.FK_Emp = B.No AND A.FK_Dept=C.No  AND A.FK_Station = " + dbStr + "Key ORDER BY B.Name";
            paras.Add("Key", key);
            return paras;
        }
        //查看人员 GL_StationRole
        if (mark.equals("Port_TreeDept"))
        {
            paras.SQL = "SELECT No,Name,ParentNo FROM Port_Dept Order By ParentNo, Idx";
            return paras;
        }
        //Org.cs beforeUpdateInsertAction方法使用
        if (mark.equals("Port_Users") == true)
        {
            paras.SQL = "SELECT COUNT(*) AS a FROM Port_Emp WHERE OrgNo=" + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //Org.cs beforeUpdateInsertAction方法使用
        if (mark.equals("Port_Depts") == true)
        {
            paras.SQL = "SELECT COUNT(*) AS a FROM Port_Dept WHERE OrgNo=" + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //HuiQian 会签 增加会签人
        if (mark.equals("Port_HuiQianEmp") == true)
        {
            paras.SQL = "SELECT A." + bp.sys.base.Glo.getUserNo() + ", A.Name, A.FK_Dept FROM Port_Emp A, Port_DeptEmpStation B WHERE A.No = B.FK_Emp AND B.FK_Station = " + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        return null;
    }

}
