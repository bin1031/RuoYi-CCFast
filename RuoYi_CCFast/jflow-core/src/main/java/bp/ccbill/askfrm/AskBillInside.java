package bp.ccbill.askfrm;

import bp.en.*;

/**
 * 通用OID实体
 */
public class AskBillInside extends EntityNoName {
    
    /**
     * 关联的问卷主键
     */
    public String getRefMyPK() {
        return this.GetValStringByKey("RefMyPK");
    }
    
    public void setRefMyPK(String value) {
        this.SetValByKey("RefMyPK", value);
    }
    
    /**
     * 主键
     */
    public String FrmID = null;
    
    /**
     * 通用OID实体
     */
    public AskBillInside() {
    }
    
    /**
     * 通用OID实体
     * @param frmID 节点ID
     */
    public AskBillInside(String frmID) {
        this.FrmID = frmID;
        this.set_enMap(null);
    }
    
    /**
     * 通用OID实体
     * @param frmID 表单ID
     * @param pk 主键值
     */
    public AskBillInside(String frmID, Object pk) throws Exception {
        this.FrmID = frmID;
        this.setPKVal(pk);
        this.set_enMap(null);
        this.Retrieve();
    }
    
    /**
     * 转化为类
     */
    @Override
    public String toString() {
        return this.FrmID;
    }
    
    @Override
    public String getClassID() {
        return this.FrmID;
    }
    
    /**
     * 重写基类方法
     */
    @Override
    public Map getEnMap() {
        if (this.get_enMap() != null)
            return this.get_enMap();
        
        if (this.FrmID == null)
            throw new RuntimeException("没有给[" + this.FrmID + "]值，您不能获取它的Map。");

        try {
            this.set_enMap(bp.sys.MapData.GenerHisMap(this.FrmID));
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
        return this.get_enMap();
    }
    
    /**
     * AskBillInsides
     */
    @Override
    public Entities GetNewEntities() {
        if (this.FrmID == null)
            return new AskBillInsides();
        return new AskBillInsides(this.FrmID);
    }
    
    /**
     * 序列键
     */
    protected String getSerialKey() {
        return "No";
    }
}

