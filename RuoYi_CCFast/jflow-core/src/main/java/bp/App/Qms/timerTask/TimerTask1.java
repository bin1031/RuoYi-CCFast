package bp.App.Qms.timerTask;

import bp.App.Qms.dts.*;
import org.springframework.stereotype.Component;

@Component
public class TimerTask1 {

	/*
	 *过程计划:计划执行之前发定时提醒，具体操作：需要按照计划中的月份，月初定时发起。
	 *比如：计划中如果是3月份，3月1日发通知提醒有计划需要执行。（设定每天执行一次，1号的逻辑写在代码中）
	 */
	// @XxlJob("PlanDts")
	public void PlanDts() throws Exception {
		AutoTask_Plan_DTS autoTask_plan_dts = new AutoTask_Plan_DTS();
		autoTask_plan_dts.Do();
	}
	/*
	 *体系计划:计划执行之前发定时提醒，具体操作：需要按照计划中的月份，月初定时发起。
	 *比如：计划中如果是3月份，3月1日发通知提醒有计划需要执行。（设定每天执行一次，1号的逻辑写在代码中）
	 */
	// @XxlJob("SystemPlanDts")
	public void SystemPlanDts() throws Exception {
		AutoTask_SystemPlan_DTS autoTask_systemplan_dts = new AutoTask_SystemPlan_DTS();
		autoTask_systemplan_dts.Do();
	}
	/*
	 * 外部审核计划:计划是由商务部填写，每月或者每周提醒填写；
	 * */
	// @XxlJob("ExtPlaDts")
	public void ExtPlaDts() throws Exception {
		AutoTask_ExtPlan_DTS autoTask_extPlan_dts = new AutoTask_ExtPlan_DTS();
		autoTask_extPlan_dts.Do();
	}

	/*
	 * 外审计划完成后，到时间点后提醒OQM负责人做任务
	 * 如果当前日期 和预计审核时间=1天，给OQM负责人发邮件（任务每天执行）
	 */
	// @XxlJob("ExtPlanTaskDts")
	public void ExtPlanTaskDts() throws Exception {
		AutoTask_ExtPlanTask_DTS autoTask_extPlanTask_dts = new AutoTask_ExtPlanTask_DTS();
		autoTask_extPlanTask_dts.Do();
	}

	/*
	 *行动项中关于超期的设定需要走定时任务
	 *如果流程已经发起，判断如果节点到达3002，且当天超过预计关闭日期，且责任人还没有上传证据，修改状态为已超期
	 */
	// @XxlJob("ActionItemDts")
	public void ActionItemDts() throws Exception {
		AutoTask_ActionItem_DTS autoTask_actionItem_dts = new AutoTask_ActionItem_DTS();
		autoTask_actionItem_dts.Do();
	}
	/*(每天执行)
	checklist中定时任务，按照设定日期提前一天提醒责任人填写
	如果填写已完成，则后续不提醒，如果填写进行中或未填写，每天都提醒
	 */
	// @XxlJob("AutoCheckListDTS")
	public void AutoCheckListDTS() throws Exception {
		AutoTask_CheckList_DTS autoTask_CheckList_DTS = new AutoTask_CheckList_DTS();
		autoTask_CheckList_DTS.Do();
	}
}
