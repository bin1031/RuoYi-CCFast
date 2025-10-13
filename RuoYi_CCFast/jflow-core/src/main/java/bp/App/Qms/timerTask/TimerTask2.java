package bp.App.Qms.timerTask;

import bp.App.Qms.dts.*;

import org.springframework.stereotype.Component;

@Component
public class TimerTask2 {

	/*
	 *问题流程:一天执行一次。
	 */
	// @XxlJob("ProblemDts")
	public void ProblemDts() throws Exception {
		AutoProblem_ExtTZ_DTS autoProblem_exttz_dts = new AutoProblem_ExtTZ_DTS();
		autoProblem_exttz_dts.Do();
	}

	/*
	 *问题流程批量发起:十分钟扫描一下nd19sendEmail表，把issend=0的，发送邮件给问题发起人，并把issend=1
	 *比如：多笔数据接收人一样，发送一次邮件，然后把issend=1
	 */
	// @XxlJob("ProblemSends")
	public void ProblemSends() throws Exception {

		AutoProblem_PLSend_DTS autoProblem_plsend_dts = new AutoProblem_PLSend_DTS();
		autoProblem_plsend_dts.Do();
	}

	/*
	 *KPI发起流程:每个月执行一下。
	 *把目标和实绩都可以带入到32号流程中，然后发起流程。
	 */
	// @XxlJob("KPISends")
	public void KPISends() throws Exception {
		AutoKPITZ_ExtTZ_DTS autokptz_exttz_dts = new AutoKPITZ_ExtTZ_DTS();
		autokptz_exttz_dts.Do();
	}

}
