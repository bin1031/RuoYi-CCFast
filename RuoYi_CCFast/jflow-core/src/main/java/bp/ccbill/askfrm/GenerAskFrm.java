package bp.ccbill.askfrm;

import bp.da.*;
import bp.en.*;


/**
 * 调查问卷
 */
public class GenerAskFrm extends EntityMyPK {
    
    public String getRecNo() {
        return this.GetValStrByKey("RecNo");
    }
    
    public String getRecName() {
        return this.GetValStrByKey("RecName");
    }
    
    public String getSendEmps() {
        return this.GetValStrByKey("SendEmps");
    }
    
    public String getSendEmpsT() {
        return this.GetValStrByKey("SendEmpsT");
    }
    
    public String getSendDepts() {
        return this.GetValStrByKey("SendDepts");
    }
    
    public String getSendStas() {
        return this.GetValStrByKey("SendStations");
    }
    
    public boolean isIsJiaoJi() {
        return this.GetValBooleanByKey("IsJiaoJi");
    }
    
    public String getSendDeptLeaders() {
        return this.GetValStrByKey("SendDeptLeaders");
    }
    
    /**
     * 1=微信用户, 0=内部用户
     */
    public String getUserType() {
        return this.GetValStrByKey("UserType");
    }
    
    public void setUserType(String value) {
        this.SetValByKey("UserType", value);
    }
    
    /**
     * 标题
     */
    public String getTitle() {
        return this.GetValStrByKey("Title");
    }
    
    /**
     * 流程编号
     */
    public String getFlowNo() {
        return this.GetValStrByKey("FlowNo");
    }
    
    public String getFlowName() {
        return this.GetValStrByKey("FlowName");
    }
    
    /**
     * 表单ID
     */
    public String getFrmID() {
        return this.GetValStrByKey("FrmID");
    }
    
    /**
     * 表单名称
     */
    public String getFrmName() {
        return this.GetValStrByKey("FrmName");
    }
    
    /**
     * 分享连接
     */
    public String getShareUrl() {
        return this.GetValStrByKey("ShareUrl");
    }
    
    public void setShareUrl(String value) {
        this.SetValByKey("ShareUrl", value);
    }
    
    /**
     * 问卷模式： AskBill,AskExam,AskFlow
     */
    public String getAskFrmApp() {
        return this.GetValStrByKey("AskFrmApp");
    }
    
    public void setAskFrmApp(String value) {
        this.SetValByKey("AskFrmApp", value);
    }
    
    /**
     * 状态 @0=设计中@1=运行中@2=已完成 3=强制结束
     */
    public AskFrmState getAskFrmState() {
        return AskFrmState.fromValue(this.GetValIntByKey("AskFrmState"));
    }
    
    public void setAskFrmState(AskFrmState value) {
        this.SetValByKey("AskFrmState", value.getValue());
    }
    
    /**
     * 填写次数0=单次,1=多次
     */
    public int getDBTime() {
        return this.GetValIntByKey("DBTime");
    }
    
    public java.util.Date getDTFrom() {
        return this.GetValDate("DTFrom");
    }
    
    public java.util.Date getDTTo() {
        return this.GetValDate("DTTo");
    }
    
    /**
     * 权限控制
     */
    @Override
    public UAC getHisUAC() {
        UAC uac = new UAC();
        if ("admin".equals(bp.web.WebUser.getNo())) {
            uac.IsDelete = false;
            uac.IsUpdate = true;
            return uac;
        }
        uac.Readonly();
        return uac;
    }
    
    /**
     * 调查问卷
     */
    public GenerAskFrm() {
    }
    
    /**
     * 调查问卷
     * @param myPK 主键
     */
    public GenerAskFrm(String myPK) throws Exception {
        this.setMyPK(myPK);
        this.Retrieve();
    }
    
    /**
     * EnMap
     */
    @Override
    public Map getEnMap() {
        if (this.get_enMap() != null)
            return this.get_enMap();
        
        Map map = new Map("Frm_GenerAskFrm", "调查问卷");
        
        map.AddGroupAttr("基本设置");
        map.AddMyPK(); // 主键,GUID
        map.AddTBString("FrmID", null, "单据ID", true, true, 0, 100, 10);
        map.AddTBString("FrmName", null, "单据名称", true, true, 0, 200, 10);
        
        map.AddTBString("FlowNo", null, "流程编号", true, true, 0, 100, 10);
        map.AddTBString("FlowName", null, "流程名称", true, true, 0, 200, 10);
        
        map.AddTBString("AskFrmApp", null, "应用类型", true, true, 0, 100, 10); // 创建的向导字段. AskBill, AskFlow, AskExam
        map.AddTBString("UserType", null, "用户类型", true, true, 0, 100, 10); // 创建的向导字段. 0=内部,1=外部
        map.AddTBInt("DBTime", 0, "填写次数", true, true); // 创建的向导字段. 0=单次, 1=多次
        
        map.AddTBString("Title", null, "标题", true, false, 0, 1000, 10);
        
        map.AddDDLSysEnum("AskFrmState", 0, "状态", true, true, "AskFrmState", "@0=设计中@1=运行中@2=已完成@3=强制结束");
        
        map.AddTBString("SaveAfterTodo", null, "保存之后的处理", false, false, 0, 100, 100, true);
        map.AddTBString("SaveAfterDoc", null, "处理内容", false, false, 0, 100, 100, true);
        
        map.AddTBInt("WelcomeModel", 0, "欢迎词模式", false, false);
        map.AddTBString("WelcomeDoc", null, "欢迎词", false, false, 0, 100, 100, true);
        
        map.AddTBDateTime("DTFrom", null, "日期从", true, false);
        map.AddTBDateTime("DTTo", null, "到", true, false);
        
        map.AddGroupAttr("运行数据");
        map.AddTBInt("NumRelEmp", 0, "下发人数", true, true);
        map.AddTBInt("NumVisite", 0, "访问人数", true, true);
        map.AddTBInt("NumSubmit", 0, "提交人数", true, true);
        map.AddTBFloat("AvgCent", 0, "平均分值", true, true);
        
        map.AddGroupAttr("系统信息");
        map.AddTBDateTime("RDT", null, "记录日期", true, true);
        map.AddTBString("RecNo", null, "记录人", false, false, 0, 200, 150);
        map.AddTBString("RecName", null, "记录人名称", true, true, 0, 200, 150);
        
        map.AddGroupAttr("发送给");
        map.AddTBString("SendEmps", null, "发送给", true, false, 0, 500, 10, true, null);
        map.AddTBString("SendEmpsT", null, "发送给T", true, false, 0, 500, 10, true, null);
        
        map.AddTBString("SendDepts", null, "到部门", true, false, 0, 500, 10, true, null);
        map.AddTBString("SendStations", null, "到角色", true, false, 0, 500, 10, true, null);
        map.AddBoolean("IsJiaoJi", false, "是否求角色与部门的交集?", true, true, true, "求交集是:选择部门下的具有角色的人员集合.");
        map.AddTBString("SendDeptLeaders", null, "到部门领导", true, false, 0, 500, 10, true, null);
        
        map.AddTBAtParas(500);
        this.set_enMap(map);
        return this.get_enMap();
    }
    
    /**
     * 方法操作
     */
    @Override
    protected boolean beforeUpdateInsertAction() throws Exception {
        try {
            this.SetValByKey("NumRelEmp", DBAccess.RunSQLReturnValInt("SELECT COUNT(*) FROM Frm_GenerAskFrmDtl WHERE RefMyPK='" + this.getMyPK()+ "'"));
            this.SetValByKey("NumVisite", DBAccess.RunSQLReturnValInt("SELECT COUNT(*) FROM Frm_GenerAskFrmDtl WHERE RefMyPK='" + this.getMyPK() + "' AND (AskFrmStateDtl=0 OR AskFrmStateDtl=1 ) "));
            this.SetValByKey("NumSubmit", DBAccess.RunSQLReturnValInt("SELECT COUNT(*) FROM Frm_GenerAskFrmDtl WHERE RefMyPK='" + this.getMyPK() + "' AND AskFrmStateDtl=2 "));
        } catch (Exception ex) {
            GenerAskFrmDtl dtl = new GenerAskFrmDtl();
            dtl.CheckPhysicsTable();
        }
        return super.beforeUpdateInsertAction();
    }
}


