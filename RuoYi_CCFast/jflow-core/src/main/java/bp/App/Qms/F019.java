package bp.App.Qms;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.sys.*;
import bp.tools.MessageInfo;
import bp.wf.FlowEventBase;
import bp.wf.GenerWorkFlow;
import bp.wf.Node;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import static bp.tools.EmailToOutLookCalendarUtils.*;

public class F019 extends FlowEventBase {
    private String subject;

    public F019() throws Exception {
        super();
    }

    @Override
    public String getFlowMark() {
        if (SystemConfig.getCustomerNo().equals("QMS")) {
            return "019";
        }
        return "";
    } //这个位置可以写多个流程编号 045，046，如果需要修改状态的都可以在这个位置增加流程编号

    // 重写节点运动事件.
    @Override
    public String SendWhen() throws Exception {

        if (this.getHisNode().getNodeID() == 1903) {
            //获取19号流程问题流程数据
            GEEntity en1903 = new GEEntity("ND1903", this.getWorkID());//问题流程数据
            en1903.Retrieve();
            String da1 = en1903.GetValStringByKey("Da1");
            String da2 = en1903.GetValStringByKey("Da2");
            String da3 = en1903.GetValStringByKey("Da3");
            String da4 = en1903.GetValStringByKey("Da4");
            String da5 = en1903.GetValStringByKey("Da5");
            String wen2 = en1903.GetValStringByKey("Wen2");
            String wen3 = en1903.GetValStringByKey("Wen3");
            String wen4 = en1903.GetValStringByKey("Wen4");
            String wen5 = en1903.GetValStringByKey("Wen5");
            // 第一优先级：检查问题是否包含答案
            if (!DataType.IsNullOrEmpty(wen2) && !wen2.contains(da1)) {
                throw new Exception("err@提交失败！问2必须包含答1的全部内容（\"" + da1 + "\");如果不包含,请点击引用\"答1\"");
            } else if (!DataType.IsNullOrEmpty(wen3) && !wen3.contains(da2)) {
                throw new Exception("err@提交失败！问3必须包含答2的全部内容(\"" + da2 + "\");如果不包含,请点击引用\"答2\"");
            } else if (!DataType.IsNullOrEmpty(wen4) && !wen4.contains(da3)) {
                throw new Exception("err@提交失败！问4必须包含答3的全部内容(\"" + da3 + "\");如果不包含,请点击引用\"答3\"");
            } else if (!DataType.IsNullOrEmpty(wen5) && !wen5.contains(da4)) {
                throw new Exception("err@提交失败！问5必须包含答4的全部内容(\"" + da4 + "\");如果不包含,请点击引用\"答4\"");
            }
            // 第二优先级：检查必填项是否为空
            else if (!DataType.IsNullOrEmpty(da2) && DataType.IsNullOrEmpty(wen2)) {
                throw new Exception("err@提交失败！答2已填写，问2不能为空，请点击引用\"答1\"");
            } else if (!DataType.IsNullOrEmpty(da3) && DataType.IsNullOrEmpty(wen3)) {
                throw new Exception("err@提交失败！答3已填写，问3不能为空，请点击引用\"答2\"");
            } else if (!DataType.IsNullOrEmpty(da4) && DataType.IsNullOrEmpty(wen4)) {
                throw new Exception("err@提交失败！答4已填写，问4不能为空，请点击引用\"答3\"");
            } else if (!DataType.IsNullOrEmpty(da5) && DataType.IsNullOrEmpty(wen5)) {
                throw new Exception("err@提交失败！答5已填写，问5不能为空，请点击引用\"答4\"");
            }
            // 第三优先级：检查问题填写后答案是否必填
            else if (!DataType.IsNullOrEmpty(wen2) && DataType.IsNullOrEmpty(da2)) {
                throw new Exception("err@提交失败！问2已填写，答2必填！");
            } else if (!DataType.IsNullOrEmpty(wen3) && DataType.IsNullOrEmpty(da3)) {
                throw new Exception("err@提交失败！问3已填写，答3必填！");
            } else if (!DataType.IsNullOrEmpty(wen4) && DataType.IsNullOrEmpty(da4)) {
                throw new Exception("err@提交失败！问4已填写，答4必填！");
            } else if (!DataType.IsNullOrEmpty(wen5) && DataType.IsNullOrEmpty(da5)) {
                throw new Exception("err@提交失败！问5已填写，答5必填！");
            }
        }

        return "";
    }

    @Override
    public String SendSuccess() throws Exception {
        try {
            //发送OutLOOK邮件
            GEEntity en1901 = new GEEntity("ND1901", this.getWorkID());//问题流程数据
            if (this.getHisNode().getNodeID() == 1901) {
                //把流程中的业务单号插入nd19sendEmail表,为了定时发起一个人邮件
                ND19SendEmail nd19sendEmail = new ND19SendEmail();
                String person = this.HisGenerWorkFlow.getTodoEmps();
                if (!DataType.IsNullOrEmpty(person)) {
                    String[] emps = person.split(",");
                    nd19sendEmail.SetValByKey("reception", emps[0]);
                    nd19sendEmail.SetValByKey("WorkID", this.getWorkID());//workID
                    nd19sendEmail.SetValByKey("isSend", 0);
                    nd19sendEmail.SetValByKey("ProblemID", en1901.GetValStringByKey("ProblemID"));
                    nd19sendEmail.SetValByKey("RDT", DataType.getCurrentDateTime());
                    nd19sendEmail.Insert();
                }
            } else {
                String subject;//邮件主题
                String bodyMessage = "";//邮件内容
                String startTime = "";//会议开始时间和日历有关
                String endTime = "";//会议结束时间和日历有关
                String location = "";//会议地点和日历有关
                List<String> emailTolist = new ArrayList<>();//邮件接收人


                subject = "QMS系统待办-" + this.HisGenerWorkFlow.getNodeName();

                bodyMessage = "<p>您在QMS系统中有一条" + this.HisGenerWorkFlow.getNodeName() + "的待办</p>"
                        + "<ol>"
                        + "<li>问题描述：" + en1901.GetValStringByKey("WenTiMiaoShu") + "</li>"
                        + "<li>问题分析截至日期：" + en1901.GetValStringByKey("WenTiFenXiJieZhiRiQi") + "</li>"
                        + "<li>证据上传截止日期：" + en1901.GetValStringByKey("ZhengJuShangChuanJie") + "</li>"
                        + "<li>如有疑问请与问题跟进负责人：" + en1901.GetValStringByKey("WenTiGenJinFuZeRenT") + "联系</li>"
                        + "</ol>";

//                bodyMessage = "业务单号：" + en1901.GetValStringByKey("ProblemID");//业务单号

                startTime = DataType.getCurrentDateTimess();//当前时间
                endTime = DataType.getCurrentDateTimess();//当前时间
                location = "";//地点

                String toempstr = DataType.IsNullOrEmpty(this.getJumpToEmps()) ? this.HisGenerWorkFlow.getTodoEmps() : this.getJumpToEmps();//接收人

                String[] todoemps = toempstr.split(";");

                for (String empNoName : todoemps) {
                    String[] emps = empNoName.split(",");
                    Emp emp = new Emp(emps[0]);
                    emp.Retrieve();
                    emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
                    String ssoUlr = SignUtill.getSSOUrl(SystemConfig.getHostURL(), "MyView", "", emps[0], String.valueOf(this.getWorkID()), "0", String.valueOf(this.HisGenerWorkFlow.getNodeID()), "");
                    bodyMessage += "\n\n<a href='" + ssoUlr + "'>点击跳转</a >";
                    //发送OutLOOK邮件
                    sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
                }

//                //发送OutLOOK邮件
//                sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
            }
            //整个流程都需要更新当前节点处理人，当前节点名称
            ProblemTZ problemTZ = new ProblemTZ();
            problemTZ.Retrieve("WorkIDOf019", en1901.GetValStringByKey("OID"));
            DataTable dtGWF = DBAccess.RunSQLReturnTable("SELECT WorkID,FK_Node,NodeName,TodoEmps FROM WF_GenerWorkFlow WHERE WorkID=" + this.getWorkID());
            problemTZ.SetValByKey("NodeName", this.HisGenerWorkFlow.getNodeName());//当前节点

            //把获取当前处理人处理一下，只需要名字
            String todoEmpsValue = dtGWF.Rows.get(0).getValue("TodoEmps").toString();
            String nodeWhoValue = todoEmpsValue; // 默认值
            String[] partsBySemicolon = todoEmpsValue.split(";");
            if (partsBySemicolon.length > 0) {
                String firstPart = partsBySemicolon[0];
                String[] partsByComma = firstPart.split(",");
                if (partsByComma.length > 1) {
                    // 取逗号后的名字
                    nodeWhoValue = partsByComma[1];
                } else {
                    // 如果没有逗号，可能整个firstPart就是名字？
                    nodeWhoValue = firstPart;
                }
            }
            problemTZ.SetValByKey("NodeWho", nodeWhoValue);//获取当前处理人
            problemTZ.SetValByKey("FlowEndNode", this.HisGenerWorkFlow.getNodeID());//当前节点编号
            //在1906提交成功时，要给证据上传时间赋值
            if (this.getHisNode().getNodeID() == 1906) {
                GEEntity en1906 = new GEEntity("ND1906", this.getWorkID());//问题流程数据
                //获取当前时间2025-02-01 08:08格式
                problemTZ.SetValByKey("ZhengJuShangChuanShi", DataType.getCurrentDateTime());
                en1906.SetValByKey("ZhengJuShangChuanShi", DataType.getCurrentDateTime());
//                String zhengJuShangChuanJie = en1906.GetValStringByKey("ZhengJuShangChuanJie");
//                String ZhengJuShangChuanShi = en1906.GetValStringByKey("ZhengJuShangChuanShi");
//                if(zhengJuShangChuanJie <ZhengJuShangChuanShi){
//                    problemTZ.SetValByKey("ShiFouAnShiGuanBi", 0);
//                    en1906.SetValByKey("ShiFouAnShiGuanBi", 0);
//                }

                en1906.Update();
            }

            problemTZ.Update();

            return super.SendSuccess();
        } catch (Exception ex) {
            Log.DebugWriteError("F019:" + ex.getMessage());
            return super.SendError();
            // throw new Exception("向其他系统写入待办失败，详细信息："+ex.Message);
        }


    }

    //保存后事件
    public String SaveAfter() {
        try {
            //获取19号流程问题流程数据
            GEEntity en1901 = new GEEntity("ND1901", this.getWorkID());//问题流程数据
            en1901.Retrieve();
            //整个流程都需要更新当前节点处理人，当前节点名称
            ProblemTZ problemTZ = new ProblemTZ();
            problemTZ.Retrieve("WorkIDOf019", en1901.GetValStringByKey("OID"));
            if (this.getHisNode().getNodeID() == 1901) {
                //获取问题台账全部数据
                ProblemTZs problemTZs = new ProblemTZs();
                problemTZs.Retrieve("ProblemID", en1901.GetValStringByKey("ProblemID"));
                //保存后，新建问题台账,先查一下问题台账是否已经存在这个业务单号，如果不存在则新建
                if (problemTZs.size() == 0) {
                    problemTZ.setMyPK(DBAccess.GenerGUID());
                    problemTZ.Copy(en1901);
                    problemTZ.SetValByKey("WorkIDOf019", this.getWorkID());//oid赋值到WorkIDOf019
                    problemTZ.SetValByKey("WTSta", 0); //审批状态
                    problemTZ.SetValByKey("CaoZuoYuan2", "");//措施责任人
                    problemTZ.SetValByKey("RDT", DataType.getCurrentDateTime());//创建时间
                    problemTZ.SetValByKey("SQRQ", DataType.getCurrentDate());//申请日期 为了统计时候需要
                    problemTZ.SetValByKey("NodeName", "创建问题");//当前节点
                    problemTZ.Insert();
                } else {
                    if ("0".equals(problemTZ.GetValStrByKey("WorkIDOf019"))) {
                        problemTZ.Retrieve("ProblemID", en1901.GetValStringByKey("ProblemID"));
                    }

                    String rdt = problemTZ.GetValStringByKey("RDT");
                    String sqrq = problemTZ.GetValStringByKey("SQRQ");
                    //更新台账中已有的台账
                    problemTZ.Copy(en1901);
                    problemTZ.SetValByKey("WTSta", 0); //审批状态
                    problemTZ.SetValByKey("WorkIDOf019", this.getWorkID());//oid赋值到WorkIDOf019
                    problemTZ.SetValByKey("CaoZuoYuan2", "");//措施责任人
                    problemTZ.SetValByKey("RDT", rdt);//创建日期
                    problemTZ.SetValByKey("SQRQ", sqrq);//申请日期
                    problemTZ.SetValByKey("NodeName", "创建问题");//当前节点2
                    problemTZ.SetValByKey("DataCheckSta", 0);
                    problemTZ.Update();
                }
            } else if (this.getHisNode().getNodeID() == 1902) {
                try {
                    GEEntity en1902 = new GEEntity("ND19Rpt", this.getWorkID());
                    en1902.Retrieve();
                    problemTZ.SetValByKey("ZeRenRenT", en1902.GetValStringByKey("ZeRenRenT"));
                    problemTZ.SetValByKey("ZeRenRen", en1902.GetValStringByKey("ZeRenRen"));
                    problemTZ.Update();
                } catch (Exception ex) {
                    return "更新台账失败";
                }
            } else if (this.getHisNode().getNodeID() == 1903) {
                try {
                    GEEntity en1903 = new GEEntity("ND19Rpt", this.getWorkID());
                    en1903.Retrieve();

                    String rdt = problemTZ.GetValStringByKey("RDT");
                    String sqrq = problemTZ.GetValStringByKey("SQRQ");
                    problemTZ.Copy(en1903);
                    problemTZ.SetValByKey("RDT", rdt);//创建日期
                    problemTZ.SetValByKey("SQRQ", sqrq);//申请日期
                    problemTZ.Update();
                } catch (Exception ex) {
                    return "更新台账失败";
                }
            } else if (this.getHisNode().getNodeID() == 1904 || this.getHisNode().getNodeID() == 1905) {

                try {
                    GEEntity en1904 = new GEEntity("ND19Rpt", this.getWorkID());
                    en1904.Retrieve();
                    problemTZ.SetValByKey("WenJianBianHao", en1904.GetValStringByKey("WenJianBianHao"));
                    problemTZ.SetValByKey("WenJianBianHaoT", en1904.GetValStringByKey("WenJianBianHaoT"));
                    problemTZ.SetValByKey("WenJianMingCheng", en1904.GetValStringByKey("WenJianMingCheng"));
                    problemTZ.SetValByKey("FenLeiLuJing", en1904.GetValStringByKey("FenLeiLuJing"));
                    problemTZ.SetValByKey("BanBenHao", en1904.GetValStringByKey("BanBenHao"));
                    problemTZ.SetValByKey("LiuChengZhuangTai", en1904.GetValStringByKey("LiuChengZhuangTai"));
                    problemTZ.Update();
                } catch (Exception ex) {
                    return "更新台账失败";
                }
            } else if (this.getHisNode().getNodeID() == 1906) {
                try {
                    GEEntity en1906 = new GEEntity("ND19Rpt", this.getWorkID());
                    en1906.Retrieve();
                    problemTZ.SetValByKey("GenBenYuanYinJieGuo", en1906.GetValStringByKey("GenBenYuanYinJieGuo")); //根本原因结果
                    problemTZ.Update();
                } catch (Exception ex) {
                    return "更新台账失败";
                }
            } else if (this.getHisNode().getNodeID() == 1907) {
                try {
                    GEEntity en1907 = new GEEntity("ND19Rpt", this.getWorkID());
                    en1907.Retrieve();
                    problemTZ.SetValByKey("WenJianBianHao", en1907.GetValStringByKey("WenJianBianHao"));
                    problemTZ.SetValByKey("WenJianBianHaoT", en1907.GetValStringByKey("WenJianBianHaoT"));
                    problemTZ.SetValByKey("WenJianMingCheng", en1907.GetValStringByKey("WenJianMingCheng"));
                    problemTZ.SetValByKey("FenLeiLuJing", en1907.GetValStringByKey("FenLeiLuJing"));
                    problemTZ.SetValByKey("BanBenHao", en1907.GetValStringByKey("BanBenHao"));
                    problemTZ.SetValByKey("LiuChengZhuangTai", en1907.GetValStringByKey("LiuChengZhuangTai"));
                    problemTZ.SetValByKey("ShiFouJiWeiYiCiZheng", en1907.GetValStringByKey("ShiFouJiWeiYiCiZheng")); //是否记为一次整改合格数
                    problemTZ.Update();
                } catch (Exception ex) {
                    return "更新台账失败";
                }
            } else if (this.getHisNode().getNodeID() == 1908) {
                try {
                    GEEntity en1908 = new GEEntity("ND19Rpt", this.getWorkID());
                    en1908.Retrieve();
                    problemTZ.SetValByKey("ShiFouAnShiGuanBi", en1908.GetValStringByKey("ShiFouAnShiGuanBi"));
                    problemTZ.SetValByKey("WTSta", 2);
                    problemTZ.Update();
                } catch (Exception ex) {
                    return "更新台账失败";
                }

            }
        } catch (Exception ex) {
            //保存失败
            return ex.getMessage();
        }
        return "";
    }

    /**
     * 保存前
     *
     * @return
     */
//	@Override
//下·


    /**
     * 删除后
     *
     * @return
     */
    @Override
    public String AfterFlowDel() {
        return null;
    }

    /**
     * 删除前
     *
     * @return
     */
    @Override
    public String BeforeFlowDel() {
        return null;
    }

    /**
     * 结束后
     *
     * @return
     */
    @Override
    public String FlowOverAfter() throws Exception {


        return "";
    }

    /**
     * 撤销后
     *
     * @return
     */
    @Override
    public String UndoneAfter() throws Exception {

            GEEntity en1901 = new GEEntity("ND1902", this.getWorkID());//问题流程数据
            //整个流程都需要更新当前节点处理人，当前节点名称
            ProblemTZ problemTZ = new ProblemTZ();
            problemTZ.Retrieve("WorkIDOf019", en1901.GetValStringByKey("OID"));
            DataTable dtGWF = DBAccess.RunSQLReturnTable("SELECT WorkID,FK_Node,NodeName,TodoEmps FROM WF_GenerWorkFlow WHERE WorkID=" + this.getWorkID());
            problemTZ.SetValByKey("NodeName", this.HisGenerWorkFlow.getNodeName());//当前节点
            problemTZ.SetValByKey("FlowEndNode", this.HisGenerWorkFlow.getNodeID());//当前节点编号
            //把获取当前处理人处理一下，只需要名字
            String todoEmpsValue = dtGWF.Rows.get(0).getValue("TodoEmps").toString();
            String nodeWhoValue = todoEmpsValue; // 默认值
            String[] partsBySemicolon = todoEmpsValue.split(";");
            if (partsBySemicolon.length > 0) {
                String firstPart = partsBySemicolon[0];
                String[] partsByComma = firstPart.split(",");
                if (partsByComma.length > 1) {
                    // 取逗号后的名字
                    nodeWhoValue = partsByComma[1];
                } else {
                    // 如果没有逗号，可能整个firstPart就是名字？
                    nodeWhoValue = firstPart;
                }
            }
            if (this.getHisNode().getNodeID() == 1902) {
                //如果在第一个节点上撤销回来，需要把ND19SendEmail表中当前数据删掉
                ND19SendEmail nd19SendEmail = new ND19SendEmail();
                //删除
                nd19SendEmail.Delete("WorkID", en1901.GetValStringByKey("OID"));
            }
//            else if (this.getHisNode().getNodeID()==1902) {
//                problemTZ.SetValByKey("JiuZheng", "");//纠正
//                problemTZ.SetValByKey("JiHuaWanChengRiQi", "");//计划完成时间
//                problemTZ.SetValByKey("GenBenYuanYinJieGuo", "");//根本原因结果
//                problemTZ.SetValByKey("JiuZhengCuoShiYuFang", "");//纠正措施
//                problemTZ.SetValByKey("JiHuaWanChengShiJian", "");//计划完成时间
//                problemTZ.SetValByKey("ShiFouHengZhan", -1);//是否横展
//                problemTZ.SetValByKey("JiHuaWanChengRiQi2", "");//横展完成日期
//                problemTZ.SetValByKey("WenTiHengZhan", "");//横展内容说明
//                problemTZ.SetValByKey("WenJianBianHao", "");//文件编号
//                problemTZ.SetValByKey("WenJianBianHaoT", "");//文件编号T
//                problemTZ.SetValByKey("WenJianMingCheng", "");//文件名称
//                problemTZ.SetValByKey("FenLeiLuJing", "");//分类路径
//                problemTZ.SetValByKey("BanBenHao", "");//版本号
//                problemTZ.SetValByKey("LiuChengZhuangTai", "");//文件审批状态
//                problemTZ.SetValByKey("FiveWhy", "");//5WHY
//            }
        problemTZ.SetValByKey("NodeWho", nodeWhoValue);//获取当前处理人
            problemTZ.Update();


        return super.UndoneAfter();
    }

    /**
     * 退回后
     *
     * @return
     */
    @Override
    public String ReturnAfter() throws Exception {
        GEEntity en1901 = new GEEntity("ND1901", this.getWorkID());//问题流程数据
        //整个流程都需要更新当前节点处理人，当前节点名称
        ProblemTZ problemTZ = new ProblemTZ();
        problemTZ.Retrieve("WorkIDOf019", en1901.GetValStringByKey("OID"));
        DataTable dtGWF = DBAccess.RunSQLReturnTable("SELECT WorkID,FK_Node,NodeName,TodoEmps FROM WF_GenerWorkFlow WHERE WorkID=" + this.getWorkID());
        problemTZ.SetValByKey("NodeName", this.HisGenerWorkFlow.getNodeName());//当前节点
        problemTZ.SetValByKey("FlowEndNode", this.HisGenerWorkFlow.getNodeID());//当前节点编号
        //把获取当前处理人处理一下，只需要名字
        String todoEmpsValue = dtGWF.Rows.get(0).getValue("TodoEmps").toString();
        String nodeWhoValue = todoEmpsValue; // 默认值
        String[] partsBySemicolon = todoEmpsValue.split(";");
        if (partsBySemicolon.length > 0) {
            String firstPart = partsBySemicolon[0];
            String[] partsByComma = firstPart.split(",");
            if (partsByComma.length > 1) {
                // 取逗号后的名字
                nodeWhoValue = partsByComma[1];
            } else {
                // 如果没有逗号，可能整个firstPart就是名字？
                nodeWhoValue = firstPart;
            }
        }
        //如果退回到第一个节点，需要把ND19SendEmail表中当前数据删掉，防止退回的超时提醒再次提醒
        if (this.HisGenerWorkFlow.getNodeID() == 1901) {
            ND19SendEmail nd19SendEmail = new ND19SendEmail();
            nd19SendEmail.Delete("WorkID", en1901.GetValStringByKey("OID"));
        }
        problemTZ.SetValByKey("NodeWho", nodeWhoValue);//获取当前处理人
        //协调员评审只要退回，是否记为一次整改合格数就是“否”
        if (this.getHisNode().getNodeID() == 1907) {
            try {
                GEEntity en1907 = new GEEntity("ND1907", this.getWorkID());//问题流程数据
                problemTZ.SetValByKey("ShiFouJiWeiYiCiZheng", 0);
                en1907.SetValByKey("ShiFouJiWeiYiCiZheng", 0);
                en1907.Update();
            } catch (Exception ex) {
                return "更新台账失败";
            }
        }
        problemTZ.Update();


        //退回发送邮件提醒
        String subject;//邮件主题
        String bodyMessage = "";//邮件内容
        String startTime = "";//会议开始时间和日历有关
        String endTime = "";//会议结束时间和日历有关
        String location = "";//会议地点和日历有关
        List<String> emailTolist = new ArrayList<>();//邮件接收人
        subject = "QMS系统待办-" + this.HisGenerWorkFlow.getNodeName();

        bodyMessage = "<p>您在QMS系统中有一条退回" + this.HisGenerWorkFlow.getNodeName() + "的待办</p>"
                + "<ol>"
                + "<li>问题描述：" + en1901.GetValStringByKey("WenTiMiaoShu") + "</li>"
                + "<li>问题分析截至日期：" + en1901.GetValStringByKey("WenTiFenXiJieZhiRiQi") + "</li>"
                + "<li>证据上传截止日期：" + en1901.GetValStringByKey("ZhengJuShangChuanJie") + "</li>"
                + "<li>如有疑问请与问题跟进负责人：" + en1901.GetValStringByKey("WenTiGenJinFuZeRenT") + "联系</li>"
                + "</ol>";
        startTime = DataType.getCurrentDateTimess();//当前时间
        endTime = DataType.getCurrentDateTimess();//当前时间
        location = "";//地点
        String toempstr = DataType.IsNullOrEmpty(this.getJumpToEmps()) ? this.HisGenerWorkFlow.getTodoEmps() : this.getJumpToEmps();//接收人
        String[] todoemps = toempstr.split(";");
        for (String empNoName : todoemps) {
            String[] emps = empNoName.split(",");
            Emp emp = new Emp(emps[0]);
            emp.Retrieve();
            emailTolist.add(emp.getEmail());//FS-QMS@fulscience.com
            String ssoUlr = SignUtill.getSSOUrl(SystemConfig.getHostURL(), "MyView", "", emps[0], String.valueOf(this.getWorkID()), "0", String.valueOf(this.HisGenerWorkFlow.getNodeID()), "");
            bodyMessage += "\n\n+<a href='" + ssoUlr + "'>点击跳转</a >";
            //发送OutLOOK邮件
            sendMail(subject, bodyMessage, location, startTime, endTime, emailTolist);
        }


        return super.ReturnAfter();
    }

    /**
     * 结束前
     *
     * @return
     */
    @Override
    public String FlowOverBefore() {
        return null;
    }

    // 重写事件，完成业务逻辑.
}
