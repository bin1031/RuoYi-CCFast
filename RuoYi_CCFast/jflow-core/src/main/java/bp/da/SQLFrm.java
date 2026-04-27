package bp.da;

import bp.difference.SystemConfig;
import bp.sys.CCBPMRunModel;
import bp.web.WebUser;
import bp.wf.Node;
import bp.wf.NodeFormType;
import bp.wf.template.FrmNode;
import bp.wf.template.FrmNodes;

import java.util.Hashtable;

public class SQLFrm {
    public SQLFrm() { }

    public static Paras Gener_Frm(String mark, Hashtable ht ) throws Exception {
        Paras paras = new Paras();
        String key = null;
        if (ht != null && ht.containsKey("Key") == true)
            key = ht.get("Key").toString();
        String dbStr = SystemConfig.getAppCenterDBVarStr();
        //节点编号。
        if (mark.equals("Frm_NodeFrmList") == true)
        {
            if (SystemConfig.isMySQLFamily(SystemConfig.getAppCenterDBType()) || SystemConfig.getAppCenterDBType() == DBType.MSSQL)
            {
                paras.SQL = "SELECT CONCAT('ND',NodeID) as No, Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("FK_Flow", ht.get("FK_Flow"));
                return paras;
            }
            else if (SystemConfig.getAppCenterDBType() == DBType.Oracle)
            {
                paras.SQL = "SELECT 'ND' || NodeID as No, Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("FK_Flow", ht.get("FK_Flow"));
                return paras;
            }
            paras.SQL = "SELECT  CONCAT('ND',NodeID) as No, Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow";
            paras.Add("FK_Flow", ht.get("FK_Flow"));
            return paras; }

        //表单列表
        if (mark.equals("Frm_FrmList") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData ";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo= " + dbStr + "OrgNo ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //表单树
        if (mark.equals("Frm_FrmTree") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No, Name, ParentNo FROM Sys_FormTree  ";
                return paras;
            }
            paras.SQL = "SELECT No, Name,ParentNo FROM Sys_FormTree WHERE OrgNo= " + dbStr + "OrgNo ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //表单实体
        if (mark.equals("Frm_FrmEntityNoName") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=5";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE  EntityType=5 AND OrgNo= " + dbStr + "OrgNo ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //绑定表单列表
        if (mark.equals("Frm_BindFrmList") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE (EntityType=1 or EntityType=2 or EntityType=0) AND No NOT IN(Select No From Sys_MapDtl)";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo=" + dbStr + "OrgNo AND  (EntityType=0 or EntityType=1 or EntityType=2) AND No NOT IN(Select No From Sys_MapDtl)";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //单据表单列表
        if (mark.equals("Frm_FrmListOfDictBill") == true)
        {
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1 OR EntityType=5";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo=" + dbStr + "OrgNo  AND (EntityType=1 OR EntityType=5) ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;}
        //单据引用列表
        if (mark.equals("Frm_FrmListOfBill") == true) {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single){
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo=" + dbStr + "OrgNo AND EntityType=1  ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //根据EntityType表单列表
        if (mark.equals("Frm_FrmListByEntityType") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType IN (0,1)";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType IN (0,1) AND OrgNo=" + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        if (mark.equals("Frm_FrmListAskFrm") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=4";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType =4 AND OrgNo=" + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //单据引用列表
        if (mark.equals("Frm_FrmListOfBill") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1";
                return paras;
            }
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE OrgNo=" + dbStr + "OrgNo AND EntityType=1  ";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //实体列表
        if (mark.equals("Frm_FrmDictList") == true)
        {
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=2 OR EntityType=5";
            return paras;
        }
        //单据表单列表
        if (mark.equals("Frm_FrmListBill") == true)
        {
            paras.SQL = "SELECT No,Name,FK_FormTree AS GroupNo FROM Sys_MapData WHERE EntityType=1";
            return paras;
        }
        //数值类型的字段
        if (mark.equals("Frm_MapAttrNumberFields") == true)
        {
            if (SystemConfig.getAppCenterDBType() == DBType.Oracle)
            {
                paras.SQL = "SELECT KeyOfEn as No, KeyOfEn || ' ' || Name AS Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Doc AND UIContralType=0 AND MyDataType IN (2,3,5,8)  AND KeyOfEn NOT IN ('OID','FID')";
                paras.Add("Doc", ht.get("Doc"));
                return paras;
            }
            paras.SQL = "SELECT KeyOfEn as No, CONCAT(CONCAT(KeyOfEn, ' '), Name)  Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Doc AND UIContralType=0 AND MyDataType IN (2,3,5,8)  AND KeyOfEn NOT IN ('OID','FID')";
            paras.Add("Doc", ht.get("Doc"));
            return paras;
        }
        //选择字段
        if (mark.equals("Frm_MapAttrDTFields") == true)
        {
            if (SystemConfig.getAppCenterDBType() == DBType.Oracle)
            {
                paras.SQL = "SELECT KeyOfEn as No,  KeyOfEn || ' ' || Name AS  Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Doc AND UIContralType=0 AND MyDataType IN (6,7)  AND KeyOfEn NOT IN ('OID','FID')";
                paras.Add("Doc", ht.get("Doc"));
                return paras;
            }
            paras.SQL = "SELECT KeyOfEn as No, CONCAT(CONCAT(KeyOfEn, ' '), Name)  Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Doc AND UIContralType=0 AND MyDataType IN (6,7)  AND KeyOfEn NOT IN ('OID','FID')";
            paras.Add("Doc", ht.get("Doc"));
            return paras;
        }
        //表单字段
        if (mark.equals("Frm_FrmFields") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "FrmID AND UIVisible=1 ORDER BY GroupID, Idx";
            paras.Add("FrmID", ht.get("FrmID"));
            return paras;
        }
        if (mark.equals("Frm_BillOrEnFields") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name, GroupID as GroupNo FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key   AND UIVisible = 1 ORDER BY GroupID, Idx";
            paras.Add("Key", key);
            return paras;
        }
        //表单分组
        if (mark.equals("Frm_FrmGroups") == true)
        {
            paras.SQL = "SELECT OID as No, Lab as Name  FROM Sys_GroupField WHERE FrmID=" + dbStr + "Key ORDER BY OID, Idx";
            paras.Add("Key", key);
            return paras;
        }
        //字段列表
        if (mark.equals("Frm_MapAttrs") == true)
        {
            if (SystemConfig.getAppCenterDBType() == DBType.Oracle)
            {
                paras.SQL = "SELECT MyPK as No, MyPK || ' ' || Name as Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND KeyOfEn NOT IN ('OID','FID','AtPara')";
                paras.Add("Key", key);
                return paras;
            }
            paras.SQL = "SELECT MyPK as No, CONCAT(MyPK,' ',Name) as Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND KeyOfEn NOT IN ('OID','FID','AtPara')";
            paras.Add("Key", key);
            return paras;
        }
        //检查字段
        if (mark.equals("Frm_CheckField") == true)
        {
            paras.SQL = "SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE UIContralType=14 AND FK_MapData=" + dbStr + "FK_Frm";
            paras.Add("FK_Frm", ht.get("FK_Frm"));
            return paras;
        }
        //字段分组
        if (mark.equals("Frm_GroupField") == true)
        {
            paras.SQL = "SELECT OID as No, Lab as Name  FROM Sys_GroupField WHERE FrmID=" + dbStr + "Key ORDER BY Idx ";
            paras.Add("Key", key);
            return paras;
        }
        //字段
        if (mark.equals("Frm_Fields") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name, GroupID as GroupNo FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key  AND KeyOfEn NOT IN('OID','Title','StarterName','Starter','FK_Dept','OrgNo','RDT','BillState','BillNo','AtPara','FID')  AND UIVisible = 1 ORDER BY GroupID, Idx";
            paras.Add("Key", key);
            return paras;
        }

        if (mark.equals("Frm_FrmSlnFields") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name, GroupID as GroupNo FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND UIVisible = 1 ORDER BY GroupID, Idx";
            paras.Add("Key", key);
            return paras;
        }

        //表单字段
        if (mark.equals("Frm_FrmFields_M") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key  AND KeyOfEn NOT IN ('OID','Title','StarterName','Starter','FK_Dept','OrgNo','RDT','BillState','BillNo','AtPara','FID')  AND UIVisible=1 ORDER BY GroupID, Idx ";
            paras.Add("Key", key);
            return paras;
        }
        //单据分组
        if (mark.equals("Frm_DictGroups_M") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key  AND UIVisible=1 ORDER BY GroupID, Idx ";
            paras.Add("Key", key);
            return paras;
        }

        //日期查询GPE_DTSearchWay
        if (mark.equals("Frm_GpeDTSearchWay") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr  WHERE FK_MapData =" + dbStr + "Key AND UIVisible = 1 AND (MyDataType = 6 or MyDataType = 7)  AND UIContralType = 0 ";
            paras.Add("Key", key);
            return paras;
        }

        if (mark.equals("Frm_DBListDTSearchWay") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr  WHERE FK_MapData =" + dbStr + "Key  AND (MyDataType = 6 or MyDataType = 7)  AND UIContralType = 0 ";
            paras.Add("Key", key);
            return paras;
        }
        //展现方式GPE_ListShowWay
        if (mark.equals("Frm_GpeListShowWay") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr  WHERE FK_MapData = " + dbStr + "Key AND UIVisible = 1  AND(UIContralType = 1 OR UIContralType = 3) ";
            paras.Add("Key", key);
            return paras;
        }
        //关键字查询GPE_SearchKey
        if (mark.equals("Frm_GpeSearchKey") == true)
        {
            if (SystemConfig.getAppCenterDBType() == DBType.Oracle)
            {
                paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE FK_MapData= " + dbStr + "Key AND UIVisible=1 AND MyDataType=1 AND UIContralType=0  AND KeyOfEn NoT IN(SELECT B.KeyOfEn FROM Sys_MapAttr A, Sys_MapAttr B WHERE A.FK_MapData= B.FK_MapData AND A.FK_MapData =  " + dbStr + "Key AND A.KeyOfEn = B.KeyOfEn || 'T')";
                paras.Add("Key", key);
                return paras;
            }
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE FK_MapData= " + dbStr + "Key AND UIVisible=1 AND MyDataType=1 AND UIContralType=0  AND KeyOfEn NoT IN(SELECT B.KeyOfEn FROM Sys_MapAttr A, Sys_MapAttr B WHERE A.FK_MapData= B.FK_MapData AND A.FK_MapData =  " + dbStr + "Key AND A.KeyOfEn = CONCAT(B.KeyOfEn, 'T'))";
            paras.Add("Key", key);
            return paras;
        }
        //新建查询条件GPN_SearchFKEnum
        if (mark.equals("Frm_GpnSearchFKEnum") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr  WHERE FK_MapData =" + dbStr + "Key  AND UIVisible = 1   AND(UIContralType = 1 OR UIContralType = 2 OR UIContralType = 3)";
            paras.Add("Key", key);
            return paras;
        }
        //新建列表组件GPN_Collection  需要集合支持
        if (mark.equals("Frm_GpnCollection") == true)
        {
            paras.SQL = "SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID=" + dbStr + "Key ORDER BY Idx ";
            paras.Add("Key", key);
            return paras;
        }
        //单记录只读规则GPN_RecReadonly  按照字段计算.
        if (mark.equals("Frm_GpnRecReadonly") == true)
        {
            paras.SQL = "SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key  AND KeyOfEn NOT IN('OID','FID','AtPara') ";
            paras.Add("Key", key);
            return paras;
        }
        //数据列表GL_DBList 单记录的数据
        if (mark.equals("Frm_GlDBList") == true)
        {
            paras.SQL = "SELECT * FROM " + ht.get("Ptable") + " WHERE OID=" + dbStr + "OID";
            paras.Add("OID", ht.get("OID"));
            return paras;
        }
        if (mark.equals("Frm_GLDBListByNo") == true)
        {
            paras.SQL = "SELECT * FROM " + ht.get("PTable") + " WHERE No=" + dbStr + "No";
            paras.Add("No", ht.get("No"));
            return paras;
        }
        //新建实体方法GPN_Method  groupSQL.
        if (mark.equals("Frm_GpnMethodGroupSQL") == true)
        {
            paras.SQL = "SELECT OID as No, Lab as Name FROM Sys_GroupField WHERE FrmID=" + dbStr + "Key  AND  (CtrlID = '' OR CtrlID IS NULL)";
            paras.Add("Key", key);
            return paras;
        }
        //新建实体方法GPN_Method  attrSQL.
        if (mark.equals("Frm_GpnMethodAttrSQL") == true)
        {
            paras.SQL = "SELECT MyPK AS No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND UIContralType <=4 AND KeyOfEn NOT IN ('OID','Rec','RDT','FID','Title','BillNo','BillState','FlowStarter', 'FlowEmps',  'FlowStartRDT','WFState','Emps')  AND UIVisible=1 ORDER BY GroupID,Idx";
            paras.Add("Key", key);
            return paras;
        }
        //审核退回  退回到  GenerWorkerReturn
        if (mark.equals("Frm_GenerWorkerReturn") == true)
        {
            paras.SQL = "SELECT Idx as No, EmpName as Name FROM Frm_GenerWorker WHERE WorkID=" + dbStr + "WorkID Order BY Idx";
            paras.Add("WorkID", ht.get("WorkID"));
            return paras;
        }
        //数据篡改  GPN_BillRecJuggle
        if (mark.equals("Frm_GpnBillRecJuggle") == true)
        {
            paras.SQL = "SELECT RecName , RDT , Msg, AtPara  FROM Frm_Track WHERE WorkID=" + dbStr + "WorkID AND ActionType IN ('RecMainUpdate','RecDtlUpdate')";
            paras.Add("WorkID", ht.get("WorkID"));
            return paras;
        }
        //选择从表   1、数据篡改 选择从表修改 GPN_BillRecJuggle  2、新建菜单 GPN_Menu 选择从表
        if (mark.equals("Frm_Dtls") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }

        //获取系统    1、菜单迁移到其他系统 GPN_MenuToSystem  系统
        if (mark.equals("Frm_Systems") == true)
        {
            paras.SQL = "SELECT No,Name From GPM_System";
            return paras;
        }
        //获取菜单  1、菜单迁移到其他系统 GPN_MenuToSystem  模板
        if (mark.equals("Frm_Modules") == true)
        {
            paras.SQL = "SELECT No, Name FROM GPM_Module WHERE SystemNo=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }

        //数据源向导 GPN_WindowDBSrc  查询需要的字段
        if (mark.equals("Frm_WindowDBSrcAttrsSQL") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE MyDataType IN (2,3,5,8) AND LGType=0 AND FK_MapData=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        //数据源向导 GPN_WindowDBSrc  查询需要的字段
        if (mark.equals("Frm_WindowDBSrcAttrsSQL1") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE MyDataType IN (2,1) AND LGType in (1,2) AND FK_MapData=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }

        //表单(实体&单据)向导 GPN_WindowFrm 查询需要的字段
        if (mark.equals("Frm_WindowFrmNumberSQL") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE MyDataType IN (2,3,5,8)    AND LGType = 0 AND FK_MapData = " + dbStr + "Key  AND KeyOfEn NOT IN('OID','FID','PWorkID','BillState','WFState','WFSta')  UNION   SELECT 'MyCountNum' as No, '条数' as Name FROM WF_Emp WHERE No = 'admin' ";
            paras.Add("Key", key);
            return paras;
        }
        //表单(实体&单据)向导 GPN_WindowFrm 查询需要的字段
        if (mark.equals("Frm_WindowFrmFkEnumSQL") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE MyDataType IN (2,1)  AND UIContralType in (1, 3) AND LGType=1 AND FK_MapData = " + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        //获取菜单  不传参
        if (mark.equals("Frm_ModuleNo") == true)
        {
            paras.SQL = "SELECT No,Name FROM GPM_Module WHERE SystemNo=" + dbStr + "SystemNo";
            paras.Add("SystemNo", ht.get("SystemNo"));
            return paras;
        }
        //业务字段 GPE_FlowBuessFields  attrSQL.
        if (mark.equals("Frm_GpeFlowBuessFields") == true)
        {
            paras.SQL = "SELECT KeyOfEn AS No, Name, GroupID AS GroupNo FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND UIContralType <=4 AND KeyOfEn NOT IN ('OID','Rec','RDT','FID','Title','BillNo','BillState','FlowStarter','FlowEmps','FlowStartRDT','WFState','Emps')  AND UIVisible=1 ORDER BY GroupID,Idx";
            paras.Add("Key", key);
            return paras;
        }

        //获取流程的节点   1、同步数据规则  GPE_SyncRole 指定的节点发送后
        if (mark.equals("Frm_NodesOfFlow") == true)
        {
            paras.SQL = "SELECT NodeID as No,Name FROM WF_Node WHERE FK_Flow= " + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }

        //选择要同步的数据  GPN_SelectTableAndFields
        if (mark.equals("Frm_SelectTableAndFields") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "KeyRpt  ORDER BY GroupID,Idx";
            paras.Add("KeyRpt", "ND" + key + "Rpt");
            return paras;
        }
        //选择要同步的表单  GPN_SyncData 数据源表单
        if (mark.equals("Frm_FrmsFields") == true)
        {
            paras.SQL = "SELECT DISTINCT A.FK_Frm as No, B.Name as Name FROM WF_FrmNode A,Sys_MapData B WHERE A.FK_Flow=" + dbStr + "flowNo AND A.FK_Frm=B.No  UNION SELECT " + dbStr + "frmIDRpt as No, " + dbStr + "frmIDRptName as Name FROM Port_Emp where No = 'admin' ";
            paras.Add("flowNo", ht.get("flowNo"));
            paras.Add("frmIDRpt", ht.get("frmIDRpt"));
            paras.Add("frmIDRptName", ht.get("frmIDRpt") + "流程业务表");
            return paras;
        }
        //字段同步  SyncDataField 选字段
        if (mark.equals("Frm_ToFieldKey") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "FrmID ORDER BY GroupID,Idx";
            paras.Add("FrmID", ht.get("FrmID"));
            return paras;
        }
        //审核组件 NodeWorkCheck 签批字段
        if (mark.equals("Frm_NodeWorkCheckField") == true)
        {
            String nodeID = ht.get("NodeID")!=null?ht.get("NodeID").toString():"0";
            String frmIDs="";
            if(DataType.IsNullOrEmpty(nodeID)==false && nodeID.equals("0") == false ){
                Node nd = new Node();
                nd.setNodeID(Integer.parseInt(nodeID));
                if(nd.RetrieveFromDBSources()==1){
                    frmIDs = nd.getNodeFrmID();
                    if(nd.getHisFormType() == NodeFormType.SheetTree){
                        frmIDs = "";
                        FrmNodes frmNodes = new FrmNodes(nd.getNodeID());
                        for(FrmNode frmNode : frmNodes.ToJavaList()){
                            if(frmNode.getItIsEnable())
                                frmIDs+="'"+frmNode.getFrmID()+"',";
                        }
                        if(frmIDs.length()>0)
                            frmIDs = frmIDs.substring(0,frmIDs.length()-1);
                        paras.SQL = "SELECT KeyOfEn AS No,Name From Sys_MapAttr Where UIContralType=14 AND FK_MapData IN(" + frmIDs + ")";
                        return paras;

                    }
                    paras.SQL = "SELECT KeyOfEn AS No,Name From Sys_MapAttr Where UIContralType=14 AND FK_MapData=" + dbStr + "frmIDs";
                    paras.Add("frmIDs", frmIDs);
                    return paras;
                }

            }
            paras.SQL = "SELECT KeyOfEn AS No,Name From Sys_MapAttr Where UIContralType=14 AND (FK_MapData=" + dbStr + "NodeFrmID1 OR FK_MapData=" + dbStr + "NodeFrmID2)";
            paras.Add("NodeFrmID1", "ND" + ht.get("NodeID"));
            paras.Add("NodeFrmID2", ht.get("NodeFrmID"));
            return paras;
        }
        //从表里的人员编号字段 AccepterRoleByEmpsFrmDtl  从表
        if (mark.equals("Frm_FrmMapDtl") == true)
        {
            paras.SQL = "SELECT No,Name From Sys_MapDtl Where FK_MapData!='' AND (FK_MapData=" + dbStr + "NodeFrmID OR FK_MapData=" + dbStr + "NodeIDStr)";
            paras.Add("NodeFrmID", ht.get("NodeFrmID"));
            paras.Add("NodeIDStr", "ND" + ht.get("NodeID"));
            return paras;
        }
        //从表里的人员编号字段 AccepterRoleByEmpsFrmDtl  从表列 选择字段
        if (mark.equals("Frm_FrmMapDtlColumn") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "DeliveryParas AND MyDataType=1 AND KeyOfEn Not IN ('AtPara','OID','RDT','GUID','Title','Rec','CDT')";
            paras.Add("DeliveryParas", ht.get("DeliveryParas"));
            return paras;
        }
        //获取流程的节点  GPE_AccepterRole 接收人规则 不传参
        if (mark.equals("Frm_NodesOfFlowNoPara") == true)
        {
            paras.SQL = "SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow";
            paras.Add("FK_Flow", ht.get("FK_Flow"));
            return paras;
        }
        //获取表单字段  GPE_AccepterRole 接收人规则
        if (mark.equals("Frm_ArrtOfNode") == true)
        {
            Object object = null;
            if(DataType.IsNullOrEmpty(key)){
                object = ht.get("FrmID");
                if(object!=null) key = object.toString();
            }
            if(DataType.IsNullOrEmpty(key)){
                object = ht.get("FK_MapData");
                if(object!=null) key = object.toString();
            }
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key  AND KeyOfEn Not IN('AtPara','OID','RDT','GUID','Title','Rec','CDT')";
            paras.Add("Key", key);
            return paras;
        }
        //获取流程节点 部门集合范围 GPE_ARDeptModel 按指定节点提交人计算
        if (mark.equals("Frm_NodesAcceptRole") == true)
        {
            if (SystemConfig.getAppCenterDBType() == DBType.Oracle){
                paras.SQL = "SELECT NodeID No,NodeID || '_' || Name as Name FROM WF_Node WHERE FK_Flow=" + dbStr + "Key";
                paras.Add("Key", key);
                return paras;
            }
            paras.SQL = "SELECT NodeID No,CONCAT(NodeID,'_',Name) as Name FROM WF_Node WHERE FK_Flow=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        //可选人员范围 GPE_SelectorModel 按SQL模板计算
        if (mark.equals("Frm_SQLTemplate") == true)
        {
            paras.SQL = "SELECT No,Name FROM WF_SQLTemplate WHERE SQLType=5";
            return paras;
        }
        //指定字段的时间考核 EvaluationRole4   选字段(对表单字段有效)
        if (mark.equals("Frm_RoleField") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData =" + dbStr + "NodeFrmID AND MyDataType IN (7,8) ";
            paras.Add("NodeFrmID", "ND" + ht.get("NodeID"));
            return paras;
        }
        //附件权限  GPN_FrmNewAttachment 影响的附件
        if (mark.equals("Frm_NewAthSQL") == true)
        {
            paras.SQL = "SELECT MyPK AS No,Name FROM Sys_FrmAttachment WHERE FK_MapData=" + dbStr + "Key AND FK_Node=0 ";
            paras.Add("Key", key);
            return paras;
        }
        //从表权限  GPN_FrmNewDtl 影响的从表
        if (mark.equals("Frm_NewDtlSQL") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData=" + dbStr + "Key AND FK_Node=0 ";
            paras.Add("Key", key);
            return paras;
        }
        //摘要字段 GPE_FrmSummaryField 选择摘要字段
        if (mark.equals("Frm_FrmSummaryFields") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name, GroupID as GroupNo  FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key and UIVisible=1 Order BY  GroupID, Idx";
            paras.Add("Key", key);
            return paras;
        }
        //推送对象选择方式 GPN_PushMsg  表单字段
        if (mark.equals("Frm_PushMsgFields") == true)
        {
            paras.SQL = "SELECT OID as No, Lab as Name from Sys_GroupField WHERE FrmID=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        //推送对象选择方式 GPN_PushMsg 表单上的字段作为接受对象
        if (mark.equals("Frm_PushMsgSrcList") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name,GroupID as GroupNo FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        //超时处理规则 GPE_OvertimeRole 自动跳转到指定节点
        if (mark.equals("Frm_OvertimeRole") == true)
        {
            if (SystemConfig.getAppCenterDBType() == DBType.Oracle)
            {
                paras.SQL = "SELECT NodeID as No,NodeID || '-' || Name AS Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow";
                paras.Add("FK_Flow", ht.get("FK_Flow"));
                return paras;
            }
            paras.SQL = "SELECT NodeID as No,CONCAT(NodeID,'-',Name) AS Name FROM WF_Node WHERE FK_Flow=" + dbStr + "FK_Flow";
            paras.Add("FK_Flow", ht.get("FK_Flow"));
            return paras;
        }
        //引用单据 GPN_CtrlAutoFullBill 获得表的字段.
        if (mark.equals("Frm_BillFields") == true)
        {
            paras.SQL = "SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key  AND KeyOfEn NOT IN ('OID','FID','AtPara','DeptNo','DeptName','Rec','OrgNo','BillState','EntityState', 'No','Name','BillNo','Title','PFrmID','Starter','PWorkID','StarterName','RDT') AND UIVisible=1 ORDER BY GroupID, Idx ";
            paras.Add("Key", key);
            return paras;
        }
        //新建从表字段 GPN_DtlField 普通类型的字段.
        if (mark.equals("Frm_DtlFieldMaxIdx") == true)
        {
            paras.SQL = "SELECT Max(Idx) as Idx From Sys_MapAttr Where FK_MapData=" + dbStr + "Key ";
            paras.Add("Key", key);
            return paras;
        }
        //新建枚举/外键字段 GPN_NewDDL 新建外键字段
        if (mark.equals("Frm_NewDDLDict") == true)
        {
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                paras.SQL = " SELECT No, Name, DBSrcType as GroupNo FROM Sys_SFTable WHERE No!= 'Blank'";
                return paras;
            }
            paras.SQL = " SELECT No, Name, DBSrcType as GroupNo FROM Sys_SFTable WHERE No!= 'Blank' AND OrgNo = " + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        //新建条件/表达式 GPN_Cond 表单字段条件
        if (mark.equals("Frm_CondByFrm") == true)
        {
            paras.SQL = "SELECT  No, Name  FROM Sys_MapData  WHERE No=" + dbStr + "NodeFrmID  UNION SELECT  A.FK_Frm as No, B.Name as Name FROM WF_FrmNode A,Sys_MapData B  WHERE A.FK_Node=" + dbStr + "nodeID AND A.FK_Frm=B.No  UNION SELECT " + dbStr + "frmIDRpt as No, " + dbStr + "frmIDRptName as Name FROM Port_Emp where No='admin' ";
            paras.Add("NodeFrmID", "ND" + ht.get("nodeID"));
            paras.Add("nodeID", ht.get("nodeID"));
            paras.Add("frmIDRpt", ht.get("frmIDRpt"));
            paras.Add("frmIDRptName", ht.get("frmIDRpt") + "流程业务表");
            return paras;
        }
        //新建条件/表达式 GPN_Cond 表选择字段
        if (mark.equals("Frm_CondSelectField") == true)
        {
            paras.SQL = " SELECT OID as No, Lab AS Name FROM Sys_GroupField WHERE FrmID=" + dbStr + "Key AND 1=1  UNION  SELECT 0 AS No, '无分组' as Name FROM Port_Emp WHERE No='admin' ";
            paras.Add("Key", key);
            return paras;
        }
        //新建条件/表达式 GPN_Cond 表选择字段
        if (mark.equals("Frm_CondByFrmSelectField") == true)
        {
            paras.SQL = " SELECT MyPK as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "frmID  AND KeyOfEn NOT IN (" + ht.get("exp") + ")  AND GroupID  IN (select OID from Sys_GroupField where FrmID= " + dbStr + "frmID) UNION  SELECT MyPK as No, Name, 0 as GroupID FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "frmID  AND KeyOfEn NOT IN (" + ht.get("exp") + ") AND GroupID Not IN (select OID from Sys_GroupField where FrmID=" + dbStr + "frmID)";
            paras.Add("frmID", ht.get("frmID"));
            return paras;
        }
        //新建扩展自定义组件 GPN_ComponentMapExt选择表
        if (mark.equals("Frm_GenerDBSrcTabls") == true)
        {
            paras.SQL = " SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "frmID AND KeyOfEn NOT IN('OID','FID','AtPara','DeptNo','DeptName','Rec','OrgNo','BillState','EntityState', 'No','Name','BillNo','Title','PFrmID','Starter','PWorkID','StarterName','RDT') AND UIVisible = 1 ";
            paras.Add("frmID", ht.get("frmID"));
            return paras;
        }
        //模板导入导出 GPN_FrmExpImp Office导入
        if (mark.equals("Frm_FieldModel") == true)
        {
            paras.SQL = " SELECT 0 AS No, '把列作为字段' AS Name FROM WF_Emp WHERE No='admin' UNION SELECT 1 AS No, '把内容作为字段' as Name FROM WF_Emp WHERE No='admin' ";
            return paras;
        }
        //模板导入导出 GPN_FrmExpImp 表单模式
        if (mark.equals("Frm_FrmModel") == true)
        {
            paras.SQL = " SELECT 0 AS No, '经典表单' AS Name FROM WF_Emp WHERE No='admin' ";
            return paras;
        }
        //数据开放规则 GPE_DtlOpenType 指定人员账号字段
        if (mark.equals("Frm_DtlOpenPara") == true)
        {
            paras.SQL = " SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE FK_MapData= " + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        //批量编辑规则 GPE_IsBatchUpdate 启用
        if (mark.equals("Frm_IsBatchUpdateAttrs") == true)
        {
            paras.SQL = "SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND UIVisible=1 ";
            paras.Add("Key", key);
            return paras;
        }
        //导入实体字段 GPN_ImpDtlAttrs 选择从表
        if (mark.equals("Frm_MapDtl") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_MapDtl  ";
            return paras;
        }
        //导入实体字段 GPN_ImpDtlAttrs 获得从表的字段
        if (mark.equals("Frm_MapDtlFields") == true)
        {
            paras.SQL = "SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND KeyOfEn NOT IN ('OID','FID','RefPK','Rec','RDT','CDT') ";
            paras.Add("Key", key);
            return paras;
        }
        //从表属性 MapDtlExt  子线程处理人字段
        if (mark.equals("Frm_SubThreadWorker") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr  WHERE FK_MapData=" + dbStr + "No AND  ( (MyDataType =1 and UIVisible=1 ) or (UIContralType=1))";
            paras.Add("No", ht.get("No"));
            return paras;
        }
        //展示模式 GPE_ListShowModel 损益表模式
        if (mark.equals("Frm_IncomeStatement") == true)
        {
            paras.SQL = "SELECT KeyOfEn No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND UIContralType=1 ";
            paras.Add("Key", key);
            return paras;
        }
        //级联下拉框 GPEActiveDDL 联动的字段
        if (mark.equals("Frm_AttrsOfActive") == true)
        {
            paras.SQL = "SELECT KeyOfEn AS No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "FK_MapData AND UIContralType=2  ";
            paras.Add("FK_MapData", ht.get("FK_MapData"));
            return paras;
        }
        //节点属性 ListShoModel2D 2维表字段 
        if (mark.equals("Frm_ListShoModel2D") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "No AND UIVisible=1";
            paras.Add("No", ht.get("No"));
            return paras;
        }
        //节点属性 ListShoModel2D 2维表字段 
        if (mark.equals("Frm_ListlNumberField") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "No AND UIVisible=1 AND MyDataType IN(2,3,5,8)";
            paras.Add("No", ht.get("No"));
            return paras;
        }
        //节点属性 ListShoModel3D 2维表字段 
        if (mark.equals("Frm_ListShoModel3D") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "No AND UIVisible=1 AND UIContralType=1";
            paras.Add("No", ht.get("No"));
            return paras;
        }
        //表格弹窗 GPEActiveDDLSFTable 级联下拉框 
        if (mark.equals("Frm_ActiveDDL") == true)
        {
            paras.SQL = "SELECT KeyOfEn AS No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "FK_MapData AND UIContralType=1  AND KeyOfEn !=" + dbStr + "AttrOfOper";
            paras.Add("FK_MapData", ht.get("FK_MapData"));
            paras.Add("AttrOfOper", ht.get("AttrOfOper"));
            return paras;
        }
        //表格弹窗 GPEAutoFullDtlField 对从表列求值 从表 
        if (mark.equals("Frm_AutoFullDtlField") == true)
        {
            paras.SQL = "SELECT No,Name From Sys_MapDtl WHERE FK_MapData=" + dbStr + "FK_MapData AND FK_Node=0";
            paras.Add("FK_MapData", ht.get("FK_MapData"));
            return paras;
        }
        //关联更新的类 EnumHidItem 点击事件隐藏选项 联动的控件
        if (mark.equals("Frm_EnumHidItem") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE LGType=1 AND UIVisible=1 AND UIIsEnable=1 AND FK_MapData=" + dbStr + "FK_MapData";
            paras.Add("FK_MapData", ht.get("FK_MapData"));
            return paras;
        }
        //选择附件 GPN_FullAth 选择附件
        if (mark.equals("Frm_FullAth") == true)
        {
            paras.SQL = "SELECT NoOfObj AS No,Name FROM Sys_FrmAttachment WHERE FK_MapData=" + dbStr + "Key";
            paras.Add("Key", key);
            return paras;
        }
        //选择下拉框 GPN_FullDataDDL 选择下拉框
        if (mark.equals("Frm_SelectDDL") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No,Name  FROM Sys_mapAttr WHERE FK_MapData=" + dbStr + "Key AND ( UIContralType=1 or UIContralType=2) ";
            paras.Add("Key", key);
            return paras;
        }
        //新增影响的元素 GPN_RBNewAttr 影响的字段
        if (mark.equals("Frm_RBNewGroup") == true)
        {
            paras.SQL = "SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE (CtrlType='' OR CtrlType IS NULL) AND FrmID=" + dbStr + "Key  ORDER BY Idx ";
            paras.Add("Key", key);
            return paras;
        }
        //两个日期之差 GPEReqDays 日期
        if (mark.equals("Frm_GPEReqDays") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "FK_MapData  AND (MyDataType=6 OR MyDataType=7) ORDER BY GroupID,Idx ";
            paras.Add("FK_MapData", ht.get("FK_MapData"));
            return paras;
        }

        //日期输入规则 GPEDateFieldInputRole  日期字段
        if (mark.equals("Frm_DateFieldInputRole") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE MyDataType IN(6,7) AND UIVisible=1 AND UIIsEnable=1 AND FK_MapData=" + dbStr + "FK_MapData ";
            paras.Add("FK_MapData", ht.get("FK_MapData"));
            return paras;
        }
        //人民币大写 GPE_RMBDaXie  选择只读的人民币大写字段
        if (mark.equals("Frm_RMBDaXie") == true)
        {
            paras.SQL = "SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "FK_MapData  AND UIVisible=1 AND UIIsEnable = 0 AND MyDataType=1 ";
            paras.Add("FK_MapData", ht.get("FK_MapData"));
            return paras;
        }
        //参数 SFPara  内参表达式
        if (mark.equals("Frm_SFPara") == true)
        {
            paras.SQL = "SELECT No,Name FROM Sys_GloVar WHERE GroupKey='DefVal' ";
            return paras;
        }
        //表单ID
        if (mark.equals("Frm_SelectCheckField") == true)
        {
            paras.SQL = "SELECT '' AS No, '-请选择-' as Name FROM Port_Emp WHERE 1=2  union  SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE UIContralType=14 AND FK_MapData= " + dbStr + "FK_Frm ";
            paras.Add("FK_Frm", ht.get("FK_Frm"));
            return paras;
        }
        //表单ID
        if (mark.equals("Frm_SelectBillNo") == true)
        {
            paras.SQL = "SELECT '' AS No, '-请选择-' as Name FROM Port_Emp WHERE 1=2  union SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE UIContralType=0 AND UIVisible=1 AND UIIsEnable=1 AND MyDataType=1  AND FK_MapData= " + dbStr + "FK_Frm ";
            paras.Add("FK_Frm", ht.get("FK_Frm"));
            return paras;
        }
        //数据篡改 GPN_FlowDataRecJuggle 修改记录
        if (mark.equals("Frm_DataRecJuggleHistory") == true)
        {
            if (ht.get("FlowNo") == null)
                throw new Exception("err@参数错误FlowNo为空");
            if (ht.get("WorkID") == null)
                throw new Exception("err@参数错误FlowNo为空");
            int flowNo = Integer.parseInt(ht.get("FlowNo").toString());
            String workID = ht.get("WorkID").toString();
            paras.SQL = "SELECT EmpFromT, RDT, Msg, NodeData  FROM  ND" + flowNo + "Track WHERE WorkID=" + dbStr + "WorkID  AND ActionType IN (35,36)";
            paras.Add("WorkID", workID);
            return paras;
        }
        //调整 GPN_ReSend 选择节点
        if (mark.equals("Frm_GenerNode") == true)
        {
            paras.SQL = "SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow=" + dbStr + "Key AND (NodeType=0 or  NodeType IS Null)";
            paras.Add("Key", key);
            return paras;
        }
        //Org.cs beforeUpdateInsertAction方法使用
        if (mark.equals("Frm_FrmNums") == true)
        {
            paras.SQL = "SELECT COUNT(*) AS a FROM Sys_MapData WHERE OrgNo=" + dbStr + "OrgNo";
            paras.Add("OrgNo", WebUser.getOrgNo());
            return paras;
        }
        if (mark.equals("Frm_GpnCollectiony") == true)
        {
            paras.SQL = "SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID=" + dbStr + "Key  ORDER BY Idx";
            paras.Add("Key", key);
            return paras;
        }
        // 获取从表的所有枚举、外键字段
        if (mark.equals("Frm_FrmMapDtlFKEnumColumn"))
        {
            paras.SQL = "SELECT KeyOfEn AS No, Name FROM Sys_MapAttr WHERE FK_MapData=" + dbStr + "Key AND (LGType IN (1,2) OR (UIContralType = 1 AND MyDataType = 1))";
            paras.Add("Key", key);
            return paras;
        }
        return null;
    }
}
