package bp.ccbill.askfrm;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

public class GenerAskFrmDtls  extends EntitiesMyPK {

    /**
     * 工作人员s
     */
    public GenerAskFrmDtls() {
    }

    /**
     * 得到它的 Entity
     */
    @Override
    public Entity getNewEntity() {
        return new GenerAskFrmDtl();
    }

    /**
     * 转化成 java list
     * @return List
     */
    public java.util.List<GenerAskFrmDtl> ToJavaList() {
        java.util.List<GenerAskFrmDtl> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((GenerAskFrmDtl)this.get(i));
        }
        return list;
    }

    /**
     * 转化成list
     * @return List
     */
    public java.util.List<GenerAskFrmDtl> ToList() {
        java.util.List<GenerAskFrmDtl> list = new java.util.ArrayList<>();
        for (int i = 0; i < this.size(); i++) {
            list.add((GenerAskFrmDtl)this.get(i));
        }
        return list;
    }
}