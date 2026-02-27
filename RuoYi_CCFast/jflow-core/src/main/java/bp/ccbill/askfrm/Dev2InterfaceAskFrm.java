package bp.ccbill.askfrm;

import bp.da.*;
import bp.sys.*;
import bp.web.*;
import bp.wf.*;

public class Dev2InterfaceAskFrm
{
    /**
     创建一个活动

     @param frmID 表单ID
     */
    public static String CreateAskFrm(String frmID, String title) throws Exception {
        MapData mapData = new MapData(frmID);
        GenerAskFrm generAskFrm = new GenerAskFrm();

        //设计的时候主要的属性.
        generAskFrm.SetValByKey("UserType", mapData.GetParaString("AskFrmUserType"));
        generAskFrm.SetValByKey("DBTime", mapData.GetParaString("AskFrmDBTime"));
        generAskFrm.SetValByKey("AskFrmApp", mapData.GetParaString("AskFrmApp"));
        generAskFrm.SetValByKey("Title", title); //设置标题.
        generAskFrm.SetValByKey("FrmID", mapData.getNo());
        generAskFrm.SetValByKey("FrmName", mapData.getName());

        generAskFrm.SetValByKey("MyPK", DBAccess.GenerGUID());
        generAskFrm.SetValByKey("RecNo", WebUser.getNo());
        generAskFrm.SetValByKey("RecName", WebUser.getName());
        generAskFrm.SetValByKey("RDT", DataType.getCurrentDateTime());
        generAskFrm.Insert();

        return generAskFrm.getMyPK();
    }
    public static String CreateAskFlow(String flowNo, String title) throws Exception {
        Flow flow = new Flow(flowNo);
        GenerAskFrm generAskFrm = new GenerAskFrm();

        //设计的时候主要的属性.
        generAskFrm.SetValByKey("UserType", flow.GetParaString("AskFrmUserType"));
        generAskFrm.SetValByKey("DBTime", flow.GetParaString("AskFrmDBTime"));
        generAskFrm.SetValByKey("AskFrmApp", "AskFlow"); //设置流程应用.
        generAskFrm.SetValByKey("Title", title); //设置标题.
        generAskFrm.SetValByKey("FrmID", flow.getNo());
        generAskFrm.SetValByKey("FrmName", flow.getName());

        generAskFrm.SetValByKey("FlowNo", flow.getNo());
        generAskFrm.SetValByKey("FlowName", flow.getName());


        generAskFrm.SetValByKey("MyPK", DBAccess.GenerGUID());
        generAskFrm.SetValByKey("RecNo", WebUser.getNo());
        generAskFrm.SetValByKey("RecName", WebUser.getName());
        generAskFrm.SetValByKey("RDT", DataType.getCurrentDateTime());
        generAskFrm.Insert();

        return generAskFrm.getMyPK();
    }
    /**
     在进行正的数量.

     */
    public static int getNumTodolist() throws Exception {
        if(!DBAccess.IsExitsObject("Frm_GenerAskFrm") || !DBAccess.IsExitsObject("Frm_GenerAskFrm"))
        {
            return 0;
        }
        String userNo = WebUser.getNo();
        String sql = new StringBuilder("SELECT Count(A.MyPK) AS NUM FROM Frm_GenerAskFrm A, Frm_GenerAskFrmDtl B  WHERE  A.MyPK=B.RefMyPK AND B.AskFrmStateDtl<=1 AND B.UserID='")
            .append(userNo)
            .append("'")
            .toString();
        return DBAccess.RunSQLReturnValInt(sql);
    }
    /**
     历史活动

     @param frmID
     @return
     */
    public static DataTable DB_History(String frmID)
    {
        String userNo = WebUser.getNo();
        StringBuilder sqlBuilder = new StringBuilder("SELECT B.MyPK,A.Title,A.FrmID,A.FrmName,B.RDT,A.DTTo AS SDT, A.RecName AS StarterName, A.MyPK AS RefMyPK, A.AskFrmApp, B.WorkID FROM Frm_GenerAskFrm A, Frm_GenerAskFrmDtl B WHERE A.MyPK=B.RefMyPK AND  B.AskFrmStateDtl=2 AND B.UserID='")
            .append(userNo)
            .append("'");
        if (DataType.IsNullOrEmpty(frmID) == false)
        {
            sqlBuilder.append(" AND A.FrmID='").append(frmID).append("'");
        }
        return DBAccess.RunSQLReturnTable(sqlBuilder.toString());
    }
    /**
     可以参加的公共活动

     @return
     */
    public static DataTable DB_Public()
    {
        //GenerAskFrms ens = new GenerAskFrms();
        //ens.Retrieve("AskFrmSta", 1);

        //return ens.ToDataTableField();
        String userNo = WebUser.getNo();
        String sql = new StringBuilder("Select  A.MyPK, A.Title,A.FrmID,A.FrmName, A.DTFrom, A.DTTo, A.RecName,A.WelcomeDoc,A.AskFrmState,A.AskFrmApp FROM Frm_GenerAskFrm A WHERE A.AskFrmState =1 AND MyPK NOT IN(select RefMyPK From Frm_GenerAskFrmDtl WHERE UserID='")
            .append(userNo)
            .append("')")
            .toString();
        return DBAccess.RunSQLReturnTable(sql);
    }
    /**
     运行中的数据

     @return
     */
    public static DataTable DB_Runing(String frmID)
    {
        String userNo = WebUser.getNo();
        StringBuilder sqlBuilder = new StringBuilder("SELECT B.MyPK,A.Title,A.FrmID,A.FrmName,B.RDT,A.DTTo AS SDT, A.RecName AS StarterName, A.MyPK AS RefMyPK, A.AskFrmApp, B.WorkID FROM Frm_GenerAskFrm A, Frm_GenerAskFrmDtl B WHERE A.MyPK=B.RefMyPK AND B.AskFrmStateDtl<=1 AND B.UserID='")
            .append(userNo)
            .append("'");
        if (DataType.IsNullOrEmpty(frmID) == false)
        {
            sqlBuilder.append(" AND A.FrmID='").append(frmID).append("'");
        }
        return DBAccess.RunSQLReturnTable(sqlBuilder.toString());
    }
    /**
     发起任务

     @return
     */
    public static DataTable DB_Start(String frmID)
    {
        String sql = "SELECT A.No,A.Name, B.Name AS ShortName, A.Icon FROM Sys_MapData A, GPM_System B WHERE A.EntityType=4 AND A.FK_FormTree=B.No";
        return DBAccess.RunSQLReturnTable(sql);
    }
    /**
     我创建的活动

     @return
     */
    public static DataTable DB_MyCreate(String frmID) throws Exception {
        GenerAskFrms frms = new GenerAskFrms();
        if (DataType.IsNullOrEmpty(frmID) == true)
        {
            frms.Retrieve("RecNo", WebUser.getNo(), "RDT");
        }
        else
        {
            frms.Retrieve("RecNo", WebUser.getNo(), "FrmID", frmID, "RDT");
        }

        return frms.ToDataTableField();
    }
    /**
     催办

     @param myPKOfDtl 要催办的主键
     @return 执行催办的结果
     */
    public static String AskFrmDtl_Press(String myPKOfDtl) throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(myPKOfDtl);
        if (dtl.getAskFrmStateDtl() == AskFrmStateDtl.Submit)
        {
            return "已提交,不能催办.";
        }
        bp.wf.Dev2Interface.Port_SendMessage(dtl.getUserID(), "活动[" + dtl.getTitle() + "],需要您完成,点击如下连接:" + dtl.getGenerLinkUrl(), "活动[" + dtl.getTitle() + "]", "AskFrm", "AskFrm", WebUser.getNo(), dtl.getGenerLinkUrl(), "", 0);
        return "信息:" + dtl.getUserName() + ",通知成功.\t\n";
    }
    private static String AskFrm_RelToEmps_ForAskFlow(GenerAskFrm generAskFrm, String empNos, String empNames) throws Exception {
        String[] nos = empNos.split("[,]", -1);
        String[] names = empNames.split("[,]", -1);


        //工作人员实体.
        String emps = "";
        GenerAskFrmDtl dtl = new GenerAskFrmDtl();
        for (int i = 0; i < nos.length; i++)
        {
            String no = nos[i];
            String name = names[i];
            if (DataType.IsNullOrEmpty(no))
            {
                continue;
            }

            if (DataType.IsNullOrEmpty(no) == true)
            {
                continue;
            }

            dtl.setMyPK(generAskFrm.getMyPK() + "_" + no);
            if (dtl.RetrieveFromDBSources() == 1)
            {
                continue;
            }
            dtl.SetValByKey("AskFrmStateDtl", AskFrmStateDtl.Release.getValue()); //下发状态.
            //dtl.SetValByKey("AskFlowState", -1);
            //dtl.SetValByKey("AskExamState", -1);

            dtl.SetValByKey("RefMyPK", generAskFrm.getMyPK());
            dtl.SetValByKey("UserID", no);
            dtl.SetValByKey("UserName", name);
            dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.

            dtl.SetValByKey("FlowNo", generAskFrm.getFlowNo());
            dtl.SetValByKey("FlowName", generAskFrm.getFlowName());

            long workID = bp.wf.Dev2Interface.Node_CreateBlankWork(generAskFrm.getFlowNo(), no);
            String paras = "@RefGenerAskFrmMyPK=" + generAskFrm.getMyPK() + "@AskFrmDtlState=-1@RefGenerAskFrmDtlMyPK=" + dtl.getMyPK(); //下发状态.
            bp.wf.Dev2Interface.Flow_SetFlowParas(workID, paras); //设置参数.
            bp.wf.Dev2Interface.Node_SetDraft2Todolist(workID); //把草稿设置为待办.

            dtl.SetValByKey("WorkID", workID); //为这个人设置一个待办.
            dtl.Insert();

            //  bp.wf.Dev2Interface.Port_SendMsg(no, "流程已经启动【" + generAskFrm.getTitle() + "】", "点击连接:httpsxxx", ""); //@yln. ShareUrl?MyPK=xxxxxx
            emps += name + ",";
        }
        if (DataType.IsNullOrEmpty(emps) == true)
        {
            return "本次发送给0人。";
        }
        else
        {
            return "本次发送给:【" + emps + "】。";
        }
    }
    public static String AskFrm_RelToEmps(GenerAskFrm generAskFrm, String empNos, String empNames) throws Exception {
        if (generAskFrm.getDBTime() == 1)
        {
            return "err@下发失败，必须是单次的活动才能执行下发。";
        }

        if (generAskFrm.getAskFrmApp().equals("AskFlow") == true)
        {
            return AskFrm_RelToEmps_ForAskFlow(generAskFrm, empNos, empNames);
        }




        String[] nos = empNos.split("[,]", -1);
        String[] names = empNames.split("[,]", -1);

        //实例实体.
        GEEntityNoName gEEntityNoName = new GEEntityNoName(generAskFrm.getFrmID());

        //工作人员实体.
        String emps = "";
        GenerAskFrmDtl dtl = new GenerAskFrmDtl();
        for (int i = 0; i < nos.length; i++)
        {
            String no = nos[i];
            String name = names[i];
            if (DataType.IsNullOrEmpty(no))
            {
                continue;
            }

            if (DataType.IsNullOrEmpty(no) == true)
            {
                continue;
            }

            dtl.setMyPK(generAskFrm.getMyPK() + "_" + no);
            if (dtl.RetrieveFromDBSources() == 1)
            {
                continue;
            }
            dtl.SetValByKey("AskFrmStateDtl", -1); //下发状态.
            //dtl.SetValByKey("AskFlowState", -1);
            //dtl.SetValByKey("AskExamState", -1);

            dtl.SetValByKey("RefMyPK", generAskFrm.getMyPK());
            dtl.SetValByKey("UserID", no);
            dtl.SetValByKey("UserName", name);
            dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
            dtl.Insert();

            //插入实例数据.
            gEEntityNoName.SetValByKey("AskFrmStateDtl", AskFrmStateDtl.Release.getValue()); //草稿状态.
            gEEntityNoName.SetValByKey("No", dtl.getMyPK());
            gEEntityNoName.SetValByKey("Name", generAskFrm.getTitle());
            gEEntityNoName.SetValByKey("RecNo", no);
            gEEntityNoName.SetValByKey("RecName", name);
            gEEntityNoName.SetValByKey("RDT", DataType.getCurrentDateTime());
            gEEntityNoName.SetValByKey("RefMyPK", generAskFrm.getMyPK());
            gEEntityNoName.Insert();

            bp.wf.Dev2Interface.Port_SendMsg(no, "活动提醒【" + generAskFrm.getTitle() + "】", "点击连接:httpsxxx", ""); //@yln.
            emps += name + ",";
        }
        if (DataType.IsNullOrEmpty(emps) == true)
        {
            return "本次发送给0人。";
        }
        else
        {
            return "本次发送给:【" + emps + "】。";
        }
    }

    public static String AskFrm_RelToEmp(String askFrmMyPK, String empNo, String empName) throws Exception {

        GenerAskFrm generAskFrm = new GenerAskFrm(askFrmMyPK);

        if (generAskFrm.getDBTime()== 1)
        {
            return "err@下发失败，必须是单次的活动才能执行下发。";
        }
        GenerAskFrmDtl dtl = new GenerAskFrmDtl();
        if (generAskFrm.getAskFrmApp().equals("AskFlow") == true)
        {
            dtl.setMyPK(generAskFrm.getMyPK() + "_" + empNo);
            if (dtl.RetrieveFromDBSources() == 1)
            {
                return String.valueOf(dtl.getWorkID());
            }
            dtl.SetValByKey("AskFrmStateDtl", AskFrmStateDtl.Release.getValue()); //下发状态.
            dtl.SetValByKey("RefMyPK", generAskFrm.getMyPK());
            dtl.SetValByKey("UserID", empNo);
            dtl.SetValByKey("UserName", empName);
            dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.

            dtl.SetValByKey("FlowNo", generAskFrm.getFlowNo());
            dtl.SetValByKey("FlowName", generAskFrm.getFlowName());

            long workID = bp.wf.Dev2Interface.Node_CreateBlankWork(generAskFrm.getFlowNo(), empNo);
            String paras = "@RefGenerAskFrmMyPK=" + generAskFrm.getMyPK() + "@AskFrmDtlState=-1@RefGenerAskFrmDtlMyPK=" + dtl.getMyPK(); //下发状态.
            bp.wf.Dev2Interface.Flow_SetFlowParas(workID, paras); //设置参数.
            bp.wf.Dev2Interface.Node_SetDraft2Todolist(workID); //把草稿设置为待办.

            dtl.SetValByKey("WorkID", workID); //为这个人设置一个待办.
            dtl.Insert();
            return (new Long(workID)).toString();
        }
        //实例实体.
        GEEntityNoName gEEntityNoName = new GEEntityNoName(generAskFrm.getFrmID());

        //工作人员实体.
        String emps = "";

        dtl.setMyPK(askFrmMyPK + "_" + empNo);
        if (dtl.RetrieveFromDBSources() == 1)
        {
            return dtl.getMyPK();
        }

        dtl.SetValByKey("AskFrmStateDtl", -1); //下发状态.
        dtl.SetValByKey("RefMyPK", askFrmMyPK);
        dtl.SetValByKey("UserID", empNo);
        dtl.SetValByKey("UserName", empName);
        dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
        dtl.Insert();

        //插入实例数据.
        gEEntityNoName.SetValByKey("AskFrmStateDtl", -1); //草稿状态.
        gEEntityNoName.SetValByKey("No", dtl.getMyPK());
        gEEntityNoName.SetValByKey("Name", generAskFrm.getTitle());
        gEEntityNoName.SetValByKey("RecNo", empNo);
        gEEntityNoName.SetValByKey("RecName", empName);
        gEEntityNoName.SetValByKey("RDT", DataType.getCurrentDateTime());
        gEEntityNoName.SetValByKey("RefMyPK", askFrmMyPK);
        gEEntityNoName.Insert();
        return dtl.getMyPK();
    }
    /**
     保存表单

     @param dtlMyPK
     @return
     @exception Exception
     */
    public static String AskFrmDtl_FrmSave(String dtlMyPK, java.util.Hashtable ht) throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(dtlMyPK);
        if (dtl.getAskFrmStateDtl() == AskFrmStateDtl.Submit)
        {
            throw new RuntimeException("err@已经是提交状态，不能保存。");
        }

        GenerAskFrm askFrm = new GenerAskFrm(dtl.getRefMyPK());

        //1.0 检查是否可以发起,有可能在保存的时候，时间已经到了。
        IsCanStartAskFrm(askFrm);

        GEEntityNoName gEEntityNoName = new GEEntityNoName(askFrm.getFrmID(), dtlMyPK);
        MapData md = new MapData(askFrm.getFrmID());
        //执行保存前事件
        ExecEvent.DoFrm(md, EventListFrm.SaveBefore, gEEntityNoName, null);
        for (Object item : ht.keySet())
        {
            if(item == null) continue;
            gEEntityNoName.SetValByKey(item.toString(), ht.get(item));
        }

        gEEntityNoName.setNo(dtlMyPK);
        gEEntityNoName.DirectUpdate();
        //执行保存后事件
        ExecEvent.DoFrm(md, EventListFrm.SaveAfter, gEEntityNoName, null);

        return "保存成功.";
    }

    /**
     执行保存

     @param dtlMyPK 表单实例的主键，如果是单次的就是 askFrmMyPK+'_'+userID, 多次的就是Guid
     @return 执行保存的结果.
     */
    public static String AskFrmDtl_Save(String dtlMyPK) throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(dtlMyPK);
        if (dtl.getAskFrmStateDtl()== AskFrmStateDtl.Submit)
        {
            throw new RuntimeException("err@已经是提交状态，不能保存。");
        }

        GenerAskFrm askFrm = new GenerAskFrm(dtl.getRefMyPK());

        //1.0 检查是否可以发起,有可能在保存的时候，时间已经到了。
        IsCanStartAskFrm(askFrm);

        if (dtl.getAskFrmStateDtl() == AskFrmStateDtl.Draft)
        {
            return "保存成功.";
        }

        dtl.setAskFrmStateDtl(AskFrmStateDtl.Draft);
        dtl.Update();

        GEEntityNoName gEEntityNoName = new GEEntityNoName(askFrm.getFrmID(), dtlMyPK);
        gEEntityNoName.SetValByKey("AskFrmStateDtl", AskFrmStateDtl.Draft.getValue()); //设置编辑中.
        gEEntityNoName.SetValByKey("SubmitDT", ""); //设置提交.
        gEEntityNoName.Update();

        //MapData md = new MapData(askFrm.getFrmID());
        ////执行保存前事件
        //ExecEvent.DoFrm(md, EventListFrm.SaveBefore, gEEntityNoName, null);
        //foreach (string item in ht.Keys)
        //    gEEntityNoName.SetValByKey(item, ht[item]);

        //gEEntityNoName.No = dtlMyPK;
        //gEEntityNoName.SetValByKey("EntityState", 2); //设置编辑中.
        //gEEntityNoName.DirectUpdate();
        ////执行保存后事件
        //ExecEvent.DoFrm(md, EventListFrm.SaveAfter, gEEntityNoName, null);

        return "保存成功.";
    }
    /**
     执行提交

     @param dtlMyPK 表单实例的主键，如果是单次的就是 askFrmMyPK+'_'+userID, 多次的就是Guid
     @return 执行结果
     @exception Exception
     */
    public static String AskFrmDtl_Submit(String dtlMyPK) throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(dtlMyPK);
        if (dtl.getAskFrmStateDtl()== AskFrmStateDtl.Submit)
        {
            throw new RuntimeException("err@已经是提交状态。");
        }

        GenerAskFrm askFrm = new GenerAskFrm(dtl.getRefMyPK());

        //1.0 检查是否可以发起,有可能在保存的时候，时间已经到了。
        IsCanStartAskFrm(askFrm);

        dtl.setAskFrmStateDtl(AskFrmStateDtl.Submit);
        dtl.setSubmitDT(DataType.getCurrentDateTime()); //提交日期.
        dtl.Update();

        askFrm.Update(); //更新数量.

        GEEntityNoName gEEntityNoName = new GEEntityNoName(askFrm.getFrmID(), dtlMyPK);
        gEEntityNoName.SetValByKey("AskFrmStateDtl",AskFrmStateDtl.Submit.getValue());
        gEEntityNoName.SetValByKey("SubmitDT", DataType.getCurrentDateTime()); //设置提交.
        gEEntityNoName.DirectUpdate();
        return "提交成功.";
    }
    /**
     删除

     @param mypkOfDtl
     @return
     */
    public static void AskFrmDtl_Delete(String mypkOfDtl) throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(mypkOfDtl);
        GenerAskFrm askFrm = new GenerAskFrm(dtl.getRefMyPK());
        if (askFrm.getAskFrmState()== AskFrmState.Over || askFrm.getAskFrmState() == AskFrmState.ForceOver)
        {
            throw new RuntimeException("err@活动已经完成您不能删除?");
        }
        dtl.Delete();

        //删除表单数据.
        GEEntityNoName enEn = new GEEntityNoName(askFrm.getFrmID());
        enEn.setNo(mypkOfDtl);
        enEn.RetrieveFromDBSources();
        enEn.Delete();

        //更新下发数量.
        askFrm.Update();
    }
    /**
     删除活动

     @param mypk
     @return
     */
    public static String AskFrm_Delete(String mypk) throws Exception {
        GenerAskFrm generAskFrm = new GenerAskFrm(mypk);
        if (generAskFrm.getRecNo().equals(WebUser.getNo()) == false)
        {
            throw new RuntimeException("err@不是您创建的活动，不能删除.");
        }

        DBAccess.RunSQL("DELETE FROM Frm_GenerAskFrm WHERE MyPK='" + mypk + "'");
        DBAccess.RunSQL("DELETE FROM Frm_GenerAskFrmDtl WHERE RefMyPK='" + mypk + "'");
        return "删除成功.";
    }


    /**
     撤销提交

     @param dtlMyPK
     @return
     */
    public static String AskFrmDtl_SubmitUn(String dtlMyPK) throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(dtlMyPK);

        GenerAskFrm askFrm = new GenerAskFrm(dtl.getRefMyPK());

        //1.0 检查是否可以发起,有可能在保存的时候，时间已经到了。
        IsCanStartAskFrm(askFrm);

        dtl.setAskFrmStateDtl(AskFrmStateDtl.Draft); //编辑中.
        dtl.setSubmitDT(""); //撤销提交.
        dtl.Update();

        GEEntityNoName gEEntityNoName = new GEEntityNoName(askFrm.getFrmID(), dtlMyPK);
        gEEntityNoName.SetValByKey("AskFrmStateDtl", 1); //设置编辑中.
        gEEntityNoName.SetValByKey("SubmitDT", ""); //设置提交.

        gEEntityNoName.DirectUpdate();

        askFrm.Update(); //更新数量.

        return "撤销成功.";
    }
    /**
     获得主键

     @param askFrmMyPK 活动ID
     @param userID 用户ID,或者WXID,或者Tel
     @param userName 用户名
     @return 实例ID
     */
    public static String AskFrm_GenerPK(String askFrmMyPK, String userID, String userName) throws Exception {
        GenerAskFrm askFrm = new GenerAskFrm(askFrmMyPK);
        //1.0 检查是否可以发起。
        IsCanStartAskFrm(askFrm);


        //2.0 检查是否有Dtl列表记录，如果有记录，就返回.
        String mypk = askFrm.getMyPK()+ "_" + userID;
        GenerAskFrmDtl dtl = new GenerAskFrmDtl();
        dtl.setMyPK(mypk);
        //说明有记录.
        if (dtl.RetrieveFromDBSources() == 1)
        {
            if(askFrm.getAskFrmApp().equals("AskBill"))
            {
                return dtl.getMyPK();
            }
            if (askFrm.getAskFrmApp().equals("AskFlow"))
            {
                return String.valueOf(dtl.getWorkID());
            }
        }

        dtl.SetValByKey("UserID", userID);
        dtl.SetValByKey("UserName", userName);
        String askFrmAndUserType = askFrm.getAskFrmApp() + "." + askFrm.getUserType();
        if (askFrm.getAskFrmApp().equals("AskBill"))
        {
            return AskFrm_GenerBillPK(askFrmAndUserType, askFrm, dtl);
        }
        if(askFrm.getAskFrmApp().equals("AskFlow"))
        {
            return AskFrm_GenerFlowPK(askFrmAndUserType, askFrm, dtl);
        }

        return "";
    }

    /**
     单据发起

     @param askFrmAndUserType
     @param askFrm
     @param dtl
     @return
     */

    private static String AskFrm_GenerBillPK(String askFrmAndUserType, GenerAskFrm askFrm, GenerAskFrmDtl dtl) throws Exception {
        //初始化ID.
        GEEntityNoName geEn = new GEEntityNoName(askFrm.getFrmID());
        ///#region 内部 - 单据. 单次.
        if (askFrmAndUserType.equals("AskBill.Inside") == true)
        {
            //单次.
            if (askFrm.getDBTime() == 0)
            {
                String pkNo = askFrm.getMyPK() + "_" + WebUser.getNo();

                dtl.setMyPK(pkNo);
                dtl.SetValByKey("RefMyPK", askFrm.getMyPK());
                dtl.SetValByKey("AskFrmStateDtl", 0);
                dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
                dtl.Insert();

                geEn.setNo(pkNo);
                int i = geEn.RetrieveFromDBSources();
                if (i == 1)
                {
                    int state = geEn.GetValIntByKey("AskFrmStateDtl");
                    if (state == 2)
                    {
                        return "err@您已经提交了，不能在修改。";
                    }
                    return geEn.getNo();
                }
                else
                {
                    geEn.SetValByKey("AskFrmStateDtl", 0);
                    geEn.SetValByKey("No", dtl.getMyPK());
                    geEn.SetValByKey("Name", askFrm.getTitle());
                    geEn.SetValByKey("RefMyPK", askFrm.getMyPK()); //活动的ID.
                    geEn.SetValByKey("RecNo", WebUser.getNo()); //微信ID.
                    geEn.SetValByKey("RecName", WebUser.getName()); //微信名称.

                    geEn.SetValByKey("DeptNo", WebUser.getDeptNo()); //部门编号.
                    geEn.SetValByKey("DeptName", WebUser.getDeptName()); //部门名称.

                    geEn.SetValByKey("RDT", DataType.getCurrentDateTime()); //记录日期.
                    geEn.SetValByKey("IP", "127.0.0.1"); //IP地址
                    geEn.SetValByKey("ShengFen", "山东"); //IP地址
                    geEn.SetValByKey("City", "济南"); //IP地址
                    geEn.SetValByKey("No", pkNo); //给主键赋值.
                    geEn.Insert();
                }
                return geEn.getNo();
            }

            //多次.
            if (askFrm.getDBTime() == 1)
            {
                int i = geEn.Retrieve("RecNo", WebUser.getNo(), "RefMyPK", askFrm.getMyPK(), "AskFrmStateDtl", 1);
                if (i == 1)
                {
                    return geEn.getNo(); //如果没有使用,编辑中.
                }

                dtl.SetValByKey("RefMyPK", askFrm.getMyPK());
                dtl.SetValByKey("AskFrmStateDtl", 1);
                dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
                dtl.setMyPK(DBAccess.GenerGUID());
                dtl.Insert();


                geEn.SetValByKey("AskFrmStateDtl", 1);
                geEn.SetValByKey("RefMyPK", askFrm.getMyPK());
                geEn.SetValByKey("RecNo", WebUser.getNo()); //微信ID.
                geEn.SetValByKey("RecName", WebUser.getName()); //微信名称.

                geEn.SetValByKey("DeptNo", WebUser.getDeptNo()); //部门编号.
                geEn.SetValByKey("DeptName", WebUser.getDeptName()); //部门名称.

                geEn.SetValByKey("RDT", DataType.getCurrentDateTime()); //记录日期.
                geEn.SetValByKey("IP", "127.0.0.1"); //IP地址
                geEn.SetValByKey("ShengFen", "山东"); //IP地址
                geEn.SetValByKey("City", "济南"); //IP地址
                geEn.SetValByKey("No", dtl.getMyPK());
                geEn.Insert();
                return geEn.getNo();
            }
        }
        ///#endregion 内部单据.

        ///#region 外部.- 单据
        if (askFrm.getAskFrmApp().equals("AskBill.Outside") == true)
        {
            //单次.
            if (askFrm.getDBTime() == 0)
            {
                String pkNo = askFrm.getMyPK()+ "_" + WebUser.getNo();
                geEn.setNo(pkNo);
                int i = geEn.RetrieveFromDBSources();
                if (i == 1)
                {
                    int state = geEn.GetValIntByKey("AskFrmStateDtl");
                    if (state == 2)
                    {
                        return "err@您已经提交了，不能在修改。";
                    }
                    return geEn.getNo();
                }
                else
                {
                    geEn.SetValByKey("AskFrmStateDtl", 1);
                    geEn.SetValByKey("RefMyPK", askFrm.getMyPK());
                    geEn.SetValByKey("RecNo", WebUser.getNo()); //微信ID.
                    geEn.SetValByKey("RecName", WebUser.getName()); //微信名称.

                    geEn.SetValByKey("DeptNo", WebUser.getDeptNo()); //部门编号.
                    geEn.SetValByKey("DeptName", WebUser.getDeptName()); //部门名称.

                    geEn.SetValByKey("RDT", DataType.getCurrentDateTime()); //记录日期.
                    geEn.SetValByKey("IP", "127.0.0.1"); //IP地址
                    geEn.SetValByKey("ShengFen", "山东"); //IP地址
                    geEn.SetValByKey("City", "济南"); //IP地址
                    geEn.SetValByKey("No", pkNo);
                    geEn.Insert();
                }
                return geEn.getNo();
            }
            //多次.
            if (askFrm.getDBTime() == 1)
            {
                int i = geEn.Retrieve("RecNo", WebUser.getNo(), "RefMyPK", askFrm.getMyPK());
                if (i == 1)
                {
                    int state = geEn.GetValIntByKey("AskFrmStateDtl");
                    if (state == 1)
                    {
                        return geEn.getNo(); //如果没有使用,编辑中.
                    }
                }

                geEn.SetValByKey("AskFrmStateDtl", 1);
                geEn.SetValByKey("RefMyPK", askFrm.getMyPK());
                geEn.SetValByKey("RecNo", WebUser.getNo()); //微信ID.
                geEn.SetValByKey("RecName", WebUser.getName()); //微信名称.

                geEn.SetValByKey("DeptNo", WebUser.getDeptNo()); //部门编号.
                geEn.SetValByKey("DeptName", WebUser.getDeptName()); //部门名称.

                geEn.SetValByKey("RDT", DataType.getCurrentDateTime()); //记录日期.
                geEn.SetValByKey("IP", "127.0.0.1"); //IP地址
                geEn.SetValByKey("ShengFen", "山东"); //IP地址
                geEn.SetValByKey("City", "济南"); //IP地址
                geEn.SetValByKey("No", DBAccess.GenerGUID());
                geEn.Insert();
                return geEn.getNo();
            }
        }
        ///#endregion 外部 - 单据.
        return geEn.getNo();
    }
    private static String AskFrm_GenerFlowPK(String askFrmAndUserType, GenerAskFrm askFrm, GenerAskFrmDtl dtl) throws Exception {
        //初始化ID.
        GenerWorkFlow gwf = new GenerWorkFlow();
        ///#region 内部 - 流程. 单次.
        if (askFrmAndUserType.equals("AskFlow.Inside") == true)
        {
            //单次.
            if (askFrm.getDBTime()== 0)
            {
                String pkNo = askFrm.getMyPK() + "_" + WebUser.getNo();
                dtl.setMyPK(pkNo);
                dtl.SetValByKey("RefMyPK", askFrm.getMyPK());
                dtl.SetValByKey("AskFrmStateDtl", 0);
                dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
                dtl.SetValByKey("UserID", WebUser.getNo());
                dtl.SetValByKey("UserName", WebUser.getName());

                long workID = bp.wf.Dev2Interface.Node_CreateBlankWork(askFrm.getFlowNo(), WebUser.getNo());
                String paras = "@RefGenerAskFrmMyPK=" + askFrm.getMyPK() + "@AskFrmDtlState=-1@RefGenerAskFrmDtlMyPK=" + dtl.getMyPK(); //下发状态.
                bp.wf.Dev2Interface.Flow_SetFlowParas(workID, paras); //设置参数.
                bp.wf.Dev2Interface.Node_SetDraft2Todolist(workID); //把草稿设置为待办.

                dtl.SetValByKey("WorkID", workID); //为这个人设置一个待办.

                dtl.Insert();

                return (new Long(workID)).toString();
            }

            //多次.
            if (askFrm.getDBTime()== 1)
            {
                int i = gwf.Retrieve("Starter", WebUser.getNo(), "FK_Flow",  askFrm.getFlowNo(), "WFState", 0);
                if (i == 1)
                {
                    return String.valueOf(gwf.getWorkID()); //如果没有使用,编辑中.
                }

                dtl.SetValByKey("RefMyPK", askFrm.getMyPK());
                dtl.SetValByKey("AskFrmStateDtl", 1);
                dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
                dtl.setMyPK(DBAccess.GenerGUID());
                dtl.SetValByKey("UserID", WebUser.getNo());
                dtl.SetValByKey("UserName", WebUser.getName());

                long workID = bp.wf.Dev2Interface.Node_CreateBlankWork( askFrm.getFlowNo(), WebUser.getNo());
                String paras = "@RefGenerAskFrmMyPK=" + askFrm.getMyPK() + "@AskFrmDtlState=-1@RefGenerAskFrmDtlMyPK=" + dtl.getMyPK(); //下发状态.
                bp.wf.Dev2Interface.Flow_SetFlowParas(workID, paras); //设置参数.
                bp.wf.Dev2Interface.Node_SetDraft2Todolist(workID); //把草稿设置为待办.

                dtl.SetValByKey("WorkID", workID); //为这个人设置一个待办.

                dtl.Insert();

                return (new Long(workID)).toString();
            }
        }
        ///#endregion 内部流程.

        ///#region 外部.- 流程
        if (askFrmAndUserType.equals("AskBill.Outside") == true)
        {
            //单次.
            if (askFrm.getDBTime()== 0)
            {
                String pkNo = askFrm.getMyPK() + "_" + WebUser.getNo();
                dtl.setMyPK(pkNo);
                dtl.SetValByKey("RefMyPK", askFrm.getMyPK());
                dtl.SetValByKey("AskFrmStateDtl", 0);
                dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
                dtl.SetValByKey("UserID", WebUser.getNo());
                dtl.SetValByKey("UserName", WebUser.getName());

                long workID = bp.wf.Dev2Interface.Node_CreateBlankWork( askFrm.getFlowNo(), WebUser.getNo());
                String paras = "@RefGenerAskFrmMyPK=" + askFrm.getMyPK() + "@AskFrmDtlState=-1@RefGenerAskFrmDtlMyPK=" + dtl.getMyPK(); //下发状态.
                bp.wf.Dev2Interface.Flow_SetFlowParas(workID, paras); //设置参数.
                bp.wf.Dev2Interface.Node_SetDraft2Todolist(workID); //把草稿设置为待办.

                dtl.SetValByKey("WorkID", workID); //为这个人设置一个待办.

                dtl.Insert();

                return (new Long(workID)).toString();
            }
            //多次.
            if (askFrm.getDBTime()== 1)
            {
                int i = gwf.Retrieve("Starter", WebUser.getNo(), "FK_Flow",  askFrm.getFlowNo(), "WFState", 0);
                if (i == 1)
                {
                    return String.valueOf(gwf.getWorkID()); //如果没有使用,编辑中.
                }

                dtl.SetValByKey("RefMyPK", askFrm.getMyPK());
                dtl.SetValByKey("AskFrmStateDtl", 1);
                dtl.SetValByKey("RDT", DataType.getCurrentDateTime()); //下发时间.
                dtl.setMyPK(DBAccess.GenerGUID());
                dtl.SetValByKey("UserID", WebUser.getNo());
                dtl.SetValByKey("UserName", WebUser.getName());

                long workID = bp.wf.Dev2Interface.Node_CreateBlankWork( askFrm.getFlowNo(), WebUser.getNo());
                String paras = "@RefGenerAskFrmMyPK=" + askFrm.getMyPK() + "@AskFrmDtlState=-1@RefGenerAskFrmDtlMyPK=" + dtl.getMyPK(); //下发状态.
                bp.wf.Dev2Interface.Flow_SetFlowParas(workID, paras); //设置参数.
                bp.wf.Dev2Interface.Node_SetDraft2Todolist(workID); //把草稿设置为待办.

                dtl.SetValByKey("WorkID", workID); //为这个人设置一个待办.

                dtl.Insert();

                return (new Long(workID)).toString();
            }
        }
        ///#endregion 外部 - 流程.
        return "";
    }
    /**
     设置结束

     @param mypk
     @return
     */
    public static String AskFrm_SetOver(String mypk) throws Exception {
        GenerAskFrm askFrm = new GenerAskFrm(mypk);
        askFrm.SetValByKey("AskFrmSta", AskFrmState.ForceOver.getValue()); //强制结束.
        askFrm.Update();

        //设置强制结束.
        String sql = "UPDATE Frm_GenerAskFrmDtl SET AskFrmStateDtl=9 WHERE RefMyPK='" + mypk + "' AND AskFrmStateDtl IN (-1,0,1) ";
        DBAccess.RunSQL(sql);

        sql = "UPDATE Frm_GenerAskFrm SET AskFrmState=3 WHERE MyPK='" + mypk + "'"; //设置强制结束
        DBAccess.RunSQL(sql);


        GEEntityNoName gEEntityNoName = new GEEntityNoName(askFrm.getFrmID());
        String ptable = gEEntityNoName.getEnMap().getPhysicsTable();

        sql = "UPDATE " + ptable + " SET AskFrmStateDtl=9 WHERE RefMyPK='" + mypk + "' AND AskFrmStateDtl IN (-1,0,1) ";
        DBAccess.RunSQL(sql);

        return "设置结束.";
    }
    /**
     检查是否可以发起？

     @param frm
     @return
     @exception Exception
     */
    public static boolean IsCanStartAskFrm(GenerAskFrm frm) throws Exception {
        ///#region 1.检查，是否可以调用?
        // 1.检查状态.
        if (frm.getAskFrmState() == AskFrmState.Over)
        {
            throw new RuntimeException("err@当前已经完成【" + frm.getTitle() + "】");
        }
        if (frm.getAskFrmState() == AskFrmState.Design)
        {
            throw new RuntimeException("err@在设计之中【" + frm.getTitle() + "】");
        }

        if (DataType.IsNullOrEmpty(frm.GetValStrByKey("DTFrom")) == true || DataType.IsNullOrEmpty(frm.GetValStrByKey("DTTo")) == true)
        {
            return true;
        }

        // 2. 检查时间,是否是在合理的范围内.
        java.util.Date now = new java.util.Date();
        if (frm.getDTFrom().before(now) && frm.getDTTo().after(now))
        {

        }
        else
        {
            if (frm.getAskFrmState() != AskFrmState.Over)
            {
                frm.SetValByKey("AskFrmState", 2);
                frm.Update();
            }
            throw new RuntimeException("err@活动已经结束【" + frm.getTitle() + "】");
        }
        ///#endregion 检查.
        return true;
    }

    public static void AskFlow_ChangeState(AskFrmStateDtl askFrmStateDtl, String askFrmDtlMyPK) throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(askFrmDtlMyPK);

        GenerAskFrm askFrm = new GenerAskFrm(dtl.getRefMyPK());
        //检查是否可以发起和处理审批流程
        IsCanStartAskFrm(askFrm);

        dtl.setAskFrmStateDtl(askFrmStateDtl);
        dtl.Update();
        askFrm.Update();

    }
}