package bp.wf.template;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

public class RollbackPowers extends EntitiesMyPK {
    public RollbackPowers() {
    }

    @Override
    public Entity getNewEntity() {
        return new RollbackPower();
    }
}

