package bp.App.Qms.QIA.Dict;

import bp.en.EntityNoName;
import bp.en.EntityNoNameAttr;
import bp.en.Map;
import bp.en.UAC;

/**
 * Emp 的摘要说明。
 */
public class QIAType extends EntityNoName {

    ///#region 构造方法
    /**
     权限控制
     */
    @Override
    public UAC getHisUAC()
    {
        UAC uac = new UAC();
        uac.IsUpdate = true;
        uac.IsInsert = true;
        return uac;
    }
    /**
     交易
     */
    public QIAType()
    {
    }
    public QIAType(String no) throws Exception {
        SetValByKey(EntityNoNameAttr.No, no);
        Retrieve();
    }

    /**
     * 重写基类方法
     */
    @Override
    public Map getEnMap() {
        if (this.get_enMap() != null) {
            return this.get_enMap();
        }
        Map map = new Map("QMS_QIAType", "工种");

//采集数据：原始数据.
        map.AddTBStringPK("No", null, "编号", false, true, 1, 59, 59);
        map.AddTBString("Name", null, "日期", true, false, 0, 100, 10, true);
        map.AddTBString("License", null, "证书要求", true, false, 0, 200, 200);
        this.set_enMap(map);
        return this.get_enMap();
    }
    public final String getLicense()
    {
        return "," + this.GetValStringByKey("License") + ",";
    }

}
