package bp.ccbill;

import bp.ccbill.template.CollectionAttr;
import bp.ccbill.template.DBRole;
import bp.ccbill.template.DBRoles;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.sys.frmui.MapAttrDT;
import bp.tools.DateUtils;
import bp.tools.HttpClientUtil;
import bp.tools.JflowThreadPoolTaskExecutor;
import bp.tools.StringHelper;
import bp.wf.*;
import bp.en.*;
import bp.da.*;
import bp.web.*;
import bp.sys.*;
import bp.wf.Glo;
import bp.wf.template.*;
import bp.*;
import io.netty.util.internal.StringUtil;
import net.sf.json.JSON;
import net.sf.json.JSONObject;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLConnection;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import java.time.*;
import java.util.Map;
import java.util.concurrent.Callable;

/**
 接口调用
*/
public class Dev2Interface
{
	/**
	 增加日志

	 @param at
	 @param frmID
	 @param at
	 @param msg
	 @return
	*/
	public static void WriteTrack(String frmID,String frmName, String frmWorkID, String at, String msg) throws Exception {
		WriteTrack(frmID,frmName, frmWorkID, at, msg, null, null, null, 0, 0, null);
	}

	public static void WriteTrack(String frmID,String frmName, String frmWorkID, String at, String msg,Entity rpt) throws Exception {
		WriteTrack(frmID,frmName, frmWorkID, at, msg, null, null, null, 0, 0, rpt);
	}

	public static void WriteTrack(String frmID,String frmName, String frmWorkID, String at, String msg, String paras) throws Exception {
		WriteTrack(frmID,frmName, frmWorkID, at, msg, paras, null, null, 0, 0, null);
	}
	public static void WriteTrack(String frmID,String frmName, String frmWorkID, String at, String msg, String paras, String flowNo) throws Exception {
		WriteTrack(frmID,frmName, frmWorkID, at, msg, paras, flowNo, null, 0, 0, null);
	}
	public static void WriteTrack(String frmID,String frmName, String frmWorkID, String at, String msg, String paras, String flowNo, String flowName) throws Exception {
		WriteTrack(frmID,frmName, frmWorkID, at, msg, paras, flowNo, flowName, 0, 0, null);
	}

	public static void WriteTrack(String frmID, String frmName,String frmWorkID, String at, String msg, String paras, String flowNo, String flowName, int nodeID) throws Exception {
		WriteTrack(frmID,frmName, frmWorkID, at, msg, paras, flowNo, flowName, nodeID, 0, null);
	}


	public static void WriteTrack(String frmID,String frmName, String frmWorkID, String at, String msg, String paras, String flowNo, String flowName, int nodeID, long workIDOfFlow) throws Exception {
		WriteTrack(frmID, frmName, frmWorkID, at, msg, paras, flowNo, flowName, nodeID, workIDOfFlow, null);
	}

	public static void WriteTrack(String frmID, String frmName, String frmWorkID, String at, String msg, String paras, String funcNo, String funcName, int nodeID, long workIDOfFlow,Entity rpt) throws Exception {
		bp.ccbill.Track tk = new bp.ccbill.Track();
		tk.setWorkID(frmWorkID);
		tk.setFrmID(frmID);
		tk.setFrmName(frmName);
		tk.setActionType(at);

		switch (at)
		{
			case FrmActionType.BBS:
				tk.setActionTypeText("评论");
				break;
			case FrmActionType.Create:
				tk.setActionTypeText("创建");
				break;
			case FrmActionType.DataVerReback:
				tk.setActionTypeText("数据版本");
				break;
			case FrmActionType.Save:
				tk.setActionTypeText("保存");
				break;
			case FrmActionType.StartFlow:
				tk.setActionTypeText("发起流程");
				break;
			case "Func":
				tk.setActionTypeText("执行功能");
				break;
			case "Info":
				tk.setActionTypeText("信息"); //@gaoxin.
				break;
			case "RecMainUpdate":
				tk.setActionTypeText("纂改主表字段信息"); //@gaoxin.
				break;
			case "RecDtlUpdate":
				tk.setActionTypeText("纂改从表字段信息"); //@gaoxin.
				break;
			default:
				tk.setActionTypeText("其他");
				break;
		}

		tk.setRec(WebUser.getNo());
		tk.setRecName(WebUser.getName());
		tk.setDeptNo(WebUser.getDeptNo());
		tk.setDeptName(WebUser.getDeptName());

		// 流程信息。
		tk.setWorkIDOfFlow(workIDOfFlow);
		tk.setNodeID(nodeID);
		if (funcName != null)
		{
			tk.setFuncName(funcName);
		}
		if (funcNo != null)
		{
			tk.setFuncNo(funcNo);
		}

		//tk.setMyPK(tk.getFrmID() + "_" + tk.WorkID + "_" + tk.Rec + "_" + (int)BP.CCBill.FrmActionType.BBS;
		tk.setMsg(msg);
		tk.setRDT(DataType.getCurrentDateTime());
		if (paras != null)
			tk.SetValByKey("AtPara", paras);

		////流程信息.
		//tk.setNodeID(nodeID;
		//tk.setNodeName(nodeName;
		//tk.setFlowNo(flowNo);
		//tk.FlowName = flowName;
		//tk.setFID(fid;
		tk.Insert();
		if(rpt!=null){
			//存储数据
			DBAccess.SaveBigTextToDB(rpt.ToJson(),"Frm_Track","MyPK",tk.getMyPK(),"FrmDB");
		}
	}


	/**
	 创建单据的WorkID

	 @param frmID
	 @param userNo
	 @param htParas
	 @return
	*/

	public static long CreateBlankBillID(String frmID, String userNo, java.util.Hashtable htParas, String pDictFrmID) throws Exception {
		return CreateBlankBillID(frmID, userNo, htParas, pDictFrmID, 0);
	}

	public static long CreateBlankBillID(String frmID, String userNo, java.util.Hashtable htParas) throws Exception {
		return CreateBlankBillID(frmID, userNo, htParas, null, 0);
	}

	public static long CreateBlankBillID(String frmID, String userNo) throws Exception {
		return CreateBlankBillID(frmID, userNo, null, null, 0);
	}

	public static long CreateBlankBillID(String frmID) throws Exception {
		return CreateBlankBillID(frmID, null, null, null, 0);
	}
	public static long CreateBlankBillID(String frmID, String userNo, Hashtable htParas, String pDictFrmID, long pDictWorkID) throws Exception {
		if (userNo == null)
		{
			userNo = WebUser.getNo();
		}
		// log
		JSONObject log = new JSONObject();
		log.put("frmID", frmID);
		log.put("userNo", userNo);
		log.put("pDictFrmID", pDictFrmID);
		log.put("pDictWorkID", pDictWorkID);
		log.put("params", JSONObject.fromObject(htParas));
		bp.sys.base.Glo.WriteUserLog(log.toString(), "低代码创建实体");
		// end
		GenerBill gb = new GenerBill();
		int i = gb.Retrieve(GenerBillAttr.FrmID, frmID, GenerBillAttr.Starter, userNo, GenerBillAttr.BillState, 0);
		if (i == 1)
		{
			GERpt rpt1 = new GERpt(frmID);
			rpt1.setOID(gb.getWorkID());
			int count = rpt1.RetrieveFromDBSources();

			if (htParas != null)
			{
				rpt1.Copy(htParas);
			}

			rpt1.SetValByKey("BillState", 0);
			rpt1.SetValByKey("Starter", gb.getStarter());
			rpt1.SetValByKey("StarterName", gb.getStarterName());
			rpt1.SetValByKey("FK_Dept", WebUser.getDeptNo());
			rpt1.SetValByKey("DeptNo", WebUser.getDeptNo());
			rpt1.SetValByKey("DeptName", WebUser.getDeptName());
			MapAttrDT mapAttr1 = new MapAttrDT();
			mapAttr1.Retrieve(MapAttrAttr.MyPK,frmID+"_RDT");
			rpt1.SetValByKey("RDT", DataType.getCurrentDateByFormart(mapAttr1.getFormatText()));
			rpt1.SetValByKey("Title", gb.getTitle());
			rpt1.SetValByKey("BillNo", gb.getBillNo());
			if(SystemConfig.getCCBPMRunModel()!=CCBPMRunModel.Single)
				rpt1.SetValByKey("OrgNo",WebUser.getOrgNo());
			if (pDictFrmID != null)
			{
				rpt1.SetValByKey("PWorkID", pDictWorkID);
				rpt1.SetValByKey("PFrmID", pDictFrmID);
			}
			if (count == 0)
			{
				rpt1.InsertAsOID(gb.getWorkID());
			}
			else
			{
				rpt1.Update();
			}
			return gb.getWorkID();
		}


		FrmBill fb = new FrmBill(frmID);
		gb.setWorkID(DBAccess.GenerOID("WorkID"));
		gb.setBillState(BillState.Blank); //初始化状态.
		gb.setStarter(WebUser.getNo());
		gb.setStarterName(WebUser.getName());
		gb.setFrmName(fb.getName()); //单据名称.
		gb.setFrmID(fb.getNo()); //单据ID

		gb.setDeptNo(WebUser.getDeptNo());
		gb.setDeptName(WebUser.getDeptName());
		gb.setFrmTreeNo(fb.getFormTreeNo()); //单据类别.
		gb.setRDT(DataType.getCurrentDateTime());
		//gb.setIdx(1);
		gb.setIdxName("启动");

		//父字典信息.
		if (pDictFrmID != null)
		{
			gb.setPFrmID(pDictFrmID);
			gb.setPWorkID(pDictWorkID);
		}


		//创建rpt.
		GERpt rpt = new GERpt(frmID);
		int billNoFormatTime = fb.GetValIntByKey("BillNoFormatTime",0);
		//设置标题.
		if (fb.getEntityType() == EntityType.FrmBill)
		{
			gb.setTitle(Dev2Interface.GenerTitle(fb.getTitleRole(), rpt));
			if(billNoFormatTime == 0)
				gb.setBillNo(bp.ccbill.Dev2Interface.GenerBillNo(fb.getBillNoFormat(), String.valueOf(gb.getWorkID()), null, frmID));
		}

		if (fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict)
		{
			rpt.getEnMap().setCodeStruct( fb.getEnMap().getCodeStruct());
			gb.setBillNo(rpt.GenerNewNoByKey("BillNo"));
		}

		gb.DirectInsert(); //执行插入.
		//如果.
		if (htParas != null)
		{
			rpt.Copy(htParas);
		}

		boolean isIsLoadPriData = fb.GetValBooleanByKey("IsLoadPriData",false);
		if (isIsLoadPriData){
			/* 如果需要从上一个实例上copy数据. */
			String sql = "SELECT OID FROM " + fb.getPTable() + " WHERE Starter='" + WebUser.getNo() + "' AND OID!=" + gb.getWorkID() + " AND BillState>0 ORDER BY RDT DESC";
			SFDBSrc sfdbSrc = rpt.getHisDBSrc();
			String workidPri = sfdbSrc.RunSQLReturnString(sql, "0");
			if(workidPri.equals("0")==false){
				GERpt en = new GERpt(frmID);
				en.setOID(Long.parseLong(workidPri));
				en.RetrieveFromDBSources();
				rpt.Copy(en);
				BillOrEntiyNoName_CopyData(frmID,workidPri,String.valueOf(gb.getWorkID()));
			}
		}

		//更新基础的数据到表单表.
		// rpt = new BP.WF.GERpt(frmID);
		rpt.SetValByKey("BillState", gb.getBillState().getValue());
		rpt.SetValByKey("Starter", gb.getStarter());
		rpt.SetValByKey("StarterName", gb.getStarterName());
		rpt.SetValByKey("FK_Dept", WebUser.getDeptNo());
		rpt.SetValByKey("DeptNo", WebUser.getDeptNo());
		rpt.SetValByKey("DeptName", WebUser.getDeptName());
		//获取RDT的格式
		MapAttrDT mapAttr = new MapAttrDT();
		mapAttr.Retrieve(MapAttrAttr.MyPK,frmID+"_RDT");
		rpt.SetValByKey("RDT", DataType.getCurrentDateByFormart(mapAttr.getFormatText()));
		rpt.SetValByKey("Title", gb.getTitle());
		rpt.SetValByKey("BillNo", gb.getBillNo());
		if (pDictFrmID != null)
		{
			rpt.SetValByKey("PWorkID", pDictWorkID);
			rpt.SetValByKey("PFrmID", pDictFrmID);
		}
		if(SystemConfig.getCCBPMRunModel()!=CCBPMRunModel.Single)
			rpt.SetValByKey("OrgNo",WebUser.getOrgNo());

		rpt.setOID(gb.getWorkID());
		rpt.InsertAsOID(gb.getWorkID());



		bp.ccbill.Dev2Interface.WriteTrack(frmID,fb.getName(), String.valueOf(rpt.getOID()), FrmActionType.Create, "创建记录");

		return gb.getWorkID();
	}

	/// 根据已知的No值初始化实体
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="userNo"></param>
	/// <param name="htParas"></param>
	/// <returns></returns>
	public static String CreateBlankEntityNoNameByNo(String frmID, String userNo, Hashtable htParas,String no,String name) throws Exception {
		if (userNo == null)
			userNo = WebUser.getNo();

		// 创建一个实体, 先检查一下是否有空白的数据.
		GEEntityNoName rpt = new GEEntityNoName(frmID);
		//执行copy数据.
		if (htParas != null)
			rpt.Copy(htParas);

		FrmEntityNoName fb = new FrmEntityNoName(frmID);
		//获取RDT的格式
		MapAttrDT mapAttr = new MapAttrDT();
		mapAttr.Retrieve(MapAttrAttr.MyPK,frmID+"_RDT");
		String rdt = DataType.getCurrentDateByFormart(mapAttr.getFormatText());
		//更新基础的数据到表单表.
		rpt.SetValByKey("EntityState", 0);
		rpt.SetValByKey("RecNo", WebUser.getNo());
		rpt.SetValByKey("RecName", WebUser.getName());
		rpt.SetValByKey("DeptNo", WebUser.getDeptNo());
		rpt.SetValByKey("OrgNo", WebUser.getOrgNo());
		rpt.SetValByKey("RDT", rdt);

		//设置编号生成规则.
		rpt.getEnMap().setCodeStruct(fb.getBillNoFormat()); // "4";//  fb.BillNoFormat;

		//rpt.SetValByKey("Title", gb.Title);
		rpt.SetValByKey("No", no);
		rpt.SetValByKey("Name", name);
		rpt.ResetDefaultVal();
		if(SystemConfig.getCCBPMRunModel()!=CCBPMRunModel.Single)
			rpt.SetValByKey("OrgNo",WebUser.getOrgNo());
		rpt.Insert();

		//  rpt.InsertAsNo(rpt.OID);
		Dev2Interface.WriteTrack(frmID,fb.getName(), rpt.getNo(), FrmActionType.Create, "创建记录");
		return rpt.getNo();
	}
	public static String CreateBlankEntityNoName(String frmID, String userNo, Hashtable htParas) throws Exception {
		return CreateBlankEntityNoName(frmID, userNo, htParas,null,null);
	}
	/// 创建一个空白的实体.
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="userNo"></param>
	/// <param name="htParas"></param>
	/// <returns></returns>
	public static String CreateBlankEntityNoName(String frmID, String userNo, Hashtable htParas,DataSet dsDtls, DataSet dsAths) throws Exception {
		if (userNo == null)
			userNo = WebUser.getNo();
		//获取RDT的格式
		MapAttrDT mapAttr = new MapAttrDT();
		mapAttr.Retrieve(MapAttrAttr.MyPK,frmID+"_RDT");
		String rdt = DataType.getCurrentDateByFormart(mapAttr.getFormatText());
		// 创建一个实体, 先检查一下是否有空白的数据.
		GEEntityNoName rpt = new GEEntityNoName(frmID);
		int i = rpt.Retrieve("RecNo", userNo, "EntityState", 0);
		if (i >= 1)
		{
			if (htParas != null)
				rpt.Copy(htParas);

			rpt.SetValByKey("RDT", rdt);
			if(SystemConfig.getCCBPMRunModel()!=CCBPMRunModel.Single)
				rpt.SetValByKey("OrgNo",WebUser.getOrgNo());
			rpt.Update();
			return rpt.getNo(); //如果有空白的数据，就返回给他.
		}


		//执行copy数据.
		if (htParas != null)
			rpt.Copy(htParas);

		FrmEntityNoName fb = new FrmEntityNoName(frmID);

		//更新基础的数据到表单表.
		rpt.SetValByKey("EntityState", 0);
		rpt.SetValByKey("RecNo", WebUser.getNo());
		rpt.SetValByKey("RecName", WebUser.getName());
		rpt.SetValByKey("DeptNo", WebUser.getDeptNo());
		rpt.SetValByKey("OrgNo", WebUser.getOrgNo());
		rpt.SetValByKey("RDT", rdt);

		//设置编号生成规则.
		rpt.getEnMap().setCodeStruct(fb.getBillNoFormat()); // "4";//  fb.BillNoFormat;
		int noGenerModel = fb.GetValIntByKey("NoGenerModel");
		if(noGenerModel == 0)
			rpt.SetValByKey("No", rpt.GenerNewNoByKey("No"));
		if(noGenerModel == 2 || noGenerModel == 3){
			rpt.SetValByKey("No", GenerBillNoForEn(fb.getBillNoFormat(), null, frmID));
		}
//		if(noGenerModel == 3){
//			rpt.SetValByKey("No", rpt.GenerNewNoByKey("No")); //暂时处理
//		}
		if(noGenerModel == 4)
			rpt.SetValByKey("No", DBAccess.GenerGUID());
		//rpt.SetValByKey("Title", gb.Title);

		rpt.ResetDefaultVal();
		if(SystemConfig.getCCBPMRunModel()!=CCBPMRunModel.Single)
			rpt.SetValByKey("OrgNo",WebUser.getOrgNo());

		//调用重写事件.
		bp.wf.OverrideEvent.FrmEntity_BeforeInsert(frmID, rpt.getNo(), rpt);
		rpt.Insert();
		bp.wf.OverrideEvent.FrmEntity_AfterInsert(frmID, rpt.getNo(), rpt);

		if(dsDtls!=null || dsAths!=null){
			MapData md = new MapData(frmID);
			MyEntityNoName_SaveExt(rpt.GetValStrByKey("No"),md,dsDtls,dsAths);
		}

		boolean isIsLoadPriData = fb.GetValBooleanByKey("IsLoadPriData",false);
		if (isIsLoadPriData){
			/* 如果需要从上一个实例上copy数据. */
			String sql = "SELECT No FROM " + fb.getPTable() + " WHERE RecNo='" + WebUser.getNo() + "' AND No!=" +rpt.getNo() + " AND EntityState>0 ORDER BY RDT DESC";
			SFDBSrc sfdbSrc = rpt.getHisDBSrc();
			String noPri = sfdbSrc.RunSQLReturnString(sql, "0");
			if(noPri.equals("0")==false){
				GEEntityNoName en = new GEEntityNoName(frmID);
				en.setNo(noPri);
				en.RetrieveFromDBSources();
				for (Attr attr : rpt.getEnMap().getAttrs())
				{
					Object obj = en.GetValByKey(attr.getKey());
					if (obj == null)
						continue;
					if (Objects.equals(attr.getKey(), "No") || Objects.equals(attr.getKey(), "EntityState") || Objects.equals(attr.getKey(), "RDT") )
						continue;
					rpt.SetValByKey(attr.getKey(), obj);
				}
				rpt.SetValByKey("EntityState", 0);
				rpt.Update();
				BillOrEntiyNoName_CopyData(frmID,noPri,rpt.getNo());
				//
			}
		}


		Dev2Interface.WriteTrack(frmID,fb.getName(), rpt.getNo(), FrmActionType.Create, "创建记录");
		return rpt.getNo();
	}


	/**
	 单据/实体赋值上一笔数据
	 @param frmID
	 @param fromPKVal
	 @param toPKVal
	 */
	private static void BillOrEntiyNoName_CopyData(String frmID, String fromPKVal, String toPKVal) throws Exception {

		MapDtls mapDtls = new MapDtls();
		mapDtls.Retrieve(MapDtlAttr.FK_MapData,frmID);
		///#region  复制从表信息.
		FrmAttachmentDBs athDBs = null;
		for (MapDtl dtl : mapDtls.ToJavaList())
		{
			//获取明细数据。
			GEDtls gedtls = new GEDtls(dtl.getNo());
			gedtls.Retrieve(GEDtlAttr.RefPK, fromPKVal,GEDtlAttr.OID);

			for (GEDtl gedtl : gedtls.ToJavaList())
			{
				GEDtl dtCopy = new GEDtl(dtl.getNo());
				dtCopy.Copy(gedtl);
				dtCopy.setRefPK(toPKVal);
				dtCopy.InsertAsOID(DBAccess.GenerOID(dtl.getPTable()));
				//从表存在字段附件
				athDBs = new FrmAttachmentDBs(dtl.getNo(), String.valueOf(gedtl.getOID()));
				if (!athDBs.isEmpty())
				{
					for (FrmAttachmentDB athDB : athDBs.ToJavaList())
					{
						FrmAttachmentDB athDB_N = new FrmAttachmentDB();
						athDB_N.Copy(athDB);
						athDB_N.setRefPKVal( String.valueOf(dtCopy.getOID()));
						athDB_N.setMyPK(DBAccess.GenerGUID());
						athDB_N.DirectInsert();
					}
				}

			}
		}

		///#region  复制附件信息
		//获得当前流程数节点数据.
		athDBs = new FrmAttachmentDBs(frmID, fromPKVal);
		for (FrmAttachmentDB athDB : athDBs.ToJavaList())
		{
			FrmAttachmentDB athDB_N = new FrmAttachmentDB();
			athDB_N.Copy(athDB);
			athDB_N.setRefPKVal(toPKVal);
			athDB_N.setMyPK(DBAccess.GenerGUID());
			athDB_N.DirectInsert();
		}
	}

	public static String MyEntityNoName_Save(String frmID, String no,Hashtable ht,DataSet dsDtls, DataSet dsAths) throws Exception {
		//执行保存.
		MapData md = new MapData(frmID);
		GEEntityNoName rpt = new GEEntityNoName(frmID, no);
		if(ht!=null){
			for (Object item : ht.keySet()) {
				if (item == null)
					continue;
				rpt.SetValByKey(item.toString(), ht.get(item));
			}
		}
		// 处理变量，这个rpt2有可能会重新查询.
		GEEntityNoName rpt2 = new GEEntityNoName(frmID);
		rpt2.setRow((Row) rpt.getRow().clone());
		//执行保存前事件
		ExecEvent.DoFrm(md, EventListFrm.SaveBefore, rpt2, null);

		rpt.setNo(no);
		rpt.SetValByKey("EntityState", 2); //设置编辑中.
		rpt.Update();

		// 保存动态列：GEEntityNoName 的 Map 只有静态字段，CCForm 动态添加的字段需要额外处理
		if (ht != null) {
			// 获取 GEEntityNoName 已知的字段
			Attrs enAttrs = rpt.getEnMap().getAttrs();
			// 从 Sys_MapAttr 读取 CCForm 动态字段
			MapAttrs mapAttrs = new MapAttrs();
			mapAttrs.Retrieve(MapAttrAttr.FK_MapData, frmID);

			String pTable = md.getPTable();
			String enPK = md.getEnPK();
			if (DataType.IsNullOrEmpty(enPK)) enPK = "No";

			for (MapAttr mapAttr : mapAttrs.ToJavaList()) {
				String key = mapAttr.getKeyOfEn();
				// 跳过实体本身已有的字段
				if (enAttrs.contains(key))
					continue;
				// 跳过 ht 中没有传的字段
				if (!ht.containsKey(key))
					continue;

				Object val = ht.get(key);
				String sqlVal;
				if (val == null || val.toString().isEmpty()) {
					sqlVal = "NULL";
				} else {
					// URL 解码
					String strVal = java.net.URLDecoder.decode(val.toString(), "UTF-8");
					sqlVal = "'" + strVal.replace("'", "''") + "'";
				}
				String sql = "UPDATE " + pTable + " SET " + key + "=" + sqlVal + " WHERE " + enPK + "='" + no.replace("'", "''") + "'";
				DBAccess.RunSQL(sql);
			}
		}

		MyEntityNoName_SaveExt(no,md,dsDtls,dsAths);
		Dev2Interface.WriteTrack(frmID,md.getName(), no, FrmActionType.Save, "信息保存",rpt);
		//执行保存后事件
		String result = ExecEvent.DoFrm(md, EventListFrm.SaveAfter, rpt, null);
		if(DataType.IsNullOrEmpty(result) == false)
			return "数据保存成功,执行事件获取信息："+result;
		return "保存成功.";
	}

	public static String MyEntityNoName_SaveExt(String refPKVal,MapData mapData,DataSet dsDtls, DataSet dsAths){
		try{
			///#region 保存从表
			if (dsDtls != null) {
				MapDtls mapDtls = mapData.getMapDtls();
				//保存从表
				for (DataTable dt : dsDtls.Tables) {
					for (MapDtl dtl : mapDtls.ToJavaList()) {
						if (dt.TableName.equals(dtl.getNo()) == false) {
							if (DataType.IsNullOrEmpty(dtl.getAlias()) == true)
								continue;
							if (DataType.IsNullOrEmpty(dtl.getAlias()) == false && dt.TableName.equals(dtl.getAlias()) == false)
								continue;
						}

						//获取dtls
						GEDtls daDtls = new GEDtls(dtl.getNo());
						daDtls.Delete(GEDtlAttr.RefPK, refPKVal); // 清除现有的数据.

						// 为从表复制数据.
						for (DataRow dr : dt.Rows) {
							bp.en.Entity tempVar = daDtls.getNewEntity();
							GEDtl daDtl = tempVar instanceof GEDtl ? (GEDtl) tempVar : null;
							daDtl.setRefPK(String.valueOf(refPKVal));
							//明细列.
							for (DataColumn dc : dt.Columns) {
								//设置属性.
								daDtl.SetValByKey(dc.ColumnName, dr.getValue(dc.ColumnName));
							}

							daDtl.ResetDefaultVal(null, null, 0);

							daDtl.setRefPK(refPKVal);
							daDtl.setRDT(DataType.getCurrentDateTime());

							//执行保存.
							daDtl.InsertAsOID(DBAccess.GenerOID(dtl.getPTable())); //插入数据.
						}
					}
				}
			}

			//#region 保存附件.
			if (dsAths != null) {
				FrmAttachments aths = mapData.getFrmAttachments();
				//定义对象.
				FrmAttachmentDBs dbs = new FrmAttachmentDBs();
				//保存从表
				for (DataTable dt : dsAths.Tables) {
					for (FrmAttachment ath : aths.ToJavaList()) {
						if (dt.TableName.equals(ath.getNoOfObj()) == false)
							continue;

						dbs.Delete(FrmAttachmentDBAttr.RefPKVal, refPKVal); // 清除现有的数据.

						//临时路径
						String rootTempPath = SystemConfig.getPathOfTemp() + refPKVal;
						if ((new File(rootTempPath)).isDirectory() == false) {
							(new File(rootTempPath)).mkdirs();
						}



						// 复制数据.
						for (DataRow dr : dt.Rows) {
							String fileName = dr.getValue("FileName") == null ? "" : dr.getValue("FileName").toString(); //文件名称.
							String fileUrl = dr.getValue("FileUrl") == null ? "" : dr.getValue("FileUrl").toString();  //文件路径. http://xxx.xxx.xxx/myfile.doc;
							if (DataType.IsNullOrEmpty(fileUrl) == true || DataType.IsNullOrEmpty(fileName) == true)
								return "err@附件的存储的URL或者附件名称不能为空";
							try {
								//1.下载文件到本机.
								RequestAttributes requestAttributes = RequestContextHolder.getRequestAttributes();
								String tempPath = rootTempPath + "/" + fileName;
								String mypk = DBAccess.GenerGUID();
								//把流程信息表发送过去.
								ThreadPoolTaskExecutor threadPoolTaskExecutor = JflowThreadPoolTaskExecutor.getInstance();
								// 提交下载任务给线程池
								threadPoolTaskExecutor.submit(new Callable<Boolean>() {
									@Override
									public Boolean call() throws Exception {
										RequestContextHolder.setRequestAttributes(requestAttributes);
										try {
											URL url = new URL(fileUrl);
											HttpURLConnection con = (HttpURLConnection) url.openConnection();
											// 注意：这里不应该设置con.setRequestMethod(con.getRequestMethod());，因为默认就是GET方法
											// 除非你需要显式地改变它（比如设置为POST）
											con.setRequestProperty("User-Agent", "Mozilla/4.76");
											con.setRequestProperty("connection", "keep-alive");

											BufferedInputStream in = new BufferedInputStream(con.getInputStream());
											File file = new File(tempPath);
											if (!file.exists()) {
												file.createNewFile();
											}
											BufferedOutputStream bos = new BufferedOutputStream(new FileOutputStream(file));

											byte[] buffer = new byte[1024];
											int bytesRead;
											while ((bytesRead = in.read(buffer)) != -1) {
												bos.write(buffer, 0, bytesRead);
											}

											in.close();
											bos.close();
											float fileSize = (float) file.length() / 1024;
											DBAccess.RunSQL("UPDATE Sys_FrmAttachmentDB SET FileSize=" + fileSize + " Where MyPK='" + mypk + "'");
											System.out.println("File downloaded to: " + tempPath);
											//保存附件到服务器
											// bp.wf.Dev2Interface.CCForm_AddAth(gwf.getNodeID(), gwf.getFlowNo(), workID, this.athMyPK, this.frmID, tempPath, fileName, null, gwf.getFID(), gwf.getPWorkID());
											//file.delete();

										} catch (Exception e) {
											Log.DebugWriteError("err@下载附件出现错误:"+e.getMessage());
										}
										return true;
									}
								});
								//executorService.submit(new AthDownloadTask(fileUrl, tempPath,mypk));
								File info = new File(tempPath);

								FrmAttachmentDB athDB = new FrmAttachmentDB();
								athDB.setMyPK(mypk);
								athDB.setSort("");
								athDB.setNodeID(0);
								athDB.setRefPKVal(refPKVal);
								athDB.setFrmID(ath.getFrmID());
								athDB.setFKFrmAttachment(ath.getMyPK());
								athDB.setFileName(fileName);
								athDB.setFileExts(fileName.substring(fileName.lastIndexOf(".")));

								athDB.setFileSize((float) info.length());
								if (ath.getAthSaveWay() == AthSaveWay.SaveLink)
									athDB.setFileFullName(fileUrl);
								else
									athDB.setFileFullName(tempPath);
								athDB.setRDT(DataType.getCurrentDateTimess());
								athDB.setRec(WebUser.getNo());
								athDB.setRecName(WebUser.getName());
								athDB.setDeptNo(WebUser.getDeptNo());
								athDB.setDeptName(WebUser.getDeptName());
								athDB.SetValByKey(FrmAttachmentDBAttr.NoOfObj, ath.getNoOfObj());
								athDB.Insert();

							} catch (Exception ex) {
							}
						}
					}
				}
			}
			//#endregion 保存附件.
		} catch (Exception ex) {
			throw new RuntimeException("err@保存错误:" + ex.getMessage() + ", 技术信息：" + ex.getStackTrace());
		}
		return "保存成功";
    }
	public static String Bill_Send(String frmID, long workID ){
		return Bill_Send(frmID, workID,  null);
	}
	/// <summary>
	/// 执行发送
	/// </summary>
	/// <param name="frmID">节点ID</param>
	/// <param name="workID">工作ID</param>
	/// <param name="toEmpNo">到达的人员编号,如果为空就按照默认的来设置。</param>
	/// <returns>返回执行结果</returns>
	public static String Bill_Send(String frmID, long workID, String toEmpNo)
	{
         //   #region 处理将要发送到的人员.
		if (DataType.IsNullOrEmpty(toEmpNo) == true)
		{
			String sql = "SELECT EmpNo FROM Frm_GenerBillWorker WHERE WorkID=" + workID + " ORDER BY Idx";
			DataTable dt = DBAccess.RunSQLReturnTable(sql);
			if (dt.Rows.size() == 0)
			{
			}
		}
		//    #endregion 处理将要发送到的人员.
		return "";
	}
	/// <summary>
	/// 设置审核模式: 启动单据后设置审核模式.
	/// </summary>
	/// <param name="frmID">表单信息</param>
	/// <param name="workID">工作ID</param>
	/// <param name="toEmpNo">设置内容</param>
	/// <returns></returns>
	public static String Bill_InitBillCheckModel(String frmID, long workID) throws Exception {
		FrmBill frmBill = new FrmBill(frmID);

		//如果没有设置审核模式.
		if (frmBill.getBillCheckModel().equals("None") || frmBill.getBillCheckModel().equals("0") || DataType.IsNullOrEmpty(frmBill.getBillCheckModel()))
		{
			return "info@当前没有设置审核模式.";
		}
		//按照固定人员审核.
		if (frmBill.getBillCheckModel().equals("ByEmpNos") == true)
		{
			String empNos = frmBill.getBillCheckTag();
			return Bill_CheckerGoToOrder(frmID, workID, empNos);
		}

		//按照SQL固定人员审核.
		if (frmBill.getBillCheckModel().equals("BySQL") == true)
		{
			String sql = frmBill.getBillCheckTag();
			GEEntity en = new GEEntity(frmID, workID);

			sql = bp.wf.Glo.DealSQLExp(sql, en, null);
			DataTable dt = DBAccess.RunSQLReturnTable(sql);
			String empNos = "";
			for (DataRow dr : dt.Rows)
			{
				empNos += dr.getValue(0).toString() + ",";
			}
			return Bill_CheckerGoToOrder(frmID, workID, empNos);
		}

		//按照：流程审核.
		if (frmBill.getBillCheckModel().equals("ByFlowNo") == true)
		{
			String flowNo = frmBill.getBillCheckTag();
			GEEntity en = new GEEntity(frmID, workID);

			long flowWorkID = en.GetParaInt("WorkID", 0);

			//创建一个空白的workid.
			if (flowWorkID == 0)
				flowWorkID = bp.wf.Dev2Interface.Node_CreateBlankWork(flowNo);

			//设置参数.
			bp.wf.Dev2Interface.Node_SaveWork(flowWorkID, en.getRow());
			//设置草稿.
			bp.wf.Dev2Interface.Node_SetDraft(flowWorkID);

			//返回流程信息,调用流程.
			return "@FlowNo=" + flowNo + "@WorkID=" + flowWorkID;
		}
		return "";
	}
	/// <summary>
	/// 审核人预置 preplace
	/// </summary>
	/// <param name="workID">工作ID</param>
	/// <param name="empNosOfChecker"></param>
	/// <returns>执行结果</returns>
	public static String Bill_PreplaceChecker(long workID, String empNosOfChecker) throws Exception {
		GenerBill gb = new GenerBill(workID);
		if (gb.getBillState() == BillState.FlowOver)
			throw new Exception("err@该单据已经完成，您不能设置审核人员.");
		gb.SetPara("PreplaceChecker", empNosOfChecker);
		if (gb.getBillState() == BillState.Blank)
			gb.setBillState(BillState.Editing);
		gb.Update();
		return "审核人预置成功，在用户提交的时候,就显示这些处理人.";
	}
	/// <summary>
	/// 预置审核人员列表（使用接口为人员设置路径）
	/// 1. 仅仅是预置处理人，如果需要启动审批，则要调用审批流程。
	/// </summary>
	/// <param name="frmID">表单ID</param>
	/// <param name="workID">工作ID</param>
	/// <param name="empNosOfChecker">审核人员,格式为:zhangsan,lisi,wangwu</param>
	/// <returns>返回执行结果</returns>
	/// <exception cref="Exception"></exception>
	public static String Bill_CheckerInit( long workID, String empNosOfChecker) throws Exception {
		empNosOfChecker = empNosOfChecker.trim();
		GenerBill gb = new GenerBill(workID);
		if (gb.getBillState() == BillState.FlowOver)
			throw new Exception("err@该单据已经完成，您不能设置审核人员.");

		try
		{
			//删除现在已经有的人员.
			DBAccess.RunSQL("DELETE FROM Frm_GenerWorker WHERE WorkID=" + workID);
		}catch(Exception ex)
		{
			GenerWorker lis2t = new GenerWorker();
			lis2t.CheckPhysicsTable();
		}

		//检查人员是否正确？
		bp.port.Emps emps = new bp.port.Emps();
		String[] strs = empNosOfChecker.split(",");
		String err = "";
		for (String empNo : strs)
		{
			if (DataType.IsNullOrEmpty(empNo) == true)
				continue;
			bp.port.Emp emp = new bp.port.Emp();
			emp.setNo (empNo);
			if (emp.RetrieveFromDBSources() == 0)
			{
				err += " 人员账号错误:[" + empNo + "],不存在.";
			}
			emps.AddEntity(emp); //增加进去.
		}
		if (DataType.IsNullOrEmpty(err) == false)
			throw new Exception("设置审核人员错误:" + err);

		GenerWorker list = new GenerWorker();
		list.SetValByKey("FrmID", gb.getFrmID());
		list.SetValByKey("WorkID", workID);

		//审核人员.
		int idx = 0;
		String names = "";
		for (bp.port.Emp emp : emps.ToJavaList())
		{
			idx++;

			String mypk = workID + "_" + emp.getNo() + "_" + idx;
			list.setMyPK(mypk);
			list.SetValByKey("EmpNo", emp.getNo());

			if (idx == 1)
				list.SetValByKey("PassSta", 1); //设置第一个待办.
			else
				list.SetValByKey("PassSta", 0);
			list.Insert(); //设置审批人员.

			if (idx == 1)
				names += "" +emp.getNo()+","+ emp.getName();
			else
				names += "、" +emp.getNo()+","+ emp.getName();
		}
		String msg = "启动简易审核:下达给" + names;
		bp.ccbill.Dev2Interface.WriteTrack(gb.getFrmID(),gb.getFrmName(), String.valueOf(workID), "StartFlow", msg);
		return "启动成功.";
	}
	/// <summary>
	/// 设置审核人进行审核,进入审核队列.
	/// 1.发起审批.
	/// </summary>
	/// <param name="frmID">表单ID</param>
	/// <param name="workID">oid</param>
	/// <param name="empNosOfChecker">审核人,多个审核人用逗号分开，比如:zhangsan,lisi,wangwu</param>
	/// <returns>返回设置结果</returns>
	public static String Bill_CheckerGoToOrder(String frmID, long workID, String empNosOfChecker) throws Exception {
		empNosOfChecker = empNosOfChecker.trim();
		empNosOfChecker = empNosOfChecker.replace(",,", ",");
		empNosOfChecker = empNosOfChecker.replace(",,", ",");
		empNosOfChecker = empNosOfChecker.replace(",,", ",");

		GenerBill gb = new GenerBill(workID);
		if (gb.getBillState() == BillState.FlowOver)
			throw new Exception("err@该单据已经完成，您不能设置审核人员.");
		try
		{
			//删除现在已经有的人员.
			DBAccess.RunSQL("DELETE FROM Frm_GenerWorker WHERE WorkID=" + workID);
		}
		catch (Exception ex)
		{
			GenerWorker lis2t = new GenerWorker();
			lis2t.CheckPhysicsTable();
		}

		//检查人员是否正确？
		bp.port.Emps emps = new bp.port.Emps();
		String[] strs = empNosOfChecker.split(",");
		String err = "";
		for (String empNo : strs)
		{
			if (DataType.IsNullOrEmpty(empNo) == true)
				continue;
			bp.port.Emp emp = new bp.port.Emp();
			emp.setNo(empNo);
			if (emp.RetrieveFromDBSources() == 0)
			{
				err += "\t\n人员账号错误:[" + empNo + "],不存在.";
			}
			emps.AddEntity(emp); //增加进去.
		}
		if (DataType.IsNullOrEmpty(err) == false)
			throw new Exception("err@设置审核人员错误:" + err);

		GenerWorker list = new GenerWorker();
		list.SetValByKey("FrmID", frmID);
		list.SetValByKey("WorkID", workID);
		list.SetValByKey("EmpNo", WebUser.getNo());
		list.SetValByKey("EmpName", WebUser.getName()); //设置人员.
		list.SetValByKey("DeptNo", WebUser.getDeptNo());
		list.SetValByKey("DeptName", WebUser.getDeptName());
		list.SetValByKey("Idx", 0); //设置顺序号.
		list.SetValByKey("PassSta", 2); //审核通过.
		list.SetValByKey("CheckerNote", "发起审核"); //审核通过.
		list.SetValByKey("RDT", DataType.getCurrentDateTime()); //审核通过.
		list.SetValByKey("SendDT", DataType.getCurrentDateTime()); //审核日期.
		list.SetValByKey("MyPK", workID + "_" + WebUser.getNo() + "_0"); //设置主键.
		list.Insert();

		list.SetValByKey("SendDT", "无"); //审核日期.

		//审核人员.
		int idx = 0;
		String names = "";
		String currNos = "";
		String currNames = "";
		String currNoNames = "";
		for (bp.port.Emp emp : emps.ToJavaList())
		{
			idx++;
			String mypk = workID + "_" + emp.getNo() + "_" + idx;
			list.setMyPK(mypk);
			list.SetValByKey("EmpNo", emp.getNo());
			list.SetValByKey("EmpName", emp.getName()); //设置人员.
			list.SetValByKey("DeptNo", emp.getDeptNo());
			list.SetValByKey("DeptName", emp.getDeptText());
			list.SetValByKey("Idx", idx); //设置顺序号.

			if (idx == 1)
				list.SetValByKey("PassSta", 0); //设置第一个待办.
			else
				list.SetValByKey("PassSta", 1); //等待审核.
			list.Insert(); //设置审批人员.

			if (idx == 1)
			{
				currNos = emp.getNo();
				currNames = emp.getName();
				names += "" + emp.getName();
				currNoNames += emp.getNo() + "," + emp.getName() + ";";
			}
			else {
				names += "、" + emp.getName();
				currNoNames += emp.getNo() + "," + emp.getName() + ";";
			}
		}

		gb.setBillState(BillState.Checking);
		//设置当前审核人的信息.
		gb.SetValByKey(GenerBillAttr.CurrIdx, 1);
		gb.SetValByKey(GenerBillAttr.CurrCheckerNos, currNos);
		gb.SetValByKey(GenerBillAttr.CurrCheckerNames, currNames);
		gb.SetValByKey(GenerBillAttr.Emps, WebUser.getNo()+","+WebUser.getName()+";");
		gb.Update();  //设置审核状态.

		String msg = "启动简易审核:下达给:" + currNoNames;
		bp.ccbill.Dev2Interface.WriteTrack(frmID,gb.getFrmName(), String.valueOf(workID), "StartFlow", msg);
		return  msg;
	}


	/**
	 创建一个实体ID

	 @param frmID 实体ID
	 @param userNo 用户编号
	 @param htParas 参数
	 @return 一个实例的workid
	*/
	public static long CreateBlankDictID(String frmID, String userNo, Hashtable htParas) throws Exception {
		if (userNo == null)
		{
			userNo = WebUser.getNo();
		}
		// log
		JSONObject log = new JSONObject();
		log.put("frmID", frmID);
		log.put("userNo", userNo);
		log.put("params", JSONObject.fromObject(htParas));
		bp.sys.base.Glo.WriteUserLog(log.toString(), "低代码创建实体");
		// end
		// 创建一个实体, 先检查一下是否有空白的数据.
		GERpt rpt = new GERpt(frmID);
		int i = rpt.Retrieve("Starter", userNo, "BillState", 0);
		if (i >= 1)
		{
			if (htParas != null)
			{
				rpt.Copy(htParas);
			}

			rpt.SetValByKey("RDT", DataType.getCurrentDate());
			if(SystemConfig.getCCBPMRunModel()!=CCBPMRunModel.Single)
				rpt.SetValByKey("OrgNo",WebUser.getOrgNo());
			rpt.setFID(0);
			rpt.Update();
			return rpt.getOID(); //如果有空白的数据，就返回给他.
		}


		//执行copy数据.
		if (htParas != null)
		{
			rpt.Copy(htParas);
		}

		FrmDict fb = new FrmDict(frmID);

		//更新基础的数据到表单表.
		rpt.SetValByKey("BillState", 0);
		rpt.SetValByKey("Starter", WebUser.getNo());
		rpt.SetValByKey("StarterName", WebUser.getName());
		rpt.SetValByKey("DeptNo", WebUser.getDeptNo());
		rpt.SetValByKey("DeptName", WebUser.getDeptName());
		rpt.SetValByKey("RDT", DataType.getCurrentDate());
		if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
			rpt.SetValByKey("OrgNo", WebUser.getOrgNo());
		//设置编号生成规则.
		//rpt.getEnMap().setCodeStruct(fb.getBillNoFormat());

		//rpt.SetValByKey("Title", gb.Title);
		String title = Dev2Interface.GenerTitle(fb.getTitleRole(), rpt);
		rpt.SetValByKey("Title", title);
		//rpt.SetValByKey("BillNo", rpt.GenerNewNoByKey("BillNo", null));
		rpt.setOID(DBAccess.GenerOID("WorkID"));
		rpt.ResetDefaultVal(null, null, 0);
		rpt.setFID(0);
		rpt.InsertAsOID(rpt.getOID());

		//生成单据编号.
		String billNo = Dev2Interface.GenerBillNo(fb.getBillNoFormat(), String.valueOf(rpt.getOID()), rpt, fb.getNo());
		rpt.SetValByKey("BillNo", billNo);
		rpt.Update(); //更新.

		GenerBill gb = new GenerBill();
		gb.setTitle(title);
		gb.setBillNo(billNo);
		gb.setWorkID(rpt.getOID());
		gb.setStarter(WebUser.getNo());
		gb.setStarterName(WebUser.getName());
		gb.setBillState(BillState.Blank);
		gb.setDeptName(WebUser.getDeptName());
		gb.setDeptNo(WebUser.getNo());
		gb.setFrmID(fb.getNo());
		gb.setFrmName(fb.getName());
		gb.Insert();

		bp.ccbill.Dev2Interface.WriteTrack(frmID,fb.getName(), String.valueOf(rpt.getOID()), FrmActionType.Create, "创建记录");

		return rpt.getOID();
	}

	/// <summary>
	/// 保存工作
	/// </summary>
	/// <param name="workID">单据ID</param>
	/// <param name="bodyData">主表数据:@Key1=Field1@Key2=Field2</param>
	/// <param name="dsDtls">从表:支持多个从表.</param>
	/// <param name="dsAths">附件:支持多个附件.</param>
	/// <returns>返回执行结果</returns>
	public static String Bill_Save(long workID, String bodyData, DataSet dsDtls , DataSet dsAths) throws Exception {
         // 1. 赋值+保存主表数据.
		GenerBill gb = new GenerBill(workID);
		FrmBill fb = new FrmBill(gb.getFrmID());
		if (DataType.IsNullOrEmpty(fb.getBillCheckModel()) == true || fb.getBillCheckModel().equals("None") || gb.getBillState() == BillState.Blank
				|| gb.getBillState() == BillState.Draft)
			gb.setBillState(BillState.Editing);


		GEEntityOID wk = new GEEntityOID(gb.getFrmID(), workID);
		AtPara ap = new AtPara(bodyData);
		//Attrs attrs = wk.EnMap.Attrs;
		for (String str : ap.getHisHT().keySet())
		{
			switch (str)
			{
				case GERptAttr.OID:
				case WorkAttr.MD5:
				case WorkAttr.Emps:
				case GERptAttr.FID:
				case GERptAttr.FK_Dept:
				case GERptAttr.Rec:
				case GERptAttr.Title:
					continue;
				default:
					break;
			}
			if (wk.getRow().containsKey(str))
			{
				wk.SetValByKey(str, ap.getHisHT().get(str));
			}
			else
			{
				wk.getRow().put(str, ap.getHisHT().get(str));
			}
		}
		wk.setOID(workID);
		//  en.Rec = WebUser.No;
		// en.SetValByKey(GERptAttr.FK_Dept, WebUser.DeptNo);
		//    ExecEvent.DoFrm(gb.FrmID EventListFrm.SaveBefore, en);
		wk.SetValByKey("BillState", gb.getBillState().getValue());
		wk.Update();

		if (dsDtls != null)
		{
			MapDtls dtls = new MapDtls(gb.getFrmID());

			//保存从表
			for (DataTable dt : dsDtls.Tables)
			{
				for (MapDtl dtl : dtls.ToJavaList())
				{
					if (dt.TableName.equals(dtl.getNo()) == false)
					{
						if (DataType.IsNullOrEmpty(dtl.getAlias()) == true)
							continue;
						if (DataType.IsNullOrEmpty(dtl.getAlias()) == false && dt.TableName.equals(dtl.getAlias()) == false)
							continue;
					}

					//获取dtls
					GEDtls daDtls = new GEDtls(dtl.getNo());
					daDtls.Delete(GEDtlAttr.RefPK, workID); // 清除现有的数据.

					// 为从表复制数据.
					for (DataRow dr : dt.Rows)
					{
						GEDtl daDtl = (GEDtl) daDtls.getNewEntity();
						daDtl.setRefPK(String.valueOf(workID));
						//明细列.
						for (DataColumn dc : dt.Columns)
						{

							//设置属性.
							daDtl.SetValByKey(dc.ColumnName, dr.getValue(dc.ColumnName));
						}

						daDtl.ResetDefaultVal();

						daDtl.setRefPK(String.valueOf(workID));
						daDtl.setRDT(DataType.getCurrentDataTime());

						//执行保存.
						daDtl.InsertAsOID(DBAccess.GenerOID(dtl.getPTable())); //插入数据.
					}
				}
			}
		}
		if (dsAths != null)
		{
			//定义对象.
			FrmAttachmentDBs dbs = new FrmAttachmentDBs();
			FrmAttachments aths = new FrmAttachments(gb.getFrmID());
			//保存从表
			for (DataTable dt : dsAths.Tables)
			{
				for (FrmAttachment ath : aths.ToJavaList())
				{
					if (dt.TableName.equals(ath.getNoOfObj()) == false)
						continue;
					if (ath.getFrmID().equals(gb.getFrmID()) == false)
						continue;

					dbs.Delete(FrmAttachmentDBAttr.RefPKVal, workID, FrmAttachmentDBAttr.FK_FrmAttachment, gb.getFrmID() + "_" + dt.TableName); // 清除现有的数据.
					//临时路径
					String rootTempPath = SystemConfig.getPathOfTemp() + workID;
					Path path = Paths.get(rootTempPath);
					if (!Files.exists(path))
						Files.createDirectories(path); // 创建目录（包括所有不存在的父目录）
					String pkval = String.valueOf(workID);

					// 复制数据.
					for (DataRow dr : dt.Rows)
					{

						String fileName = dr.getValue(0).toString(); //文件名称. 我的附件.
						String fileUrl = dr.getValue(0).toString();  //文件路径. http://xxx.xxx.xxx/myfile.doc;
						if (DataType.IsNullOrEmpty(fileUrl) == true || DataType.IsNullOrEmpty(fileName) == true)
							return "err@附件的存储的URL或者附件名称不能为空";
						//保存数据.
						if (ath.getAthSaveWay() == AthSaveWay.SaveLink)
						{
							FrmAttachmentDB athDB = new FrmAttachmentDB();
							athDB.setMyPK(DBAccess.GenerGUID());
							athDB.setSort("");
							//  athDB.NodeID = gwf.NodeID;
							athDB.setRefPKVal(pkval);
							athDB.setFrmID(ath.getFrmID());
							athDB.setFKFrmAttachment(ath.getMyPK());
							athDB.setFileName(fileName);
							athDB.setFileExts(fileName.substring(fileName.lastIndexOf(".")));

							URL url = new URL(fileUrl);
							URLConnection connection = url.openConnection();

							if (connection instanceof HttpURLConnection) {
								((HttpURLConnection) connection).setRequestMethod("HEAD");
							}

							long contentLength = connection.getContentLengthLong();
							float len = (float) (contentLength / 1024.0);

							if (connection instanceof HttpURLConnection) {
								((HttpURLConnection) connection).disconnect();
							}
							athDB.setFileSize(len);
							athDB.setFileFullName(fileUrl);
							athDB.setRDT(DataType.getCurrentDateTime());
							athDB.setRec(WebUser.getNo());
							athDB.setRecName(WebUser.getName());
							athDB.setDeptNo(WebUser.getDeptNo());
							athDB.setDeptName(WebUser.getDeptName());
							athDB.Insert();
							continue;
						}
						try
						{
							//1.下载文件到本机.
							String tempPath = rootTempPath + "/" + fileName;
							HttpClientUtil.HttpDownloadFile(fileUrl,tempPath);

							//保存附件到服务器
							bp.wf.Dev2Interface.CCForm_AddAth(0,gb.getFrmID(),workID,ath.getMyPK(),ath.getFrmID(),tempPath,fileName,"",0);

						}
						catch (Exception ex)
						{
						}
					}
				}
			}
		}

		gb.Update();

		return "保存成功.";
	}

	/**
	 保存实体数据

	 @param frmID 表单ID
	 @param workid 工作ID
	 @param htParas 参数数据
	 @return
	*/
	public static void SaveDictWork(String frmID, long workid, Hashtable htParas) throws Exception {
		// 创建一个实体, 先检查一下是否有空白的数据.
		GERpt rpt = new GERpt(frmID);
		rpt.setOID(workid);
		if (rpt.RetrieveFromDBSources() == 0)
		{
			if (htParas != null)
			{
				rpt.Copy(htParas);
			}

			//设置编号生成规则.
			FrmBill fb = new FrmBill(frmID);
			rpt.getEnMap().setCodeStruct(fb.getBillNoFormat());
			rpt.SetValByKey("BillNo", rpt.GenerNewNoByKey("BillNo", null));
			rpt.InsertAsOID(workid);
		}
		else
		{
			//执行copy数据.
			if (htParas != null)
			{
				rpt.Copy(htParas);
			}
		}

		//更新基础的数据到表单表.
		rpt.SetValByKey("BillState", 100);
		rpt.SetValByKey("Starter", WebUser.getNo());
		rpt.SetValByKey("StarterName", WebUser.getName());
		rpt.SetValByKey("FK_Dept", WebUser.getDeptNo());
		rpt.SetValByKey("RDT", DataType.getCurrentDate());
		rpt.Update();

		bp.ccbill.Dev2Interface.WriteTrack(frmID,"", String.valueOf(workid), FrmActionType.Save, "执行保存");

	}
	/*保存实体数据

	@param frmID 表单ID
	@param workid 工作ID
	@param htParas 参数数据
	 @return
			 */
	public static void SaveBillWork(String frmID, long workid, Hashtable htParas) throws Exception {

		// 创建一个实体, 先检查一下是否有空白的数据.
		GERpt rpt = new GERpt(frmID);
		rpt.setOID(workid);
		FrmBill fb = new FrmBill(frmID);
		if (rpt.RetrieveFromDBSources() == 0)
		{
			if (htParas != null)
			{
				rpt.Copy(htParas);
			}

			//设置编号生成规则.

			rpt.setBillNo(bp.ccbill.Dev2Interface.GenerBillNo(fb.getBillNoFormat(), String.valueOf(workid), rpt, fb.getPTable()));
			rpt.setTitle(Dev2Interface.GenerTitle(fb.getTitleRole(), rpt));
			rpt.InsertAsOID(workid);
		}
		else
		{
			//执行copy数据.
			if (htParas != null)
			{
				rpt.Copy(htParas);
			}
		}

		//更新基础的数据到表单表.
		rpt.SetValByKey("BillState", BillState.FlowOver.getValue());
		rpt.SetValByKey("Starter", WebUser.getNo());
		rpt.SetValByKey("StarterName", WebUser.getName());
		rpt.SetValByKey("FK_Dept", WebUser.getDeptNo());
		rpt.SetValByKey("RDT", DataType.getCurrentDate());
		rpt.Update();
		//修改Frm_GenerBill数据
		GenerBill gb = new GenerBill();
		gb.setWorkID(workid);
		int count = gb.RetrieveFromDBSources();
		if(count == 0){
			gb.setWorkID(rpt.getOID());
			gb.setStarter(WebUser.getNo());
			gb.setStarterName(WebUser.getName());
			gb.setBillState(BillState.FlowOver);
			gb.setDeptName(WebUser.getDeptName());
			gb.setDeptNo(WebUser.getNo());
		}
		gb.setTitle(rpt.getTitle());
		gb.setBillNo(rpt.getBillNo());

		gb.setFrmID(frmID);
		gb.setFrmName(fb.getName());
		if(count == 0)
			gb.Insert();
		else
			gb.Update();
		bp.ccbill.Dev2Interface.WriteTrack(frmID,"", String.valueOf(workid), FrmActionType.Save, "执行保存",rpt);

	}
	/**
	 保存
	 @param workID 工作ID
	 @return 返回保存结果
	*/
	public static String SaveBillWork(long workID) throws Exception {
		GenerBill gb = new GenerBill();
		gb.setWorkID(workID);
		int i = gb.RetrieveFromDBSources();
		if (i == 0)
			throw new Exception("err@");
		FrmBill fb = new FrmBill(gb.getFrmID());
		if (DataType.IsNullOrEmpty(fb.getBillCheckModel()) == true || fb.getBillCheckModel().equals("None") || gb.getBillState() == BillState.Blank
				|| gb.getBillState() == BillState.Draft)
			gb.setBillState(BillState.Editing);

		//创建rpt.
		GERpt rpt = new GERpt(gb.getFrmID(), workID);

		if (fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict)
		{

			gb.setTitle(rpt.getTitle());
			gb.Update();
			return "保存成功...";
		}

		//单据编号.
		if (DataType.IsNullOrEmpty(gb.getBillNo()) == true && !(fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict))
		{
			gb.setBillNo(bp.ccbill.Dev2Interface.GenerBillNo(fb.getBillNoFormat(), String.valueOf(workID), rpt, fb.getPTable()));
			//更新单据里面的billNo字段.
			if (DBAccess.IsExitsTableCol(fb.getPTable(), "BillNo") == true)
			{
				DBAccess.RunSQL("UPDATE " + fb.getPTable() + " SET BillNo='" + gb.getBillNo() + "' WHERE OID=" + workID);
			}
		}

		//标题.
		if (DataType.IsNullOrEmpty(gb.getTitle()) == true && !(fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict))
		{
			gb.setTitle(Dev2Interface.GenerTitle(fb.getTitleRole(), rpt));
			//更新单据里面的 Title 字段.
			if (DBAccess.IsExitsTableCol(fb.getPTable(), "Title") == true)
			{
				DBAccess.RunSQL("UPDATE " + fb.getPTable() + " SET Title='" + gb.getTitle() + "' WHERE OID=" + workID);
			}
		}

		gb.Update();

		//把通用的字段更新到数据库.
		rpt.setTitle(gb.getTitle());
		rpt.setBillNo(gb.getBillNo());
		rpt.SetValByKey("BillState", gb.getBillState().getValue());
		rpt.Update();

		bp.ccbill.Dev2Interface.WriteTrack(gb.getFrmID(),fb.getName(), String.valueOf(rpt.getOID()), FrmActionType.Save, "保存","", "", "", 0, 0,rpt);

		return "保存成功...";
	}
	/// <summary>
	/// 退回给指定的人
	/// </summary>
	/// <param name="workID">工作ID</param>
	/// <param name="toIdx">退回到节点</param>
	/// <param name="msg">退回信息</param>
	/// <returns>执行结果.</returns>
	public static String MyBill_ReturnWork(long workID, int toIdx, String msg) throws Exception {
		GenerBill gb = new GenerBill(workID);
		GenerWorkers wks = new GenerWorkers();
		if (toIdx == 0)
		{
			//如果退回到开始节点.
			gb.setCurrIdx( 0);
			gb.SetValByKey("CurrCheckerNos", gb.getStarter());
			gb.SetValByKey("CurrCheckerNames", gb.getStarterName());
			gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
			gb.setBillState(BillState.ReturnSta);
			String info2 = "退回成功,退回发起人[" + gb.getStarter() + "," + gb.getStarterName() + "] \t\n 退回原因:" + msg + "\t\n 退回人:" + WebUser.getNo() + "," + WebUser.getName() + " 日期:" + DataType.getCurrentDateTime();
			gb.SetValByKey("Msg", info2);
			gb.Update();

			//@0=待办@1=未开始@2=已通过@3=退回
			String sql = "UPDATE Frm_GenerWorker SET PassSta=1 WHERE WorkID=" + workID + " AND Idx > 0";
			DBAccess.RunSQL(sql);

			//设置待办.
			sql = "UPDATE Frm_GenerWorker SET PassSta=0 WHERE WorkID=" + workID + " AND Idx = 0";
			DBAccess.RunSQL(sql);

			bp.ccbill.Dev2Interface.WriteTrack(gb.getFrmID(), gb.getFrmName(), String.valueOf(workID), "ReturnWork", "退回", info2);
			return info2;
		}

		wks.Retrieve("WorkID", workID, "Idx", gb.getCurrIdx());//查询出来当前的Idx.
		if (wks.size() == 0)
			return "err@退回错误，数据错误，没有找到当前的数据.";

		GenerWorker fromWK = (GenerWorker)wks.get(0);
		fromWK.setPassSta(PassSta.UnPass.getValue());
		fromWK.setCheckerNote(msg);
		fromWK.Update(); //把退回的.

		wks.Retrieve("WorkID", workID, "Idx", toIdx);
		if (wks.size() == 0)
			return "err@退回错误，数据错误，没有找到要退回到的节点数据.";
		GenerWorker toWK = (GenerWorker)wks.get(0);
		toWK.setPassSta(PassSta.ReturnSta.getValue());
		//   toWK.CheckerNote = msg;
		toWK.Update();

		String info = "退回信息:\t\n" + msg + "\t\n退回人:" + fromWK.getEmpNo() + "," + fromWK.getEmpName() + " 时间:" + DataType.getCurrentDateTime();
		gb.setCurrIdx(toIdx);
		gb.SetValByKey("CurrCheckerNos", toWK.getEmpNo());
		gb.SetValByKey("CurrCheckerNames", toWK.getEmpName());
		gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
		gb.SetValByKey("Msg", info);
		gb.setBillState(BillState.ReturnSta); //退回中.
		gb.Update();
		bp.ccbill.Dev2Interface.WriteTrack(gb.getFrmID(), String.valueOf(workID), "ReturnWork", "退回", info);
		return "退回成功,退回到节点[" + toWK.getIdx() + "],退回给[" + toWK.getEmpNo() + "," + toWK.getEmpName() + "]";
	}
	/// <summary>
	/// 执行发送
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="workID"></param>
	/// <param name="msg"></param>
	/// <returns></returns>
	public static String MyBill_Send(String frmID, long workID, String msg,String toEmp) throws Exception {
		GenerBill gb = new GenerBill(workID);
		String mypk = gb.getWorkID() + "_" + WebUser.getNo() + "_" + gb.getCurrIdx();
		GenerWorker wk = new GenerWorker(mypk);
		wk.setMyPK(mypk);
		if (wk.RetrieveFromDBSources() == 0)
			return "err@当前表单已经到达:"+gb.getCurrCheckerNames()+",您不能在审核.";

		FrmBill frmBill = new FrmBill(frmID);
		if(frmBill.getBillCheckModel().startsWith("SelfCheck"))
			return MyBill_SelfCheckSend(frmID,workID,msg,frmBill,toEmp);

		wk.setPassSta(PassSta.Passed.getValue());
		wk.setSendDT(DataType.getCurrentDateTime());
		wk.Update();

		//写入审核意见.
		bp.ccbill.Dev2Interface.WriteTrack(frmID,gb.getFrmName(), String.valueOf(workID), "Check", msg);
		GenerWorkers lists = new GenerWorkers();
		lists.Retrieve("WorkID", workID, "Idx", gb.getCurrIdx() + 1, "PassSta", PassSta.UnPass.getValue());
		if (lists.size() != 0)
		{
			String checkerNo = "";
			String checkerNames = "";
			String toEmps = "";
			for (GenerWorker item : lists.ToJavaList())
			{
				item.setPassSta(PassSta.Checking.getValue());
				item.setRDT(DataType.getCurrentDateTime()); //设置当前的日期.
				item.Update();
				checkerNo += item.getEmpNo() + ",";
				checkerNames += item.getEmpName();
				toEmps += item.getEmpNo() + "," + item.getEmpName() + ";";
			}
			gb.setBillState(BillState.Checking);
			gb.SetValByKey("CurrIdx", gb.getCurrIdx() + 1);
			gb.SetValByKey("CurrCheckerNos", checkerNo);
			gb.SetValByKey("CurrCheckerNames", checkerNames);
			gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
			gb.SetValByKey("Sender", WebUser.getName());

			if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
				gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
			gb.Update();
			bp.ccbill.Dev2Interface.WriteTrack(frmID, String.valueOf(workID), "Send", "单据审核发送,发送给" + checkerNames, checkerNo);
			return "您已经审核完成,单据流转给:" + toEmps;
		}
		//说明到了最后一个节点了.通知发起人,让其有一个待办.
		if (lists.size() == 0)
		{
			//删除所有的数据, 保留：不然回滚以后找不到人.
			//DBAccess.RunSQL("DELETE FROM Frm_GenerWorker WHERE WorkID=" + workID);

			wk.setEmpNo(gb.getStarter());
			wk.setEmpName(gb.getStarterName());
			wk.setPassSta(PassSta.Checking.getValue()); //设置审核状态.

			mypk = gb.getWorkID() + "_" + gb.getStarter() + "_200";
			wk.SetValByKey("MyPK", mypk); //设置主键.
			wk.setWorkID(workID);
			wk.setIdx(200);
			wk.Insert(); //最后一个节点结束.

			gb.SetValByKey("Msg", "单据审核完毕通知.");
		}
		if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
			gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
		gb.setCurrIdx( 0);
		gb.SetValByKey("CurrCheckerNos", ""); //设置当前处理人为空.
		gb.SetValByKey("CurrCheckerNames", "");
		gb.setBillState(BillState.FlowOver);
		gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
		gb.Update(); //更新

		//调用事件.
		MapData md = new MapData(frmID);
		GEEntity en = new GEEntity(frmID, workID);

		//执行单据审核结束.
		String frmEvent = ExecEvent.DoFrm(md, EventListFrm.CheckOver, en);

		bp.ccbill.Dev2Interface.WriteTrack(frmID,md.getName(), String.valueOf(workID), EventListFrm.CheckOver, "审核完毕.");
		if (DataType.IsNullOrEmpty(frmEvent) == true)
			return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]";
		else
			return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]，事件消息:" + frmEvent;
	}

	public static String MyBill_SelfCheckSend(String frmID, long workID, String msg,FrmBill frmBill,String toEmp) throws Exception {
		GenerBill gb = new GenerBill(workID);
		String mypk = gb.getWorkID() + "_" + WebUser.getNo() + "_" + gb.getCurrIdx();
		GenerWorker wk = new GenerWorker(mypk);
		wk.setPassSta(PassSta.Passed.getValue());
		wk.setSendDT(DataType.getCurrentDateTime());
		wk.Update();

		//写入审核意见.
		bp.ccbill.Dev2Interface.WriteTrack(frmID,gb.getFrmName(), String.valueOf(workID), "Check", msg);
		//如果是自由模式
		if(frmBill.getBillCheckModel().equals("SelfCheck1")){
			//需要增加下一个处理的审核人
			Emp emp = new Emp(toEmp);
			wk.SetValByKey("EmpNo", emp.getNo());
			wk.SetValByKey("EmpName", emp.getName()); //设置人员.
			wk.SetValByKey("DeptNo", emp.getDeptNo());
			wk.SetValByKey("DeptName", emp.getDeptText());
			wk.SetValByKey("Idx", gb.getCurrIdx()+1)  ; //设置审核顺祥.
			wk.SetValByKey("PassSta", 0); //待审核.
			wk.SetValByKey("CheckerNote", ""); //
			wk.SetValByKey("RDT", DataType.getCurrentDateTime()); //审核通过.
			wk.SetValByKey("SendDT", ""); //审核日期.
			wk.SetValByKey("MyPK", workID + "_" + emp.getNo() + "_"+wk.getIdx()); //设置主键.
			wk.Insert();

			if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
				gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
			gb.setBillState(BillState.Checking);
			//设置当前审核人的信息.
			gb.SetValByKey(GenerBillAttr.CurrIdx, wk.getIdx());
			gb.SetValByKey(GenerBillAttr.CurrCheckerNos, emp.getNo());
			gb.SetValByKey(GenerBillAttr.CurrCheckerNames, emp.getName());
			gb.Update();  //设置审核状态.
			bp.ccbill.Dev2Interface.WriteTrack(frmID, String.valueOf(workID), "Send", "单据审核发送,发送给" + emp.getNo()+","+emp.getName(), emp.getNo());
			return "您已经审核完成,单据流转给:" + emp.getName();
		}
		//抢办模式
		if(frmBill.getBillCheckModel().equals("SelfCheck2")){
			//处理完后删除其他节点
			GenerWorkers workers = new GenerWorkers();
			workers.Delete("FrmID",frmID,"WorkID",workID,"PassSta",0);

			 //给提交审核的人发通知
			wk.setEmpNo(gb.getStarter());
			wk.setEmpName(gb.getStarterName());
			wk.setPassSta(PassSta.Checking.getValue()); //设置审核状态.
			wk.SetValByKey("RDT", DataType.getCurrentDateTime());
			mypk = gb.getWorkID() + "_" + gb.getStarter() + "_200";
			wk.SetValByKey("MyPK", mypk); //设置主键.
			wk.setWorkID(workID);
			wk.setIdx(200);
			wk.Insert(); //最后一个节点结束.

			gb.SetValByKey("Msg", "单据审核完毕通知.");



			if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
				gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
			gb.setCurrIdx( 0);
			gb.SetValByKey("CurrCheckerNos", ""); //设置当前处理人为空.
			gb.SetValByKey("CurrCheckerNames", "");
			gb.setBillState(BillState.FlowOver);
			gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
			gb.Update(); //更新

			//调用事件.
			MapData md = new MapData(frmID);
			GEEntity en = new GEEntity(frmID, workID);

			//执行单据审核结束.
			String frmEvent = ExecEvent.DoFrm(md, EventListFrm.CheckOver, en);

			bp.ccbill.Dev2Interface.WriteTrack(frmID,md.getName(), String.valueOf(workID), EventListFrm.CheckOver, "审核完毕.");
			if (DataType.IsNullOrEmpty(frmEvent) == true)
				return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]";
			else
				return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]，事件消息:" + frmEvent;
		}

		//协作模式
		if(frmBill.getBillCheckModel().equals("SelfCheck3")){
			GenerWorkers lists = new GenerWorkers();
			lists.Retrieve("WorkID", workID, "Idx",  1, "PassSta", PassSta.Checking.getValue());
			if(lists.size()>0){
				//审核未完成
				String checkerNo = "";
				String checkerNames = "";
				String toEmps = "";
				for (GenerWorker item : lists.ToJavaList())
				{
					checkerNo += item.getEmpNo() + ",";
					checkerNames += item.getEmpName()+",";
					toEmps += item.getEmpNo() + "," + item.getEmpName() + ";";
				}
				gb.setBillState(BillState.Checking);
				gb.SetValByKey("CurrIdx", 1);
				gb.SetValByKey("CurrCheckerNos", checkerNo);
				gb.SetValByKey("CurrCheckerNames", checkerNames);
				gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
				gb.SetValByKey("Sender", WebUser.getName());

				if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
					gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
				gb.Update();
				bp.ccbill.Dev2Interface.WriteTrack(frmID, String.valueOf(workID), "Send", "单据审核已处理,还有" + checkerNames+"未处理", checkerNo);
				return "您已经审核完成,单据还有" + toEmps+"未处理";
			}
			//协作模式审核完成
			if(lists.size() == 0){
				//通知给提交审核人
				wk.setEmpNo(gb.getStarter());
				wk.setEmpName(gb.getStarterName());
				wk.setPassSta(PassSta.Checking.getValue()); //设置审核状态.
				wk.SetValByKey("RDT", DataType.getCurrentDateTime());
				mypk = gb.getWorkID() + "_" + gb.getStarter() + "_200";
				wk.SetValByKey("MyPK", mypk); //设置主键.
				wk.setWorkID(workID);
				wk.setIdx(200);
				wk.Insert(); //最后一个节点结束.

				gb.SetValByKey("Msg", "单据审核完毕通知.");
				if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
					gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
				gb.setCurrIdx( 0);
				gb.SetValByKey("CurrCheckerNos", ""); //设置当前处理人为空.
				gb.SetValByKey("CurrCheckerNames", "");
				gb.setBillState(BillState.FlowOver);
				gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
				gb.Update(); //更新

				//调用事件.
				MapData md = new MapData(frmID);
				GEEntity en = new GEEntity(frmID, workID);

				//执行单据审核结束.
				String frmEvent = ExecEvent.DoFrm(md, EventListFrm.CheckOver, en);

				bp.ccbill.Dev2Interface.WriteTrack(frmID,md.getName(), String.valueOf(workID), EventListFrm.CheckOver, "审核完毕.");
				if (DataType.IsNullOrEmpty(frmEvent) == true)
					return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]";
				else
					return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]，事件消息:" + frmEvent;

			}
		}
		GenerWorkers lists = new GenerWorkers();
		lists.Retrieve("WorkID", workID, "Idx", gb.getCurrIdx() + 1, "PassSta", PassSta.UnPass.getValue());
		if (lists.size() != 0)
		{
			String checkerNo = "";
			String checkerNames = "";
			String toEmps = "";
			for (GenerWorker item : lists.ToJavaList())
			{
				item.setPassSta(PassSta.Checking.getValue());
				item.setRDT(DataType.getCurrentDateTime()); //设置当前的日期.
				item.Update();
				checkerNo += item.getEmpNo() + ",";
				checkerNames += item.getEmpName();
				toEmps += item.getEmpNo() + "," + item.getEmpName() + ";";
			}
			gb.setBillState(BillState.Checking);
			gb.SetValByKey("CurrIdx", gb.getCurrIdx() + 1);
			gb.SetValByKey("CurrCheckerNos", checkerNo);
			gb.SetValByKey("CurrCheckerNames", checkerNames);
			gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
			gb.SetValByKey("Sender", WebUser.getName());

			if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
				gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
			gb.Update();
			bp.ccbill.Dev2Interface.WriteTrack(frmID, String.valueOf(workID), "Send", "单据审核发送,发送给" + checkerNames, checkerNo);
			return "您已经审核完成,单据流转给:" + toEmps;
		}
		//说明到了最后一个节点了.通知发起人,让其有一个待办.
		if (lists.size() == 0)
		{
			//删除所有的数据, 保留：不然回滚以后找不到人.
			//DBAccess.RunSQL("DELETE FROM Frm_GenerWorker WHERE WorkID=" + workID);

			wk.setEmpNo(gb.getStarter());
			wk.setEmpName(gb.getStarterName());
			wk.setPassSta(PassSta.Checking.getValue()); //设置审核状态.

			mypk = gb.getWorkID() + "_" + gb.getStarter() + "_200";
			wk.SetValByKey("MyPK", mypk); //设置主键.
			wk.setWorkID(workID);
			wk.setIdx(200);
			wk.Insert(); //最后一个节点结束.

			gb.SetValByKey("Msg", "单据审核完毕通知.");
		}
		if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
			gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
		gb.setCurrIdx( 0);
		gb.SetValByKey("CurrCheckerNos", ""); //设置当前处理人为空.
		gb.SetValByKey("CurrCheckerNames", "");
		gb.setBillState(BillState.FlowOver);
		gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
		gb.Update(); //更新

		//调用事件.
		MapData md = new MapData(frmID);
		GEEntity en = new GEEntity(frmID, workID);

		//执行单据审核结束.
		String frmEvent = ExecEvent.DoFrm(md, EventListFrm.CheckOver, en);

		bp.ccbill.Dev2Interface.WriteTrack(frmID,md.getName(), String.valueOf(workID), EventListFrm.CheckOver, "审核完毕.");
		if (DataType.IsNullOrEmpty(frmEvent) == true)
			return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]";
		else
			return "该单据已经归档,审核完毕,通知给发起人:[" + gb.getStarter() + "," + gb.getStarterName() + "]，事件消息:" + frmEvent;
	}
	/// <summary>
	/// 撤销提交
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="workID"></param>
	/// <returns></returns>
	public static String Bill_UnSubmit(String frmID, long workID)
	{
		////如果是单据的创始人.
		//GenerBill gb = new GenerBill(workID);
		//gb.BillState = BillState.Editing;
		//gb.Emps = WebUser.No + "," + WebUser.Name + ";";
		//gb.TodoEmps = "";
		//gb.TodoEmpsNum = 0;
		//gb.CurrIdx = 0;
		//gb.CurrCheckerNos = "";
		//gb.CurrCheckerNames = "";
		//gb.Update();
		//DBAccess.RunSQL("DELETE FROM Frm_GenerWorker WHERE WorkID=" + workID);

		////执行更新单据状态.
		//BP.WF.GERpt myrpt = new BP.WF.GERpt(gb.FrmID, workID);
		//myrpt.SetValByKey("BillState", (int)BillState.Editing);
		//myrpt.Update();

		//BP.CCBill.Dev2Interface.WriteTrack(frmID, workID.ToString(), FrmActionType.UnSubmit, "撤销提交，重新编辑。");
		return "撤销成功，可以继续编辑，然后提交。";
	}
	/**
	 设置单据只读(审核)

	 @param workID 实体ID
	 */
	public static void MyBill_SetChecking(long workID) throws Exception {
		GenerBill gb = new GenerBill(workID);
		gb.setBillState (BillState.Checking);
		gb.Update();

		GEEntityOID ge = new GEEntityOID(gb.getFrmID(), gb.getWorkID());
		ge.SetValByKey("BillState", BillState.Checking.getValue());
		ge.Update();
		Dev2Interface.WriteTrack(gb.getFrmID(),gb.getFrmName(), String.valueOf(workID), "SetChecking", "提交审核");
	}
	/**
	 设置单据流程完成

	 @param workID
	 */
	public static void MyBill_SetFrmOver(long workID) throws Exception {
		GenerBill gb = new GenerBill(workID);
		gb.setBillState (BillState.FrmOver);
		gb.Update();

		GEEntityOID ge = new GEEntityOID(gb.getFrmID(), gb.getWorkID());
		ge.SetValByKey("BillState", BillState.FrmOver.getValue());
		ge.Update();
		Dev2Interface.WriteTrack(gb.getFrmID(),gb.getFrmName(), String.valueOf(workID), "SetFrmOver", "设置归档");
	}
	public static void MyBill_SetEditing(long workID) throws Exception {
		GenerBill gb = new GenerBill(workID);
		gb.setBillState (BillState.Editing);
		gb.Update();

		GEEntityOID ge = new GEEntityOID(gb.getFrmID(), gb.getWorkID());
		ge.SetValByKey("BillState", BillState.Editing.getValue());
		ge.Update();
		Dev2Interface.WriteTrack(gb.getFrmID(),gb.getFrmName(), String.valueOf(workID), "SetEditing", "设置编辑");
	}
	public static void MyBill_ArchiveUn(long workID) throws Exception {
		GenerBill gb = new GenerBill(workID);
		gb.setBillState (BillState.Editing);
		gb.Update();

		GEEntityOID ge = new GEEntityOID(gb.getFrmID(), gb.getWorkID());
		ge.SetValByKey("BillState", BillState.Editing.getValue());
		ge.Update();
		Dev2Interface.WriteTrack(gb.getFrmID(),gb.getFrmName(), String.valueOf(workID), "ArchiveUn", "撤销归档");
	}
	public static String MyBill_RebackFlow(long workID, String msg) throws Exception {
		//处理单据审核回滚.
		GenerBill gb = new GenerBill(workID);
		MapData md = new MapData(gb.getFrmID());
		GEEntity ge = new GEEntity(gb.getFrmID(), workID);
		//执行回滚
		String frmEvent = ExecEvent.DoFrm(md, EventListFrm.Reback, ge);
		if (DataType.IsNullOrEmpty(frmEvent) == false && frmEvent.contains("err@") == true)
			return frmEvent;

		gb.setBillState(BillState.ReturnSta);
		gb.SetValByKey("SDTOfFlow", "无");
		gb.SetValByKey("SDTOfNode", "无");
		gb.SetValByKey("Idx", 0);
		gb.SetValByKey("CurrIdx", 0); //当前的步骤.

		//设置当前处理人.
		gb.SetValByKey("CurrCheckerNos", gb.getStarter());
		gb.SetValByKey("CurrCheckerNames", gb.getStarterName());

		String info2 = "回滚审批成功:发起人[" + gb.getStarter() + "," + gb.getStarterName() + "] \t\n 原因:" + msg + "\t\n 执行人:" + WebUser.getNo() + "," + WebUser.getName() + " 日期:" + DataType.getCurrentDateTime();
		gb.SetValByKey("Msg", info2); //消息.
		gb.Update();

		GenerWorkers wks = new GenerWorkers();
		wks.Retrieve("WorkID", workID, "Idx");
		for (GenerWorker wk : wks.ToJavaList())
		{
			if (wk.getIdx() == 100)
			{
				wk.Delete();
				continue; //删除最后的一个通知节点.
			}

			wk.setRDT(DataType.getCurrentDateTime());
			if (wk.getIdx() == 0)
			{
				wk.setPassSta(PassSta.ReturnSta.getValue()); //退回状态.
				wk.Update();
			}
			else
			{
				wk.setPassSta(PassSta.UnPass.getValue()); //未通过.
			}
			wk.setSendDT("无");
			wk.Update();
		}
		return "执行成功:"+ frmEvent;
	}
	/// <summary>
	/// 撤销发送:简易审核的撤销发送.
	/// </summary>
	/// <param name="frmID">表单ID</param>
	/// <param name="workID">工作ID</param>
	/// <returns>执行结果</returns>
	public static String Bill_UnSend(String frmID, long workID) throws Exception {
		GenerBill gb = new GenerBill(workID);
		String emps = "," + gb.getEmps() + ",";
		if (emps.contains(WebUser.getNo() + ",") == false)
			return "err@您不是单据审核的参与人，您不能撤销.";

		//如果是单据的创始人.
		if (gb.getStarter().equals(WebUser.getNo()) == true)
		{
			gb.setBillState(BillState.Editing);
			gb.setEmps(WebUser.getNo() + "," + WebUser.getName() + ";");
			gb.setTodoEmps("");
			gb.setTodoEmpsNum( 0);
			gb.setCurrIdx(0);
			gb.setCurrCheckerNos("");
			gb.setCurrCheckerNames( "");
			gb.Update();
			DBAccess.RunSQL("DELETE FROM Frm_GenerWorker WHERE WorkID=" + workID);

			//执行更新单据状态.
			bp.wf.GERpt myrpt = new bp.wf.GERpt(gb.getFrmID(), workID);
			myrpt.SetValByKey("BillState", BillState.Editing.getValue());
			myrpt.Update();

			//执行撤销审核.
			MapData md1 = new MapData(frmID);
			GEEntity en1 = new GEEntity(frmID, workID);
			String msg1 = ExecEvent.DoFrm(md1, EventListFrm.UnSend, en1);
			bp.ccbill.Dev2Interface.WriteTrack(frmID, md1.getName(),String.valueOf(workID), FrmActionType.UnSubmit, "发起人撤销提交，重新编辑。");
			if (DataType.IsNullOrEmpty(msg1) == true)
				return "撤销成功，您是发起人可以继续编辑，然后提交。" + msg1;
			return "撤销成功，您是发起人可以继续编辑，然后提交。其他:" + msg1;
		}

		//@0=待办@1=未开始@2=已通过@3=退回

		//获取当前的人员的节点ID.
		String sql = "SELECT Idx FROM Frm_GenerWorker WHERE WorkID=" + workID + " AND EmpNo='" + WebUser.getNo() + "' AND PassSta=2 ";
		int myIdx = DBAccess.RunSQLReturnValInt(sql, 0);
		if (myIdx == 0)
			return "err@系统错误，没有找到您的审核节点.";
		if (myIdx == 0)
			return "err@系统错误，不应该是0.";

		GenerWorkers gws = new GenerWorkers();
		gws.Retrieve("WorkID", workID, "Idx");


		//把中间的节点更新为未开始.
		boolean isGotoMyIdx = false;
		boolean isGotoCurrIdx = false;
		for (GenerWorker item : gws.ToJavaList())
		{
			if (item.getIdx() == myIdx)
				isGotoMyIdx = true;

			if (item.getIdx() == gb.getCurrIdx())
				isGotoCurrIdx = true;

			if (isGotoMyIdx && isGotoCurrIdx)
				DBAccess.RunSQL("UPDATE Frm_GenerWorker SET PassSta=1  WHERE  Idx=" + item.getIdx() + " AND WorkID=" + workID);
		}

		//设置未开始.
		DBAccess.RunSQL("UPDATE Frm_GenerWorker SET PassSta=1  WHERE  Idx=" + gb.getCurrIdx() + " AND WorkID=" + workID);

		//设置他是审核状态.
		DBAccess.RunSQL("UPDATE Frm_GenerWorker SET PassSta=0  WHERE  Idx=" + myIdx + " AND WorkID=" + workID);
		//  PassSta.
		//设置为归档状态.
		gb.setBillState(BillState.Checking);
		gb.setCurrIdx(myIdx);
		gb.setCurrCheckerNos(WebUser.getNo());
		gb.setCurrCheckerNames( WebUser.getName());
		gb.setEmps(gb.getEmps().replace(WebUser.getNo() + "," + WebUser.getName() + ";", "")); // 1.0去掉审核人.
		gb.Update();
		//执行撤销审核.
		MapData md = new MapData(frmID);
		GEEntity en = new GEEntity(frmID, workID);
		String msg = ExecEvent.DoFrm(md, EventListFrm.UnSend, en);

		bp.ccbill.Dev2Interface.WriteTrack(frmID, md.getName(),String.valueOf(workID), FrmActionType.UnSubmit, "撤销提交");
		if (DataType.IsNullOrEmpty(msg) == true || msg.equals("null"))
			return "撤销成功";
		else
			return "撤销成功:" + msg;
	}
	public static String UnSubmitWork(String frmID, long workID) throws Exception {
		FrmBill fb = new FrmBill(frmID);

		GenerBill gb = new GenerBill();

		//设置为归档状态.
		gb.setBillState(BillState.Editing);

		//创建rpt.
		bp.wf.GERpt rpt = new bp.wf.GERpt(gb.getFrmID(), workID);

		if (fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict)
		{
			gb.setTitle(rpt.getTitle());
			gb.Update();
			return "提交成功...";
		}

		//单据编号.
		if (DataType.IsNullOrEmpty(gb.getBillNo()) == true && !(fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict))
		{
			gb.setBillNo(bp.ccbill.Dev2Interface.GenerBillNo(fb.getBillNoFormat(), String.valueOf(workID), null, fb.getPTable()));
			//更新单据里面的billNo字段.
			if (DBAccess.IsExitsTableCol(fb.getPTable(), "BillNo") == true)
				DBAccess.RunSQL("UPDATE " + fb.getPTable() + " SET BillNo='" + gb.getBillNo() + "' WHERE OID=" + workID);
		}

		//标题.
		if (DataType.IsNullOrEmpty(gb.getTitle()) == true && !(fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict))
		{
			gb.setTitle(Dev2Interface.GenerTitle(fb.getTitleRole(), rpt));
			//更新单据里面的 Title 字段.
			if (DBAccess.IsExitsTableCol(fb.getPTable(), "Title") == true)
				DBAccess.RunSQL("UPDATE " + fb.getPTable() + " SET Title='" + gb.getTitle() + "' WHERE OID=" + workID);
		}

		gb.Update();

		//把通用的字段更新到数据库.
		rpt.setTitle(gb.getTitle());
		rpt.setBillNo(gb.getBillNo());
		rpt.Update();

		//增加到日志.
		bp.ccbill.Dev2Interface.WriteTrack(frmID, gb.getFrmName(),String.valueOf(workID), FrmActionType.UnSubmit, "撤销提交.");
		return "提交成功...";
	}
	/**
	 提交归档
	 @param workID 工作ID
	 @return 返回保存结果
	*/
	public static String SubmitWork(long workID) throws Exception {

		GenerBill gb = new GenerBill(workID);
		BillState state = gb.getBillState();
		//设置为归档状态.
		gb.setBillState(BillState.FlowOver);
		FrmBill fb = new FrmBill(gb.getFrmID());
		//创建rpt.
		GERpt rpt = new GERpt(gb.getFrmID(), workID);

		if (fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict)
		{
			gb.setTitle(rpt.getTitle());
			gb.Update();
			return "提交成功...";
		}

		//单据编号.
		if (DataType.IsNullOrEmpty(gb.getBillNo()) == true && !(fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict))
		{
			gb.setBillNo(bp.ccbill.Dev2Interface.GenerBillNo(fb.getBillNoFormat(), String.valueOf(workID), rpt, fb.getPTable()));
			//更新单据里面的billNo字段.
			if (DBAccess.IsExitsTableCol(fb.getPTable(), "BillNo") == true)
			{
				DBAccess.RunSQL("UPDATE " + fb.getPTable() + " SET BillNo='" + gb.getBillNo() + "' WHERE OID=" + workID);
			}
		}

		//标题.
		if (DataType.IsNullOrEmpty(gb.getTitle()) == true && !(fb.getEntityType() == EntityType.EntityTree || fb.getEntityType() == EntityType.FrmDict))
		{
			gb.setTitle(Dev2Interface.GenerTitle(fb.getTitleRole(), rpt));
			//更新单据里面的 Title 字段.
			if (DBAccess.IsExitsTableCol(fb.getPTable(), "Title") == true)
			{
				DBAccess.RunSQL("UPDATE " + fb.getPTable() + " SET Title='" + gb.getTitle() + "' WHERE OID=" + workID);
			}
		}

		gb.Update();

		//把通用的字段更新到数据库.
		rpt.setTitle(gb.getTitle());
		rpt.setBillNo(gb.getBillNo());
		rpt.Update();
		MapData md = new MapData(gb.getFrmID());

		if(fb.getBillCheckModel().equals("SelfCheck1")) {
			GenerWorker worker = new GenerWorker();
			worker.setMyPK(workID+"_"+WebUser.getNo()+"_"+gb.getCurrIdx());
			if(worker.RetrieveFromDBSources()==1){
				worker.setPassSta(PassSta.Passed.getValue());
				worker.setSendDT(DataType.getCurrentDateTime());
				worker.Update();

				//通知提交审核人
				worker.setEmpNo(gb.getStarter());
				worker.setEmpName(gb.getStarterName());
				worker.setPassSta(PassSta.Checking.getValue()); //设置审核状态.
				worker.setRDT(DataType.getCurrentDateTime());
				worker.setSendDT("");
				worker.SetValByKey("MyPK", gb.getWorkID() + "_" + gb.getStarter() + "_200"); //设置主键.
				worker.setWorkID(workID);
				worker.setIdx(200);
				worker.Insert(); //最后一个节点结束.

				gb.SetValByKey("Msg", "单据审核完毕通知.");
				if (gb.getEmps().contains(WebUser.getNo() + ",") == false)
					gb.setEmps(gb.getEmps() +WebUser.getNo() + "," + WebUser.getName() + ";");
				gb.setCurrIdx( 0);
				gb.SetValByKey("CurrCheckerNos", ""); //设置当前处理人为空.
				gb.SetValByKey("CurrCheckerNames", "");
				gb.setBillState(BillState.FlowOver);
				gb.SetValByKey("SendDT", DataType.getCurrentDateTime());
				gb.Update(); //更新
			}
		}
		//归档后事件
		String msg = ExecEvent.DoFrm(md, EventListFrm.OverAfter, rpt);
		if (DataType.IsNullOrEmpty(msg) == false){
			//如果失败就还原
			gb.setBillState(state);
			gb.Update();
			rpt.SetValByKey("BillState", state.getValue());
			rpt.Update();
			return "err@错误:" + msg;
		}
		bp.ccbill.Dev2Interface.WriteTrack(gb.getFrmID(),gb.getFrmName(), String.valueOf(workID), FrmActionType.Submit, "执行提交.");

		return "提交成功...";
	}
	/**
	 保存

	 @param frmID 表单ID
	 @param workID 工作ID
	 @return 返回保存结果
	*/
	public static String SaveAsDraft(String frmID, long workID) throws Exception {
		GenerBill gb = new GenerBill(workID);
		if (gb.getBillState() != BillState.Blank)
		{
			return "err@只有在None的模式下才能保存草稿。";
		}

		if (gb.getBillState() != BillState.Editing)
		{
			gb.setBillState(BillState.Editing);
			gb.Update();
		}
		return "保存成功...";
	}
	/// <summary>
	/// 设置审核人员
	/// </summary>
	/// <param name="workID">工作ID</param>
	/// <param name="empNos">人员编号，按照顺序执行.</param>
	/// <returns>返回执行结果</returns>
	public static String MyBill_GenerWorkerByEmpNos(long workID, String empNos) throws Exception {
		GenerBill gb = new GenerBill(workID);
		if (gb.getBillState() == BillState.FlowOver)
			throw new Exception("err@当前是归档状态，您不能设置工作人员。");

		//删除现在的数据.
		DBAccess.RunSQL("DELETE FROM Frm_GenerWorker WHERE WorkID=" + workID);
		GenerWorker worker = new GenerWorker();
		String[] emps = empNos.split(",");
		for (int i = 0; i < emps.length; i++)
		{
			String empNo = emps[i].trim();
			bp.port.Emp emp = new bp.port.Emp(empNo);

			String mypk = i + "_" + workID + "_" + emp.getNo();
			worker.SetValByKey("Idx", i); //设置步骤.
			worker.SetValByKey("WorkID", gb.getWorkID()); //设置工作ID.
			worker.SetValByKey("EmpNo", empNo); //设置人员信息.
			worker.SetValByKey("EmpName", emp.getName());

			//设置状态.
			if (i == 0)
			{
				worker.SetValByKey("PassSta", 0);
				gb.SetValByKey("CurrCheckerNos", emp.getNo());
				gb.SetValByKey("CurrCheckerNames", emp.getName());
				gb.SetValByKey("CurrIdx", 1);
			}
			else
				worker.SetValByKey("PassSta", 1); //为未执行的状态.
			worker.setMyPK(mypk); //设置主键.
			worker.Insert();
		}

		//gb.setIdx(0);
		gb.setBillState(BillState.Checking); //审核中.
		//设置人员.
		gb.setEmps(WebUser.getNo() + "," + WebUser.getName() + ";");
		gb.Update(); //更新.

		return "设置成功.";
	}
	/// <summary>
	/// 删除单据
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="workID"></param>
	/// <returns>执行结果</returns>
	public static String MyBill_Delete(String frmID, long workID) throws Exception {
		MapData md = new MapData(frmID);
		//整理参数.
		DBRoles rols = new DBRoles();
		rols.Retrieve("FrmID", frmID, "DBRole", "RecDelete"); //获得删除规则.
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}

		FrmBill fb = new FrmBill(frmID);

		GEEntityOID billEn = new GEEntityOID(frmID, workID);
		//执行删除.
		return MyBill_DeleteExt(fb, rols, billEn, mydepts, mystas,md);
	}
	/**
	 删除单据

	 @param fb 权限实体
	 @param dbRols 权限实体
	 @param dbRols 权限实体
	 @param billEn 单据实体
	 @param mydepts 部门编号
	 @param mystas 岗位编号
	 @return
	 */
	private static String MyBill_DeleteExt(FrmBill fb, DBRoles dbRols, GEEntityOID billEn, String mydepts, String mystas,MapData md) throws Exception {
		BillState billState = BillState.forValue(billEn.GetValIntByKey("BillState"));
		//执行保存后事件
		try{
			ExecEvent.DoFrm(md, EventListFrm.DeleteBefore, billEn, null);
		}catch(Exception e){
			return "err@"+e.getMessage();
		}
		if (dbRols.size() == 0)
		{
			billEn.Delete();
			DBAccess.RunSQL("DELETE From  Frm_GenerBill WHERE WorkID=" + billEn.getOID());
			//需要删除相关的从表
			MapDtls mapDtls = new MapDtls(fb.getNo());
			for(MapDtl mapDtl : mapDtls.ToJavaList()){
				String dbSrcNo = mapDtl.GetParaString("DBSrc","local");
				SFDBSrc sfdbSrc = new SFDBSrc(dbSrcNo);
				String sql = "DELETE FROM " + mapDtl.getPTable() + " WHERE RefPK='" + billEn.getOID()+"'";
				sfdbSrc.RunSQL(sql);
			}
			//删除附件数据
			DBAccess.RunSQL("DELETE FROM Sys_FrmAttachmentDB WHERE RefPKVal='" + billEn.getOID()+"' AND FK_MapData='"+fb.getNo()+"'");
			return "单据:" + billEn.GetValStringByKey("BillNo") + ",标题:" + billEn.GetValStringByKey("Title") + ",删除成功.";
		}

		String starter = billEn.GetValStringByKey("Starter"); //发起人.
		String deptNo = billEn.GetValStringByKey("DeptNo");
		String orgNo = billEn.GetValStringByKey("OrgNo");
		String billNo = billEn.GetValStringByKey("BillNo");
		String title = billEn.GetValStringByKey("Title");

		//是否可以删除?
		boolean isDelete = false;
		boolean isHaveDeleteByFlag = false;
		//排除逻辑删除
		DBRoles roles = new DBRoles();
		for (DBRole item : dbRols.ToJavaList()){
			if(item.getMarkID().equals("DeleteByFlag")){
				isHaveDeleteByFlag = true;
				continue;
			}
			roles.AddEntity(item);
		}
		if(roles.size() == 0)
			isDelete = true;
		for (DBRole item : roles.ToJavaList())
		{
			if (item.getMarkID().equals("None") == true)
			{
				isDelete = true;
				break;
			}
			if (item.getMarkID().equals("SelfOnly") == true && starter.equals(WebUser.getNo()) == true)
			{
				isDelete = true;
				break;
			}
			if (item.getMarkID().equals("DeptLeader") == true)
			{
				String deptLeader = DBAccess.RunSQLReturnString("SELECT Leader FROM Port_Dept WHERE No='" + deptNo + "'");
				if (deptLeader != null && deptLeader.equals(WebUser.getNo()) == true)
				{
					isDelete = true;
					break;
				}
			}

			if (item.getMarkID().equals("ByStations") == true && DataType.IsHaveIt(item.getDocs(), mystas) == true)
			{
				isDelete = true;
				break;
			}
			if (item.getMarkID().equals("ByDepts") == true && DataType.IsHaveIt(item.getDocs(), mydepts) == true)
			{
				isDelete = true;
				break;
			}
			if (item.getMarkID().equals("ByEmps") == true && DataType.IsHaveIt(item.getDocs(), "," + WebUser.getNo() + ",") == true)
			{
				isDelete = true;
				break;
			}
			if (item.getMarkID().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
			{
				isDelete = true;
				break;
			}
			if (item.getMarkID().equals("Admin2") == true && WebUser.getIsAdmin() == true)
			{
				isDelete = true;
				break;
			}
			if (item.getMarkID().equals("SQL") == true)
			{
				String sql = bp.wf.Glo.DealExp(item.getDocs(), null, "");
				if (DBAccess.RunSQLReturnValFloat(sql) > 0)
				{
					isDelete = true;
					break;
				}
			}
		}
		if (isDelete == false)
		{
			return "您没有权限删除单号[" + billNo + "]标题为[" + title + "]的数据.";
		}

		//检查是否是逻辑删除.
		if (isHaveDeleteByFlag == false)
		{
			String sqls = "DELETE FROM Frm_GenerBill WHERE WorkID=" + billEn.getOID();
			sqls += "@DELETE FROM Frm_GenerWorker WHERE WorkID=" + billEn.getOID();
			sqls += "@DELETE FROM " + fb.getPTable() + " WHERE OID=" + billEn.getOID();
			DBAccess.RunSQLs(sqls);

			//需要删除相关的从表
			MapDtls mapDtls = new MapDtls(fb.getNo());
			for(MapDtl mapDtl : mapDtls.ToJavaList()){
				DBAccess.RunSQL("DELETE FROM " + mapDtl.getPTable() + " WHERE RefPK='" + billEn.getOID()+"'");
			}
			//删除附件数据
			DBAccess.RunSQL("DELETE FROM Sys_FrmAttachmentDB WHERE RefPKVal='" + billEn.getOID()+"' AND FK_MapData='"+fb.getNo()+"'");
			Dev2Interface.WriteTrack(fb.getNo(),fb.getName(), String.valueOf(billEn.getOID()), FrmActionType.Delete, "物理删除.", billEn);
		}
		else
		{
			String sqls = "UPDATE Frm_GenerBill SET BillState=-1  WHERE WorkID=" + billEn.getOID();
			sqls += "@UPDATE " + fb.getPTable() + " SET BillState=-1  WHERE OID=" + billEn.getOID();
			DBAccess.RunSQLs(sqls);
			Dev2Interface.WriteTrack(fb.getNo(),fb.getName(), String.valueOf(billEn.getOID()), FrmActionType.Delete, "逻辑删除.", billEn);
		}
		try{
			String result = ExecEvent.DoFrm(md, EventListFrm.DeleteAfter, billEn, null);
			if(DataType.IsNullOrEmpty(result) || result.equals("null")) result="";
			return "单号[" + billNo + "]删除成功."+ result;
		}catch(Exception e){
			return "err@"+"单号[" + billNo + "]删除成功后执行事件."+e.getMessage();
		}
	}

	public static String MyBill_DeleteBills(String frmID, String workIds) throws Exception {
		MapData md = new MapData(frmID);
		//1. 整理参数.
		DBRoles rols = new DBRoles();
		rols.Retrieve("FrmID", frmID, "DBRole", "RecDelete");
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
		FrmBill fb = new FrmBill(frmID);

		String[] workids = workIds.split("[,]", -1);

		String msg = "";
		int idx = 0;
		for (String workID : workids)
		{
			if (DataType.IsNullOrEmpty(workID) == true)
			{
				continue;
			}

			GEEntityOID billEn = new GEEntityOID(frmID, Long.parseLong(workID));

			//执行删除消息
			idx++;
			msg += "第"+idx+"条,删除消息:" + MyBill_DeleteExt(fb, rols, billEn, mydepts, mystas,md);
		}
		return msg;
	}

	/// <summary>
	/// 删除实体
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="workID"></param>
	/// <returns></returns>
	public static String MyDict_Delete(String frmID, long workID) throws Exception {

		//整理参数.
		DBRoles rols = new DBRoles();
		rols.Retrieve("FrmID", frmID, "DBRole", "RecDelete"); //获得删除规则.
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
		FrmDict fd = new FrmDict(frmID);
		GEEntityOID billEn = new GEEntityOID(frmID, workID);
		//执行删除.
		return MyDict_DeleteExt(fd, rols, billEn, mydepts, mystas);
	}
	/// <summary>
	/// 实体删除的逻辑处理
	/// </summary>
	/// <param name="fd">实体属性</param>
	/// <param name="dbRols">删除权限规则集合</param>
	/// <param name="billEn">实体数据</param>
	/// <param name="mydepts">部门</param>
	/// <param name="mystas">岗位</param>
	/// <returns></returns>
	private static String MyDict_DeleteExt(FrmDict fd, DBRoles dbRols, GEEntityOID billEn, String mydepts, String mystas) throws Exception {
		if (dbRols.size() == 0)
		{
			billEn.Delete();
			return "单据:" + billEn.GetValStringByKey("BillNo") + ",标题:" + billEn.GetValStringByKey("Title") + ",删除成功.";
		}
		String starter = billEn.GetValStringByKey("Starter"); //发起人.
		String deptNo = billEn.GetValStringByKey("DeptNo");
		String orgNo = billEn.GetValStringByKey("OrgNo");
		String billNo = billEn.GetValStringByKey("BillNo");
		String title = billEn.GetValStringByKey("Title");

		//是否可以删除?
		boolean isDelete = CheckRoles(dbRols, "RecDelete", mydepts, mystas, starter, deptNo);
		if (isDelete == false)
			return "您没有权限删除单号[" + billNo + "]标题为[" + title + "]的数据.";

		//检查是否是逻辑删除.
		if (dbRols.GetEntityByKey("MarkID", "DeleteByFlag") == null)
			DBAccess.RunSQLs("DELETE FROM " + fd.getPTable() + " WHERE OID=" + billEn.getOID());
		else
			DBAccess.RunSQLs("UPDATE " + fd.getPTable() + " SET BillState=-1  WHERE OID=" + billEn.getOID());

		return "单号[" + billNo + "]删除成功.";
	}
	/// <summary>
	/// 删除
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="nos"></param>
	/// <returns></returns>
	public static String MyEntityNoName_Deletes(String frmID, String nos) throws Exception {
		MapData mapData = new MapData(frmID);
		//1. 整理参数.
		DBRoles rols = new DBRoles();
		rols.Retrieve("FrmID", frmID, "DBRole", "RecDelete");
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
		FrmEntityNoName fe = new FrmEntityNoName(frmID);

		String[] workids = nos.split(",");
		String msg = "";
		int idx = 0;
		for (String workID : workids)
		{
			if (DataType.IsNullOrEmpty(workID) == true)
				continue;

			GEEntityNoName billEn = new GEEntityNoName(frmID, workID);

			//执行删除消息
			idx++;
			String result = MyEntityNoName_DeleteExt(fe, rols, billEn, mydepts, mystas,mapData);
			if(result.startsWith("err@"))
				msg += "第" + idx + "条,删除出错提示:" +  result.replace("err@","");
			else
				msg += "第" + idx + "条,删除信息:" +  result;
		}
		return msg;
	}
	/// <summary>
	/// 删除实体
	/// </summary>
	/// <param name="frmID"></param>
	/// <param name="no"></param>
	/// <returns></returns>
	public static String MyEntityNoName_Delete(String frmID, String no) throws Exception {
		//整理参数.
		MapData mapData = new MapData(frmID);
		DBRoles rols = new DBRoles();
		rols.Retrieve("FrmID", frmID, "DBRole", "RecDelete"); //获得删除规则.
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
		FrmEntityNoName fe = new FrmEntityNoName(frmID);
		GEEntityNoName en = new GEEntityNoName(frmID,no);
		//执行删除.
		return MyEntityNoName_DeleteExt(fe, rols, en, mydepts, mystas,mapData);
	}
	/// <summary>
	/// 实体删除的逻辑处理
	/// </summary>
	/// <param name="fd">实体属性</param>
	/// <param name="dbRols">删除权限规则集合</param>
	/// <param name="billEn">实体数据</param>
	/// <param name="mydepts">部门</param>
	/// <param name="mystas">岗位</param>
	/// <returns></returns>
	private static String MyEntityNoName_DeleteExt(FrmEntityNoName fe, DBRoles dbRols, GEEntityNoName billEn, String mydepts, String mystas,MapData mapData) throws Exception {
		//执行保存后事件
        try{
			ExecEvent.DoFrm(mapData, EventListFrm.DeleteBefore, billEn, null);
		}catch(Exception e){
			return "err@"+e.getMessage();
		}

		if (dbRols.size() == 0)
		{
			billEn.Delete();
			//需要删除相关的从表
			MapDtls mapDtls = new MapDtls(fe.getNo());
			for(MapDtl mapDtl : mapDtls.ToJavaList()){
				String dbSrcNo = mapDtl.GetParaString("DBSrc","local");
				SFDBSrc sfdbSrc = new SFDBSrc(dbSrcNo);
				String sql = "DELETE FROM " + mapDtl.getPTable() + " WHERE RefPK='" + billEn.getNo()+"'";
				sfdbSrc.RunSQL(sql);
			}
			//删除附件数据
			DBAccess.RunSQL("DELETE FROM Sys_FrmAttachmentDB WHERE RefPKVal='" + billEn.getNo()+"' AND FK_MapData='"+fe.getNo()+"'");
			return "实体:" + billEn.GetValStringByKey("No") + ",名称:" + billEn.GetValStringByKey("Name") + ",删除成功.";
		}
		String starter = billEn.GetValStringByKey("Starter"); //发起人.
		String deptNo = billEn.GetValStringByKey("DeptNo");
		String orgNo = billEn.GetValStringByKey("OrgNo");
		String billNo = billEn.GetValStringByKey("No");
		String title = billEn.GetValStringByKey("Name");

		//是否可以删除?
		boolean isDelete = CheckRoles(dbRols, "RecDelete", mydepts, mystas, starter, deptNo);
		if (isDelete == false)
			return "您没有权限删除单号[" + billNo + "]标题为[" + title + "]的数据.";

		//检查是否是逻辑删除.
		if (dbRols.GetEntityByKey("MarkID", "DeleteByFlag") == null){
			DBAccess.RunSQL("DELETE FROM " + fe.getPTable() + " WHERE No='" + billEn.getNo()+"'");
			//需要删除相关的从表
            MapDtls mapDtls = new MapDtls(fe.getNo());
			for(MapDtl mapDtl : mapDtls.ToJavaList()){
				DBAccess.RunSQL("DELETE FROM " + mapDtl.getPTable() + " WHERE RefPK='" + billEn.getNo()+"'");
			}
			//删除附件数据
			DBAccess.RunSQL("DELETE FROM Sys_FrmAttachmentDB WHERE RefPKVal='" + billEn.getNo()+"' AND FK_MapData='"+fe.getNo()+"'");
			Dev2Interface.WriteTrack(mapData.getNo(),mapData.getName(), billEn.getNo(), FrmActionType.Delete, "物理删除.", billEn);
		}

		else{
			DBAccess.RunSQL("UPDATE " + fe.getPTable() + " SET EntityState=-1  WHERE No='" + billEn.getNo()+"'");
			Dev2Interface.WriteTrack(mapData.getNo(),mapData.getName(), billEn.getNo(), FrmActionType.Delete, "逻辑删除.", billEn);
		}


		try{
			String result = ExecEvent.DoFrm(mapData, EventListFrm.DeleteAfter, billEn, null);
			if(DataType.IsNullOrEmpty(result) || result.equals("null")) result="";
			return "单号[" + billNo + "]删除成功."+ result;
		}catch(Exception e){
			return "err@"+"单号[" + billNo + "]删除成功后执行事件."+e.getMessage();
		}

	}
	/**
	 删除实体单据

	 @param frmID
	 @param workIds
	 @return
	*/
	public static String MyDict_DeleteDicts(String frmID, String workIds) throws Exception {
		//1. 整理参数.
		DBRoles rols = new DBRoles();
		rols.Retrieve("FrmID", frmID, "DBRole", "RecDelete");
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
		FrmDict fd = new FrmDict(frmID);

		String[] workids = workIds.split(",");
		String msg = "";
		int idx = 0;
		for (String workID : workids)
		{
			if (DataType.IsNullOrEmpty(workID) == true)
				continue;

			GEEntityOID billEn = new GEEntityOID(frmID, Integer.parseInt(workID));

			//执行删除消息
			idx++;
			msg += "第" + idx + "条,删除消息:" + MyDict_DeleteExt(fd, rols, billEn, mydepts, mystas);
		}
		return msg;
	}
	public static boolean CheckRoles(DBRoles rols, String dbRole, String strDepps, String strStas, String starter,String deptNo) throws Exception {
		//RecJuggle： 数据篡改除外,默认不显示.
		if (rols.GetCountByKey("DBRole", dbRole) == 0 && dbRole.equals("RecJuggle") == false)
			return true;
		if(dbRole.equals("RecDelete") && rols.size() == 1){
			if(rols.get(0).GetValStringByKey("MarkID").equals("DeleteByFlag"))
				return true;
		}
		int num = 0;
		for (DBRole rol : rols.ToJavaList())
		{
			if (rol.GetValStringByKey("DBRole").equals(dbRole) == false)
				continue;
			String markID = rol.GetValStringByKey("MarkID");
			if(markID.equals("DeleteByFlag"))
				continue;
			num++;
			String docs = rol.GetValStringByKey("Docs");
			if (markID.equals("None") == true)
				return true;
			if (markID.equals("DeptLeader") == true)
			{
				String deptLeader = DBAccess.RunSQLReturnString("SELECT Leader FROM Port_Dept WHERE No='" + deptNo + "'");
				if (deptLeader != null && deptLeader.equals(WebUser.getNo()) == true)
					return true;
			}
			if (markID.equals("ByStations") == true && bp.da.DataType.IsHaveIt(docs, strStas) == true)
				return true;
			if (markID.equals("ByDepts") == true && bp.da.DataType.IsHaveIt(docs, strDepps) == true)
				return true;
			if (markID.equals("ByEmps") == true && bp.da.DataType.IsHaveIt(docs, "," + bp.web.WebUser.getNo() + ",") == true)
				return true;
			if (markID.equals("Adminer") == true && bp.web.WebUser.getNo().equals("admin") == true)
				return true;
			if (markID.equals("Admin2") == true && bp.web.WebUser.getIsAdmin() == true)
				return true;

			if (markID.equals("SQL") == true)
			{
				String sql = bp.wf.Glo.DealExp(docs, null, "");
				if (DBAccess.RunSQLReturnValFloat(sql) > 0)
					return true;
			}
			if (starter != null && markID.equals("SelfOnly") == true && starter.equals(WebUser.getNo()))
				return true;
		}
		if (num == 0) return true;
		return false;
	}
	/**
	 删除树形结构的实体表单
	 @param frmID
	 @param billNo
	 @return
	*/
	public static String MyEntityTree_Delete(String frmID, String billNo) throws Exception {
		FrmBill fb = new FrmBill(frmID);
		String sql = "DELETE FROM " + fb.getPTable() + " WHERE BillNo='" + billNo + "' OR ParentNo='" + billNo + "'";
		DBAccess.RunSQLs(sql);
		return "删除成功.";
	}
	/// <summary>
	/// 表单数据复制
	/// </summary>
	/// <param name="frmID">表单ID</param>
	/// <param name="workid">WorkID</param>
	/// <returns>复制的主表数据</returns>
	public static String FlowFrm_Copy(String frmID, int workid) throws Exception {
		//旧的WorkID
		int oldWorkID = workid;
		//复制主表数据（包括二进制）
		GEEntityOID en = new GEEntityOID(frmID, oldWorkID);
		en.SaveAsNew();
		//新的WorkID
		long newWorkID = en.getOID();

		//判断是否有从表，并进行复制
		MapDtls mds = new MapDtls(frmID);
		if(mds != null && mds.size() > 0)
		{
			//遍历从表s
			for(MapDtl mdtl : mds.ToJavaList())
			{
				//获取旧的从表数据
				GEDtls dtls = new GEDtls(mdtl.getNo());
				dtls.Retrieve(GEDtlAttr.RefPK, oldWorkID);

				//遍历旧的从表数据
				for(GEDtl gedtl : dtls.ToJavaList())
				{
					//替换新的RefPK
					gedtl.setRefPK(String.valueOf(newWorkID));
					//执行插入，开始复制从表数据
					gedtl.InsertAsOID(DBAccess.GenerOID(mdtl.getPTable()));
				}
			}
		}

		return en.ToJson();
	}
	/**
	 复制单据数据

	 @param frmID
	 @param workID
	 @return
	*/
	public static String MyBill_Copy(String frmID, long workID) throws Exception {
		//获取单据的属性
		FrmBill fb = new FrmBill(frmID);

		GenerBill gb = new GenerBill();
		gb.setWorkID(DBAccess.GenerOID("WorkID"));
		gb.setBillState(BillState.Editing); //初始化状态.
		gb.setStarter(WebUser.getNo());
		gb.setStarterName(WebUser.getName());
		gb.setFrmName(fb.getName()); //单据名称.
		gb.setFrmID(fb.getNo()); //单据ID

		gb.setFrmTreeNo(fb.getFormTreeNo()); //单据类别.
		gb.setRDT(DataType.getCurrentDateTime());
		//gb.setIdx(1);
		gb.setIdxName("启动");

		//创建rpt.
		GERpt rpt = new GERpt(frmID, workID);

		//设置标题.
		gb.setTitle(Dev2Interface.GenerTitle(fb.getTitleRole(), rpt));
		gb.setBillNo(bp.ccbill.Dev2Interface.GenerBillNo(fb.getBillNoFormat(), String.valueOf(gb.getWorkID()), null, frmID));

		gb.DirectInsert(); //执行插入.

		//更新基础的数据到表单表.
		rpt.SetValByKey("BillState", gb.getBillState().getValue());
		rpt.SetValByKey("Starter", gb.getStarter());
		rpt.SetValByKey("StarterName", gb.getStarterName());
		rpt.SetValByKey("RDT", gb.getRDT());
		rpt.SetValByKey("Title", gb.getTitle());
		rpt.SetValByKey("BillNo", gb.getBillNo());
		rpt.setOID(gb.getWorkID());
		rpt.InsertAsOID(gb.getWorkID());

			///#region 复制其他数据.

		//复制明细。
		MapDtls dtls = new MapDtls(frmID);
		if (!dtls.isEmpty())
		{
			for (MapDtl dtl : dtls.ToJavaList())
			{
				if (dtl.getItIsCopyNDData() == false)
				{
					continue;
				}

				//new 一个实例.
				GEDtl dtlData = new GEDtl(dtl.getNo());

				GEDtls dtlsFromData = new GEDtls(dtl.getNo());
				dtlsFromData.Retrieve(GEDtlAttr.RefPK, workID, null);
				for (GEDtl geDtlFromData : dtlsFromData.ToJavaList())
				{
					//是否启用多附件
					FrmAttachmentDBs dbs = null;
					if (dtl.getItIsEnableAthM() == true)
					{
						//根据从表的OID 获取附件信息
						dbs = new FrmAttachmentDBs();
						dbs.Retrieve(FrmAttachmentDBAttr.RefPKVal, geDtlFromData.getOID(), null);
					}

					dtlData.Copy(geDtlFromData);
					dtlData.setRefPK(String.valueOf(rpt.getOID()));
					dtlData.setOID(0);
					dtlData.InsertAsOID(DBAccess.GenerOID(dtl.getPTable()));
					if (dbs != null && !dbs.isEmpty())
					{
						//复制附件信息
						FrmAttachmentDB newDB = new FrmAttachmentDB();
						for (FrmAttachmentDB db : dbs.ToJavaList())
						{
							newDB.Copy(db);
							newDB.setRefPKVal( String.valueOf(dtlData.getOID()));
							newDB.setFID( dtlData.getOID());
							newDB.setMyPK(DBAccess.GenerGUID(0, null, null));
							newDB.Insert();
						}
					}

				}
			}

		}

		//获取附件组件、
		FrmAttachments athDecs = new FrmAttachments(frmID);
		//复制附件数据。
		if (!athDecs.isEmpty())
		{
			for (FrmAttachment athDec : athDecs.ToJavaList())
			{
				FrmAttachmentDBs aths = new FrmAttachmentDBs();
				aths.Retrieve(FrmAttachmentDBAttr.FK_FrmAttachment, athDec.getMyPK(), FrmAttachmentDBAttr.RefPKVal, workID, null);
				for (FrmAttachmentDB athDB : aths.ToJavaList())
				{
					FrmAttachmentDB athDB_N = new FrmAttachmentDB();
					athDB_N.Copy(athDB);
					athDB_N.setRefPKVal( String.valueOf(rpt.getOID()));
					athDB_N.setMyPK(DBAccess.GenerGUID(0, null, null));
					athDB_N.Insert();
				}
			}
		}

		///#endregion 复制表单其他数据.
		bp.ccbill.Dev2Interface.WriteTrack(frmID, fb.getName(),String.valueOf(workID), "复制", "执行复制");

		return "复制成功.";
	}

	public static String CopyDtlOrFrmAthData(String fromFrmID,String fromPKVal,String toFrmID,String toPKVal,boolean isDirectDelete) throws Exception {
		//复制从表数据.
		MapDtls dtls = new MapDtls(fromFrmID);
		MapData mapData = new MapData(toFrmID);
		MapDtls dtls1 = mapData.getMapDtls();
		for (MapDtl dtl : dtls.ToJavaList())
		{
			//判断从表是否存在，根据别名计算
			Entity enn = dtls1.GetEntityByKey(MapDtlAttr.Alias,dtl.getAlias());
			if(enn == null) continue;
			MapDtl dtl1 = (MapDtl)enn;
			GEDtls ensDtl = new GEDtls(dtl.getNo());
			ensDtl.Retrieve(GEDtlAttr.RefPK, String.valueOf(fromPKVal));
			GEDtl toDtl = null;
			if(isDirectDelete){
				//删除旧的数据.
				DBAccess.RunSQL("DELETE FROM " + dtl1.getPTable() + " WHERE RefPK='" + toPKVal + "'");
				for (GEDtl enDtl : ensDtl.ToJavaList())
				{
					toDtl = new GEDtl(dtl1.getNo());
					toDtl.Copy(enDtl);

					//从表引用的附件 bv
					FrmAttachmentDBs dbs = new FrmAttachmentDBs();
					dbs.Retrieve(FrmAttachmentDBAttr.RefPKVal, enDtl.getOID());

					toDtl.setRefPK(String.valueOf(toPKVal));
					toDtl.SetPara("RefOID",String.valueOf(enDtl.getOID()));
					toDtl.setOID(0);
					toDtl.InsertAsOID(DBAccess.GenerOID(toDtl.getEnMap().getPhysicsTable()));
					//enDtl.InsertAsNew();
					//拷贝从表附件
					if (dbs != null && !dbs.isEmpty())
					{
						//复制附件信息
						FrmAttachmentDB newDB = new FrmAttachmentDB();
						for (FrmAttachmentDB db : dbs.ToJavaList())
						{
							newDB.Copy(db);
							newDB.setRefPKVal( String.valueOf(toDtl.getOID()));
							newDB.setFID( toDtl.getOID());
							newDB.setFrmID(dtl1.getNo());
							newDB.setFKFrmAttachment(newDB.getFKFrmAttachment().replace(dtl.getNo(),dtl1.getNo()));
							newDB.SetPara("RefMyPK",db.getMyPK());
							newDB.setMyPK(DBAccess.GenerGUID(0, null, null));
							newDB.Insert();
						}
					}

				}
			}else{
				//匹配数据
				//GEDtls toDtls = new GEDtls(dtl1.getNo());
				//toDtls.Retrieve(GEDtlAttr.RefPK, toPKVal);
				Entity en = null;
				String oids="";
				for (GEDtl enDtl : ensDtl.ToJavaList())
				{
					String refOID = enDtl.GetParaString("RefOID");
					//判断是否存在。
//					en = toDtls.GetEntityByKey(GEDtlAttr.OID,refOID);
//					if(en == null || refOID.equals("0"))
//						refOID = "0";
					//从表引用的附件 bv
					FrmAttachmentDBs dbs = new FrmAttachmentDBs();
					dbs.Retrieve(FrmAttachmentDBAttr.RefPKVal, enDtl.getOID());

					enDtl.setRefPK(String.valueOf(toPKVal));
					enDtl.setFID(Long.valueOf(toPKVal));
					enDtl.SetPara("RefOID","0");
					if(DataType.IsNullOrEmpty(refOID)==false && refOID.equals("0")==false){
						enDtl.setOID(Long.valueOf(refOID));
						enDtl.Update();
						oids+= refOID+",";
					}else{
						enDtl.setOID(0);
						enDtl.InsertAsOID(DBAccess.GenerOID(enDtl.getEnMap().getPhysicsTable()));
						oids+= enDtl.getOID()+",";
					}

					//enDtl.InsertAsNew();
					//拷贝从表附件
					if (dbs != null && !dbs.isEmpty())
					{
						//删除可能存在的新oid数据。
						DBAccess.RunSQL("DELETE FROM Sys_FrmAttachmentDB WHERE FK_MapData='"+dtl1.getNo()+"' AND RefPKVal='" + enDtl.getOID() + "'");

						//复制附件信息
						FrmAttachmentDB newDB = new FrmAttachmentDB();
						for (FrmAttachmentDB db : dbs.ToJavaList())
						{
							newDB.Copy(db);
							newDB.setRefPKVal( String.valueOf(enDtl.getOID()));
							newDB.setFID( enDtl.getOID());
							newDB.setFrmID(dtl1.getNo());
							newDB.setFKFrmAttachment(newDB.getFKFrmAttachment().replace(dtl.getNo(),dtl1.getNo()));
							String refMyPK = db.GetParaString("RefMyPK");
							newDB.SetPara("RefMyPK","");
							if(DataType.IsNullOrEmpty(refMyPK)==false){
								newDB.setMyPK(refMyPK);
								newDB.Insert();
							}else{
								newDB.setMyPK(DBAccess.GenerGUID(0, null, null));
								newDB.Insert();
							}
						}
					}

				}
				if(oids.endsWith(",")){
					oids = oids.substring(0,oids.length()-1);
					DBAccess.RunSQL("DELETE FROM " + dtl1.getPTable() + " WHERE OID  NOT IN(" + oids + ") AND RefPK='"+toPKVal+"'");
				}
			}
		}

		//复制附件数据.
		FrmAttachments aths = new FrmAttachments(fromFrmID);
		FrmAttachments aths1 = new FrmAttachments(mapData.getNo());
		for (FrmAttachment ath : aths.ToJavaList())
		{
			Entity enn = aths1.GetEntityByKey(FrmAttachmentAttr.NoOfObj,ath.getNoOfObj());
			if(enn==null) continue;
			FrmAttachment ath1 = (FrmAttachment)enn;
			if(isDirectDelete){
				//删除可能存在的新oid数据。
				DBAccess.RunSQL("DELETE FROM Sys_FrmAttachmentDB WHERE NoOfObj='" + ath.getNoOfObj() + "' AND RefPKVal='" + toPKVal + "'");

				//找出旧数据.
				FrmAttachmentDBs athDBs = new FrmAttachmentDBs(fromFrmID, fromPKVal);
				for (FrmAttachmentDB athDB : athDBs.ToJavaList())
				{
					FrmAttachmentDB athDB_N = new FrmAttachmentDB();
					athDB_N.Copy(athDB);

					athDB_N.setFrmID(mapData.getNo());
					athDB_N.setRefPKVal(String.valueOf(toPKVal));
					athDB_N.setFKFrmAttachment(ath1.getMyPK());
					athDB_N.SetPara("RefMyPK",athDB.getMyPK());
					if (athDB_N.getHisAttachmentUploadType() == AttachmentUploadType.Single)
					{
						/*如果是单附件.*/
						athDB_N.setMyPK(athDB_N.getFKFrmAttachment() + "_" + toPKVal);
						if (athDB_N.getIsExits() == true)
						{
							continue; //说明上一个节点或者子线程已经copy过了, 但是还有子线程向合流点传递数据的可能，所以不能用break.
						}

						athDB_N.Insert();
					}
					else
					{
						athDB_N.setMyPK(DBAccess.GenerGUID());
						athDB_N.Insert();
					}
				}
			}else{
				//删除可能存在的新oid数据。
				DBAccess.RunSQL("DELETE FROM Sys_FrmAttachmentDB WHERE NoOfObj='" + ath.getNoOfObj() + "' AND RefPKVal='" + toPKVal + "'");

				//找出旧数据.
				FrmAttachmentDBs athDBs = new FrmAttachmentDBs(fromFrmID, fromPKVal);
				for (FrmAttachmentDB athDB : athDBs.ToJavaList())
				{
					FrmAttachmentDB athDB_N = new FrmAttachmentDB();
					athDB_N.Copy(athDB);

					athDB_N.setFrmID(mapData.getNo());
					athDB_N.setRefPKVal(String.valueOf(toPKVal));
					athDB_N.setFKFrmAttachment(ath1.getMyPK());
					String refMyPK = athDB.GetParaString("RefMyPK");
					athDB_N.SetPara("RefMyPK","");
					if (athDB_N.getHisAttachmentUploadType() == AttachmentUploadType.Single)
					{
						/*如果是单附件.*/
						athDB_N.setMyPK(athDB_N.getFKFrmAttachment() + "_" + toPKVal);
						if (athDB_N.getIsExits() == true)
						{
							continue; //说明上一个节点或者子线程已经copy过了, 但是还有子线程向合流点传递数据的可能，所以不能用break.
						}

						athDB_N.Insert();
					}
					else
					{
						if(DataType.IsNullOrEmpty(refMyPK)==false){
							athDB_N.setMyPK(refMyPK);
							athDB_N.Insert();
						}else{
							athDB_N.setMyPK(DBAccess.GenerGUID());
							athDB_N.Insert();
						}
					}
				}
			}

		}
		return "赋值成功";
	}
	public static DataTable DB_StartDicts()
	{
		String sql = "SELECT A.No,A.Name,B.Name AS SortName,A.Icon FROM Sys_MapData A, Sys_FormTree B ";
		sql += "  WHERE  A.FK_FormTree =B.No and A.EntityType =2  AND A.OrgNo='" + bp.web.WebUser.getOrgNo() + "' ";

		DataTable dt = DBAccess.RunSQLReturnTable(sql);

		if (SystemConfig.getAppCenterDBFieldCaseModel() != FieldCaseModel.None)
		{
			dt.Columns.get(0).ColumnName = "No";
			dt.Columns.get(1).ColumnName = "Name";
			dt.Columns.get(2).ColumnName = "SortName";
			dt.Columns.get(3).ColumnName = "Icon";
		}
		return dt;
	}

	/**
	 获得发起列表

	 @param empID
	 @return
	*/
	public static DataTable DB_StartBills(String empID) throws Exception {
		String sql = "SELECT A.No,A.Name,B.Name AS SortName,A.Icon FROM Sys_MapData A, Sys_FormTree B ";
		sql += "  WHERE  A.FK_FormTree =B.No and A.EntityType =1 ";

		if (bp.difference.SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
		{
			sql += " AND A.OrgNo='" + bp.web.WebUser.getOrgNo() + "' ";
		}

		DataTable dt = DBAccess.RunSQLReturnTable(sql);

		if (SystemConfig.getAppCenterDBFieldCaseModel() != FieldCaseModel.None)
		{
			dt.Columns.get(0).ColumnName = "No";
			dt.Columns.get(1).ColumnName = "Name";
			dt.Columns.get(2).ColumnName = "SortName";
			dt.Columns.get(3).ColumnName = "Icon";
		}
		return dt;
	}

	/**
	 * 近期发起的单据
	 * @param empID
	 * @return
	 */
	public static DataTable DB_Recent(String empID) throws Exception {
		GenerBills gbs = new GenerBills();
		QueryObject qo = new QueryObject(gbs);

		qo.addLeftBracket();
		qo.AddWhere(GenerBillAttr.CurrCheckerNos, " NOT LIKE ", "%" + WebUser.getNo() + "%");
		qo.addAnd();
		qo.AddWhere(GenerBillAttr.Emps, " LIKE ", "%" + WebUser.getNo() + "%");
		qo.addRightBracket();

		qo.addAnd();

		qo.AddWhere(GenerBillAttr.BillState, " >= ",1);
		qo.addOrderBy("RDT");
		qo.Top = 200;
		qo.DoQuery();
		return gbs.ToDataTableField();
	}

	/**
	 * 收藏
	 * @param userNo
	 * @return
	 */
	public static DataTable DB_Focus(String userNo) throws Exception {
		GenerBills gbs = new GenerBills();
		QueryObject qo = new QueryObject(gbs);

		qo.addLeftBracket();
		qo.AddWhere(GenerBillAttr.CurrCheckerNos, " NOT LIKE ", "%" + WebUser.getNo() + "%");
		qo.addAnd();
		qo.AddWhere(GenerBillAttr.Emps, " LIKE ", "%" + WebUser.getNo() + "%");
		qo.addRightBracket();
		qo.addAnd();
		qo.AddWhere(GenerBillAttr.AtPara,"like", "'%F_" + userNo + "=1%'");
		qo.addAnd();
		qo.AddWhere(GenerBillAttr.BillState, " >= ",1);
		qo.addOrderBy("RDT");
		qo.DoQuery();
		return gbs.ToDataTableField();
	}

	public static DataTable DB_Todolist() throws Exception {

		return DB_Todolist(WebUser.getNo(),null);
	}
	/**
	 获得待办列表

	 @param empNo
	 @param frmID
	 @return
	*/
	public static DataTable DB_Todolist(String empNo,String frmID) throws Exception {
		if (empNo == null)
			empNo = WebUser.getNo();
		String sql = "";
		sql = "SELECT A.BillNo, A.WorkID,A.Title,A.FrmID,A.FrmName,A.Starter,A.StarterName,A.RDT,B.EmpNo,B.EmpName,B.DeptNo,B.DeptName,B.Idx,A.BillState,A.AtPara,";
		sql += " A.RDT,A.Sender,A.SendDT,A.SDTOfNode,B.RDT AS ADT ";
		sql += " FROM Frm_GenerBill A, Frm_GenerWorker B ";
		sql += " WHERE A.WorkID=B.WorkID AND (B.PassSta=3 OR B.PassSta=5 OR B.PassSta=0 ) ";
		sql += " AND B.EmpNo='" + empNo + "'";  //5=退回，3=审核中,0=待办审核中.
		if (DataType.IsNullOrEmpty(frmID) == false)
			sql += " AND B.FrmID='" + frmID + "'";

		DataTable dt = null;
		try
		{
			dt = DBAccess.RunSQLReturnTable(sql);
		}
		catch(Exception ex)
		{
			GenerBill gb = new GenerBill();
			gb.CheckPhysicsTable();
			GenerWorker gw = new GenerWorker();
			gw.CheckPhysicsTable();
			dt = DBAccess.RunSQLReturnTable(sql);
		}

		if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.UpperCase)
		{
			dt.Columns.get("WORKID").ColumnName = "WorkID";
			dt.Columns.get("TITLE").ColumnName = "Title";
			dt.Columns.get("FRMID").ColumnName = "FrmID";
			dt.Columns.get("BILLNO").ColumnName = "BillNo";
			dt.Columns.get("ATPARA").ColumnName = "AtPara";

			dt.Columns.get("RDT").ColumnName = "RDT";
			dt.Columns.get("SENDER").ColumnName = "Sender";
			dt.Columns.get("SENDDT").ColumnName = "SendDT";
			dt.Columns.get("SDTOFNODE").ColumnName = "SDTOfNode";

			dt.Columns.get("FRMNAME").ColumnName = "FrmName";
			dt.Columns.get("STARTER").ColumnName = "Starter";
			dt.Columns.get("STARTERNAME").ColumnName = "StarterName";

			dt.Columns.get("RDT").ColumnName = "RDT";
			dt.Columns.get("EMPNO").ColumnName = "EmpNo";
			dt.Columns.get("EMPNAME").ColumnName = "EmpName";

			dt.Columns.get("DEPTNO").ColumnName = "DeptNo";
			dt.Columns.get("DEPTNAME").ColumnName = "DeptName";
			dt.Columns.get("IDX").ColumnName = "Idx";
		}

		if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.Lowercase)
		{
			dt.Columns.get("workid").ColumnName = "WorkID";
			dt.Columns.get("title").ColumnName = "Title";
			dt.Columns.get("billno").ColumnName = "BillNo";
			dt.Columns.get("atpara").ColumnName = "AtPara";

			dt.Columns.get("frmid").ColumnName = "FrmID";
			dt.Columns.get("frmname").ColumnName = "FrmName";
			dt.Columns.get("starter").ColumnName = "Starter";
			dt.Columns.get("startername").ColumnName = "StarterName";

			dt.Columns.get("rdt").ColumnName = "RDT";
			dt.Columns.get("sender").ColumnName = "Sender";
			dt.Columns.get("senddt").ColumnName = "SendDT";
			dt.Columns.get("sdtofnode").ColumnName = "SDTOfNode";

			dt.Columns.get("rdt").ColumnName = "RDT";
			dt.Columns.get("empno").ColumnName = "EmpNo";
			dt.Columns.get("empname").ColumnName = "EmpName";

			dt.Columns.get("deptno").ColumnName = "DeptNo";
			dt.Columns.get("deptname").ColumnName = "DeptName";
			dt.Columns.get("idx").ColumnName = "Idx";
		}
		return dt;
	}

	/**
	 草稿列表

	 @param frmID 单据ID
	 @param empID 操作员
	 @return
	*/
	public static DataTable DB_Draft(String frmID, String empID) throws Exception {
		if (DataType.IsNullOrEmpty(empID) == true)
		{
			empID = WebUser.getNo();
		}

		GenerBills bills = new GenerBills();
		bills.Retrieve(GenerBillAttr.FrmID, frmID, GenerBillAttr.Starter, empID, null);

		return bills.ToDataTableField("dt");
	}

	public static String GenerTitle(String titleRole, Entity wk) throws Exception {
		if (DataType.IsNullOrEmpty(titleRole))
		{
			// 为了保持与ccflow4.5的兼容,从开始节点属性里获取.
			Attr myattr = wk.getEnMap().getAttrs().GetAttrByKey("Title");
			if (myattr == null)
			{
				myattr = wk.getEnMap().getAttrs().GetAttrByKey("Title");
			}

			if (myattr != null)
			{
				titleRole = myattr.getDefaultVal().toString();
			}

			if (DataType.IsNullOrEmpty(titleRole) || titleRole.contains("@") == false)
			{
				titleRole = "@WebUser.DeptName-@WebUser.No,@WebUser.Name在@RDT发起.";
			}
		}

		if (Objects.equals(titleRole, "@OutPara") || DataType.IsNullOrEmpty(titleRole) == true)
		{
			titleRole = "@WebUser.DeptName-@WebUser.No,@WebUser.Name在@RDT发起.";
		}


		titleRole = titleRole.replace("@WebUser.No", WebUser.getNo());
		titleRole = titleRole.replace("@WebUser.Name", WebUser.getName());
		titleRole = titleRole.replace("@WebUser.DeptNameOfFull", WebUser.getDeptNameOfFull());
		titleRole = titleRole.replace("@WebUser.DeptName", WebUser.getDeptName());
		titleRole = titleRole.replace("@WebUser.DeptNo", WebUser.getDeptNo());
		titleRole = titleRole.replace("@RDT", DataType.getCurrentDateByFormart("yy年MM月dd日HH时mm分"));
		if (titleRole.contains("@"))
		{
			Attrs attrs = wk.getEnMap().getAttrs();

			// 优先考虑外键的替换,因为外键文本的字段的长度相对较长。
			for (Attr attr : attrs)
			{
				if (titleRole.contains("@") == false)
				{
					break;
				}
				if (attr.getItIsRefAttr()  == false)
				{
					continue;
				}
				titleRole = titleRole.replace("@" + attr.getKey(), wk.GetValStrByKey(attr.getKey()));
			}

			//在考虑其它的字段替换.
			for (Attr attr : attrs)
			{
				if (titleRole.contains("@") == false)
				{
					break;
				}

				if (attr.getItIsRefAttr()  == true)
				{
					continue;
				}
				titleRole = titleRole.replace("@" + attr.getKey(), wk.GetValStrByKey(attr.getKey()));
			}
		}
		titleRole = titleRole.replace('~', '-');
		titleRole = titleRole.replace("'", "”");

		// 为当前的工作设置title.
		wk.SetValByKey("Title", titleRole);
		return titleRole;
	}
	/**
	 生成单据编号

	 @param billNo 单据编号规则
	 @param workid 工作ID
	 @param en 实体类
	 @param frmID 表单ID
	 @return 生成的单据编号
	*/
	public static String GenerBillNo(String billNo, String workid, Entity en, String frmID)
	{
		if (DataType.IsNullOrEmpty(billNo))
		{
			billNo = "3";
		}

		if (billNo.contains("@"))
		{
			billNo = bp.wf.Glo.DealExp(billNo, en, null);
		}

		/*如果，Bill 有规则 */
		billNo = billNo.replace("{YYYY}", DataType.getCurrentDateByFormart("yyyy"));
		billNo = billNo.replace("{yyyy}", DataType.getCurrentDateByFormart("yyyy"));

		billNo = billNo.replace("{yy}", DataType.getCurrentDateByFormart("yy"));
		billNo = billNo.replace("{YY}", DataType.getCurrentDateByFormart("yy"));

		billNo = billNo.replace("{MM}", DataType.getCurrentDateByFormart("MM"));
		billNo = billNo.replace("{mm}", DataType.getCurrentDateByFormart("mm"));

		billNo = billNo.replace("{DD}", DateUtils.format(new Date(), "DD"));
		billNo = billNo.replace("{dd}", DateUtils.format(new Date(), "dd"));
		billNo = billNo.replace("{HH}", DateUtils.format(new Date(), "HH"));
		billNo = billNo.replace("{hh}", DateUtils.format(new Date(), "hh"));
		billNo = billNo.replace("{ss}", DateUtils.format(new Date(), "ss"));
		billNo = billNo.replace("{SSS}", DateUtils.format(new Date(), "SSS"));

		billNo = billNo.replace("{LSH}", workid);
		billNo = billNo.replace("{WorkID}", workid);
		billNo = billNo.replace("{OID}", workid);

		if (billNo.contains("@WebUser.DeptZi"))
		{
			String val = DBAccess.RunSQLReturnStringIsNull("SELECT Zi FROM Port_Dept WHERE No='" + WebUser.getDeptNo() + "'", "");
			billNo = billNo.replace("@WebUser.DeptZi", val.toString());
		}

		String sql = "";
		int num = 0;
		String supposeBillNo = billNo; //假设单据号，长度与真实单据号一致
		ArrayList<java.util.Map.Entry<Integer, Integer>> loc = new java.util.ArrayList<java.util.Map.Entry<Integer, Integer>>(); //流水号位置，流水号位数
		String lsh; //流水号设置码
		int lshIdx = -1; //流水号设置码所在位置
		java.util.Map<Integer, Integer>  map = new HashMap<Integer, Integer>();
		for (int i = 2; i < 9; i++)
		{
			lsh = "{LSH" + i + "}";

			if (!supposeBillNo.contains(lsh))
			{
				continue;
			}

			while (supposeBillNo.contains(lsh))
			{
				//查找流水号所在位置
				lshIdx = supposeBillNo.indexOf(lsh);
				//将找到的流水号码替换成假设的流水号
				supposeBillNo = (lshIdx == 0 ? "" : supposeBillNo.substring(0, lshIdx)) + bp.tools.StringHelper.padLeft("", i, '_') + (lshIdx + 6 < supposeBillNo.length() ? supposeBillNo.substring(lshIdx + 6) : "");
				//保存当前流程号所处位置，及流程号长度，以便之后使用替换成正确的流水号
				map.put(lshIdx, i);
			}
		}
		Iterator<java.util.Map.Entry<Integer, Integer>> iterator = map.entrySet().iterator();
		while (iterator.hasNext()) {
			java.util.Map.Entry<Integer, Integer> entry = iterator.next();
			loc.add(entry);
		}
		//数据库中查找符合的单据号集合,NOTE:此处需要注意，在LIKE中带有左广方括号时，要使用一对广播号将其转义
		sql = "SELECT BillNo FROM Frm_GenerBill WHERE BillNo LIKE '" + supposeBillNo.replace("[", "[[]") + "'" + " AND WorkID <> " + workid + " AND FrmID ='" + frmID + "' " + " ORDER BY BillNo DESC ";

		String maxBillNo = DBAccess.RunSQLReturnString(sql);
		int ilsh = 0;

		if (DataType.IsNullOrEmpty(maxBillNo))
		{
			//没有数据，则所有流水号都从1开始
			for (java.util.Map.Entry<Integer, Integer> kv : loc)
			{
				supposeBillNo = (kv.getKey() == 0 ? "" : supposeBillNo.substring(0, kv.getKey())) + bp.tools.StringHelper.padLeft("1", kv.getValue(), '0') + (kv.getKey() + kv.getValue() < supposeBillNo.length() ? supposeBillNo.substring(kv.getKey() + kv.getValue()) : "");
			}
		}
		else
		{
			//有数据，则从右向左开始判断流水号，当右侧的流水号达到最大值，则左侧的流水号自动加1
			HashMap<Integer, Integer> mlsh = new HashMap<Integer, Integer>();
			int plus1idx = -1;

			for (int i = loc.size() - 1; i >= 0; i--)
			{
				//获取单据号中当前位的流水码数
				ilsh = Integer.parseInt(bp.tools.StringHelper.substring(maxBillNo, loc.get(i).getKey(), loc.get(i).getValue()));

				if (plus1idx >= 0)
				{
					//如果当前码位被置为+1，则+1，同时将标识置为-1
					ilsh++;
					plus1idx = -1;
				}
				else
				{
					mlsh.put(loc.get(i).getKey(), i == loc.size() - 1 ? ilsh + 1 : ilsh);
					continue;
				}

				if (ilsh >= Integer.parseInt(bp.tools.StringHelper.padLeft("", loc.get(i).getValue(), '9')))
				{
					//右侧已经达到最大值
					if (i > 0)
					{
						//记录前位的码
						mlsh.put(loc.get(i).getKey(), 1);
					}
					else
					{
						supposeBillNo = "单据号超出范围";
						break;
					}

					//则将前一个流水码位，标记为+1
					plus1idx = i - 1;
				}
				else
				{
					mlsh.put(loc.get(i).getKey(), ilsh + 1);
				}
			}

			if (supposeBillNo.equals("单据号超出范围"))
			{
				return supposeBillNo;
			}

			//拼接单据号
			for (Map.Entry<Integer, Integer> kv : loc)
			{
				supposeBillNo = (kv.getKey() == 0 ? "" : supposeBillNo.substring(0, kv.getKey())) + StringHelper.padLeft(mlsh.get(kv.getKey()).toString(), kv.getValue(), '0') + (kv.getKey() + kv.getValue() < supposeBillNo.length() ? supposeBillNo.substring(kv.getKey() + kv.getValue()) : "");
			}
		}

		billNo = supposeBillNo;
		return billNo;
	}

	/**
	 生成单据编号

	 @param billNo 单据编号规则
	 @param en 实体类
	 @param frmID 表单ID
	 @return 生成的单据编号
	 */
	public static String GenerBillNoForEn(String billNo, Entity en, String frmID)
	{
		if (DataType.IsNullOrEmpty(billNo))
		{
			billNo = "3";
		}

		if (billNo.contains("@"))
		{
			billNo = bp.wf.Glo.DealExp(billNo, en, null);
		}

		/*如果，Bill 有规则 */
		billNo = billNo.replace("{YYYY}", DataType.getCurrentDateByFormart("yyyy"));
		billNo = billNo.replace("{yyyy}", DataType.getCurrentDateByFormart("yyyy"));

		billNo = billNo.replace("{yy}", DataType.getCurrentDateByFormart("yy"));
		billNo = billNo.replace("{YY}", DataType.getCurrentDateByFormart("yy"));

		billNo = billNo.replace("{MM}", DataType.getCurrentDateByFormart("MM"));
		billNo = billNo.replace("{mm}", DataType.getCurrentDateByFormart("mm"));

		billNo = billNo.replace("{DD}", DateUtils.format(new Date(), "DD"));
		billNo = billNo.replace("{dd}", DateUtils.format(new Date(), "dd"));
		billNo = billNo.replace("{HH}", DateUtils.format(new Date(), "HH"));
		billNo = billNo.replace("{hh}", DateUtils.format(new Date(), "hh"));
		billNo = billNo.replace("{ss}", DateUtils.format(new Date(), "ss"));
		billNo = billNo.replace("{SSS}", DateUtils.format(new Date(), "SSS"));


		if (billNo.contains("@WebUser.DeptZi"))
		{
			String val = DBAccess.RunSQLReturnStringIsNull("SELECT Zi FROM Port_Dept WHERE No='" + WebUser.getDeptNo() + "'", "");
			billNo = billNo.replace("@WebUser.DeptZi", val.toString());
		}

		String sql = "";
		int num = 0;
		String supposeBillNo = billNo; //假设单据号，长度与真实单据号一致
		ArrayList<java.util.Map.Entry<Integer, Integer>> loc = new java.util.ArrayList<java.util.Map.Entry<Integer, Integer>>(); //流水号位置，流水号位数
		String lsh; //流水号设置码
		int lshIdx = -1; //流水号设置码所在位置
		java.util.Map<Integer, Integer>  map = new HashMap<Integer, Integer>();
		for (int i = 2; i < 9; i++)
		{
			lsh = "{LSH" + i + "}";

			if (!supposeBillNo.contains(lsh))
			{
				continue;
			}

			while (supposeBillNo.contains(lsh))
			{
				//查找流水号所在位置
				lshIdx = supposeBillNo.indexOf(lsh);
				//将找到的流水号码替换成假设的流水号
				supposeBillNo = (lshIdx == 0 ? "" : supposeBillNo.substring(0, lshIdx)) + bp.tools.StringHelper.padLeft("", i, '_') + (lshIdx + 6 < supposeBillNo.length() ? supposeBillNo.substring(lshIdx + 6) : "");
				//保存当前流程号所处位置，及流程号长度，以便之后使用替换成正确的流水号
				map.put(lshIdx, i);
			}
		}
		Iterator<java.util.Map.Entry<Integer, Integer>> iterator = map.entrySet().iterator();
		while (iterator.hasNext()) {
			java.util.Map.Entry<Integer, Integer> entry = iterator.next();
			loc.add(entry);
		}
		//数据库中查找符合的单据号集合,NOTE:此处需要注意，在LIKE中带有左广方括号时，要使用一对广播号将其转义
		sql = "SELECT No FROM " + frmID + " WHERE No LIKE '" + supposeBillNo.replace("[", "[[]") + "'" + "  ORDER BY No DESC ";
		String maxBillNo = DBAccess.RunSQLReturnString(sql);
		int ilsh = 0;

		if (DataType.IsNullOrEmpty(maxBillNo))
		{
			//没有数据，则所有流水号都从1开始
			for (java.util.Map.Entry<Integer, Integer> kv : loc)
			{
				supposeBillNo = (kv.getKey() == 0 ? "" : supposeBillNo.substring(0, kv.getKey())) + bp.tools.StringHelper.padLeft("1", kv.getValue(), '0') + (kv.getKey() + kv.getValue() < supposeBillNo.length() ? supposeBillNo.substring(kv.getKey() + kv.getValue()) : "");
			}
		}
		else
		{
			//有数据，则从右向左开始判断流水号，当右侧的流水号达到最大值，则左侧的流水号自动加1
			HashMap<Integer, Integer> mlsh = new HashMap<Integer, Integer>();
			int plus1idx = -1;

			for (int i = loc.size() - 1; i >= 0; i--)
			{
				//获取单据号中当前位的流水码数
				ilsh = Integer.parseInt(bp.tools.StringHelper.substring(maxBillNo, loc.get(i).getKey(), loc.get(i).getValue()));

				if (plus1idx >= 0)
				{
					//如果当前码位被置为+1，则+1，同时将标识置为-1
					ilsh++;
					plus1idx = -1;
				}
				else
				{
					mlsh.put(loc.get(i).getKey(), i == loc.size() - 1 ? ilsh + 1 : ilsh);
					continue;
				}

				if (ilsh >= Integer.parseInt(bp.tools.StringHelper.padLeft("", loc.get(i).getValue(), '9')))
				{
					//右侧已经达到最大值
					if (i > 0)
					{
						//记录前位的码
						mlsh.put(loc.get(i).getKey(), 1);
					}
					else
					{
						supposeBillNo = "单据号超出范围";
						break;
					}

					//则将前一个流水码位，标记为+1
					plus1idx = i - 1;
				}
				else
				{
					mlsh.put(loc.get(i).getKey(), ilsh + 1);
				}
			}

			if (supposeBillNo.equals("单据号超出范围"))
			{
				return supposeBillNo;
			}

			//拼接单据号
			for (Map.Entry<Integer, Integer> kv : loc)
			{
				supposeBillNo = (kv.getKey() == 0 ? "" : supposeBillNo.substring(0, kv.getKey())) + StringHelper.padLeft(mlsh.get(kv.getKey()).toString(), kv.getValue(), '0') + (kv.getKey() + kv.getValue() < supposeBillNo.length() ? supposeBillNo.substring(kv.getKey() + kv.getValue()) : "");
			}
		}

		billNo = supposeBillNo;
		return billNo;
	}
}
