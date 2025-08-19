package bp.App.Qms.dts;

import bp.App.Qms.Plan;
import bp.App.Qms.Plans;
import bp.App.Qms.SystemPlan;
import bp.App.Qms.SystemPlans;
import bp.da.DataType;
import bp.port.Emp;

import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
体系计划
计划执行之前发定时提醒，具体操作：需要按照计划中的月份，月初定时发起。
比如：计划中如果是3月份，3月1日发通知提醒有计划需要执行。（设定每天执行一次，1号的逻辑写在代码中）
 */
public class AutoTask_SystemPlan_DTS {

    public Object Do() throws Exception {

        //获取所有未开始的过程计划
        SystemPlans plans = new SystemPlans();
        plans.Retrieve("PlanSta",0);

        String subject;
        String bodyMessage="";
        String startTime="";
        String endTime="";
        String location="";
        List<String> emailTolist = new ArrayList<>();

        subject="您有一条体系审核计划提醒信息";

        startTime=DataType.getCurrentDateTimess();
        endTime=DataType.getCurrentDateTimess();
        location="";

        for(SystemPlan plan : plans.ToJavaList()){
            //年度
            String nd = plan.getND();
            //月份
            String yf = plan.getYF();
            String currentYf = DataType.getCurrentYearMonth();
            //当前年月日
            String currentDate = DataType.getCurrentDate();
            //计划中的年月
            String jhNY =nd+"-"+yf;
            bodyMessage ="您有计划任务，需要在"+yf+"月份执行.详细如下：";
            //判断计划中月份是否与当前月份相同，如果相同而且当前是计划中月份1日的情况，发送提醒信息
            if(currentYf.equals(jhNY) && currentDate.equals(jhNY+"-08")){
                bodyMessage += "\n\n审核体系："+plan.GetValStrByKey("ShenHeTiXiT");
                String todoemp = plan.GetValStrByKey("SQL_TiXiShenHeYuan");

                Emp emp = new Emp(todoemp);

                emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                //发送OutLOOK邮件
                sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
            }
        }


        return "执行成功.";
    }

}
