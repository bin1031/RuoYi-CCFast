package bp.App.Qms.event;

import bp.App.Qms.SignUtill;
import bp.App.Qms.email.EmailTemplate;
import bp.da.*;
import bp.port.Emp;
import bp.sys.*;
import bp.wf.Dev2Interface;
import bp.wf.GenerWorkFlow;
import bp.wf.template.FrmNode;
import bp.wf.template.FrmNodeAttr;

import java.util.stream.Collectors;

public class QMSEvent extends BuessUnitBase {

    @Override
    public String getTitle() {
        return "QMS业务单元";
    }

    @Override
    public String DoIt() throws Exception {
        try {

            switch (this.EventID) {
                case EventListFrm.SaveAfter://保存成功后
                    sendEmail();
                    break;
            }
            return "";
        } catch (Exception ex) {
            throw ex;
        }
    }

    /**
     * 发送初次提醒邮件
     * @throws Exception
     */
    public void sendEmail() throws Exception {

        String workid = (String) this.HisEn.getRow().get("WorkID");
        long intWorkid = Long.parseLong(workid);
        GenerWorkFlow generWorkFlow = new GenerWorkFlow(intWorkid);

        FrmNode frmNode = new FrmNode();
        frmNode.Retrieve(FrmNodeAttr.FK_Node, generWorkFlow.getNodeID());

        MapDtl mapDtl = new MapDtl();
        mapDtl.Retrieve(MapDtlAttr.FK_MapData, frmNode.getFrmID());

        String tableName = mapDtl.getPTable();
        if (DataType.IsNullOrEmpty(tableName)) {
            return;
        }

        //先获取从表负责人列表
        String sql = "SELECT * FROM  " + tableName + "  where RefPK='" + this.WorkID + "'";
        DataTable dt = DBAccess.RunSQLReturnTable(sql);
        String finalString = dt.Rows.stream()
                .map(dr -> dr.getValue("BMFZRBH").toString()) // 提取每一行的第0列值
                .collect(Collectors.joining(","));
        //执行会签代办
        //Dev2Interface.Node_HuiQian_AddEmps(Long.parseLong(workid), "HuiQian", finalString);
        for (DataRow dr : dt.Rows) {

            //部门负责人
            String BMFZRBH = (String) dr.getValue("BMFZRBH");

            String ssoUlr= SignUtill.getSSOUrl("http://localhost:3000","todoList","",BMFZRBH,"","","","");

            //是否已发送初次提醒邮件
            Integer SFYFSCCYJ = (Integer) dr.getValue("SFYFSCCYJ");

            //计划完成时间
            String JiHuaWanChengShiJian = (String) dr.getValue("JiHuaWanChengShiJian");

            if (SFYFSCCYJ == 0) {
                Emp emp = new Emp(BMFZRBH);
                String subject = String.format(EmailTemplate.subject, "措施处理");
                String bodyMessage = String.format(EmailTemplate.D3Body, JiHuaWanChengShiJian,ssoUlr);

                Dev2Interface.Port_SendOutLook(subject,bodyMessage,"","","",emp.getEmail(),DBAccess.GenerGUID());

                //状态值@0=不涉及@1=进行中@2=延时@3=已完成
                String updateSql = "UPDATE " + tableName + " set SFYFSCCYJ=1,GZCLZT=1 WHERE OID='" + generWorkFlow.getFID() + "'";
                DBAccess.RunSQL(updateSql);
            }
        }
    }
}
