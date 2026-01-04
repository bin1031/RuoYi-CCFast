package bp.sys;

import bp.en.EntityNoName;
import bp.en.Map;
import bp.en.UAC;

public class Sync extends EntityNoName
{
    ///#region 属性
    /**
     数据源

     */
    public final String getDBSrcNo()
    {
        return this.GetValStringByKey(SyncAttr.DBSrcNo);
    }
    public final void setDBSrcNo(String value)
    {
        this.SetValByKey(SyncAttr.DBSrcNo, value);
    }

    /**
     查询编号

     */
    public final String getSFSearchNo()
    {
        return this.GetValStringByKey(SyncAttr.SFSearchNo);
    }
    public final void setSFSearchNo(String value)
    {
        this.SetValByKey(SyncAttr.SFSearchNo, value);
    }

    /**
     查询名称

     */
    public final String getSFSearchName()
    {
        return this.GetValStringByKey(SyncAttr.SFSearchName);
    }
    public final void setSFSearchName(String value)
    {
        this.SetValByKey(SyncAttr.SFSearchName, value);
    }

    /**
     数据同步模式

     */
    public final SyncModel getSyncModel()
    {
        return SyncModel.forValue(this.GetValIntByKey(SyncAttr.SyncModel));
    }
    public final void setSyncModel(SyncModel value)
    {
        this.SetValByKey(SyncAttr.SyncModel, value.getValue());
    }

    /**
     数据同步方式

     */
    public final SyncType getSyncType()
    {
        return SyncType.forValue(this.GetValIntByKey(SyncAttr.SyncType));
    }
    public final void setSyncType(SyncType value)
    {
        this.SetValByKey(SyncAttr.SyncType, value.getValue());
    }
    public final String getEnName()
    {
        return this.GetValStringByKey(SyncAttr.EnTableName);
    }
    public final void setEnName(String value)
    {
        this.SetValByKey(SyncAttr.EnTableName, value);
    }
    public final String getTaskRule()
    {
        return this.GetValStringByKey(SyncAttr.TaskRule);
    }
    public final void setTaskRule(String value)
    {
        this.SetValByKey(SyncAttr.TaskRule, value);
    }

    public final int getTaskRuleModel()
    {
        return this.GetValIntByKey(SyncAttr.TaskRuleModel);
    }
    public final void setTaskRuleModel(int value)
    {
        this.SetValByKey(SyncAttr.TaskRuleModel, value);
    }

    ///#region 构造方法
    /**
     数据同步

     */
    public Sync()
    {
    }

    /**
     数据同步

     @param no 编号
     */
    public Sync(String no) throws Exception {
        this.setNo(no);
        this.Retrieve();
    }
    ///#endregion

    ///#region 权限控制
    @Override
    public UAC getHisUAC()
    {
        UAC uac = new UAC();
        uac.OpenForAdmin();
        return uac;
    }
    ///#region EnMap
    /**
     EnMap

     */
    @Override
    public Map getEnMap()
    {
        if (this.get_enMap() != null)
        {
            return this.get_enMap();
        }
        Map map = new Map("Sys_Sync", "数据同步");

        map.AddTBStringPK(SyncAttr.No, null, "编号", true, false, 1, 200, 20);
        map.AddTBString(SyncAttr.Name, null, "名称", true, false, 0, 200, 20);
        map.AddDDLEntities(SyncAttr.DBSrcNo, "local", "数据源", new SFDBSrcs(), true);
        map.AddTBString(SyncAttr.SFSearchNo, null, "查询编号", true, false, 0, 200, 20);
        map.AddTBString(SyncAttr.SFSearchName, null, "查询名称", true, false, 0, 200, 20);
        map.AddTBString(SyncAttr.EnTableName, null, "同步到实体/表", true, false, 0, 200, 20);
        map.AddDDLSysEnum(SyncAttr.SyncModel, 0, "数据同步模式", true, true, "SyncModel", "@0=同步到数据库表@1=同步到后端实体@2=同步到前端实体");
        map.AddDDLSysEnum(SyncAttr.SyncType, 0, "数据同步方式", true, true, "SyncType", "@0=清空方式@1=追加方式");
        map.AddTBString(SyncAttr.TaskRule, "", "定时任务规则内容", false, true, 0, 200, 100);
        map.AddTBInt(SyncAttr.TaskRuleModel, 1, "定时任务规则", false, true);
        map.AddTBString(SyncAttr.PKName, null, "主键", true, false, 0, 200, 20);
        map.AddGroupAttr("创建信息");
        map.AddTBDateTime("RDT", null, "创建日期", true, true);
        map.AddTBString("OrgNo", null, "组织编号", true, true, 0, 100, 20);
        this.set_enMap(map);
        return this.get_enMap();
    }
    ///#region 业务逻辑处理
    @Override
    protected boolean beforeInsert() throws Exception {
        return super.beforeInsert();
    }
    ///#endregion
}


