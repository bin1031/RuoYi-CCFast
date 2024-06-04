package bp.App.Event;
import bp.sys.*;
import bp.wf.GenerWorkFlow;
import bp.wf.data.GERpt;
import bp.wf.data.GERptAttr;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

public class GKSJZJEvent extends bp.sys.base.EventBase{
    public GKSJZJEvent() throws Exception{
        this.setTitle("数据质检事件");
    }

    @Override
    public void Do() {
        switch(this.getEventSource())
        {
            case EventListNode.SendSuccess://发送成功后
                DoEventBase();
                break;
            case EventListNode.UndoneAfter://撤销发送之后
                break;
            case EventListNode.SendWhen://发送前
                break;
            case EventListNode.ReturnAfter://退回后
                break;
            case EventListFlow.FlowOverAfter://流程结束后
                break;
        }
    }

    /**
     * 事件
     */
    public void DoEventBase(){
        try{
            GenerWorkFlow gwf=new GenerWorkFlow(this.getWorkID());
            switch (gwf.getFlowNo()) {
                case "001":
                    Cg_Checked(gwf);
                    break;
                case "003":
                    Kg_Checked(gwf);
                    break;
            }
        }
        catch (Exception ex){

        }
    }

    /**
     * 村规数据质检
     */
    public void Cg_Checked(GenerWorkFlow gwf){
        List<String> fileList=new ArrayList<>();
        List<String> fileNameList=new ArrayList<>();
        try {
            GERpt rpt = new GERpt("ND1Rpt");
            rpt.Retrieve(GERptAttr.OID,gwf.getWorkID());

            FrmAttachmentDBs dbs=new FrmAttachmentDBs();
            dbs.Retrieve(FrmAttachmentDBAttr.RefPKVal,gwf.getWorkID());
            for (FrmAttachmentDB frmAttachmentDB: dbs.ToJavaList()){
                fileList.add(frmAttachmentDB.getFileFullName());
                fileNameList.add(frmAttachmentDB.getFileName());
            }

            HashMap<String,Object> hashMap=new HashMap<>();
            //行政区代码
            hashMap.put("XZQDM",rpt.GetValByKey("SZSX"));
            //行政区名称
            hashMap.put("XZQMC",rpt.GetValByKey("SZSXT"));
            //方案名称
            hashMap.put("FAMC",rpt.GetValByKey("FAMC"));
            //备案号
            hashMap.put("BAH",rpt.GetValByKey("BillNo"));
            //申请单位
            hashMap.put("SQDW",rpt.GetValByKey("SQDept"));
            //经办人
            hashMap.put("JBR",rpt.GetValByKey("JBR"));
            //入库类型
            SysEnums enums=new SysEnums();
            enums.Retrieve(SysEnumAttr.EnumKey,"RKLX");
            for (SysEnum sysEnum:enums.ToJavaList()){
                if(sysEnum.getIntKey()==Integer.parseInt(rpt.GetValByKey("RKLX").toString()))
                    hashMap.put("BALX",sysEnum.getLab());
            }
            //编制主体
            hashMap.put("BZZT",rpt.GetValByKey("ZZBZZT"));
            //编制单位
            hashMap.put("BZJSDW",rpt.GetValByKey("BZJSDW"));
            hashMap.put("PFSJ",rpt.GetValByKey("PFSJ"));

            //耕地指标
            HashMap<String,Object> gdzb=new HashMap<>();
            gdzb.put("XZZB",rpt.GetValByKey("GDBYLXZZB"));
            gdzb.put("GHZB",rpt.GetValByKey("GDBYLGHZB"));
            //林地指标
            HashMap<String,Object> ldzb=new HashMap<>();
            ldzb.put("XZZB",rpt.GetValByKey("LDBYLXZZB"));
            ldzb.put("GHZB",rpt.GetValByKey("LDBYLGHZB"));

            //规划指标
            HashMap<String,Object> ghzb=new HashMap<>();
            ghzb.put("GDBYL",gdzb);
            ghzb.put("LDBYL",ldzb);

            hashMap.put("GHZB",ghzb);

            //入库成果类型
            enums=new SysEnums();
            enums.Retrieve(SysEnumAttr.EnumKey,"RKCGLX");
            for (SysEnum sysEnum:enums.ToJavaList()){
                if(sysEnum.getIntKey()==Integer.parseInt(rpt.GetValByKey("RKCGLX").toString()))
                    hashMap.put("RKCGLX",sysEnum.getLab());
            }
            //附件类型（base64/file）
            hashMap.put("DATATYPE","base64");
            //所处阶段
            hashMap.put("PERIOD",3);
            //附件列表
            hashMap.put("FileList",fileList);
            //附件名称列表
            hashMap.put("FILENAMELIST",fileNameList);

            //规划分类标准
            hashMap.put("GHYDFLBZ","");
        }
        catch (Exception ex){

        }
    }
    /**
     * 控规数据质检
     */
    public void Kg_Checked(GenerWorkFlow gwf){
        List<String> fileList=new ArrayList<>();
        List<String> fileNameList=new ArrayList<>();
        try {
            GERpt rpt = new GERpt("ND3Rpt");
            rpt.Retrieve(GERptAttr.OID,gwf.getWorkID());

            FrmAttachmentDBs dbs=new FrmAttachmentDBs();
            dbs.Retrieve(FrmAttachmentDBAttr.RefPKVal,gwf.getWorkID());
            for (FrmAttachmentDB frmAttachmentDB: dbs.ToJavaList()){
                fileList.add(frmAttachmentDB.getFileFullName());
                fileNameList.add(frmAttachmentDB.getFileName());
            }

            HashMap<String,Object> hashMap=new HashMap<>();
            //行政区代码
            hashMap.put("XZQDM",rpt.GetValByKey("SQL_SX"));
            //行政区名称
            hashMap.put("XZQMC",rpt.GetValByKey("SQL_SXT"));
            //方案名称
            hashMap.put("FAMC",rpt.GetValByKey("GHFAMC"));
            //备案号
            hashMap.put("BAH",rpt.GetValByKey("BillNo"));
            //申请单位
            hashMap.put("SQDW",rpt.GetValByKey("SQDW"));
            //经办人
            hashMap.put("JBR",rpt.GetValByKey("JBR"));
            //编制主体
            hashMap.put("BZZT",rpt.GetValByKey("ZZBZZT"));
            //编制单位
            hashMap.put("BZJSDW",rpt.GetValByKey("BZJSDW"));
            //批复单位
            hashMap.put("PFDW",rpt.GetValByKey("PFDW"));
            //批文号
            hashMap.put("PWH",rpt.GetValByKey("PWH"));
            //批复时间
            hashMap.put("PFSJ",rpt.GetValByKey("PFSJ"));
            //入库类型
            SysEnums enums=new SysEnums();
            enums.Retrieve(SysEnumAttr.EnumKey,"KGRKLX");
            for (SysEnum sysEnum:enums.ToJavaList()){
                if(sysEnum.getIntKey()==Integer.parseInt(rpt.GetValByKey("KGRKLX").toString()))
                    hashMap.put("BALX",sysEnum.getLab());
            }
            //所在片区
            hashMap.put("SZPQ",rpt.GetValByKey("SZPQT"));
            //是否批复成片开发方案
            enums=new SysEnums();
            enums.Retrieve(SysEnumAttr.EnumKey,"SFSJCPKF");
            for (SysEnum sysEnum:enums.ToJavaList()){
                if(sysEnum.getIntKey()==Integer.parseInt(rpt.GetValByKey("SFSJCPKF").toString()))
                    hashMap.put("SFPFCPKFFA",sysEnum.getLab());
            }
            //规划分类标准
            enums=new SysEnums();
            enums.Retrieve(SysEnumAttr.EnumKey,"GHFLBZ");
            for (SysEnum sysEnum:enums.ToJavaList()){
                if(sysEnum.getIntKey()==Integer.parseInt(rpt.GetValByKey("GHFLBZ").toString()))
                    hashMap.put("GHYDFLBZ",sysEnum.getLab());
            }
            //附件类型（base64/file）
            hashMap.put("DATATYPE","base64");
            //所处阶段
            hashMap.put("PERIOD",3);
            //附件列表
            hashMap.put("FileList",fileList);
            //附件名称列表
            hashMap.put("FILENAMELIST",fileNameList);
        }
        catch (Exception ex){

        }
    }
}
