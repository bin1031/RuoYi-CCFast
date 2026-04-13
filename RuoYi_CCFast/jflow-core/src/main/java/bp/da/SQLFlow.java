package bp.da;

import bp.difference.SystemConfig;
import bp.sys.CCBPMRunModel;
import bp.web.WebUser;
import com.alibaba.fastjson2.JSON;

import java.util.Hashtable;

public class SQLFlow {
    public SQLFlow() { }

    public static Paras Gener_Flow(String mark, Hashtable ht ) throws Exception {
        Paras paras = new Paras();
        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();
        String dbStr = bp.difference.SystemConfig.getAppCenterDBVarStr();
        //流程类别
        //流程类别
        if (mark.equals("Flow_FlowSorts") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,ParentNo FROM WF_FlowSort Order by NO,Idx  ";
                return paras;
            }
            paras.SQL = "SELECT No,Name,ParentNo FROM WF_FlowSort WHERE OrgNo= " + dbStr + "OrgNo Order By NO,Idx ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //流程列表
        if (mark.equals("Flow_Flows") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FlowSort GroupNo FROM WF_Flow Order By Idx ";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FlowSort GroupNo FROM WF_Flow WHERE OrgNo= " + dbStr + "OrgNo Order By Idx ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        if (mark.equals("Flow_FlowsByFlowSort") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FlowSort AS ParentNo FROM WF_Flow WHERE FK_FlowSort="+dbStr+"FK_FlowSort Order By Idx ";
                paras.Add("FK_FlowSort", key);
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FlowSort AS ParentNo FROM WF_Flow WHERE FK_FlowSort="+dbStr+"FK_FlowSort  AND OrgNo= " + dbStr + "OrgNo Order By Idx ";
            paras.Add("FK_FlowSort", key);
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }

        if(mark.equals("Fow_FlowSearchKey")){
            if (bp.difference.SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name FROM WF_Flow WHERE Name LIKE " + dbStr + "SearchKey AND OrgNo=" + dbStr + "OrgNo Order By Idx ";
                paras.Add("SearchKey", "%" + key + "%");
                paras.Add("OrgNo", WebUser.getOrgNo());
                return paras;
            }
            paras.SQL = " SELECT No,Name FROM WF_Flow WHERE Name LIKE " + dbStr + "SearchKey Order By Idx  ";
            paras.Add("SearchKey", "%" + key + "%");
            return paras;
        }
         //   #endregion 流程列表.

        //节点列表
        if (mark.equals("Flow_Nodes") == true)
        {
            paras.SQL = "SELECT NodeID as No,Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow Order by Step ";
            Object flowNoObj = ht.get("FK_Flow");
            if (flowNoObj == null) {
                flowNoObj = ht.get("FlowNo");
            }
            if (flowNoObj == null) {
                flowNoObj = ht.get("No");
            }
            if(flowNoObj == null){
                throw new Exception("err@没有传入流程编号，无法查询节点列表。打印传入的参数：【"+ JSON.toJSONString(ht) +"】");
            }
            paras.Add("FK_Flow", flowNoObj.toString());
            return paras;
        }
        if (mark.equals("Flow_NodesByKey") == true)
        {
            paras.SQL = "SELECT NodeID as No,Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow Order by Step ";
            paras.Add("FK_Flow", key);
            return paras;
        }

        //显示子流程轨迹显示位置.
        if (mark.equals("Flow_SubFlowNodes") == true)
        {
            paras.SQL = "SELECT ToNode as No,ToNodeName as Name FROM WF_Direction WHERE Node=" + dbStr + "FK_Node AND ToNode IN (SELECT NodeID FROM WF_Node WHERE NodeType=3) ";
            paras.Add("FK_Node", ht.get("FK_Node"));
            return paras;
        }

        //单流程管理员大屏类的sql.
        if (mark.startsWith("Flow_DataV_OneFlowAdmin") == true)
            return DataV_OneFlowAdmin(mark, ht);
        //用户大屏类的sql.
        if (mark.startsWith("Flow_DataV_OneFlowEmp") == true)
            return DataV_OneFlowEmp(mark, ht);
        //新建子流程 GPN_NewSubFlow  新建子流程时排除父流程
        if (mark.equals("Flow_SubFlowSrcList") == true)
        {
            paras.SQL = "SELECT No,Name,FK_FlowSort as GroupNo FROM WF_Flow WHERE No != " + dbStr + "Key ORDER BY Idx ";
            paras.Add("Key", key);
            return paras;
        }
        //工作批量移交 GPN_WorkShiftBatch  请选择规则
        if (mark.equals("Flow_WorkShiftBatchFlows") == true)
        {
            paras.SQL = "SELECT WorkID AS No,Title AS Name FROM WF_GenerWorkFlow WHERE TodoEmps LIKE " + dbStr + "SearchKey AND (WFState=2 OR WFState=5)";
            paras.Add("SearchKey", "%" + key + "%");
            return paras;
        }

        //Org.cs beforeUpdateInsertAction方法使用
        if (mark.equals("Flow_FlowNums") == true)
        {
            paras.SQL = "SELECT COUNT(*) AS a FROM WF_Flow WHERE OrgNo=" + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        if (mark.equals("Flow_GWFS") == true)
        {
            paras.SQL = "SELECT COUNT(*) AS a FROM WF_GenerWorkFlow WHERE OrgNo=" + dbStr + "OrgNo AND WFState!=3";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        if (mark.equals("Flow_GWFSOver") == true)
        {
            paras.SQL = "SELECT COUNT(*) AS a FROM WF_GenerWorkFlow WHERE OrgNo=" + dbStr + "OrgNo AND WFState=3";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        if (mark.equals("Flow_CondTemplate") == true) {
            paras.SQL = "SELECT No as No,Name as Name FROM WF_SQLTemplate WHERE SQLType=0 ";
            return paras;
        }
        return null;
    }
    //单流程管理员大屏类的sql.

    public static Paras DataV_OneFlowAdmin(String mark, Hashtable ht ) throws Exception {
        Paras paras = new Paras();

        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();
        String dbStr = SystemConfig.getAppCenterDBVarStr();
        switch (mark)
        {
            case "Flow_DataV_OneFlowAdmin_Todo": //待办.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkerList WHERE IsPass=0 AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowAdmin_Return": //退回.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE WFState=5 AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowAdmin_Runing": //未完成.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE  WFState In (2,4,5,6,7,8,9,10,11) AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowAdmin_Complete": //已完成.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE  WFState=3 AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowAdmin_TodoFlow": //待办流程发布.
                paras.SQL = "SELECT NodeName, Count(*) as Num FROM WF_GenerWorkerList WHERE IsPass=0 AND FK_Flow=" + dbStr + "FK_Flow group by NodeName";
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowAdmin_Average": //节点平均工作时长(H).
                paras.SQL = "SELECT NodeIDT, Count(*) as Num FROM WF_CH WHERE FlowNo=" + dbStr + "FlowNo Group by NodeIDT ";
                paras.Add("FlowNo", key);
                return paras;
            default:
                break;
        }

        throw new Exception("err@没有判断的SQL标记:" + mark);
    }
    //用户大屏类的sql.
    public static Paras DataV_OneFlowEmp(String mark, Hashtable ht) throws Exception {
        Paras paras = new Paras();

        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();
        String dbStr = SystemConfig.getAppCenterDBVarStr();

        switch (mark)
        {
            case "Flow_DataV_OneFlowEmp_Todo": //待办.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE TodoEmps LIKE " + dbStr + "TodoEmps AND WFState>=1 AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("TodoEmps", "%" + WebUser.getNo() + "%");
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowEmp_Return": //退回.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE TodoEmps LIKE  " + dbStr + "TodoEmps AND WFState=5 AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("TodoEmps", "%" + WebUser.getNo() + "%");
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowEmp_Runing": //未完成.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE TodoEmps LIKE  " + dbStr + "TodoEmps AND WFState=5 AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("TodoEmps", "%" + WebUser.getNo() + "%");
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowEmp_Complete": //已完成.
                paras.SQL = "SELECT count(*) as Num FROM WF_GenerWorkFlow WHERE TodoEmps LIKE " + dbStr + "TodoEmps AND WFState=3 AND FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("TodoEmps", "%" + WebUser.getNo() + "%");
                paras.Add("FK_Flow", key);
                return paras;
            case "Flow_DataV_OneFlowEmp_TodoFlow": //待办流程发布.
                paras.SQL = "SELECT NodeName, Count(*) as Num FROM WF_GenerWorkFlow WHERE TodoEmps LIKE  " + dbStr + "TodoEmps AND FK_Flow=" + dbStr + "FK_Flow Group BY NodeName";
                paras.Add("TodoEmps", "%" + WebUser.getNo() + ",%");
                paras.Add("FK_Flow", key);
                return paras;
            default:
                break;
        }
        throw new Exception("err@没有判断的SQL标记:" + mark);
    }
}
