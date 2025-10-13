package bp.App.Qms.dts;

import bp.App.Qms.Plan;
import bp.App.Qms.Plans;
import bp.da.DataType;
import bp.port.Emp;
import java.util.ArrayList;
import java.util.List;
import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
过程计划
计划执行之前发定时提醒，具体操作：需要按照计划中的月份，月初定时发起。
比如：计划中如果是3月份，3月1日发通知提醒有计划需要执行。（设定每天执行一次，1号的逻辑写在代码中）
 */
public class AutoTask_Plan_DTS {

    public Object Do() throws Exception {

        //获取所有未开始的过程计划
        Plans plans = new Plans();
        plans.Retrieve("PlanSta",0);

        String subject;
        String bodyMessage="";
        String startTime="";
        String endTime="";
        String location="";
        List<String> emailTolist = new ArrayList<>();

        subject="您有一条过程审核计划提醒信息";


        startTime=DataType.getCurrentDateTimess();
        endTime=DataType.getCurrentDateTimess();
        location="";

        for(Plan plan : plans.ToJavaList()){
            //年度
            String nd = plan.getND();
            //月份
            String yf = plan.getYF();
            String currentYf = DataType.getCurrentYearMonth();
            //当前年月日
            String currentDate = DataType.getCurrentDate();
            //计划中的年月
            String jhNY =nd+"-"+yf;
            bodyMessage ="您本月有过程审核计划需要执行.详细如下：";
            //判断计划中月份是否与当前月份相同，如果相同而且当前是计划中月份1日的情况，发送提醒信息
            if(currentYf.equals(jhNY) && currentDate.equals(jhNY+"-01")){
                bodyMessage += "\n\n客户名称：" + plan.GetValStrByKey("SQL_KeHuT");
                bodyMessage += "\n\n产品类型："+plan.GetValStrByKey("ChanPinLeiXingT");
                bodyMessage += "\n\n产品机型："+plan.GetValStrByKey("ChanPinJiXing");
                bodyMessage += "\n\n审核标准："+plan.GetValStrByKey("ShenHeBiaoZhunT");
                bodyMessage += "\n\n条款："+plan.GetValStrByKey("TiaoKuan");
                String todoemp = plan.GetValStrByKey("SQL_ShenHeYuan");

                Emp emp = new Emp(todoemp);

                emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                //发送OutLOOK邮件
                sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);
            }
        }


        return "执行成功.";
    }

}
