package com.ruoyi.web.controller.jflow;

import bp.da.DataTable;
import bp.tools.HttpClientUtil;
import net.sf.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

// 此文件用于放到自己的开发后台代码里， 可以直接调用这些静态的方法，ccbpm帮您封装好了.
public class ccbpmAPI {
    //后台地址
    static String host="http://localhost:8080/WF/API";
    static String webPath="";
    //秘钥：用于双方系统登录的通讯, 只有在用户登录的时候用到.
    static String privateKey= "DiGuaDiGua,IamCCBPM";
    //流程id
    static String flowNo ="001";
    //管理员id
    static String userNo="admin";
    //token
    static String token="";

    //发起的流程工作id
    static long workID=0l;
    public static void main(String[] args) throws Exception {
        /**
         *  按步骤 逐步去掉注释进行测试
         */

        //1.模拟登录,获取token
//         Port_LoginReToken(userNo);

         //填入控制台获取的token，进行下一步操作
        token="3474a4b2f1334ccbb094f8c4bb5e752e";

        //2.创建流程到流程结束的测试,其它测试用户: zhanghaicheng
//        startToEnd(userNo);

        //填入控制台获取的workID，进行下一步操作
        workID=547723540l;

         //3.继续发给下一个节点
//        to_sendNodeWork();

        //0获取歌各种列表数据
        queryList();
    }
    //获取各种列表数据
    public static void queryList( ){
        //1.获取可以发起的流程
        String startDb = DB_Start(token,null);

        //获取待办列表
        Integer nodeID=0;//要取得指定节点的待办就传入,默认为0
        String todoDb = DB_Todolist(token,flowNo, String.valueOf(nodeID),null);

        //获取在途列表
        String todoRuning = DB_Runing(token,null);

    }
    //开始=>结束的流程测试
    public static void startToEnd(String userNo){
        try {

            //2.创建流程，获取工作id(可以从 1中获取flowNo,这里测试默认001)
            workID=Node_CreateBlankWorkID(token, flowNo);

            //3.执行设置流程标题
            String Title ="关于深化中国中亚合作 八点建议指明方向的申请";
            String msg = Flow_SetTitle(token, workID, Title, flowNo);

            //4.执行保存草稿.
            String msgDra = Node_SetDraft(token,flowNo,workID);

            //5.执行保存参数.
            String Paras="Tel=18660153393@Addr=山东济南@Age=35";
            String msgPra =  Node_SaveParas( token,workID, Paras);

            //6.发送流程到下一步
            String ToNodeID ="0";//0时系统自动计算要发送到的节点ID
            String ToEmps =userNo ;//"zhanghaicheng" 可不传，不传时流程要设定好接收人，系统可自动寻找对应的接收人
            String msgSend =  Node_SendWork(token, workID,flowNo, ToNodeID, ToEmps);


        } catch (Exception e) {
            e.printStackTrace();
            System.err.println(e.toString());
        }
    }
    public static void to_sendNodeWork(){
        //6.发送流程到下一步
        String ToNodeID ="0";//0时系统自动计算要发送到的节点ID
        String ToEmps =userNo ;//"zhanghaicheng" 可不传，不传时流程要设定好接收人，系统可自动寻找对应的接收人
        String msgSend =  Node_SendWork(token, workID,flowNo, ToNodeID, ToEmps);

    }
    //流程开始，中间驳回
    public static void startToReturn(String userNo){
        try {
            //1.获取可以发起的流程
            String startDb = DB_Start(token,null);

            //2.创建流程，获取工作id(可以从 1中获取flowNo,这里测试默认001)
            long workID=Node_CreateBlankWorkID(token, flowNo);

            //3.执行设置流程标题
            String Title ="关于深化中国中亚合作 八点建议指明方向的申请";
            String msg = Flow_SetTitle(token, workID, Title, flowNo);

            //4.执行保存草稿.
            String msgDra = Node_SetDraft(token,flowNo,workID);

            //5.执行保存参数.
            String Paras="Tel=18660153393@Addr=山东济南@Age=35";
            String msgPra =  Node_SaveParas( token,workID, Paras);

            //6.发送流程到下一步
            String ToNodeID ="0";//0时系统自动计算要发送到的节点ID
            String ToEmps =userNo ;//"zhanghaicheng" 可不传，不传时流程要设定好接收人，系统可自动寻找对应的接收人
            String msgSend =  Node_SendWork(token, workID,flowNo, ToNodeID, ToEmps);

            //7.流程退回操作.
//            String msgReturn =  Node_ReturnWork(token, String.valueOf(workID), String.valueOf(FK_Node),String.valueOf(ReturnToNodeID), ReturnToEmp, Msg, IsBackToThisNode);

        } catch (Exception e) {
            e.printStackTrace();
            System.err.println(e.toString());
        }
    }
  //其它方法
   public static void other(){
       String flowNo ="001";
       try {

           //执行发送.到节点103
           // String ToNodeID3 ="103";//0时系统自动计算要发送到的节点ID
           //String ToEmps3 ="zhoupeng";//可不传，不传时流程要设定好接收人，系统可自动寻找对应的接收人
           //String msgSend3 =  Node_SendWork(Token, String.valueOf(WorkID),flowNo, ToNodeID3, ToEmps3);
           //执行退回到 102
           Integer FK_Node=103;
           Integer ReturnToNodeID =102;////为空时系统自动计算上一个节点
           String ReturnToEmp="zhanghaicheng";//为空时系统自动计算上一个节点的处理人
           String Msg="请补充说明情况";
           boolean IsBackToThisNode =false;//是否按原路返回

           //执行流程结束.
           String WorkIDs="142,153";
           String msgOver = Flow_DoFlowOver(token, WorkIDs);
           /*测试流程End*/

           /*组织结构维护Start*/
           //人员信息保存
           String kvs="@Tel=18660153303@Email=123@qq.com";
           String userNo="cheche";
           String userName="管理员";
           String orgNo="";//非集团模式传空
           String deptNo="1071";
           String stats="08,09";
           Port_Emp_Save(token, orgNo, userNo, userName, deptNo, kvs, stats);

           //人员删除
           Port_Emp_Delete(token, orgNo, userNo);

           //集团模式下同步组织以及管理员信息
           String orgNo2="7201";
           String name="北方分公司";
           String adminer="zhanghaicheng";
           String adminerName="张海成";
           String keyVals="@Leaer=zhangsan@Tel=12233333@Idx=1";
           Port_Org_Save(token, orgNo2,name, adminer, adminerName,  keyVals);

           //保存部门,如果有此数据则修改,无此数据则增加
           String no="10051";
           String nameD="开发部";
           String parentNo="1005";
           String keyValsD="@Leaer=zhangsan@Idx=1";
           Port_Dept_Save(token,orgNo, no, nameD,  parentNo, keyValsD);
           //删除部门
           Port_Dept_Delete(token, no);
           //保存岗位, 如果有此数据则修改，无此数据则增加
           String noSta="99";
           String nameSta="客服";
           String keyValsSta="@FK_StationType=3";
           Port_Station_Save(token,orgNo, noSta, nameSta, keyValsSta);
           //删除岗位
           Port_Station_Delete(token,noSta);
           /*组织结构维护End*/
	        /*Service service = new Service();
	        Call call = (Call) service.createCall();
	        call.setTargetEndpointAddress(webPath);
	        call.setOperationName(new QName("http://WebServiceImp","SendWork"));// WSDL里面描述的接口名称
	        call.addParameter("flowNo",
	                org.apache.axis.encoding.XMLType.XSD_DATE,
	                javax.xml.rpc.ParameterMode.IN);// 接口的参数
	        call.addParameter("workid",
	                org.apache.axis.encoding.XMLType.XSD_DATE,
	                javax.xml.rpc.ParameterMode.IN);// 接口的参数
	        call.addParameter("ht",
	                org.apache.axis.encoding.XMLType.XSD_DATE,
	                javax.xml.rpc.ParameterMode.IN);// 接口的参数
	        call.addParameter("toNodeID",
	                org.apache.axis.encoding.XMLType.XSD_DATE,
	                javax.xml.rpc.ParameterMode.IN);// 接口的参数
	        call.addParameter("toEmps",
	                org.apache.axis.encoding.XMLType.XSD_DATE,
	                javax.xml.rpc.ParameterMode.IN);// 接口的参数
	        call.setReturnType(org.apache.axis.encoding.XMLType.XSD_STRING);// 设置返回类型
	        String temp = "admin";
	        Hashtable ht = new Hashtable();
	        ht.put("ZiDuan1", "111");
	        ht.put("ZiDuan2", "222");
	        String result = (String) call.invoke(new Object[] { "226",(long)798,ht,22602,"zhangyifan" });
	        // 给方法传递参数，并且调用方法
	        System.out.println("result is " + result);  */
       } catch (Exception e) {
           e.printStackTrace();
           System.err.println(e.toString());
       }
   }
    public static String Port_LoginReToken(String UserNo)
    {
        JSONObject postData = Port_Login( UserNo);
        System.out.println("执行登录");
        System.out.println(postData);
        if (postData.toString().startsWith("err@"))
            System.out.println("登录失败");
        token =JSONObject.fromObject(postData.getString("data")).get("Token").toString(); //通过token执行相关的操作.
        System.out.println("token:"+token);
        return token;
    }


    public static JSONObject Port_Login(String UserNo)
    {
        Map<String, String> param = new HashMap<String, String>();
        param.put("privateKey",privateKey);
        param.put("userNo",UserNo);
        webPath=host+"/Port_Login";
        String postData = HttpClientUtil.doPost(webPath,param,null,null);
        JSONObject j = JSONObject.fromObject(postData);

        //获取返回的数据
		/*String Name = j.get("Name").toString();
		String No = j.get("No").toString();
		String FK_Dept = j.get("FK_Dept").toString();
		String FK_DeptName = j.get("FK_DeptName").toString();
		String token = j.get("Token").toString(); //通过token执行相关的操作.
		System.out.println("***"+j.toString()+"***");*/
        return j;
    }

    public static  long Node_CreateBlankWorkID(String token, String FlowNo)
    {
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("flowNo",FlowNo);
        webPath=host+"/Node_CreateBlankWorkID";
        String postData = HttpClientUtil.doPost(webPath,param,null,null);
        System.out.println("创建根据流程编号");
        System.out.println(postData);
        JSONObject j = JSONObject.fromObject(postData);
        long workID=Long.valueOf((String) j.get("data"));
        System.out.println("新建流程ID");
        System.out.println(workID);
        return workID;
    }
    public static String Flow_SetTitle(String token, long workID, String title, String flowNo){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("workID",String.valueOf(workID));
        param.put("title",title);
        param.put("flowNo",flowNo);
        webPath=host+"/Flow_SetTitle";
        String msg = HttpClientUtil.doPost(webPath,param,null,null);
        return msg;
    }

    public static String Node_SetDraft(String token,String flowNo,long workID){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("workID",String.valueOf(workID));
        param.put("flowNo",flowNo);
        webPath=host+"/Node_SetDraft";
        String msg = HttpClientUtil.doPost(webPath,param,null,null);
        return msg;
    }

    public static String Node_SaveParas(String token,long workid,String paras){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("workID",String.valueOf(workid));
        param.put("paras",paras);
        webPath=host+"/Node_SaveParas";
        String msg = HttpClientUtil.doPost(webPath,param,null,null);
        return msg;
    }

    public static  String Node_SendWork(String token,long workID,String flowNo,String toNodeID,String toEmps)
    {
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("workID",String.valueOf(workID));
        param.put("FK_Flow",flowNo);
        param.put("toNodeIDStr",toNodeID);
        param.put("toEmps",toEmps);
        param.put("ht","");
        param.put("dtls","");
        param.put("paras","");
        param.put("checkNote","");
        webPath=host+"/Node_SendWork";
        String msg = HttpClientUtil.doPost(webPath,param,null,null);
        System.out.println("发送流程至："+toEmps);
        System.out.println(msg);
        return msg;
    }

    public static String Node_ReturnWork(String token,long workID, String nodeID,String returnToNodeID,String returnToEmp,String msg,boolean isBackToThisNode){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("workID",String.valueOf(workID));
        param.put("FK_Node",nodeID);
        param.put("ReturnToNodeID", returnToNodeID);
        param.put("returnToEmp",returnToEmp);
        param.put("Msg",msg);
        param.put("IsBackToThisNode", String.valueOf(isBackToThisNode));
        webPath=host+"/Node_ReturnWork";
        String msg1 = HttpClientUtil.doPost(webPath,param,null,null);
        return msg1;
    }
    public static String Flow_DoFlowOver(String token,String workIDs){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("workIDs",workIDs);
        webPath=host+"/Flow_DoFlowOver";
        String msg = HttpClientUtil.doPost(webPath,param,null,null);
        return msg;
    }
    public static String DB_Start(String token,String domain){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("domain",domain);
        webPath=host+"/DB_Start";
        String dtStrat = HttpClientUtil.doPost(webPath,param,null,null);
        System.out.println("发起列表");
        System.out.println(dtStrat);
        return dtStrat;

    }
    public static String DB_Todolist(String token,String flowNo,String nodeID,String Domain){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("flowNo",flowNo);
        param.put("nodeID",nodeID);
        param.put("Domain",Domain);
        webPath=host+"/DB_Todolist";
        String dtTodo = HttpClientUtil.doPost(webPath,param,null,null);
        System.out.println("待办列表");
        System.out.println(dtTodo);
        return dtTodo;
    }
    public static String DB_Runing(String token,String Domain){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("domain",Domain);
        webPath=host+"/DB_Runing";
        String dtRun = HttpClientUtil.doPost(webPath,param,null,null);
        System.out.println("在途列表");
        System.out.println(dtRun);
        return dtRun;
    }
    public static String Port_Emp_Save(String token, String orgNo, String userNo, String userName, String deptNo, String kvs, String stats){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("orgNo",orgNo);
        param.put("userNo",userNo);
        param.put("userName",userName);
        param.put("deptNo",deptNo);
        param.put("kvs",kvs);
        param.put("stats",stats);
        webPath=host+"/Port_Emp_Save";
        String dtSave = HttpClientUtil.doPost(webPath,param,null,null);
        return dtSave;
    }
    public static String Port_Emp_Delete(String token,String orgNo, String userNo){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("orgNo",orgNo);
        param.put("userNo",userNo);
        webPath=host+"/Port_Emp_Delete";
        String dtDel = HttpClientUtil.doPost(webPath,param,null,null);
        return dtDel;
    }
    public static String Port_Org_Save(String token,String orgNo,  String name, String adminer, String adminerName, String keyVals){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("orgNo",orgNo);
        param.put("name",name);
        param.put("adminer",adminer);
        param.put("adminerName",adminerName);
        param.put("keyVals",keyVals);
        webPath=host+"/Port_Org_Save";
        String dtSave = HttpClientUtil.doPost(webPath,param,null,null);
        return dtSave;
    }
    public static String Port_Dept_Save(String token,String orgNo, String no, String name, String parentNo, String keyVals){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("orgNo",orgNo);
        param.put("no",no);
        param.put("name",name);
        param.put("parentNo",parentNo);
        param.put("keyVals",keyVals);
        webPath=host+"/Port_Dept_Save";
        String dtSave = HttpClientUtil.doPost(webPath,param,null,null);
        return dtSave;
    }
    public static String Port_Dept_Delete(String token,String no){
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("no",no);
        webPath=host+"/Port_Dept_Delete";
        String dtDel = HttpClientUtil.doPost(webPath,param,null,null);
        return dtDel;
    }
    public static String Port_Station_Save(String token,String orgNo, String no, String name, String keyVals) {
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("orgNo",orgNo);
        param.put("no",no);
        param.put("name",name);
        param.put("keyVals",keyVals);
        webPath=host+"/Port_Station_Save";
        String dtSave = HttpClientUtil.doPost(webPath,param,null,null);
        return dtSave;
    }

    public static String Port_Station_Delete(String token,String no) {
        Map<String, String> param = new HashMap<String, String>();
        param.put("token",token);
        param.put("no",no);
        webPath=host+"/Port_Station_Delete";
        String dtDel = HttpClientUtil.doPost(webPath,param,null,null);
        return dtDel;
    }
}