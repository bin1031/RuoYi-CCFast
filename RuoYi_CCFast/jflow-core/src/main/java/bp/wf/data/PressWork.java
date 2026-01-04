package bp.wf.data;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * 催办记录实体类
 */
public class PressWork extends EntityMyPK {

    /**
     * 权限控制
     */
    @Override
    public UAC getHisUAC() {
        UAC uac = new UAC();
        uac.IsUpdate = true;
        uac.IsInsert = true;
        uac.IsDelete = true;
        return uac;
    }

    /**
     * 工作ID
     */
    public long getWorkID() {
        return this.GetValInt64ByKey(PressWorkAttr.WORK_ID);
    }

    public void setWorkID(long value) {
        this.SetValByKey(PressWorkAttr.WORK_ID, value);
    }

    /**
     * 催办人编号
     */
    public String getEmpNo() {
        return this.GetValStrByKey(PressWorkAttr.EMP_NO);
    }

    public void setEmpNo(String value) {
        this.SetValByKey(PressWorkAttr.EMP_NO, value);
    }

    /**
     * 催办人名称
     */
    public String getEmpName() {
        return this.GetValStrByKey(PressWorkAttr.EMP_NAME);
    }

    public void setEmpName(String value) {
        this.SetValByKey(PressWorkAttr.EMP_NAME, value);
    }

    /**
     * 部门编号
     */
    public String getDeptNo() {
        return this.GetValStrByKey(PressWorkAttr.DEPT_NO);
    }

    public void setDeptNo(String value) {
        this.SetValByKey(PressWorkAttr.DEPT_NO, value);
    }

    /**
     * 部门名称
     */
    public String getDeptName() {
        return this.GetValStrByKey(PressWorkAttr.DEPT_NAME);
    }

    public void setDeptName(String value) {
        this.SetValByKey(PressWorkAttr.DEPT_NAME, value);
    }

    /**
     * 组织编号
     */
    public String getOrgNo() {
        return this.GetValStrByKey(PressWorkAttr.ORG_NO);
    }

    public void setOrgNo(String value) {
        this.SetValByKey(PressWorkAttr.ORG_NO, value);
    }

    /**
     * 节点ID
     */
    public int getNodeID() {
        return this.GetValIntByKey(PressWorkAttr.NODE_ID);
    }

    public void setNodeID(int value) {
        this.SetValByKey(PressWorkAttr.NODE_ID, value);
    }

    /**
     * 流程编号
     */
    public String getFlowNo() {
        return this.GetValStrByKey(PressWorkAttr.FLOW_NO);
    }

    public void setFlowNo(String value) {
        this.SetValByKey(PressWorkAttr.FLOW_NO, value);
    }

    /**
     * 被催办人编号
     */
    public String getToEmpNo() {
        return this.GetValStrByKey(PressWorkAttr.TO_EMP_NO);
    }

    public void setToEmpNo(String value) {
        this.SetValByKey(PressWorkAttr.TO_EMP_NO, value);
    }

    /**
     * 被催办人名称
     */
    public String getToEmpName() {
        return this.GetValStrByKey(PressWorkAttr.TO_EMP_NAME);
    }

    public void setToEmpName(String value) {
        this.SetValByKey(PressWorkAttr.TO_EMP_NAME, value);
    }

    /**
     * 催办原因
     */
    public String getPressReason() {
        return this.GetValStrByKey(PressWorkAttr.PRESS_REASON);
    }

    public void setPressReason(String value) {
        this.SetValByKey(PressWorkAttr.PRESS_REASON, value);
    }

    /**
     * 记录日期
     */
    public String getRDT() {
        return this.GetValStrByKey(PressWorkAttr.RDT);
    }

    public void setRDT(String value) {
        this.SetValByKey(PressWorkAttr.RDT, value);
    }

    /**
     * 标题
     */
    public String getTitle() {
        return this.GetValStrByKey(PressWorkAttr.TITLE);
    }

    public void setTitle(String value) {
        this.SetValByKey(PressWorkAttr.TITLE, value);
    }

    /**
     * 流程名称
     */
    public String getFlowName() {
        return this.GetValStrByKey(PressWorkAttr.FLOW_NAME);
    }

    public void setFlowName(String value) {
        this.SetValByKey(PressWorkAttr.FLOW_NAME, value);
    }

    /**
     * 节点名称
     */
    public String getNodeName() {
        return this.GetValStrByKey(PressWorkAttr.NODE_NAME);
    }

    public void setNodeName(String value) {
        this.SetValByKey(PressWorkAttr.NODE_NAME, value);
    }

    // 获取主键的便捷方法（如果基类没有提供）
    public String getMyPK() {
        return this.GetValStrByKey(PressWorkAttr.MYPK);
    }

    public void setMyPK(String value) {
        this.SetValByKey(PressWorkAttr.MYPK, value);
    }

    /**
     * 构造方法
     */
    public PressWork() {
        super();
    }

    /**
     * 构造方法
     * @param mypk 主键值
     */
    public PressWork(String mypk) throws Exception {
        super(mypk);
    }

    /**
     * 数据库映射
     */
    @Override
    public Map getEnMap() {
        if (this.get_enMap() != null) {
            return this.get_enMap();
        }

        Map map = new Map("WF_PressWork", "催办记录");

        // 基本信息
        map.AddGroupAttr("基本信息");
        map.AddMyPK(); // WorkID+'_'+EmpNo+'_'+yyyy-MM-dd
        map.AddTBInt(PressWorkAttr.WORK_ID, 0, "工作ID", true, true);
        map.AddTBString(PressWorkAttr.EMP_NO, null, "催办人编号", true, true, 1, 50, 120);
        map.AddTBString(PressWorkAttr.EMP_NAME, null, "催办人名称", true, true, 1, 100, 120);
        map.AddTBString(PressWorkAttr.DEPT_NO, null, "部门编号", true, true, 1, 50, 120);
        map.AddTBString(PressWorkAttr.DEPT_NAME, null, "部门名称", true, true, 1, 100, 120);
        map.AddTBString(PressWorkAttr.ORG_NO, null, "组织编号", true, true, 1, 50, 120);
        map.AddTBInt(PressWorkAttr.NODE_ID, 0, "节点ID", true, true);
        map.AddTBString(PressWorkAttr.FLOW_NO, null, "流程编号", true, true, 1, 50, 120);
        map.AddTBString(PressWorkAttr.TO_EMP_NO, null, "被催办人编号", true, true, 1, 50, 120);
        map.AddTBString(PressWorkAttr.TO_EMP_NAME, null, "被催办人名称", true, true, 1, 100, 120);
        map.AddTBStringDoc(PressWorkAttr.PRESS_REASON, null, "催办原因", true, false, true);
        map.AddTBDateTime(PressWorkAttr.RDT, null, "记录日期", true, true);
        map.AddTBString(PressWorkAttr.TITLE, null, "标题", true, false, 0, 300, 120);
        map.AddTBString(PressWorkAttr.FLOW_NAME, null, "流程名称", true, false, 0, 100, 120);
        map.AddTBString(PressWorkAttr.NODE_NAME, null, "节点名称", true, false, 0, 100, 120);

        this.set_enMap(map);
        return this.get_enMap();
    }

    /**
     * 插入前检查MyPK是否已存在
     */
    @Override
    protected boolean beforeInsert() throws Exception {
        // MyPK = WorkID+'_'+EmpNo+'_'+ToEmpNo+'_'+yyyy-MM-dd
        String myPK = this.getMyPK();
        if (myPK == null || myPK.isEmpty()) {
            String dateStr = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
            String newMyPK = this.getWorkID() + "_" + this.getEmpNo() + "_"
                    + this.getToEmpNo() + "_" + dateStr;
            this.setMyPK(newMyPK);
        }

        // 检查是否已存在
        PressWork check = new PressWork();
        check.setMyPK(this.getMyPK());
        if (check.getIsExits()) {
            throw new RuntimeException("一天内不能对同一被催办人记录两次催办");
        }

        // 设置记录日期
        String rdt = this.getRDT();
        if (rdt == null || rdt.isEmpty()) {
            String currentTime = LocalDateTime.now().format(
                    DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")
            );
            this.setRDT(currentTime);
        }

        return super.beforeInsert();
    }
}