package bp.wf;

import bp.ccbill.BillState;
import bp.ccbill.FrmActionType;
import bp.ccbill.GenerBill;
import bp.ccbill.template.MethodAttr;
import bp.da.DBAccess;
import bp.da.DataType;
import bp.sys.*;
import bp.en.*;
/**
 单据业务流程
*/
public class CCBill_FlowEvent
{
	/**
	 流程结束的时候要处理的事件

	 @param wn
	 @param paras
	*/
	public static void DealFlowOver(WorkNode wn, String paras) throws Exception {

			///#region 如果是修改基础资料流程。
		/**如果是修改基础资料流程.
		*/
		GenerWorkFlow gwf = wn.getHisGenerWorkFlow();
		if (gwf.GetParaBoolen("FlowBaseData", false) == true)
		{
			String dictWorkID = wn.getHisGenerWorkFlow().GetValStringByKey("PWorkID");
			String dictFrmID = wn.getHisGenerWorkFlow().getPFlowNo();

			String flowFrmID = "ND" + Integer.parseInt(wn.getHisFlow().getNo() + "01");

			//同步主表数据.
			Row row = wn.rptGe.getRow();
			MapData md = new MapData(dictFrmID);
			String enJson = "";
			String refPKVal = dictWorkID;
			if(md.getEntityType()== EntityType.FrmEntityNoName){
				String no = wn.getHisGenerWorkFlow().GetParaString("EntityNoName");
				refPKVal = no;
				GEEntityNoName rpt = new GEEntityNoName(dictFrmID);
				rpt.setNo(no);
				rpt.Retrieve();
				for (String key : row.keySet())
				{
					if (key.indexOf("bak") == 0)
					{
						continue;
					}

					if (bp.wf.Glo.getFlowFields().contains("," + key + ",") == true)
					{
						continue;
					}

					//设置值.
					rpt.SetValByKey(key, row.GetValByKey(key));
				}
				rpt.setNo(no);
				rpt.Update(); //更新.
				enJson = rpt.ToJson();
			}else{
				//创建实体.
				GEEntityOID geEn = new GEEntityOID(dictFrmID, Long.valueOf(dictWorkID));
				for (String key : row.keySet())
				{
					if (key.indexOf("bak") == 0)
					{
						continue;
					}

					if (bp.wf.Glo.getFlowFields().contains("," + key + ",") == true)
					{
						continue;
					}

					//设置值.
					geEn.SetValByKey(key, row.GetValByKey(key));
				}

				geEn.setOID(Long.valueOf(dictWorkID));
				geEn.Update(); //更新.
				enJson = geEn.ToJson();
			}
			//复制从表附件
			bp.ccbill.Dev2Interface.CopyDtlOrFrmAthData(flowFrmID,String.valueOf(wn.getHisGenerWorkFlow().getWorkID()),dictFrmID,String.valueOf(refPKVal),false);
			//修改实体信息.
			bp.ccbill.Dev2Interface.WriteTrack(dictFrmID,md.getName(), dictWorkID, bp.ccbill.FrmActionType.FlowBaseData, "流程修改实体数据",enJson, wn.getHisFlow().getNo(), wn.getHisFlow().getName(), wn.getHisNode().getNodeID(), wn.getWorkID());

			//更新从表.
			//  MapDtls dtls = new MapDtls(flowFrmID);
		}

			///#endregion 如果是修改基础资料流程。


			///#region 如果是新建实体流程.
		if (gwf.GetParaBoolen("FlowNewEntity", false) == true)
		{

			String menuNo = gwf.GetParaString("MenuNo");

			bp.ccbill.template.MethodFlowNewEntity menu = new bp.ccbill.template.MethodFlowNewEntity(menuNo);

			//创建工作，并copy数据过去.
			Row row = wn.rptGe.getRow();
			MapData md = new MapData(menu.getFrmID());
			if(md.getEntityType() != EntityType.FrmEntityNoName)
				bp.ccbill.Dev2Interface.SaveBillWork(menu.getFrmID(), wn.getWorkID(), row);
			else{
				GEEntityNoName rpt = new GEEntityNoName(menu.getFrmID());
				rpt.setNo(String.valueOf(wn.getWorkID()));
				if(rpt.RetrieveFromDBSources() == 0){
					rpt.setName(wn.getHisGenerWorkFlow().getTitle());
					rpt.Insert();
				}
				bp.ccbill.Dev2Interface.MyEntityNoName_Save(menu.getFrmID(), String.valueOf(wn.getWorkID()), row,null,null);
			}


			//替换实体名字.
			if (row.containsKey("DictName") == true)
			{
				String dictName = row.get("DictName").toString();
				GEEntity ge = new GEEntity(menu.getFrmID(), wn.getWorkID());
				ge.SetValByKey("Title", dictName);
				ge.Update();
			}

			//写入日志.
			String myparas = "";
			myparas += "@PWorkID=" + wn.getWorkID();
			myparas += "@PFlowNo=" + wn.getHisFlow().getNo();
			myparas += "@PNodeID=" + wn.getHisNode().getNodeID();
			bp.ccbill.Dev2Interface.WriteTrack(menu.getFrmID(),"", String.valueOf(wn.getWorkID()), bp.ccbill.FrmActionType.StartRegFlow, "流程创建实体", myparas, wn.getHisFlow().getNo(), wn.getHisFlow().getName(), wn.getHisNode().getNodeID(), wn.getWorkID());
		}
		//发起多次业务流程
		if (gwf.GetParaBoolen("DictFlowEtc", false) == true)
		{
			//如果只发起一次流程，流程结束后就更新
			long pWorkID = gwf.getPWorkID();
			String frmID = gwf.getFlowNo();
			String methodNo = frmID+"_"+gwf.getFlowNo();
			bp.ccbill.template.MethodFlowEtc method = new bp.ccbill.template.MethodFlowEtc();
			method.setNo(methodNo);
			if(method.RetrieveFromDBSources() == 0)
				return;
			if(!method.GetValBooleanByKey(MethodAttr.DTSWhenFlowOver, false))
				return;

			//创建工作，并copy数据过去.
			Row row = wn.rptGe.getRow();
			GEEntity en = new GEEntity(frmID);
			en.setPKVal(pWorkID);
			en.RetrieveFromDBSources();
			for (String key : row.keySet())
			{
				if (bp.wf.Glo.getFlowFields().contains("," + key + ",") == true)
					continue;

				//设置值.
				en.SetValByKey(key, row.GetValByKey(key));
			}
			en.Update();
			//写入日志.
			bp.ccbill.Dev2Interface.WriteTrack(frmID,"", String.valueOf(pWorkID), FrmActionType.Save, "单据发起多业务流程审批结束，数据回填到单据中",bp.tools.Json.ToJson(en.ToDataTableField()), wn.getHisFlow().getNo(), wn.getHisFlow().getName(), wn.getHisNode().getNodeID(), wn.getWorkID());
		}

			///#endregion 如果是新建实体流程.

	}

	public static void DoFlow(String flowMark, WorkNode wn, String paras) throws Exception {
		/**流程结束之前.
		*/
		if (flowMark.equals(EventListFlow.FlowOverBefore) == true)
		{
			DealFlowOver(wn, paras);
		}
		/**流程结束之前.
		 */
		/*if (flowMark.equals(EventListFlow.FlowRollBackBefore) == true)
		{
			DealFlowOver(wn, paras);
		}*/

	}

	public static void DealFlowStartNode(GenerWorkFlow gwf,Node nd) throws Exception {
		//BillFrmID BillCheckFlow
		if(!gwf.GetParaBoolen("BillCheckFlow", false))
			return;
		if(nd.getItIsStartNode() ==false)
			return;
		String frmID = gwf.GetParaString("BillFrmID");
		if(DataType.IsNullOrEmpty(frmID))
			return;
		GenerBill bill = new GenerBill(gwf.getWorkID());
		if(gwf.getWFState() == WFState.Blank || gwf.getWFState() == WFState.Draft){
			//修改单据，GenerBill的状态为编辑
			DBAccess.RunSQL("UPDATE Frm_GenerBill SET BillState=2 WHERE FrmID='"+frmID+"' AND WorkID="+gwf.getWorkID());
			MapData md = new MapData();
			md.setNo(frmID);
			if(md.RetrieveFromDBSources()==1){
				DBAccess.RunSQL("UPDATE "+md.getPTable()+" SET BillState=2 WHERE OID="+gwf.getWorkID());
			}
		}
		if(gwf.getWFState()!=WFState.Blank && gwf.getWFState() != WFState.Draft && bill.getBillState()== BillState.Editing){
			//修改单据，GenerBill的状态为编辑
			DBAccess.RunSQL("UPDATE Frm_GenerBill SET BillState=3 WHERE FrmID='"+frmID+"' AND WorkID="+gwf.getWorkID());
			MapData md = new MapData();
			md.setNo(frmID);
			if(md.RetrieveFromDBSources()==1){
				DBAccess.RunSQL("UPDATE "+md.getPTable()+" SET BillState=3 WHERE OID="+gwf.getWorkID());
			}
		}

	}

}
