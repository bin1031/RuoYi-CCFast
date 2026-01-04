package bp.ccbill;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;

public class FrmSearchFKEnums extends EntitiesMyPK {

    public FrmSearchFKEnums() {
    }

    @Override
    public Entity getNewEntity() {
        return new FrmSearchFKEnum();
    }

    public final java.util.List<FrmSearchFKEnum> ToJavaList()
    {
        return (java.util.List<FrmSearchFKEnum>)(Object)this;
    }

    public final ArrayList<FrmSearchFKEnum> Tolist()
    {
        ArrayList<FrmSearchFKEnum> list = new ArrayList<FrmSearchFKEnum>();
        for (int i = 0; i < this.size(); i++)
        {
            list.add((FrmSearchFKEnum)this.get(i));
        }
        return list;
    }
}
