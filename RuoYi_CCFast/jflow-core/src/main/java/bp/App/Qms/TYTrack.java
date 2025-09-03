package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;

public class TYTrack extends EntityMyPK {


    ///#region 基本属性
    /**
     流程编号
     */
    public final String getFK_Flow()
    {
        return this.GetValStringByKey("FK_Flow");
    }
    public final String getUrl()
    {
        return this.GetValStringByKey("Url");
    }
    public final String getTargets()
    {
        return this.GetValStringByKey("Targets");
    }
    public final String getType()
    {
        return this.GetValStringByKey("Type");
    }

    public final String getSubject()
    {
        return this.GetValStringByKey("Subject");
    }

    public final String getAppName()
    {
        return this.GetValStringByKey("AppName");
    }
    public final String getModelName()
    {
        return this.GetValStringByKey("ModelName");
    }
    public final String getDate()
    {
        return this.GetValStringByKey("Date");
    }
    public final String getFK_Emp()
    {
        return this.GetValStringByKey("FK_Emp");
    }
    public final void setFK_Flow(String value)
    {
        this.SetValByKey("FK_Flow", value);
    }
    public final void setFK_Emp(String value)
    {
        this.SetValByKey("FK_Emp", value);
    }
    public final void setDate(String value)
    {
        this.SetValByKey("Date", value);
    }
    public final void setAppName(String value)
    {
        this.SetValByKey("AppName", value);
    }
    public final void setModelName(String value)
    {
        this.SetValByKey("ModelName", value);
    }
    public final void setSubject(String value)
    {
        this.SetValByKey("Subject", value);
    }
    public final void setType(String value)
    {
        this.SetValByKey("Type", value);
    }
    public final void setTargets(String value)
    {
        this.SetValByKey("Targets", value);
    }
    public final void setUrl(String value)
    {
        this.SetValByKey("Url", value);
    }
    /**
     事件
     */
    public final int getSta()
    {
        return this.GetValIntByKey("Sta");
    }
    public final void setSta(int value)
    {
        this.SetValByKey("Sta", value);
    }
    public final int getNodeID()
    {
        return this.GetValIntByKey("NodeID");
    }
    public final void setNodeID(int value)
    {
        this.SetValByKey("NodeID", value);
    }
    public final long getFID()
    {
        return this.GetValInt64ByKey("FID");
    }
    public final long getWorkID()
    {
        return this.GetValInt64ByKey("WorkID");
    }
    public final void setWorkID(long value)
    {
        this.SetValByKey("WorkID", value);
    }
    public final void setFID(long value)
    {
        this.SetValByKey("FID", value);
    }


    /**
     消息推送
     */
    public  TYTrack()  {
    }
    /**
     重写基类方法
     */
    @Override
    public bp.en.Map getEnMap() {
        if (this.get_enMap() != null)
        {
            return this.get_enMap();
        }

        Map map = new Map("WF_TYTrack", "轨迹");

        map.AddMyPK(true);

        map.AddTBString("FK_Flow", null, "流程编号", true, false, 0, 50, 10);
        map.AddTBString("FK_Emp", null, "待办人员", true, false, 0, 50, 10);
        map.AddTBString("Date", null, "当前时间", true, false, 0, 50, 10);
        map.AddTBString("Url", null, "连接", true, false, 0, 500, 10);
        map.AddTBString("AppName", null, "推送平台名称", true, false, 0, 50, 10);
        map.AddTBString("ModelName", null, "推送模块名称", true, false, 0, 50, 10);
        map.AddTBString("Subject", null, "推送标题", true, false, 0, 50, 10);
        map.AddTBString("Type", null, "推送待办类型:1-待办2-待审默认1", true, false, 0, 50, 10);
        map.AddTBString("Targets", null, "推送待办人员信息", true, false, 0, 50, 10);
        //1代表已处理0代表未处理
        map.AddTBInt("Sta", 0, "状态", true, false);
        map.AddTBInt("NodeID", 0, "节点", true, false);
        map.AddTBInt("WorkID", 0, "工作ID", true, false);
        map.AddTBInt("FID", 0, "FID", true, false);
        this.set_enMap(map);
        return this.get_enMap();
    }
}
