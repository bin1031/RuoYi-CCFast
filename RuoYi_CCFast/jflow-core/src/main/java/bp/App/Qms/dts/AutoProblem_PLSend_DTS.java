package bp.App.Qms.dts;

import bp.App.Qms.ND19SendEmail;
import bp.App.Qms.ND19SendEmails;
import bp.App.Qms.SignUtill;
import bp.da.DataType;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.wf.GenerWorkFlow;

import java.util.*;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
問題：批量發起時候，如果同一个人，则只发一次邮件
10分鐘執行一次
扫描一次ND19Semails表，把状态为0的，发送邮件给对应的人
查看issend=0的数据
循环：相同的人只发一次邮件
 */
public class AutoProblem_PLSend_DTS {

    public Object Do() throws Exception {

        //获取19号流程的全部数据，状态为2的
        String subject;
        String bodyMessage = "";
        String startTime = "";
        String endTime = "";
        String location = "";
        List<String> emailTolist = new ArrayList<>();

        startTime = DataType.getCurrentDateTimess();
        endTime = DataType.getCurrentDateTimess();

        //获取19号流程中间表，把为状态为0的查出来
        ND19SendEmails nd19sendEmails = new ND19SendEmails();
        nd19sendEmails.Retrieve("isSend", 0);
        subject = "提醒：有问题待办需要处理";
        Map<String, Map<String, Object>> encounteredPersons = new HashMap<>();
        //获取邮件内容
        for (ND19SendEmail nd19sendEmail : nd19sendEmails.ToJavaList()) {
            //需要获取相同人的邮件
            String person = nd19sendEmail.GetValStringByKey("reception");
            // 判断人员ID是否已经出现过
            if (encounteredPersons.containsKey(person)) {
                continue;
            } else {
                // 新增该人员ID
                encounteredPersons.put(person, new HashMap<String, Object>());
            }
            String dtldata = "";
            for (ND19SendEmail dr2 : nd19sendEmails.ToJavaList()) {
                GenerWorkFlow generWorkFlow = new GenerWorkFlow(String.valueOf(dr2.getRow().get("workID")));

                //过滤同一个人的数据
                if (dr2.GetValStringByKey("reception").equals(person)) {
                    bodyMessage += "\n\n业务单号：" + dr2.getRow().get("ProblemID")+"\n\n";
                    String ssoUlr = SignUtill.getSSOUrl(SystemConfig.getHostURL(), "MyView", "", person,
                            String.valueOf(dr2.getRow().get("workID")),"0",String.valueOf(generWorkFlow.getNodeID()),"");
                    bodyMessage += "\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
                    //把状态改成1
                    dr2.SetValByKey("isSend", 1);
                    dr2.Update();
                }
            }
            //获取人员账号，发送邮件
            Emp emp = new Emp((String) nd19sendEmail.getRow().get("reception"));
            emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
            //发送OutLOOK邮件
            sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);

            //清理bodyMessage emailTolist
            bodyMessage = "";
            emailTolist.clear();
        }

        return "执行成功.";
    }

}
