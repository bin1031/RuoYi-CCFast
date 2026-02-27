package bp.wf.httphandler;

import bp.da.DataSet;
import bp.web.WebUser;
import bp.wf.*;

import java.util.Hashtable;

/**
 * 流水线流程相关的代码页面处理
 */
public class WF_AssemblyLineFlow extends bp.difference.handler.DirectoryPageBase{
    /**
     * 页面前置导航获取已经发起的流程
     * @return
     */
    public String StartByQcodeLine_Init() throws Exception {
        DataSet ds = new DataSet();
        int nodeID = Integer.parseInt(Integer.parseInt(this.getFlowNo())+"01");
        Node node = new Node(nodeID);
        ds.Tables.add(node.ToDataTableField("WF_Node"));
        GenerWorkFlows gwfs  = new GenerWorkFlows();
        gwfs.Retrieve(GenerWorkFlowAttr.FK_Flow,this.getFlowNo(),GenerWorkFlowAttr.Starter, WebUser.getNo(),"RDT DESC");
        ds.Tables.add(gwfs.ToDataTableField("WF_GenerWorkFlow"));
        return bp.tools.Json.ToJson(ds);
    }

    /**
     * 流水线发送
     * @return
     */
    public String AssemblyLineFlow_Send(){
        String qrCode = this.GetRequestVal("QRCode"); // 获取二维编码
        //执行发送动作
        try{
            Hashtable ht = new Hashtable();
            ht.put("QRCode",qrCode);
            ht.put("BillNo",qrCode);
            Dev2Interface.Node_SendWork(this.getFlowNo(),this.getWorkID(),ht);
            return "发送成功";
        }catch(Exception e){
            //错误信息先记录日志吧
            try {
                bp.sys.base.Glo.WriteUserLog("流水["+qrCode+"]在节点["+this.GetRequestVal("FlowName")+"_"+this.GetRequestVal("NodeName")+"]失败,失败信息："+e.getMessage(),"扫码失败");
            } catch (Exception ex) {
                throw new RuntimeException(ex);
            }
            return "err@"+e.getMessage();
        }
    }

    /**
     * 流水线待办的
     */
    public String NodeTodoList_Init() throws Exception {
        bp.da.Paras ps = new bp.da.Paras();
        StringBuilder builder = new StringBuilder();
        String dbStr = bp.difference.SystemConfig.getAppCenterDBVarStr();
        
        builder.append("SELECT b.FK_Node, b.NodeName, a.FK_Flow, a.FlowName, COUNT(a.WorkID) AS TodoCount ");
        builder.append("FROM WF_GenerWorkFlow a, WF_GenerWorkerList b ");
        builder.append("WHERE a.WorkID=b.WorkID AND a.FK_Node=b.FK_Node ");
        builder.append("AND b.IsPass=0 ");
        builder.append("AND b.WhoExeIt=3 ");
        builder.append("AND b.FK_Emp=").append(dbStr).append("FK_Emp ");
        builder.append("GROUP BY b.FK_Node, b.NodeName, a.FK_Flow, a.FlowName ");

        ps.SQL = builder.toString();
        ps.Add("FK_Emp", WebUser.getNo());
        bp.da.DataTable dt = bp.da.DBAccess.RunSQLReturnTable(ps);
        return bp.tools.Json.ToJson(dt);
    }

    /**
     * 获取指定节点的待办
     * @return
     */
    public String NodeTodoList_NodeList(){
        bp.da.Paras ps = new bp.da.Paras();
        StringBuilder builder = new StringBuilder();
        String dbStr = bp.difference.SystemConfig.getAppCenterDBVarStr();

        builder.append("SELECT  a.* ");
        builder.append("FROM WF_GenerWorkFlow a, WF_GenerWorkerList b ");
        builder.append("WHERE a.WorkID=b.WorkID AND a.FK_Node=b.FK_Node ");
        builder.append("AND b.IsPass=0 ");
        builder.append("AND b.WhoExeIt=3 ");
        builder.append("AND b.FK_Emp=").append(dbStr).append("FK_Emp ");
        builder.append("AND b.FK_Node=").append(dbStr).append("FK_Node ");
        builder.append("AND a.FK_Flow=").append(dbStr).append("FK_Flow ");
        builder.append("Order By b.RDT ");
        ps.SQL = builder.toString();
        ps.Add("FK_Emp", WebUser.getNo());
        ps.Add("FK_Node", this.getNodeID());
        ps.Add("FK_Flow", this.getFlowNo());
        bp.da.DataTable dt = bp.da.DBAccess.RunSQLReturnTable(ps);
        return bp.tools.Json.ToJson(dt);
    }

    /**
     * 获取当前的已处理完的数据
     */
    public String NodeTodoList_NodeDateRunningList(){
        bp.da.Paras ps = new bp.da.Paras();
        StringBuilder builder = new StringBuilder();
        String dbStr = bp.difference.SystemConfig.getAppCenterDBVarStr();

        builder.append("SELECT  a.* ");
        builder.append("FROM WF_GenerWorkFlow a, WF_GenerWorkerList b ");
        builder.append("WHERE a.WorkID=b.WorkID AND a.FK_Node!=b.FK_Node ");
        builder.append("AND b.IsPass=1 ");
        builder.append("AND b.WhoExeIt=3 ");
        builder.append("AND b.FK_Emp=").append(dbStr).append("FK_Emp ");
        builder.append("AND b.FK_Node=").append(dbStr).append("FK_Node ");
        builder.append("AND a.FK_Flow=").append(dbStr).append("FK_Flow ");
        //获取今天的数据
        String currDay = bp.da.DataType.getCurrentDate();
        builder.append("AND b.RDT LIKE '%").append(currDay).append("%' ");
        builder.append("Order By b.RDT DESC");
        
        ps.SQL = builder.toString();
        ps.Add("FK_Emp", WebUser.getNo());
        ps.Add("FK_Node", this.getNodeID());
        ps.Add("FK_Flow", this.getFlowNo());
        bp.da.DataTable dt = bp.da.DBAccess.RunSQLReturnTable(ps);
        return bp.tools.Json.ToJson(dt);
    }
}
