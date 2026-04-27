package bp.App.Demo;
import bp.da.*;
import bp.difference.SystemConfig;
import bp.difference.handler.DirectoryPageBase;
import bp.web.WebUser;
import bp.wf.Dev2Interface;
import bp.wf.OverrideEvent;
import bp.wf.SMSMsgType;

public class Handler_Demo extends DirectoryPageBase {

    /**
     * 执行发送站内信
     * @return
     */
    public String Frm_SendMessage() throws Exception {
        String pkVal = this.GetRequestVal("PKVal"); // 主键值
        String frmID = this.GetRequestVal("FrmID"); // 表单ID
        String openUrl = this.GetRequestVal("OpenUrl"); // 点击消息打开的页面
        String toUserNo = this.GetRequestVal("ToUserNo"); // 消息接收人编号
        String msgDoc = this.GetRequestVal("MsgDoc"); // 消息内容
        String msgTitle = this.GetRequestVal("MsgTitle"); // 消息标题
        if (DataType.IsNullOrEmpty(toUserNo))
            return "err@参数toUserNo不能为空";
        if (DataType.IsNullOrEmpty(msgDoc))
            return "err@参数msgDoc不能为空";

        if (DataType.IsNullOrEmpty(msgTitle))
            msgTitle = "站内消息提醒";

        String atParas = "@PushType=SMS0,EMAIL0,DD0,WeChat0,Msg1,WebServices0"
                + "@PKVal=" + pkVal
                + "@FrmID=" + frmID;

        String msgFlag = "InnerMsg_" + WebUser.getNo() + "_" + DataType.getCurrentDataTime();

        try {
            Dev2Interface.Port_SendMessage(toUserNo, msgDoc, msgTitle, SMSMsgType.Self, msgFlag, WebUser.getNo(), openUrl, "Msg", 0, null, atParas);
            return "info@消息发送成功.";
        } catch (Exception e) {
            return "err@" + e.getMessage();
        }
    }

    /// <summary>
    /// Pop填充
    /// </summary>
    /// <returns></returns>
    public String PopBanJi_Init()
    {
        String key = this.GetRequestVal("Key");
        String sql = "SELECT BZR as PopBZR, Tel as PopTel FROM Demo_BanJi WHERE No='" + key + "' ";
        DataTable dataTable = DBAccess.RunSQLReturnTable(sql);
        return bp.tools.Json.ToJson(dataTable);
    }
    /**
     * 使用占位符例子
     * @return
     * @throws Exception
     */
    public String ZhiBiaoFXFF_SetMainVer() throws Exception {
        String no = this.GetRequestVal("No");
        ZhiBiaoFXFF en = new ZhiBiaoFXFF(no);

        StringBuilder sqlBuilder = new StringBuilder();
        sqlBuilder.append("UPDATE Demo_ZhiBiaoFXFF SET EnSta=1 WHERE EnSta=0 AND Mark=")
                .append(SystemConfig.getAppCenterDBVarStr()).append("mark");
        Paras ps = new Paras();
        ps.SQL = sqlBuilder.toString();
        ps.Add("mark", en.getMark());
        DBAccess.RunSQL(ps);

        en.SetValByKey("EnSta", 0); //S设置为可用..
        en.Update();
//        Log.DebugWriteError("MidStrEx Err:" + ex.getMessage());
        return "info@执行成功,请刷新.";
    }


    /// <summary>
    /// 生成版本号.
    /// </summary>
    /// <returns></returns>
    public String ZhiBiaoFXFF_GenerVer() throws Exception {
        String no = this.GetRequestVal("No");
        ZhiBiaoFXFF en = new ZhiBiaoFXFF(no);

        StringBuilder sqlBuilder = new StringBuilder();
        sqlBuilder.append("SELECT count(*) FROM Demo_ZhiBiaoFXFF WHERE Mark=")
                .append(SystemConfig.getAppCenterDBVarStr()).append("Mark");
        Paras ps = new Paras();
        ps.SQL = sqlBuilder.toString();
        ps.Add("Mark", en.getMark());
        int maxVer = DBAccess.RunSQLReturnValInt(ps) + 1;

        //生成新的编号.
        en.setNo(en.getMark() + "_" + maxVer); // en.GenerNewNo;
        en.SetValByKey("EnVer", maxVer);
        en.SetValByKey("EnSta", 2); //设置为不可用.
        en.Insert();

        return String.valueOf(maxVer);

        // return "版本生成成功,编号:" + en.No + " 版本号:" + maxVer;
    }

    /// <summary>
    /// 注销学籍
    /// </summary>
    /// <returns></returns>
    public String Student_ZhuXiaoXueJi()
    {
        String name = this.GetRequestVal("Name");
        String stuNo = this.GetRequestVal("No");
        //DBAccess.RunSQL("xxxx");
        return "注销成功:" + stuNo + " Name:" + name;
    }
    /// <summary>
    /// 缴纳班费
    /// </summary>
    /// <returns></returns>
    public String Student_JiaoNaXueFei()
    {
        String name = this.GetRequestVal("Name");
        String stuNo = this.GetRequestVal("No");
        return "缴纳成功:" + stuNo + " Name:" + name;
    }

    /// <summary>
    /// 获得班级列表
    /// </summary>
    /// <returns></returns>
    public String Student_GenerBanJis()
    {
        String sql = "SELECT No,Name FROM Demo_BanJi WHERE 1=1";
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        dt.Columns.get(0).ColumnName = "No";
        dt.Columns.get(1).ColumnName = "Name";
        return bp.tools.Json.ToJson(dt);
    }
    /**
     * 企业微信推送调用demo
     */
    public String qywx_send() throws Exception {
        //推送内容
        String content= this.GetRequestVal("content");
        //接收人No
        String userNo = this.GetRequestVal("userNo");
        //发送标题
        String title = this.GetRequestVal("title");
        OverrideEvent.SendToWeiXin(userNo, title, content);
        return "success";
    }

    /**
     *  车辆信息判断是否车牌重复
     *
     * @return
     * @throws Exception
     */
    public String exeCustomerInfoChange()
    {
        try
        {
            //必用字段
            String No=this.GetRequestVal("No");
            //判断是否有车牌一样的情况
            DataTable checkTable = new DBAccess().RunSQLReturnTable("SELECT license_plate  FROM En_CheLiangTaiZhang WHERE license_plate = '" + this.GetRequestVal("license_plate") + "' AND No <> '" + No + "'");
            if (checkTable.Rows.size() > 0 ) {
                return "sameCode"+checkTable.Rows.get(0).getValue("CR_Name").toString();
            }
        }
        catch (Exception ex)
        {
            return "err@信息出错" + ex.getMessage();
        }
        return "success";
    }
}
