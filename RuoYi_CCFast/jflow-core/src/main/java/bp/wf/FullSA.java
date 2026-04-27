package bp.wf;

import bp.da.*;
import bp.web.WebUser;
import bp.wf.template.*;
import bp.port.*;
import java.util.Date;
import java.util.LinkedList;
import java.util.Queue;

/**
 计算未来处理人
 */
public class FullSA
{

	///#region 方法.
	/**
	 计算两个时间点.

	 @param sa
	 @param nd
	 */
	private void InitDT(SelectAccper sa, Node nd) throws Exception {
		//计算上一个时间的发送点.
		if (this.LastTimeDot == null)
		{
			Paras ps = new Paras();
			ps.SQL = "SELECT SDT FROM WF_GenerWorkerList WHERE WorkID=" + ps.getDBStr() + "WorkID AND FK_Node=" + ps.getDBStr() + "FK_Node";
			ps.Add("WorkID", this.HisCurrWorkNode.getWorkID());
			ps.Add("FK_Node", nd.getNodeID());
			DataTable dt = DBAccess.RunSQLReturnTable(ps);

			for (DataRow dr : dt.Rows)
			{
				this.LastTimeDot = dr.getValue(0).toString();
				break;
			}
		}

		//上一个节点的发送时间点或者 到期的时间点，就是当前节点的接受任务的时间。
		sa.setPlanADT(this.LastTimeDot);
		if(DataType.IsNullOrEmpty(this.LastTimeDot) == false && this.LastTimeDot.equals("无")==false){
			//计算当前节点的应该完成日期。
			Date dtOfShould = Glo.AddDayHoursSpan( this.LastTimeDot, nd.getTimeLimit(), nd.getTimeLimitHH(), nd.getTimeLimitMM(), nd.getTWay());
			sa.setPlanSDT(DataType.dateToStr(dtOfShould,DataType.getSysDatetimeFormatCN()));

			//给最后的时间点复制.
			this.LastTimeDot = sa.getPlanSDT();
		}

	}
	/**
	 当前节点应该完成的日期.
	 */
	private String LastTimeDot = null;
	/**
	 工作Node.
	 */
	public WorkNode HisCurrWorkNode = null;

	///#endregion 方法.

	/**
	 自动计算未来处理人（该方法在发送成功后执行.）
	 */
	public FullSA()
	{
	}
	public long WorkID = 0;
	public GERpt geRpt = null;
	public GenerWorkFlow gwf = null;
	public Work wk = null;

	/**
	 自动计算未来处理人（该方法在发送成功后执行.）

	 @param currWorkNode 执行的WorkNode
	 */
	public final void DoIt2023(WorkNode currWorkNode) throws Exception {
		//如果当前不需要计算未来处理人.
		if (currWorkNode.getHisFlow().getItIsFullSA() == false && currWorkNode.ItIsSkip == false)
		{
			return;
		}

		//如果到达最后一个节点,就不处理了.
		if (currWorkNode.getHisNode().getItIsEndNode())
		{
			return;
		}

		//设置变量.
		this.WorkID = currWorkNode.getWorkID();
		this.geRpt = currWorkNode.rptGe;
		this.gwf = currWorkNode.getHisGenerWorkFlow();
		this.wk = currWorkNode.getHisWork();

		//初始化一些变量.
		this.HisCurrWorkNode = currWorkNode;
		Node currND = currWorkNode.getHisNode();
		long workid = currWorkNode.getHisWork().getOID();
		//判断当前节点是否启用流程完成条件
		if (currWorkNode.getHisNode().getCondsOfFlowComplete().size() >= 1
				&& currWorkNode.getHisNode().getCondsOfFlowComplete().GenerResult(this.geRpt, currWorkNode.getWebUser())){
			return;
		}
		//获得到达的节点.
		//如果是分流或者分合流就不计算接收人，找到合流点
		Node toNode = null;
		if(currND.getHisRunModel() == RunModel.FL || currND.getHisRunModel() == RunModel.FHL){
			Nodes toNodes  = currWorkNode.Func_GenerNextStepNodes();
			for(Node nextNode :toNodes.ToJavaList()){
				if(nextNode.getItIsSubThread()){
					toNode = GetNomarlORHLNode(currWorkNode,nextNode);
					break;
				}
				toNode = nextNode;
				break;

			}
		}else{
			toNode = currWorkNode.NodeSend_GenerNextStepNode_Ext(currND,false); //NodeSend_GenerNextStepNode();
		}

		//1.调用处理下一个节点的接收人.
		WebUserCopy webUser = new WebUserCopy();
		webUser.LoadWebUser();
		/*//获得到达的节点.
		Nodes toNodes = currND.getHisToNodes();

		//调用到达node.
		for(Node toNode : toNodes.ToJavaList()){

		}*/
		InitToNode(currWorkNode, toNode, webUser,"CommonNode");
		//更新人员.
		DBAccess.RunSQL("UPDATE WF_SelectAccper SET EmpName = (SELECT Name FROM Port_Emp WHERE NO=WF_SelectAccper.FK_Emp ) WHERE WF_SelectAccper.WorkID=" + this.WorkID);
	}
	private final Node GetNomarlORHLNode(WorkNode currWN,Node currNode) throws Exception {
		Node toNode = currWN.NodeSend_GenerNextStepNode_Ext(currNode,false);
		if(toNode.getItIsSubThread())
			toNode = GetNomarlORHLNode(currWN,toNode);
		return toNode;
	}

	/**
	 节点处理任务信息（用于迭代优化）
	 */
	private static class NodeTask {
		WorkNode currWN;
		Node toNd;
		WebUserCopy webUser;
		String nodeType;

		NodeTask(WorkNode currWN, Node toNd, WebUserCopy webUser, String nodeType) {
			this.currWN = currWN;
			this.toNd = toNd;
			this.webUser = webUser;
			this.nodeType = nodeType;
		}
	}

	/**
	 处理到达的节点（迭代优化版本，避免深度递归）
	 */
	public final void InitToNode(WorkNode currWN, Node toNd, WebUserCopy webUser,String nodeType) throws Exception {
		// 使用队列替代递归，避免栈溢出和性能问题
		Queue<NodeTask> taskQueue = new LinkedList<>();
		taskQueue.offer(new NodeTask(currWN, toNd, webUser, nodeType));

		while (!taskQueue.isEmpty()) {
			NodeTask task = taskQueue.poll();
			WorkNode currentWN = task.currWN;
			Node targetNd = task.toNd;
			WebUserCopy currentWebUser = task.webUser;
			String currentNodeType = task.nodeType;


			//工作节点.
			WorkNode town = new WorkNode(this.wk, targetNd);
			town.setWebUser(currentWebUser); //更改身份.

			town.rptGe = this.geRpt; //设置变量.
			town.setHisGenerWorkFlow(this.gwf);

			//开始找人.
			FindWorker fw = new FindWorker();
			fw.setWebUser(currentWebUser); //设置实体.
			fw.currWn = currentWN;
			Node toNode = town.getHisNode();
			TodolistModel todolistModel = currentWN.getHisNode().getTodolistModel();
			DataTable dt = null;

			try
			{
				dt = fw.DoIt(currentWN.getHisFlow(), currentWN, town,true);
			}
			catch(Exception ex)
			{
				if (ex.getMessage().contains("@没有找到可接受的工作人员") == true)
					dt = new DataTable();
				else if (ex.getMessage().contains("url@") == false)
					throw new Exception(ex.getMessage());
				else dt = new DataTable();

			}


			if (dt == null)
			{
				throw new RuntimeException(bp.wf.Glo.multilingual("@没有找到接收人.", "WorkNode", "not_found_receiver"));
			}
			SelectAccper sa = new SelectAccper();
			if(dt.Rows.size()!=0){
				//删除可能有的数据.
				DBAccess.RunSQL("DELETE FROM WF_SelectAccper WHERE WorkID=" + this.WorkID + " AND FK_Node =" + toNode.getNodeID());
				//把人员保存进去.
				String empNo=",";
				for (DataRow dr : dt.Rows)
				{
					String no = dr.getValue(0).toString();
					String name = "";
					if (dt.Columns.size()== 2)
					{
						name = dr.getValue(1).toString();
					}
					if(empNo.contains(","+no+","))
						continue;
					empNo+=no+",";
					sa = new SelectAccper();
					sa.setEmpNo(no);
					sa.setEmpName(name);
					sa.setNodeID(targetNd.getNodeID());
					sa.setNodeName(targetNd.getName());
					sa.setNodeIdx(targetNd.getStep()); //步骤.

					sa.setWorkID(this.WorkID);
					sa.setInfo("无");
					sa.setAccType(0);
					sa.ResetPK();
					if (sa.getIsExits())
					{
						continue;
					}
					//计算接受任务时间与应该完成任务时间.
					//InitDT(sa, toNode);
					sa.SetPara("IsFullSA", 0);//IsFullSA是否是计算出的处理人，0表示是，1表示否
					sa.Insert();
				}

			}else{
				SelectAccpers sas = new SelectAccpers();
				sas.Retrieve("WorkID",this.WorkID,"FK_Node",toNode.getNodeID());
				if(sas.size()>0)
					sa = (SelectAccper)sas.get(0);
			}
			//定义变量.
			WebUserCopy myWebUser = new WebUserCopy();
			if (DataType.IsNullOrEmpty(sa.getEmpNo()) == true)
				sa.setEmpNo(currentWebUser.getNo());
			myWebUser.LoadEmpNo(sa.getEmpNo());

			//执行抄送.
			WorkCC cc = new WorkCC(town, myWebUser);
			cc.DoCC("FullSA"); //执行抄送动作.
			//判断当前节点是否启用流程完成条件
			if (town.getHisNode().getCondsOfFlowComplete().stream().count() >= 1
					&& town.getHisNode().getCondsOfFlowComplete().GenerResult(this.geRpt, town.getWebUser())){
				continue;
			}

			// 将下一个节点加入队列，而不是递归调用
			// 注意：targetNd 已经在第180行检查过，这里直接处理下一个节点
			if(currentNodeType.equals("CommonNode")){
				//计算获得到达的节点.
				int toNodeToID = 0;
				Node toNodeTo = null;
				if (toNode.GetParaBoolen(NodeAttr.IsYouLiTai))
				{
					Nodes toNodes = toNode.getHisToNodes();
					for(Node nd : toNodes.ToJavaList())
					{
						if (nd.GetParaBoolen(NodeAttr.IsYouLiTai))
						{
							toNodeToID = nd.getNodeID();
							toNodeTo = new Node(toNodeToID);
							break;
						}

					}
				}
				// 如果到达最后一个节点，跳过处理
				if (targetNd.getItIsEndNode()) {
					continue;
				}

				if(toNodeToID == 0){
					if(toNode.getHisRunModel() == RunModel.FL || toNode.getHisRunModel() == RunModel.FHL){
						Nodes toNodes  = town.Func_GenerNextStepNodes();
						for(Node nextNode :toNodes.ToJavaList()){
							if(nextNode.getItIsSubThread()){
								toNodeTo = GetNomarlORHLNode(town,nextNode);
								break;
							}
							toNodeTo = nextNode;
							break;

						}
					}else{
						toNodeTo = town.NodeSend_GenerNextStepNode_Ext(toNode,false);
					}
				}
				// 将下一个节点任务加入队列
//				if (toNodeTo != null && !toNodeTo.getItIsEndNode()) {
				if (toNodeTo != null ) {
					taskQueue.offer(new NodeTask(town, toNodeTo, myWebUser, currentNodeType));
				}
			}else{
				Nodes toNodes = toNode.getHisToNodes();

				// 将所有下一个节点任务加入队列
				for (Node toNodeTo : toNodes.ToJavaList()) {
//					if (!toNodeTo.getItIsEndNode()) {
						taskQueue.offer(new NodeTask(town, toNodeTo, myWebUser, currentNodeType));
//					}
				}
			}
		}
	}

	/**
	 自动计算未来处理人（该方法在发送成功后执行.）

	 @param currWorkNode 执行的WorkNode
	 */
	public final void DoItTransferCustom(WorkNode currWorkNode) throws Exception {
		//如果当前不需要计算未来处理人.
		if (currWorkNode.getHisFlow().getItIsFullSA() == false && currWorkNode.ItIsSkip == false)
		{
			return;
		}

		//如果到达最后一个节点,就不处理了.
		if (currWorkNode.getHisNode().getItIsEndNode())
		{
			return;
		}

		//设置变量.
		this.WorkID = currWorkNode.getWorkID();
		this.geRpt = currWorkNode.rptGe;
		this.gwf = currWorkNode.getHisGenerWorkFlow();
		this.wk = currWorkNode.getHisWork();

		//初始化一些变量.
		this.HisCurrWorkNode = currWorkNode;
		Node currND = currWorkNode.getHisNode();
		long workid = currWorkNode.getHisWork().getOID();
		//判断当前节点是否启用流程完成条件
		if (currWorkNode.getHisNode().getCondsOfFlowComplete().size() >= 1
				&& currWorkNode.getHisNode().getCondsOfFlowComplete().GenerResult(this.geRpt, currWorkNode.getWebUser())){
			return;
		}
		//1.调用处理下一个节点的接收人.
		WebUserCopy webUser = new WebUserCopy();
		webUser.LoadWebUser();
		//获得到达的节点.
		Nodes toNodes = currND.getHisToNodes();
		//调用到达node.
		for(Node toNode : toNodes.ToJavaList()){
			InitToNode(currWorkNode, toNode, webUser,"TransferNode");
		}
		//更新人员.
		DBAccess.RunSQL("UPDATE WF_SelectAccper SET EmpName = (SELECT Name FROM Port_Emp WHERE NO=WF_SelectAccper.FK_Emp ) WHERE WF_SelectAccper.WorkID=" + this.WorkID);
	}

}
