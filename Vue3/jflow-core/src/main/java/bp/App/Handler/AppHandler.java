package bp.App.Handler;

import bp.App.Dto.MenuCh;
import bp.App.Dto.MenuInfo;
import bp.App.Dto.RyMenuDto;
import bp.App.ShuCai.BasicInfo;
import bp.App.ShuCai.BasicInfoAttr;
import bp.ccfast.ccmenu.*;
import bp.da.*;
import bp.difference.ContextHolderUtils;
import bp.difference.SystemConfig;
import bp.difference.handler.CommonFileUtils;
import bp.en.EntityNoAttr;
import bp.en.QueryObject;
import bp.port.Emp;
import bp.port.EmpAttr;
import bp.sys.*;
import bp.tools.HttpClientUtil;
import bp.tools.Json;
import bp.web.WebUser;
import bp.wf.Dev2Interface;
import bp.wf.GERpt;
import bp.wf.GERptAttr;
import bp.wf.GenerWorkFlow;
import bp.wf.xml.AdminMenus;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;

import javax.servlet.http.HttpServletRequest;
import java.io.File;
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
    /**
     * 关键信息加密
     * @return
     */
    public String encryptVal() throws Exception{
        Hashtable map=new Hashtable();
        String val=this.GetRequestVal("encryptVal");
        map.put("code","200");
        map.put("msg","加密成功");
        map.put("data","b6R1NYWN7SEadU4e0c+rxA==");
        return bp.tools.Json.ToJson(map,false);
//        try{
//            String url="http://59.212.146.96:85/encrypt/encryptVal";
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "加密请求信息："+ url+";ry-token:"+url);
//            Map<String,String> bodyMap=new HashMap<>();
//            bodyMap.put("val",val);
//            String data= HttpClientUtil.doGetSSL(url,null,bodyMap);
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "加密返回信息："+ data);
//            JSONObject dataJson= JSON.parseObject(data);
//            if(dataJson.getString("code").equals("200")) {
//                map.put("code",dataJson.getString("code"));
//                map.put("msg",dataJson.getString("msg"));
//                map.put("data",dataJson.getString("data"));
//            }
//            else {
//                map.put("code",dataJson.getString("code"));
//                map.put("msg","加密失败");
//                map.put("data",val);
//            }
//            return bp.tools.Json.ToJson(map,false);
//        }
//        catch (Exception ex){
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "加密失败："+ ex.getMessage());
//            return "@err加密失败";
//        }
    }
    /**
     * 关键信息解密
     * @return
     */
    public String decryptVal() throws Exception{
        Hashtable map=new Hashtable();
        String val=this.GetRequestVal("encryptVal");
        map.put("code","200");
        map.put("msg","解密成功");
        map.put("data","17789861131");
        return bp.tools.Json.ToJson(map,false);
//        try{
//            String url="http://59.212.146.96:85/encrypt/decryptVal";
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "解密请求信息："+ url+";ry-token:"+url);
//            Map<String,String> bodyMap=new HashMap<>();
//            bodyMap.put("val",val);
//            String data= HttpClientUtil.doGetSSL(url,null,bodyMap);
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "解密返回信息："+ data);
//            JSONObject dataJson= JSON.parseObject(data);
//            if(dataJson.getString("code").equals("200")) {
//                map.put("code",dataJson.getString("code"));
//                map.put("msg",dataJson.getString("msg"));
//                map.put("data",dataJson.getString("data"));
//            }
//            else {
//                map.put("code",dataJson.getString("code"));
//                map.put("msg","解密失败");
//                map.put("data",val);
//            }
//            return bp.tools.Json.ToJson(map,false);
//        }
//        catch (Exception ex){
//            bp.da.Log.DefaultLogWriteLine(LogType.Info, "解密失败："+ ex.getMessage());
//            return "@err加密失败";
//        }
    }
    /**
     * 获取所在市县的行政代码信息
     * @return
     */
    public String getCityCodeByUserName(){
        try{
            Paras ps=new Paras();
            Hashtable map=new Hashtable();
            String str= SystemConfig.getAppCenterDBVarStr();
            ps.SQL="select a.No,a.Name as shortname,b.city_name as name,a.City_Code as \"City_Code\",a.County_Code,a.Street_Code,"
                +"a.Village_Code,a.City_Level as \"City_Level\" from GK_DeptCity a left join sys_city b on a.City_Code=b.city_code where a.No="+str+"No";
            ps.Add("No", WebUser.getDeptNo());
            DataTable dt=bp.da.DBAccess.RunSQLReturnTable(ps);
            if(dt.Rows.size()>0){
                if(Integer.parseInt(dt.Rows.get(0).get("City_Level").toString())>0){
                    map.put("No",dt.Rows.get(0).get("City_Code").toString());
                    map.put("Name",dt.Rows.get(0).get("name").toString());
                    map.put("Level",dt.Rows.get(0).get("City_Level").toString());
                }
                else{
                    map.put("No",dt.Rows.get(0).get("no").toString());
                    map.put("Name",dt.Rows.get(0).get("shortname").toString());
                    map.put("Level",dt.Rows.get(0).get("City_Level").toString());
                }
            }
            return bp.tools.Json.ToJson(map,false);
        }
        catch (Exception ex){
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "获取所在市县错误："+ ex.getMessage());
            return "";
        }
    }

    /**
     * 获取系统信息
     * @return
     */
    public final String getSystemName(){
        try{
            String systemNo=this.GetRequestVal("appNo");
            MySystem system=new MySystem(systemNo);
            Hashtable map=new Hashtable();
            map.put("No",system.getNo());
            map.put("Name",system.getName());
            return bp.tools.Json.ToJson(map,false);
        }
        catch (Exception ex){
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "获取系统名称错误："+ ex.getMessage());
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
     * 获取材料树，可根据表单配置，动态获取当前节点可以显示的附件字段
     * @return
     */
    public final String getAthTree(){
        try {
            String OID = this.GetRequestVal("OID");
            //先获取流程数据
            GenerWorkFlow gwf = new GenerWorkFlow(Long.parseLong(OID));
            //获取设置的表单字段联动控制数据
            FrmRBs frmRBs = new FrmRBs();
            frmRBs.Retrieve(FrmRBAttr.FrmID,"ND"+gwf.getNodeID());
            //获取rpt数据
            GERpt rpt=new GERpt("ND"+Integer.parseInt(gwf.getFlowNo())+"Rpt");
            rpt.Retrieve(GERptAttr.OID,Long.parseLong(OID));

            //循环判断值，以及需要隐藏的附件字段
            String athHiddens="";
            if(frmRBs.size()>0){
                for (FrmRB rb:frmRBs.ToJavaList()){
                    //值相等，再获取
                    if(!rpt.GetValByKey(rb.getKeyOfEn()).toString().equals(rb.getIntKey()))
                        continue;
                    String fields=rb.getFieldsCfg();
                    //关联字段如果不为空，继续
                    if(DataType.IsNullOrEmpty(fields))
                        continue;

                    //取出附件字段
                    String[] fieldsCfgs=fields.split("@");
                    for (int i=0;i<fieldsCfgs.length;i++){
                        if(DataType.IsNullOrEmpty(fieldsCfgs[i]))
                            continue;
                        String[] fd=fieldsCfgs[i].split("=");
                        if(fd[1].equals("4"))
                            athHiddens+="'"+fd[0]+"',";
                    }
                    //AtPara atPara=new AtPara(fields);
                    //atPara.GetValStrByKey()
                }
            }
            if(!DataType.IsNullOrEmpty(athHiddens))
                athHiddens=athHiddens.substring(0,athHiddens.length()-1);

            String sql = "select '001' as \"No\",'汇交材料' as \"Name\",'0' as \"ParentNo\",'ment' as \"AthType\" union "
                    + "select mypk as \"No\",filename as \"Name\",fk_frmattachment as \"ParentNo\",'mentdb' as \"AthType\" from sys_frmattachmentdb  where refpkval='" + OID + "' and noofobj not in("+athHiddens+")"
                    + " union select mypk as \"No\", name as \"Name\",'001' as \"ParentNo\",'ment' as \"AthType\" from sys_frmattachment where fk_mapdata in"
                    + "(select fk_mapdata from sys_frmattachmentdb  where refpkval='" + OID + "') and noofobj not in("+athHiddens+")";
            DataTable dt = bp.da.DBAccess.RunSQLReturnTable(sql);
            return bp.tools.Json.ToJson(dt);
        }
        catch (Exception ex){
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "获取菜单失败：" + ex.getMessage());
            return "";
        }
    }
    /**
     * 自定义获取菜单
     * @return
     * @throws Exception
     */
    public final String Default_InitRy()  {
        try {
            String moduleNos="";
            String menuNos="";
            String ry_token = this.GetRequestVal("ry-token");
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "ry_token：" + ry_token);
            String appNo = this.GetRequestVal("appNo");
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "appNo：" + appNo);
            if (WebUser.getIsAdmin() == false && SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS) {
//                String url = "https://172.19.144.11:7081/stage-api/system/menu/getRouters";
//                bp.da.Log.DefaultLogWriteLine(LogType.Info, "若依菜单请求信息：" + url + ";ry-token:" + ry_token);
//                //设置header
//                Map<String, String> headerMap = new HashMap<>();
//                headerMap.put("Authorization", ry_token);
//                headerMap.put("X-Appno", appNo);
//                //设置params
//                Map<String, String> params = new HashMap<>();
//                String data = HttpClientUtil.doGetSSL(url, headerMap, params);
//                bp.da.Log.DefaultLogWriteLine(LogType.Info, "若依菜单请求结果：" + data);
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
                RyMenuDto ryMenuDto = JSON.parseObject(data, RyMenuDto.class);
                if (ryMenuDto.getCode() == 200) {
                    List<MenuInfo> menuInfoList = ryMenuDto.getData();
                    if (menuInfoList.size() > 0) {
                        //获取模块Nos
                        for (MenuInfo module : menuInfoList) {
                            MenuInfo menuInfo = module;
                            //说明有二级目录判断
                            if (menuInfo.getChildren() != null) {
                                moduleNos += "'" + menuInfo.getName() + "',";
                                List<MenuCh> children = menuInfo.getChildren();
                                for (MenuCh menuCh : children) {
                                    menuNos += "'" + menuCh.getName() + "',";
                                }
                            } else {
                                menuNos += "'" + menuInfo.getName() + "',";
                            }

                        }
                    }
                } else {
                    bp.da.Log.DefaultLogWriteLine(LogType.Info, "获取菜单失败：" + ryMenuDto.getMsg());
                    return "err@" + ryMenuDto.getMsg();
                }
                //if(DataType.IsNullOrEmpty(appNo))
                appNo = "135412-4471-114313";
            }
            appNo = "135412-4471-114313";
            DataSet myds = new DataSet();

            String isVue3 = this.GetRequestVal("isVue3");


            ///#region 构造数据容器.
            //系统表.
            MySystems systems = new MySystems();
            systems.RetrieveAll();
//            if (WebUser.getIsAdmin() == true && SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS)
//                systems.RetrieveAll();
//            else
//                systems.Retrieve(MySystemAttr.No,appNo);
            DataTable dtSys = systems.ToDataTableField("System");
            dtSys.Columns.Add("IsOpen");


            //模块.
            Modules modules = new Modules();
            modules.RetrieveAll();
//            if (WebUser.getIsAdmin() == true && SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS){
//                modules.RetrieveAll();
//            }
//            else{
//                QueryObject qo=new QueryObject(modules);
//                qo.AddWhere(ModuleAttr.No,"in","("+moduleNos.substring(0,moduleNos.length()-1)+")");
//                qo.DoQuery();
//            }
            DataTable dtModule = modules.ToDataTableField("Module");
            dtModule.Columns.Add("IsOpen");

            //菜单.
            Menus menus = new Menus();
//            if (WebUser.getIsAdmin() == true && SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS) {
//                menus.RetrieveAll();
//            }
//            else{
//                QueryObject qo = new QueryObject(menus);
//                qo.AddWhere(MenuAttr.No, "in", "(" + menuNos.substring(0, menuNos.length() - 1) + ")");
//                qo.DoQuery();
//            }
            menus.RetrieveAll();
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

    /***
     * 导入方法
     * @return
     * @throws Exception
     */
    public final String ImpEntityData_Done() throws Exception {

        String token = this.GetRequestVal("token");
        Dev2Interface.Port_LoginByToken(token);
        HttpServletRequest request = ContextHolderUtils.getRequest();
        String contentType = request.getContentType();
        MultipartHttpServletRequest multipartRequest = null;
        if (contentType != null && contentType.indexOf("multipart/form-data") != -1)
            multipartRequest = CommonFileUtils.getMultipartHttpServletRequest(request);
        if (multipartRequest == null)
            return "err@请求出错";
        List<MultipartFile> items = multipartRequest.getFiles("file");
        MultipartFile file = items.get(0);
        //文件存放路径
        String filePath = SystemConfig.getPathOfTemp() + "/" + DBAccess.GenerGUID() + ".xls";

        File fileFullName = new File(filePath);

        DataType.getFileByBytes(file.getBytes(), filePath);

        //从excel里面获得数据表.
        DataTable dt = DBLoad.ReadExcelFileToDataTable(filePath, 0);
        if (fileFullName.exists() == true)
            fileFullName.delete();

        try {
            String errInfo = "";
            BasicInfo basicInfo = new BasicInfo();
            for (DataRow dr : dt.Rows) {
                String no = String.valueOf(dr.getValue("图斑编号"));
                basicInfo.setNo(no);

                int count = basicInfo.Retrieve(EntityNoAttr.No, no);

                String hcqs = String.valueOf(dr.getValue("核查期数"));
                basicInfo.setHCQS(hcqs);
                basicInfo.setISHC("0");
                basicInfo.SetValByKey(BasicInfoAttr.ISHCT, "否");
                basicInfo.setDKSta(0);
                basicInfo.SetValByKey(BasicInfoAttr.DKStaT, "未提交");

                String shuoshuSX = String.valueOf(dr.getValue("所属市县"));

                String quXianNo = String.valueOf(dr.getValue("行政区代码"));
                basicInfo.SetValByKey(BasicInfoAttr.QuXianNo, quXianNo);
                basicInfo.SetValByKey(BasicInfoAttr.SHuoShuSX, shuoshuSX);
                if (DataType.IsNullOrEmpty(quXianNo)) {
                    errInfo += "err@图斑编号[" + no + "]行政区代码不允许为空";
                    continue;
                }

                //0 省  1 市县 2 区 3 乡镇  citylevel
                if (DataType.IsNullOrEmpty(quXianNo)) {
                    errInfo += "err@图斑编号[" + no + "]查询不到此行政区代码数据";
                    continue;
                }
                String quXianNoT = String.valueOf(dr.getValue("行政区名称"));
                basicInfo.SetValByKey(BasicInfoAttr.QuXianNoT, quXianNoT);

                //String DBAccess.RunSQLReturnString("select  * from  sys_city where city_code ='460108'");
                String xiangZhenNo = String.valueOf(dr.getValue("乡镇代码"));
                basicInfo.SetValByKey(BasicInfoAttr.XiangZhenNo, xiangZhenNo);
                if (DataType.IsNullOrEmpty(xiangZhenNo)) {
                    errInfo += "err@图斑编号[" + no + "]乡镇编码不允许为空";
                    continue;
                }

                String xiangZhenNoT = String.valueOf(dr.getValue("乡镇名称"));
                basicInfo.SetValByKey(BasicInfoAttr.XiangZhenNoT, xiangZhenNoT);

                String sjly = String.valueOf(dr.getValue("数据来源"));
                basicInfo.SetValByKey(BasicInfoAttr.SJLY, sjly);

                String zzzl = String.valueOf(dr.getValue("种植种类"));
                basicInfo.SetValByKey(BasicInfoAttr.ZZZL, zzzl);

                String txmj = String.valueOf(dr.getValue("图形面积"));
                basicInfo.SetValByKey(BasicInfoAttr.TXMJ, txmj);

                float jdmj = toFloatInternal(String.valueOf(dr.getValue("基地面积")));
                basicInfo.SetValByKey(BasicInfoAttr.JDMJ, jdmj);

                float zzmjF = toFloatInternal(String.valueOf(dr.getValue("种植面积")));
                basicInfo.SetValByKey(BasicInfoAttr.ZHMJ, zzmjF);

                String jdmc = String.valueOf(dr.getValue("基地名称"));
                basicInfo.SetValByKey(BasicInfoAttr.JDMC, jdmc);

                String jdfzr = String.valueOf(dr.getValue("基地负责人"));
                basicInfo.SetValByKey(BasicInfoAttr.JDFZE, jdfzr);

                String lxfs = String.valueOf(dr.getValue("联系方式"));
                basicInfo.SetValByKey(BasicInfoAttr.LXFS, lxfs);

                String jdzb = String.valueOf(dr.getValue("基地坐标"));
                basicInfo.SetValByKey(BasicInfoAttr.JDZB, jdzb);

                String tdsyqrjdh = String.valueOf(dr.getValue("土地所有权人及电话"));
                basicInfo.SetValByKey(BasicInfoAttr.TDWYQRJDH, tdsyqrjdh);

                String zgqrjdh = String.valueOf(dr.getValue("资格权人及电话"));
                basicInfo.SetValByKey(BasicInfoAttr.ZGQRJDH, zgqrjdh);

                String jyqrjdh = String.valueOf(dr.getValue("经营权人及电话"));
                basicInfo.SetValByKey(BasicInfoAttr.JYQRJDH, jyqrjdh);

                String zzrjdh = String.valueOf(dr.getValue("种植人及电话"));
                basicInfo.SetValByKey(BasicInfoAttr.ZZRJDH, zzrjdh);

                float cljh = toFloatInternal(String.valueOf(dr.getValue("产量计划")));
                basicInfo.SetValByKey(BasicInfoAttr.CLJH, cljh);


                if (count > 0) {
                    basicInfo.Update();
                } else {
                    basicInfo.Insert();
                }

            }
            return "@info导入成功";
        } catch (Exception ex) {
            Log.DebugWriteError(ex);
            return "err@" + ex.getMessage();
        }
    }

    public float toFloatInternal(String str) {
        if (str == null || str.trim().isEmpty()) {
            return 0.0f;
        }
        try {
            return Float.parseFloat(str);
        } catch (NumberFormatException e) {
            return 0.0f;
        }
    }
}
