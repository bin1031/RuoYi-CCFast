package bp.App.Qms.dts;

import bp.App.Qms.*;
import bp.da.DataType;
import bp.port.Emp;

import javax.xml.crypto.Data;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.concurrent.TimeUnit;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
外审计划完成后，到时间点后提醒OQM负责人做任务
如果当前日期 和预计审核时间=1天，给OQM负责人发邮件（任务每天执行）
 */
public class AutoTask_ExtPlanTask_DTS {

    public Object Do() throws Exception {

        //获取所有未开始的过程计划
        ExtAuditPlans plans = new ExtAuditPlans();
        plans.Retrieve("PlanSta",0);

        String subject;
        String bodyMessage="";
        String startTime="";
        String endTime="";
        String location="";
        List<String> emailTolist = new ArrayList<>();

        startTime=DataType.getCurrentDateTimess();
        endTime=DataType.getCurrentDateTimess();
        location="";

        for(ExtAuditPlan plan : plans.ToJavaList()){
            //年度
            String nd = plan.getND();

            String currentYf = DataType.getCurrentYearMonth();
            //当前年月日
            String currentDate = DataType.getCurrentDate();
            //计划中的年月
            String jhNY = plan.GetValStrByKey("YuJiShenHeShiJian");
            if(DataType.IsNullOrEmpty(jhNY))
                continue;
            String empto = plan.GetValStrByKey("StrOQMFuZeRen");

            //判断计划中预计审计时间如果比当前日期小1天，发送提醒信息
            // 计算日期差（当前日期与预计审核日期的天数差）
            SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
            Date yuJiShenHeShiJian = sdf.parse(jhNY);
            Date today = sdf.parse(currentDate);

            long diffInMillis = today.getTime() - yuJiShenHeShiJian.getTime();
            long daysDiff = TimeUnit.DAYS.convert(diffInMillis, TimeUnit.MILLISECONDS);

            // 如果当前日期 和预计审核时间=1天，给OQM负责人发邮件
            if (daysDiff == 1) {
                subject=" 外审计划提醒消息";
                bodyMessage ="您有外审计划需要在"+jhNY+"日执行.任务即将开始，今天是预计审核时间的前一天！请尽快发起外审任务执行";
                Emp emp = new Emp(empto);
                emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                //发送OutLOOK邮件
                sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
            }

        }


        return "执行成功.";
    }

}
