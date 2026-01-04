package bp.ccbill;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.en.Attr;
import bp.en.Attrs;
import bp.en.Map;
import bp.en.QueryObject;
import bp.sys.EntityType;
import bp.sys.MapData;
import bp.web.WebUser;

public class CheckDBRoleUtil {
    private static final String CACHED_DB_VAR_STR = SystemConfig.getAppCenterDBVarStr();
    /**
     * 应用数据权限过滤到查询对象
     *
     * @param qo 查询对象
     * @param md MapData对象
     * @param dtDBRole 数据库角色配置表
     * @throws Exception 异常
     */
    public static void SearchByDBRole(QueryObject qo, MapData md, DataTable dtDBRole,String type, Map map) throws Exception {
        // 按优先级检查权限并应用过滤条件
        // 1. 全部权限 - 不需要过滤
        if (CheckDB(dtDBRole, "All")) {
            return; // 有全部权限，不需要添加任何过滤条件
        }
        //如果是高代码实体,判断当前的实体中是否存储OrgNo
        boolean isHaveOrgNo = true;
        //是否含有标识当前人员创建的信息
        String recNo= "Starter";
        //是否含有DeptNo
        boolean isHaveDeptNo = true;
        if (md!=null && md.getEntityType() == EntityType.FrmEntityNoName)
            recNo="RecNo";
        if(type.equals("Entity") && map!=null){
            Attrs attrs = map.getAttrs();
            if(attrs.GetAttrByKey("OrgNo") == null)
                isHaveOrgNo = false;
            if(attrs.GetAttrByKey("DeptNo") == null)
                isHaveDeptNo = false;
            boolean isHaveRec = false;
            for (Attr attr : attrs)
            {
                if (",RecNo,Starter".contains(attr.getKey()+",") || attr.getDefaultVal().equals("@WebUser.No")){
                    recNo = attr.getKey();
                    isHaveRec = true;
                    break;
                }
            }
            if(isHaveRec == false) recNo="";
        }
        // 2. 父级组织及下级组织权限
        if (isHaveOrgNo && CheckDB(dtDBRole, "NOrg")) {
            String sql = "SELECT No FROM Port_Org WHERE TreeNos LIKE '%," + WebUser.getOrgNo() + ",%'";
            qo.addAnd();
            qo.AddWhereInSQL("OrgNo", sql);
            return;
        }
        // 3. 本组织及下级组织权限
        if (isHaveOrgNo && CheckDB(dtDBRole, "POrg")) {
            String sql = "SELECT No FROM Port_Dept WHERE No='" + WebUser.getOrgNo() + "' OR ParentNo='" + WebUser.getOrgNo() + "'";
            qo.addAnd();
            qo.AddWhereInSQL("OrgNo", sql);
            return;
        }

        // 4. 仅本组织权限
        if (isHaveOrgNo && CheckDB(dtDBRole, "OrgOnly")) {
            qo.addAnd();
            qo.AddWhereInSQL("OrgNo", "=", WebUser.getOrgNo());
            return;
        }

        // 5. 表达式权限
        if (CheckDB(dtDBRole, "Exp")) {
            String sql="";
            for (DataRow dr : dtDBRole.Rows) {
                String markID = dr.getValue(0).toString();
                if ("ByExp".equals(markID)) {
                    sql =dr.getValue(1).toString();
                    break;
                }
            }
            if (!DataType.IsNullOrEmpty(sql)) {
                sql = bp.wf.Glo.DealExp(sql, null);
                qo.addAnd();
                qo.addSQL(sql);
            }
            return;
        }

        // 6. 部门权限
        if (isHaveDeptNo && CheckDB(dtDBRole, "Dept")) {
            qo.addAnd();
            qo.AddWhere("DeptNo", "=", WebUser.getDeptNo());
            return;
        }

        // 7. 默认：仅查看自己的数据
        qo.addAnd();
        if(DataType.IsNullOrEmpty(recNo)==false){
            qo.AddWhere(recNo, "=", WebUser.getNo());
        }
    }

    /**
     * 权限控制检查方法（优化版）
     * 检查用户是否具有指定范围的数据访问权限
     * @param dt 数据库角色配置数据表（MarkID, Docs列）
     * @param dbScop 权限范围标识
     *               - All: 全部权限
     *               - Dept: 本部门的权限
     *               - Self: 自己的权限
     *               - POrg: 本组织权限
     *               - OrgOnly: 仅本组织
     *               - NOrg: 父级组织及下级组织
     *               - Exp: 表达式权限
     * @return true=有权限, false=无权限
     */
    public static boolean CheckDB(DataTable dt, String dbScop) {
        // 如果没有配置任何权限规则，默认有权限
        if (dt.Rows.size() == 0) {
            return true;
        }
        // 根据不同的权限范围进行检查
        switch (dbScop) {
            case "All":
                return checkAllScope(dt);
            case "NOrg":
                return checkNOrgScope(dt);
            case "POrg":
            case "OrgOnly":
                return checkOrgScope(dt, dbScop);
            case "Dept":
                return checkDeptScope(dt);
            case "Exp":
                return checkExpScope(dt);
            default:
                return false;
        }
    }

    /**
     * 检查全部权限范围
     * 包括：按部门、按岗位、按人员、管理员等
     *
     * @param dt 权限配置数据表
     * @return true=有权限
     */
    private static boolean checkAllScope(DataTable dt) {
        for (DataRow dr : dt.Rows) {
            String markID = dr.getValue(0).toString();
            String docsValue = dr.getValue(1).toString();
            String docs = "," + docsValue + ",";

            // 按部门权限
            if ("ByDepts".equals(markID)) {
                if (hasUserDeptPermission(docs)) {
                    return true;
                }
            }

            // 按岗位权限
            if ("ByStations".equals(markID)) {
                if (hasUserStationPermission(docs)) {
                    return true;
                }
            }

            // 按人员权限
            if ("ByEmps".equals(markID)) {
                if (docs.contains("," + WebUser.getNo() + ",")) {
                    return true;
                }
            }
            // 管理员权限
            if ("Adminer".equals(markID) && "admin".equals(WebUser.getNo())) {
                return true;
            }
            // 系统管理员权限
            if ("Admin2".equals(markID) && WebUser.getIsAdmin()) {
                return true;
            }
        }
        return false;
    }
    /**
     * 检查父级组织及下级组织权限
     *
     * @param dt 权限配置数据表
     * @return true=有权限
     */
    private static boolean checkNOrgScope(DataTable dt) {
        for (DataRow dr : dt.Rows) {
            String markID = dr.getValue(0).toString();
            if ("NOrg".equals(markID)) {
                return true;
            }
        }
        return false;
    }
    /**
     * 检查组织权限（本组织或下级组织）
     *
     * @param dt 权限配置数据表
     * @param dbScop 权限范围（POrg或OrgOnly）
     * @return true=有权限
     */
    private static boolean checkOrgScope(DataTable dt, String dbScop) {
        for (DataRow dr : dt.Rows) {
            String markID = dr.getValue(0).toString();
            // POrg: 本组织及下级组织
            if ("POrg".equals(markID)) {
                return true;
            }
            // OrgOnly: 仅本组织
            if ("OrgOnly".equals(markID)) {
                return true;
            }
        }
        return false;
    }

    /**
     * 检查部门权限
     *
     * @param dt 权限配置数据表
     * @return true=有权限
     */
    private static boolean checkDeptScope(DataTable dt) {
        for (DataRow dr : dt.Rows) {
            String markID = dr.getValue("MarkID").toString();
            // 部门领导权限
            if ("DeptLeader".equals(markID)) {
                if (isDeptLeader()) {
                    return true;
                }
            }
            // 同部门权限
            if ("DeptOnly".equals(markID)) {
                return true;
            }
        }

        return false;
    }

    /**
     * 检查表达式权限
     *
     * @param dt 权限配置数据表
     * @return true=有权限
     */
    private static boolean checkExpScope(DataTable dt) {
        for (DataRow dr : dt.Rows) {
            String markID = dr.getValue(0).toString();
            if ("ByExp".equals(markID)) {
                return true;
            }
        }
        return false;
    }

    /**
     * 检查用户是否具有指定部门的权限
     *
     * @param docs 部门列表字符串（逗号分隔）
     * @return true=有权限
     */
    private static boolean hasUserDeptPermission(String docs) {
        try {
            // 使用参数化查询避免SQL注入
            Paras ps = new Paras();
            StringBuilder sqlBuilder = new StringBuilder();
            sqlBuilder.append("SELECT FK_Dept FROM Port_DeptEmp WHERE FK_Emp=")
                    .append(CACHED_DB_VAR_STR)
                    .append("FK_Emp UNION SELECT FK_Dept FROM Port_DeptEmpStation WHERE FK_Emp=")
                    .append(CACHED_DB_VAR_STR)
                    .append("FK_Emp");
            ps.SQL = sqlBuilder.toString();
            ps.Add("FK_Emp", WebUser.getNo());

            DataTable mydt = DBAccess.RunSQLReturnTable(ps);

            for (DataRow mydr : mydt.Rows) {
                String myNo = mydr.getValue(0).toString();
                if (docs.contains("," + myNo + ",")) {
                    return true;
                }
            }
        } catch (Exception e) {
            Log.DebugWriteError("检查用户部门权限失败: " + e.getMessage());
        }
        return false;
    }

    /**
     * 检查用户是否具有指定岗位的权限
     *
     * @param docs 岗位列表字符串（逗号分隔）
     * @return true=有权限
     */
    private static boolean hasUserStationPermission(String docs) {
        try {
            // 使用参数化查询避免SQL注入
            Paras ps = new Paras();
            StringBuilder sqlBuilder = new StringBuilder();
            sqlBuilder.append("SELECT FK_Station FROM Port_DeptEmpStation WHERE FK_Emp=")
                    .append(CACHED_DB_VAR_STR)
                    .append("FK_Emp");
            ps.SQL = sqlBuilder.toString();
            ps.SQL = "SELECT FK_Station FROM Port_DeptEmpStation WHERE FK_Emp="+CACHED_DB_VAR_STR+"FK_Emp";
            ps.Add("FK_Emp", WebUser.getNo());
            DataTable mydt = DBAccess.RunSQLReturnTable(ps);
            for (DataRow mydr : mydt.Rows) {
                String myNo = mydr.getValue(0).toString();
                if (docs.contains("," + myNo + ",")) {
                    return true;
                }
            }
        } catch (Exception e) {
            Log.DebugWriteError("检查用户岗位权限失败: " + e.getMessage());
        }
        return false;
    }

    /**
     * 检查当前用户是否是部门领导
     *
     * @return true=是部门领导
     */
    private static boolean isDeptLeader() {
        try {
            // 使用参数化查询
            Paras ps = new Paras();
            ps.SQL = "SELECT No FROM Port_Dept WHERE Leader="+CACHED_DB_VAR_STR+"Leader AND No="+CACHED_DB_VAR_STR+"No";
            ps.Add("Leader", WebUser.getNo());
            ps.Add("No", WebUser.getDeptNo());
            DataTable mydt = DBAccess.RunSQLReturnTable(ps);
            return mydt.Rows.size() == 1;
        } catch (Exception e) {
            Log.DebugWriteError("检查部门领导权限失败: " + e.getMessage());
            return false;
        }
    }
}
