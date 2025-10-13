package bp.App.Qms;

import bp.en.EntityNoName;
import bp.en.EntityNoNameAttr;
import bp.en.Map;
import bp.en.UAC;

/**
 * Emp 的摘要说明。
 */
public class Product extends EntityNoName {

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
    public Product()
    {
    }
    public Product(String no) throws Exception {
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
        Map map = new Map("QMS_Product", "产品");

        //采集数据：原始数据.
        map.AddTBStringPK("No", null, "编号", false, true, 1, 59, 59); //000688_2023-09-09
        map.AddTBString("Name", null, "名称", true, false, 0, 100, 10, true); //日期:2025-09-09

        map.AddDDLEntities("ProType", null, "类型", new ProTypes(), true);
        this.set_enMap(map);
        return this.get_enMap();
    }

}
