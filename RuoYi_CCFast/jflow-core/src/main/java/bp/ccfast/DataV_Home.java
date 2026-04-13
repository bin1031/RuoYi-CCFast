package bp.ccfast;

import bp.da.*;
import bp.difference.handler.DirectoryPageBase;
import bp.sys.*;
import bp.web.*;
import bp.port.*;
import bp.en.*;
import bp.wf.rpt.*;
import bp.difference.*;
import bp.wf.data.*;
import bp.wf.admin.*;
import bp.wf.template.*;
import bp.wf.httphandler.*;
import bp.wf.*;

/**
 页面功能实体

 */
public class DataV_Home extends DirectoryPageBase
{
    /**
     页面功能实体

     */
    public DataV_Home()
    {
    }
    //C# TO JAVA CONVERTER TODO TASK: There is no preprocessor in Java:
    ///#region 管理员.
    public final String Admin_GenerFlowInfo()
    {
        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","待办");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE WFState=2"));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-clock");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","退回");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE WFState=5"));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","完成");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE WFState=3"));
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-check");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","草稿");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE WFState=1"));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-note");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","冻结");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE WFState=7"));
        dr.setValue("fontColor","#1890ff");
        dr.setValue("icon","icon-bell");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","移交");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE WFState=6"));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-login");
        dt.Rows.add(dr);
        return bp.tools.Json.ToJson(dt);
    }
    public final String Admin_TemplateInfo()
    {
        String orgExp = "";
        if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
        {
            orgExp = " AND OrgNo='" + WebUser.getOrgNo() + "'";
        }

        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","流程模板");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_Flow WHERE 1=1 " + orgExp));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-clock");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","节点数");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM WF_Node WHERE 1=1"));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","表单数");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM Sys_MapData WHERE 1=1  " + orgExp));
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-check");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","部门数");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM Port_Dept WHERE 1=1 " + orgExp));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-note");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","人员数");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM Port_Emp WHERE 1=1 " + orgExp));
        dr.setValue("fontColor","#1890ff");
        dr.setValue("icon","icon-bell");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","岗位");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT count(*) as Num FROM Port_Station WHERE 1=1 " + orgExp));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-login");
        dt.Rows.add(dr);
        return bp.tools.Json.ToJson(dt);
    }

    /**
     部门流程发起分布

     @return
     */
    public final String Admin_DeptStartFlows()
    {
        String orgExp = "";
        if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
        {
            orgExp = " AND OrgNo='" + WebUser.getOrgNo() + "'";
        }
        String sql = "SELECT DeptName, COUNT(*) AS Num  FROM WF_GenerWorkFlow WHERE DeptName!='' " + orgExp + " GROUP BY DeptName";
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        normalizeTwoColumnGroupStats(dt, "DeptName");
        return bp.tools.Json.ToJson(dt);
    }
    public final String Admin_StartFlows()
    {
        String orgExp = "";
        if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
        {
            orgExp = " AND OrgNo='" + WebUser.getOrgNo() + "'";
        }
        String sql = "SELECT FlowName, COUNT(*) AS Num  FROM WF_GenerWorkFlow  WHERE FlowName!='' " + orgExp + " GROUP BY FlowName";
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        normalizeTwoColumnGroupStats(dt, "FlowName");
        return bp.tools.Json.ToJson(dt);
    }
    ///#endregion 管理员.

    /**
     单据信息

     @return
     */
    public final String EmpHome_MyBillInfo() throws Exception {
        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","单据待办");
        dr.setValue("exp",bp.ccbill.Dev2Interface.DB_Todolist());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-clock");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","单据退回");
        dr.setValue("exp",bp.ccbill.Dev2Interface.DB_Todolist());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","单据未完成");
        dr.setValue("exp",bp.ccbill.Dev2Interface.DB_Todolist());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-minus");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","已完成");
        dr.setValue("exp",bp.ccbill.Dev2Interface.DB_Todolist());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-notebook");
        dt.Rows.add(dr);
        return bp.tools.Json.ToJson(dt);
    }
    /**
     待办分布

     @return
     */
    public final String EmpHome_TodolistByNodeName()
    {
        String sql = "SELECT NodeName, Count(*) as Num FROM WF_GenerWorkerList WHERE IsPass=0 AND FK_Emp='"+WebUser.getNo()+"' group by NodeName";
        sql = bp.difference.Glo.DealExp(sql, null);
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        normalizeTwoColumnGroupStats(dt, "NodeName");
        return bp.tools.Json.ToJson(dt);
    }

    /**
     我的发起数

     @return
     */
    public final String EmpHome_MyStart() throws Exception {
        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","发起总数");
        dr.setValue("exp",Dev2Interface.getMyStartRuning());
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-paper-plane");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","已完成");
        dr.setValue("exp",Dev2Interface.getTodolistComplete());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","未完成");
        dr.setValue("exp",Dev2Interface.getTodolistRuning());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","按期完成");
        dr.setValue("exp","0");
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","逾期完成");
        dr.setValue("exp","0");
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","按期完成率");
        dr.setValue("exp","0");
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","上月新增");
        dr.setValue("exp",Dev2Interface.getLastMonthMyStartRuning());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","本月新增");
        dr.setValue("exp",Dev2Interface.getMonthMyStartRuning());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","昨日新增");
        dr.setValue("exp",Dev2Interface.getYesMyStartRuning());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","今日新增");
        dr.setValue("exp",Dev2Interface.getTodayMyStartRuning());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);
        return bp.tools.Json.ToJson(dt);
    }

    /**
     我的待办信息

     @return
     */
    public final String EmpHome_MyTodolist() throws Exception {
        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","待办");
        dr.setValue("exp",Dev2Interface.getTodolistEmpWorks());
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-clock");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","退回");
        dr.setValue("exp",Dev2Interface.getTodolistReturnNum());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);


        dr = dt.NewRow();
        dr.setValue("title","挂起");
        dr.setValue("exp",Dev2Interface.getTodolistHungupNum());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","会签");
        dr.setValue("exp",Dev2Interface.getTodolistHuiQian());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);


        dr = dt.NewRow();
        dr.setValue("title","未读");
        dr.setValue("exp",Dev2Interface.getTodolistUnRead());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","移交");
        dr.setValue("exp",Dev2Interface.getShiftlistNum());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","抄送");
        dr.setValue("exp",Dev2Interface.getCCListUnRead());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","昨日新增");
        dr.setValue("exp",Dev2Interface.getYesTodolistWorks());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","今日新增");
        dr.setValue("exp",Dev2Interface.getTodayTodolistWorks());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        return bp.tools.Json.ToJson(dt);
    }
    /**
     已完成

     @return
     */
    public final String EmpHome_MyComplate() throws Exception {
        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","累计已完成");
        dr.setValue("exp",Dev2Interface.getTodolistComplete());
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-check");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","正常结束");
        dr.setValue("exp",Dev2Interface.getComlistComplete());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","非正常结束");
        dr.setValue("exp",Dev2Interface.getOverlistComplete());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","按期完成");
        dr.setValue("exp","0");
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","逾期完成");
        dr.setValue("exp","0");
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","按期完成率");
        dr.setValue("exp","0");
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","昨日新增");
        dr.setValue("exp",Dev2Interface.getYeslistComplete());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","今日新增");
        dr.setValue("exp",Dev2Interface.getTodaylistComplete());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);
        return bp.tools.Json.ToJson(dt);
    }
    public final String EmpHome_MyRuning() throws Exception {
        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","在途数");
        dr.setValue("exp",Dev2Interface.getTodolistRuning());
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-hourglass");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","退回中");
        dr.setValue("exp",Dev2Interface.getTodolistReturnNum());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","移交中");
        dr.setValue("exp",Dev2Interface.getShiftlistNum());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","逾期中");
        dr.setValue("exp",Dev2Interface.getTodolistOverWorkNum());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","挂起中");
        dr.setValue("exp",Dev2Interface.getTodolistHungupNum());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        return bp.tools.Json.ToJson(dt);
    }

    /**
     统计

     @return
     */
    public final String EmpHome_TongJi()
    {
        DataTable dt = new DataTable();
        dt.Columns.Add("title");
        dt.Columns.Add("exp");
        dt.Columns.Add("fontColor");
        dt.Columns.Add("icon");

        DataRow dr = dt.NewRow();
        dr.setValue("title","发起数(累计)");
        dr.setValue("exp",DBAccess.RunSQLReturnValInt("SELECT COUNT(*) AS Num FROM WF_GenerWorkFlow WHERE Starter='" + WebUser.getNo() + "' AND WFState >1 "));
        dr.setValue("fontColor","black");
        dr.setValue("icon","icon-clock");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","退回");
        dr.setValue("exp",Dev2Interface.getTodolistReturnNum());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","未完成");
        dr.setValue("exp",Dev2Interface.getTodolistRuning());
        dr.setValue("fontColor","red");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);

        dr = dt.NewRow();
        dr.setValue("title","未读");
        dr.setValue("exp",Dev2Interface.getTodolistUnRead());
        dr.setValue("fontColor","yellow");
        dr.setValue("icon","icon-action-undo");
        dt.Rows.add(dr);
        return bp.tools.Json.ToJson(dt);
    }

    ///#region 我的-流程动态组件.
    /**
     自定义组件-流程动态
     更多打开近期就好.

     @return
     */
    public final String Self_MovementFlow_My()
    {
        String sql = "";
        switch (SystemConfig.getAppCenterDBType())
        {
            case MySQL:
            case KingBaseR6ForMySQL:
            case DM:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  LIMIT 20";
                break;
            case MSSQL:
                sql = "SELECT Top 20 SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1  AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  ";
                break;
            case KingBaseR8:
            case KingBaseR6:
            case KingBaseR3:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  FETCH FIRST 20 ROWS ONLY ";
                break;
            case Oracle:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' AND  ROWNUM <= 20 ORDER BY SendDT DESC ";
                break;
            default:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  LIMIT 20";
                break;
        }
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        normalizeMovementFlowColumns(dt);
        return bp.tools.Json.ToJson(dt);
    }
    /**
     流程动态-更多

     @return
     */
    public final String Self_MovementFlow_More()
    {
        String sql = "";
        switch (SystemConfig.getAppCenterDBType())
        {
            case MySQL:
            case KingBaseR6ForMySQL:
            case DM:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  LIMIT 20";
                break;
            case MSSQL:
                sql = "SELECT Top 20 SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1  AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  ";
                break;
            case KingBaseR8:
            case KingBaseR6:
            case KingBaseR3:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  FETCH FIRST 20 ROWS ONLY ";
                break;
            case Oracle:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' AND  ROWNUM <= 20 ORDER BY SendDT DESC ";
                break;
            default:
                sql = "SELECT SendDT,Sender,WFState,TodoEmps,FlowName,NodeName,WorkID,Title,StarterName,Starter FROM WF_GenerWorkFlow WHERE WFState >1 AND TodoEmps LIKE '%" + WebUser.getNo() + ",%' ORDER BY SendDT DESC  LIMIT 20";
                break;
        }
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        normalizeMovementFlowColumns(dt);
        return bp.tools.Json.ToJson(dt);
    }

    /**
     * 分组统计两列（名称 + Num）适配不同数据库返回的列名大小写
     */
    private static void normalizeTwoColumnGroupStats(DataTable dt, String nameColumnPascal) {
        if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.UpperCase) {
            dt.Columns.get(nameColumnPascal.toUpperCase()).ColumnName = nameColumnPascal;
            dt.Columns.get("NUM").ColumnName = "Num";
        }
        if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.Lowercase) {
            dt.Columns.get(nameColumnPascal.toLowerCase()).ColumnName = nameColumnPascal;
            dt.Columns.get("num").ColumnName = "Num";
        }
    }

    /**
     * 流程动态查询列适配不同数据库返回的列名大小写
     */
    private static void normalizeMovementFlowColumns(DataTable dt) {
        if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.UpperCase) {
            dt.Columns.get("SENDDT").ColumnName = "SendDT";
            dt.Columns.get("SENDER").ColumnName = "Sender";
            dt.Columns.get("WFSTATE").ColumnName = "WFState";
            dt.Columns.get("TODOEMPS").ColumnName = "TodoEmps";
            dt.Columns.get("FLOWNAME").ColumnName = "FlowName";
            dt.Columns.get("NODENAME").ColumnName = "NodeName";
            dt.Columns.get("WORKID").ColumnName = "WorkID";
            dt.Columns.get("TITLE").ColumnName = "Title";
            dt.Columns.get("STARTERNAME").ColumnName = "StarterName";
            dt.Columns.get("STARTER").ColumnName = "Starter";
        }
        if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.Lowercase) {
            dt.Columns.get("senddt").ColumnName = "SendDT";
            dt.Columns.get("sender").ColumnName = "Sender";
            dt.Columns.get("wfstate").ColumnName = "WFState";
            dt.Columns.get("todoemps").ColumnName = "TodoEmps";
            dt.Columns.get("flowname").ColumnName = "FlowName";
            dt.Columns.get("nodename").ColumnName = "NodeName";
            dt.Columns.get("workid").ColumnName = "WorkID";
            dt.Columns.get("title").ColumnName = "Title";
            dt.Columns.get("startername").ColumnName = "StarterName";
            dt.Columns.get("starter").ColumnName = "Starter";
        }
    }
    ///#endregion 流程动态组件.

}
