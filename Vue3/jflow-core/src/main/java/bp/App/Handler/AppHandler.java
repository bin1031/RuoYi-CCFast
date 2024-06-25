package bp.App.Handler;

import bp.da.DataTable;
import bp.da.Paras;
import bp.difference.SystemConfig;
import bp.web.WebUser;

import java.util.HashMap;
import java.util.Hashtable;

public class AppHandler extends bp.difference.handler.DirectoryPageBase{
    /**
     * 构造函数
     */
    public AppHandler() {
    }
    public String getCityCodeByUserName(){
        try{
            Paras ps=new Paras();
            Hashtable map=new Hashtable();
            String str= SystemConfig.getAppCenterDBVarStr();
            ps.SQL="select No,Name as name,City_Code as \"City_Code\",County_Code,Street_Code,Village_Code,City_Level from GK_DeptCity where No="+str+"No";
            ps.Add("No", WebUser.getDeptNo());
            DataTable dt=bp.da.DBAccess.RunSQLReturnTable(ps);
            if(dt.Rows.size()>0){
                map.put("No",dt.Rows.get(0).get("City_Code").toString());
                map.put("Name",dt.Rows.get(0).get("name").toString());
            }
            return bp.tools.Json.ToJson(map,false);
        }
        catch (Exception ex){
            return "";
        }
    }
}
