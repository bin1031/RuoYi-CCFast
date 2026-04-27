package bp.ccbill;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.sys.*;
import bp.en.*;
import bp.tools.DateUtils;
import bp.web.WebUser;
import bp.wf.*;
import bp.wf.httphandler.*;
import bp.*;
import bp.wf.template.Printer.*;
import bp.wf.template.frm.TemplateFileModel;

import java.nio.charset.StandardCharsets;
import java.util.*;
import java.time.*;

/**
 页面功能实体
*/
public class WF_CCBill_Opt extends bp.difference.handler.DirectoryPageBase
{

		///#region 构造方法.
	/**
	 构造函数
	*/
	public WF_CCBill_Opt()
	{
	}

		///#endregion 构造方法.


		///#region 关联单据.
	/**
	 设置父子关系.

	 @return
	*/
	public final String RefBill_Done() throws Exception {
		try
		{
			String frmID = this.GetRequestVal("FrmID");
			long workID = this.GetRequestValInt64("WorkID");
			GERpt rpt = new GERpt(frmID, workID);

			String pFrmID = this.GetRequestVal("PFrmID");
			long pWorkID = this.GetRequestValInt64("PWorkID");

			//把数据copy到当前的子表单里.
			GERpt rptP = new GERpt(pFrmID, pWorkID);
			rpt.Copy(rptP);
			rpt.setPWorkID(pWorkID);
			rpt.SetValByKey("PFrmID", pFrmID);
			rpt.Update();

			//更新控制表,设置父子关系.
			GenerBill gbill = new GenerBill(workID);
			gbill.setPFrmID(pFrmID);
			gbill.setPWorkID(pWorkID);
			gbill.Update();
			return "执行成功";
		}
		catch (RuntimeException ex)
		{
			return "err@" + ex.getMessage();
		}
	}
	/**
	 单据初始化

	 @return
	*/
	public final String RefBill_Init() throws Exception {
		DataSet ds = new DataSet();


			///#region 查询显示的列
		MapAttrs mattrs = new MapAttrs();
		mattrs.Retrieve(MapAttrAttr.FK_MapData, this.getFrmID(), MapAttrAttr.Idx);

		DataRow row = null;
		DataTable dt = new DataTable("Attrs");
		dt.Columns.Add("KeyOfEn", String.class);
		dt.Columns.Add("Name", String.class);
		dt.Columns.Add("Width", Integer.class);
		dt.Columns.Add("UIContralType", Integer.class);
		dt.Columns.Add("LGType", Integer.class);

		//设置标题、单据号位于开始位置


		for (MapAttr attr : mattrs.ToJavaList())
		{
			String searchVisable = attr.getatPara().GetValStrByKey("SearchVisable");
			if (Objects.equals(searchVisable, "0"))
			{
				continue;
			}
			if (attr.getUIVisible() == false)
			{
				continue;
			}
			row = dt.NewRow();
			row.setValue("KeyOfEn", attr.getKeyOfEn());
			row.setValue("Name", attr.getName());
			row.setValue("Width", attr.getUIWidthInt());
			row.setValue("UIContralType", attr.getUIContralType().getValue());
			row.setValue("LGType", attr.getLGType().getValue());
			dt.Rows.add(row);
		}
		ds.Tables.add(dt);

			///#endregion 查询显示的列


			///#region 查询语句

		MapData md = new MapData(this.getFrmID());

		GEEntitys rpts = new GEEntitys(this.getFrmID());

		Attrs attrs = rpts.getNewEntity().getEnMap().getAttrs();

		QueryObject qo = new QueryObject(rpts);


			///#region 关键字字段.
		String keyWord = this.GetRequestVal("SearchKey");

		if (DataType.IsNullOrEmpty(keyWord) == false && keyWord.length() >= 1)
		{
			qo.addLeftBracket();
			if (Objects.equals(bp.difference.SystemConfig.getAppCenterDBVarStr(), "@") || Objects.equals(bp.difference.SystemConfig.getAppCenterDBVarStr(), "?"))
			{
				String likeExpr = bp.difference.SystemConfig.isMySQLFamily(bp.difference.SystemConfig.getAppCenterDBType()) 
					? new StringBuilder(" CONCAT('%',").append(bp.difference.SystemConfig.getAppCenterDBVarStr()).append("SKey,'%')").toString()
					: new StringBuilder(" '%'+").append(bp.difference.SystemConfig.getAppCenterDBVarStr()).append("SKey+'%'").toString();
				qo.AddWhere("Title", " LIKE ", likeExpr);
			}
			else
			{
				qo.AddWhere("Title", " LIKE ", new StringBuilder(" '%'||").append(bp.difference.SystemConfig.getAppCenterDBVarStr()).append("SKey||'%'").toString());
			}
			qo.addOr();
			if (Objects.equals(bp.difference.SystemConfig.getAppCenterDBVarStr(), "@") || Objects.equals(bp.difference.SystemConfig.getAppCenterDBVarStr(), "?"))
			{
				String likeExpr = bp.difference.SystemConfig.isMySQLFamily(bp.difference.SystemConfig.getAppCenterDBType()) 
					? new StringBuilder("CONCAT('%',").append(bp.difference.SystemConfig.getAppCenterDBVarStr()).append("SKey,'%')").toString()
					: new StringBuilder("'%'+").append(bp.difference.SystemConfig.getAppCenterDBVarStr()).append("SKey+'%'").toString();
				qo.AddWhere("BillNo", " LIKE ", likeExpr);
			}
			else
			{
				qo.AddWhere("BillNo", " LIKE ", new StringBuilder("'%'||").append(bp.difference.SystemConfig.getAppCenterDBVarStr()).append("SKey||'%'").toString());
			}

			qo.getMyParas().Add("SKey", keyWord, false);
			qo.addRightBracket();

		}
		else
		{
			qo.AddHD();
		}

			///#endregion 关键字段查询


			///#region 时间段的查询
		String dtFrom = this.GetRequestVal("DTFrom");
		String dtTo = this.GetRequestVal("DTTo");
		if (DataType.IsNullOrEmpty(dtFrom) == false)
		{

			//取前一天的24：00
			if (dtFrom.trim().length() == 10) //2017-09-30
			{
				dtFrom += " 00:00:00";
			}
			if (dtFrom.trim().length() == 16) //2017-09-30 00:00
			{
				dtFrom += ":00";
			}

			dtFrom = DateUtils.addDay(DateUtils.parse(dtFrom, "yyyy-MM-dd"), -1) + " 24:00";

			if (dtTo.trim().length() < 11 || dtTo.trim().indexOf(' ') == -1)
			{
				dtTo += " 24:00";
			}

			qo.addAnd();
			qo.addLeftBracket();
			qo.setSQL( " RDT>= '" + dtFrom + "'");
			qo.addAnd();
			qo.setSQL("RDT <= '" + dtTo + "'");
			qo.addRightBracket();
		}

			///#endregion 时间段的查询

		qo.DoQuery("OID", this.getPageSize(), this.getPageIdx());


			///#endregion

		DataTable mydt = rpts.ToDataTableField("dt");
		mydt.setTableName("DT");

		ds.Tables.add(mydt); //把数据加入里面.

		return bp.tools.Json.ToJson(ds);
	}

	/**
	 * 获得打印列表
	 * @return
	 */
	public String Printer_Init() throws Exception {
		//1. 获得打印记录.
		FrmPrintDBs dbs = new FrmPrintDBs();
		dbs.Retrieve("FrmID", this.getFrmID(),"WorkID",this.getWorkID());
		//2. 获得打印模版.
		FrmPrintTemplates templates = new FrmPrintTemplates();
		try
		{
			templates.Retrieve("FrmID", this.getFrmID(), "IsEnable", 1);
		}catch(Exception e)
		{
			templates.getNewEntity().CheckPhysicsTable();
			templates.Retrieve("FrmID", this.getFrmID(), "IsEnable", 1);
		}

		FrmPrintDB db = null;
		//3. 组织数据.
		for(FrmPrintTemplate template : templates.ToJavaList())
		{
			Entity en = dbs.GetEntityByKey("FrmPrintTemplateID", template.getMyPK());
			if(en == null)
			{
				db = new FrmPrintDB();
				db.SetValByKey("FrmPrintTemplateID", template.getMyPK());
				db.SetValByKey("FrmPrintTemplateName", template.getName());
				db.SetValByKey("FrmID", template.getFrmID());
				db.SetValByKey("WorkID", this.getWorkID());
				db.SetValByKey("RTFFileName",template.GetParaString("FileName"));
				db.SetValByKey("State","未打印");
                db.SetValByKey("TemplateFileModel",template.getTemplateFileModel().getValue());
				dbs.AddEntity(db);
			}

		}
		return bp.tools.Json.ToJson(dbs.ToDataTableField());
	}
    public String Printer_Label() throws Exception{
        String templateID = this.GetRequestVal("TemplateID");
        int count = this.GetRequestValInt("Count");
        FrmPrintTemplate template = new FrmPrintTemplate(templateID);
        //判断文件是否存储到数据库表中
        String file = SystemConfig.GetValByKey("LabelPath", SystemConfig.getPathOfTemp()) + template.GetParaString("FileName") + ".yix";
        byte[] bytes = DBAccess.GetFileFromDB(file, "Sys_FrmPrintTemplate", "MyPK", template.getMyPK(), "DBFile");
        if(bytes == null )
            throw new RuntimeException("@读取标签模板时出现错误,请联系管理员检查是否已经上次单据模板【"+template.getName());
        String val = new String(bytes, StandardCharsets.UTF_8);
        //去读xml文件获取TextValue内容
        DataTable dt = bp.tools.YixFileParser.parseValueTextEntities(val);
        DataTable dtt = new DataTable();
        for(int i = 0;i<dt.Rows.size();i++){
            DataRow dr = dt.Rows.get(i);
            String columnName = "item"+(i+1);
            String textType = dr.getValue("TextType")!=null?dr.getValue("TextType").toString():"";
            String textValue = dr.getValue("TextValue")!=null?dr.getValue("TextValue").toString():"";
            if(textType.equals("Program")){
                if(textValue.contains("@#@"))
                    textValue = textValue.split("@#@")[0];
            }
            dtt.Columns.Add(textValue);
        }
        //获取表单数据处理数据
        String frmID = this.getFrmID();
        if(this.getNodeID()!=0){
            //流程表单
            Node nd = new Node(this.getNodeID());
            if(nd.getHisFormType() == NodeFormType.SheetTree){
                frmID = "ND"+Integer.parseInt(nd.getFlowNo())+"Rpt";
            }
            else frmID = nd.getNodeFrmID();
        }
        GEEntity en = new GEEntity(frmID);
        en.setPKVal(this.getWorkIDStr());
        en.RetrieveFromDBSources();
        DataRow drr  = dtt.NewRow();
        for(int k = 0;k<count;k++){
            for(int i = 0;i<dt.Rows.size();i++){
                DataRow dr = dt.Rows.get(i);
                String textType = dr.getValue("TextType")!=null?dr.getValue("TextType").toString():"";
                String textValue = dr.getValue("TextValue")!=null?dr.getValue("TextValue").toString():"";
                if(DataType.IsNullOrEmpty(textType) == false){
                    switch (textType){
                        case "Text":
                            drr.setValue(i,textValue);
                            break;
                        case "Program":
                            if(textValue.contains("@#@"))
                                textValue = textValue.split("@#@")[0];
                            if(en.getRow().containsKey(textValue)){
                                drr.setValue(i,en.GetValStringByKey(textValue));
                                break;
                            }
                            //获取过程中是否存在该方法
                            //根据key去数据库中Sys_FrmPrintTemplate中查找
                            LabelTemplate tempEn = new LabelTemplate();
                            if(tempEn.Retrieve("FieldNo",textValue)!=0){
                                String fieldType = tempEn.GetValStringByKey("FieldType");
                                String funcNo = tempEn.GetValStringByKey("FuncNo");
                                if(fieldType.equals("Text")){
                                    drr.setValue(i,en.GetValStringByKey(funcNo));
                                    break;
                                }
                                // 解析 Doc 中的参数说明，将值按顺序拼接到 funcNo 中.
                                // 示例：
                                // Text.WenBen1
                                // SQL.SELECT FK_Dept From Port_Emp WHERE No='@WebUser.No'
                                // FN.Func_Year()
                                // Def.'ABC'
                                String doc = tempEn.GetValStringByKey("Doc");
                                String funcSql = funcNo;
                                if (DataType.IsNullOrEmpty(doc) == false){
                                    java.util.List<String> args = new java.util.ArrayList<>();
                                    String[] paras = doc.replace("\r\n", "\n").split("\n");
                                    for(String para : paras){
                                        if (DataType.IsNullOrEmpty(para))
                                            continue;
                                        para = para.trim();
                                        if (para.startsWith("//"))
                                            continue;
                                        val = "";
                                        if (para.startsWith("Text.")){
                                            String key = para.substring("Text.".length()).trim();
                                            val = en.GetValStringByKey(key);
                                        }else if (para.startsWith("SQL.")){
                                            String sql = para.substring("SQL.".length()).trim();
                                            sql = bp.wf.Glo.DealExp(sql, en, "");
                                            val = DBAccess.RunSQLReturnString(sql);
                                        }else if (para.startsWith("FN.")){
                                            String fn = para.substring("FN.".length()).trim();
                                            val = DBAccess.RunSQLReturnString("CALL "+bp.wf.Glo.DealExp(fn, en, ""));

                                        }else if (para.startsWith("Def.")){
                                            String def = para.substring("Def.".length()).trim();
                                            val = def.replace("^","\"").replace("~","'");
                                        }
                                        if (val == null)
                                            val = "";
                                        args.add("'" + val.replace("'", "''") + "'");
                                    }
                                    if (!args.isEmpty()){
                                        // 约定：FuncNo 为过程/函数名，这里拼接为 FuncNo(arg1,arg2,...)
                                        funcSql = funcNo + "(" + String.join(",", args) + ")";
                                    }
                                }
                                funcSql = " CALL "+funcSql;
                                DataTable ddd = DBAccess.RunSQLReturnTable(funcSql);
                                boolean isJson = tempEn.GetValBooleanByKey("IsJson");
                                if(isJson){
                                    drr.setValue(i,bp.tools.Json.ToJson(ddd));
                                }else{
                                    drr.setValue(i,ddd.Rows.size()>0?"":ddd.Rows.get(0).getValue(0));
                                }
                                break;
                            }

                            SFProc sfProc = new SFProc();
                            sfProc.setNo(textValue);
                            if(sfProc.RetrieveFromDBSources()==1){
                                DataTable dd = sfProc.GenerHisDataTable(en.getRow());
                                drr.setValue(i,dd.Rows.get(0).getValue(0));
                                break;
                            }
                            drr.setValue(i,textValue);
                            break;
                        case "DateTime":
                            drr.setValue(i,DataType.getCurrentDateByFormart(dr.getValue("DateTimeFormat").toString()));
                            break;
                        case "ControlKey":
                        case "SerialNo":
                        default:
                            drr.setValue(i,textValue);
                            break;
                    }
                }
            }
            dtt.Rows.add(drr);
        }

        return bp.tools.Json.ToJson(dtt);
    }
	public String Printer_SelectOne() throws Exception {
		String templateID = this.GetRequestVal("TemplateID");
		String dbMyPK = this.GetRequestVal("DBMyPK");
		String OpenType = this.GetRequestVal("OpenType");
		FrmPrintTemplate template = new FrmPrintTemplate(templateID);
		boolean IsRePrint = this.GetRequestValBoolen("IsRePrint");

		FrmPrintDB db = new FrmPrintDB();

		if (DataType.IsNullOrEmpty(dbMyPK) == false && IsRePrint==false && OpenType.equals("0"))
		{
			db.setMyPK(dbMyPK);
			db.Retrieve();

			String fileName = DBAccess.GenerGUID() + "." + db.GetValByKey("FileExt");

			//1. 生成文件下载.
			String file = bp.difference.SystemConfig.getPathOfTemp() + "//" + fileName;
			DBAccess.GetFileFromDB(file, "Sys_FrmPrintDB", "MyPK", db.getMyPK(), "DBFile");

			//2. 记录下载日志.
			bp.ccbill.Dev2Interface.WriteTrack(this.getFrmID(),"", this.getWorkIDStr(), "Printer", "打印:" + template.getName());
			return "/DataUser/Temp/" + fileName;
		}
		db.SetValByKey("FrmID",this.getFrmID());
		db.SetValByKey("WorkID", this.getWorkIDStr());
		db.SetValByKey("RecNo", WebUser.getNo());
		db.SetValByKey("RecName", WebUser.getName());
		db.SetValByKey("RDT", DataType.getCurrentDateTime());
		db.SetValByKey("FrmPrintTemplateID", template.getMyPK());
		db.SetValByKey("FrmPrintTemplateName", template.getName());
		db.SetValByKey("MyPK",DBAccess.GenerGUID());
		db.SetValByKey("RTFFileName",template.GetParaString("FileName"));
		db.SetValByKey("State","已打印");
		if (template.getTemplateFileModel() == TemplateFileModel.RTF)
		{
			MapData mapdata = new MapData(this.getFrmID());

			WF_WorkOpt wkOpt = new WF_WorkOpt();
			String billUrl = "";
			if(mapdata.getEntityType()== EntityType.FrmEntityNoName)
				billUrl = wkOpt.PrintDoc_EntityNoNameDoneIt(this.getWorkIDStr(),this.getFrmID(),template);
			else if (mapdata.getEntityType()== EntityType.FrmBill){
				billUrl = wkOpt.PrintDoc_FrmBillDoneIt(this.getWorkID(), this.getFID(), this.getFrmID(), template);
			}
			else{
				Node nd = null;
				if(this.getNodeID() != 0)
					nd = new Node(this.getNodeID());
				billUrl = wkOpt.PrintDoc_FormDoneIt(nd, this.getWorkID(), this.getFID(), this.getFrmID(), template);

			}
			billUrl = billUrl.replace("file@rtf@", "").replace("file@pdf@","/");
			if (billUrl.endsWith(".doc"))
				db.SetValByKey("FileExt", "doc");
			if (billUrl.endsWith(".pdf"))
				db.SetValByKey("FileExt", "pdf");
			if(DataType.IsNullOrEmpty(dbMyPK) == false)
				db.setMyPK(dbMyPK);
			db.Save();
			DBAccess.SaveFileToDB(bp.difference.SystemConfig.getPathOfDataUser() + billUrl.replace("/DataUser",""), "Sys_FrmPrintDB", "MyPK", db.getMyPK(), "DBFile");
			return Printer_UrlReturn(template.getTemplateFileModel(), db.getMyPK(), billUrl, OpenType);
		}

		//
		if (template.getTemplateFileModel() == TemplateFileModel.VSTOForExcel)
		{
			String fileTemplagePath = DBAccess.GenerGUID() + ".xlsx";
			String fileFullName = bp.difference.SystemConfig.getPathOfTemp() + "//" + fileTemplagePath;
			DBAccess.GetFileFromDB(bp.difference.SystemConfig.getPathOfTemp() + "//" + fileTemplagePath, "Sys_FrmPrintTemplate", "MyPK", templateID, "DBFile");

			bp.sys.printer.OfficerHelper help = new bp.sys.printer.OfficerHelper();

			boolean istrue=this.GetRequestValBoolen("ExcelForEntity");
			if(istrue){
				help.MakeExcelFileForEntity(this.getFrmID(), fileFullName, template, this.getNo());
			}else{
				help.MakeExcelFile(this.getFrmID(), fileFullName, template, this.GetRequestVal("WorkID"));
			}

			//保存文件到数据库.
			db.SetValByKey("FileExt", "xlsx");
			if(DataType.IsNullOrEmpty(dbMyPK) == false)
				db.setMyPK(dbMyPK);
			db.Save();
			DBAccess.SaveFileToDB(bp.difference.SystemConfig.getPathOfTemp() + "//" + fileTemplagePath, "Sys_FrmPrintDB", "MyPK", db.getMyPK(), "DBFile");
			String path = "/DataUser/Temp/" + fileTemplagePath;
			return Printer_UrlReturn(template.getTemplateFileModel(), db.getMyPK(), path, OpenType);
		}

		if (template.getTemplateFileModel() == TemplateFileModel.VSTOForWord)
		{
			String fileTemplagePath = DBAccess.GenerGUID() + ".docx";
			String fileFullName = bp.difference.SystemConfig.getPathOfTemp() + "//" + fileTemplagePath;
			try
			{
				DBAccess.GetFileFromDB(fileFullName, "Sys_FrmPrintTemplate", "MyPK", templateID, "DBFile");
			}
			catch (Exception ex)
			{
				throw new Exception("err@获取Word模板错误：应该是设计人员没有设计打印模板.");
			}
			//@zsy. 根据模版数据生成文件.
			// 生成打印文件.
			bp.sys.printer.OfficerHelper help = new bp.sys.printer.OfficerHelper();

			help.MakeDocFile(this.getFrmID(), fileFullName, template, this.getWorkID());
			//保存文件到数据库.
			db.SetValByKey("FileExt", "docx");
			if(DataType.IsNullOrEmpty(dbMyPK) == false)
				db.setMyPK(dbMyPK);
			db.Save();
			DBAccess.SaveFileToDB(fileFullName, "Sys_FrmPrintDB", "MyPK", db.getMyPK(), "DBFile");
			String path = "/DataUser/Temp/" + fileTemplagePath;
			return Printer_UrlReturn(template.getTemplateFileModel(), db.getMyPK(), path, OpenType);
		}
		if (template.getTemplateFileModel() == TemplateFileModel.WPS)
		{
			//@zsy.
		}
		throw new Exception("err@没有判断的类型:" + template.getTemplateFileModel());
	}
	private String Printer_UrlReturn(TemplateFileModel tmodel,  String dbMyPK, String path, String OpenType)
	{
		if (tmodel == tmodel.VSTOForExcel && OpenType.equals("1"))
		{
			String url = "excelform://-fromccflow,AppID=FrmPrinter,MyPK=" + dbMyPK + ",Token=" + WebUser.getToken() + ",FrmID=" + this.getFrmID();
			return url;
		}

		if (tmodel ==tmodel.VSTOForWord && OpenType.equals("1"))
		{
			String url = "wordform://-fromccflow,AppID=FrmPrinter,MyPK=" + dbMyPK + ",Token=" + WebUser.getToken() + ",FrmID=" + this.getFrmID();
			return url;
		}
		return path;
	}
}
