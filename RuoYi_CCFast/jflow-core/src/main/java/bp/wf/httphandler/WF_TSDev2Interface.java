package bp.wf.httphandler;

import bp.da.*;
import bp.difference.handler.CommonFileUtils;
import bp.sys.*;
import bp.tools.HttpClientUtil;
import bp.tools.Json;
import bp.tools.StringUtils;
import bp.web.*;
import bp.port.*;
import bp.en.*;
import bp.wf.*;
import bp.wf.template.*;
import bp.difference.*;
import bp.*;
import bp.wf.*;
import com.alibaba.fastjson.JSON;

import javax.servlet.http.HttpServletRequest;
import java.io.*;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

/** 
 页面功能实体
*/
public class WF_TSDev2Interface extends bp.difference.handler.DirectoryPageBase
{

		///#region 参数.
	public final String getParas()
	{
		return this.GetRequestVal("Paras");
	}

		///#endregion
	/** 
	 构造函数
	*/
	public WF_TSDev2Interface()
	{
	}
	public final String Flow_Start() throws Exception {
		bp.wf.httphandler.WF_MyFlow hand = new WF_MyFlow();
		return hand.MyFlow_Init();
	}
	/// <summary>
	/// 设置流程全局参数
	/// </summary>
	/// <returns></returns>
	public final String Flow_SetFlowParas() throws Exception {
		bp.wf.Dev2Interface.Flow_SetFlowParas( this.getWorkID(), this.getParas());
		return "设置成功.";
	}
	/** 
	 创建空白的WorkID.
	 
	 @return 
	*/
	public final String Node_CreateBlankWork() throws Exception {
		//var en = new TSEntityMyPK();
		//en.getClassID() = "TS.ZH.ND2001Dtl1";
		//en.setMyPK("xxxx";
		//en.Retrieve();
		//String addr = en.GetValByKey("Tel");

		String strs = this.getParas();
		AtPara ap = new AtPara(strs);
		long workid = Dev2Interface.Node_CreateBlankWork(this.getFlowNo(), ap.getHisHT());
		return String.valueOf(workid);
	}
	/**
	 创建WorkID然后删除最后再创建返回

	 @return
	 */
	public final String Node_CreateBlankThenDelEndCreate() throws Exception {
		String strs = this.getParas();
		AtPara ap = new AtPara(strs);
		long workid = Dev2Interface.Node_CreateBlankWork(this.getFlowNo(), ap.getHisHT());
		Dev2Interface.Flow_DoDeleteFlowByReal(workid, false);
		workid = Dev2Interface.Node_CreateBlankWork(this.getFlowNo(), ap.getHisHT());
		return String.valueOf(workid);
	}


	/// <summary>
	/// 设置草稿
	/// </summary>
	/// <returns></returns>
	public String Node_SetDraft() throws Exception {
		Dev2Interface.Node_SetDraft(this.getWorkID());
		return "执行成功";
	}
	/// <summary>
	/// 移交
	/// </summary>
	/// <returns></returns>
	public String Node_ShiftWork() throws Exception {
		String toEmps = this.GetRequestVal("ToEmps");
	    Dev2Interface.Node_Shift(this.getWorkID(), toEmps,this.getMsg());
		return "执行成功";
	}
	/** 
	 执行发送动作.
	 
	 @return 
	*/
	public final String Node_SendWork() throws Exception {
		String toEmps = this.GetRequestVal("ToEmps");
		return Dev2Interface.Node_SendWork(this.getFlowNo(), this.getWorkID(), this.getToNodeID(), toEmps).ToMsgOfText();
	}

	/**
	 * 保存工作
	 * @return Paras参数格式：@key=value@key=value；Dtls参数格式：JSON；Aths参数格式：JSON
	 * @throws Exception
	 */
	public String Node_SaveWork() throws Exception {
		String paras = this.GetRequestVal("Paras"); //主表.
		AtPara atPara = new AtPara(paras);

		String dtls = this.GetRequestVal("Dtls"); //从表.
		DataSet dsDtls = null;
		if (DataType.IsNullOrEmpty(dtls) == false)
			dsDtls = Json.ToDataSet(dtls);
		String aths = this.GetRequestVal("Aths"); //附件.
		DataSet dsAths = null;
		if (DataType.IsNullOrEmpty(aths) == false)
			dsAths = Json.ToDataSet(aths);

		return Dev2Interface.Node_SaveWork(this.getWorkID(), atPara.getHisHT(), dsDtls, dsAths);
	}
	/// <summary>
	/// 删除流程
	/// </summary>
	/// <returns></returns>
	public final String Flow_DeleteFlow() throws Exception {
		 return Dev2Interface.Flow_DoDeleteFlowByReal(this.getWorkID(), false);
	}

	/** 
	 删除草稿
	 
	 @return 
	*/
	public final String Flow_DoDeleteDraft() throws Exception {
		return Dev2Interface.Flow_DoDeleteDraft(this.getFlowNo(), this.getWorkID(), false);
	}
	/** 
	 执行退回操作
	 @return
	*/
	public final String Node_ReturnWork() throws Exception {
		String msg = this.GetRequestVal("Msg");
		return Dev2Interface.Node_ReturnWork(this.getWorkID(), this.getToNodeID(), msg, false);
	}
	/// <summary>
	/// 
	/// </summary>
	/// <returns></returns>
	public String Port_SendMsg() throws Exception {
		String title = this.GetRequestVal("Title");
		String docs = this.GetRequestVal("Docs");
		String toEmpNos = this.GetRequestVal("ToEmpNos");

		Dev2Interface.Port_SendMsg(toEmpNos, title, docs, "Msg", "Msg", "", 0, 0, 0, null);
		return "执行成功.";
	}
	public String Port_SendMsgByBillInfo() throws Exception {
		String title = this.GetRequestVal("Title");
		String docs = this.GetRequestVal("Docs");
		String toEmpNos = this.GetRequestVal("ToEmpNos");
		String frmID = this.GetRequestVal("FrmID");
		long workID = this.GetRequestValInt64("WorkID");

		Dev2Interface.Port_SendMsg(toEmpNos, title, docs, "FrmBill"+workID+frmID, "FrmBill", frmID, workID, 0, 0, null);
		return "执行成功.";
	}
	public String Port_SendMsgByFlowInfo() throws Exception {
		String title = this.GetRequestVal("Title");
		String docs = this.GetRequestVal("Docs");
		String toEmpNos = this.GetRequestVal("ToEmpNos");
		long workID = this.GetRequestValInt64("WorkID");

		GenerWorkFlow gwf = new GenerWorkFlow(workID);
		Dev2Interface.Port_SendMsg(toEmpNos, title, docs, "FlowInfo"+workID, "FlowInfo", gwf.getFlowNo(), workID, 0, 0, null);
		return "执行成功.";
	}
	public final String UploadFile()
	{

		try
		{
			String fileName = this.GetRequestVal("fileName");
			HttpServletRequest request = ContextHolderUtils.getRequest();

			if (CommonFileUtils.getFilesSize(request,"file") == 0)
			{
				return "err@请选择要上传的文件。";
			}

			String fileType = this.GetRequestVal("fileType");
			String path = SystemConfig.getPathOfDataUser() + "UploadFile";
			if(StringUtils.isNotEmpty(fileType)) {
				path = path + "/" + fileType;
			}
			if (!(new File(path)).isDirectory())
			{
				(new File(path)).mkdirs();
			}

			String filePath = path + "/" + fileName;
			String refFileName = fileName;
			if(StringUtils.isNotEmpty(fileType)) {
				refFileName = fileType + "/" + refFileName;
			}
			String relativePath = "/DataUser/UploadFile/" + refFileName;
			File file = new File(filePath);
			if (file.isFile())
			{
				file.delete();
			}
			//这里使用绝对路径来索引
			CommonFileUtils.upload(request,"file",file);
			return relativePath;
		}
		catch (Exception ex)
		{
			return ex.toString();
		}

	}

	/**
	 * 增加日志
	 * @return
	 * @throws Exception
	 */
	public final String WriteLog() throws Exception {
		String msg = this.GetRequestVal("Msg");
		String logType = this.GetRequestVal("LogType");
		bp.sys.base.Glo.WriteUserLog(msg,logType);
		return "日志添加完成";
	}

	/**
	 * 获取部门树数据（左树用），直接查询 Port_Dept 表，返回扁平列表：No, Name, ParentNo
	 * 与 Port_Dept 表数据一致；非 Single 模式下按当前用户 OrgNo 过滤
	 * @return JSON 数组
	 */
	public final String GetDeptTree() throws Exception {
		String sql = "SELECT No, Name, ParentNo FROM Port_Dept";
		if (bp.difference.SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single) {
			String orgNo = WebUser.getOrgNo();
			if (!DataType.IsNullOrEmpty(orgNo)) {
				sql += " WHERE OrgNo='" + orgNo.replace("'", "''") + "'";
			}
		}
		sql += " ORDER BY Idx, No";
		DataTable dt = DBAccess.RunSQLReturnTable(sql);
		List<java.util.Map<String, Object>> list = new ArrayList<>();
		for (DataRow dr : dt.Rows) {
			Object noVal = dr.getValue("No");
			Object nameVal = dr.getValue("Name");
			Object parentVal = dr.getValue("ParentNo");
			java.util.Map<String, Object> m = new HashMap<>();
			m.put("No", noVal != null ? noVal.toString() : "");
			m.put("Name", nameVal != null ? nameVal.toString() : "");
			m.put("ParentNo", parentVal != null && !DataType.IsNullOrEmpty(parentVal.toString()) ? parentVal.toString() : "");
			list.add(m);
		}
		return Json.ToJson(list);
	}

	/**
	 * 根据部门编号获取该部门下人员列表（右表用）
	 * 数据来源：Port_DeptEmp（部门人员关系表）关联 Port_Emp（人员表），与 Port_Dept 部门树一致
	 * @return JSON 数组，每项含 No, Name, FK_Dept
	 */
	public final String GetEmpsByDept() throws Exception {
		String deptNo = this.GetRequestVal("DeptNo");
		if (DataType.IsNullOrEmpty(deptNo)) {
			return Json.ToJson(new ArrayList<>());
		}
		String safeDeptNo = deptNo.replace("'", "''");
		String sql = "SELECT de.FK_Emp AS No, e.Name AS Name, de.FK_Dept AS FK_Dept FROM Port_DeptEmp de LEFT JOIN Port_Emp e ON e.No = de.FK_Emp WHERE de.FK_Dept='" + safeDeptNo + "' ORDER BY e.Name, de.FK_Emp";
		DataTable dt = DBAccess.RunSQLReturnTable(sql);
		List<java.util.Map<String, Object>> list = new ArrayList<>();
		for (DataRow dr : dt.Rows) {
			Object noVal = dr.getValue("No");
			Object nameVal = dr.getValue("Name");
			Object fkDeptVal = dr.getValue("FK_Dept");
			if (noVal == null || DataType.IsNullOrEmpty(noVal.toString())) continue;
			java.util.Map<String, Object> m = new HashMap<>();
			m.put("No", noVal.toString());
			m.put("Name", nameVal != null ? nameVal.toString() : noVal.toString());
			m.put("FK_Dept", fkDeptVal != null ? fkDeptVal.toString() : safeDeptNo);
			list.add(m);
		}
		return Json.ToJson(list);
	}
}
