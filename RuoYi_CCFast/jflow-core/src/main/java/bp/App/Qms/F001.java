package bp.App.Qms;

import bp.da.DataType;
import bp.port.Emp;
import bp.sys.GEDtl;
import bp.sys.GEDtls;
import bp.sys.GEEntity;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;

public class F001 extends FlowEventBase {

    public F001() throws Exception {
        super();
    }
    /// <summary>
    /// 重写流程标记
    /// </summary>
    @Override
    public String getFlowMark()
    {
        return ",001,022,";
    } //这个位置可以写多个流程编号 045，046，如果需要修改状态的都可以在这个位置增加流程编号

    /**
     * 重写发送前事件
     * @return
     */
    @Override
    public String SendWhen() {
        try {
            if (1 == 3)
                return "err@不符合流程发起条件，阻止流程发送。";
            if (1 == 1)
                return "后端外挂 /App/Demo/F065 SendWhen 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();

        }catch (Exception e) {
            e.printStackTrace();
        }
        return super.SendWhen();
    }
    @Override
    public String ReturnAfter() throws Exception {
        if (this.getHisNode().getNodeID() == 2202)
        {
            GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
            String yuanWorkID = en2201.GetValStringByKey("YuanWorkID");
            Plans plans = new Plans();
            plans.Retrieve("WorkIDOf001", yuanWorkID, "PlanSta", 0);
            for(Plan plan : plans.ToJavaList())
            {
                //设置任务计划状态为未开始
                plan.SetValByKey("PlanSta", "0");
                plan.Update();
            }
        }
        return super.ReturnAfter();
    }
    /// <summary>
    /// 发送成功事件，发送成功时，把流程的待办写入其他系统里.
    /// </summary>
    /// <returns>返回执行结果，如果返回null就不提示。</returns>
    @Override
    public String SendSuccess() throws Exception {
        try {
            // 设置审核完毕.
			   /* if (this.getHisNode().getNodeID() == 101)
			        DBAccess.RunSQL("UPDATE QMS_Plan SET PlanSta=1 WHERE WorkIDOf001=" + this.getWorkID());
*/

            if (this.getHisNode().getNodeID() == 103) {
                //写入数据流程发起数据.
                GEDtls dtls = new GEDtls("ND101JiHua", this.getWorkID());

                GEEntity en101 = new GEEntity("ND101", this.getWorkID());
                String nd = en101.GetValStringByKey("NianDu");

                GenerWorkFlow gwf = new GenerWorkFlow(this.getWorkID());

                Emp empStart = new Emp(gwf.getStarter());

                for (GEDtl dtl : dtls.ToJavaList()) {

                    String yf = dtl.GetValStringByKey("YueFen");
                    String SQL_KeHu = dtl.GetValStringByKey("SQL_KeHu");

                    String SQL_ChanPinLieBiao = dtl.GetValStringByKey("SQL_ChanPinLieBiao");
                    String SQL_Standard = dtl.GetValStringByKey("SQL_ZhiXingBiaoZhun");

                    Plan en = new Plan();
                    en.setMyPK(nd + "_" + yf + "_" + SQL_KeHu + "_" + SQL_ChanPinLieBiao + "_" + SQL_Standard);
                    if (en.RetrieveFromDBSources() == 1) {
                        throw new RuntimeException("err@数据" + en.getMyPK() + "已经存在.");
                    }

                    en.setWorkIDOf001(this.getWorkID());
                    en.SetValByKey("ND", nd); //年度
                    en.SetValByKey("YF", yf); //月份.

                    en.SetValByKey("Customer", dtl.GetValStringByKey("SQL_KeHu")); //客户编号
                    en.SetValByKey("CustomerText", dtl.GetValStringByKey("SQL_KeHuT")); //客户名称
                    en.SetValByKey("ProType", dtl.GetValStringByKey("SQL_ChanPinLeiBie")); //产品类别
                    en.SetValByKey("ProTypeT", dtl.GetValStringByKey("SQL_ChanPinLeiBieT")); //产品类别
                    en.SetValByKey("Product", dtl.GetValStringByKey("SQL_ChanPinLieBiao")); //产品
                    en.SetValByKey("ProductT", dtl.GetValStringByKey("SQL_ChanPinLieBiaoT")); //产品
                    en.SetValByKey("Standard", SQL_Standard); //标准
                    en.SetValByKey("StandardItem", dtl.GetValStringByKey("TiaoKuan")); //条款
                    en.SetValByKey("CheckerNo", dtl.GetValStringByKey("SQL_ShenHeYuan")); //审核人
                    en.SetValByKey("CheckerNoT", dtl.GetValStringByKey("SQL_ShenHeYuanT")); //审核人

                    en.SetValByKey("RDT", DataType.getCurrentDateTime());
                    en.SetValByKey("RecNo", empStart.getNo());
                    en.SetValByKey("RecName", empStart.getName());
                    en.SetValByKey("RecDeptNo", empStart.getDeptNo());
                    en.SetValByKey("RecDeptName", empStart.getDeptText());
                    en.Insert();
                }

            }
            if (this.getHisNode().getNodeID() == 2201)
            {
                GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
                String yuanWorkID = en2201.GetValStringByKey("YuanWorkID");

                Plans plans = new Plans();
                plans.Retrieve("WorkIDOf001", yuanWorkID, "PlanSta", 0);
                for (Plan plan : plans.ToJavaList())
                {
                    //设置任务计划状态为变更中
                    plan.SetValByKey("PlanSta", "3");
                    plan.Update();
                }
            }
            if (this.getHisNode().getNodeID() == 2203)
            {
                //修改原Plan中的此WorkIDOf001的数据，写入变更流程走完之后的从表数据到plan中，状态为未开始
                GEEntity en2201 = new GEEntity("ND2201", this.getWorkID());
                String yuanWorkID = en2201.GetValStringByKey("YuanWorkID");
                String nd = en2201.GetValStringByKey("NianDu");

                Plans plans = new Plans();
                plans.Retrieve("WorkIDOf001", yuanWorkID, "PlanSta", 3);
                for (Plan plan : plans.ToJavaList())
                {
                    //设置任务计划状态为已作废，列表不再显示，留存记录用
                    plan.SetValByKey("PlanSta", "4");
                    plan.Update();
                }

                //写入变更流程走完之后的从表数据到plan中，状态为未开始
                GEDtls dtls = new GEDtls("ND2201JiHua", this.getWorkID());

                for (GEDtl dtl : dtls.ToJavaList())
                {
                    String yf = dtl.GetValStringByKey("YueFen");
                    String SQL_KeHu = dtl.GetValStringByKey("SQL_KeHu");

                    String SQL_ChanPinLieBiao = dtl.GetValStringByKey("SQL_ChanPinLieBiao");
                    String SQL_Standard = dtl.GetValStringByKey("SQL_ZhiXingBiaoZhun");

                    Plan en = new Plan();
                    en.setMyPK(nd + "_" + yf + "_" + SQL_KeHu + "_" + SQL_ChanPinLieBiao + "_" + SQL_Standard);
                    if (en.RetrieveFromDBSources() == 1)
                    {
                        throw new RuntimeException("err@数据" + en.getMyPK() + "已经存在.");
                    }

                    en.setWorkIDOf001(Long.parseLong(yuanWorkID));
                    en.SetValByKey("ND", nd); //年度
                    en.SetValByKey("YF", yf); //月份.

                    en.SetValByKey("PlanSta", 0); //计划状态:未开始
                    en.SetValByKey("Customer", dtl.GetValStringByKey("SQL_KeHu")); //客户编号
                    en.SetValByKey("CustomerText", dtl.GetValStringByKey("SQL_KeHuT")); //客户名称
                    en.SetValByKey("ProType", dtl.GetValStringByKey("SQL_ChanPinLeiBie")); //产品类别
                    en.SetValByKey("ProTypeT", dtl.GetValStringByKey("SQL_ChanPinLeiBieT")); //产品类别
                    en.SetValByKey("Product", dtl.GetValStringByKey("SQL_ChanPinLieBiao")); //产品
                    en.SetValByKey("ProductT", dtl.GetValStringByKey("SQL_ChanPinLieBiaoT")); //产品
                    en.SetValByKey("Standard", SQL_Standard); //标准
                    en.SetValByKey("StandardItem", dtl.GetValStringByKey("TiaoKuan")); //条款
                    en.SetValByKey("CheckerNo", dtl.GetValStringByKey("SQL_ShenHeYuan")); //审核人
                    en.SetValByKey("CheckerNoT", dtl.GetValStringByKey("SQL_ShenHeYuanT")); //审核人

                    en.SetValByKey("RDT", DataType.getCurrentDateTime());

                    en.Insert();
                }
            }
            return super.SendSuccess();
        }catch (Exception ex){
            return super.SendSuccess();
            // throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
        }
    }
    /**
     * 删除后
     *
     * @return
     */
    @Override
    public String ReturnBefore() {
        try {
            return "后端外挂:/App/Demo/F065 ReturnBefore 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();
        }catch (Exception e) {
            e.printStackTrace();
        }
        return super.ReturnBefore();
    }

    /**
     * 结束后
     *
     * @return
     */
    @Override
    public String FlowOverAfter() throws Exception {

        return "后端外挂:/App/Demo/F065 FlowOverAfter 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();
    }
    @Override
    public String AfterFlowDel() {
        try {
            return "后端外挂:/App/Demo/F065 AfterFlowDel 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();
        }catch (Exception e) {
            e.printStackTrace();
        }
        return super.AfterFlowDel();
    }
    @Override
    public String  BeforeFlowDel() {
        try{
            return "后端外挂:/App/Demo/F065 BeforeFlowDel 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();
        }catch (Exception e) {
            e.printStackTrace();
        }
        return super.BeforeFlowDel();
    }

    @Override
    public String  UndoneBefore() {
        try {
            return "后端外挂:/App/Demo/F065 UndoneBefore 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();
        }catch (Exception e) {
            e.printStackTrace();
        }
        return super.UndoneBefore();
    }
    @Override
    public String  SaveAfter() {
        try {
            return "后端外挂:/App/Demo/F065 SaveAfter 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();
        }catch (Exception e) {
            e.printStackTrace();
        }
        return super.SaveAfter();
    }

    @Override
    public String  FlowRollBackBefore() {
        try {
            return "后端外挂:/App/Demo/F065 FlowRollBackBefore 已经执行成功,节点ID:" + this.getHisNode().getNodeID() + ",WorkID:" + this.getWorkID();
        }catch (Exception e) {
            e.printStackTrace();
        }
        return super.FlowRollBackBefore();
    }

    // 重写事件，完成业务逻辑.
}
