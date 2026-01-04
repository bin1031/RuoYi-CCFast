package bp.ccbill.askfrm;
import bp.ccbill.FrmEntityNoName;
import bp.da.*;
import bp.difference.*;
import bp.sys.*;
import bp.web.*;
import bp.pub.*;

import java.io.UnsupportedEncodingException;

/**
 页面功能实体

 */
public class HttpHandlerFrmAsk extends bp.difference.handler.DirectoryPageBase
{
    /**
     构造函数

     */
    public HttpHandlerFrmAsk()
    {
    }
    /**
     创建一个活动

     @return
     */
    public final String CreateAskFrm() throws Exception {
        return bp.ccbill.askfrm.Dev2InterfaceAskFrm.CreateAskFrm(this.getFrmID(), this.GetRequestVal("Title"));
    }
    /**
     流程编号

     @return
     */
    public final String CreateAskFlow() throws Exception {
        return bp.ccbill.askfrm.Dev2InterfaceAskFrm.CreateAskFlow(this.getFlowNo(), this.GetRequestVal("Title"));
    }
    public final String GL_AskFrmHistory()
    {
        return bp.tools.Json.ToJson(bp.ccbill.askfrm.Dev2InterfaceAskFrm.DB_History(this.getFrmID()));
    }
    /**
     公共活动

     @return
     */
    public final String GL_AskFrmPublic()
    {
        return bp.tools.Json.ToJson(bp.ccbill.askfrm.Dev2InterfaceAskFrm.DB_Public());
    }
    /**
     进行中的活动

     @return
     */
    public final String GL_AskFrmRuning()
    {
        return bp.tools.Json.ToJson(bp.ccbill.askfrm.Dev2InterfaceAskFrm.DB_Runing(this.getFrmID()));
    }
    /**
     创建活动

     @return
     */
    public final String GL_AskFrmStart()
    {
        return bp.tools.Json.ToJson(bp.ccbill.askfrm.Dev2InterfaceAskFrm.DB_Start(this.getFrmID()));
    }
    /**
     我创建的活动

     @return
     */
    public final String GL_AskFrmMyCreate() throws Exception {
        return bp.tools.Json.ToJson(bp.ccbill.askfrm.Dev2InterfaceAskFrm.DB_MyCreate(this.getFrmID()));
    }
    /**
     执行催办

     @return
     */
    public final String GL_AskFrmDtl_Press() throws Exception {
        String[] strs = this.getMyPK().split(java.util.regex.Pattern.quote(","), -1);
        String toEmps = "";
        for (String str : strs)
        {
            if (DataType.IsNullOrEmpty(str) == true)
            {
                continue;
            }
            toEmps += bp.ccbill.askfrm.Dev2InterfaceAskFrm.AskFrmDtl_Press(str) + "\t\n";
        }
        return "催办成功，通知给：" + toEmps;
    }
    /**
     删除从表

     @return
     */
    public final String GL_AskFrmDtl_Delete() throws Exception {
        bp.ccbill.askfrm.Dev2InterfaceAskFrm.AskFrmDtl_Delete(this.getMyPK());
        return "删除成功.";
    }
    /**
     获得列表

     @return
     */
    public final String GL_AskFrmDtl_Init() throws Exception {
        GenerAskFrmDtls dtls = new GenerAskFrmDtls();
        dtls.Retrieve("RefMyPK", this.getMyPK(), "RDT");
        return dtls.ToJson();
    }
    /**
     内部任务下发

     @return
     */
    public final String TS_Send() throws Exception {
        //操作类型 发送，抄送（不做处理），发送+审核，发送+抄送+审核
        GenerAskFrm askFrm = new GenerAskFrm(this.getMyPK());

        //组合要发送到的人员编号：把部门人员，三者相加进来.
        String nos = askFrm.getSendEmps() + ",";
        String names = askFrm.getSendEmpsT() + ",";
        //判断是否按交集计算.
        if (this.GetRequestValBoolen("IsJiaoJi") == false)
        {
            RefObject<String> tempRef_nos = new RefObject<String>(nos);
            RefObject<String> tempRef_names = new RefObject<String>(names);
            nos+=bp.port.Glo.GenerEmpNosByDeptNos(askFrm.getSendDepts());
            nos+=bp.port.Glo.GenerEmpNosByStationNos(askFrm.getSendStas());
        }
        else
        {
            //求交集.
            nos+=bp.port.Glo.GenerEmpNosByStationAndDeptJiaoJi(askFrm.getSendStas(), askFrm.getSendDepts());
        }
        nos+=bp.port.Glo.GenerEmpNosByDeptLeadersNos(askFrm.GetValStringByKey("SendDeptLeaders")); //获得部门领导.
        nos = nos.replace(",,",",");
        if(nos.equals(askFrm.getSendEmps() + ",")==false){
            DataTable dt = DBAccess.RunSQLReturnTable("SELECT Name From Port_Emp WHERE NoIN (" + bp.port.Glo.GenerWhereInSQL(nos) + ")" );
            names = "";
            for(DataRow dr : dt.Rows)
            {
                names += dr.getValue(0)+",";
            }
        }
        String strs = Dev2InterfaceAskFrm.AskFrm_RelToEmps(askFrm, nos, names);
        if (askFrm.getAskFrmState() == AskFrmState.Design)
            askFrm.setAskFrmState(AskFrmState.Runing);
        //下发数量.
        askFrm.SetValByKey("NumRelEmp", DBAccess.RunSQLReturnValInt("SELECT COUNT(*) FROM Frm_GenerAskFrmDtl WHERE RefMyPK='" + this.getMyPK() + "'"));
        askFrm.setAskFrmState(AskFrmState.Runing);
        askFrm.Update();

        return strs;
    }
    /**
     单个人员的发送

     @return
     */
    public final String Single_Send() throws Exception {
        return Dev2InterfaceAskFrm.AskFrm_RelToEmp(this.getMyPK(), WebUser.getNo(), WebUser.getName());
    }

    ///#region  界面 .
    /**
     生成二维码.

     @return
     */
    public final String GenerAskFrm_WXQRCode_Gener() throws Exception {
        String webUrl = this.GetRequestVal("WebUrl");

        GenerAskFrm frm = new GenerAskFrm(this.getMyPK());

        //生成一个文件.
        String imgPath = SystemConfig.getPathOfTemp() + "/" + this.getMyPK() + ".jpg";

        //要生成的URL.
        String url = webUrl + "/FrmAskQRCode?MyPK=" + this.getMyPK();

        //存储到这里.
        DBAccess.SaveFileToDB(imgPath, "Frm_GenerFrmAsk", "MyPK", this.getMyPK(), "DBFile");

        frm.setShareUrl(url);
        frm.Update(); //更新.

        return "关于【" + frm.getTitle() + "】分享连接: " + url;
    }
    /**
     生成MyPK

     @return
     */
    public final String AskFrm_GenerPK() throws Exception {
        return Dev2InterfaceAskFrm.AskFrm_GenerPK(this.getMyPK(), WebUser.getNo(), WebUser.getName());
    }
    /**
     表单提交

     @return
     */
    public final String AskFrmDtl_Submit() throws Exception {
        return Dev2InterfaceAskFrm.AskFrmDtl_Submit(this.getNo());
    }
    /**
     撤销提交

     @return
     */
    public final String AskFrmDtl_SubmitUn() throws Exception {
        return Dev2InterfaceAskFrm.AskFrmDtl_SubmitUn(this.getNo());
    }
    public final String AskFrm_Delete() throws Exception {
        return Dev2InterfaceAskFrm.AskFrm_Delete(this.getMyPK());
    }
    /**
     设置结束

     @return
     */
    public final String AskFrm_SetOver() throws Exception {
        return Dev2InterfaceAskFrm.AskFrm_SetOver(this.getMyPK());
    }
    /**
     表单保存

     @return
     */
    public final String AskFrmDtl_Save() throws Exception {
        return Dev2InterfaceAskFrm.AskFrmDtl_Save(this.getNo());
    }

    public final String AskFrmDtl_FrmSave() throws Exception {
        java.util.Hashtable ht = PubClass.GetMainTableHT();
        return Dev2InterfaceAskFrm.AskFrmDtl_FrmSave(this.getNo(), ht);
    }
    public final String AskFrm_ChangeState() throws Exception {
        GenerAskFrmDtl dtl = new GenerAskFrmDtl(this.getNo());
        GenerAskFrm askFrm = new GenerAskFrm(dtl.getRefMyPK());
        if (dtl.getAskFrmStateDtl() == AskFrmStateDtl.Release && dtl.getUserID().equals(WebUser.getNo()))
        {
            dtl.setAskFrmStateDtl(AskFrmStateDtl.Draft);
            dtl.Update();
            askFrm.Update();
            GEEntityNoName en = new GEEntityNoName(askFrm.getFrmID(), this.getNo());
            en.SetValByKey("AskFrmStateDtl", 0);
            en.DirectUpdate();
        }
        return askFrm.ToJson();
    }

    public final String CheckAskFrm() throws Exception {
        FrmEntityNoName frm = new FrmEntityNoName(this.getFrmID());
        frm.CheckEnityTypeAttrsFor_AskFrm();
        return "检查成功.";
    }

    ///#endregion 界面方法.

}
