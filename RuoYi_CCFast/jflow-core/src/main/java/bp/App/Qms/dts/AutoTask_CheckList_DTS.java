package bp.App.Qms.dts;

import bp.App.Qms.SignUtill;
import bp.App.Qms.Task;
import bp.da.*;
import bp.difference.SystemConfig;
import bp.port.Emp;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.concurrent.TimeUnit;
import static bp.tools.EmailToOutLookCalendarUtils.sendMail;
import static bp.tools.EmailToOutLookCalendarUtils.sendMailCan;

/*(每天执行)
checklist中定时任务，按照设定日期提前一天提醒责任人填写
如果填写已完成，则后续不提醒，如果填写进行中或未填写，每天都提醒
 */
public class AutoTask_CheckList_DTS {

    public Object Do() throws Exception {
        String subject;
        String bodyMessage="";
        String startTime="";
        String endTime="";
        String location="";
        List<String> emailTolist = new ArrayList<>();

        subject="您有外部审核计划CheckList需要完成";
        bodyMessage ="请尽快完成并填写";

        startTime=DataType.getCurrentDateTimess();
        endTime=DataType.getCurrentDateTimess();
        location="";
        try{

            //获取ExtAuditCheckListDtls表中的所有填写任务状态为进行中或未填写的数据
            String sql = "SELECT * FROM QMS_CheckList WHERE ComSta != 1";
            DataTable dt = DBAccess.RunSQLReturnTable(sql);

            //按照设定日期提前一天提醒责任人填写
            for(DataRow dr:dt.Rows) {

                Task task = new Task();
                task.Retrieve("TaskID",dr.getValue("TaskID"));

                //获取计划完成时间
                String planComDate = dr.getValue("PlanComDate").toString();

                if(DataType.IsNullOrEmpty(planComDate))
                    continue;
                //当前年月日
                String currentDate = DataType.getCurrentDate();
                // 计算日期差（当前日期与预计关闭日期的天数差）
                SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
                Date yuJiComDate = sdf.parse(planComDate);
                Date today = sdf.parse(currentDate);

                long diffInMillis = today.getTime() - yuJiComDate.getTime();
                long daysDiff = TimeUnit.DAYS.convert(diffInMillis, TimeUnit.MILLISECONDS);

                // 按照设定日期提前一天提醒责任人填写，如果填写已完成，则后续不提醒，如果填写进行中或未填写，每天都提醒
                if (daysDiff <= 1) {
                    String supervisorEmp = dr.getValue("SupervisorEmp").toString();
                    if(!DataType.IsNullOrEmpty(supervisorEmp)){
                        Emp emp = new Emp(supervisorEmp);
                        emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                        String ssoUlr = SignUtill.getSSOUrlEn(SystemConfig.getHostURL(), "TS.QMS.Plan.ExtAuditTask", emp.getNo(), task.GetValStringByKey("MyPK"));
                        //发送OutLOOK邮件
                        sendMail(subject,bodyMessage+"\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >",location,startTime,endTime,emailTolist);
                    }
                }
            }
        }catch (Exception e){
            Log.DebugWriteError("定时任务AutoTask_CheckList_DTS发送错误，错误信息如下："+e.getMessage());
        }
        return "执行成功.";
    }
}
