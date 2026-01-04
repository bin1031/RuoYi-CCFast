package bp.ccbill.askfrm;

import bp.en.EntitiesNoName;
import bp.en.Entity;

public class AskBillInsides extends EntitiesNoName {
    /**
     * 主键
     */
    public String FrmID = null;

    @Override
    public String toString() {
        return this.FrmID;
    }

    /**
     * 得到它的 Entity
     */
    @Override
    public Entity getNewEntity() {
        return new AskBillInside();
    }

    /**
     * 通用OID实体ID
     */
    public AskBillInsides() {
    }

    /**
     * 创建
     * @param frmID 表单ID
     */
    public AskBillInsides(String frmID) {
        this.FrmID = frmID;
    }

    /**
     * 转化成 java list
     * @return List
     */
    public java.util.List<AskBillInside> ToJavaList() {
        java.util.List<AskBillInside> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((AskBillInside)this.get(i));
        }
        return list;
    }

    /**
     * 转化成list
     * @return List
     */
    public java.util.List<AskBillInside> ToList() {
        java.util.List<AskBillInside> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((AskBillInside)this.get(i));
        }
        return list;
    }
}
