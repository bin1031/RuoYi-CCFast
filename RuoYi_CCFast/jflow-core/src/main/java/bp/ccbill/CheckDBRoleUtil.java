package bp.ccbill;

import bp.ccbill.template.DBRole;
import bp.ccbill.template.DBRoleAttr;
import bp.ccbill.template.DBRoles;
import bp.da.*;
import bp.da.DBType;
import bp.difference.SystemConfig;
import bp.en.*;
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
                if (",RecNo,Starter".contains(attr.getKey()+",") || "@WebUser.No".equals(attr.getDefaultVal())){
                    recNo = attr.getKey();
                    isHaveRec = true;
                    break;
                }
            }
            if(isHaveRec == false) recNo="";
        }
        //表单中的字段
        //如果权限规则是按照表单字段是人员的时候，如果当前人员在这个字段值中就可以查询到
        if(CheckDB(dtDBRole, "ByFormEmpsField")){
            // 查找对应的配置行，获取字段名
            String fieldName = null;
            for (DataRow dr : dtDBRole.Rows) {
                String markID = dr.getValue(0).toString();
                if ("ByFormEmpsField".equals(markID)) {
                    fieldName = dr.getValue(1).toString(); // Docs列存储字段名
                    break;
                }
            }
            if (!DataType.IsNullOrEmpty(fieldName)) {
                // 检查当前用户是否在字段值中（字段值可能是逗号分隔的人员列表，如 ",user1,user2," 或 "user1,user2,user3"）
                qo.addAnd();
                // 使用LIKE查询，匹配包含当前用户编号的情况（考虑前后可能有逗号）
                String userNo = WebUser.getNo();
                qo.addSQL("(" + fieldName + " LIKE '%," + userNo + ",%' OR " + fieldName + " LIKE '%," + userNo + "' OR " + fieldName + " LIKE '" + userNo + ",%' OR " + fieldName + " = '" + userNo + "')");
            }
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

        // 2. 父级组织及下级组织权限
        if (isHaveOrgNo && CheckDB(dtDBRole, "NOrg")) {
            String sql = "SELECT No FROM Port_Org WHERE TreeNos LIKE '%," + WebUser.getOrgNo() + ",%'";
            qo.addAnd();
            qo.AddWhereInSQL("OrgNo", sql);
            return;
        }
        //表单字段存储部门编号（如单据的"所属部门"="财务部"）
        //当前用户所属部门（如"财务一部"）
        //判断条件： AtPara中SubLevel=0 则当前用户部门 = 表单字段部门值，AtPara中SubLevel=1, 当前用户部门是表单字段部门值 或者的表单字段部门值子部门(子部门包含多层级)
        //使用Port_Dept表的NoOfPath字段（部门路径，逗号分隔，如,100,101,102,）来优化查询性能
        if(CheckDB(dtDBRole, "ByFormDepts")){
            // 查找对应的配置行，获取字段名和AtPara
            String fieldName = null;
            String atParaStr = null;
            for (DataRow dr : dtDBRole.Rows) {
                String markID = dr.getValue(0).toString();
                if ("ByFormDepts".equals(markID)) {
                    fieldName = dr.getValue(1).toString(); // Docs列存储字段名（表单中的部门字段）
                    // 尝试获取AtPara列（如果存在）
                    if (dtDBRole.Columns.size()==3) {
                        Object atParaObj = dr.getValue(2);
                        if (atParaObj != null) {
                            atParaStr = atParaObj.toString();
                        }
                    }
                    break;
                }
            }
            if (!DataType.IsNullOrEmpty(fieldName)) {
                qo.addAnd();
                qo.addLeftBracket();
                // 获取当前用户所属的部门列表（包括本部门和兼职部门）
                Paras ps = new Paras();
                StringBuilder sqlBuilder = new StringBuilder();
                sqlBuilder.append("SELECT FK_Dept FROM Port_DeptEmp WHERE FK_Emp=")
                        .append(CACHED_DB_VAR_STR)
                        .append("FK_Emp UNION SELECT FK_Dept FROM Port_DeptEmpStation WHERE FK_Emp=")
                        .append(CACHED_DB_VAR_STR)
                        .append("FK_Emp");
                ps.SQL = sqlBuilder.toString();
                ps.Add("FK_Emp", WebUser.getNo());
                DataTable deptDt = DBAccess.RunSQLReturnTable(ps);

                // 检查AtPara中SubLevel的值（默认为0，表示只匹配本部门）
                int subLevel = 0;
                if (!DataType.IsNullOrEmpty(atParaStr)) {
                    AtPara atPara = new AtPara(atParaStr);
                    subLevel = atPara.GetValIntByKey("IsSubLevel", 0);
                }

                // 构建查询条件：判断当前用户部门是否等于表单字段的部门值，或者是该部门值的子部门
                if (deptDt.Rows.size() > 0) {
                    StringBuilder whereCondition = new StringBuilder();
                    whereCondition.append("(");

                    for (int i = 0; i < deptDt.Rows.size(); i++) {
                        if (i > 0) {
                            whereCondition.append(" OR ");
                        }
                        String userDeptNo = deptDt.Rows.get(i).getValue(0).toString();

                        // 基础条件：表单字段部门值 = 当前用户部门
                        whereCondition.append("(").append(fieldName).append("='").append(userDeptNo).append("'");

                        // 如果SubLevel=1，还需要判断：当前用户部门是否是表单字段部门值的子部门
                        // 使用NoOfPath字段优化查询：检查用户部门的NoOfPath中是否包含表单字段值
                        // NoOfPath格式为：,100,101,102,（逗号分隔，前后都有逗号）
                        if (subLevel == 1) {
                            // 使用EXISTS查询，检查用户部门的NoOfPath是否包含表单字段值
                            // SQL逻辑：EXISTS (SELECT 1 FROM Port_Dept D WHERE D.No = 用户部门 AND D.NoOfPath LIKE '%,表单字段值,%')
                            // 根据数据库类型构建字符串连接表达式
                            DBType dbType = SystemConfig.getAppCenterDBType();
                            String likePattern;
                            if (SystemConfig.isMySQLFamily(dbType)) {
                                // MySQL使用CONCAT函数
                                likePattern = "CONCAT('%,'," + fieldName + ",'%,')";
                            } else if (dbType == DBType.MSSQL) {
                                // MSSQL使用+连接
                                likePattern = "'%,' + " + fieldName + " + ',%'";
                            } else {
                                // Oracle/PostgreSQL等使用||连接
                                likePattern = "'%,' || " + fieldName + " || ',%'";
                            }
                            whereCondition.append(" OR EXISTS(SELECT 1 FROM Port_Dept D WHERE D.No='").append(userDeptNo)
                                    .append("' AND D.NoOfPath IS NOT NULL AND D.NoOfPath LIKE ").append(likePattern).append(")");
                        }

                        whereCondition.append(")");
                    }

                    whereCondition.append(")");
                    qo.addSQL(whereCondition.toString());
                }
                // 6. 部门权限
                boolean isHaveDeptRole = CheckDB(dtDBRole, "Dept");
                if (isHaveDeptNo && isHaveDeptRole) {
                    qo.addOr();
                    qo.AddWhere("DeptNo", "=", WebUser.getDeptNo());
                }
                if(isHaveDeptRole == false && CheckDB(dtDBRole, "SelfOnly") ){
                    qo.addOr();
                    qo.AddWhere(recNo, "=", WebUser.getNo());
                }
                qo.addRightBracket();
                return;
            }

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
            case "ByFormEmpsField":
            case "ByFormDepts":
            case "SelfOnly":
                    return checkByFieldScope(dt,dbScop);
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

    private static boolean checkByFieldScope(DataTable dt,String dbScop) {
        for (DataRow dr : dt.Rows) {
            String markID = dr.getValue(0).toString();
            if (dbScop.equals(markID)) {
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

    /**
     * 判断分组是否有权限
     * @param dbRoles
     * @return
     * @throws Exception
     */
    public static  String CheckDB(DBRoles dbRoles) throws Exception {
        if (dbRoles.size() == 0)
            return "";
        Entity en  = dbRoles.GetEntityByKey(DBRoleAttr.MarkID,"None") ;
        if(en!=null)
            return "";
        if(WebUser.getNo().equals("admin"))
            return "";
        //获取是否存在管理员，二级管理员
        en  = dbRoles.GetEntityByKey(DBRoleAttr.MarkID,"Adminer") ;
        if(en !=null && WebUser.getNo().equals("admin"))
            return "";
        String groups = ",";
        for (DBRole dbRole : dbRoles.ToJavaList())
        {
            String strs = ","+dbRole.getDocs()+",";
            String sql = "";
            //二级管理员
            if (dbRole.getMarkID().equals("Admin2") == true)
            {
                if (WebUser.getIsAdmin() == true)
                {
                    groups += dbRole.GetValStringByKey("Objs") + ",";
                    break;
                }
            }
            //如果是部门.
            if (dbRole.getMarkID().equals("ByDepts") == true)
            {
                sql = "SELECT FK_Dept FROM Port_DeptEmp WHERE FK_Emp='" + WebUser.getNo() + "'";
                sql += " UNION ";
                sql += "SELECT FK_Dept FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getNo() + "'";

                DataTable mydt = DBAccess.RunSQLReturnTable(sql);
                for (DataRow mydr : mydt.Rows)
                {
                    String myNo = mydr.getValue(0).toString();
                    if (strs.contains("," + myNo + ",") == true)
                    {
                        groups+=dbRole.GetValStringByKey("Objs")+",";
                        break;
                    }
                }
            }

            //如果标记是岗位.
            if (dbRole.getMarkID().equals("ByStations") == true)
            {
                sql = "SELECT FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getNo() + "'";
                DataTable mydt = DBAccess.RunSQLReturnTable(sql);
                for (DataRow mydr : mydt.Rows)
                {
                    String myNo = mydr.getValue(0).toString();
                    if (strs.contains("," + myNo + ",") == true)
                    {
                        groups+=dbRole.GetValStringByKey("Objs")+",";
                        break;
                    }
                }
            }

            //指定的人是否可以查看全部数据?.
            if (dbRole.getMarkID().equals("ByEmps") == true)
            {
                if (strs.contains("," + WebUser.getNo() + ",") == true)
                {
                    groups+=dbRole.GetValStringByKey("Objs")+",";
                    break;
                }
            }

        }
        return groups;
    }
}
