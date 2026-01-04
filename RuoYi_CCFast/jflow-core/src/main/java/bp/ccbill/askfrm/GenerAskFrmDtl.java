package bp.ccbill.askfrm;

import bp.en.*;


/**
 * 工作人员
 */
public class GenerAskFrmDtl extends EntityMyPK {
    
    /**
     * 生成链接URL
     */
    public String getGenerLinkUrl() {
        // 生成连接，对于单个人可以打开的连接
        return "http://127.0.0.1/?MyPK=" + this.getMyPK();
    }
    
    /**
     * 0=微信用户, 1=内部用户
     */
    public int getUserScrop() {
        return this.GetValIntByKey("UserScrop");
    }
    
    /**
     * 标题
     */
    public String getTitle() {
        return this.GetValStrByKey("Title");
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
     * 提交日期
     */
    public String getSubmitDT() {
        return this.GetValStrByKey("SubmitDT");
    }
    
    public void setSubmitDT(String value) {
        this.SetValByKey("SubmitDT", value);
    }
    
    public String getRefMyPK() {
        return this.GetValStrByKey("RefMyPK");
    }
    
    public void setRefMyPK(String value) {
        this.SetValByKey("RefMyPK", value);
    }
    
    /**
     * 表单状态,0=草稿,1=保存,2=提交. 9=强制结束
     */
    public AskFrmStateDtl getAskFrmStateDtl() {
        return AskFrmStateDtl.fromValue(this.GetValIntByKey("AskFrmStateDtl"));
    }
    
    public void setAskFrmStateDtl(AskFrmStateDtl value) {
        this.SetValByKey("AskFrmStateDtl", value.getValue());
    }
    
    public int getWorkID() {
        return this.GetValIntByKey("WorkID");
    }
    
    /**
     * 填写次数0=单次,1=多次
     */
    public int getDBTimeModel() {
        return this.GetValIntByKey("DBTimeModel");
    }
    
    public String getUserName() {
        return this.GetValStrByKey("UserName");
    }
    
    public void setUserName(String value) {
        this.SetValByKey("UserName", value);
    }
    
    public String getUserID() {
        return this.GetValStrByKey("UserID");
    }
    
    public void setUserID(String value) {
        this.SetValByKey("UserID", value);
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
     * 工作人员
     */
    public GenerAskFrmDtl() {
    }
    
    /**
     * 工作人员
     * @param myPK 主键
     */
    public GenerAskFrmDtl(String myPK) throws Exception {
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
        
        Map map = new Map("Frm_GenerAskFrmDtl", "工作人员");
        
        map.AddGroupAttr("基本设置");
        map.AddMyPK(); // 主键, 对于单次格式; Frm_GenerAskFrm.MyPK +"_" + UserID , 多次的是GUID
        map.AddTBString("RefMyPK", null, "主表MyPK", true, true, 0, 100, 10);
        map.AddTBString("UserID", null, "用户ID", true, true, 0, 100, 10);
        map.AddTBString("UserName", null, "用户名称", true, true, 0, 200, 10);
        map.AddDDLSysEnum("UserScrop", 0, "用户类型", true, true, "UserScrop", "@0=微信用户@1=内部用户");
        
        map.AddTBDateTime("RDT", null, "来访日期", true, false);
        map.AddTBDateTime("SubmitDT", null, "提交日期", true, false);
        
        map.AddTBString("AskFrmModel", null, "问卷模式", true, false, 0, 100, 10); // AskBill.Inside,AskBill.Outside,.....
        map.AddDDLSysEnum("AskFrmStateDtl", 0, "表单状态", true, true, "AskFrmStateDtl", "@-1=下发@0=已访问@1=草稿@2=提交@9=强制结束");
        
        map.AddTBString("IP", null, "IP", true, true, 0, 100, 10);
        
        map.AddTBString("FlowNo", null, "FlowNo", true, true, 0, 10, 10);
        map.AddTBString("FlowName", null, "FlowName", true, true, 0, 300, 10);
        
        map.AddTBString("FrmID", null, "FrmID", true, true, 0, 10, 10);
        map.AddTBString("FrmName", null, "FrmName", true, true, 0, 300, 10);
        
        map.AddTBInt("WorkID", 0, "WorkID", true, true);
        
        map.AddTBAtParas(500);
        this.set_enMap(map);
        return this.get_enMap();
    }
}

