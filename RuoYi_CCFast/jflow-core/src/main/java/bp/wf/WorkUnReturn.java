package bp.wf;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.en.Entity;
import bp.port.Emp;
import bp.sys.EventListNode;
import bp.sys.GEDtl;
import bp.sys.MapDtl;
import bp.sys.MapDtls;
import bp.web.WebUser;
import bp.wf.template.*;

import java.util.Date;

/**
 撤销发送
*/
public class WorkUnReturn
{
	public String FlowNo = null;
	private Flow _HisFlow = null;
	public final Flow getHisFlow() throws Exception {
		if (_HisFlow == null)
		{
			this._HisFlow = new Flow(this.FlowNo);
		}
		return this._HisFlow;
	}

	private GenerWorkFlow _HisGenerWorkFlow = null;
	public final GenerWorkFlow getHisGenerWorkFlow() throws Exception {
		if(_HisGenerWorkFlow == null){
			this._HisGenerWorkFlow = new GenerWorkFlow(this.WorkID);
		}
		return this._HisGenerWorkFlow;
	}
	/**
	 工作ID
	*/
	public long WorkID = 0;
	/**
	 FID
	*/
	public long FID = 0;
	public int UnReturnToNodeID = 0;
	/**
	 * 当前流程实例记得
	 */
	private Node HisNode = null;
	/**
	 撤销到的节点
	 */
	private Node UnReturnToNode = null;

	public String dbstr = SystemConfig.getAppCenterDBVarStr();

	/**
	 当前节点
	 */
	private Work HisWork = null;
	public Work getHisWork()
	{
		return this.HisWork;
	}



	public WorkUnReturn(String flowNo, long workID, int unReturnToNode)
	{
		this(flowNo, workID, unReturnToNode, 0);
	}

	public WorkUnReturn(String flowNo, long workID)
	{
		this(flowNo, workID, 0, 0);
	}

	public WorkUnReturn(String flowNo, long workID, int unReturnToNode, long fid)
	{
		this.FlowNo= flowNo;
		this.WorkID = workID;
		this.FID = fid;
		this.UnReturnToNodeID = unReturnToNode; //撤销到节点.

	}

	/**
	 @return
	 */
	public final String DoUnReturn() throws Exception {
		//像获取撤销节点的WF_GenerWorkerList
		GenerWorkFlow gwf = this.getHisGenerWorkFlow();
		this.FID = gwf.getFID();
		GenerWorkerLists gwls = new GenerWorkerLists();
		gwls.Retrieve(GenerWorkerListAttr.WorkID,this.WorkID,GenerWorkerListAttr.FK_Node,gwf.getNodeID());
		String str = DoUnReturnIt();

		//如果异常的处理
		if(str.contains("err@") == false){
			String table = "ND" + Integer.parseInt(FlowNo) + "Track";
			String dbStr = SystemConfig.getAppCenterDBVarStr();
			//判断是否已经存在撤销退回的信息
			int nodeID = DBAccess.RunSQLReturnValInt("SELECT FK_Node FROM WF_GenerWorkFlow WHERE WorkID=" + this.WorkID, 0);
			Paras ps = new Paras();
			ps.SQL = new StringBuilder("SELECT NDFrom,EmpFrom,EmpFromT,ActionType FROM ")
					.append(table)
					.append(" WHERE ActionType=").append(ActionType.UnReturn.getValue()).append(" AND WorkID=")
					.append(dbStr)
					.append("WorkID  AND NDTo=")
					.append(nodeID)
					.append("   ORDER BY RDT DESC")
					.toString();
			ps.Add(TrackAttr.WorkID, this.WorkID);
			DataTable mydt = DBAccess.RunSQLReturnTable(ps);
			//说明已经撤销退回了信息，但是存在其他错误，不影响使用就不处理了
			if (mydt.Rows.size() != 0)
				return str;
			//需要修改信息
			ps.SQL = new StringBuilder("SELECT NDFrom,NDFromT,EmpFrom,EmpFromT,ActionType FROM ")
					.append(table)
					.append(" WHERE ActionType IN(2,201) AND WorkID=")
					.append(dbStr)
					.append("WorkID  AND NDFrom=")
					.append(nodeID)
					.append("   ORDER BY RDT DESC")
					.toString();
			ps.Add(TrackAttr.WorkID, this.WorkID);
			mydt = DBAccess.RunSQLReturnTable(ps);
			if (mydt.Rows.size() != 0) {
				DataRow dr = mydt.Rows.get(0);
				int actionType = Integer.parseInt(dr.getValue(4).toString());
				int tonodeID =Integer.parseInt(dr.getValue(0).toString());
				String toEmps = dr.getValue(2).toString();
				gwf = new GenerWorkFlow(this.WorkID);
				gwf.setWFState(WFState.ReturnSta);
				gwf.setFID(this.FID);
				gwf.setNodeID(tonodeID);
				gwf.setNodeName(dr.getValue(1).toString());
				gwf.setTodoEmps(toEmps+","+dr.getValue(3).toString()+";");
				gwf.setTodoEmpsNum(1);
				if(actionType == 201){
					gwf.SetPara("IsBackTracking", 1);
					if(this.FID ==0)
						for(GenerWorkerList item : gwls.ToJavaList()){
							if(item.getIsExits()==false)
								item.Delete();
							else{
								item.setPassInt(1);
								item.Update();
							}
						}
				}
				gwf.Update();

				//设置当前的节点为为待办
				GenerWorkerList gwl  = new GenerWorkerList();
				int i = gwl.Retrieve(GenerWorkerListAttr.WorkID,this.WorkID,GenerWorkerListAttr.FK_Node,nodeID,GenerWorkerListAttr.FK_Emp,toEmps);
				if(i!=0){
					gwl.setPassInt(0);
					gwl.Update();
				}

			}
		}

		return str;
	}
	/**
	 执行退回撤消
	 */
	private String DoUnReturnIt() throws Exception {
		GenerWorkFlow gwf = this.getHisGenerWorkFlow();
		this.FlowNo = gwf.getFlowNo();

		if (gwf.getWFState() != WFState.ReturnSta)
			return "err@该流程不是退回状态,不能执行撤销退回。";

		// 如果停留的节点是分合流。
		this.HisNode = new Node(gwf.getNodeID());
		//当前工作.
		this.HisWork = this.HisNode.getHisWork();

		this.getHisWork().setOID(gwf.getWorkID());
		this.getHisWork().RetrieveFromDBSources();

		this.UnReturnToNode = new Node(this.UnReturnToNodeID);
		//退回节点类型
		switch (this.UnReturnToNode.getHisRunModel())
		{
			case Ordinary: // 1： 普通节点撤销退回
				switch (this.HisNode.getHisRunModel())
				{
					case Ordinary: //1-1 普通节to普通节点
						return ExeUnReturn1_1();
					case FL: // 1-2 普通节to分流点
						return ExeUnReturn1_1();
					case HL: //1-3 普通节to合流点
						return ExeUnReturn1_1();
					case FHL: //1-4 普通节点to分合流点
						return ExeUnReturn1_1();
					case SubThreadSameWorkID: //1-5 普通节to子线程点
					case SubThreadUnSameWorkID: //1-5 普通节to子线程点
					default:
						throw new RuntimeException("@撤销退回错误:非法的设计模式或撤销退回模式.普通节to子线程点");
				}
			case FL: // 2: 分流节点向撤销退回
				switch (this.HisNode.getHisRunModel())
				{
					case Ordinary: //2.1 分流点to普通节点
						return ExeUnReturn1_1();
					case FL: //2.2 分流点to分流点
					case HL: //2.3 分流点to合流点,分合流点
					case FHL:
						return ExeUnReturn1_1();
					case SubThreadSameWorkID: // 2.4 分流点to子线程点
					case SubThreadUnSameWorkID: // 2.4 分流点to子线程点
					default:
						throw new RuntimeException("@撤销退回错误:非法的设计模式或撤销退回模式.分流节点to子线程点");
				}
			case HL: // 3: 合流节点撤销下退回
				switch (this.HisNode.getHisRunModel())
				{
					case Ordinary: //3.1 普通工作节点
						return ExeUnReturn1_1();
					case FL: //3.2 合流点向分流点退回
						throw new RuntimeException("@撤销退回错误:不支持合流节点退回到分流节点再撤销退回");
					case HL: //3.3 合流点
					case FHL:
						throw new RuntimeException("@撤销退回错误:不支持合流节点退回到分合流节点再撤销退回");
					case SubThreadSameWorkID: //3.4 合流点退回到子线程再撤销
					case SubThreadUnSameWorkID: //3.4 合流点退回子线程再撤销
						return ExeUnReturn3_4();
					default:
						throw new RuntimeException("@没有判断的节点类型(" + this.HisNode.getName() + ")");
				}
			case FHL: // 4: 分流节点向下发送的
				switch (this.HisNode.getHisRunModel())
				{
					case Ordinary: //4.1 普通工作节点
						return ExeUnReturn1_1();
					case FL: //4.2 分流点
					case HL: //4.3 合流点
					case FHL:
						throw new RuntimeException("@尚未完成.");
					case SubThreadSameWorkID: //4.5 子线程
					case SubThreadUnSameWorkID: //4.5 子线程
						return ExeUnReturn3_4();
					default:
						throw new RuntimeException("@没有判断的节点类型(" + this.HisNode.getName() + ")");
				}
			case SubThreadSameWorkID: // 5: 子线程节点向下发送的
			case SubThreadUnSameWorkID: // 5: 子线程节点向下发送的
				switch (this.HisNode.getHisRunModel())
				{
					case Ordinary: //5.1 普通工作节点
						throw new RuntimeException("@非法的撤销退回模式,,请反馈给管理员.");
					case FL: //5.2 分流点
						/*子线程退回给分流点.*/
						return ExeUnReturn5_2();
					case HL: //5.3 合流点
						throw new RuntimeException("@非法的退回模式,请反馈给管理员.");
					case FHL: //5.4 分合流点
						return ExeUnReturn5_2();
					//throw new Exception("@目前不支持此场景下的退回,请反馈给管理员.");
					case SubThreadSameWorkID: //5.5 子线程
					case SubThreadUnSameWorkID: //5.5 子线程
						return ExeUnReturn1_1();
					default:
						throw new RuntimeException("@没有判断的节点类型(" + this.HisNode.getName() + ")");
				}
			default:
				throw new RuntimeException("@没有判断的退回类型:" + this.UnReturnToNode.getHisRunModel());
		}

	}

	/**
	 * 普通节点退回撤销到普通节点
	 * @return
	 * @throws Exception
	 */
	private String ExeUnReturn1_1() throws Exception {
		GERpt rpt = this.HisNode.getHisFlow().getHisGERpt();
		rpt.setOID(this.WorkID);
		if (rpt.RetrieveFromDBSources() == 0)
		{
			rpt.setOID(this.FID);
			rpt.RetrieveFromDBSources();
		}

		//撤销退回前事件
		String atPara = "@ToNode=" + this.UnReturnToNode.getNodeID();

		//如果事件返回的信息不是 null，就终止执行。
		String msg = ExecEvent.DoNode(EventListNode.UnReturnBefore, this.HisNode, this.HisWork, null, atPara);
		if (!DataType.IsNullOrEmpty(msg))
			return msg;
		else msg="";
		// 计算出来 退回到节点的应完成时间.
		GenerWorkFlow gwf =this.getHisGenerWorkFlow();
		//撤销退回节点，被撤销的节点和撤销到的节点
		boolean isBackTracking = gwf.GetParaBoolen("IsBackTracking",false);
		//获取当前节点的处理人
		GenerWorkerLists gwls = new GenerWorkerLists(gwf.getWorkID(),gwf.getNodeID() );
		String empNos = "";
		String empNames = "";
		String infos = "";
		for (GenerWorkerList item : gwls.ToJavaList())
		{
			item.setItIsPass(true);
			item.setItIsRead(true);
			item.Update();
			infos+=item.getEmpNo()+","+item.getEmpName()+",";
			empNos += item.getEmpNo();
			empNames += item.getEmpName();
		}
		//更新节点设置他的状态.
		bp.da.DBAccess.RunSQL("UPDATE WF_GenerWorkerList SET IsPass=1 WHERE WorkID =" + gwf.getWorkID() + "  AND FK_Node=" + gwf.getNodeID());
		// 改变当前待办工作节点
		gwf.setWFState(WFState.Runing);
		gwf.setNodeID(this.UnReturnToNode.getNodeID());
		gwf.setNodeName(this.UnReturnToNode.getName());

		gwf.setSender(infos);
		gwf.setHuiQianTaskSta(HuiQianTaskSta.None);
		gwf.setHuiQianZhuChiRen("");
		gwf.setHuiQianZhuChiRenName("");
		gwf.setParasToNodes("");
		gwf.setTodoEmpsNum(1);
		gwf.setTodoEmps(WebUser.getNo()+","+WebUser.getName()+";");
		gwf.SetPara("IsBackTracking", 0);
		gwf.Update();

		//更新待办状态.
		GenerWorkerList mygwl = new GenerWorkerList();
		int i = mygwl.Retrieve("WorkID",gwf.getWorkID(),"FK_Node",this.UnReturnToNodeID,"FK_Emp",WebUser.getNo());
		//缺失信息，不可能出现的错误
		if(i == 1){
			mygwl.setPassInt(0);
			mygwl.setItIsRead(true);
			mygwl.Update();
		}else{
			mygwl.setWorkID(gwf.getWorkID());
			mygwl.setNodeID(this.UnReturnToNode.getNodeID());
			mygwl.setNodeName(this.UnReturnToNode.getName());
			mygwl.setDeptNo(WebUser.getDeptNo());
			mygwl.setDeptName(WebUser.getDeptName());

			mygwl.setEmpNo(WebUser.getNo());
			mygwl.setEmpName(WebUser.getName());
			mygwl.setFlowNo(this.HisNode.getFlowNo());
			mygwl.setPassInt(0);
			mygwl.setItIsRead(true);
			mygwl.setSDT(DataType.getCurrentDateTimess());
			mygwl.setRDT(DataType.getCurrentDateTimess());
			mygwl.setSender(infos);
			mygwl.Insert();
		}


		//更新流程报表数据.
		Paras ps = new Paras();
		ps.SQL = "UPDATE " + this.HisNode.getHisFlow().getPTable() + " SET  WFState=" + dbstr + "WFState, FlowEnder=" + dbstr + "FlowEnder, FlowEndNode=" + dbstr + "FlowEndNode, FlowEndNodeName=" + dbstr + "FlowEndNodeName WHERE OID=" + dbstr + "OID";
		ps.Add("WFState", WFState.Runing.getValue());
		ps.Add("FlowEnder", WebUser.getNo(), false);
		ps.Add("FlowEndNode", this.UnReturnToNode.getNodeID());
		ps.Add("FlowEndNodeName", this.UnReturnToNode.getName());
		ps.Add("OID", this.WorkID);
		DBAccess.RunSQL(ps);

		//调用补全数据的方式，不然会导致两个节点之间撤回退回时,信息丢失
		if(isBackTracking==false)
			this.AddSpanNodesGenerWorkerListData();

		// 加入track.
		this.AddToTrack(ActionType.UnReturn, empNos, empNames,this.UnReturnToNode.getNodeID(), this.UnReturnToNode.getName());
		// 退回后发送的消息事件
		PushMsgs pms = new PushMsgs();
		pms.Retrieve(PushMsgAttr.NodeID, this.UnReturnToNode.getNodeID(), PushMsgAttr.EventNo, EventListNode.ReturnAfter, null);
		for (PushMsg pm : pms.ToJavaList())
		{
			pm.DoSendMessage(this.HisNode, this.HisWork, null, null, null, empNos,this.WorkID);
		}
		// 把消息
		atPara += "@UnSendFromEmpIDs=" + empNos;
		String text = ExecEvent.DoNode(EventListNode.UnReturnAfter, this.HisNode, this.HisWork, null, atPara);
		if (text == null)
		{
			text = "";
		}
		if (text != null && text.length() > 1000)
		{
			text = "退回事件:无返回信息.";
		}


		return "工作已经被您从(" + this.HisNode.getName() + "),"+empNames+"撤销回来.\n\r" + msg + text;

	}

	/**
	 合流点退回撤销子线程
	 */
	private String ExeUnReturn3_4() throws Exception {
		//退回前事件
		String atPara = "@ToNode=" + this.UnReturnToNode.getNodeID();

		//如果事件返回的信息不是null，就终止执行。
		String msg = ExecEvent.DoNode(EventListNode.UnReturnBefore, this.HisNode, this.HisWork, null, atPara);
		if (msg != null)
			return msg;
		else msg = "";
		String info = "@工作已经成功的从（" + this.HisNode.getName() + "）人员：";
		GenerWorkerLists gwls = new GenerWorkerLists();
		gwls.Retrieve(GenerWorkerListAttr.WorkID, this.WorkID, GenerWorkerListAttr.FK_Node, this.HisNode.getNodeID(), null);

		String fromEmp = "";
		String fromEmpName = "";
		for (GenerWorkerList item : gwls.ToJavaList())
		{
			item.setItIsPass(true);
			item.setItIsRead(true);
			item.Update();
			info += item.getEmpNo() + "," + item.getEmpName();
			fromEmp = item.getEmpNo();
			fromEmpName = item.getEmpName();
		}
		info+="撤回";
		//恢复已经发向合流点的汇总数据.
		MapDtls dtls = new MapDtls("ND" + this.UnReturnToNode.getNodeID());
		for (MapDtl dtl : dtls.ToJavaList())
		{
			/*如果是合流数据*/
			if (dtl.getItIsHLDtl())
			{
				GEDtl geDtl = dtl.getHisGEDtl();
				geDtl.Copy(this.HisWork);
				geDtl.setRefPK(String.valueOf(this.getHisWork().getFID())); // RefPK 就是当前子线程的FID.
				geDtl.setRec(fromEmp);
				geDtl.setRDT(DataType.getCurrentDateTime());
				geDtl.SetValByKey("PWorkID", this.getHisGenerWorkFlow().getPWorkID());
				geDtl.SetValByKey("PFID", this.getHisGenerWorkFlow().getPFID());

				///#region 判断是否是质量评价
				if (this.UnReturnToNode.getItIsEval())
				{
					/*如果是质量评价流程*/
					geDtl.SetValByKey(WorkSysFieldAttr.EvalEmpNo, fromEmp);
					geDtl.SetValByKey(WorkSysFieldAttr.EvalEmpName, fromEmpName);
					geDtl.SetValByKey(WorkSysFieldAttr.EvalCent, 0);
					geDtl.SetValByKey(WorkSysFieldAttr.EvalNote, "");
				}

				///#endregion
				///#region 执行插入数据.
				try
				{
					geDtl.InsertAsOID(this.WorkID);
				}
				catch (java.lang.Exception e)
				{
					geDtl.Update();
				}
			}
		}

		GenerWorkFlow gwf = new GenerWorkFlow(this.WorkID);
		gwf.setNodeID(this.UnReturnToNode.getNodeID());
		gwf.setNodeName(this.UnReturnToNode.getName());
		gwf.setWFState(WFState.Runing);
		gwf.setSender(fromEmp + "," + fromEmpName + ";");

		gwf.SetPara("IsBackTracking", 0);
		gwf.Update();
		// 加入track.
		this.AddToTrack(ActionType.UnReturn, fromEmp, fromEmpName, this.UnReturnToNode.getNodeID(), this.UnReturnToNode.getName());
		//退回消息事件
		PushMsgs pms = new PushMsgs();
		pms.Retrieve(PushMsgAttr.NodeID, this.HisNode.getNodeID(), PushMsgAttr.EventNo, EventListNode.UnReturnAfter, null);
		for (PushMsg pm : pms.ToJavaList())
		{
			pm.DoSendMessage(this.HisNode, this.HisWork, null, null, null, fromEmp,this.WorkID);
		}
		//退回后事件
		atPara += "@UnReturnFromEmpIDs=" + fromEmp;
		String text = ExecEvent.DoNode(EventListNode.UnReturnAfter, this.HisNode, this.HisWork, null, atPara);
		if (text != null && text.length() > 1000)
		{
			text = "撤销退回事件:无返回信息.";
		}
		if (text == null)
		{
			text = "";
		}
		// 返回退回信息.
		return info + ".\n\r" + msg + text;
	}

	/**
	 子线程退回撤销分流点

	 @return
	 */
	private String ExeUnReturn5_2() throws Exception {
		//退回前事件
		String atPara = "@ToNode=" + this.UnReturnToNode.getNodeID();

		//如果事件返回的信息不是null，就终止执行。
		String msg = ExecEvent.DoNode(EventListNode.UnReturnBefore, this.HisNode, this.HisWork, null, atPara);
		if (msg != null)
			return msg;
		else msg = "";
		GenerWorkFlow gwf = new GenerWorkFlow(this.WorkID);
		gwf.setNodeID(this.UnReturnToNode.getNodeID());
		String info = "@工作已经成功的退回到（" + UnReturnToNode.getName() + "）退回给：";

		//查询退回到的工作人员列表.
		GenerWorkerLists gwls = new GenerWorkerLists();
		gwls.Retrieve(GenerWorkerListAttr.WorkID, this.WorkID, GenerWorkerListAttr.FID, this.FID, GenerWorkerListAttr.FK_Node, this.HisNode.getNodeID(), null);
		if (gwls.size() != 1)
			throw new RuntimeException("@当前的工作人员列表数据丢失了,流程引擎错误.");

		String toEmp = "";
		String toEmpName = "";
		GenerWorkerList gwl = null;
		if (gwls.size() == 1)
		{
			gwl = gwls.get(0) instanceof GenerWorkerList ? (GenerWorkerList)gwls.get(0) : null;
			gwl.setPassInt(-2); // 分流节点待办
			gwl.setItIsRead(false);
			gwl.Update();
			info += gwl.getEmpNo() + "," + gwl.getEmpName();
			toEmp = gwl.getEmpNo();
			toEmpName = gwl.getEmpName();
		}


		gwf.setWFState(WFState.Runing);
		gwf.setNodeID(this.UnReturnToNode.getNodeID());
		gwf.setNodeName(this.UnReturnToNode.getName());
		gwf.setStarter(toEmp);
		gwf.setStarterName(toEmpName);
		gwf.setSender(toEmp + "," + toEmpName + ";");
		gwf.SetPara("IsBackTracking", 0);
		gwf.Update();


		//找到当前的工作数据.
		GenerWorkerList currWorker = new GenerWorkerList();
		int i = currWorker.Retrieve(GenerWorkerListAttr.FK_Emp, WebUser.getNo(), GenerWorkerListAttr.WorkID, this.WorkID, GenerWorkerListAttr.FK_Node, this.UnReturnToNode.getNodeID());
		if(i == 1){
			currWorker.setPassInt(0);
			currWorker.setItIsRead(true);
			currWorker.Update();
		}else{
			currWorker.setWorkID(gwf.getWorkID());
			currWorker.setNodeID(this.UnReturnToNode.getNodeID());
			currWorker.setNodeName(this.UnReturnToNode.getName());
			currWorker.setDeptNo(WebUser.getDeptNo());
			currWorker.setDeptName(WebUser.getDeptName());

			currWorker.setEmpNo(WebUser.getNo());
			currWorker.setEmpName(WebUser.getName());
			currWorker.setFlowNo(this.HisNode.getFlowNo());
			currWorker.setPassInt(0);
			currWorker.setItIsRead(true);
			currWorker.setSDT(DataType.getCurrentDateTimess());
			currWorker.setRDT(DataType.getCurrentDateTimess());
			currWorker.setSender(info);
			currWorker.Insert();
		}
		// 加入track.
		this.AddToTrack(ActionType.UnReturn, toEmp, toEmpName, this.UnReturnToNode.getNodeID(), this.UnReturnToNode.getName());
		//退回撤销消息事件
		PushMsgs pms = new PushMsgs();
		pms.Retrieve(PushMsgAttr.NodeID, this.HisNode.getNodeID(), PushMsgAttr.EventNo, EventListNode.UnReturnAfter, null);
		for (PushMsg pm : pms.ToJavaList())
		{
			pm.DoSendMessage(this.HisNode, this.HisWork, null, null, null, toEmp,this.WorkID);
		}
		//退回后事件
		atPara += "@UnReturnFromEmpIDs=" + toEmp;

		String text = ExecEvent.DoNode(EventListNode.UnReturnAfter, this.HisNode, this.HisWork, null, atPara);
		if (text != null && text.length() > 1000)
		{
			text = "退回撤销事件:无返回信息.";
		}
		if (text == null)
		{
			text = "";
		}
		// 返回退回信息.
		return info + ".\n\r" + msg+ text;
	}

	/**
	 增加日志

	 @param at 类型
	 @param fromEmp 从人员
	 @param fromEmpName 从人员名称
	 @param toNDid 到节点
	 @param toNDName 到节点名称
	 */
	public final void AddToTrack(ActionType at, String fromEmp, String fromEmpName, int toNDid, String toNDName) throws Exception {
		Track t = new Track();
		t.setWorkID(this.WorkID);
		t.setFID(this.FID);
		t.setRDT(DataType.getCurrentDateTimess());
		t.setHisActionType(at);
		t.setEmpFrom(fromEmp);
		t.setEmpFromT(fromEmpName);
		t.setNodeData("@DeptName=" + WebUser.getDeptName());
		t.FlowNo=this.HisNode.getFlowNo();
		if(at == ActionType.WorkCheck || at == ActionType.AutoWorkCheck){
			t.setNDFrom(toNDid);
			t.setNDFromT(toNDName);
			t.setNDTo(toNDid);
			t.setNDToT(toNDName);

			t.setEmpTo(fromEmp);
			t.setEmpToT(fromEmpName);
		}else{
			t.setNDFrom(this.HisNode.getNodeID());
			t.setNDFromT(this.HisNode.getName());
			if (toNDid == 0)
			{
				toNDid = this.HisNode.getNodeID();
				toNDName = this.HisNode.getName();
			}


			t.setNDTo(toNDid);
			t.setNDToT(toNDName);

			t.setEmpTo(WebUser.getNo());
			t.setEmpToT(WebUser.getName());
		}

		t.setMsg(WebUser.getName()+"从"+this.HisNode.getName()+",人员:"+fromEmpName+"撤销到"+this.UnReturnToNode.getName());
		t.Insert();
	}

	/**
	 补全两个节点之间的业务数据与流程引擎控制数据.
	 */
	private void AddSpanNodesGenerWorkerListData() throws Exception {
		Paras ps = new Paras();
		String dbStr = bp.difference.SystemConfig.getAppCenterDBVarStr();

		String trackTable = "ND"+Integer.parseInt(this.HisNode.getFlowNo())+"Track";
		String actionType = ActionType.Forward.getValue() + "," + ActionType.FlowOver.getValue() + "," + ActionType.ForwardFL.getValue() + "," + ActionType.ForwardHL.getValue()+","+ActionType.TeampUp.getValue()+","+ActionType.Skip.getValue();
		String sql = "SELECT  NDFrom,NDFromT,NDTo,EmpFrom,EmpFromT,EmpTo,EmpToT,NodeData,Msg,ActionType,RDT FROM " + trackTable + " WHERE   ActionType IN (" + actionType + ")  and WorkID=" + this.WorkID + " ORDER BY RDT DESC, NDFrom ";
		DataTable dt = DBAccess.RunSQLReturnTable(sql);
		if (dt.Rows.size() == 0)
		{
			throw new RuntimeException("@工作ID为:" + this.WorkID + "的数据不存在.");
		}
		//获取节点的信息集合
		String nodeIDs = "";
		for(DataRow dr :dt.Rows){
			int ndFrom = Integer.parseInt(dr.getValue(0).toString());
			int ndTo = Integer.parseInt(dr.getValue(2).toString());
			if(nodeIDs.contains(ndFrom+",")==false)
				nodeIDs+=ndFrom+",";
			if(nodeIDs.contains(ndTo+",")==false)
				nodeIDs+=ndTo+",";
		}
		if(nodeIDs.length()>0 && nodeIDs.endsWith(","))  nodeIDs = nodeIDs.substring(0, nodeIDs.length()-1);
		Nodes nodes = new Nodes();
		nodes.RetrieveIn("NodeID","("+nodeIDs+")");
		GenerWorkFlow gwf = this.getHisGenerWorkFlow();
		Node nd = null;
		Node toNode = null;
		GenerWorkerList gwl = null;
		WorkOpt workOpt = null;
		Entity en = null;
		for (DataRow dr : dt.Rows)
		{
			int ndFrom = Integer.parseInt(dr.getValue(0).toString());
			String ndFromT = dr.getValue(1).toString();
			int ndTo = Integer.parseInt(dr.getValue(2).toString());
			String EmpFrom = dr.getValue(3).toString();
			String EmpFromT = dr.getValue(4).toString();
			String EmpTo = dr.getValue(5).toString();
			String EmpToT = dr.getValue(6).toString();
			String nodeData = dr.getValue(7).toString();
			String msg = dr.getValue(8).toString();
			ActionType at = ActionType.forValue(Integer.parseInt(dr.getValue(9).toString()));
			String rdt = dr.getValue(10).toString();
			if(gwl!=null){
				gwl.setSender(EmpFrom+","+EmpFromT);
				gwl.setRDT(rdt);
				Date dtOfShould = new Date(); // LocalDateTime.MIN;
				//增加天数. 考虑到了节假日.
				if (nd.getHisCHWay() == CHWay.ByTime) {
					//按天、小时考核
					if (nd.GetParaInt("CHWayOfTimeRole", 0) == 0) {
						//增加天数. 考虑到了节假日.
						//判断是修改了节点期限的天数
						int timeLimit = nd.getTimeLimit();
						dtOfShould = Glo.AddDayHoursSpan(DataType.stringToDate(rdt), timeLimit, nd.getTimeLimitHH(), nd.getTimeLimitMM(), nd.getTWay());
					}
					//按照节点字段设置
					if (nd.GetParaInt("CHWayOfTimeRole", 0) == 1) {
						//获取设置的字段、
						String keyOfEn = nd.GetParaString("CHWayOfTimeRoleField");
						if (DataType.IsNullOrEmpty(keyOfEn) == true) {
							nd.setHisCHWay(CHWay.None);
						} else {
							dtOfShould = DataType.ParseSysDateTime2DateTime(this.HisWork.GetValByKey(keyOfEn).toString());
						}
					}
				}
				// 应完成日期.
				String sdt = DataType.SysDateTimeFormat(dtOfShould);
				gwl.setSDT(sdt);
				gwl.setDTOfWarning(sdt);
				gwl.Update();
			}
			en = nodes.GetEntityByKey("NodeID",ndFrom);
			if(en!=null)
				nd = (Node)en;
			else
				nd = new Node(ndFrom);
//			if(msg.contains("WorkCheck@") && ndFrom != this.UnReturnToNodeID){
//				//需要增加Track信息
//				String[] strs = msg.split("WorkCheck@");
//				if(DataType.IsNullOrEmpty(strs[1])==false){
//					AddToTrack(at==ActionType.Skip?ActionType.AutoWorkCheck:ActionType.WorkCheck,EmpFrom,EmpFromT,ndFrom,ndFromT,strs[1]);
//				}
//			}
			//增加WF_WorkOpt的信息
			if(ndFrom != this.UnReturnToNodeID){
				Entity entity = nodes.GetEntityByKey("NodeID",ndTo);
				if(entity!=null)
					toNode = (Node)entity;
				else
					toNode = new Node(ndTo);
				if(toNode.getHisDeliveryWay() == DeliveryWay.BySelected){
					workOpt = new WorkOpt();
					workOpt.setWorkID(gwf.getWorkID());
					workOpt.setNodeID(ndFrom);
					workOpt.setToNodeID(ndTo);
					workOpt.SetValByKey("NodeName",nd.getName());
					workOpt.SetValByKey("ToNodeName",toNode.getName());
					workOpt.setStarterName(EmpFromT);
					workOpt.SetValByKey("StartRDT",rdt);
					workOpt.SetValByKey("Title",gwf.getTitle());
					workOpt.setEmpNo(EmpFrom);
					workOpt.SetValByKey("StarterName",gwf.getTitle());
					workOpt.setSendEmps(EmpTo);
					workOpt.SetValByKey("SendEmpsT",EmpToT);
					workOpt.setMyPK(workOpt.getEmpNo()+"_"+workOpt.getNodeID()+"_"+workOpt.getToNodeID()+"_"+workOpt.getWorkID());
					if(workOpt.getIsExits()==true)
						workOpt.Update();
					else workOpt.Insert();
				}
			}

			// 增加上 工作人员的信息.
			gwl = new GenerWorkerList();
			gwl.setWorkID(this.WorkID);
			gwl.setFlowNo(this.HisNode.getFlowNo());
			gwl.setItIsRead(true);
			gwl.setNodeID(ndFrom);
			gwl.setNodeName(ndFromT);
			if (gwl.getNodeID() == this.UnReturnToNodeID){
				gwl.setItIsPass(false);
				gwl.setSDT(rdt);
				gwl.setRDT(DataType.getCurrentDateTimess());
			}
			else {
				gwl.setItIsPass(true);
				gwl.setCDT(rdt);
			}

			if (gwl.getNodeID() == this.UnReturnToNodeID)
			{
				if(EmpFrom.equals(WebUser.getNo()))
					gwl.setItIsPass(false);
				else
					gwl.setItIsPass(true);
			}

			gwl.setEmpNo(EmpFrom);
			gwl.setEmpName(EmpFromT);
			if (gwl.getIsExits())
				continue; //有可能是反复退回的情况.
			Emp emp = new Emp(gwl.getEmpNo());
			String deptNo = emp.getDeptNo();
			String deptName = emp.getDeptText();
			if(DataType.IsNullOrEmpty(nodeData) == false){
				AtPara atPara = new AtPara(nodeData);
				deptNo = atPara.GetValStrByKey("DeptNo");
				if(DataType.IsNullOrEmpty(deptNo))
					deptNo = emp.getDeptNo();
				deptName = atPara.GetValStrByKey("DeptName");
				if(DataType.IsNullOrEmpty(deptName))
					deptName = emp.getDeptNo();
			}
			gwl.setDeptNo(deptNo);
			gwl.setDeptName(deptName);
			gwl.setDTOfWarning(gwf.getSDTOfNode());
			gwl.setItIsEnable(true);
			gwl.setWhoExeIt(nd.getWhoExeIt());
			gwl.Insert();
			if (gwl.getNodeID() == this.HisNode.getNodeID())
				break;
		}
	}

}
