package bp.ccbill.askfrm;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

public class GenerAskFrms extends EntitiesMyPK {

    /**
     * 调查问卷s
     */
    public GenerAskFrms() {
    }

    /**
     * 得到它的 Entity
     */
    @Override
    public Entity getNewEntity() {
        return new GenerAskFrm();
    }

    /**
     * 转化成 java list
     * @return List
     */
    public java.util.List<GenerAskFrm> ToJavaList() {
        java.util.List<GenerAskFrm> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((GenerAskFrm)this.get(i));
        }
        return list;
    }

    /**
     * 转化成list
     * @return List
     */
    public java.util.List<GenerAskFrm> ToList() {
        java.util.List<GenerAskFrm> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((GenerAskFrm)this.get(i));
        }
        return list;
    }
}