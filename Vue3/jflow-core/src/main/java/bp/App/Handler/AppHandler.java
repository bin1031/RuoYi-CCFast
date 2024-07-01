package bp.App.Handler;

import bp.App.Dto.MenuCh;
import bp.App.Dto.MenuInfo;
import bp.App.Dto.RyMenuDto;
import bp.ccfast.ccmenu.*;
import bp.da.*;
import bp.difference.SystemConfig;
import bp.en.QueryObject;
import bp.port.Emp;
import bp.port.EmpAttr;
import bp.sys.CCBPMRunModel;
import bp.sys.UserRegedit;
import bp.tools.HttpClientUtil;
import bp.tools.Json;
import bp.web.WebUser;
import bp.wf.Dev2Interface;
import bp.wf.xml.AdminMenus;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;

import java.lang.reflect.Field;
import java.util.*;

public class AppHandler extends bp.difference.handler.DirectoryPageBase{
    /**
     * 构造函数
     */
    public AppHandler() {
    }
    /**
     比较两个字符串是否有交集

     @param ids1
     @param ids2
     @return
     */
    public final boolean IsHaveIt(String ids1, String ids2)
    {
        if (DataType.IsNullOrEmpty(ids1) == true)
        {
            return false;
        }
        if (DataType.IsNullOrEmpty(ids2) == true)
        {
            return false;
        }

        String[] str1s = ids1.split("[,]", -1);
        String[] str2s = ids2.split("[,]", -1);

        for (String str1 : str1s)
        {
            if (Objects.equals(str1, "") || str1 == null)
            {
                continue;
            }

            for (String str2 : str2s)
            {
                if (Objects.equals(str2, "") || str2 == null)
                {
                    continue;
                }

                if (str2.equals(str1) == true)
                {
                    return true;
                }
            }
        }
        return false;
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

    /**
     * 获取当前登录系统的人员
     * @return
     */
    public String autoLoginWithRy(){
        //根据token获取用户登录信息
        String ry_token=this.GetRequestVal("ry-token");
        String url="https://172.19.144.11:7081/stage-api/system/user/getInfo";
        bp.da.Log.DefaultLogWriteLine(LogType.Info, "若依getInfo请求信息："+ url+";ry-token:"+ry_token);
        Map<String,String> headerMap=new HashMap<>();
        headerMap.put("Authorization",ry_token);
        String data= HttpClientUtil.doGetSSL(url,headerMap,null);
        bp.da.Log.DefaultLogWriteLine(LogType.Info, "若依getInfo请求结果："+ data);

        JSONObject dataJson= JSON.parseObject(data);
        if(dataJson.getString("code").equals("200")){
            //获取用户信息
            JSONObject userInfo=dataJson.getJSONObject("user");
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "若依userInfo信息："+ dataJson.getString("user"));
            //获取用户id
            String userId=userInfo.getString("userId");
            try{
                //判断系统中是否存在该用户
                Emp emp=new Emp();
                if(emp.IsExit(EmpAttr.No,userId)){
                    //先登录再获取Token.
                    Dev2Interface.Port_Login(emp.getUserID());
                    String token = Dev2Interface.Port_GenerToken("PC","");
                    return token;
                }
                else{
                    return "err@";
                }
            }
            catch (Exception ex){
                return "err@认证失败";
            }
        }
        else{
            return "err@认证失败";
        }
    }

    /**
     * 获取材料树
     * @return
     */
    public final String getAthTree(){
        String OID=this.GetRequestVal("OID");
        String sql="select '001' as \"No\",'汇交材料' as \"Name\",'0' as \"ParentNo\",'ment' as \"AthType\" union "
                +"select mypk as \"No\",filename as \"Name\",fk_frmattachment as \"ParentNo\",'mentdb' as \"AthType\" from sys_frmattachmentdb  where refpkval='"+OID+"'"
                +" union select mypk as \"No\", name as \"Name\",'001' as \"ParentNo\",'ment' as \"AthType\" from sys_frmattachment where fk_mapdata in"
                +"(select fk_mapdata from sys_frmattachmentdb  where refpkval='"+OID+"')";
        DataTable dt=bp.da.DBAccess.RunSQLReturnTable(sql);
        return bp.tools.Json.ToJson(dt);
    }
    /**
     * 自定义获取菜单
     * @return
     * @throws Exception
     */
    public final String Default_InitRy()  {
        try {
            String ry_token = this.GetRequestVal("ry-token");
            String appNo = this.GetRequestVal("appNo");
//            String url = "https://172.19.144.11:7081/stage-api/system/menu/getRouters";
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "若依菜单请求信息：" + url + ";ry-token:" + ry_token);
//            //设置header
//            Map<String, String> headerMap = new HashMap<>();
//            headerMap.put("Authorization", ry_token);
//            headerMap.put("X-Appno", appNo);
//            //设置params
//            Map<String, String> params = new HashMap<>();
//            String data = HttpClientUtil.doGetSSL(url, headerMap, params);
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "若依菜单请求结果：" + data);
            String data="{\n" +
                    "    \"msg\": \"操作成功\",\n" +
                    "    \"code\": 200,\n" +
                    "    \"data\": [\n" +
                    "        {\n" +
                    "            \"name\": \"813712-45415-1011314\",\n" +
                    "            \"path\": \"/sjhj\",\n" +
                    "            \"hidden\": false,\n" +
                    "            \"component\": \"Layout\",\n" +
                    "            \"meta\": {\n" +
                    "                \"title\": \"数据汇交\",\n" +
                    "                \"icon\": \"build\",\n" +
                    "                \"noCache\": false,\n" +
                    "                \"link\": null\n" +
                    "            }\n" +
                    "        },\n" +
                    "        {\n" +
                    "            \"name\": \"14935-413119-111811\",\n" +
                    "            \"path\": \"/ml1\",\n" +
                    "            \"hidden\": false,\n" +
                    "            \"redirect\": \"noRedirect\",\n" +
                    "            \"component\": \"Layout\",\n" +
                    "            \"alwaysShow\": true,\n" +
                    "            \"meta\": {\n" +
                    "                \"title\": \"目录1\",\n" +
                    "                \"icon\": \"abnormal\",\n" +
                    "                \"noCache\": false,\n" +
                    "                \"link\": null\n" +
                    "            },\n" +
                    "            \"children\": [\n" +
                    "                {\n" +
                    "                    \"name\": \"144314-45015-10474\",\n" +
                    "                    \"path\": \"cg\",\n" +
                    "                    \"hidden\": false,\n" +
                    "                    \"component\": \"Layout\",\n" +
                    "                    \"meta\": {\n" +
                    "                        \"title\": \"村规\",\n" +
                    "                        \"icon\": \"build\",\n" +
                    "                        \"noCache\": false,\n" +
                    "                        \"link\": null\n" +
                    "                    }\n" +
                    "                }\n" +
                    "            ]\n" +
                    "        },\n" +
                    "        {\n" +
                    "            \"name\": \"12896-461013-8511\",\n" +
                    "            \"path\": \"/ml2\",\n" +
                    "            \"hidden\": false,\n" +
                    "            \"redirect\": \"noRedirect\",\n" +
                    "            \"component\": \"Layout\",\n" +
                    "            \"alwaysShow\": true,\n" +
                    "            \"meta\": {\n" +
                    "                \"title\": \"目录2\",\n" +
                    "                \"icon\": \"abnormal\",\n" +
                    "                \"noCache\": false,\n" +
                    "                \"link\": null\n" +
                    "            },\n" +
                    "            \"children\": [\n" +
                    "                {\n" +
                    "                    \"name\": \"810615-410149-101455\",\n" +
                    "                    \"path\": \"kg\",\n" +
                    "                    \"hidden\": false,\n" +
                    "                    \"component\": \"Layout\",\n" +
                    "                    \"meta\": {\n" +
                    "                        \"title\": \"控规\",\n" +
                    "                        \"icon\": \"build\",\n" +
                    "                        \"noCache\": false,\n" +
                    "                        \"link\": null\n" +
                    "                    }\n" +
                    "                }\n" +
                    "            ]\n" +
                    "        }\n" +
                    "    ]\n" +
                    "}";
            String moduleNos="";
            String menuNos="";
            RyMenuDto ryMenuDto = JSON.parseObject(data, RyMenuDto.class);
            if (ryMenuDto.getCode()==200) {
                List<MenuInfo> menuInfoList=ryMenuDto.getData();
                if(menuInfoList.size()>0) {
                    //获取模块Nos
                    for (MenuInfo module:menuInfoList){
                        MenuInfo menuInfo = module;
                        //说明有二级目录判断
                        if(menuInfo.getChildren()!=null) {
                            moduleNos += "'" + menuInfo.getName() + "',";
                            List<MenuCh> children=menuInfo.getChildren();
                            for (MenuCh menuCh:children){
                                menuNos+="'"+menuCh.getName()+"',";
                            }
                        }
                        else{
                            menuNos+="'"+menuInfo.getName()+"',";
                        }

                    }
                }
            }
            else{
                bp.da.Log.DefaultLogWriteLine(LogType.Info, "获取菜单失败："+ ryMenuDto.getMsg());
                return "err@"+ ryMenuDto.getMsg();
            }
            //if(DataType.IsNullOrEmpty(appNo))
                appNo="135412-4471-114313";
            DataSet myds = new DataSet();

            String isVue3 = this.GetRequestVal("isVue3");


            ///#region 构造数据容器.
            //系统表.
            MySystems systems = new MySystems();
            systems.Retrieve(MySystemAttr.No,appNo);
            DataTable dtSys = systems.ToDataTableField("System");
            dtSys.Columns.Add("IsOpen");


            //模块.
            Modules modules = new Modules();
            QueryObject qo=new QueryObject(modules);
            qo.AddWhere(ModuleAttr.No,"in","("+moduleNos.substring(0,moduleNos.length()-1)+")");
            qo.DoQuery();
            DataTable dtModule = modules.ToDataTableField("Module");
            dtModule.Columns.Add("IsOpen");

            //菜单.
            Menus menus = new Menus();
            qo=new QueryObject(menus);
            qo.AddWhere(MenuAttr.No,"in","("+menuNos.substring(0,menuNos.length()-1)+")");
            qo.DoQuery();
            DataTable dtMenu = menus.ToDataTableField("Menu");
            dtMenu.Columns.get("UrlExt").ColumnName = "Url";

            ///#endregion 构造数据容器.


            ///#region 把数据加入里面去.
            myds.Tables.add(dtSys);
            myds.Tables.add(dtModule);
            myds.Tables.add(dtMenu);

            ///#endregion 把数据加入里面去.


            ///#region 如果是admin.
            if (WebUser.getIsAdmin() == true && this.getItIsMobile() == false && SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS)
            {

                if(isVue3 == null) {
                    ///#region 增加默认的系统.
                    DataRow dr = dtSys.NewRow();
                    dr.setValue("No", "Flows");
                    dr.setValue("Name", "流程设计");
                    dr.setValue("Icon", "");
                    dtSys.Rows.add(dr);

                    dr = dtSys.NewRow();
                    dr.setValue("No", "Frms");
                    dr.setValue("Name", "表单设计");
                    dr.setValue("Icon", "");
                    dtSys.Rows.add(dr);

                    dr = dtSys.NewRow();
                    dr.setValue("No", "System");
                    dr.setValue("Name", "系统管理");
                    dr.setValue("Icon", "");
                    dtSys.Rows.add(dr);
                }
                ///#endregion 增加默认的系统.

                String sqlWhere = "";
                if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
                {
                    sqlWhere = " AND OrgNo='" + WebUser.getOrgNo() + "'";
                }

                DataSet dsAdminMenus = new DataSet();
                AdminMenus mymenus = new AdminMenus();
                dsAdminMenus.readXml(mymenus.getFile());


                //增加模块.
                DataTable dtGroup = dsAdminMenus.GetTableByName("Group");
                for (DataRow dtRow : dtGroup.Rows)
                {
                    DataRow drModel = dtModule.NewRow();
                    drModel.setValue("No", dtRow.get("No"));
                    drModel.setValue("Name", dtRow.get("Name"));
                    drModel.setValue("SystemNo", "System");
                    drModel.setValue("Icon", dtRow.get("Icon"));
                    dtModule.Rows.add(drModel);
                }

                //增加菜单.
                DataTable dtItem = dsAdminMenus.GetTableByName("Item");
                for (DataRow dtRow : dtItem.Rows)
                {
                    DataRow drMenu = dtMenu.NewRow();
                    drMenu.setValue("No", dtRow.get("No"));
                    drMenu.setValue("Name", dtRow.get("Name"));
                    drMenu.setValue("ModuleNo", dtRow.get("GroupNo"));
                    drMenu.setValue("Url", dtRow.get("Url"));
                    drMenu.setValue("Icon", dtRow.get("Icon"));
                    drMenu.setValue("SystemNo", "System");
                    dtMenu.Rows.add(drMenu);
                }
            }

            ///#endregion 如果是admin.

            //   myds.WriteXml("c:/11.xml");


            ///#region 让第一个系统的第1个模块的默认打开的.
            if (myds.GetTableByName("System").Rows.size() != 0)
            {
                //让第一个打开.
                myds.GetTableByName("System").Rows.get(0).setValue("IsOpen" , "true");
                String systemNo = myds.GetTableByName("System").Rows.get(0).getValue("No").toString();
                for (DataRow dr : myds.GetTableByName("Module").Rows)
                {
                    if (dr.getValue("SystemNo").toString().equals(systemNo) == false)
                    {
                        continue;
                    }

                    dr.setValue("IsOpen", "true");
                    break;
                }
            }
            else
            {
            }

            ///#endregion 让第一个系统的第1个模块的第一个菜单打开.


            return Json.ToJson(myds);
        }
        catch (Exception ex){
            return "";
        }
    }
}
