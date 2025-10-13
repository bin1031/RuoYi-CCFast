package bp.App.Qms.dts;

import bp.da.DBAccess;
import bp.da.DataRow;
import bp.da.DataTable;
import bp.da.DataType;
import bp.port.Emp;
import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
外审计划：计划是由商务部填写，每月或者每周提醒填写；
 */
public class AutoTask_ExtPlan_DTS {

    public Object Do() throws Exception {
       // Dev2Interface.Port_Login("admin");
        //获取商务部人员，然后发送邮件提醒填写外审计划

        String sql = "select ExtPlanEmp from QMS_ExtPlanEmp";
        DataTable dt = DBAccess.RunSQLReturnTable(sql);

        String subject;
        String bodyMessage="";
        String startTime="";
        String endTime="";
        String location="";
        List<String> emailTolist = new ArrayList<>();

        subject="您有一条外部审核计划提醒信息";
        bodyMessage ="请尽快填写外部审核计划";

        startTime=DataType.getCurrentDateTimess();
        endTime=DataType.getCurrentDateTimess();
        location="";

        for(DataRow dr : dt.Rows){
            String todoemp = dr.getValue(0).toString();

            Emp emp = new Emp(todoemp);

            emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
        }
        //发送OutLOOK邮件
        sendMail(subject,bodyMessage,location,startTime,endTime,emailTolist);

        return "执行成功.";
    }

}
