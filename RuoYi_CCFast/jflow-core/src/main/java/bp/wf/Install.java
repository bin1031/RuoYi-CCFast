package bp.wf;

import bp.da.*;
import bp.difference.StringHelper;
import bp.difference.SystemConfig;
import bp.en.ClassFactory;
import bp.en.Entity;
import bp.port.*;
import bp.sys.*;
import bp.tools.BCryptUtils;
import bp.tools.DateUtils;
import bp.web.WebUser;
import bp.wf.data.CH;
import bp.wf.data.GenerWorkFlowViewNY;
import bp.wf.template.*;

import java.io.File;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Date;

public class Install {

    // 安装步骤常量
    private static final String STEP_PREFIX = "[安装步骤]";
    private static final String STEP_CHECK_PERMISSION = "1.0-检查数据库权限";
    private static final String STEP_CREATE_PORT_TABLES = "2.0-创建组织架构表";
    private static final String STEP_INIT_PORT_DATA = "3.0-初始化组织架构数据";
    private static final String STEP_CREATE_WORKFLOW_TABLES = "4.0-创建工作流表";
    private static final String STEP_REGISTER_ENUMS = "5.0-注册枚举类型";
    private static final String STEP_CREATE_VIEWS = "6.0-创建视图";
    private static final String STEP_INIT_DEMO_DATA = "7.0-初始化Demo数据";
    private static final String STEP_LOAD_DEMO_FLOW = "8.0-加载Demo流程";
    private static final String STEP_FINAL_CHECK = "9.0-最终检查";

    /**
     * 记录安装步骤日志
     * @param step 步骤名称
     * @param message 消息内容
     */
    private static void logInstallStep(String step, String message) {
        String logMsg = String.format("%s %s - %s", STEP_PREFIX, step, message);
        Log.DebugWriteInfo(logMsg);
        //System.out.println(logMsg);
    }

    /**
     * 记录安装警告日志
     * @param step 步骤名称
     * @param message 警告内容
     */
    private static void logInstallWarning(String step, String message) {
        String logMsg = String.format("%s %s - [警告] %s", STEP_PREFIX, step, message);
        Log.DebugWriteWarning(logMsg);
        System.out.println(logMsg);
    }

    /**
     * 记录安装错误日志
     * @param step 步骤名称
     * @param message 错误内容
     * @param e 异常对象
     */
    private static void logInstallError(String step, String message, Exception e) {
        String logMsg = String.format("%s %s - [错误] %s\n异常信息: %s",
                STEP_PREFIX, step, message, e != null ? e.getMessage() : "未知");
        Log.DebugWriteError(logMsg);
        System.err.println(logMsg);
        if (e != null) {
            e.printStackTrace();
        }
    }

    /**
     * 构建详细的异常信息
     * @param step 步骤名称
     * @param context 上下文信息
     * @param originalError 原始错误信息
     * @return 格式化的错误信息
     */
    private static String buildErrorMessage(String step, String context, String originalError) {
        StringBuilder sb = new StringBuilder();
        sb.append("err@安装失败\n");
        sb.append("═══════════════════════════════════\n");
        sb.append("步骤: ").append(step).append("\n");
        sb.append("位置: ").append(context).append("\n");
        sb.append("数据库类型: ").append(SystemConfig.getAppCenterDBType()).append("\n");
        sb.append("错误详情: ").append(originalError).append("\n");
        sb.append("═══════════════════════════════════");
        return sb.toString();
    }

    /**
     * 检查是否可以安装驰骋BPM系统
     * @return 是否可以安装
     * @throws Exception 检查过程中的异常
     */
    public static boolean IsCanInstall() throws Exception {
        logInstallStep(STEP_CHECK_PERMISSION, "开始检查数据库权限...");
        long startTime = System.currentTimeMillis();

        logInstallStep(STEP_CHECK_PERMISSION, "数据库类型: " + SystemConfig.getAppCenterDBType());
        logInstallStep(STEP_CHECK_PERMISSION, "数据库名称: " + SystemConfig.getAppCenterDBDatabase());

        String sql = "";
        String errInfo = "";
        String checkPoint = ""; // 当前检查点
        try
        {
            // 1.1 检查查询系统表权限
            checkPoint = "1.1-检查查询系统表权限";
            errInfo = " 当前用户没有[查询系统表]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);

            if (DBAccess.IsExitsObject("AA"))
            {
                checkPoint = "1.2-清理已存在的测试表AA";
                errInfo = " 当前用户没有[删除表]的权限. ";
                logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
                sql = "DROP TABLE AA";
                DBAccess.RunSQL(sql);
            }

            // 1.3 检查创建表权限
            checkPoint = "1.3-检查创建表权限";
            errInfo = " 当前用户没有[创建表]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "CREATE TABLE AA (OID int NOT NULL  PRIMARY KEY)";
            DBAccess.RunSQL(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "创建测试表AA成功");

            // 1.4 检查插入数据权限
            checkPoint = "1.4-检查插入数据权限";
            errInfo = " 当前用户没有[插入数据]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "INSERT INTO AA (OID) VALUES(100)";
            DBAccess.RunSQL(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "插入测试数据成功");

            // 1.5 检查批量执行SQL权限
            checkPoint = "1.5-检查批量执行SQL权限";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            try
            {
                sql = "UPDATE AA SET OID=0 WHERE OID=1;UPDATE AA SET OID=0 WHERE OID=1;";
                DBAccess.RunSQL(sql);
                logInstallStep(STEP_CHECK_PERMISSION, "批量执行SQL成功");
            }
            catch (java.lang.Exception e)
            {
                String errorMsg = buildErrorMessage(STEP_CHECK_PERMISSION, checkPoint,
                        "需要让数据库链接支持批量执行SQL语句，请修改数据库链接配置：&allowMultiQueries=true");
                logInstallError(STEP_CHECK_PERMISSION, checkPoint, e);
                throw new RuntimeException(errorMsg, e);
            }

            // 1.6 检查更新数据权限
            checkPoint = "1.6-检查更新数据权限";
            errInfo = " 当前用户没有[update 表数据]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "UPDATE AA SET OID=101";
            DBAccess.RunSQL(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "更新数据成功");

            // 1.7 检查删除数据权限
            checkPoint = "1.7-检查删除数据权限";
            errInfo = " 当前用户没有[delete 表数据]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "DELETE FROM AA";
            DBAccess.RunSQL(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "删除数据成功");

            // 1.8 检查创建主键权限
            checkPoint = "1.8-检查创建主键权限";
            errInfo = " 当前用户没有[创建表主键]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            DBAccess.CreatePK("AA", "OID", SystemConfig.getAppCenterDBType());
            logInstallStep(STEP_CHECK_PERMISSION, "创建主键成功");

            // 1.9 检查创建索引权限
            checkPoint = "1.9-检查创建索引权限";
            errInfo = " 当前用户没有[创建索引]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            DBAccess.CreatIndex("AA", "OID",SystemConfig.getAppCenterDBType());
            logInstallStep(STEP_CHECK_PERMISSION, "创建索引成功");

            // 1.10 检查查询表权限
            checkPoint = "1.10-检查查询表权限";
            errInfo = " 当前用户没有[查询数据表]的权限. ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "select * from AA ";
            DBAccess.RunSQLReturnTable(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "查询表成功");

            // 1.11 检查大小写敏感性
            checkPoint = "1.11-检查数据库大小写敏感性";
            errInfo = " 当前数据库设置区分了大小写，不能对大小写敏感，如果是mysql数据库请参考 https://blog.csdn.net/ccflow/article/details/100079825 ";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);

//            sql = "select * from aa ";
//            DBAccess.RunSQLReturnTable(sql);
//            logInstallStep(STEP_CHECK_PERMISSION, "大小写不敏感检查通过");

            // 1.12 检查视图相关权限
            if (DBAccess.IsExitsObject("AAVIEW"))
            {
                checkPoint = "1.12-清理已存在的测试视图AAVIEW";
                errInfo = " 当前用户没有[删除视图]的权限. ";
                logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
                sql = "DROP VIEW AAVIEW";
                DBAccess.RunSQL(sql);
            }

            checkPoint = "1.13-检查创建视图权限";
            errInfo = " 当前用户没有[创建视图]的权限.";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "CREATE VIEW AAVIEW AS SELECT * FROM AA ";
            DBAccess.RunSQL(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "创建视图成功");

            checkPoint = "1.14-检查删除视图权限";
            errInfo = " 当前用户没有[删除视图]的权限.";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "DROP VIEW AAVIEW";
            DBAccess.RunSQL(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "删除视图成功");

            checkPoint = "1.15-检查删除表权限";
            errInfo = " 当前用户没有[删除表]的权限.";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            sql = "DROP TABLE AA";
            DBAccess.RunSQL(sql);
            logInstallStep(STEP_CHECK_PERMISSION, "删除表成功");

            // 1.16 MySQL特殊配置
            if (SystemConfig.getAppCenterDBType() == DBType.MySQL)
            {
                checkPoint = "1.16-配置MySQL SQL模式";
                logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
                try
                {
                    sql = " set @@global.sql_mode ='STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';";
                    DBAccess.RunSQL(sql);
                    logInstallStep(STEP_CHECK_PERMISSION, "MySQL SQL模式配置成功");
                }
                catch (java.lang.Exception e2)
                {
                    logInstallWarning(STEP_CHECK_PERMISSION, "MySQL SQL模式配置失败，可能没有SUPER权限，这不影响安装: " + e2.getMessage());
                }
            }

            // 1.17 验证数据库名称
            checkPoint = "1.17-验证数据库名称格式";
            logInstallStep(STEP_CHECK_PERMISSION, checkPoint);
            if (SystemConfig.getAppCenterDBDatabase().contains("-") == true)
            {
                throw new RuntimeException(buildErrorMessage(STEP_CHECK_PERMISSION, checkPoint,
                        "数据库名称不能包含 '-' 号，您可以使用 '_' 。当前数据库名: " + SystemConfig.getAppCenterDBDatabase()));
            }

            long endTime = System.currentTimeMillis();
            logInstallStep(STEP_CHECK_PERMISSION, String.format("权限检查完成，耗时: %d 毫秒，所有权限检查通过！", (endTime - startTime)));
            return true;
        }
        catch (RuntimeException ex)
        {
            logInstallError(STEP_CHECK_PERMISSION, "在检查点[" + checkPoint + "]处失败", ex);

            // 清理测试对象
            try
            {
                if (DBAccess.IsExitsObject("AA") == true)
                {
                    sql = "DROP TABLE AA";
                    DBAccess.RunSQL(sql);
                    logInstallStep(STEP_CHECK_PERMISSION, "已清理测试表AA");
                }

                if (DBAccess.IsExitsObject("AAVIEW") == true)
                {
                    sql = "DROP VIEW AAVIEW";
                    DBAccess.RunSQL(sql);
                    logInstallStep(STEP_CHECK_PERMISSION, "已清理测试视图AAVIEW");
                }
            }
            catch (Exception cleanEx)
            {
                logInstallWarning(STEP_CHECK_PERMISSION, "清理测试对象时出错: " + cleanEx.getMessage());
            }

            String info = "驰骋工作流引擎 - 检查数据库安装权限出现错误:\n";
            info += "═══════════════════════════════════\n";
            info += "失败位置: " + checkPoint + "\n";
            info += "数据库类型: " + SystemConfig.getAppCenterDBType() + "\n";
            info += "数据库名称: " + SystemConfig.getAppCenterDBDatabase() + "\n";
            info += "错误原因: " + errInfo + "\n";
            info += "───────────────────────────────────\n";
            info += "权限要求说明:\n";
            info += "  1. 当前登录的数据库帐号，必须有创建、删除视图或者table的权限\n";
            info += "  2. 必须对表有增、删、改、查的权限\n";
            info += "  3. 必须有删除创建索引主键的权限\n";
            info += "  4. 我们建议您设置当前数据库连接用户为管理员权限\n";
            info += "───────────────────────────────────\n";
            info += "异常详情: " + ex.getMessage() + "\n";
            info += "═══════════════════════════════════";
            throw new RuntimeException("err@" + info, ex);
        }
    }

    /**
     * 安装数据库
     * @param lang 语言
     * @param demoType 0=安装Demo, 2=不安装Demo
     * @throws Exception 安装过程中的异常
     */
    public static void DoInstallDataBase(String lang, int demoType) throws Exception {
        long installStartTime = System.currentTimeMillis();
        logInstallStep("", "═══════════════════════════════════════════════════");
        logInstallStep("", "开始安装驰骋BPM系统数据库");
        logInstallStep("", "语言: " + lang + ", Demo类型: " + (demoType == 2 ? "不安装Demo" : "安装Demo"));
        logInstallStep("", "数据库类型: " + SystemConfig.getAppCenterDBType());
        logInstallStep("", "运行模式: " + SystemConfig.getCCBPMRunModel());
        logInstallStep("", "═══════════════════════════════════════════════════");

        boolean isInstallFlowDemo = (demoType != 2);

        // ========== 步骤1: 创建组织架构相关表 ==========
        logInstallStep(STEP_CREATE_PORT_TABLES, "开始创建组织架构相关表...");
        long stepStartTime = System.currentTimeMillis();

        try {
            logInstallStep(STEP_CREATE_PORT_TABLES, "2.1-创建数据源表 SFDBSrc");
            SFDBSrc sf = new SFDBSrc();
            sf.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.2-创建表单权限表 FrmRB");
            FrmRB rb = new FrmRB();
            rb.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.3-创建人员表 Port_Emp");
            Emp portEmp = new Emp();
            portEmp.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.4-创建部门表 Port_Dept");
            Dept mydept = new Dept();
            mydept.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.5-创建岗位表 Port_Station");
            Station mySta = new Station();
            mySta.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.6-创建岗位类型表 Port_StationType");
            StationType myStaType = new StationType();
            myStaType.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.7-创建部门人员关系表 Port_DeptEmp");
            DeptEmp myde = new DeptEmp();
            myde.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.8-创建部门人员岗位关系表 Port_DeptEmpStation");
            DeptEmpStation mydes = new DeptEmpStation();
            mydes.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_PORT_TABLES, "2.9-创建工作流人员表 WF_Emp");
            bp.wf.port.WFEmp wfemp = new bp.wf.port.WFEmp();
            wfemp.CheckPhysicsTable();

            if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
            {
                logInstallStep(STEP_CREATE_PORT_TABLES, "2.10-创建组织表 Org (非Single模式)");
                bp.wf.port.admingroup.Org org = new bp.wf.port.admingroup.Org();
                org.CheckPhysicsTable();

                logInstallStep(STEP_CREATE_PORT_TABLES, "2.11-创建组织管理员表 OrgAdminer");
                bp.wf.port.admin2group.OrgAdminer oa = new bp.wf.port.admin2group.OrgAdminer();
                oa.CheckPhysicsTable();

                logInstallStep(STEP_CREATE_PORT_TABLES, "2.12-创建流程分类表 WF_FlowSort");
                FlowSort fs = new FlowSort();
                fs.CheckPhysicsTable();

                logInstallStep(STEP_CREATE_PORT_TABLES, "2.13-创建表单树表 Sys_FormTree");
                SysFormTree ft = new SysFormTree();
                ft.CheckPhysicsTable();
            }

            long stepEndTime = System.currentTimeMillis();
            logInstallStep(STEP_CREATE_PORT_TABLES, String.format("组织架构表创建完成，耗时: %d 毫秒", (stepEndTime - stepStartTime)));
        } catch (Exception e) {
            logInstallError(STEP_CREATE_PORT_TABLES, "创建组织架构表失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_CREATE_PORT_TABLES, "创建组织架构表", e.getMessage()), e);
        }

        logInstallStep(STEP_CREATE_PORT_TABLES, "2.14-检查并添加扩展字段 StartFlows");
        try {
            if (DBAccess.IsExitsTableCol("WF_Emp", "StartFlows") == false)
            {
                String sql = "";
                //增加StartFlows这个字段
                switch (SystemConfig.getAppCenterDBType())
                {
                    case Oracle:
                    case DM:
                    case KingBaseR3:
                    case KingBaseR6:
                        sql = "ALTER TABLE  WF_EMP add StartFlows BLOB";
                        break;
                    case MySQL:
                    case KingBaseR6ForMySQL:
                    case GBASE8CByMySQL:
                    case GBASE8CByOracle:
                    case GBASE8A:
                        sql = "ALTER TABLE WF_Emp ADD StartFlows TEXT COMMENT '可以发起的流程'";
                        break;
                    case Informix:
                        sql = "ALTER TABLE WF_Emp ADD StartFlows VARCHAR(4000) DEFAULT  NULL";
                        break;
                    case PostgreSQL:
                    case UX:
                    case HGDB:
                    case MSSQL:
                        sql = "ALTER TABLE WF_Emp ADD StartFlows Text DEFAULT  NULL";
                        break;
                    default:
                        throw new RuntimeException("@没有涉及到的数据库类型: " + SystemConfig.getAppCenterDBType());
                }
                DBAccess.RunSQL(sql);
                logInstallStep(STEP_CREATE_PORT_TABLES, "字段 StartFlows 添加成功");
            } else {
                logInstallStep(STEP_CREATE_PORT_TABLES, "字段 StartFlows 已存在，跳过");
            }
        } catch (Exception e) {
            logInstallError(STEP_CREATE_PORT_TABLES, "添加 StartFlows 字段失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_CREATE_PORT_TABLES, "添加WF_Emp.StartFlows字段", e.getMessage()), e);
        }

        // ========== 步骤2: 初始化组织架构数据 ==========
        logInstallStep(STEP_INIT_PORT_DATA, "开始初始化组织架构数据和添加扩展字段...");
        stepStartTime = System.currentTimeMillis();
        String sqlscript = "";

        try {
            logInstallStep(STEP_INIT_PORT_DATA, "3.1-检查人员表结构");
            Emp empGPM = new Emp();
            empGPM.CheckPhysicsTable();

            logInstallStep(STEP_INIT_PORT_DATA, "3.2-检查部门人员关系表");
            DeptEmp de = new DeptEmp();
            de.CheckPhysicsTable();
        } catch (Exception e) {
            logInstallError(STEP_INIT_PORT_DATA, "检查表结构失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_INIT_PORT_DATA, "检查Emp和DeptEmp表结构", e.getMessage()), e);
        }

        logInstallStep(STEP_INIT_PORT_DATA, "3.3-检查并添加Port_Emp扩展字段");
        try {
            if (DBAccess.IsExitsTableCol("Port_Emp", "Pass") == false)
            {
                logInstallStep(STEP_INIT_PORT_DATA, "添加 Port_Emp.Pass 字段");
                if (SystemConfig.getAppCenterDBType() == DBType.DM ||SystemConfig.getAppCenterDBType() == DBType.Oracle ||  SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Emp ADD Pass VARCHAR(90) DEFAULT '123' NULL ");
                }
                else if (SystemConfig.getAppCenterDBType() == DBType.PostgreSQL || SystemConfig.getAppCenterDBType() == DBType.HGDB)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Emp ADD Pass VARCHAR(90) DEFAULT '123' NULL ");
                }
                else
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Emp ADD Pass NVARCHAR(90) DEFAULT '123' NULL ");
                }
                logInstallStep(STEP_INIT_PORT_DATA, "Port_Emp.Pass 字段添加成功");
            } else {
                logInstallStep(STEP_INIT_PORT_DATA, "Port_Emp.Pass 字段已存在");
            }
        } catch (Exception e) {
            logInstallError(STEP_INIT_PORT_DATA, "添加 Port_Emp.Pass 字段失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_INIT_PORT_DATA, "添加Port_Emp.Pass字段", e.getMessage()), e);
        }
        logInstallStep(STEP_INIT_PORT_DATA, "3.4-检查并添加 Port_Emp.LeaderT 字段");
        try {
            if (DBAccess.IsExitsTableCol("Port_Emp", "LeaderT") == false)
            {
                logInstallStep(STEP_INIT_PORT_DATA, "添加 Port_Emp.LeaderT 字段（直接主管）");
                if (SystemConfig.getAppCenterDBType() == DBType.DM ||SystemConfig.getAppCenterDBType()  == DBType.Oracle||  SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Emp ADD LeaderT VARCHAR(300) DEFAULT '' NULL  ");
                }
                else if (SystemConfig.getAppCenterDBType()  == DBType.PostgreSQL || SystemConfig.getAppCenterDBType()  == DBType.HGDB)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Emp ADD LeaderT VARCHAR(300) DEFAULT '' NULL   ");
                }
                else if (SystemConfig.getAppCenterDBType()  == DBType.MSSQL)
                {
                    DBAccess.RunSQL("ALTER TABLE [dbo].[Port_Emp] ADD [LeaderT] nvarchar(300)  DEFAULT ''  NULL");
                    //添加字段注释
                    DBAccess.RunSQL("EXEC sp_addextendedproperty 'MS_Description', N'直接主管','SCHEMA', N'dbo','TABLE', N'Port_Emp','COLUMN', N'LeaderT'");
                }
                // 处理人大金仓字段问题
                else if (SystemConfig.getAppCenterDBType()  == DBType.KingBaseR6)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Emp ADD LeaderT NVARCHAR(300) DEFAULT '' NULL");
                    //添加字段注释
                    DBAccess.RunSQL("COMMENT ON COLUMN Port_Emp.LeaderT IS '直接主管'");
                }
                else
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Emp ADD LeaderT NVARCHAR(300) DEFAULT '' NULL  ");
                }
                logInstallStep(STEP_INIT_PORT_DATA, "Port_Emp.LeaderT 字段添加成功");
            } else {
                logInstallStep(STEP_INIT_PORT_DATA, "Port_Emp.LeaderT 字段已存在");
            }
        } catch (Exception e) {
            logInstallError(STEP_INIT_PORT_DATA, "添加 Port_Emp.LeaderT 字段失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_INIT_PORT_DATA, "添加Port_Emp.LeaderT字段", e.getMessage()), e);
        }
        logInstallStep(STEP_INIT_PORT_DATA, "3.5-检查并添加 Port_Dept 扩展字段");
        try {
            if (DBAccess.IsExitsTableCol("Port_Dept", "LinkMan") == false)
            {
                logInstallStep(STEP_INIT_PORT_DATA, "添加 Port_Dept 项目相关字段（LinkMan, PrjNo, PrjName, PrjShortName）");
                if (SystemConfig.getAppCenterDBType() == DBType.Oracle ||  SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD LinkMan VARCHAR(50) DEFAULT '' NULL  ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjNo VARCHAR(50) DEFAULT '' NULL   ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjName VARCHAR(50) DEFAULT '' NULL  ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjShortName VARCHAR(50) DEFAULT '' NULL ");
                }
                else if (SystemConfig.getAppCenterDBType() == DBType.PostgreSQL || SystemConfig.getAppCenterDBType() == DBType.HGDB)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD LinkMan VARCHAR(50) DEFAULT '' NULL  ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjNo VARCHAR(50) DEFAULT '' NULL  ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjName VARCHAR(50) DEFAULT '' NULL   ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjShortName VARCHAR(50) DEFAULT ''   ");
                }
                else if (SystemConfig.getAppCenterDBType() == DBType.MSSQL)
                {
                    DBAccess.RunSQL("ALTER TABLE [dbo].[Port_Dept] ADD [LinkMan] nvarchar(50) DEFAULT '' NULL ");
                    DBAccess.RunSQL("EXEC sp_addextendedproperty 'MS_Description', N'部门联络员', 'SCHEMA', N'dbo','TABLE', N'Port_Dept','COLUMN', N'LinkMan'");

                    DBAccess.RunSQL("ALTER TABLE [dbo].[Port_Dept] ADD [PrjNo] nvarchar(50) DEFAULT '' NULL ");
                    DBAccess.RunSQL("EXEC sp_addextendedproperty 'MS_Description', N'项目编号', 'SCHEMA', N'dbo','TABLE', N'Port_Dept','COLUMN', N'PrjNo'");

                    //添加注释
                    DBAccess.RunSQL("ALTER TABLE [dbo].[Port_Dept] ADD [PrjName] nvarchar(50) DEFAULT '' NULL ");
                    DBAccess.RunSQL("EXEC sp_addextendedproperty 'MS_Description', N'项目名称', 'SCHEMA', N'dbo','TABLE', N'Port_Dept','COLUMN', N'PrjName'");

                    DBAccess.RunSQL("ALTER TABLE [dbo].[Port_Dept] ADD [PrjShortName] nvarchar(50) DEFAULT '' NULL ");
                    DBAccess.RunSQL("EXEC sp_addextendedproperty 'MS_Description', N'项目简称', 'SCHEMA', N'dbo','TABLE', N'Port_Dept','COLUMN', N'PrjShortName'");

                }
                // 处理人大金仓字段问题
                else if (SystemConfig.getAppCenterDBType() == DBType.KingBaseR6 || SystemConfig.getAppCenterDBType() == DBType.DM)
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD LinkMan NVARCHAR(50) DEFAULT '' NULL  ");
                    DBAccess.RunSQL("COMMENT ON COLUMN Port_Dept.LinkMan IS '部门联络员'");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjNo NVARCHAR(50) DEFAULT '' NULL ");
                    DBAccess.RunSQL("COMMENT ON COLUMN Port_Dept.PrjNo IS '项目编号'");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjName NVARCHAR(50) DEFAULT '' NULL ");
                    DBAccess.RunSQL("COMMENT ON COLUMN Port_Dept.PrjName IS '项目名称'");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjShortName NVARCHAR(50) DEFAULT '' NULL ");
                    DBAccess.RunSQL("COMMENT ON COLUMN Port_Dept.PrjShortName IS '项目简称'");
                }
                else
                {
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD LinkMan NVARCHAR(50) DEFAULT '' NULL COMMENT '部门联络员' ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjNo NVARCHAR(50) DEFAULT '' NULL COMMENT '项目编号' ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjName NVARCHAR(50) DEFAULT '' NULL COMMENT '项目名称' ");
                    DBAccess.RunSQL("ALTER TABLE Port_Dept ADD PrjShortName NVARCHAR(50) DEFAULT '' NULL COMMENT '项目简称' ");
                }
                logInstallStep(STEP_INIT_PORT_DATA, "Port_Dept 扩展字段添加成功");
            } else {
                logInstallStep(STEP_INIT_PORT_DATA, "Port_Dept 扩展字段已存在");
            }
        } catch (Exception e) {
            logInstallError(STEP_INIT_PORT_DATA, "添加 Port_Dept 扩展字段失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_INIT_PORT_DATA, "添加Port_Dept扩展字段", e.getMessage()), e);
        }

        logInstallStep(STEP_INIT_PORT_DATA, "3.6-执行初始化数据脚本");
        try {
            // 构建SQL脚本路径
            // jar包模式：使用ClassPath完整路径（需要包含META-INF/resources/前缀）
            // 非jar包模式：使用完整文件系统路径
            if (SystemConfig.isJarRun()) {
                sqlscript = "META-INF/resources/WF/Data/Install/SQLScript/Port_Inc_CH_RunModel_" + SystemConfig.getCCBPMRunModel().getValue() + ".sql";
            } else {
                sqlscript = bp.difference.SystemConfig.getPathOfData() + "Install/SQLScript/Port_Inc_CH_RunModel_" + SystemConfig.getCCBPMRunModel().getValue() + ".sql";
            }
            
            logInstallStep(STEP_INIT_PORT_DATA, "执行脚本: " + sqlscript);
            logInstallStep(STEP_INIT_PORT_DATA, "jar包模式: " + SystemConfig.isJarRun());
            
            // 在非jar包模式下检查文件是否存在
            if (!SystemConfig.isJarRun()) {
                File scriptFile = new File(sqlscript);
                if (!scriptFile.exists()) {
                    String errorMsg = "SQL脚本文件不存在: " + sqlscript;
                    logInstallError(STEP_INIT_PORT_DATA, errorMsg, null);
                    throw new RuntimeException(buildErrorMessage(STEP_INIT_PORT_DATA, "SQL脚本文件检查", errorMsg));
                }
            }
            
            DBAccess.RunSQLScript(sqlscript);
            logInstallStep(STEP_INIT_PORT_DATA, "初始化数据脚本执行成功");
        } catch (Exception e) {
            logInstallError(STEP_INIT_PORT_DATA, "执行初始化数据脚本失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_INIT_PORT_DATA, "执行SQL脚本: " + sqlscript, e.getMessage()), e);
        }

        logInstallStep(STEP_INIT_PORT_DATA, "3.7-登录默认管理员账号");
        try {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                // 使用配置的默认管理员账号
                String defaultAdminer = SystemConfig.getDefaultAdminer();
                logInstallStep(STEP_INIT_PORT_DATA, "Single模式，登录管理员: " + defaultAdminer);
                Emp empAdmin = new Emp(defaultAdminer);
                WebUser.setCurrentUser(empAdmin.getUserID());
                WebUser.SignInOfGener(empAdmin, "CH", false, false, null, null);
            }

            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
            {
                // 使用配置的默认管理员账号
                logInstallStep(STEP_INIT_PORT_DATA, "SAAS模式，登录管理员: " + SystemConfig.getDefaultAdminer());
                bp.wf.Dev2Interface.Port_Login(SystemConfig.getDefaultAdminer(), "100", null);
            }

            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.GroupInc)
            {
                // 使用配置的默认管理员账号
                logInstallStep(STEP_INIT_PORT_DATA, "GroupInc模式，登录管理员: " + SystemConfig.getDefaultAdminer());
                bp.wf.Dev2Interface.Port_Login(SystemConfig.getDefaultAdminer(), "100", null);
            }

            long stepEndTime = System.currentTimeMillis();
            logInstallStep(STEP_INIT_PORT_DATA, String.format("组织架构数据初始化完成，耗时: %d 毫秒", (stepEndTime - stepStartTime)));
        } catch (Exception e) {
            logInstallError(STEP_INIT_PORT_DATA, "登录默认管理员失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_INIT_PORT_DATA, "登录默认管理员", e.getMessage()), e);
        }

        // ========== 步骤3: 创建工作流核心表 ==========
        logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "开始创建工作流核心表...");
        stepStartTime = System.currentTimeMillis();
        String info = "BP.En.Entity";
        ArrayList al = ClassFactory.GetObjects(info);

        // 先创建关键表以保证列顺序
        try {
            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "4.1-创建关键工作流表（优先创建以保证列顺序）");

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 WF_FlowExt 表");
            FlowExt fe = new FlowExt();
            fe.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 WF_NodeExt 表");
            NodeExt ne = new NodeExt();
            ne.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 Sys_MapDtl 表");
            MapDtl mapdtl = new MapDtl();
            mapdtl.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 Sys_MapData 表");
            MapData mapData = new MapData();
            mapData.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 Sys_Enum 表");
            SysEnum sysenum = new SysEnum();
            sysenum.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 WF_NodeWorkCheck 表");
            NodeWorkCheck fwc = new NodeWorkCheck();
            fwc.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 Sys_MapAttr 表");
            MapAttr attr = new MapAttr();
            attr.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 WF_GenerWorkFlow 表");
            GenerWorkFlow gwf = new GenerWorkFlow();
            gwf.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "创建 WF_CH 表");
            CH ch = new CH();
            ch.CheckPhysicsTable();

            logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "关键工作流表创建完成");
        } catch (Exception e) {
            logInstallError(STEP_CREATE_WORKFLOW_TABLES, "创建关键工作流表失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_CREATE_WORKFLOW_TABLES, "创建关键工作流表", e.getMessage()), e);
        }

        // 批量创建所有工作流表
        logInstallStep(STEP_CREATE_WORKFLOW_TABLES, "4.2-批量创建所有工作流表");
        int totalTables = 0;
        int createdTables = 0;
        int skippedTables = 0;
        int failedTables = 0;

        for (Object obj : al)
        {
            Entity en = obj instanceof Entity ? (Entity)obj : null;
            if (en == null)
            {
                continue;
            }

            String clsName = en.toString();
            if (DataType.IsNullOrEmpty(clsName) == true)
            {
                continue;
            }

            if (clsName.contains("FlowSheet") == true)
            {
                continue;
            }
            if (clsName.contains("NodeSheet") == true)
            {
                continue;
            }
            if (clsName.contains("FlowFormTree") == true || clsName.contains("BP.CCIM"))
            {
                continue;
            }

            // 跳过抽象类和APP类
            switch (clsName.toUpperCase())
            {
                case "BP.WF.STARTWORK":
                case "BP.WF.WORK":
                case "BP.WF.GESTARTWORK":
                case "BP.EN.GENONAME":
                case "BP.EN.GETREE":
                case "BP.WF.GERpt":
                case "BP.WF.GEENTITY":
                case "BP.SYS.TSENTITYNONAME":
                    continue;
                default:
                    break;
            }

            if (clsName.toUpperCase().contains("BP.APP"))
            {
                continue;
            }

            // 如果不安装Demo，跳过Demo相关类
            if (!isInstallFlowDemo && (clsName.contains("BP.CN") || clsName.contains("BP.Demo")))
                {
                skippedTables++;
                continue;
            }

            String table = null;
            try
            {
                table = en.getEnMap().getPhysicsTable();
                if (table == null)
                {
                    continue;
                }
            }
            catch (java.lang.Exception e)
            {
                continue;
            }

            try
            {
                totalTables++;
                switch (table)
                {
                    case "WF_EmpWorks":
                    case "WF_GenerEmpWorkDtls":
                    case "WF_GenerEmpWorks":
                        skippedTables++;
                        continue;
                    case "Sys_Enum":
                        en.CheckPhysicsTable();
                        break;
                    default:
                        en.CheckPhysicsTable();
                        break;
                }
                createdTables++;

                // 每10个表输出一次进度
                if (createdTables % 10 == 0) {
                    logInstallStep(STEP_CREATE_WORKFLOW_TABLES, String.format("已创建 %d/%d 个表...", createdTables, totalTables));
                }
            }
            catch (java.lang.Exception e2)
            {
                failedTables++;
                logInstallWarning(STEP_CREATE_WORKFLOW_TABLES, String.format("创建表 %s 失败（非致命）: %s", table, e2.getMessage()));
            }
        }

        logInstallStep(STEP_CREATE_WORKFLOW_TABLES, String.format("批量创建表完成 - 总计: %d, 成功: %d, 跳过: %d, 失败: %d",
                totalTables, createdTables, skippedTables, failedTables));

        // ========== 步骤4: 注册枚举类型 ==========
        logInstallStep(STEP_REGISTER_ENUMS, "开始注册枚举类型...");
        stepStartTime = System.currentTimeMillis();
        int enumCount = 0;
        try {
            bp.sys.xml.EnumInfoXmls xmls = new bp.sys.xml.EnumInfoXmls();
            xmls.RetrieveAll();
            logInstallStep(STEP_REGISTER_ENUMS, String.format("发现 %d 个枚举类型需要注册", xmls.size()));

            for (bp.sys.xml.EnumInfoXml xml : xmls.ToJavaList())
            {
                SysEnums ses = new SysEnums();
                int count = ses.RetrieveByAttr(SysEnumAttr.EnumKey, xml.getKey());
                if (count > 0)
                {
                    continue;
                }
                ses.RegIt(xml.getKey(), xml.getVals());
                enumCount++;
            }

            long stepEndTime = System.currentTimeMillis();
            logInstallStep(STEP_REGISTER_ENUMS, String.format("枚举类型注册完成，新注册 %d 个，耗时: %d 毫秒", enumCount, (stepEndTime - stepStartTime)));
        } catch (Exception e) {
            logInstallError(STEP_REGISTER_ENUMS, "注册枚举类型失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_REGISTER_ENUMS, "注册枚举类型", e.getMessage()), e);
        }

        // ========== 步骤5: 创建视图 ==========
        logInstallStep(STEP_CREATE_VIEWS, "开始创建视图...");
        stepStartTime = System.currentTimeMillis();
        try {
            ReCreateView();
            long stepEndTime = System.currentTimeMillis();
            logInstallStep(STEP_CREATE_VIEWS, String.format("视图创建完成，耗时: %d 毫秒", (stepEndTime - stepStartTime)));
        } catch (Exception e) {
            logInstallError(STEP_CREATE_VIEWS, "创建视图失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_CREATE_VIEWS, "创建视图", e.getMessage()), e);
        }

        // ========== 步骤6: 初始化Demo数据 ==========
        logInstallStep(STEP_INIT_DEMO_DATA, "开始初始化Demo数据表...");
        stepStartTime = System.currentTimeMillis();

        try {
            logInstallStep(STEP_INIT_DEMO_DATA, "7.1-创建Demo表结构");
            if (DBAccess.IsExitsObject("Demo_BanJi") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_BanJi 表");
                sqlscript = "CREATE TABLE Demo_BanJi( ";
                sqlscript += "No varchar(20),";
                sqlscript += "Name varchar(50),";
                sqlscript += "BZR varchar(100)";
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }

            if (DBAccess.IsExitsObject("Demo_Student") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_Student 表");
                sqlscript = "CREATE TABLE Demo_Student( ";
                sqlscript += "No varchar(50),";
                sqlscript += "Name varchar(50),";
                sqlscript += "PWD varchar(50),";
                sqlscript += "Addr varchar(50),";
                sqlscript += "Tel varchar(50),";
                sqlscript += "Email varchar(50),";
                sqlscript += "FK_BanJi varchar(50),";
                if(SystemConfig.getAppCenterDBType() == DBType.PostgreSQL || SystemConfig.getAppCenterDBType() == DBType.HGDB) {
                    sqlscript += "Age integer,";
                    sqlscript += "XB integer,";
                    sqlscript += "ZZMM integer";
                } else if(SystemConfig.getAppCenterDBType() == DBType.DM
                        || SystemConfig.getAppCenterDBType() == DBType.Oracle
                        || SystemConfig.getAppCenterDBType() == DBType.KingBaseR6
                        || SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
                        || SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle) {
                    sqlscript += "Age int,";
                    sqlscript += "XB int,";
                    sqlscript += "ZZMM int";
                } else {
                    sqlscript += "Age int(11),";
                    sqlscript += "XB int(11),";
                    sqlscript += "ZZMM int(11)";
                }
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }
            if (DBAccess.IsExitsObject("Demo_KeMu") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_KeMu 表");
                sqlscript = "CREATE TABLE Demo_KeMu( ";
                sqlscript += "No varchar(80),";
                sqlscript += "Name varchar(50)";
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }
            if (DBAccess.IsExitsObject("Demo_PQ") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_PQ 表");
                sqlscript = "CREATE TABLE Demo_PQ( ";
                sqlscript += "No varchar(100),";
                sqlscript += "Name varchar(50)";
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }
            if (DBAccess.IsExitsObject("Demo_ShengFen") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_ShengFen 表");
                sqlscript = "CREATE TABLE Demo_ShengFen( ";
                sqlscript += "No varchar(100),";
                sqlscript += "Name varchar(100),";
                sqlscript += "Names varchar(100),";
                sqlscript += "JC varchar(50),";
                sqlscript += "FK_PQ varchar(50)";
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }
            if (DBAccess.IsExitsObject("Demo_City") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_City 表");
                sqlscript = "CREATE TABLE Demo_City( ";
                sqlscript += "No varchar(80),";
                sqlscript += "Name varchar(100),";
                sqlscript += "Names varchar(100),";
                if(SystemConfig.getAppCenterDBType() == DBType.PostgreSQL || SystemConfig.getAppCenterDBType() == DBType.HGDB) {
                    sqlscript += "Grade integer,";
                } else if(SystemConfig.getAppCenterDBType() == DBType.DM
                        || SystemConfig.getAppCenterDBType() == DBType.Oracle
                        || SystemConfig.getAppCenterDBType() == DBType.KingBaseR6
                        || SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
                        || SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle
                        || SystemConfig.getAppCenterDBType() == DBType.MSSQL) {
                    sqlscript += "Grade int,";
                } else {
                    sqlscript += "Grade int(11),";
                }
                sqlscript += "ShengFen varchar(100),";
                sqlscript += "FK_PQ varchar(100)";
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }
            if (DBAccess.IsExitsObject("Demo_Product") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_Product 表");
                sqlscript = "CREATE TABLE Demo_Product( ";
                sqlscript += "No varchar(100),";
                sqlscript += "Name varchar(100),";
                sqlscript += "GuiGe varchar(100)"; //规格.
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }
            if (DBAccess.IsExitsObject("Demo_Customer") == false)
            {
                logInstallStep(STEP_INIT_DEMO_DATA, "创建 Demo_Customer 表");
                sqlscript = "CREATE TABLE Demo_Customer( ";
                sqlscript += "No varchar(100),";
                sqlscript += "Name varchar(100),";
                sqlscript += "Linker varchar(100),";
                sqlscript += "Tel varchar(100),";
                sqlscript += "Addr varchar(100),";
                sqlscript += "RDT varchar(100)";
                sqlscript += ") ";
                DBAccess.RunSQL(sqlscript);
            }

            logInstallStep(STEP_INIT_DEMO_DATA, "7.2-执行公共数据初始化脚本");
            
            // 构建SQL脚本路径
            // jar包模式：使用ClassPath完整路径（需要包含META-INF/resources/前缀）
            // 非jar包模式：使用完整文件系统路径
            if (SystemConfig.isJarRun()) {
                sqlscript = "META-INF/resources/WF/Data/Install/SQLScript/InitPublicData.sql";
            } else {
                sqlscript = bp.difference.SystemConfig.getPathOfData() + "Install/SQLScript/InitPublicData.sql";
            }
            
            logInstallStep(STEP_INIT_DEMO_DATA, "执行脚本: " + sqlscript);
            logInstallStep(STEP_INIT_DEMO_DATA, "jar包模式: " + SystemConfig.isJarRun());
            
            // 在非jar包模式下检查文件是否存在
            if (!SystemConfig.isJarRun()) {
                File scriptFile = new File(sqlscript);
                if (!scriptFile.exists()) {
                    String errorMsg = "SQL脚本文件不存在: " + sqlscript;
                    logInstallError(STEP_INIT_DEMO_DATA, errorMsg, null);
                    throw new RuntimeException(buildErrorMessage(STEP_INIT_DEMO_DATA, "SQL脚本文件检查", errorMsg));
                }
            }
            
            DBAccess.RunSQLScript(sqlscript);
        } catch (Exception e) {
            logInstallError(STEP_INIT_DEMO_DATA, "初始化Demo数据表失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_INIT_DEMO_DATA, "创建Demo表或执行初始化脚本", e.getMessage()), e);
        }

        // 生成临时的WF_Emp数据和Demo数据
        if (isInstallFlowDemo)
        {
            logInstallStep(STEP_INIT_DEMO_DATA, "7.3-生成临时的WF_Emp数据和Demo数据");
            try {
                Emps emps = new Emps();
                emps.RetrieveAllFromDBSource();
                int i = 0;
                for (Emp emp : emps.ToJavaList())
                {
                    i++;
                    bp.wf.port.WFEmp wfEmp = new bp.wf.port.WFEmp();
                    wfEmp.Copy(emp);
                    wfEmp.setNo(emp.getUserID());

                    if (wfEmp.getTel().length() == 0)
                    {
                        wfEmp.setTel("82374939-6" + StringHelper.padLeft(String.valueOf(i), 2, '0'));
                    }

                    if (wfEmp.getIsExits())
                    {
                        wfEmp.Update();
                    }
                    else
                    {
                        wfEmp.Insert();
                    }
                }

                // 生成简历数据.
                for (Emp emp : emps.ToJavaList())
                {
                    for (int myIdx = 0; myIdx < 6; myIdx++)
                    {
                        String sql = "";
                        sql = "INSERT INTO Demo_Resume (OID,RefPK,NianYue,GongZuoDanWei,ZhengMingRen,BeiZhu,QT) ";
                        sql += "VALUES(" + DBAccess.GenerOID("Demo_Resume") + ",'" + emp.getUserID() + "','200" + myIdx + "-01','成都.驰骋" + myIdx + "公司','张三','表现良好','其他-" + myIdx + "无')";
                        DBAccess.RunSQL(sql);
                    }
                }

                DataTable dtStudent = DBAccess.RunSQLReturnTable("SELECT No FROM Demo_Student");
                for (DataRow dr : dtStudent.Rows)
                {
                    String no = dr.getValue(0).toString();
                    for (int myIdx = 0; myIdx < 6; myIdx++)
                    {
                        String sql = "";
                        sql = "INSERT INTO Demo_Resume (OID,RefPK,NianYue,GongZuoDanWei,ZhengMingRen,BeiZhu,QT) ";
                        sql += "VALUES(" + DBAccess.GenerOID("Demo_Resume") + ",'" + no + "','200" + myIdx + "-01','成都.驰骋" + myIdx + "公司','张三','表现良好','其他-" + myIdx + "无')";
                        DBAccess.RunSQL(sql);
                    }
                }
                GenerWorkFlowViewNY ny = new GenerWorkFlowViewNY();
                ny.CheckPhysicsTable();
                // 生成年度月份数据.
                String sqls = "";
                LocalDateTime dtNow = LocalDateTime.now();
                for (int num = 0; num < 12; num++)
                {
                    sqls = "@ INSERT INTO Pub_NY (No,Name) VALUES ('" + DateUtils.format(new Date(), "yyyy-MM")+ "','" + DateUtils.format(new Date(), "yyyy-MM") + "')  ";
                    dtNow = dtNow.plusMonths(1);
                }
                DBAccess.RunSQLs(sqls);

                long stepEndTime = System.currentTimeMillis();
                logInstallStep(STEP_INIT_DEMO_DATA, String.format("Demo数据生成完成，耗时: %d 毫秒", (stepEndTime - stepStartTime)));
            } catch (Exception e) {
                logInstallError(STEP_INIT_DEMO_DATA, "生成临时WF_Emp和Demo数据失败", e);
                throw new RuntimeException(buildErrorMessage(STEP_INIT_DEMO_DATA, "生成临时数据", e.getMessage()), e);
            }
        }

        // ========== 步骤7: 加载Demo流程模板 ==========
        if (isInstallFlowDemo && SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
        {
            logInstallStep(STEP_LOAD_DEMO_FLOW, "开始加载Demo流程模板...");
            stepStartTime = System.currentTimeMillis();
            try {
                Emp emp = new Emp("admin");
                WebUser.SignInOfGener(emp, "CH", false, false, null, null);
                bp.sys.base.Glo.WriteLineInfo("开始装载模板...");

                bp.wf.dts.LoadTemplete l = new bp.wf.dts.LoadTemplete();
                l.Do();

                long stepEndTime = System.currentTimeMillis();
                logInstallStep(STEP_LOAD_DEMO_FLOW, String.format("Demo流程模板加载完成，耗时: %d 毫秒", (stepEndTime - stepStartTime)));
            } catch (Exception e) {
                logInstallError(STEP_LOAD_DEMO_FLOW, "加载Demo流程模板失败", e);
                throw new RuntimeException(buildErrorMessage(STEP_LOAD_DEMO_FLOW, "加载Demo流程模板", e.getMessage()), e);
            }
        }

        if (!isInstallFlowDemo && SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
        {
            logInstallStep(STEP_LOAD_DEMO_FLOW, "不安装Demo，创建空白流程结构...");
            stepStartTime = System.currentTimeMillis();
            try {
                DBAccess.RunSQL("DELETE FROM WF_FlowSort ");
                FlowSort fs = new FlowSort();
                fs.setName("流程树");
                fs.setNo("1");
                fs.setParentNo("0");
                fs.Insert();

                fs = new FlowSort();
                fs.setNo("101");
                fs.setParentNo("1");
                fs.setName("日常办公类");
                fs.Insert();

                TemplateGlo.LoadFlowTemplate(fs.getNo(), SystemConfig.getPathOfData() + "Install/QingJiaFlowDemoInit.xml", ImpFlowTempleteModel.AsTempleteFlowNo);

                Flow fl = new Flow("001");
                fl.DoCheck();

                fs.setNo("102");
                fs.setParentNo("1");
                fs.setName("财务类");
                fs.Insert();

                fs.setNo("103");
                fs.setParentNo("1");
                fs.setName("人力资源类");
                fs.Insert();

                DBAccess.RunSQL("DELETE FROM Sys_FormTree ");
                SysFormTree ftree = new SysFormTree();
                ftree.setName("表单树");
                ftree.setNo("1");
                ftree.setParentNo("0");
                ftree.Insert();

                SysFormTree subFrmTree = new SysFormTree();
                subFrmTree.setName("流程独立表单");
                subFrmTree.setParentNo("1");
                subFrmTree.setNo("101");
                subFrmTree.Insert();

                subFrmTree = new SysFormTree();
                subFrmTree.setNo("102");
                subFrmTree.setName("常用信息管理");
                subFrmTree.setParentNo("1");
                subFrmTree.Insert();

                subFrmTree = new SysFormTree();
                subFrmTree.setName("常用单据");
                subFrmTree.setNo("103");
                subFrmTree.setParentNo("1");
                subFrmTree.Insert();

                long stepEndTime = System.currentTimeMillis();
                logInstallStep(STEP_LOAD_DEMO_FLOW, String.format("空白流程结构创建完成，耗时: %d 毫秒", (stepEndTime - stepStartTime)));
            } catch (Exception e) {
                logInstallError(STEP_LOAD_DEMO_FLOW, "创建空白流程结构失败", e);
                throw new RuntimeException(buildErrorMessage(STEP_LOAD_DEMO_FLOW, "创建空白流程结构", e.getMessage()), e);
            }
        }

        // 生成图片签名
        if (isInstallFlowDemo)
        {
            logInstallStep(STEP_LOAD_DEMO_FLOW, "生成图片签名...");
            try
            {
                //增加图片签名
                bp.wf.dts.GenerSiganture gs = new bp.wf.dts.GenerSiganture();
                gs.Do();
                logInstallStep(STEP_LOAD_DEMO_FLOW, "图片签名生成成功");
            }
            catch (java.lang.Exception e3)
            {
                logInstallWarning(STEP_LOAD_DEMO_FLOW, "图片签名生成失败（非致命）: " + e3.getMessage());
            }
        }

        // ========== 步骤8: 最终检查和数据处理 ==========
        logInstallStep(STEP_FINAL_CHECK, "开始最终检查和数据处理...");
        stepStartTime = System.currentTimeMillis();

        try {
            logInstallStep(STEP_FINAL_CHECK, "9.1-生成人员拼音");
            bp.wf.dts.GenerPinYinForEmp pinyin = new bp.wf.dts.GenerPinYinForEmp();
            pinyin.Do();
            logInstallStep(STEP_FINAL_CHECK, "人员拼音生成成功");
        } catch (Exception e) {
            logInstallWarning(STEP_FINAL_CHECK, "生成人员拼音失败（非致命）: " + e.getMessage());
        }

        try {
            logInstallStep(STEP_FINAL_CHECK, "9.2-更新外键字段长度");
            DBAccess.RunSQL("UPDATE Sys_MapAttr SET maxlen=100 WHERE LGType=2 AND MaxLen<100");
            DBAccess.RunSQL("UPDATE Sys_MapAttr SET maxlen=100 WHERE KeyOfEn='FK_Dept'");
            logInstallStep(STEP_FINAL_CHECK, "外键字段长度更新成功");
        } catch (Exception e) {
            logInstallWarning(STEP_FINAL_CHECK, "更新外键字段长度失败（非致命）: " + e.getMessage());
        }

        if (isInstallFlowDemo)
        {
            logInstallStep(STEP_FINAL_CHECK, "9.3-检查Demo流程完整性");
            try {
                Flows fls = new Flows();
                fls.RetrieveAllFromDBSource();
                int checkedFlows = 0;
                int failedFlows = 0;
                for (Flow fl : fls.ToJavaList())
                {
                    try
                    {
                        fl.DoCheck();
                        checkedFlows++;
                    }
                    catch (RuntimeException ex)
                    {
                        failedFlows++;
                        Log.DebugWriteError(ex.getMessage());
                        logInstallWarning(STEP_FINAL_CHECK, String.format("流程 %s 检查失败: %s", fl.getNo(), ex.getMessage()));
                    }
                }
                logInstallStep(STEP_FINAL_CHECK, String.format("流程完整性检查完成，检查 %d 个，失败 %d 个", checkedFlows, failedFlows));
            } catch (Exception e) {
                logInstallWarning(STEP_FINAL_CHECK, "流程完整性检查失败（非致命）: " + e.getMessage());
            }
        }

        try
        {
            if (DBAccess.IsExitsTableCol("Sys_MapData", "HtmlTemplateFile") == false)
            {
                String sql = "ALTER TABLE Sys_MapData ADD  HtmlTemplateFile TEXT ";
                if (SystemConfig.getAppCenterDBType() == DBType.Oracle){
                    sql="ALTER TABLE Sys_MapData ADD  HtmlTemplateFile CLOB ";
                }

                DBAccess.RunSQL(sql);
            }
            DBAccess.GetBigTextFromDB("Sys_MapData", "No", "001", "HtmlTemplateFile");
        }
        catch (Exception e)
        {
            throw new Exception("err@增加大文本字段列时出现异常;@异常信息:" + e.getMessage());
        }

        try
        {
            if (DBAccess.IsExitsTableCol("WF_WorkOpt", "ShiftTo") == false)
            {
                String sql = "ALTER TABLE WF_WorkOpt ADD  ShiftTo VARCHAR(100) ";
                DBAccess.RunSQL(sql);
            }
            if (DBAccess.IsExitsTableCol("WF_WorkOpt", "ShiftNote") == false)
            {
                String sql = "ALTER TABLE WF_WorkOpt ADD  ShiftNote  text ";
                if (SystemConfig.getAppCenterDBType() == DBType.Oracle){
                    sql="ALTER TABLE WF_WorkOpt ADD  HtmlTemplateFile CLOB ";
                }
                DBAccess.RunSQL(sql);
            }
        }
        catch (Exception e)
        {
            throw new Exception("err@检查工作处理器表的ShiftTo和ShiftNote字段时出现异常;@异常信息:" + e.getMessage());
        }

        try
        {
            switch(SystemConfig.getAppCenterDBType()){
                case PostgreSQL:
                case HGDB:
                case MSSQL:
                case DM:
                case Oracle:
                case KingBaseR3:
                case KingBaseR6:
                case KingBaseR8:
                case GBASE8CByOracle:
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "UrlPath") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  UrlPath VARCHAR(500)");

                    if (DBAccess.IsExitsTableCol("GPM_Menu", "path") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  path VARCHAR(50)");

                    if (DBAccess.IsExitsTableCol("GPM_Menu", "Alias") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  Alias VARCHAR(500)");

                    if (DBAccess.IsExitsTableCol("GPM_Menu", "IframeOpenType") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  IframeOpenType VARCHAR(50)");
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "IframeOpenTypeT") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  IframeOpenTypeT VARCHAR(200)");
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "IframeOpenTypeT") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  IframeOpenTypeT VARCHAR(200)");
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "ModuleNoT") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  ModuleNoT VARCHAR(200)");
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "EnName") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  EnName VARCHAR(300)");
                    break;
                default:
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "UrlPath") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  UrlPath VARCHAR(500) COMMENT 'Vue文件路径'");
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "path") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  path VARCHAR(50) COMMENT 'path'");
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "Alias") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  Alias VARCHAR(500) COMMENT '别名'");
                    if (DBAccess.IsExitsTableCol("GPM_Menu", "IframeOpenType") == false)
                        DBAccess.RunSQL( "ALTER TABLE GPM_Menu ADD  IframeOpenType VARCHAR(50) COMMENT 'iframe打开方式'");

                    if (DBAccess.IsExitsTableCol("GPM_Menu", "IframeOpenTypeT") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  IframeOpenTypeT VARCHAR(200) COMMENT 'iframe打开方式'");

                    if (DBAccess.IsExitsTableCol("GPM_Menu", "IframeOpenTypeT") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  IframeOpenTypeT VARCHAR(200) COMMENT 'iframe打开方式'");

                    if (DBAccess.IsExitsTableCol("GPM_Menu", "ModuleNoT") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  ModuleNoT VARCHAR(200) COMMENT '隶属模块编号'");

                    if (DBAccess.IsExitsTableCol("GPM_Menu", "EnName") == false)
                        DBAccess.RunSQL("ALTER TABLE GPM_Menu ADD  EnName VARCHAR(300) COMMENT '对应的实体类'");
                    break;
            }

        }
        catch (Exception e)
        {
            throw new Exception("err@检查菜单表的字段时出现异常;@异常信息:" + e.getMessage());
        }

        try
        {
            if (DBAccess.IsExitsTableCol("Sys_FormTree", "ShortName") == false)
            {
                String sql = "ALTER TABLE Sys_FormTree ADD  ShortName VARCHAR(200)";
                if(supportsComments())
                    sql += " COMMENT '简称'";
                DBAccess.RunSQL(sql);
            }
            if (DBAccess.IsExitsTableCol("Sys_FormTree", "DomainExt") == false)
            {
                String sql = "ALTER TABLE Sys_FormTree ADD  DomainExt  VARCHAR(100) ";
                if(supportsComments())
                    sql += " COMMENT '域/系统编号'";
                DBAccess.RunSQL(sql);
            }
        }
        catch (Exception e)
        {
            throw new Exception("err@检查表单树的字段时出现异常;@异常信息:" + e.getMessage());
        }

        try
        {
            if (DBAccess.IsExitsTableCol("Sys_FormTree", "DirType") == false)
            {
                String sql = "ALTER TABLE Sys_FormTree ADD  DirType INTEGER";
                if(supportsComments())
                    sql += " COMMENT '目录类型'";
                DBAccess.RunSQL(sql);
            }
        }
        catch (Exception e)
        {
            throw new Exception("err@检查流程类别表的字段时出现异常;@异常信息:" + e.getMessage());
        }

        try
        {
            //流程共享
            if (DBAccess.IsExitsTableCol("WF_Flow", "ShareSln") == false)
            {
                String sql = "ALTER TABLE WF_Flow ADD  ShareSln INTEGER";
                if(supportsComments())
                    sql += " COMMENT '流程共享方案'";
                DBAccess.RunSQL(sql);
            }
            //表单共享
            if (DBAccess.IsExitsTableCol("Sys_MapData", "ShareSln") == false)
            {
                String sql = "ALTER TABLE Sys_MapData ADD  ShareSln INTEGER";
                if(supportsComments())
                    sql += " COMMENT '表单共享方案'";
                DBAccess.RunSQL(sql);
            }
            //显示列
            if (DBAccess.IsExitsTableCol("Sys_MapData", "ShowColModel") == false)
            {
                String sql = "ALTER TABLE Sys_MapData ADD  ShowColModel INTEGER";
                if(supportsComments())
                    sql += " COMMENT '显示列'";
                DBAccess.RunSQL(sql);
            }
        }
        catch (Exception e)
        {
            throw new Exception("err@检查表单共享、流程共享字段时出现异常;@异常信息:" + e.getMessage());
        }

        try
        {
            if (DBAccess.IsExitsTableCol("WF_Node", "CancelNodes") == false)
            {
                String sql = "ALTER TABLE WF_Node ADD  CancelNodes VARCHAR(200)";
                if(supportsComments())
                    sql += " COMMENT '可撤销的节点'";
                DBAccess.RunSQL(sql);
            }
        }
        catch (Exception e)
        {
            throw new Exception("err@检查WF_Node表中[CancelNodes]字段时出现异常;@异常信息:" + e.getMessage());
        }

        try
        {
            //SQL脚本内容
            if (DBAccess.IsExitsTableCol("Frm_Method", "SQLScript") == false)
            {
                String sql = "ALTER TABLE Frm_Method ADD  SQLScript TEXT";
                if(SystemConfig.getAppCenterDBType() == DBType.Oracle || SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle)
                    sql="ALTER TABLE Frm_Method ADD  SQLScript CLOB";
                if(supportsComments())
                    sql += " COMMENT 'SQL脚本内容'";
                DBAccess.RunSQL(sql);
            }
            //JS脚本内容
            if (DBAccess.IsExitsTableCol("Frm_Method", "JSScript") == false)
            {
                String sql = "ALTER TABLE Frm_Method ADD  JSScript TEXT";
                if(SystemConfig.getAppCenterDBType() == DBType.Oracle || SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle)
                    sql="ALTER TABLE Frm_Method ADD  JSScript CLOB ";
                if(supportsComments())
                    sql += " COMMENT 'JS脚本内容'";
                DBAccess.RunSQL(sql);
            }
            //TS脚本内容
            if (DBAccess.IsExitsTableCol("Frm_Method", "TSScript") == false)
            {
                String sql = "ALTER TABLE Frm_Method ADD  TSScript TEXT";
                if(SystemConfig.getAppCenterDBType() == DBType.Oracle || SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle)
                    sql="ALTER TABLE Frm_Method ADD  TSScript CLOB";
                if(supportsComments())
                    sql += " COMMENT 'TS脚本内容'";
                DBAccess.RunSQL(sql);
            }
            //执行按钮
            if (DBAccess.IsExitsTableCol("Frm_Method", "BtnDoneText") == false)
            {
                String sql = "ALTER TABLE Frm_Method ADD  BtnDoneText VARCHAR(100)";
                if(supportsComments())
                    sql += " COMMENT '执行按钮'";
                DBAccess.RunSQL(sql);
            }
        }
        catch (Exception e)
        {
            throw new Exception("err@检查检查SQL、JS、TS字段时出现异常;@异常信息:" + e.getMessage());
        }

        logInstallStep(STEP_FINAL_CHECK, "9.4-处理密码加密");
        try {
            String pass = SystemConfig.getUserDefaultPass();
            if (SystemConfig.getIsPasswordEncryptionType().equals("1")){
                pass = bp.tools.MD5Utill.HmacMd5Encode(pass);//bp.tools.Encodes.encodeBase64(pass);
                logInstallStep(STEP_FINAL_CHECK, "使用MD5加密方式");
            }else if(SystemConfig.getIsPasswordEncryptionType().equals("2")){
                pass= BCryptUtils.hashpw(pass);
                logInstallStep(STEP_FINAL_CHECK, "使用BCrypt加密方式");
            } else {
                logInstallStep(STEP_FINAL_CHECK, "使用明文密码（不推荐）");
            }

            DBAccess.RunSQL("UPDATE Port_Emp SET Pass='" + pass + "'");
            logInstallStep(STEP_FINAL_CHECK, "密码加密处理完成");
        } catch (Exception e) {
            logInstallError(STEP_FINAL_CHECK, "密码加密处理失败", e);
            throw new RuntimeException(buildErrorMessage(STEP_FINAL_CHECK, "处理密码加密", e.getMessage()), e);
        }

        // ========== 安装完成总结 ==========
        long installEndTime = System.currentTimeMillis();
        long totalTimeSeconds = (installEndTime - installStartTime) / 1000;
        long minutes = totalTimeSeconds / 60;
        long seconds = totalTimeSeconds % 60;

        logInstallStep("", "═══════════════════════════════════════════════════");
        logInstallStep("", "驰骋BPM系统数据库安装完成！");
        logInstallStep("", String.format("总耗时: %d 分 %d 秒", minutes, seconds));
        logInstallStep("", "数据库类型: " + SystemConfig.getAppCenterDBType());
        logInstallStep("", "运行模式: " + SystemConfig.getCCBPMRunModel());
        logInstallStep("", "是否安装Demo: " + (isInstallFlowDemo ? "是" : "否"));
        logInstallStep("", "═══════════════════════════════════════════════════");
    }

    /**
     * 支持字段注释的数据库类型
     * @return
     */
    private static boolean supportsComments() {
        DBType dbType = SystemConfig.getAppCenterDBType();
        return SystemConfig.isMySQLFamily(dbType) || dbType == DBType.GBASE8CByOracle;
    }

    /**
     * 重新创建视图
     * @throws Exception 创建视图过程中的异常
     */
    public static void ReCreateView() throws Exception {
        bp.wf.template.CCRole cc = new CCRole();
        cc.CheckPhysicsTable();

        bp.wf.CCList list = new CCList();
        list.CheckPhysicsTable();

        if (DBAccess.IsExitsTableCol("WF_GenerWorkerList", "FK_NodeText") == true)
        {
            DBAccess.RenameTableField("WF_GenerWorkerList", "FK_NodeText", "NodeName");
            DBAccess.RenameTableField("WF_GenerWorkerList", "FK_EmpTex", "EmpName");
            DBAccess.RenameTableField("WF_GenerWorkerList", "FK_DeptT", "DeptName");
        }

        if (DBAccess.IsExitsObject("WF_EmpWorks") == true)
        {
            DBAccess.RunSQL("DROP VIEW WF_EmpWorks");
        }

        if (DBAccess.IsExitsObject("V_WF_Delay") == true)
        {
            DBAccess.RunSQL("DROP VIEW V_WF_Delay");
        }

        if (DBAccess.IsExitsObject("V_FlowStarter") == true)
        {
            DBAccess.RunSQL("DROP VIEW V_FlowStarter");
        }

        if (DBAccess.IsExitsObject("V_FlowStarterBPM") == true)
        {
            DBAccess.RunSQL("DROP VIEW V_FlowStarterBPM");
        }

        if (DBAccess.IsExitsObject("V_TOTALCH") == true)
        {
            DBAccess.RunSQL("DROP VIEW V_TOTALCH");
        }

        if (DBAccess.IsExitsObject("V_TOTALCHYF") == true)
        {
            DBAccess.RunSQL("DROP VIEW V_TOTALCHYF");
        }

        if (DBAccess.IsExitsObject("V_TotalCHWeek") == true)
        {
            DBAccess.RunSQL("DROP VIEW V_TotalCHWeek");
        }

        if (DBAccess.IsExitsObject("WF_Todolist") == true)
        {
            DBAccess.RunSQL("DROP VIEW WF_Todolist");
        }

        String prix = "";
        if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
        {
            prix = "";
        }

        // 构建SQL脚本路径
        String sqlscript = "";
        if (SystemConfig.isJarRun()) {
            switch (bp.difference.SystemConfig.getAppCenterDBType())
            {
                case Oracle:
                case DM:
                case KingBaseR3:
                case KingBaseR6:
                case GBASE8CByOracle:
                    sqlscript = "META-INF/resources/WF/Data/Install/SQLScript/InitView_Ora" + prix + ".sql";
                    break;
                case MSSQL:
                case Informix:
                    sqlscript = "META-INF/resources/WF/Data/Install/SQLScript/InitView_SQL" + prix + ".sql";
                    break;
                case MySQL:
                case KingBaseR6ForMySQL:
                    sqlscript = "META-INF/resources/WF/Data/Install/SQLScript/InitView_MySQL" + prix + ".sql";
                    break;
                case PostgreSQL:
                case UX:
                case HGDB:
                    sqlscript = "META-INF/resources/WF/Data/Install/SQLScript/InitView_PostgreSQL" + prix + ".sql";
                    break;
                default:
                    break;
            }
        } else {
            switch (bp.difference.SystemConfig.getAppCenterDBType())
            {
                case Oracle:
                case DM:
                case KingBaseR3:
                case KingBaseR6:
                case GBASE8CByOracle:
                    sqlscript = bp.difference.SystemConfig.getPathOfData() + "Install/SQLScript/InitView_Ora" + prix + ".sql";
                    break;
                case MSSQL:
                case Informix:
                    sqlscript = bp.difference.SystemConfig.getPathOfData() + "Install/SQLScript/InitView_SQL" + prix + ".sql";
                    break;
                case MySQL:
                case KingBaseR6ForMySQL:
                    sqlscript = bp.difference.SystemConfig.getPathOfData() + "Install/SQLScript/InitView_MySQL" + prix + ".sql";
                    break;
                case PostgreSQL:
                case UX:
                case HGDB:
                    sqlscript = bp.difference.SystemConfig.getPathOfData() + "Install/SQLScript/InitView_PostgreSQL" + prix + ".sql";
                    break;
                default:
                    break;
            }
        }

        if (sqlscript != null && !sqlscript.isEmpty()) {
            bp.da.Log.DebugWriteInfo("执行初始化视图脚本: " + sqlscript);
            bp.da.Log.DebugWriteInfo("jar包模式: " + SystemConfig.isJarRun());
            
            // 在非jar包模式下检查文件是否存在
            if (!SystemConfig.isJarRun()) {
                File scriptFile = new File(sqlscript);
                if (!scriptFile.exists()) {
                    String errorMsg = "SQL脚本文件不存在: " + sqlscript;
                    throw new RuntimeException("初始化视图失败 - " + errorMsg);
                }
            }
            
            DBAccess.RunSQLScript(sqlscript);
        }
    }

}
