
package bp.App.Qms;

import bp.en.EntityMyPK;
import bp.en.Map;
import bp.en.UAC;

/**
 记事本
 */
public class ND19SendEmail extends EntityMyPK
{
    /**
     权限控制
     */
    @Override
    public UAC getHisUAC()
    {
        UAC uac = new UAC();
        uac.IsUpdate = false;
        uac.IsInsert = false;
        return uac;
    }
    /**
     19号流程中间表
     */
    public ND19SendEmail()
    {
    }
    public ND19SendEmail(String no) throws Exception
    {
        this.setMyPK(no);
        this.Retrieve();
    }
    /**
     重写基类方法
     */
    @Override
    public Map getEnMap()
    {
        if (this.get_enMap() != null)
        {
            return this.get_enMap();
        }
        Map map = new Map("QMS_ND19SendEmail", "19号流程中间表");

        map.AddGroupAttr("基础信息");
        map.AddMyPK();

        map.AddMyPK();
        map.AddTBInt("WorkID", 0, "workID", true, false);
        map.AddTBInt("isSend", 0, "isSend", true, false);
        map.AddTBString("ProblemID", null, "业务单号", true, false, 0, 100, 10, true);
        map.AddTBString("reception", null, "接收人", true, false, 0, 100, 10, true);
        map.AddTBDateTime("RDT", "", "创建日期", true, true);
        this.set_enMap(map);

        this.set_enMap(map);
        return this.get_enMap();
    }

    ///#endregion
}
