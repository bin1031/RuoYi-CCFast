package bp.wf.template;

import bp.da.DBAccess;
import bp.en.EntityMyPK;
import bp.en.Map;

public class RollbackPower extends EntityMyPK {

    public String getFlowNo() {
        return this.GetValStrByKey(RollbackPowerAttr.FlowNo);
    }

    public int getRuleType() {
        return this.GetValIntByKey(RollbackPowerAttr.RuleType);
    }

    public String getSpecNodes() {
        return this.GetValStrByKey(RollbackPowerAttr.SpecNodes);
    }

    public String getSpecStations() {
        return this.GetValStrByKey(RollbackPowerAttr.SpecStations);
    }

    public String getSpecEmps() {
        return this.GetValStrByKey(RollbackPowerAttr.SpecEmps);
    }

    public RollbackPower() {
    }

    public RollbackPower(String mypk) throws Exception {
        this.setMyPK(mypk);
        this.Retrieve();
    }

    @Override
    public Map getEnMap() {
        if (this.get_enMap() != null) {
            return this.get_enMap();
        }

        Map map = new Map("WF_RollbackPower", "流程回滚权限规则");
        map.AddMyPK(true);

        map.AddTBString(RollbackPowerAttr.FlowNo, null, "流程编号", true, false, 0, 20, 20);
        map.AddDDLSysEnum(RollbackPowerAttr.RuleType, 0, "规则类型", true, false,
                RollbackPowerAttr.RuleType, "@0=管理员@1=流程参与人@2=指定节点处理人@3=指定角色@4=指定人员");

        map.AddTBString(RollbackPowerAttr.SpecNodes, null, "指定节点", true, false, 0, 1000, 50, true);
        map.AddTBString(RollbackPowerAttr.SpecStations, null, "指定角色", true, false, 0, 1000, 50, true);
        map.AddTBString(RollbackPowerAttr.SpecEmps, null, "指定人员", true, false, 0, 1000, 50, true);
        map.AddTBStringDoc(RollbackPowerAttr.Note, null, "备注", true, false);

        this.set_enMap(map);
        return this.get_enMap();
    }

    @Override
    protected boolean beforeInsert() throws Exception {
        this.setMyPK(DBAccess.GenerGUID(0, null, null));
        return super.beforeInsert();
    }
}

