package bp.ccbill.askfrm;

import bp.en.EntitiesNoName;
import bp.en.Entity;

public class AskExamInsides extends EntitiesNoName {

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
        if (this.FrmID == null)
            return new AskExamInside();
        return new AskExamInside(this.FrmID);
    }

    /**
     * 考卷内部人员ID
     */
    public AskExamInsides() {
    }

    /**
     * 考卷内部人员s
     * @param frmID 表单ID
     */
    public AskExamInsides(String frmID) {
        this.FrmID = frmID;
    }

    /**
     * 转化成 java list
     * @return List
     */
    public java.util.List<AskExamInside> ToJavaList() {
        java.util.List<AskExamInside> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((AskExamInside)this.get(i));
        }
        return list;
    }

    /**
     * 转化成list
     * @return List
     */
    public java.util.List<AskExamInside> ToList() {
        java.util.List<AskExamInside> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((AskExamInside)this.get(i));
        }
        return list;
    }
}
