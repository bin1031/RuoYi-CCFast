package bp.sys;

/**
 数据同步方式

 */
public enum SyncType
{
    /**
     清空方式

     */
    Clear(0),
    /**
     追加方式

     */
    Append(1);

    private int intValue;
    private static java.util.HashMap<Integer, SyncType> mappings;
    private synchronized static java.util.HashMap<Integer, SyncType> getMappings()
    {
        if (mappings == null)
        {
            mappings = new java.util.HashMap<Integer, SyncType>();
        }
        return mappings;
    }

    private SyncType(int value)
    {
        intValue = value;
        SyncType.getMappings().put(value, this);
    }

    public int getValue()
    {
        return intValue;
    }

    public static SyncType forValue(int value)
    {
        return getMappings().get(value);
    }
}
