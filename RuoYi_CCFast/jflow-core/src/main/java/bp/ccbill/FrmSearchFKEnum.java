package bp.ccbill;

import bp.en.EntityMyPK;
import bp.en.Map;

public class FrmSearchFKEnum extends EntityMyPK {
    public FrmSearchFKEnum() {
    }
    public  FrmSearchFKEnum(String mypk) throws Exception {
        this.setMyPK(mypk);
        this.Retrieve();
    }
    @Override
    public Map getEnMap() {
        if (this.get_enMap() != null) {
            return this.get_enMap();
        }

        Map map = new Map("Frm_SearchFKEnum", "查询条件");

        ///#region 基本字段.
        map.AddMyPK(); //组合主键.
        map.AddTBString(FrmSearchFKEnumAttr.FrmID, null, "表单ID", false, false, 0, 200, 70);
        map.AddTBString(FrmSearchFKEnumAttr.KeyOfEn, null, "字段", true, true, 0, 200, 150);
        map.AddTBString(FrmSearchFKEnumAttr.Name, null, "字段名", true, true, 0, 200, 150);
        map.AddTBString(FrmSearchFKEnumAttr.UIBindKey, null, "外键或者枚举值", true, true, 0, 200, 150);
        map.AddBoolean(FrmSearchFKEnumAttr.IsEnum, false, "是否枚举?", true, false, false, ""); //是否枚举?
        map.AddDDLStringEnum(FrmSearchFKEnumAttr.ShowWay, "DDL", "显示方式", "@DDL=下拉框@Panel=平铺", true);
        map.AddBoolean(FrmSearchFKEnumAttr.IsMultiSelect, false, "多选?", true, true, true);
        map.AddBoolean(FrmSearchFKEnumAttr.IsReadonly, false, "是否只读", true, true, true);
        map.AddTBString(FrmSearchFKEnumAttr.DefVal, null, "默认值", true, false, 0, 200, 70);
        map.AddTBInt(FrmSearchFKEnumAttr.Idx, 0, "排序", false, false); //排序?

        this.set_enMap(map);
        return this.get_enMap();
    }
}
