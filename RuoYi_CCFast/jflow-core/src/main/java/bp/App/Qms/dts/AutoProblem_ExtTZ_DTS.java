package bp.App.Qms.dts;

import bp.App.Qms.ND19SendEmail;
import bp.App.Qms.ND19SendEmails;
import bp.App.Qms.ProblemTZ;
import bp.App.Qms.SignUtill;
import bp.da.DBAccess;
import bp.da.DataRow;
import bp.da.DataTable;
import bp.da.DataType;
import bp.difference.SystemConfig;
import bp.port.Emp;

import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.TimeUnit;

import static bp.tools.EmailToOutLookCalendarUtils.sendMail;

/*
外审计划：计划是由商务部填写，每月或者每周提醒填写；
 */
public class AutoProblem_ExtTZ_DTS {

    public Object Do() throws Exception {


        //2，3，4，5节点中问题分析至日期只剩3天就结束，就要发邮箱提醒，如果每个节点问题分析日期剩余3天，就要发邮件提醒给当前节点人和责任部门的经理
//        DataTable dtGWF = DBAccess.RunSQLReturnTable("SELECT WorkID,FK_Node,NodeName,TodoEmps FROM WF_GenerWorkFlow WHERE WorkID=" + this.getWorkID());
//        String fkNode = dtGWF.Rows.get(0).getValue("FK_Node").toString();
        //获取19号流程的全部数据，状态为2的
        String subject = "";
        String bodyMessage = "";
        String startTime = "";
        String endTime = "";
        String location = "";
        List<String> emailTolist = new ArrayList<>();

        startTime = DataType.getCurrentDateTimess();
        endTime = DataType.getCurrentDateTimess();


        //获取全部进行中的19号流程
        DataTable dtGWF = DBAccess.RunSQLReturnTable("SELECT TodoEmps,FK_Node,WorkID FROM wf_generworkflow WHERE FK_Flow=019 AND WFState=2");
        for (DataRow row1 : dtGWF.Rows) {
            //获取流程表单中的责任部门
            DataTable dtsa = DBAccess.RunSQLReturnTable("SELECT ProblemID,WenTiFenXiJieZhiRiQi,StrZeRenBuMen,JiHuaWanChengRiQi,ShiFouHengZhan,JiHuaWanChengRiQi2 FROM nd19rpt WHERE OID=" + row1.getValue("WorkID"));
            if (dtsa.Rows.size() == 0)
                continue;
            //问题分析日期
            String wenTiFenXiJieZhiRiQi = dtsa.Rows.get(0).getValue("WenTiFenXiJieZhiRiQi").toString();
            //责任部门
            String strZeRenBuMen = dtsa.Rows.get(0).getValue("StrZeRenBuMen").toString();
            //计划完成日期
            String jiHuaWanChengRiQi = dtsa.Rows.get(0).getValue("JiHuaWanChengRiQi").toString();
            //是否横展
            String shiFouHengZhan = dtsa.Rows.get(0).getValue("ShiFouHengZhan").toString();
            //横展日期
            String jiHuaWanChengRiQi2 = dtsa.Rows.get(0).getValue("JiHuaWanChengRiQi2").toString();

            //获取经理
            DataTable dtmanger = DBAccess.RunSQLReturnTable("SELECT a.DeptManager AS No, b.Name,b.Email as Email FROM qms_systemcoordinator a, port_emp b WHERE b.No=a.DeptManager AND a.Dept='" + strZeRenBuMen + "'");
            //获取经理
            String manger = dtmanger.Rows.get(0).getValue("No").toString();
            //获取经理的邮箱
            String managerEmail = dtmanger.Rows.get(0).getValue("Email").toString();

            //分割待办人
            String toempstr = row1.getValue("TodoEmps").toString();
            String[] todoemps = toempstr.split(";");
            for (String empNoName : todoemps) {
                String[] emps = empNoName.split(",");
                Emp emp = new Emp(emps[0]);
                emp.Retrieve();
                emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                //跳转
                String ssoUlr = SignUtill.getSSOUrl(SystemConfig.getHostURL(), "MyView", "", emps[0], String.valueOf(row1.getValue("WorkID")), "0", String.valueOf(row1.getValue("FK_Node")),"");
                bodyMessage += "\n\n<h1>请查看</h1><br>+<a href='" + ssoUlr + "'>点击跳转</a >";
            }


            String currentDate = DataType.getCurrentDate();
            //获取当前日期 2，3，4，5节点中
            if (Integer.parseInt(row1.get("FK_Node").toString()) == 1902 || Integer.parseInt(row1.get("FK_Node").toString()) == 1903 || Integer.parseInt(row1.get("FK_Node").toString()) == 1904 || Integer.parseInt(row1.get("FK_Node").toString()) == 1905) {
                //当前日期等于问题分析日日3天，给当前节点人发邮件提醒
                // 计算日期差（当前日期与问题分析截止日期的天数差）
                SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
                Date endDate = sdf.parse(wenTiFenXiJieZhiRiQi);
                Date today = sdf.parse(currentDate);

                long diffInMillis = endDate.getTime() - today.getTime();
                long daysDiff = TimeUnit.DAYS.convert(diffInMillis, TimeUnit.MILLISECONDS);

                // 1. 如果当前日期 和问题分析截止日期=3天，给当前节点人发邮件
                if (daysDiff == 3) {
                    subject = "提醒：今天是问题分析截止日期！";
                    bodyMessage += "请尽快填写问题流程单子";

                    //发送OutLOOK邮件
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
                }
                // 2. 如果当前日期距离截止日期 <= 3天，给当前节点人和经理发邮件
                else if (daysDiff < 3 && daysDiff > 0) {
                    subject = "提醒：今天是问题分析截止日期！";
                    bodyMessage += "业务单号:" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "问题分析即将到期，请关注！";
                    //发送OutLOOK邮件
                    emailTolist.add(managerEmail);//经理邮箱
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);

                } else if (daysDiff < 0) {
                    subject = "提醒：问题分析截止时间已超期！请尽快处理";
                    bodyMessage += "业务单号：" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "问题分析即将到期，请关注！";
                    for (String empNoName : todoemps) {
                        String[] emps = empNoName.split(",");
                        Emp emp = new Emp(emps[0]);
                        emp.Retrieve();
                        emailTolist.add(emp.getEmail());
                        //超时需要在问题列标记以下，改成已超时
//                        ProblemTZ problemyTZ = new ProblemTZ();
//                        problemyTZ.Retrieve("WorkIDOf019", row1.getValue("WorkID"));
//                        problemyTZ.SetValByKey("ShiFouChaoShi", 1); //是否超时改成已超时
//                        problemyTZ.Update();
                        //获取当前人未处理的流程
                        DataTable dt = DBAccess.RunSQLReturnTable("SELECT TodoEmps,FK_Node,WorkID FROM wf_generworkflow WHERE FK_Flow=019 AND WFState=2 AND TodoEmps LIKE '%" + emps[0] + ",%'");
                        if (dt.Rows.size() > 0)
                            bodyMessage += "\n\n您还有以下待办未完成，如下：";
                        for (DataRow row2 : dt.Rows) {
                            //获取待办的流程数据
                            DataTable dtrpt = DBAccess.RunSQLReturnTable("SELECT * FROM nd19rpt WHERE OID = " + row2.getValue("WorkID"));
                            if (dtrpt.Rows.size() == 0)
                                continue;
                            //把数据集bodyMessage赋值
                            bodyMessage += "\n\n业务单号：" + dtrpt.Rows.get(0).getValue("ProblemID");
                        }

                    }
                    //发送OutLOOK邮件
                    emailTolist.add(managerEmail);//经理邮箱
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);

                }

            }
            //第6个节点完成日期进行邮件提醒
            else if (row1.getValue("FK_Node") == "1906") {
                //当前日期等于问题分析日日3天，给当前节点人发邮件提醒
                // 计算日期差（当前日期与横展日期的天数差）
                SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
                Date endDate = sdf.parse(jiHuaWanChengRiQi);
                Date today = sdf.parse(currentDate);

                long diffInMillis = endDate.getTime() - today.getTime();
                long daysDiff = TimeUnit.DAYS.convert(diffInMillis, TimeUnit.MILLISECONDS);

                // 1. 如果当前日期 和横展截止日期=3天，给当前节点人发邮件
                if (daysDiff == 3) {
                    subject = "提醒：今天是问题计划完成截止日期！";
                    bodyMessage += "业务单号：" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "请尽快填写问题流程单子";
                    //发送OutLOOK邮件
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
                }
                // 2. 如果当前日期距离截止日期 <= 3天，给当前节点人和经理发邮件
                else if (daysDiff < 3 && daysDiff > 0) {
                    subject = "提醒：今天是问题计划完成截止日期！";
                    bodyMessage += "业务单号:" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "问题分析即将到期，请关注！";
                    //发送OutLOOK邮件
                    emailTolist.add(managerEmail);//经理邮箱
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
                } else if (daysDiff < 0) {
                    subject = "提醒：问题计划完成截止日期已超期！请尽快处理";
                    bodyMessage += "业务单号：" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "问题分析已超期，请关注！";
                    for (String empNoName : todoemps) {
                        String[] emps = empNoName.split(",");
                        Emp emp = new Emp(emps[0]);
                        emp.Retrieve();
                        emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                        //超时需要在问题列标记以下，改成已超时
//                        ProblemTZ problemyTZ = new ProblemTZ();
//                        problemyTZ.Retrieve("WorkIDOf019", row1.getValue("WorkID"));
//                        problemyTZ.SetValByKey("ShiFouChaoShi", 1); //是否超时改成已超时
//                        problemyTZ.Update();
                        //获取当前人未处理的流程
                        DataTable dt = DBAccess.RunSQLReturnTable("SELECT TodoEmps,FK_Node,WorkID FROM wf_generworkflow WHERE FK_Flow=019 AND WFState=2 AND TodoEmps LIKE '%" + emps[0] + ",%'");
                        if (dt.Rows.size() > 0)
                            bodyMessage += "\n\n您还有以下待办未完成，如下：";
                        for (DataRow row2 : dt.Rows) {
                            //获取待办的流程数据
                            DataTable dtrpt = DBAccess.RunSQLReturnTable("SELECT * FROM nd19rpt WHERE OID = " + row2.getValue("WorkID"));
                            if (dtrpt.Rows.size() == 0)
                                continue;
                            //把数据集bodyMessage赋值
                            bodyMessage += "\n\n业务单号：" + dtrpt.Rows.get(0).getValue("ProblemID");

                        }
                    }
                    //发送OutLOOK邮件
                    emailTolist.add(managerEmail);//经理邮箱
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);

                }
            }
            //第9个节点，是否有横展，如果有就要上传横展证据
            else if (Integer.parseInt(row1.get("shiFouHengZhan").toString()) == 1 && row1.getValue("FK_Node") == "1909") {
                //当前日期等于问题分析日日3天，给当前节点人发邮件提醒
                // 计算日期差（当前日期与问题分析截止日期的天数差）
                SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
                Date endDate = sdf.parse(jiHuaWanChengRiQi2);
                Date today = sdf.parse(currentDate);

                long diffInMillis = endDate.getTime() - today.getTime();
                long daysDiff = TimeUnit.DAYS.convert(diffInMillis, TimeUnit.MILLISECONDS);

                // 1. 如果当前日期 和横展截止日期=3天，给当前节点人发邮件
                if (daysDiff == 3) {
                    subject = "提醒：今天是横展完成截止日期！";
                    bodyMessage += "业务单号" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "请尽快填写问题流程单子";
                    //发送OutLOOK邮件
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
                }
                // 2. 如果当前日期距离截止日期 <= 3天，给当前节点人和经理发邮件
                else if (daysDiff < 3 && daysDiff > 0) {
                    subject = "提醒：今天是横展计划完成截止日期！";
                    bodyMessage += "业务单号：" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "横展即将到期，请关注！";
                    //发送OutLOOK邮件
                    emailTolist.add(managerEmail);//经理邮箱
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
                } else if (daysDiff < 0) {
                    subject = "提醒：横展计划完成日期已超期！请尽快处理";
                    bodyMessage += "业务单号：" + dtsa.Rows.get(0).getValue("ProblemID").toString() + "横展计划日期已超期!";
                    for (String empNoName : todoemps) {
                        String[] emps = empNoName.split(",");
                        Emp emp = new Emp(emps[0]);
                        emp.Retrieve();
                        emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                        //超时需要在问题列标记以下，改成已超时
//                        ProblemTZ problemyTZ = new ProblemTZ();
//                        problemyTZ.Retrieve("WorkIDOf019", row1.getValue("WorkID"));
//                        problemyTZ.SetValByKey("ShiFouChaoShi", 1); //是否超时改成已超时//FS-QMS@fulscience.com
//                        problemyTZ.Update();
                        //获取当前人未处理的流程
                        DataTable dt = DBAccess.RunSQLReturnTable("SELECT TodoEmps,FK_Node,WorkID FROM wf_generworkflow WHERE FK_Flow=019 AND WFState=2 AND TodoEmps LIKE '%" + emps[0] + ",%'");
                        if (dt.Rows.size() > 0)
                            bodyMessage += "\n\n您还有以下待办未完成，如下：";
                        for (DataRow row2 : dt.Rows) {
                            //获取待办的流程数据
                            DataTable dtrpt = DBAccess.RunSQLReturnTable("SELECT * FROM nd19rpt WHERE OID = " + row2.getValue("WorkID"));
                            if (dtrpt.Rows.size() == 0)
                                continue;
                            //把数据集bodyMessage赋值
                            bodyMessage += "\n\n业务单号：" + dtrpt.Rows.get(0).getValue("ProblemID");
                        }
                    }
                    //发送OutLOOK邮件
                    emailTolist.add(managerEmail);//经理邮箱
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
                }
            }

            return "执行成功.";
        }

        return null;
    }
}
