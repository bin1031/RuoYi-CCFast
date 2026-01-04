package bp.sys;

public enum SyncModel
{
    /**
     同步到数据库表

     */
    ToDBTable(0),
    /**
     同步到后端实体

     */
    ToBackendEntity(1),
    /**
     同步到前端实体

     */
    ToFrontendEntity(2);

    private int intValue;
    private static java.util.HashMap<Integer, SyncModel> mappings;
    private synchronized static java.util.HashMap<Integer, SyncModel> getMappings()
    {
        if (mappings == null)
        {
            mappings = new java.util.HashMap<Integer, SyncModel>();
        }
        return mappings;
    }

    private SyncModel(int value)
    {
        intValue = value;
        SyncModel.getMappings().put(value, this);
    }

    public int getValue()
    {
        return intValue;
    }

    public static SyncModel forValue(int value)
    {
        return getMappings().get(value);
    }
}

