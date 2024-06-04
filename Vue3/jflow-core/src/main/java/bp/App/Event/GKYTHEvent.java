package bp.App.Event;

import bp.sys.*;
import bp.tools.HttpClientUtil;
import bp.wf.GenerWorkFlow;
import bp.wf.data.GERpt;
import bp.wf.data.GERptAttr;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class GKYTHEvent extends bp.sys.base.EventBase{
    public GKYTHEvent() throws Exception{
        this.setTitle("一体化数据推送事件");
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
     * 获取一体化平台token
     * @return
     */
    public String getYTHToken(){
        try{
            //测试路径
            String url="http://172.25.116.26:9009/kgsp/getToken/accept";
            String data=bp.tools.HttpClientUtil.doPost(url,new HashMap<>(),"operateType","accept");
            JSONObject jsonObject= JSON.parseObject(data);
            String token=jsonObject.getString("data");
            return token;
        }catch (Exception ex){
            return "";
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
                    Cg_DataPost(gwf);
                    break;
                case "003":
                    Kg_DataPost(gwf);
                    break;
            }
        }
        catch (Exception ex){

        }
    }
    /**
     * 村规数据推送
     */
    public void Cg_DataPost(GenerWorkFlow gwf){
        String token=getYTHToken();
        List<HashMap<String,Object>> fileList=new ArrayList<>();
        try {
            GERpt rpt = new GERpt("ND1Rpt");
            rpt.Retrieve(GERptAttr.OID,gwf.getWorkID());

            FrmAttachments frmAttachments=new FrmAttachments();
            frmAttachments.Retrieve(FrmAttachmentAttr.FK_MapData,"ND"+gwf.getNodeID());

            FrmAttachmentDBs dbs=new FrmAttachmentDBs();
            dbs.Retrieve(FrmAttachmentDBAttr.RefPKVal,gwf.getWorkID());
            for (FrmAttachmentDB frmAttachmentDB: dbs.ToJavaList()){
                HashMap<String,Object> athFile=new HashMap<>();
                //附件名称
                athFile.put("fileName",frmAttachmentDB.getFileName());
                //附件下载路径
                athFile.put("filePath",frmAttachmentDB.getFilePathName());
                //附件大小
                athFile.put("fileSize",frmAttachmentDB.getFileSize());
                //附件格式
                athFile.put("fileFormat",frmAttachmentDB.getFileExts());

                //附件处理
                for (FrmAttachment frmAth: frmAttachments.ToJavaList()){
                    if(frmAth.getNoOfObj().equals("AthZJBG")){
                        //id
                        athFile.put("subDirId",frmAttachmentDB.getMyNote());
                        //目录id
                        athFile.put("dirId",frmAth.getMyPK());
                        //目录名称
                        athFile.put("dirName",frmAth.getName());
                        //机器质检结论
                        athFile.put("jqzjyj","机器质检结论");
                        //机器质检时间
                        athFile.put("jqzjsj",frmAttachmentDB.getRDT());
                        break;
                    }
                    else if(frmAth.getFrmID().equals(frmAttachmentDB.getFKFrmAttachment())){
                        //目录id
                        athFile.put("dirId",frmAth.getMyPK());
                        //目录名称
                        athFile.put("dirName",frmAth.getName());
                        break;
                    }
                }
                //创建时间
                athFile.put("createTime",frmAttachmentDB.getFileName());
                //创建人
                athFile.put("createBy",frmAttachmentDB.getFileName());
                //附件key
                athFile.put("fieldKey",frmAttachmentDB.getFileName());
                fileList.add(athFile);
            }

            HashMap<String,Object> jsonData=new HashMap<>();
            //备案类型
            SysEnums enums=new SysEnums();
            enums.Retrieve(SysEnumAttr.EnumKey,"RKLX");
            for (SysEnum sysEnum:enums.ToJavaList()){
                if(sysEnum.getIntKey()==Integer.parseInt(rpt.GetValByKey("RKLX").toString()))
                    jsonData.put("balx",sysEnum.getLab());
            }
            //所在市县
            jsonData.put("szsx",rpt.GetValByKey("SZSX"));
            //所在乡镇
            jsonData.put("szxz",rpt.GetValByKey("SZXZT"));
            //方案名称
            jsonData.put("famc",rpt.GetValByKey("FAMC"));
            //行政村名称
            jsonData.put("xzcmc",rpt.GetValByKey("XZCMCT"));
            //村级行政区代码
            jsonData.put("cjxzqdm",rpt.GetValByKey("CJXZCDM"));
            //编制主体
            jsonData.put("zzbzzt",rpt.GetValByKey("ZZBZZT"));
            //编制单位
            jsonData.put("bzjsdw",rpt.GetValByKey("BZJSDW"));
            //批复文件
            jsonData.put("pfwj",rpt.GetValByKey("PFWJ"));
            //批复单位
            jsonData.put("pfdw",rpt.GetValByKey("PFDW"));
            //批复文件时间
            jsonData.put("pfsj",rpt.GetValByKey("PFSJ"));
            //批文号
            jsonData.put("pwh",rpt.GetValByKey("PWH"));
            //经办人
            jsonData.put("jbr",rpt.GetValByKey("JBR"));
            //联系电话
            jsonData.put("lxdh",rpt.GetValByKey("LXDH"));
            //电子邮箱
            jsonData.put("dzyx",rpt.GetValByKey("DZYX"));
            //申请单位
            jsonData.put("sqdw",rpt.GetValByKey("SQDept"));
            //耕地现状数据
            jsonData.put("gdxzsj",rpt.GetValByKey("GDBYLXZZB"));
            //耕地规划数据
            jsonData.put("gdghzb",rpt.GetValByKey("GDBYLGHZB"));
            //林地现状数据
            jsonData.put("ldxzsj",rpt.GetValByKey("LDBYLXZZB"));
            //林地规划数据
            jsonData.put("ldghzb",rpt.GetValByKey("LDBYLGHZB"));
            //建设用地现状数据
            jsonData.put("jsydxzsj",rpt.GetValByKey("JSYDZGMXZZB"));
            //建设用地规划指标
            jsonData.put("jsydghzb",rpt.GetValByKey("JSYDZGMGHZB"));
            //项目概况
            jsonData.put("xmgk",rpt.GetValByKey("XMGK"));
            //数据坐标系
            enums=new SysEnums();
            enums.Retrieve(SysEnumAttr.EnumKey,"SJZBX");
            for (SysEnum sysEnum:enums.ToJavaList()){
                if(sysEnum.getIntKey()==Integer.parseInt(rpt.GetValByKey("SJZBX").toString()))
                    jsonData.put("sjzbx",sysEnum.getLab());
            }

            //村庄名录
            jsonData.put("czml",rpt.GetValByKey("SQL_CZMLT"));

            //processInfo
            HashMap<String,Object> hashMap=new HashMap<>();
            //表单数据
            hashMap.put("jsonData",jsonData);
            //附件列表
            hashMap.put("fileInfoList",fileList);

            //推送的整体数据
            HashMap<String,Object> map=new HashMap<>();
            map.put("type","CZ");
            map.put("operateType","accept");
            map.put("bah",rpt.GetValByKey("BillNo"));
            map.put("processInfo",hashMap);

            Map<String,String> headerMap=new HashMap<>();
            headerMap.put("token",token);

            String data= HttpClientUtil.doPost("",map.toString(),headerMap);
            JSONObject jd=JSONObject.parseObject(data);
            if(Boolean.parseBoolean(jd.get("success").toString())){
                //执行成功
            }
            else{
                //执行失败
            }
        }
        catch (Exception ex){

        }
    }
    /**
     * 控规数据推送
     */
    public void Kg_DataPost(GenerWorkFlow gwf){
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
