package bp.wf.httphandler;

import bp.ccfast.ccmenu.Module;
import bp.da.*;
import bp.en.Entity;
import bp.en.QueryObject;
import bp.port.Dept;
import bp.sys.*;
import bp.web.*;
import bp.ccfast.ccmenu.*;
import bp.wf.Glo;
import bp.wf.port.admin2group.*;
import bp.tools.*;
import bp.ccfast.portal.*;
import bp.difference.*;
import bp.wf.xml.*;
import bp.port.*;
import bp.wf.port.*;
import bp.wf.template.*;
import bp.*;
import bp.wf.*;
import net.sf.json.JSONObject;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.web.context.request.RequestContextHolder;

import javax.servlet.http.Cookie;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.URL;
import java.util.*;
import java.io.*;
import java.time.*;
import java.util.concurrent.Callable;

import static bp.web.WebUser.*;

/**
 页面功能实体
*/
public class WF_Portal extends bp.difference.handler.DirectoryPageBase
{
    private final ThreadPoolTaskExecutor threadPoolTaskExecutor = JflowThreadPoolTaskExecutor.getInstance();
	public final String getPageID()
	{
		String pageID = this.GetRequestVal("PageID");
		if (DataType.IsNullOrEmpty(pageID) == true)
		{
			pageID = "Home";
		}

		return pageID;
	}

	/**
	 * 根据ip获取地址
	 */
	public final String GetCityByIp() {
		String addr = this.GetRequestVal("ip");
		if(!SystemConfig.getCustomerNo().equals("QMS")){
			return SystemUtil.GetCityByIp(addr);
		}
		return "";
	}
	/// <summary>
	/// 用于切换部门登陆,去掉了切换组织概念.
	/// </summary>
	/// <returns></returns>
	public String My_Depts() throws Exception {
		bp.port.Emp myemp = new bp.port.Emp(getUserID());

		DeptEmp de = new DeptEmp();
		de.setMyPK(myemp.getDeptNo() + "_" + myemp.getNo());
		int i = de.RetrieveFromDBSources();
		if (i == 0)
		{
			de.SetValByKey("FK_Emp", myemp.getNo());
			de.SetValByKey("FK_Dept", myemp.getDeptNo());
			de.SetValByKey("DeptName", myemp.getDeptText());
			if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
				de.SetValByKey("OrgNo", WebUser.getOrgNo());
			de.Insert();
		}

		String sql = "";
		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
			sql = "SELECT A.No,A.Name FROM Port_Dept A,  Port_DeptEmp B WHERE A.No=B.FK_Dept AND B.FK_Emp ='" + WebUser.getNo() + "' ";
		else
		{
//			//更新组织结构.
//			if (WebUser.getIsAdmin() == true)
//				DBAccess.RunSQL("update Port_DeptEmp d, port_dept p set d.OrgNo = p.OrgNo  where d.FK_Dept=p.no");

			sql = "SELECT A.No,A.Name, C.No AS OrgNo,C.Name AS OrgName  FROM Port_Dept A, Port_DeptEmp B, Port_Org C WHERE A.No=B.FK_Dept AND C.No=A.OrgNo AND B.FK_Emp ='" + WebUser.getNo() + "' ";
		}



		DataTable dt = DBAccess.RunSQLReturnTable(sql);
		if (SystemConfig.getAppCenterDBFieldCaseModel() != FieldCaseModel.None)
		{
			if (CCBPMRunModel.Single == SystemConfig.getCCBPMRunModel())
			{
				dt.Columns.get(0).ColumnName = "No";
				dt.Columns.get(1).ColumnName = "Name";
			}
			else
			{
				dt.Columns.get(0).ColumnName = "No";
				dt.Columns.get(1).ColumnName = "Name";
				dt.Columns.get(2).ColumnName = "OrgNo";
				dt.Columns.get(3).ColumnName = "OrgName";
			}
		}

		// 增加当前登陆部门的标识.
		dt.Columns.Add("Note");
		for (DataRow dr : dt.Rows)
		{
			String deptNo = dr.getValue(0).toString();
			if (WebUser.getDeptNo().equals(deptNo) == true)
				dr.setValue("Note","当前登陆部门");
			else
				dr.setValue("Note", "无");
		}

		return Json.ToJson(dt);
	}
	public String Change_Dept() throws Exception {
		String deptNo = this.getRefNo();

		// 换掉主部门.
		ChangeMainDept(WebUser.getNo(), deptNo);
		// 初始化实例.
		Emp emp = new Emp(WebUser.getNo());
		//获取Port_Token数据
		if(SystemConfig.getTokenModel() == 0){
			Token tk = new Token();
			tk.setMyPK(WebUser.getToken());
			if (tk.RetrieveFromDBSources() == 0)
			{
				throw new RuntimeException("err@ token 过期或失效.");
			}
			tk.setDeptNo(emp.getDeptNo());
			tk.setDeptName(emp.getDeptText());
			tk.setOrgNo(emp.getOrgNo());
			tk.setOrgName(emp.getOrgNo());
			tk.Update();

			//WebUser.setNo(tk.getEmpNo());
			//WebUser.setName(tk.getEmpName());

			WebUser.setDeptNo(tk.getDeptNo());
			WebUser.setDeptName(tk.getDeptName());

			WebUser.setOrgNo(tk.getOrgNo());
			WebUser.setOrgName(tk.getOrgName());
			WebUser.setToken(WebUser.getToken());
			return "切换成功.";
		}

		// 登陆.
		SignInOfGener(emp, "CH", false, false);

		return "切换成功.";

	}
	/**
	 初始化

	 @return
	*/
	public final String Home_Init() throws Exception {
		WindowTemplates ens = new WindowTemplates();
		ens.Retrieve(WindowTemplateAttr.PageID, this.getPageID(), "Idx");
		if (ens.size() == 0 && this.getPageID().equals("Home") == true)
		{
			ens.InitHomePageData(); //初始化数据.
			ens.Retrieve(WindowTemplateAttr.PageID, this.getPageID(), "Idx");
		}

		//初始化数据.
		ens.InitDocs();

		DataTable dt = ens.ToDataTableField("dt");
		dt.TableName = "WindowTemplates";

		return Json.ToJson(dt);
	}


	public final String Home_DoMove()
	{
		String[] mypks = this.getMyPK().split("[,]", -1);
		for (int i = 0; i < mypks.length; i++)
		{
			String str = mypks[i];
			if (str == null || Objects.equals(str, ""))
			{
				continue;
			}

			String sql = "UPDATE GPM_WindowTemplate SET Idx=" + i + " WHERE No='" + str + "' AND PageID='" + this.getPageID() + "' ";
			DBAccess.RunSQL(sql);
		}
		return "移动成功..";
	}
	/**
	 构造函数
	*/
	public WF_Portal()
	{
	}
	public final String CheckEncryptEnable()
	{
		if (SystemConfig.getIsEnablePasswordEncryption() == true)
		{
			return "1";
		}
		return "0";
	}
	public final String GetPasswordEncryptionType()
	{
		return SystemConfig.getIsPasswordEncryptionType();
	}
	public final String GetIsEncryptionKey()
	{
		return SystemConfig.getIsEncryptionKey();
	}
	/**
	 系统信息

	 @return
	*/
	public final String Login_InitInfo() throws Exception {
		Hashtable ht = new Hashtable();
		ht.put("SysNo", SystemConfig.getSysNo());
		ht.put("SysName", SystemConfig.getSysName());
		ht.put("OSModel", SystemConfig.getCCBPMRunModel().getValue());

		// 0=内网模式, 1=运营模式.
		ht.put("SaaSModel", SystemConfig.GetValByKey("SaaSModel", "0"));
		//客户编号
		ht.put("CustomerNo", SystemConfig.getCustomerNo());
//		if (bp.wf.Glo.getCCBPMRunModel() == CCBPMRunModel.Single)
//		{
//			//登录样式
//			ht.put("LoginStyle", 0);
//			WFEmp wfEmp=new WFEmp();
//			wfEmp.setNo("admin");
//			if (wfEmp.RetrieveFromDBSources() >0)
//			{
//				ht.put("LoginStyle", wfEmp.GetValIntByKey(WFEmpAttr.LoginStyle));
//			}
//		}

		return Json.ToJson(ht);
	}
	/**
	 后台类型
	 @return
	 */
	public final String Login_PlatForm() throws Exception {
		return "JFLOW";
	}
	/**
	 初始化登录界面.

	 @return
	*/
	public final String Login_Init() throws Exception {
		/*DTS.GenerSKeyWords gsw = new DTS.GenerSKeyWords();
		gsw.Do();*/
		//判断是否已经安装数据库，是否需要更新
		if (CheckIsDBInstall() == true)
		{
			return "url@/WF/Admin/DBInstall.htm";
		}
//		Log.DebugWriteError("获取访问登录页信息11111111111111111");
		ThreadPoolTaskExecutor threadPoolTaskExecutor = JflowThreadPoolTaskExecutor.getInstance();
		threadPoolTaskExecutor.submit(() -> {
            try {
                // 获取访问登录页信息.
                UserLog en = new UserLog();
                en.setLogFlag("访问");
                en.Save();

            } catch (Exception e) {
                e.printStackTrace();
                Log.DebugWriteError("err@操作信息错误");
            }
            return true;
        });
//		Log.DebugWriteError("获取访问登录页信息22222222222222222222");
//         获取访问登录页信息.

			///#region 如果是saas模式.
		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
		{
			if (DataType.IsNullOrEmpty(this.GetRequestVal("OrgNo")) == true)
			{
				return "url@/Portal/SaaS/SelectOneOrg.htm";
			}
			else
			{
				return "url@/Portal/SaaS/Login.htm?OrgNo=" + this.getOrgNo();
			}
		}

			///#endregion 如果是saas模式.


		String doType = GetRequestVal("LoginType");
		if (DataType.IsNullOrEmpty(doType) == false && doType.equals("Out") == true)
		{
			//清空cookie
			Exit();
			return "成功退出.";
		}

		//是否需要自动登录。 这里都把cookeis的数据获取来了.
		String userNo = this.GetRequestVal("UserNo");
		String sid = this.GetRequestVal("Token");

		if (DataType.IsNullOrEmpty(sid) == false && DataType.IsNullOrEmpty(userNo) == false)
		{
			//调用登录方法.
			Dev2Interface.Port_Login(this.getUserNo(), this.getSID());
			return "url@Apps.htm?UserNo=" + this.getUserNo() + "&Token=" + getSID();

		}

		Hashtable ht = new Hashtable();
		ht.put("SysName", SystemConfig.getSysName());
		ht.put("SysNo", SystemConfig.getSysNo());
		ht.put("ServiceTel", SystemConfig.getServiceTel());
		ht.put("CustomerName", SystemConfig.getCustomerName());
		if (getNoOfRel() == null)
		{
			ht.put("UserNo", "");
			ht.put("UserName", "");
		}
		else
		{
			ht.put("UserNo", WebUser.getNo());

			String name = WebUser.getName();

			if (DataType.IsNullOrEmpty(name) == true)
			{
				ht.put("UserName", WebUser.getNo());
			}
			else
			{
				ht.put("UserName", name);
			}
		}

		return Json.ToJsonEntityModel(ht);
	}
//	public final String Login_VerifyState() throws Exception {
//		Cookie cookie = ContextHolderUtils.getCookie(this.getClass().getName() + "_Login_Error");
//		if(cookie == null)
//			return "无需验证";
//		if (DataType.IsNullOrEmpty(cookie.getValue()) == false)
//		{
//			return "err@" + Login_VerifyCode();
//		}
//
//		return "无需验证";
//	}

//	public final String Login_VerifyCode() throws Exception {
//		String userNo = this.GetRequestVal("TB_No");
//		return Verify.DrawImage(5, this.toString(), "Login_Error", "VerifyCode", userNo);
//	}
	public final String get_Login_VerifyCode() throws Exception {
		return Verify.DrawImage();
	}
	private boolean IsCheckCode = true;


	public String Login_Submit() throws Exception {
		try
		{
			String gotoSystem = this.GetRequestVal("DDL_System");
			if (DataType.IsNullOrEmpty(gotoSystem) == true)
			{
				gotoSystem = "";
			}

			//是不是中间件.
			String val = this.GetRequestVal("IsZZJ");
			if (DataType.IsNullOrEmpty(val) == true)
			{
				val = "0";
			}
			if (val.equals("1") == true)
			{
				gotoSystem = "CCFlow";
			}
			String userNo = this.GetRequestVal("TB_No");
			if (userNo == null)
			{
				userNo = this.GetRequestVal("TB_UserNo");
			}
			userNo = userNo.trim();
			WebUser.setCurrentUser(userNo);

			//校验验证码
			String VerifyCode = this.GetRequestVal("VerifyCode");
			String VerifyCodeKey = this.GetRequestVal("VerifyCodeKey");
			boolean isVerify= Cache.exeVerifycode(VerifyCodeKey, VerifyCode);
			//清理验证码缓存
			Cache.removeVerifycode(VerifyCodeKey);
            if(!isVerify){
				return "err@验证码错误";
			}



			//判断账号是否锁定
			Long beenLockSecond=Cache.isBeenLock(userNo);
			if (beenLockSecond>0)
			{
				return "err@账号已被锁定"+beenLockSecond+"秒后解锁";
			}

			///#region 先校验用户名也密码.
			String pass = this.GetRequestVal("TB_PW");
			if (pass == null)
			{
				pass = this.GetRequestVal("TB_Pass");
			}

			//String sql11 = "SELECT * FROM Port_Emp";
			//DataTable dt = DBAccess.RunSQLReturnTable(sql11);

			//sql11 = "Delete  FROM Port_Emp where 1=2";
			//DBAccess.RunSQL(sql11);

			Emp emp = new Emp();
			emp.setUserID(userNo);
			//是否存在用户
			boolean isExist = emp.RetrieveFromDBSources() == 0 ? false : true;
			if (isExist == false && DBAccess.IsExitsTableCol("Port_Emp", "NikeName") == true)
			{
				/*如果包含昵称列,就检查昵称是否存在.*/
				Paras ps = new Paras();
				ps.SQL = new StringBuilder("SELECT No FROM Port_Emp WHERE NikeName=")
					.append(SystemConfig.getAppCenterDBVarStr())
					.append("NikeName")
					.toString();
				ps.Add("NikeName", userNo, false);
				String no = DBAccess.RunSQLReturnStringIsNull(ps, null);
				if (DataType.IsNullOrEmpty(no) == false)
				{
					emp.setNo(no);
					if (emp.RetrieveFromDBSources() != 0)
					{
						isExist = true;
					}
				}
			}
			if (isExist == false && DBAccess.IsExitsTableCol("Port_Emp", "Tel") == true)
			{
				/*如果包含Name列,就检查Name是否存在.*/
				Paras ps = new Paras();
				ps.SQL = new StringBuilder("SELECT No FROM Port_Emp WHERE Tel=")
					.append(SystemConfig.getAppCenterDBVarStr())
					.append("Tel")
					.toString();
				ps.Add("Tel", userNo, false);
				String no = DBAccess.RunSQLReturnStringIsNull(ps, null);
				if (DataType.IsNullOrEmpty(no) == false)
				{
					emp.setNo(no);
					if (emp.RetrieveFromDBSources() != 0)
					{
						isExist = true;
					}
				}
			}
			if (isExist == false && DBAccess.IsExitsTableCol("Port_Emp", "Email") == true)
			{
				/*如果包含Name列,就检查Name是否存在.*/
				Paras ps = new Paras();
				ps.SQL = new StringBuilder("SELECT No FROM Port_Emp WHERE Email=")
					.append(SystemConfig.getAppCenterDBVarStr())
					.append("Email")
					.toString();
				ps.Add("Email", userNo, false);
				String no = DBAccess.RunSQLReturnStringIsNull(ps, null);
				if (DataType.IsNullOrEmpty(no) == false)
				{
					emp.setNo(no);
					if (emp.RetrieveFromDBSources() != 0)
					{
						isExist = true;
					}
				}
			}
			if (isExist == false || emp.CheckPass(pass) == false)
			{
				 Cache.handleLoginFail(userNo);
				 return "err@用户名或密码错误.";
			}else{
				Cache.handleLoginSuccess(userNo);
			}

//     		#endregion 先校验用户名也密码.
			if (DataType.IsNullOrEmpty(userNo) == false && userNo.equals("admin"))
			{
				try
				{
					// 执行升级
					bp.wf.Upgrader.UpdataCCFlowVer();
				}
				catch (RuntimeException ex)
				{
					bp.wf.Upgrader.UpdataCCFlowVer();
					String msg = "err@升级失败(ccbpm有自动修复功能,您可以刷新一下系统会自动创建字段,刷新多次扔解决不了问题,请反馈给我们)";
					msg += "@系统信息:" + ex.getMessage();
					return msg;
				}
			}
			String token = "";
            if (bp.wf.Glo.getCCBPMRunModel() == CCBPMRunModel.Single)
            {
                //调用登录方法.
                if (DBAccess.IsExitsTableCol("Port_Emp", "EmpSta") == true)
                {
                    String sql = "SELECT EmpSta FROM Port_Emp WHERE No='" + emp.getNo() + "'";
                    if (DBAccess.RunSQLReturnValInt(sql, 0) == 1)
                    {
                        return "err@该用户已经被禁用.";
                    }
                }
                //设置他的组织，信息.
                HashMap<String, String> ht = new HashMap<>();
                ht.put("No", emp.getUserID());
                ht.put("Name", emp.getName());
                ht.put("FK_Dept", emp.getDeptNo());
                ht.put("FK_DeptName", emp.getDeptText());
                WebUser.setItemValues(ht);
                // 先生成并激活Token，再执行登录，避免Redis里产生多个Token键。
                String oldTok = bp.web.WebUser.getToken();
                token = Dev2Interface.Port_GenerToken("PC");
                try { bp.web.UserContextHolder.setRequestToken(token); } catch (Exception ignore) {}
                // 执行登录，此时 SignInOfGener 会把上下文写入到新 token 对应的键
                Dev2Interface.Port_Login(emp.getUserID());
                // 如启用Redis，清理旧的 WebUser_ 缓存键，避免残留两个或多个Token
                if (SystemConfig.getRedisIsEnable() && DataType.IsNullOrEmpty(oldTok) == false && oldTok.equals(token) == false)
                {
                    try { bp.web.WebUser.getWebUser_Redis().remove("WebUser_" + oldTok); } catch (Exception ignore) {}
                    try { bp.difference.ContextHolderUtils.getRedisson().getBucket(SystemConfig.getRedisCacheKey("WebUser:") + oldTok).delete(); } catch (Exception ignore) {}
                }

                // log
                JSONObject log = new JSONObject();
                log.put("userID", emp.getUserID());
                log.put("deptText", emp.getDeptText());
                bp.sys.base.Glo.WriteUserLog(log.toString(), "用户登录[单组织]");

                // end
                if (gotoSystem.equals("CCFlow") == true)
                {
                    return "url@/WF/AppClassic/Home.htm?Token=" + token + "&UserNo=" + emp.getUserID();
                }
                else
                {
                    return "url@Default.htm?Token=" + token + "&UserNo=" + emp.getUserID();
                }
            }

			//设置他的组织，信息.
			setNo(emp.getUserID()); //登录帐号.
			setName(emp.getName()); // 用户名称.
			setDeptNo(emp.getDeptNo());
			setDeptName(emp.getDeptText());

            // 先生成并激活Token，再执行登录，避免Redis里产生多个Token键。
            String oldTok = bp.web.WebUser.getToken();
            token = Dev2Interface.Port_GenerToken("PC");
            try { bp.web.UserContextHolder.setRequestToken(token); } catch (Exception ignore) {}
            // 执行登录，此时 SignInOfGener 会把上下文写入到新 token 对应的键
            Dev2Interface.Port_Login(emp.getUserID(), emp.getOrgNo());
            // 如启用Redis，清理旧的 WebUser_ 缓存键
            if (SystemConfig.getRedisIsEnable() && DataType.IsNullOrEmpty(oldTok) == false && oldTok.equals(token) == false)
            {
                try { bp.web.WebUser.getWebUser_Redis().remove("WebUser_" + oldTok); } catch (Exception ignore) {}
                try { bp.difference.ContextHolderUtils.getRedisson().getBucket(SystemConfig.getRedisCacheKey("WebUser:") + oldTok).delete(); } catch (Exception ignore) {}
            }
            //HttpContextHelper.RedisUtils.Set("WebUser_" + token, token);
			// log
			JSONObject log = new JSONObject();
			log.put("userID", emp.getUserID());
			log.put("deptText", emp.getDeptText());
			bp.sys.base.Glo.WriteUserLog(log.toString(), "用户登录[单组织]");

			// end
			return "url@Default.htm?Token=" + token + "&UserNo=" + emp.getUserID() + "&OrgNo=" + emp.getOrgNo();
			//return "url@SelectOneOrg.htm?Token=" + token + "&UserNo=" + emp.getUserID() + "&OrgNo=" + emp.getOrgNo();
		}
		catch (RuntimeException ex)
		{
			return "err@" + ex.getMessage();
		}
	}

	/**
	 登录.

	 @return
	*/
	public final String Login_SubmitBak() throws Exception {
		try
		{
			String userNo = this.GetRequestVal("TB_No");
			if (userNo == null)
			{
				userNo = this.GetRequestVal("TB_UserNo");
			}

			userNo = userNo.trim();

			//if (IsCheckCode == true)
			//{
			//    String verifyCode = this.GetRequestVal("VerifyCode");
			//    String atParaStr = DBAccess.RunSQLReturnString("select AtPara from wf_emp where no='" + userNo + "'");

			//    AtPara atPara = new AtPara(atParaStr);

			//    String checkVerifyCode = atPara.GetValStrByKey(this.ToString() + "_VerifyCode");// HttpUtility.UrlDecode(HttpContextHelper.RequestCookieGet(this.ToString() + "_VerifyCode", "CCS"));
			//    String strMd5 = string.IsNullOrEmpty(verifyCode) ? "" : Convert.ToBase64String(MD5.Create().ComputeHash(Encoding.UTF8.GetBytes(verifyCode)));

			//    //String login_Error = atPara.GetValStrByKey(this.ToString() + "_Login_Error"); //HttpContextHelper.RequestCookieGet(this.ToString() + "_Login_Error", "CCS");

			//    //if (string.IsNullOrEmpty(login_Error) == true && string.IsNullOrEmpty(verifyCode) == false)
			//    //    return "err@错误的验证状态.";

			//    if (string.IsNullOrEmpty(checkVerifyCode) == false && checkVerifyCode != strMd5)
			//        return "err@验证码错误.";

			//    var ccsCks = HttpContext.Current.Request.Cookies["CCS");
			//    if (ccsCks != null)
			//    {
			//        ccsCks.Expires = DateTime.Today.AddDays(-1);
			//        HttpContextHelper.Response.Cookies.Add(ccsCks);
			//        HttpContextHelper.Request.Cookies.Remove("CCS");
			//    }
			//}



			String pass = this.GetRequestVal("TB_PW");
			if (pass == null)
			{
				pass = this.GetRequestVal("TB_Pass");
			}

			pass = pass.trim();
			//pass = HttpUtility.UrlDecode(pass,Encoding.UTF8);

			Emp emp = new Emp();
			emp.setUserID(userNo);
			if (emp.RetrieveFromDBSources() == 0)
			{
				if (DBAccess.IsExitsTableCol("Port_Emp", "NikeName") == true)
				{
					/*如果包含昵称列,就检查昵称是否存在.*/
					Paras ps = new Paras();
					ps.SQL = "SELECT No FROM Port_Emp WHERE NikeName=" + SystemConfig.getAppCenterDBVarStr() + "NikeName";
					ps.Add("NikeName", userNo, false);
					String no = DBAccess.RunSQLReturnStringIsNull(ps, null);
					if (no == null)
					{
						return "err@用户名或者密码错误.";
						//HttpContextHelper.AddCookie("CCS", this.ToString() + "_Login_Error", this.ToString() + "_Login_Error");
					}

					emp.setNo(no);
					int i = emp.RetrieveFromDBSources();
					if (i == 0)
					{
						//HttpContextHelper.AddCookie("CCS", this.ToString() + "_Login_Error", this.ToString() + "_Login_Error");
						return "err@用户名或者密码错误.";
					}
				}

				if (DBAccess.IsExitsTableCol("Port_Emp", "Tel") == true)
				{
					/*如果包含Name列,就检查Name是否存在.*/
					Paras ps = new Paras();
					ps.SQL = "SELECT No FROM Port_Emp WHERE Tel=" + SystemConfig.getAppCenterDBVarStr() + "Tel";
					ps.Add("Tel", userNo, false);
					String no = DBAccess.RunSQLReturnStringIsNull(ps, null);
					if (no == null)
					{
						//HttpContextHelper.AddCookie("CCS", this.ToString() + "_Login_Error", this.ToString() + "_Login_Error");
						return "err@用户名或者密码错误.";
					}

					emp.setNo(no);
					int i = emp.RetrieveFromDBSources();
					if (i == 0)
					{
						//HttpContextHelper.AddCookie("CCS", this.ToString() + "_Login_Error", this.ToString() + "_Login_Error");
						return "err@用户名或者密码错误.";
					}
				}
				else
				{
					//HttpContextHelper.AddCookie("CCS", this.ToString() + "_Login_Error", this.ToString() + "_Login_Error");
					return "err@用户名或者密码错误.";
				}
			}

			if (emp.CheckPass(pass) == false)
			{
				//HttpContextHelper.AddCookie("CCS", this.ToString() + "_Login_Error", this.ToString() + "_Login_Error");
				return "err@用户名或者密码错误.";
			}

			//清空登录错误的信息
			String str = DBAccess.RunSQLReturnString("select AtPara from wf_emp where no='" + userNo + "'");

			AtPara ap = new AtPara(str);
			ap.SetVal(this.toString() + "_VerifyCode", "");
			//ap.SetVal(this.ToString() + "_Login_Error", "");
			DBAccess.RunSQL("update wf_emp set atPara='" + ap.GenerAtParaStrs() + "' where no='" + userNo + "'");



			if (DataType.IsNullOrEmpty(userNo) == false && userNo.equals("admin"))
			{
				try
				{
					// 执行升级
					Upgrader.UpdataCCFlowVer();
				}
				catch (RuntimeException ex)
				{
					Upgrader.UpdataCCFlowVer();
					String msg = "err@升级失败(ccbpm有自动修复功能,您可以刷新一下系统会自动创建字段,刷新多次扔解决不了问题,请反馈给我们)";
					msg += "@系统信息:" + ex.getMessage();
					return msg;
				}
			}

			if (bp.wf.Glo.getCCBPMRunModel() == CCBPMRunModel.Single)
			{

				if (DBAccess.IsExitsTableCol("Port_Emp", "EmpSta") == true)
				{
					String sql = "SELECT EmpSta FROM Port_Emp WHERE No='" + emp.getNo() + "'";
					if (DBAccess.RunSQLReturnValInt(sql, 1) == 1)
					{
						return "err@该用户已经被禁用.";
					}
				}
				// 先生成并激活Token，再执行登录。
				String oldTok2 = bp.web.WebUser.getToken();
				String token = Dev2Interface.Port_GenerToken(emp.getNo(),"PC");
				try { bp.web.UserContextHolder.setRequestToken(token); } catch (Exception ignore) {}
				//调用登录方法.
				Dev2Interface.Port_Login(emp.getUserID());
				// 清理旧Redis键
				if (SystemConfig.getRedisIsEnable() && DataType.IsNullOrEmpty(oldTok2) == false && oldTok2.equals(token) == false)
				{
					try { bp.web.WebUser.getWebUser_Redis().remove("WebUser_" + oldTok2); } catch (Exception ignore) {}
					try { bp.difference.ContextHolderUtils.getRedisson().getBucket(SystemConfig.getRedisCacheKey("WebUser:") + oldTok2).delete(); } catch (Exception ignore) {}
				}
				return "url@Default.htm?Token=" + token + "&UserNo=" + emp.getUserID();
			}

			//获得当前管理员管理的组织数量.
			OrgAdminers adminers = null;

			//查询他管理多少组织.
			adminers = new OrgAdminers();
			adminers.Retrieve(OrgAdminerAttr.FK_Emp, emp.getUserID(), null);
			if (adminers.size() == 0)
			{
				Orgs orgs = new Orgs();
				int i = orgs.Retrieve("Adminer", this.GetRequestVal("TB_No"), null);
				if (i == 0)
				{
					// 先生成并激活Token，再执行登录。
					String oldTok3 = bp.web.WebUser.getToken();
					String token = Dev2Interface.Port_GenerToken(emp.getNo(),"PC");
					try { bp.web.UserContextHolder.setRequestToken(token); } catch (Exception ignore) {}
					//调用登录方法.
					Dev2Interface.Port_Login(emp.getUserID(), emp.getOrgNo());
					// 清理旧Redis键
					if (SystemConfig.getRedisIsEnable() && DataType.IsNullOrEmpty(oldTok3) == false && oldTok3.equals(token) == false)
					{
						try { bp.web.WebUser.getWebUser_Redis().remove("WebUser_" + oldTok3); } catch (Exception ignore) {}
						try { bp.difference.ContextHolderUtils.getRedisson().getBucket(SystemConfig.getRedisCacheKey("WebUser:") + oldTok3).delete(); } catch (Exception ignore) {}
					}
					return "url@Default.htm?Token=" + token + "&UserNo=" + emp.getUserID() + "&OrgNo=" + emp.getOrgNo();
				}

				for (Org org : orgs.ToJavaList())
				{
					OrgAdminer oa = new OrgAdminer();
					oa.setEmpNo(WebUser.getNo());
					oa.setOrgNo(org.getNo());
					oa.Save();
				}
				adminers.Retrieve(OrgAdminerAttr.FK_Emp, emp.getUserID(), null);
			}

			//设置他的组织，信息.
			setNo(emp.getUserID()); //登录帐号.
			setDeptNo(emp.getDeptNo());
			setDeptName(emp.getDeptText());

			// 先生成并激活Token，再执行登录。
			String oldTok4 = bp.web.WebUser.getToken();
			String token = Dev2Interface.Port_GenerToken(emp.getNo(),"PC");
			try { bp.web.UserContextHolder.setRequestToken(token); } catch (Exception ignore) {}
			Dev2Interface.Port_Login(emp.getUserID(), emp.getOrgNo());
			// 清理旧Redis键
			if (SystemConfig.getRedisIsEnable() && DataType.IsNullOrEmpty(oldTok4) == false && oldTok4.equals(token) == false)
			{
				try { bp.web.WebUser.getWebUser_Redis().remove("WebUser_" + oldTok4); } catch (Exception ignore) {}
				try { bp.difference.ContextHolderUtils.getRedisson().getBucket(SystemConfig.getRedisCacheKey("WebUser:") + oldTok4).delete(); } catch (Exception ignore) {}
			}



			//判断是否是多个组织的情况.
			if (adminers.size() == 1)
			{
				return "url@Default.htm?Token=" + token + "&UserNo=" + emp.getUserID() + "&OrgNo=" + emp.getOrgNo();
			}

			//return "url@Default.htm?Token=" + token + "&UserNo=" + emp.getUserID() + "&OrgNo=" + emp.getOrgNo();


			return "url@SelectOneOrg.htm?Token=" + token + "&UserNo=" + emp.getUserID() + "&OrgNo=" + emp.getOrgNo();
		}
		catch (RuntimeException ex)
		{
			return "err@" + ex.getMessage();
		}
	}
	public final String Login_SubmitVue3() throws Exception {
		this.IsCheckCode = false;
		return Login_Submit();
	}
	private boolean CheckIsDBInstall()
	{
		//检查数据库连接.
		try
		{
			bp.da.Log.DefaultLogWriteLine(LogType.Info, "数据库类型："+ SystemConfig.getAppCenterDBType());
			bp.da.Log.DefaultLogWriteLine(LogType.Info, "数据库连接："+ SystemConfig.getAppCenterDSN());
			DBAccess.TestIsConnection();


			//检查是否缺少Port_Emp 表，如果没有就是没有安装.
			if (DBAccess.IsExitsObject("Port_Emp") == false && DBAccess.IsExitsObject("WF_Flow") == false)
			{
				return true;
			}

			//如果没有流程表，就执行安装.
			if (DBAccess.IsExitsObject("WF_Flow") == false)
			{
				return true;
			}
		}
		catch (Exception ex)
		{
			throw new RuntimeException("err@异常信息:" + ex.getMessage());
		}
		return false;
	}


		///#region Frm.htm 表单.
	/**
	 表单树.

	 @return
	*/
	public final String Frms_InitSort() throws Exception {

		//获得数量.
		String sqlWhere = "";
		String sql = "";
		//集团模式且一个部门下维护一套角色体系
		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.GroupInc)
		{
			//如果当前管理员登录的部门是主部门
			Paras ps = new Paras();
			Emp emp = new Emp(WebUser.getNo());
			DataTable dt = null;
			if (!emp.getDeptNo().equals(WebUser.getDeptNo()))
			{
				sql = "SELECT No,Name,ParentNo From Sys_FormTree WHERE No='" + WebUser.getDeptNo() + "' Order By Idx";
				dt = DBAccess.RunSQLReturnTable(sql);
				if (dt.Rows.size() == 0)
				{
					//根据这个部门编号生成一个流程类别
					SysFormTree formTree = new SysFormTree();
					formTree.setNo(WebUser.getDeptNo());
					formTree.setParentNo(WebUser.getOrgNo());
					formTree.setName(getDeptName());
					formTree.setOrgNo(WebUser.getOrgNo());
					formTree.DirectInsert();
				}
			}
			sql = "SELECT No,Name,ParentNo From Sys_FormTree WHERE OrgNo='" + WebUser.getOrgNo() + "'  Order By Idx ";
			//if (WebUser.getNo().equals("admin") == true)
			//   sql = "SELECT No,Name,ParentNo From Sys_FormTree Order By Idx";
			ps.SQL = sql;
			dt = DBAccess.RunSQLReturnTable(ps);
			return Json.ToJson(dt);
		}
		if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
		{
			sqlWhere = "   OrgNo='" + WebUser.getOrgNo() + "' AND No!='" + WebUser.getOrgNo() + "'";
			if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.GroupInc && SystemConfig.getGroupStationModel() == 2)
			{
				bp.wf.port.admingroup.Org org = new bp.wf.port.admingroup.Org(WebUser.getOrgNo());
				if (!WebUser.getNo().equals(org.getAdminer()))
				{
					sqlWhere += " AND No IN(SELECT FrmTreeNo From Port_OrgAdminerFrmTree Where OrgNo='" + WebUser.getOrgNo() + "' AND FK_Emp='" + WebUser.getNo() + "')";
				}
			}
		}
		else
		{
			sqlWhere = "   No!='100' ";
		}


		//求内容.
		sql = "SELECT No as \"No\",Name as \"Name\" FROM Sys_FormTree WHERE  " + sqlWhere + " ORDER BY Idx ";
		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
		{
			GloVar gloVar = new GloVar();
			gloVar.setNo(WebUser.getDeptNo() + "_" + WebUser.getNo() + "_Adminer");
			if (gloVar.RetrieveFromDBSources() != 0)
			{
				sql = "SELECT No as \"No\",Name as \"Name\" FROM Sys_FormTree WHERE  No='" + WebUser.getDeptNo() + "' OR ParentNo='" + WebUser.getDeptNo() + "' ORDER BY Idx ";

			}
		}
		DataTable dtSort = DBAccess.RunSQLReturnTable(sql);
		if (SystemConfig.getAppCenterDBFieldCaseModel() != FieldCaseModel.None)
		{
			dtSort.Columns.get(0).ColumnName = "No";
			dtSort.Columns.get(1).ColumnName = "Name";
			//dtSort.Columns.get(2).ColumnName = "WFSta2";
			//dtSort.Columns.get(3).ColumnName = "WFSta3";
			//dtSort.Columns.get(4).ColumnName = "WFSta5";
		}
		return Json.ToJson(dtSort);
	}
	/**
	 表单

	 @return
	*/
	public final String Frms_Init() throws Exception {
		//获得流程实例的数量.
		String sqlWhere = "";
		String sql = "";
		if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
		{
			sqlWhere = " AND OrgNo='" + WebUser.getOrgNo() + "'";
		}


		//求流程内容.
		sql = "SELECT No as \"No\",Name as \"Name\",FrmType,FK_FormTree,PTable,DBSrc,Icon,EntityType,Ver FROM Sys_MapData WHERE 1=1 " + sqlWhere + " ORDER BY Idx ";
		DataTable dtFlow = null;
		try
		{
			dtFlow = DBAccess.RunSQLReturnTable(sql);
		}
		catch (RuntimeException ex)
		{
			MapData md = new MapData();
			md.CheckPhysicsTable();
			dtFlow = DBAccess.RunSQLReturnTable(sql);
		}

		if (SystemConfig.getAppCenterDBFieldCaseModel() != FieldCaseModel.None)
		{
			dtFlow.Columns.get(0).ColumnName = "No";
			dtFlow.Columns.get(1).ColumnName = "Name";
			dtFlow.Columns.get(2).ColumnName = "FrmType";
			dtFlow.Columns.get(3).ColumnName = "FK_FormTree";
			dtFlow.Columns.get(4).ColumnName = "PTable";
			dtFlow.Columns.get(5).ColumnName = "DBSrc";
			dtFlow.Columns.get(6).ColumnName = "Icon";
			dtFlow.Columns.get(7).ColumnName = "EntityType";
			dtFlow.Columns.get(8).ColumnName = "Ver";
			//dtFlow.Columns.get(2).ColumnName = "WorkModel";
			//dtFlow.Columns.get(3).ColumnName = "AtPara";
			//dtFlow.Columns.get(4).ColumnName = "FK_FlowSort";
			//dtFlow.Columns.get(5).ColumnName = "WFSta2";
			//dtFlow.Columns.get(6).ColumnName = "WFSta3";
			//dtFlow.Columns.get(7).ColumnName = "WFSta5";
		}
		return Json.ToJson(dtFlow);
	}
	/**
	 流程移动.

	 @return
	*/
	public final String Frms_Move()
	{
		String sortNo = this.GetRequestVal("SortNo");
		String[] flowNos = this.GetRequestVal("EnNos").split("[,]", -1);
		for (int i = 0; i < flowNos.length; i++)
		{
			String flowNo = flowNos[i];

			String sql = "UPDATE Sys_MapData SET FK_FormTree ='" + sortNo + "',Idx=" + i + " WHERE No='" + flowNo + "'";
			DBAccess.RunSQL(sql);
		}
		return "表单顺序移动成功..";
	}
	public final String Frms_MoveSort() throws Exception {
		String[] ens = this.GetRequestVal("SortNos").split("[,]", -1);

		SysFormTree ft = new SysFormTree();

		String table = ft.getEnMap().getPhysicsTable();

		for (int i = 0; i < ens.length; i++)
		{
			String en = ens[i];

			String sql = "UPDATE " + table + " SET Idx=" + i + " WHERE No='" + en + "'";
			DBAccess.RunSQL(sql);
		}
		return "目录移动成功..";
	}


		///#endregion Frm.htm 表单.


		///#region 流程树.
	/**
	 初始化

	 @return
	*/
	public final String FlowTree_InitSort()
	{
		//   if (SystemConfig.getCCBPMRunModel()==)
		return "";
	}

		///#endregion 流程树.



		///#region Flows.htm 流程.
	public final String Flows_Init()
	{
		//获得流程实例的数量.
		String sqlWhere = "";
		String sql = "";
		if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
		{
			sqlWhere = " AND OrgNo='" + WebUser.getOrgNo() + "'";
		}

		//求流程数量.
		sql = "SELECT FK_Flow,WFState, COUNT(*) AS Num FROM WF_GenerWorkFlow WHERE 1=1 " + sqlWhere + " GROUP BY FK_Flow, WFState ";
		DataTable dt = DBAccess.RunSQLReturnTable(sql);

		//求流程内容.
		sql = "SELECT No as \"No\",Name as \"Name\",WorkModel, FK_FlowSort, 0 as WFSta2, 0 as WFSta3, 0 as WFSta5, Ver FROM WF_Flow WHERE 1=1 " + sqlWhere + " ORDER BY Idx ";
		DataTable dtFlow = DBAccess.RunSQLReturnTable(sql);
		if (SystemConfig.getAppCenterDBFieldCaseModel() != FieldCaseModel.None)
		{
			dtFlow.Columns.get(0).ColumnName = "No";
			dtFlow.Columns.get(1).ColumnName = "Name";
			dtFlow.Columns.get(2).ColumnName = "WorkModel";
			//dtFlow.Columns.get(3).ColumnName = "AtPara";
			dtFlow.Columns.get(3).ColumnName = "FK_FlowSort";
			dtFlow.Columns.get(4).ColumnName = "WFSta2";
			dtFlow.Columns.get(5).ColumnName = "WFSta3";
			dtFlow.Columns.get(6).ColumnName = "WFSta5";
			dtFlow.Columns.get(7).ColumnName = "Ver";
		}

		// 给状态赋值.
		for (DataRow dr : dtFlow.Rows)
		{
			String flowNo = dr.getValue(0) instanceof String ? (String)dr.getValue(0) : null;
			for (DataRow mydr : dt.Rows)
			{
				String fk_flow = mydr.getValue(0).toString();
				if (fk_flow.equals(flowNo) == false)
				{
					continue;
				}

				int wfstate = Integer.parseInt(mydr.getValue(1).toString());
				int Num = Integer.parseInt(mydr.getValue(2).toString());
				if (wfstate == 2)
				{
					dr.setValue("WFSta2", Num);
				}
				if (wfstate == 3)
				{
					dr.setValue("WFSta3", Num);
				}
				if (wfstate == 5)
				{
					dr.setValue("WFSta5", Num);
				}
				break;
			}
		}
		return Json.ToJson(dtFlow);
	}
	/**
	 流程移动.

	 @return
	*/
	public final String Flows_Move()
	{
		String sourceSortNo = this.GetRequestVal("SourceSortNo");
		String sourceFlowNos = this.GetRequestVal("SourceFlowNos");
		String toSortNo = this.GetRequestVal("ToSortNo");
		String toFlowNos = this.GetRequestVal("ToFlowNos");
		String[] flowNos = sourceFlowNos.split("[,]", -1);
		for (int i = 0; i < flowNos.length; i++)
		{
			String flowNo = flowNos[i];

			String sql = "UPDATE WF_Flow SET FK_FlowSort ='" + sourceSortNo + "',Idx=" + i + " WHERE No='" + flowNo + "'";
			DBAccess.RunSQL(sql);
		}
		//如果是在同一个流程类别中拖动流程顺序
		if (sourceSortNo.equals(toSortNo) == true)
		{
			return "流程顺序移动成功..";
		}
		flowNos = toFlowNos.split("[,]", -1);
		for (int i = 0; i < flowNos.length; i++)
		{
			String flowNo = flowNos[i];

			String sql = "UPDATE WF_Flow SET FK_FlowSort ='" + toSortNo + "',Idx=" + i + " WHERE No='" + flowNo + "'";
			DBAccess.RunSQL(sql);
		}
		return "流程顺序移动成功..";
	}
	public final String Flows_MoveSort()
	{
		String[] ens = this.GetRequestVal("SortNos").split("[,]", -1);
		for (int i = 0; i < ens.length; i++)
		{
			String en = ens[i];

			String sql = "UPDATE WF_FlowSort SET Idx=" + i + " WHERE No='" + en + "'";
			DBAccess.RunSQL(sql);
		}
		return "目录移动成功..";
	}

		///#endregion 流程.


		///#region 消息.

	/**
	 消息初始化

	 @return
	*/
	public final String Message_Init() throws Exception {
		//获得消息.
        String msgType = this.GetRequestVal("MsgType");  //@hongyan. 下面的sql
        Paras ps = new Paras();
        String dbstr = SystemConfig.getAppCenterDBVarStr();
		String empJoinKey = "B.No";
		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
			empJoinKey = "B.UserID";

        if (DataType.IsNullOrEmpty(msgType) == true || msgType.equals("Info") == true) {
            ps.SQL = "SELECT A.MyPK, A.EmailTitle,A.EmailDoc,A.EmailSta, A.RDT,A.Sender,B.Name AS SenderName, A.AtPara,A.MsgType,A.IsRead,B.Name,A.WorkID,A.SendTo FROM Sys_SMS A, Port_Emp B WHERE A.SendTo=" + dbstr + "SendTo AND A.Sender = " + empJoinKey + " ORDER BY A.IsRead ";
        } else {
            ps.SQL = "SELECT A.MyPK, A.EmailTitle,A.EmailDoc,A.EmailSta, A.RDT,A.Sender,B.Name AS SenderName, A.AtPara,A.MsgType,A.IsRead,B.Name,A.WorkID,A.SendTo FROM Sys_SMS A, Port_Emp B WHERE A.SendTo=" + dbstr + "SendTo AND A.MsgType=" + dbstr + "MsgType  AND A.Sender = " + empJoinKey + " ORDER BY A.IsRead ";
            ps.Add("MsgType", msgType);
        }

        ps.Add("SendTo", WebUser.getNo());

        DataTable infos = DBAccess.RunSQLReturnTable(ps);
		infos.TableName = "Messages";
		if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.Lowercase) {
			infos.Columns.get("mypk").ColumnName = "MyPK";
			infos.Columns.get("emailTitle").ColumnName = "EmailTitle";
			infos.Columns.get("emaildoc").ColumnName = "EmailDoc";
			infos.Columns.get("emailsta").ColumnName = "EmailSta";
			infos.Columns.get("rdt").ColumnName = "RDT";
			infos.Columns.get("sender").ColumnName = "Sender";
			infos.Columns.get("sendername").ColumnName = "SenderName";
			infos.Columns.get("atpara").ColumnName = "AtPara";
			infos.Columns.get("msgtype").ColumnName = "MsgType";
			infos.Columns.get("isread").ColumnName = "IsRead";
			infos.Columns.get("name").ColumnName = "Name";
			infos.Columns.get("workid").ColumnName = "WorkID";
			infos.Columns.get("sendto").ColumnName = "SendTo";
		}
		// 更新
		if (SystemConfig.getAppCenterDBFieldCaseModel()  == FieldCaseModel.UpperCase)
		{
			infos.Columns.get("MYPK").ColumnName = "MyPK";
			infos.Columns.get("EMAILTITLE").ColumnName = "EmailTitle";
			infos.Columns.get("EMAILDOC").ColumnName = "EmailDoc";
			infos.Columns.get("EMAILSTA").ColumnName = "EmailSta";
			infos.Columns.get("RDT").ColumnName = "RDT";
			infos.Columns.get("SENDER").ColumnName = "Sender";
			infos.Columns.get("SENDERNAME").ColumnName = "SenderName";
			infos.Columns.get("ATPARA").ColumnName = "AtPara";
			infos.Columns.get("MSGTYPE").ColumnName = "MsgType";
			infos.Columns.get("ISREAD").ColumnName = "IsRead";
			infos.Columns.get("NAME").ColumnName = "Name";
			infos.Columns.get("WORKID").ColumnName = "WorkID";
			infos.Columns.get("SENDTO").ColumnName = "SendTo";
		}
		//返回信息.
		return Json.ToJson(infos);
	}

	/**
	 * 拉取当前用户待提醒的站内信
	 */
	public final String Message_PullUserAlerts() throws Exception {
		Paras ps = new Paras();
		String dbstr = SystemConfig.getAppCenterDBVarStr();
		String gt = ">";
		String le = "<=";
		String sqlEmpty = new String(new char[] { '\'', '\'' });
		String sqlPullAlerts = "SELECT A.MyPK,A.EmailTitle,A.EmailDoc,A.AlertModel,A.AlertPlacement,A.AlertIsSound,A.AlertSpace,A.AlertTimes,A.AlertState,A.AlertLastTime,A.AlertSDT,A.IsRead,A.RDT,A.WorkID,A.MsgType,A.AtPara,A.MsgFlag FROM Sys_SMS A WHERE A.SendTo=" + dbstr + "SendTo AND A.IsRead=0 AND A.AlertModel" + gt + "0 AND A.AlertState=0 AND (A.AlertModel=4 OR A.AlertModel" + gt + "A.AlertTimes) AND (A.AlertSDT IS NULL OR A.AlertSDT=" + sqlEmpty + " OR A.AlertSDT" + le + dbstr + "NowDT) ORDER BY A.AlertSDT,A.RDT";
		ps.SQL = sqlPullAlerts;
		ps.Add("SendTo", WebUser.getNo());
		ps.Add("NowDT", DataType.getCurrentDateTime());
		DataTable dt;
		try {
			dt = DBAccess.RunSQLReturnTable(ps);
		} catch (Exception ex) {
			// 兼容升级场景：字段不存在时先检查并修复物理表，再重试一次查询.
			SMS sms = new SMS();
			sms.CheckPhysicsTable();
			dt = DBAccess.RunSQLReturnTable(ps);
		}
		dt.TableName = "Alerts";

		if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.Lowercase) {
			dt.Columns.get("mypk").ColumnName = "MyPK";
			dt.Columns.get("emailtitle").ColumnName = "EmailTitle";
			dt.Columns.get("emaildoc").ColumnName = "EmailDoc";
			dt.Columns.get("alertmodel").ColumnName = "AlertModel";
			dt.Columns.get("alertplacement").ColumnName = "AlertPlacement";
			dt.Columns.get("alertissound").ColumnName = "AlertIsSound";
			dt.Columns.get("alertspace").ColumnName = "AlertSpace";
			dt.Columns.get("alerttimes").ColumnName = "AlertTimes";
			dt.Columns.get("alertstate").ColumnName = "AlertState";
			dt.Columns.get("alertlasttime").ColumnName = "AlertLastTime";
			dt.Columns.get("alertsdt").ColumnName = "AlertSDT";
			dt.Columns.get("isread").ColumnName = "IsRead";
			dt.Columns.get("rdt").ColumnName = "RDT";
			dt.Columns.get("workid").ColumnName = "WorkID";
			dt.Columns.get("msgtype").ColumnName = "MsgType";
			dt.Columns.get("atpara").ColumnName = "AtPara";
			dt.Columns.get("msgflag").ColumnName = "MsgFlag";
		}
		if (SystemConfig.getAppCenterDBFieldCaseModel() == FieldCaseModel.UpperCase) {
			dt.Columns.get("MYPK").ColumnName = "MyPK";
			dt.Columns.get("EMAILTITLE").ColumnName = "EmailTitle";
			dt.Columns.get("EMAILDOC").ColumnName = "EmailDoc";
			dt.Columns.get("ALERTMODEL").ColumnName = "AlertModel";
			dt.Columns.get("ALERTPLACEMENT").ColumnName = "AlertPlacement";
			dt.Columns.get("ALERTISSOUND").ColumnName = "AlertIsSound";
			dt.Columns.get("ALERTSPACE").ColumnName = "AlertSpace";
			dt.Columns.get("ALERTTIMES").ColumnName = "AlertTimes";
			dt.Columns.get("ALERTSTATE").ColumnName = "AlertState";
			dt.Columns.get("ALERTLASTTIME").ColumnName = "AlertLastTime";
			dt.Columns.get("ALERTSDT").ColumnName = "AlertSDT";
			dt.Columns.get("ISREAD").ColumnName = "IsRead";
			dt.Columns.get("RDT").ColumnName = "RDT";
			dt.Columns.get("WORKID").ColumnName = "WorkID";
			dt.Columns.get("MSGTYPE").ColumnName = "MsgType";
			dt.Columns.get("ATPARA").ColumnName = "AtPara";
			dt.Columns.get("MSGFLAG").ColumnName = "MsgFlag";
		}
		return Json.ToJson(dt);
	}

	/**
	 * 确认一条提醒已展示，推进提醒状态
	 */
	public final String Message_AckAlert() throws Exception {
		String myPK = this.GetRequestVal("MyPK");
		if (DataType.IsNullOrEmpty(myPK))
			myPK = this.getMyPK();
		if (DataType.IsNullOrEmpty(myPK))
			return "err@参数MyPK不能为空";

		SMS sms = new SMS();
		sms.setMyPK(myPK);
		if (sms.RetrieveFromDBSources() == 0)
			return "err@消息不存在";
		if (sms.getSendToEmpNo().equals(WebUser.getNo()) == false)
			return "err@无权操作该消息";
		if (sms.getItIsRead() == 1)
			return "ok@消息已读";

		String now = DataType.getCurrentDateTime();
		int model = sms.getAlertModel();
		int space = sms.getAlertSpace() <= 0 ? 30 : sms.getAlertSpace();
		int times = sms.getAlertTimes() + 1;

		sms.setAlertState(1);
		sms.setAlertTimes(times);
		sms.setAlertLastTime(now);
		sms.setItIsAlert(1);

		boolean shouldContinue = false;
		if (model == 4)
			shouldContinue = true;
		if (model > 0 && model < 4 && times < model)
			shouldContinue = true;

		if (shouldContinue) {
			Date next = Glo.AddMinutes(now, space);
			sms.setAlertSDT(DataType.dateToStr(next, DataType.getSysDateTimeFormat()));
			sms.setAlertState(0);
		} else {
			sms.setAlertSDT("");
		}
		sms.Update();
		return "ok";
	}

		///#endregion 消息.

		///#region 通知公告.

	/**
	 消息初始化

	 @return
	*/
	public final String Info_Init() throws Exception {

		//获得消息.
		String sql = "SELECT No, Name,Docs,InfoPRI, InfoSta,RecName, RelerName,RelDeptName,RDT FROM OA_Info WHERE InfoSta=0 ORDER BY RDT ";
		DataTable infos = DBAccess.RunSQLReturnTable(sql);
		infos.TableName = "Infos";

		DataSet ds = new DataSet();
		ds.Tables.add(infos);


		//返回信息.
		return Json.ToJson(ds);
	}

		///#endregion 通知公告



		///#region   加载菜单 .

	/**
	 获得菜单:权限.

	 @return
	*/
	public final String Default_Init_GroupInc_Menums() throws Exception {
		//#region 0.权限准备.
		//系统.
		MySystems systems = new MySystems();
		systems.Retrieve("OrgNo", WebUser.getOrgNo(), "Idx");

		//模块.
		Modules modules = new Modules();
		modules.RetrieveAll("Idx");

		//菜单.
		Menus menus = new Menus();
		menus.RetrieveAll("Idx");

		//定义容器
		MySystems systemsCopy = new MySystems();
		Modules modulesCopy = new Modules();
		Menus menusCopy = new Menus();

		//权限中心.
		PowerCenters pcs = new PowerCenters();
		pcs.RetrieveIn("CtrlObj", "'System','Module','Menu'");

		//求出来当前登录人员的身份信息.
		String mydepts = "," + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ","; //我的角色.

		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
 		//#endregion 0.权限准备.

		//#region 1.处理本组织:系统..
		//首先解决系统的权限.
		String ids = "";//求本组织的数据.
		for (MySystem item : systems.ToJavaList())
		{
			//如果被禁用了.
			if (item.getItIsEnable() == false)
				continue;

			//找到关于系统的控制权限集合.
			bp.en.Entities tempVar = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, item.getNo());
			PowerCenters mypcs = tempVar instanceof PowerCenters ? (PowerCenters)tempVar : null;
			//如果没有权限控制的描述，就默认有权限.
			if (mypcs == null)
			{
				systemsCopy.AddEntity(item);
				continue;
			}

			//控制遍历权限.
			for (PowerCenter pc : mypcs.ToJavaList())
			{
				if (pc.getCtrlModel().equals("AnyOrgs") == true || pc.getCtrlModel().equals("Anyone") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}

				if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				ids = "," + pc.getIDs() + ",";
				if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}

				//是否包含部门？
				if (pc.getCtrlModel().equals("Depts") == true && DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}

				//是否包含角色？
				if (pc.getCtrlModel().equals("Stations") == true && DataType.IsHaveIt(pc.getIDs(), mystas) == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}

				//SQL？
				if (pc.getCtrlModel().equals("SQL") == true)
				{
					String sql = bp.wf.Glo.DealExp(pc.getIDs(), null, "");
					if (DBAccess.RunSQLReturnValFloat(sql) > 0)
					{
						systemsCopy.AddEntity(item);
					}
					break;
				}

				//指定的部门s
				if (pc.getCtrlModel().equals("SpecOrgDepts") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
			}
		}
 		//#endregion 1.处理本组织的数据.
		//#region 2.处理共享组织:系统.
		MySystems systemOrgs = new MySystems();
		systemOrgs.Retrieve("ShareOrgSln", 1, "Idx");
		for (MySystem systemOrg : systemOrgs.ToJavaList())
		{
			if (systemOrg.getOrgNo().equals(WebUser.getOrgNo()))
			{
				continue; //排除自己的组织.
			}

			//按照权限处理.
			for (PowerCenter pc : pcs.ToJavaList())
			{
				if (pc.getCtrlPKVal().equals(systemOrg.getNo()) == false)
				{
					continue;
				}

				//管理员+二级管理员..
				if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
				if (pc.getCtrlModel().equals("AdminerAndAmin2") == true && getIsAdmin() == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//任何组织,任何人.
				if (pc.getCtrlModel().equals("AnyOrgs") == true || pc.getCtrlModel().equals("AnyOne") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
				ids = "," + pc.getIDs() + ",";
				if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//是否包含部门？
				if (pc.getCtrlModel().equals("Depts") == true && DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//是否包含角色？
				if (pc.getCtrlModel().equals("Stations") == true && DataType.IsHaveIt(pc.getIDs(), mystas) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//SQL？
				if (pc.getCtrlModel().equals("SQL") == true)
				{
					String sql = bp.wf.Glo.DealExp(pc.getIDs(), null, "");
					if (DBAccess.RunSQLReturnValFloat(sql) > 0)
					{
						systemsCopy.AddEntity(systemOrg);
					}
					break;
				}
				//指定组织.
				ids = "," + pc.getIDs() + ",";
				if (pc.getCtrlModel().equals("SpecOrgs") == true && ids.contains("," + WebUser.getOrgNo() + ",") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//指定的部门s
				if (pc.getCtrlModel().equals("SpecOrgDepts") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
				//是否包含角色？
				if (pc.getCtrlModel().equals("SpecOrgStations") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mystas) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
			}
		}
		///#endregion  2.处理共享组织的数据.

		//#region 3.根据系统求出模块权限.
		for (MySystem item : systemsCopy.ToJavaList())
		{
			for (Module module : modules.ToJavaList())
			{
				//如果被禁用了.
				if (module.getItIsEnable() == false)
				{
					continue;
				}

				if (module.getSystemNo().equals(item.getNo()) == false)
				{
					continue;
				}

				//找到关于系统的控制权限集合.
				bp.en.Entities tempVar2 = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, module.getNo());
				PowerCenters mypcs = tempVar2 instanceof PowerCenters ? (PowerCenters)tempVar2 : null;
				//如果没有权限控制的描述，就默认有权限.
				if (mypcs == null)
				{
					modulesCopy.AddEntity(module);
					continue;
				}

				//控制遍历权限.
				for (PowerCenter pc : mypcs.ToJavaList())
				{
					if (pc.getCtrlPKVal().equals(module.getNo()) == false)
						continue;

					//任何组织、任何人
					if (pc.getCtrlModel().equals("AnyOrgs") == true || pc.getCtrlModel().equals("Anyone") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
					if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					//是否包含部门？
					if (pc.getCtrlModel().equals("Depts") == true && this.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					//是否包含角色？
					if (pc.getCtrlModel().equals("Stations") == true && this.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
					if (pc.getCtrlModel().equals("SQL") == true)
					{
						String sql = bp.wf.Glo.DealExp(pc.getIDs(), null, "");
						if (DBAccess.RunSQLReturnValFloat(sql) > 0)
						{
							modulesCopy.AddEntity(module);
						}
						break;
					}

					//指定组织.
					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("SpecOrgs") == true && ids.contains("," + WebUser.getOrgNo() + ",") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					//指定的部门s
					if (pc.getCtrlModel().equals("SpecOrgDepts") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
					//是否包含角色？
					if (pc.getCtrlModel().equals("SpecOrgStations") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
				}
			}
		}
		 //#endregion  3. 根据系统求出模块权限.

        // #region 4.求出菜单权限.
		for (Module item : modulesCopy.ToJavaList())
		{
			for (Menu menu : menus.ToJavaList())
			{
				//如果被禁用了.
				if (menu.getItIsEnable() == false)
				{
					continue;
				}

//				if (menu.getModuleNo().equals(item.getNo()) == false)
//				{
//					continue;
//				}

				//找到关于系统的控制权限集合.
				bp.en.Entities tempVar3 = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, menu.getNo());
				PowerCenters mypcs = tempVar3 instanceof PowerCenters ? (PowerCenters)tempVar3 : null;
				//如果没有权限控制的描述，就默认有权限.
				if (mypcs == null)
				{
					menusCopy.AddEntity(menu);
					continue;
				}

				//控制遍历权限.
				for (PowerCenter pc : mypcs.ToJavaList())
				{
					if (pc.getCtrlModel().equals("AnyOrgs") == true || pc.getCtrlModel().equals("Anyone") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}
					if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//是否包含部门？
					if (pc.getCtrlModel().equals("Depts") == true && this.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//是否包含角色？
					if (pc.getCtrlModel().equals("Stations") == true && this.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//按照SQL语句
					if (pc.getCtrlModel().equals("SQL") == true)
					{
						String sql = pc.getIDs();
						if (DataType.IsNullOrEmpty(sql) == true)
						{
							menusCopy.AddEntity(menu);
							break;
						}
						sql = bp.wf.Glo.DealExp(sql, null);
						if (DBAccess.RunSQLReturnValInt(sql, 0) > 0)
						{
							menusCopy.AddEntity(menu);
							break;
						}
					}
				}
			}
		}
		//#endregion 4.求出菜单权限.
		//#region 5. 组装数据.
		DataSet ds = new DataSet();
		DataTable dtSystem = systemsCopy.ToDataTableField("System");
		dtSystem.Columns.Add("IsOpen");

		//给第1个系统，第1个模块设置打开状态.
		DataTable dtModule = modulesCopy.ToDataTableField("Module");
		dtModule.Columns.Add("IsOpen");
		if (dtSystem.Rows.size() > 0)
		{
			dtSystem.Rows.get(0).setValue("IsOpen","true");
			String systemNo = dtSystem.Rows.get(0).getValue("No").toString();
			for (DataRow dr : dtModule.Rows)
			{
				if (dr.getValue("SystemNo").toString().equals(systemNo) == false)
				{
					continue;
				}

				dr.setValue("IsOpen", "true");
				break;
			}
		}

		ds.Tables.add(dtSystem);
		ds.Tables.add(dtModule);

		DataTable dtMenu = menusCopy.ToDataTableField("Menu");
		dtMenu.Columns.get("UrlExt").ColumnName = "Url";
		ds.Tables.add(dtMenu);

		String pkval = WebUser.getNo() + "_Menus";
		String json = bp.tools.Json.ToJson(ds);
		DBAccess.SaveBigTextToDB(json, "Sys_UserRegedit", "MyPK", pkval, "BigDocs");
		try
		{
			DBAccess.RunSQL("UPDATE Sys_UserRegedit SET FK_Emp='" + WebUser.getNo() + "', CfgKey='Menus',OrgNo='" + WebUser.getOrgNo() + "' WHERE MyPK='" + pkval + "'");
		}
		catch(Exception ex)
		{
			UserRegedit ur = new UserRegedit();
			ur.CheckPhysicsTable();
		}
		//endregion 5. 组装数据.
		return json;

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
	public final String Default_LogOut() throws Exception {
		threadPoolTaskExecutor.submit(() -> {
            try {
                UserLog en = new UserLog();
                en.setLogFlag("退出");
                en.Save();
            } catch (Exception e) {
                Log.DebugWriteError("err@操作信息错误");
            }
            return true;
        });
		String orgNo = WebUser.getOrgNo();
		setOrgName("");//退出登录时，清理组织名称
		setOrgNo("");//退出登录时，清理组织名称
		logout();

		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
		{
			return "/Portal/SaaS/Login.htm?OrgNo=" + orgNo;
		}

		return "./Login.htm?DoType=Logout&SystemNo=CCFast";
	}

	/**
	 * 门户信息
	 * @return
	 * @throws Exception
	 */
	public String SystemPortal_GenerPages() throws Exception {
		MySystems systems = new MySystems ();
		systems.Retrieve("SystemType",1);
		return systems.ToJson();
	}

	/**
	 *门户初始化数据
	 * @return
	 */
	public String SystemPortal_Init() throws Exception {
		DataTable dt = new DataTable();
		dt.Columns.Add("No");
		dt.Columns.Add("Name");
		dt.Columns.Add("Num");

		DataRow dr = dt.NewRow();
		dr.setValue("No", "GL_Todolist");
		dr.setValue("Name", "待办");
		dr.setValue("Num", bp.wf.Dev2Interface.getTodolistEmpWorks());
		dt.Rows.add(dr);

		dr = dt.NewRow();
		dr.setValue("No", "GL_Complete");
		dr.setValue("Name", "已完成");
		dr.setValue("Num", bp.wf.Dev2Interface.getTodolistComplete());
		dt.Rows.add(dr);

		dr = dt.NewRow();
		dr.setValue("No", "GL_Draft");
		dr.setValue("Name", "草稿");
		dr.setValue("Num", bp.wf.Dev2Interface.getTodolistDraft());
		dt.Rows.add(dr);

		dr = dt.NewRow();
		dr.setValue("No", "GL_Todolist");
		dr.setValue("Name", "退回");
		dr.setValue("Num", bp.wf.Dev2Interface.getTodolistReturnNum());
		dt.Rows.add(dr);

		dr = dt.NewRow();
		dr.setValue("No", "GL_CC");
		dr.setValue("Name", "抄送");
		dr.setValue("Num", bp.wf.Dev2Interface.getTodolistCCWorks());
		dt.Rows.add(dr);

		dr = dt.NewRow();
		dr.setValue("No", "GL_Todolist");
		dr.setValue("Name", "未读");
		dr.setValue("Num", bp.wf.Dev2Interface.getTodolistUnRead());
		dt.Rows.add(dr);

		dr = dt.NewRow();
		dr.setValue("No", "GL_Todolist");
		dr.setValue("Name", "逾期");
		dr.setValue("Num", bp.wf.Dev2Interface.getTodolistEmpWorks());
		dt.Rows.add(dr);

		return bp.tools.Json.ToJson(dt);
	}

	/**
	 * 获得指定门户信息.
	 * @return
	 */
	public String SystemPortal_getPages() throws Exception {
		//系统表.
		String pageId = GetRequestVal("pageId");
		MySystem system = new MySystem();
		system.Retrieve("No", pageId);
		return system.ToJson();
	}

	/**
	 * 获得指定门户导航栏气泡显示.
	 * @return
	 */
	public String SystemPortal_getTodolist() throws Exception {
		DataTable dt = new DataTable();

		//系统表.
		String pageId = GetRequestVal("pageId");
		MySystems systems = new MySystems();
		systems.Retrieve("No", pageId);
		if (systems.size() > 0 )
		{
			int Todolist_EmpWorks = systems.get(0).GetValIntByKey("Todolist_EmpWorks");
			int Todolist_Draft = systems.get(0).GetValIntByKey("Todolist_Draft");
			int Todolist_Complete = systems.get(0).GetValIntByKey("Todolist_Complete");
			int Todolist_ReturnNum = systems.get(0).GetValIntByKey("Todolist_ReturnNum");
			int Todolist_CCWorks = systems.get(0).GetValIntByKey("Todolist_CCWorks");
			int Todolist_OverWorkNum = systems.get(0).GetValIntByKey("Todolist_OverWorkNum");
			int Todolist_UnRead = systems.get(0).GetValIntByKey("Todolist_UnRead");
			int Todolist_HungupNum = systems.get(0).GetValIntByKey("Todolist_HungupNum");


			dt.Columns.Add("No");
			dt.Columns.Add("Name");
			dt.Columns.Add("Num");
			DataRow dr = dt.NewRow();
			if (Todolist_EmpWorks == 1)
			{
				dr.setValue("No", "GL_Todolist");
				dr.setValue("Name", "待办");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistEmpWorks());
				dt.Rows.add(dr);
			}

			if (Todolist_Draft == 1)
			{
				dr = dt.NewRow();
				dr.setValue("No", "GL_Complete");
				dr.setValue("Name", "已完成");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistComplete());
				dt.Rows.add(dr);
			}
			if (Todolist_Complete == 1)
			{
				dr = dt.NewRow();
				dr.setValue("No", "GL_Draft");
				dr.setValue("Name", "草稿");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistDraft());
				dt.Rows.add(dr);
			}

			if (Todolist_ReturnNum == 1)
			{
				dr = dt.NewRow();
				dr.setValue("No", "GL_Todolist");
				dr.setValue("Name", "退回");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistReturnNum());
				dt.Rows.add(dr);
			}
			if (Todolist_CCWorks == 1)
			{
				dr = dt.NewRow();
				dr.setValue("No", "GL_CC");
				dr.setValue("Name", "抄送");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistCCWorks());
				dt.Rows.add(dr);
			}

			if (Todolist_OverWorkNum == 1)
			{
				dr = dt.NewRow();
//				dr.setValue("No", "GL_Timeout");
				dr.setValue("No", "GL_Todolist");
				dr.setValue("Name", "逾期");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistOverWorkNum());
				dt.Rows.add(dr);
			}

			if (Todolist_UnRead == 1)
			{
				dr = dt.NewRow();
				dr.setValue("No", "GL_Todolist");
				dr.setValue("Name", "未读");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistUnRead());
				dt.Rows.add(dr);
			}

			if (Todolist_HungupNum == 1)
			{
				dr = dt.NewRow();
				dr.setValue("No", "GL_Timeout");
				dr.setValue("Name", "挂起");
				dr.setValue("Num", bp.wf.Dev2Interface.getTodolistOverWorkNum());
				dt.Rows.add(dr);
			}

		}
		return bp.tools.Json.ToJson(dt);
	}

	/**
	 返回构造的JSON.
	 @return
	*/
	public final String Default_Init() throws Exception {
		String isVue3 = this.GetRequestVal("isVue3");

		//如果是admin.
		if (WebUser.getNo().toLowerCase().equals("admin") == true && this.getItIsMobile() == false)
			return Default_Init_Admin_Menums(isVue3);

		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.GroupInc)
			return Default_Init_GroupInc_Menums();

		if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
			return Default_Init_SaaS_Menums();

		return Default_Init_Single_Menums();
	}
	public String Default_Init_Admin_Menums(String isVue3) throws Exception {
		DataSet myds = new DataSet();

		///#region 构造数据容器.
		//系统表.
		MySystems systems = new MySystems();
		systems.RetrieveAll();
		DataTable dtSys = systems.ToDataTableField("System");
		dtSys.Columns.Add("IsOpen");

		//模块.
		Modules modules = new Modules();
		modules.RetrieveAll();
		DataTable dtModule = modules.ToDataTableField("Module");
		dtModule.Columns.Add("IsOpen");

		//菜单.
		Menus menus = new Menus();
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
		if (getIsAdmin() == true && this.getItIsMobile() == false && SystemConfig.getCCBPMRunModel() != CCBPMRunModel.SAAS)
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

//			DataSet dsAdminMenus = new DataSet();
//			AdminMenus mymenus = new AdminMenus();
//			dsAdminMenus.readXml(mymenus.getFile());

			//增加模块.
//			DataTable dtGroup = dsAdminMenus.GetTableByName("Group");
//			for (DataRow dtRow : dtGroup.Rows)
//			{
//				DataRow drModel = dtModule.NewRow();
//				drModel.setValue("No", dtRow.getValue("No"));
//				drModel.setValue("Name", dtRow.getValue("Name"));
//				drModel.setValue("SystemNo", "System");
//				drModel.setValue("Icon", dtRow.getValue("Icon"));
//				dtModule.Rows.add(drModel);
//			}

			//增加菜单.
//			DataTable dtItem = dsAdminMenus.GetTableByName("Item");
//			for (DataRow dtRow : dtItem.Rows)
//			{
//				DataRow drMenu = dtMenu.NewRow();
//				drMenu.setValue("No", dtRow.getValue("No"));
//				drMenu.setValue("Name", dtRow.getValue("Name"));
//				drMenu.setValue("ModuleNo", dtRow.getValue("GroupNo"));
//				drMenu.setValue("Url", dtRow.getValue("Url"));
//				drMenu.setValue("Icon", dtRow.getValue("Icon"));
//				drMenu.setValue("SystemNo", "System");
//				dtMenu.Rows.add(drMenu);
//			}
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
		//#endregion 让第一个系统的第1个模块的第一个菜单打开.
		return Json.ToJson(myds);
	}
	///#endregion   加载菜单.
	public final String Default_Init_Single_Menums() throws Exception {
		///#region 0.权限准备.
		//系统.
		MySystems systems = new MySystems();
		systems.RetrieveAll();

		//模块.
		Modules modules = new Modules();
		modules.RetrieveAll("Idx");
		//菜单.
		Menus menus = new Menus();
		menus.RetrieveAll("Idx");

		//定义容器
		MySystems systemsCopy = new MySystems();
		Modules modulesCopy = new Modules();
		Menus menusCopy = new Menus();

		//权限中心.
		PowerCenters pcs = new PowerCenters();
		pcs.RetrieveIn("CtrlObj", "'System','Module','Menu'");

		//求出来当前登录人员的身份信息.
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
		///#endregion 0.权限准备.

		///#region 1.处理系统权限.
		//首先解决系统的权限.
		String ids = ""; //求本组织的数据.
		for (MySystem item : systems.ToJavaList())
		{
			//如果被禁用了.
			if (item.getItIsEnable() == false)
			{
				continue;
			}

			//找到关于系统的控制权限集合.
			Object tempVar = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, item.getNo());
			PowerCenters mypcs = tempVar instanceof PowerCenters ? (PowerCenters)tempVar : null;
			//如果没有权限控制的描述，就默认有权限.
			if (mypcs == null)
			{
				systemsCopy.AddEntity(item);
				continue;
			}

			//控制遍历权限.
			for (PowerCenter pc : mypcs.ToJavaList())
			{
				if (pc.getCtrlModel().equals("Anyone") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}

				if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				ids = "," + pc.getIDs() + ",";
				if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				//是否包含部门？
				if (pc.getCtrlModel().equals("Depts") == true && DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				//是否包含角色？
				if (pc.getCtrlModel().equals("Stations") == true && DataType.IsHaveIt(pc.getIDs(), mystas) == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				//SQL？
				if (pc.getCtrlModel().equals("SQL") == true)
				{
					String sql = Glo.DealExp(pc.getIDs(), null, "");
					if (DBAccess.RunSQLReturnValFloat(sql) > 0)
					{
						systemsCopy.AddEntity(item);
					}
					break;
				}
			}
		}
		///#endregion 1.处理系统权限.

		///#region 2.根据系统求出模块权限.
		for (MySystem item : systemsCopy.ToJavaList())
		{
			for (Module module_Keyword : modules.ToJavaList())
			{
				//如果被禁用了.
				if (module_Keyword.getItIsEnable() == false)
				{
					continue;
				}
				if (module_Keyword.getSystemNo().equals(item.getNo()) == false)
				{
					continue;
				}

				//找到关于系统的控制权限集合.
				Object tempVar2 = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, module_Keyword.getNo());
				PowerCenters mypcs = tempVar2 instanceof PowerCenters ? (PowerCenters)tempVar2 : null;
				//如果没有权限控制的描述，就默认有权限.
				if (mypcs == null)
				{
					modulesCopy.AddEntity(module_Keyword);
					continue;
				}

				//控制遍历权限.
				for (PowerCenter pc : mypcs.ToJavaList())
				{
					if (pc.getCtrlPKVal().equals(module_Keyword.getNo()) == false)
					{
						continue;
					}

					if (pc.getCtrlModel().equals("Anyone") == true)
					{
						modulesCopy.AddEntity(module_Keyword);
						break;
					}
					if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
					{
						modulesCopy.AddEntity(module_Keyword);
						break;
					}

					if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
					{
						modulesCopy.AddEntity(module_Keyword);
						break;
					}

					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
					{
						modulesCopy.AddEntity(module_Keyword);
						break;
					}

					//是否包含部门？
					if (pc.getCtrlModel().equals("Depts") == true && this.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						modulesCopy.AddEntity(module_Keyword);
						break;
					}

					//是否包含角色？
					if (pc.getCtrlModel().equals("Stations") == true && this.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						modulesCopy.AddEntity(module_Keyword);
						break;
					}
					if (pc.getCtrlModel().equals("SQL") == true)
					{
						String sql = Glo.DealExp(pc.getIDs(), null, "");
						if (DBAccess.RunSQLReturnValFloat(sql) > 0)
						{
							modulesCopy.AddEntity(module_Keyword);
						}
						break;
					}
				}
			}
		}
		///#endregion  2. 根据系统求出模块权限.
		///#region 3.求出菜单权限.
//		for (Module item : modulesCopy.ToJavaList())
//		{
			for (Menu menu : menus.ToJavaList())
			{
				//如果被禁用了.
				if (menu.getItIsEnable() == false)
				{
					continue;
				}
				// 存在系统级别菜单
//				if (menu.getModuleNo().equals(item.getNo()) == false)
//				{
//					continue;
//				}

				//找到关于系统的控制权限集合.
				Object tempVar = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, menu.getNo());
				PowerCenters mypcs = tempVar instanceof PowerCenters ? (PowerCenters)tempVar : null;
				//如果没有权限控制的描述，就默认有权限.
				if (mypcs == null)
				{
					menusCopy.AddEntity(menu);
					continue;
				}

				//控制遍历权限.
				for (PowerCenter pc : mypcs.ToJavaList())
				{
					if (pc.getCtrlModel().equals("Anyone") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}
					if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//是否包含部门？
					if (pc.getCtrlModel().equals("Depts") == true && this.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//是否包含角色？
					if (pc.getCtrlModel().equals("Stations") == true && this.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//按照SQL语句
					if (pc.getCtrlModel().equals("SQL") == true)
					{
						String sql = pc.getIDs();
						if (DataType.IsNullOrEmpty(sql) == true)
						{
							menusCopy.AddEntity(menu);
							break;
						}
						sql = Glo.DealExp(sql, null);
						if (DBAccess.RunSQLReturnValInt(sql, 0) > 0)
						{
							menusCopy.AddEntity(menu);
							break;
						}
					}
				}
			}
//		}
		///#endregion 3.求出菜单权限.
		///#region 4.组装数据.
		DataSet ds = new DataSet();
		DataTable dtSystem = systemsCopy.ToDataTableField("System");
		dtSystem.Columns.Add("IsOpen");

		//给第1个系统，第1个模块设置打开状态.
		DataTable dtModule = modulesCopy.ToDataTableField("Module");
		dtModule.Columns.Add("IsOpen");
		if (dtSystem.Rows.size() > 0)
		{
			dtSystem.Rows.get(0).setValue("IsOpen" , "true");
			String systemNo = dtSystem.Rows.get(0).get("No").toString();
			for (DataRow dr : dtModule.Rows)
			{
				if (dr.get("SystemNo").toString().equals(systemNo) == false)
				{
					continue;
				}

				dr.setValue("IsOpen", "true");
				break;
			}
		}
		ds.Tables.add(dtSystem);
		ds.Tables.add(dtModule);
		DataTable dtMenu = menusCopy.ToDataTableField("Menu");
		dtMenu.Columns.get("UrlExt").ColumnName = "Url";
		ds.Tables.add(dtMenu);

		String pkval =WebUser.getNo() + "_Menus";
		String json = Json.ToJson(ds);
		DBAccess.SaveBigTextToDB(json, "Sys_UserRegedit", "MyPK", pkval, "BigDocs");
		try
		{
			DBAccess.RunSQL("UPDATE Sys_UserRegedit SET FK_Emp='" + WebUser.getNo() + "', CfgKey='Menus',OrgNo='" + WebUser.getOrgNo() + "' WHERE MyPK='" + pkval + "'");
		}
		catch (java.lang.Exception e)
		{
			UserRegedit ur = new UserRegedit();
			ur.CheckPhysicsTable();
		}
		///#endregion 4.组装数据.

		return json;
	}
	public final String Default_Init_SaaS_Menums() throws Exception {
		///#region 0.权限准备.
		//系统.
		MySystems systems = new MySystems();
		systems.Retrieve("OrgNo",WebUser.getOrgNo(),"Idx");

		//模块.
		Modules modules = new Modules();
		modules.Retrieve( "Idx");
		//菜单.
		Menus menus = new Menus();
		menus.Retrieve("Idx");

		//定义容器
		MySystems systemsCopy = new MySystems();
		Modules modulesCopy = new Modules();
		Menus menusCopy = new Menus();

		//权限中心.
		//权限中心.
		PowerCenters pcs = new PowerCenters();
		pcs.RetrieveIn("CtrlObj", "'System','Module','Menu'");

		//求出来当前登录人员的身份信息.
		String mydepts = "" + WebUser.getDeptNo() + ","; //我的部门.
		String mystas = ""; //我的角色.
		DataTable mydeptsDT = DBAccess.RunSQLReturnTable("SELECT FK_Dept,FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + getUserID() + "'");
		for (DataRow dr : mydeptsDT.Rows)
		{
			mydepts += dr.getValue(0).toString() + ",";
			mystas += dr.getValue(1).toString() + ",";
		}
		///#endregion 0.权限准备.

		///#region 1.处理系统权限.
		//首先解决系统的权限.
		String ids = ""; //求本组织的数据.
		for (MySystem item : systems.ToJavaList())
		{
			//如果被禁用了.
			if (item.getItIsEnable() == false)
			{
				continue;
			}

			//找到关于系统的控制权限集合.
			Object tempVar = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, item.getNo());
			PowerCenters mypcs = tempVar instanceof PowerCenters ? (PowerCenters)tempVar : null;
			//如果没有权限控制的描述，就默认有权限.
			if (mypcs == null)
			{
				systemsCopy.AddEntity(item);
				continue;
			}

			//控制遍历权限.
			for (PowerCenter pc : mypcs.ToJavaList())
			{
				if (pc.getCtrlModel().equals("Anyone") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}

				if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				ids = "," + pc.getIDs() + ",";
				if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				//是否包含部门？
				if (pc.getCtrlModel().equals("Depts") == true && DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				//是否包含角色？
				if (pc.getCtrlModel().equals("Stations") == true && DataType.IsHaveIt(pc.getIDs(), mystas) == true)
				{
					systemsCopy.AddEntity(item);
					break;
				}
				//SQL？
				if (pc.getCtrlModel().equals("SQL") == true)
				{
					String sql = Glo.DealExp(pc.getIDs(), null, "");
					if (DBAccess.RunSQLReturnValFloat(sql) > 0)
					{
						systemsCopy.AddEntity(item);
					}
					break;
				}
			}
		}
		///#endregion 1.处理系统权限.

		//#region 2.处理共享组织:系统.
		MySystems systemOrgs = new MySystems();
		systemOrgs.Retrieve("ShareOrgSln", 1, "Idx");
		for (MySystem systemOrg : systemOrgs.ToJavaList())
		{
			if (systemOrg.getOrgNo().equals(WebUser.getOrgNo()))
			{
				continue; //排除自己的组织.
			}

			//按照权限处理.
			for (PowerCenter pc : pcs.ToJavaList())
			{
				if (pc.getCtrlPKVal().equals(systemOrg.getNo()) == false)
				{
					continue;
				}

				//管理员+二级管理员..
				if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
				if (pc.getCtrlModel().equals("AdminerAndAmin2") == true && getIsAdmin() == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//任何组织,任何人.
				if (pc.getCtrlModel().equals("AnyOrgs") == true || pc.getCtrlModel().equals("AnyOne") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
				ids = "," + pc.getIDs() + ",";
				if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//是否包含部门？
				if (pc.getCtrlModel().equals("Depts") == true && DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//是否包含角色？
				if (pc.getCtrlModel().equals("Stations") == true && DataType.IsHaveIt(pc.getIDs(), mystas) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//SQL？
				if (pc.getCtrlModel().equals("SQL") == true)
				{
					String sql = bp.wf.Glo.DealExp(pc.getIDs(), null, "");
					if (DBAccess.RunSQLReturnValFloat(sql) > 0)
					{
						systemsCopy.AddEntity(systemOrg);
					}
					break;
				}
				//指定组织.
				ids = "," + pc.getIDs() + ",";
				if (pc.getCtrlModel().equals("SpecOrgs") == true && ids.contains("," + WebUser.getOrgNo() + ",") == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}

				//指定的部门s
				if (pc.getCtrlModel().equals("SpecOrgDepts") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
				//是否包含角色？
				if (pc.getCtrlModel().equals("SpecOrgStations") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mystas) == true)
				{
					systemsCopy.AddEntity(systemOrg);
					break;
				}
			}
		}

		///#region 3.根据系统求出模块权限.
		for (MySystem item : systemsCopy.ToJavaList())
		{
			for (Module module : modules.ToJavaList())
			{
				//如果被禁用了.
				if (module.getItIsEnable() == false)
				{
					continue;
				}
//				if (module.getSystemNo().equals(item.getNo()) == false)
//				{
//					continue;
//				}

				//找到关于系统的控制权限集合.
				Object tempVar2 = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, module.getNo());
				PowerCenters mypcs = tempVar2 instanceof PowerCenters ? (PowerCenters)tempVar2 : null;
				//如果没有权限控制的描述，就默认有权限.
				if (mypcs == null)
				{
					modulesCopy.AddEntity(module);
					continue;
				}

				//控制遍历权限.
				for (PowerCenter pc : mypcs.ToJavaList())
				{
					if (pc.getCtrlPKVal().equals(module.getNo()) == false)
					{
						continue;
					}

					if (pc.getCtrlModel().equals("Anyone") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
					if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					//是否包含部门？
					if (pc.getCtrlModel().equals("Depts") == true && this.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					//是否包含角色？
					if (pc.getCtrlModel().equals("Stations") == true && this.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
					if (pc.getCtrlModel().equals("SQL") == true)
					{
						String sql = Glo.DealExp(pc.getIDs(), null, "");
						if (DBAccess.RunSQLReturnValFloat(sql) > 0)
						{
							modulesCopy.AddEntity(module);
						}
						break;
					}
					//指定组织.
					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("SpecOrgs") == true && ids.contains("," + WebUser.getOrgNo() + ",") == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}

					//指定的部门s
					if (pc.getCtrlModel().equals("SpecOrgDepts") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
					//是否包含角色？
					if (pc.getCtrlModel().equals("SpecOrgStations") == true && bp.da.DataType.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						modulesCopy.AddEntity(module);
						break;
					}
				}
			}
		}
		///#endregion  3. 根据系统求出模块权限.
		///#region 4.求出菜单权限.
		for (Module item : modulesCopy.ToJavaList())
		{
			for (Menu menu : menus.ToJavaList())
			{
				//如果被禁用了.
				if (menu.getItIsEnable() == false)
				{
					continue;
				}
				if (menu.getModuleNo().equals(item.getNo()) == false)
				{
					continue;
				}

				//找到关于系统的控制权限集合.
				Object tempVar = pcs.GetEntitiesByKey(PowerCenterAttr.CtrlPKVal, menu.getNo());
				PowerCenters mypcs = tempVar instanceof PowerCenters ? (PowerCenters)tempVar : null;
				//如果没有权限控制的描述，就默认有权限.
				if (mypcs == null)
				{
					menusCopy.AddEntity(menu);
					continue;
				}

				//控制遍历权限.
				for (PowerCenter pc : mypcs.ToJavaList())
				{
					if (pc.getCtrlModel().equals("Anyone") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}
					if (pc.getCtrlModel().equals("Adminer") == true && WebUser.getNo().equals("admin") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					if (pc.getCtrlModel().equals("AdminerAndAdmin2") == true && getIsAdmin() == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					ids = "," + pc.getIDs() + ",";
					if (pc.getCtrlModel().equals("Emps") == true && ids.contains("," + WebUser.getNo() + ",") == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//是否包含部门？
					if (pc.getCtrlModel().equals("Depts") == true && this.IsHaveIt(pc.getIDs(), mydepts) == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//是否包含角色？
					if (pc.getCtrlModel().equals("Stations") == true && this.IsHaveIt(pc.getIDs(), mystas) == true)
					{
						menusCopy.AddEntity(menu);
						break;
					}

					//按照SQL语句
					if (pc.getCtrlModel().equals("SQL") == true)
					{
						String sql = pc.getIDs();
						if (DataType.IsNullOrEmpty(sql) == true)
						{
							menusCopy.AddEntity(menu);
							break;
						}
						sql = Glo.DealExp(sql, null);
						if (DBAccess.RunSQLReturnValLong(sql, 0) > 0)
						{
							menusCopy.AddEntity(menu);
							break;
						}
					}
				}
			}
		}
		///#endregion 4.求出菜单权限.
		///#region 5.组装数据.
		DataSet ds = new DataSet();
		DataTable dtSystem = systemsCopy.ToDataTableField("System");
		dtSystem.Columns.Add("IsOpen");

		//给第1个系统，第1个模块设置打开状态.
		DataTable dtModule = modulesCopy.ToDataTableField("Module");
		dtModule.Columns.Add("IsOpen");
		if (dtSystem.Rows.size() > 0)
		{
			dtSystem.Rows.get(0).setValue("IsOpen" , "true");
			String systemNo = dtSystem.Rows.get(0).get("No").toString();
			for (DataRow dr : dtModule.Rows)
			{
				if (dr.get("SystemNo").toString().equals(systemNo) == false)
				{
					continue;
				}

				dr.setValue("IsOpen", "true");
				break;
			}
		}
		ds.Tables.add(dtSystem);
		ds.Tables.add(dtModule);
		DataTable dtMenu = menusCopy.ToDataTableField("Menu");
		dtMenu.Columns.get("UrlExt").ColumnName = "Url";
		ds.Tables.add(dtMenu);

		String pkval =WebUser.getNo() + "_Menus";
		String json = Json.ToJson(ds);
		DBAccess.SaveBigTextToDB(json, "Sys_UserRegedit", "MyPK", pkval, "BigDocs");
		try
		{
			DBAccess.RunSQL("UPDATE Sys_UserRegedit SET FK_Emp='" + WebUser.getNo() + "', CfgKey='Menus',OrgNo='" + WebUser.getOrgNo() + "' WHERE MyPK='" + pkval + "'");
		}
		catch (java.lang.Exception e)
		{
			UserRegedit ur = new UserRegedit();
			ur.CheckPhysicsTable();
		}
		///#endregion 5.组装数据.

		return json;
	}

	/**
	 生成页面

	 @return
	*/
	public final String LoginGenerQRCodeMobile_Init()
	{
		String url = SystemConfig.getHostURL() + "/FastMobilePortal/Login.htm";
		return url;
	}
	///#region 按照流程类别批量导出流程模板
	/**
	 批量导出流程模板

	 @return
	*/
	public final String Flow_BatchExpFlowTemplate() throws Exception {
		String flowSort = this.GetRequestVal("FK_Sort");
		String flowSortName = this.GetRequestVal("FlowSortName");
		if (DataType.IsNullOrEmpty("flowSort") == true)
		{
			return "err@流程的类别不能为空";
		}
		//根据流程类别获取改类别下的所有流程
		Flows flows = new Flows(flowSort);
		//在临时文件中指定一个目录
		String path = SystemConfig.getPathOfTemp() + flowSortName + "/";
		File file = new File(path);
		if (file.exists() == true)
		{
			bp.tools.FileAccess.deletesFile(file);
		}
		else
		{
			(new File(path)).mkdirs();
		}
		for (Flow flow : flows.ToJavaList())
		{
			flow.DoExpFlowXmlTemplete(path);
		}
		//生成压缩包文件
		String zipFile = SystemConfig.getPathOfTemp() + flowSortName + ".zip";
		try
		{
			while ((new File(zipFile)).isFile() == true)
			{
				(new File(zipFile)).delete();
			}
			//执行压缩.
			ZipCompress fz = new ZipCompress(zipFile, path);
			fz.zip();
			//删除临时文件夹
			bp.tools.FileAccess.deletesFile(file);
		}
		catch (RuntimeException ex)
		{
			return "err@执行压缩出现错误:" + ex.getMessage() + ",路径tempPath:" + path + ",zipFile=" + zipFile;
		}
		if(SystemConfig.isJarRun()==true){
			return "url@DataUser/Temp/" + flowSortName + ".zip";
		}
		return "url@DataUser/Temp/" + flowSortName + ".zip";
	}

		///#endregion 按照流程类别批量导出流程模板


		///#region 按照表单类别批量导出表单模板
	/**
	 批量导出表单模板

	 @return
	*/
	public final String Form_BatchExpFrmTemplate() throws Exception {
		String frmTree = this.GetRequestVal("FK_FrmTree");
		String frmTreeName = this.GetRequestVal("FrmTreeName");
		if (DataType.IsNullOrEmpty("frmTree") == true)
			return "err@表单的类别不能为空";
		//根据流程类别获取改类别下的所有流程
		MapDatas mds = new MapDatas();
		mds.Retrieve(MapDataAttr.FK_FormTree, frmTree, MapDataAttr.Idx);
		//在临时文件中指定一个目录
		String path = SystemConfig.getPathOfTemp() + frmTreeName + "/";
		File file = new File(path);
		if (file.exists() == true)
			bp.tools.FileAccess.deletesFile(file);

		file.mkdir();
		for (MapData md : mds.ToJavaList())
		{
			DataSet ds = bp.sys.CCFormAPI.GenerHisDataSet_AllEleInfo(md.getNo());

			String xmlFile = path + md.getName() + ".xml";
			ds.WriteXml(xmlFile,XmlWriteMode.IgnoreSchema,ds);
		}
		//生成压缩包文件
		String zipFile = SystemConfig.getPathOfTemp() + frmTreeName + ".zip";
		File zipFileFile = new File(zipFile);
		try {
			while (zipFileFile.exists() == true) {
				zipFileFile.delete();
			}
			// 执行压缩.
			ZipCompress fz = new ZipCompress(zipFile, path);
			fz.zip();
			// 删除临时文件夹
			bp.tools.FileAccess.deletesFile(file);
		} catch (Exception ex) {
			return "err@执行压缩出现错误:" + ex.getMessage() + ",路径tempPath:" + path + ",zipFile=" + zipFile;
		}
		if(SystemConfig.isJarRun()==true){
			return "url@DataUser/Temp/" + frmTreeName + ".zip";
		}
		return "url@DataUser/Temp/" + frmTreeName + ".zip";
	}

		///#endregion 按照表单类别批量导出表单模板
}
