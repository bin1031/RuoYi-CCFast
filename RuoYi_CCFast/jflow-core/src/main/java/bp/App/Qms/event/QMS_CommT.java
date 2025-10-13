package bp.App.Qms.event;

import bp.App.Qms.SignUtill;
import bp.App.Qms.TYTrack;
import bp.App.Qms.TYTracks;
import bp.App.Qms.email.EmailTemplate;
import bp.da.*;
import bp.difference.SystemConfig;
import bp.difference.handler.DirectoryPageBase;
import bp.port.Emp;
import bp.sys.*;
import bp.tools.HttpClientUtil;
import bp.wf.Dev2Interface;
import bp.wf.GenerWorkFlow;
import bp.wf.RunModel;
import bp.wf.WorkNode;
import bp.wf.template.FrmNode;
import bp.wf.template.FrmNodeAttr;
import com.alibaba.fastjson.JSON;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.stream.Collectors;

public class QMS_CommT extends DirectoryPageBase {
    public static String AppName="QMS";
    public static String QMSUrlSendTodo="https://oa.fulscience.com:8090/api/sys-notify/sysNotifyTodoRestService/sendTodo";
    public static String QMSUrlSetTodoDone="https://oa.fulscience.com:8090/api/sys-notify/sysNotifyTodoRestService/setTodoDone";
    public static String WebUrl="http://qms.fulscience.com:3000/";

    public static String UndoneAfter(WorkNode wn, String eventMark) throws Exception {
        //发送成功的方法已测试完毕
        if (SystemConfig.getCustomerNo().equals(AppName)) {
            QMSPushInfo(wn,eventMark);
        }
        return null;
    }
    /**
     * QMS推送消息
     * @param wn
     * @throws Exception
     */
    public  static  void QMSPushInfo(WorkNode wn,String eventMark) throws Exception {
        //查询待办人员 此处wokid为当前实例的workid
        DataTable dt = GetToDoData(String.valueOf(wn.getWorkID()));

        //单独处理合流节点
        WorkNode town=wn.town;
        if(eventMark.equals(EventListNode.SendSuccess)&&town !=null && (wn.getHisNode().getHisRunModel()== RunModel.SubThreadSameWorkID ||
                wn.getHisNode().getHisRunModel()==RunModel.SubThreadUnSameWorkID)
                && town.getHisNode().getHisRunModel()==RunModel.HL){

            long fid=wn.getHisWork().getFID();
            DataTable dtFID=GetFIDIs0ToDoData(String.valueOf(fid));
            dt.Rows.addAll(dtFID.Rows);

        }
        List<TYTrack> arrayListCopy = new ArrayList<>();
        TYTracks tyTracks = new TYTracks(wn.getWorkID());
        List<TYTrack> arrayList = tyTracks.ToJavaList();
        arrayListCopy.addAll(arrayList);
        for (DataRow dr : dt.Rows) {
            Integer WorkID = (Integer) dr.getValue("WorkID");
            Integer FID = (Integer) dr.getValue("FID");
            String title = (String) dr.getValue("Title");
            String rdt = (String) dr.getValue("RDT");
            String fkEmp = (String) dr.getValue("FK_Emp");
            String fkFlow = (String) dr.getValue("FK_Flow");
            String flowName = (String) dr.getValue("FlowName");
            int FK_Node = (int) dr.getValue("FK_Node");

            arrayListCopy.removeIf(m -> m.getWorkID() == WorkID && m.getFK_Emp().equals(fkEmp) && m.getNodeID() == FK_Node);

            //如果当前节点是初始节点
            List empList = arrayList.stream().filter(m -> m.getWorkID() == WorkID && m.getFK_Emp().equals(fkEmp) && m.getNodeID() == FK_Node).collect(Collectors.toList());
            //第一种不存在待办人员的情况例如初始节点
            if (empList.stream().count() == 0) {
                //需要发送待办推送消息
                String result = QMSSendTodoInfo(flowName, WorkID, title, fkEmp, rdt, fkFlow, FK_Node,FID);
            }
        }
        //自定义track表未办状态下且待办数据里面无此人待办的予以去除
        for (TYTrack tyTrack : arrayListCopy) {

            //设置为已经办结
            String result = QMSSetTodoDone(tyTrack.getModelName(), tyTrack.getWorkID(), tyTrack.getTargets());
            com.alibaba.fastjson.JSONObject object= JSON.parseObject(result);
            String returnState=object.getString("returnState");
            String message=object.getString("message");
            if(!returnState.equals("2")){
                throw new Exception("QMS推送已办信息:"+message);
            }
            tyTrack.setSta(1);
            tyTrack.Update();
        }
    }
    /**
     * 获得待办信息
     * @param WorkID
     * @return
     */
    public static DataTable GetToDoData(String WorkID) {
        String sql = "";

        if (bp.wf.Glo.isEnableTaskPool() == true) {
            sql = "SELECT  A.*, null as Auther FROM WF_EmpWorks A WHERE A.WFState >1 AND  TaskSta=0 AND " +
                    " (A.FID='" + WorkID + "' OR A.WorkID='" + WorkID + "')   ORDER BY ADT DESC";
        } else {
            sql = "SELECT  A.*, null as Auther FROM WF_EmpWorks A WHERE A.WFState >1 AND " +
                    " (A.FID='" + WorkID + "' OR A.WorkID='" + WorkID + "')  ORDER BY ADT DESC";
        }

        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        return dt;
    }
    /***
     * 获取合流节点的待办数据
     * @param WorkID
     * @return
     */
    public static DataTable GetFIDIs0ToDoData(String WorkID) {
        String sql = "";

        if (bp.wf.Glo.isEnableTaskPool() == true) {
            sql = "SELECT  A.*, null as Auther FROM WF_EmpWorks A WHERE A.WFState >1 AND  TaskSta=0 AND " +
                    "  A.WorkID='" + WorkID + "'   ORDER BY ADT DESC";
        } else {
            sql = "SELECT  A.*, null as Auther FROM WF_EmpWorks A WHERE A.WFState >1 AND " +
                    " A.WorkID='" + WorkID + "'  ORDER BY ADT DESC";
        }

        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        return dt;
    }

    /***
     * 推送已办信息
     * @param modelName
     * @param modelId
     * @param targets
     * @throws Exception
     */
    public static  String  QMSSetTodoDone(String modelName,Long modelId,String targets) throws Exception {

        try{

            HashMap headerMap=new HashMap();
            HashMap param = new HashMap<String, String>();

            param.put("appName", AppName);
            param.put("modelName",modelName);
            param.put("modelId",modelId);
            param.put("optType",2);
            param.put("targets",targets);
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "推送已办消息参数:" + JSON.toJSONString(param));
            String data = HttpClientUtil.doPost(QMSUrlSetTodoDone, JSON.toJSONString(param), headerMap);
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "推送已办消息响应:" + data);
            return data;

        }catch (Exception ex){
            throw  ex;
        }
    }
    /***
     * 推送待办信息
     * @param modelName 模块名称
     * @param modelId 唯一表示
     * @param subjct 待办名称
     * @param createTime 待办创建时间
     * @return
     * @throws Exception
     */
    public static String QMSSendTodoInfo(String modelName, long modelId, String subjct, String toDoEmp, String createTime,
                                         String FK_Flow,int NodeID,long FID) throws Exception {

        try {
            HashMap headerMap = new HashMap();
            HashMap param = new HashMap<String, String>();

            if (DataType.IsNullOrEmpty(toDoEmp)) {
                throw new Exception("推送待办信息人员不能为空");
            }


            param.put("appName", AppName);
            param.put("modelName", modelName);
            param.put("modelId", modelId);
            param.put("subject", " ["+AppName+"] "+subjct);

            param.put("type", "1");
            param.put("createTime", createTime);

            HashMap empHashMap = new HashMap();
            empHashMap.put("LoginName", toDoEmp);
            String ssoUlr = SignUtill.getSSOUrl(WebUrl, "MyView", "", toDoEmp,String.valueOf(modelId),String.valueOf(FID),String.valueOf(NodeID),FK_Flow);
            param.put("link", ssoUlr);
            param.put("mobileLink", ssoUlr);
            param.put("padLink", ssoUlr);
            param.put("targets", JSON.toJSONString(empHashMap));
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "推送待办消息参数:" + JSON.toJSONString(param));
            String data = HttpClientUtil.doPost(QMSUrlSendTodo, JSON.toJSONString(param), headerMap);
            com.alibaba.fastjson.JSONObject object=JSON.parseObject(data);
            String returnState=object.getString("returnState");
            String message=object.getString("message");
            //2代表成功
            if(!returnState.equals("2")){
                throw  new Exception("QMS推送待办信息:"+message);
            }

            //添加记录
            AddTrack(ssoUlr,FK_Flow,modelId,toDoEmp,NodeID,AppName,modelName,subjct,JSON.toJSONString(empHashMap),FID);
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "推送待办消息响应:" + data);
            return data;
        } catch (Exception ex) {
            throw  ex;
        }
    }
    /**
     * 添加推送待办记录
     * @param FK_Flow
     * @param WorkId
     * @param FK_Emp
     * @throws Exception
     */
    public static void AddTrack(String url,String FK_Flow,long WorkId,String FK_Emp,int NodeID,String appName,
                                String modelName,String subject,String targets,long FID) throws Exception {

        TYTrack tyTrack=new TYTrack();
        tyTrack.setMyPK(DBAccess.GenerGUID());
        tyTrack.setFK_Flow(FK_Flow);
        tyTrack.setWorkID(WorkId);
        tyTrack.setFK_Emp(FK_Emp);
        tyTrack.setNodeID(NodeID);
        tyTrack.setSta(0);
        tyTrack.setDate(DataType.getCurrentDateTimess());
        tyTrack.setAppName(appName);
        tyTrack.setModelName(modelName);
        tyTrack.setSubject(subject);
        tyTrack.setTargets(targets);
        tyTrack.setType("1");
        tyTrack.setFID(FID);
        tyTrack.setUrl(url);
        tyTrack.Insert();

    }
    /**
     * 执行发送.
     *
     * @param wn
     * @return
     */
    public static String SendSuccess(WorkNode wn,String eventMark) throws Exception {
        //发送成功的方法已测试完毕
        if (SystemConfig.getCustomerNo().equals(AppName)) {
            QMSPushInfo(wn,eventMark);
        }
        return null;
    }
    /***
     * 加签操作
     * @param wn
     * @param eventMark
     * @return
     * @throws Exception
     */
    public static String NodeHuiQianDelte(WorkNode wn, String eventMark) throws Exception {

        if (SystemConfig.getCustomerNo().equals(AppName)) {
            QMSPushInfo(wn, eventMark);
        }
        return null;
    }
    /***
     * 移交操作
     * @param wn
     * @param eventMark
     * @return
     * @throws Exception
     */
    public static String ShitAfter(WorkNode wn, String eventMark) throws Exception {

        if (SystemConfig.getCustomerNo().equals(AppName)) {
            QMSPushInfo(wn, eventMark);
        }
        return null;
    }
    /***
     * 移除加签操作
     * @param wn
     * @param eventMark
     * @return
     * @throws Exception
     */
    public static String NodeHuiQian(WorkNode wn, String eventMark) throws Exception {

        if (SystemConfig.getCustomerNo().equals(AppName)) {
            QMSPushInfo(wn, eventMark);
        }
        return null;
    }
    /**
     * 执行退回操作.
     *
     * @param wn
     * @param toNodeID
     * @param toEmp
     * @param info
     * @return
     */
    public static String ReturnAfter(WorkNode wn, int toNodeID, String toEmp, String info, String eventMark) throws Exception {
        if (SystemConfig.getCustomerNo().equals(AppName) == true)
        {
            QMSPushInfo(wn,eventMark);
        }
        return null;
    }
}
