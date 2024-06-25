package bp.App.ShuCai;

import bp.en.EntityNoAttr;
import bp.en.EntityNoName;
import bp.en.Map;
import bp.sys.MapAttrAttr;

public class BasicInfo extends EntityNoName {

    public final String getNo()  {
        return this.GetValStrByKey(EntityNoAttr.No);
    }
    public final void setNo(String value){
        this.SetValByKey(EntityNoAttr.No, value);
    }

    public final String getZZZL()  {
        return this.GetValStrByKey(BasicInfoAttr.ZZZL);
    }
    public final void setZZZL(String value){
        this.SetValByKey(BasicInfoAttr.ZZZL, value);
    }

    public final String getHCQS()  {
        return this.GetValStrByKey(BasicInfoAttr.HCQS);
    }
    public final void setHCQS(String value){
        this.SetValByKey(BasicInfoAttr.HCQS, value);
    }

    public final boolean getISHC()  {
        return this.GetValBooleanByKey(BasicInfoAttr.ISHC);
    }
    public final void setISHC(boolean value)  {
        this.SetValByKey(BasicInfoAttr.ISHC, value);
    }
    public BasicInfo() {

    }
    public BasicInfo(String no) throws Exception {
        this.setNo(no);
        this.Retrieve();
    }
    @Override
    public Map getEnMap() {
        if (this.get_enMap() != null)
        {
            return this.get_enMap();
        }
        Map map = new Map("GIS_BasicInfo", "摸排基本信息");
        map.setItIsAutoGenerNo(true);

        map.AddTBStringPK(EntityNoAttr.No, null, "蔬菜基地图斑编号", true, false, 0, 200, 100);
        map.AddTBDate(BasicInfoAttr.HCQS, null, "核查期数", true, false);
        map.AddBoolean(BasicInfoAttr.ISHC, false, "是否核查", true, true);
        //map.AddDDLEntities(BasicInfoAttr.QuXianNo, null, "市县", new QuXians(), true);
       // map.AddDDLStringEnum(BasicInfoAttr.DKSta, "0", "图斑状态", "@0=未提交@1=已提交@2=已审核", true);
        map.AddTBInt(BasicInfoAttr.DKSta,0,"",true,true);
        map.AddTBString(BasicInfoAttr.QuXianNoT, null, "市区县", true, false, 0, 200, 100);
        map.AddTBString(BasicInfoAttr.XiangZhenNoT, null, "乡镇", true, false, 0, 200, 100);
        // String sql="select No,Name,ParentNo from (select '460000' as No,'海南省' as Name, '0' as ParentNo from  Sys_City union select City_Code as No,City_Name as Name,Parent_Code as ParentNo from Sys_City where City_Level='1' or City_Level='2' ) order by No";
        //map.AddDDLSQL(BasicInfoAttr.QuXianNo,null,"市县",sql,true);
        //map.AddDDLEntities(BasicInfoAttr.XiangZhenNo, null, "乡镇", new XiangZhens(), true);
       // map.AddDDLSQL(BasicInfoAttr.XiangZhenNo, null, "乡镇", "`select City_Code as No,City_Name as Name from Sys_City where City_Level='3' `", true);
        map.AddTBString(BasicInfoAttr.ZZZL, null, "种类", true, false, 0, 200, 100);
        map.AddTBFloat(BasicInfoAttr.TXMJ, 0, "图形面积(亩)", true, false);
        map.AddTBFloat(BasicInfoAttr.JDMJ, 0, "基地面积(亩)", true, false);
        map.AddTBFloat(BasicInfoAttr.ZHMJ, 0, "种植(亩)", true, false);
        map.AddTBString(BasicInfoAttr.JDMJ, null, "基地名称", true, false, 0, 200, 100);
        this.set_enMap(map);
        return this.get_enMap();

    }
}
