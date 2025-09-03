package bp.App.Qms.dts;

import bp.App.Qms.ExtAuditPlan;
import bp.App.Qms.ExtAuditPlans;
import bp.da.DataType;
import bp.port.Emp;
import bp.sys.FrmAttachment;
import bp.sys.FrmAttachments;
import bp.sys.GEEntity;
import bp.sys.GEEntitys;
import bp.wf.GenerWorkFlow;
import bp.wf.GenerWorkFlowAttr;
import bp.wf.GenerWorkFlows;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.concurrent.TimeUnit;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
行动项中关于超期的设定需要走定时任务
如果流程已经发起，判断如果节点到达3002，且当天超过预计关闭日期，且责任人还没有上传证据，修改状态为已超期
 */
public class AutoTask_ActionItem_DTS {

    public Object Do() throws Exception {

        //获取030行动项流程中正在进行的流程
        GenerWorkFlows gwfs = new GenerWorkFlows();
        gwfs.Retrieve(GenerWorkFlowAttr.FK_Flow, "030", GenerWorkFlowAttr.WFState,"2");
        GEEntity en30rpt;
        //判断如果节点到达3002，且当天超过预计关闭日期，且责任人还没有上传证据，修改状态为已超期
        for(GenerWorkFlow gwf :gwfs.ToJavaList()) {
            en30rpt = new GEEntity("ND30Rpt", gwf.getWorkID());

            if (gwf.getNodeID() == 3002) {
                //判断责任人是否上传了证据
                FrmAttachments frmAttachments = new FrmAttachments("ND3001_AthShangChuanZhengJu");

                if (frmAttachments.size() == 0)
                    continue;
                //获取预计关闭时间
                String planCloseRiQi = en30rpt.GetValStrByKey("PlanCloseRiQi");

                //当前年月日
                String currentDate = DataType.getCurrentDate();
                // 计算日期差（当前日期与预计关闭日期的天数差）
                SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
                Date yuJiShenHeShiJian = sdf.parse(planCloseRiQi);
                Date today = sdf.parse(currentDate);

                long diffInMillis = today.getTime() - yuJiShenHeShiJian.getTime();
                long daysDiff = TimeUnit.DAYS.convert(diffInMillis, TimeUnit.MILLISECONDS);

                // 当天超过预计关闭日期，且责任人还没有上传证据，修改状态为已超期
                if (daysDiff > 0) {
                    {
                        en30rpt.SetValByKey("ActionItemSta", 2);
                        en30rpt.Update();
                    }

                }

            }
        }
        return "执行成功.";
    }
}
