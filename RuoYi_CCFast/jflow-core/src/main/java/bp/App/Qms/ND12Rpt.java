package bp.App.Qms;

import bp.en.EntityOID;
import bp.en.Map;

public class ND12Rpt extends EntityOID {
    private static final long serialVersionUID = 1L;

    public final String getHCTBBH()  {
        return this.GetValStringByKey(ND12RptAttr.QYDD);
    }
    public final void setHCTBBH(String value){

        this.SetValByKey(ND12RptAttr.QYDD, value);
    }


    /**
     * 重写基类方法
     */
    @Override
    public Map getEnMap()
    {
        if (this.get_enMap() != null)
        {
            return this.get_enMap();
        }

        Map map = new Map("ND12Rpt","指导书流程管理");
        map.AddTBIntPKOID();

        map.AddTBString(ND12RptAttr.QYDD, null, "取样地点", true, false, 0, 200, 100);
        this.set_enMap(map);
        return this.get_enMap();
    }
}

