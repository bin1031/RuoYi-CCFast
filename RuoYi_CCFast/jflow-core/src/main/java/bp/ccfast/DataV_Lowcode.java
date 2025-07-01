package bp.ccfast;

import bp.ccfast.portal.WinDocModel;
import bp.ccfast.portal.WindowTemplate;
import bp.ccfast.portal.WindowTemplateAttr;
import bp.ccfast.portal.WindowTemplates;
import bp.ccfast.portal.windowext.HtmlVarDtl;
import bp.ccfast.portal.windowext.HtmlVarDtls;
import bp.ccfast.portal.windowext.SSODtls;
import bp.da.*;
import bp.difference.handler.DirectoryPageBase;
import bp.en.TSEntityMyPK;
import bp.sys.Glo;
import bp.sys.SFDBSrcs;
import bp.tools.Json;
import bp.web.WebUser;

/**
 页面功能实体

 */
public class DataV_Lowcode extends DirectoryPageBase
{
    /**
     页面功能实体
     */
    public DataV_Lowcode()
    {
    }

    public final String Init_LowcodePage() throws Exception {
        DataSet ds = new DataSet(); //定义容器.

        String pageID = this.GetRequestVal("PageID");

        WindowTemplates windows = new WindowTemplates();
        windows.Retrieve(WindowTemplateAttr.PageID, pageID, "Idx");

        for (WindowTemplate window : windows.ToJavaList())
        {
            if (window.getWinDocModel().equals(WinDocModel.Html))
            {
                continue;
            }
            if (window.getWinDocModel().equals(WinDocModel.SSO) == true)
            {
                SSODtls dtls = new SSODtls(); //获得明细.
                dtls.Retrieve("RefPK", window.getNo(), "Idx");
                //加入集合.
                DataTable mydt = dtls.ToDataTableField("SSODtls" + window.getNo());
                ds.Tables.add(mydt);
            }
            ///#region 变量文本
            if (window.getWinDocModel().equals(WinDocModel.HtmlVar) == true)
            {
                HtmlVarDtls dtls = new HtmlVarDtls(); //获得明细.
                dtls.Retrieve("RefPK", window.getNo(), "Idx");
                for (HtmlVarDtl dtl : dtls.ToJavaList())
                {
                    if (dtl.getExp0().toLowerCase().contains("select") == false)
                    {
                        continue;
                    }
                    if (DataType.IsNullOrEmpty(window.getWinDocModel()) == true)
                    {
                        continue;
                    }
                    String exp0 = Glo.DealExp(dtl.getExp0(),null);
                    try{
                        DataTable dt = SFDBSrcs.RunSQLReturnTable(exp0, dtl.getDBSrc());
                        if(dt == null || dt.Rows.size() == 0)
                            dtl.setExp0("0");
                        String val = String.valueOf(dt.Rows.get(0).getValue(0));
                        dtl.setExp0(val);
                    }catch(Exception e){
                        dtl.setExp0("err@"+e.getMessage());
                    }

                }

                //加入集合.
                DataTable mydt = dtls.ToDataTableField("HtmlVarDtls" + window.getNo());
                ds.Tables.add(mydt);
            }
            ///#endregion 变量文本

            ///#region 折线图
            if (window.getWinDocModel().equals(WinDocModel.ChartLine) == true || window.getWinDocModel().equals(WinDocModel.ChartRing) == true
                    || window.getWinDocModel().equals(WinDocModel.ChartPie) == true || window.getWinDocModel().equals(WinDocModel.ChartLine) == true
                    || window.getWinDocModel().equals(WinDocModel.ChartZZT) == true || window.getWinDocModel().equals(WinDocModel.Table) == true
                    || window.getWinDocModel().equals(WinDocModel.ChartRose) == true || window.getWinDocModel().equals(WinDocModel.ChartLineAdv) == true
                    || window.getWinDocModel().equals(WinDocModel.ChartRadar) == true)
            {

                if (DataType.IsNullOrEmpty(window.getWinDocModel()) == true)
                {
                    continue;
                }
                try{
                    window.setDocs(SFDBSrcs.RunSQLReturnTableJson(window.getDocs(), window.getDBSrc()));
                }catch(Exception e){
                    window.setDocs("err@"+e.getMessage());
                }

                String C0Ens = window.GetValStrByKey("C0Ens");
                if (DataType.IsNullOrEmpty(C0Ens) == false)
                {
                    try{
                        window.SetValByKey("C0Ens", SFDBSrcs.RunSQLReturnTableJson(C0Ens, window.getDBSrc()));
                    }catch(Exception e){
                        window.SetValByKey("C0Ens", "err@"+e.getMessage());
                    }
                }
            }
            if( window.getWinDocModel().equals(WinDocModel.ChartRate) == true){
                String SQLOfFZ = window.GetValStringByKey("SQLOfFZ");
                String SQLOfFM = window.GetValStringByKey("SQLOfFM");
                if(DataType.IsNullOrEmpty(SQLOfFZ) || DataType.IsNullOrEmpty(SQLOfFM) ){
                    continue;
                }
                try{
                    int fzCount = DBAccess.RunSQLReturnValInt(SQLOfFZ.replace("~","'"));
                    int fmCount = DBAccess.RunSQLReturnValInt(SQLOfFM.replace("~","'"));
                    window.setDocs("[{\"Name\":\""+window.GetValStringByKey("LabOfFZ")+"\",\"Num\":"+fzCount+"},{\"Name\":\""+window.GetValStringByKey("LabOfFM")+"\",\"Num\":"+fmCount+"}]");
                }catch(Exception e){
                    window.setDocs("err@"+e.getMessage());
                }

            }
            ///#endregion 折线图

        }

        //增加到json.
        DataTable dt = windows.ToDataTableField("Windows");
        ds.Tables.add(dt);

        //json.
        return Json.ToJson(ds);
    }

    public final String Win_Dtl() throws Exception {
        WindowTemplate win = new WindowTemplate(this.getPKVal());
        String exp = win.GetValStringByKey("DtlExp");
        String key = this.GetRequestVal("Key");
        if(win.getWinDocModel() == WinDocModel.ChartRate && key.equals("FM"))
            exp = win.GetValStringByKey("DtlFMExp");
        exp = exp.replace("@Key",key);
        exp = bp.wf.Glo.DealExp(exp,null);
        DataTable dt = SFDBSrcs.RunSQLReturnTable(exp,win.getDBSrc());
        win.SetValByKey("DtlExp",bp.tools.Json.ToJson(dt));
        return bp.tools.Json.ToJson(win.ToDataTableField());
    }

    /// 根据跳转详情获取明细
    public String GetJumpDtl() throws Exception {

        String MyPK = this.GetRequestVal("MyPK");
        TSEntityMyPK en = new TSEntityMyPK("TS.CCFast.Windows.JumpDtl");
        en.setMyPK(MyPK);
        int rct = en.RetrieveFromDBSources();
        String sql = en.GetValByKey("DtlExp").toString();
        sql = bp.wf.Glo.DealExp(sql, null);
        DataTable prj = DBAccess.RunSQLReturnTable(sql);
        return bp.tools.Json.ToJson(prj);

    }
}
