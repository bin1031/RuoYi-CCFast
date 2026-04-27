package bp.App.Demo.Event;

import bp.sys.BuessUnitBase;
import bp.sys.ResultObj;
import bp.wf.GERpt;
import bp.wf.GenerWorkFlow;
import net.sf.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/// <summary>
/// 业务单元基类
/// 1. 重写该类为业务单元子类.
/// 2. 每个业务单元子类可以在流程事件节点时间设置.
/// 3. 被继承的子类的必须在BP.*.DLL 里面,才能确保设置时候被映射到.
/// 4. 子类在DoIt方法中根据WorkID 的书写业务逻辑.
/// 5.取主表，从表的值 参考：EventDemo中的例子
/// </summary>
public class BuessUnitDemo extends BuessUnitBase {
    @Override
    public String getTitle()
    {
        return "单元demo例子";
    }
    /**
     执行的方法
     */
    @Override
    public String DoIt()
    {
        try{
            long workID = this.WorkID;
            GenerWorkFlow gwf = new GenerWorkFlow();
            gwf.setWorkID(workID);
            int rt= gwf.RetrieveFromDBSources();
//            如果是单据和实体事件，这样获取表单数据
//            String bodyDoc = this.BodyDoc;
            if(rt>0){

            }else{
                System.out.println("FlowOnCreateWorkID 事件，GenerWorkFlow 还未初始化");
                //获取表单数据
                GERpt rpt = new GERpt("ND2Rpt");
                rpt.setOID(workID);
                int count = rpt.RetrieveFromDBSources();
//                rpt.getFlowEndNode();
            }
            System.out.println("sssssssssssssssssssssssssssssssssssss:"+workID);
        }catch (Exception e){
            e.printStackTrace();
        }

        return "";
    }
}