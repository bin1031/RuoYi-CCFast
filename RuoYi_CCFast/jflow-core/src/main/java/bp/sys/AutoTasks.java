package bp.sys;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

public class AutoTasks extends EntitiesMyPK {
    // 构造
    public AutoTasks()
    {
    }

    @Override
    public Entity getNewEntity() {
        return new AutoTask();
    }

    public final List<AutoTask> Tolist()
    {
        ArrayList<AutoTask> list = new ArrayList<AutoTask>();
        for (int i = 0; i < this.size(); i++)
        {
            list.add((AutoTask)this.get(i));
        }
        return list;
    }


    public final java.util.List<AutoTask> ToJavaList()
    {
        return (java.util.List<AutoTask>)(Object)this;
    }
}
