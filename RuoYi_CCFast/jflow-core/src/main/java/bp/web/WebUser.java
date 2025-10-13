package bp.web;

import bp.en.QueryObject;
import bp.da.*;
import bp.port.*;
import bp.sys.*;
import bp.pub.*;
import bp.difference.*;
import bp.tools.StringUtils;
import org.redisson.api.RMapCache;
import org.redisson.api.RedissonClient;

import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import java.net.URLDecoder;
import java.util.*;

/**
 * User 的摘要说明。
 */
public class WebUser {

    // Track user for non-web fallbacks (legacy). Avoid relying on this in new code.
    private static String currentUser = "";

    public static void setCurrentUser(String no){
        currentUser = no;
    }
    private static RedissonClient redisson = ContextHolderUtils.getRedisson();

    public static String redisKey = SystemConfig.getRedisCacheKey("WebUserCache");
    private static RMapCache<Object,Object> _WebUser_Cache;
    public static RMapCache getWebUser_Redis() {
        if (_WebUser_Cache == null) {
            _WebUser_Cache = redisson.getMapCache(redisKey);
        }
        return _WebUser_Cache;
    }

    // Centralized, safer retrieval of the current session token from request/cookie/attr.
    private static String getSessionToken() {
        // 0) Per-request override if present ensures single-token consistency.
        String forced = UserContextHolder.getRequestToken();
        if (!DataType.IsNullOrEmpty(forced)) return forced;
        if (ContextHolderUtils.getRequest() == null) {
            // Non-web context fallback: try currentUser's persisted token.
            try {
                if (!DataType.IsNullOrEmpty(currentUser)) {
                    bp.wf.port.WFEmp emp = new bp.wf.port.WFEmp(currentUser);
                    return emp.GetParaString("Token_PC");
                }
            } catch (Exception e) {
                // ignore
            }
            return "";
        }

        HttpServletRequest request = ContextHolderUtils.getRequest();
        String token = null;
        // Prefer per-request attribute (set by controller when token comes via query/header)
        try {
            Object obj = request.getAttribute("Token");
            if (obj != null) token = String.valueOf(obj);
        } catch (Exception ignore) {}

        // Then header
        if (DataType.IsNullOrEmpty(token)) {
            try { token = request.getHeader("Token"); } catch (Exception ignore) {}
        }
        // Finally cookie (may contain stale token before we overwrite it)
        if (DataType.IsNullOrEmpty(token)) {
            try {
                Cookie[] cookies = request.getCookies();
                if (cookies != null) {
                    for (Cookie cookie : cookies) {
                        if ("Token".equals(cookie.getName())) {
                            token = cookie.getValue();
                            break;
                        }
                    }
                }
            } catch (Exception ignore) {}
        }

        if (DataType.IsNullOrEmpty(token)) {
            // Final fallback to DB by currentUser, if any.
            try {
                if (!DataType.IsNullOrEmpty(currentUser)) {
                    bp.wf.port.WFEmp emp = new bp.wf.port.WFEmp(currentUser);
                    token = emp.GetParaString("Token_PC");
                }
            } catch (Exception e) {
                // ignore
            }
        }
        return token == null ? "" : token;
    }

    /**
     * 更改一个人当前登录的主要部门
     * 再一个人有多个部门的情况下有效.
     * <p>
     * param empNo 人员编号
     * param fk_dept 当前所在的部门.
     */
    public static void ChangeMainDept(String empNo, String fk_dept) {
        //这里要考虑集成的模式下，更新会出现是.
        try {
            Dept dept = new Dept(fk_dept);
            dept.Retrieve();

            String sql = SystemConfig.GetValByKey("UpdataMainDeptSQL", "");
            if (sql.equals("")) {
                if(SystemConfig.getCCBPMRunModel()==CCBPMRunModel.Single){
                    /*如果没有配置, 就取默认的配置.*/
                    sql = "UPDATE Port_Emp SET FK_Dept=@FK_Dept WHERE No=@No";
                }else {
                    sql = "UPDATE Port_Emp SET OrgNo='"+dept.getOrgNo()+"',FK_Dept=@FK_Dept WHERE No=@No";
                }
            }

            sql = sql.replace("@FK_Dept", "'" + fk_dept + "'");
            sql = sql.replace("@No", "'" + empNo + "'");


            if (sql.contains("UPDATE Port_Emp SET FK_Dept=")) {
                if (DBAccess.IsView("Port_Emp", SystemConfig.getAppCenterDBType())) {
                    return;
                }
            }
            DBAccess.RunSQL(sql);

            sql = "UPDATE WF_Emp SET OrgNo='"+dept.getOrgNo()+"',FK_Dept=@FK_Dept WHERE No=@No";
            sql = sql.replace("@FK_Dept", "'" + fk_dept + "'");
            sql = sql.replace("@No", "'" + empNo + "'");
            DBAccess.RunSQL(sql);
        } catch (RuntimeException ex) {
            throw new RuntimeException("@执行更改当前操作员的主部门的时候错误,请检查SQL配置:" + ex.getMessage());
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    /**
     * 通用的登录
     * <p>
     * param em 人员
     * param lang 语言
     * //param auth 授权人
     * param isRememberMe 是否记录cookies
     * param IsRecSID 是否记录SID
     */

    public static void SignInOfGener(Emp em, String lang, boolean isRememberMe, boolean IsRecSID, String authNo) throws Exception {
        SignInOfGener(em, lang, isRememberMe, IsRecSID, authNo, null);
    }

    public static void SignInOfGener(Emp em, String lang, boolean isRememberMe, boolean IsRecSID) throws Exception {
        SignInOfGener(em, lang, isRememberMe, IsRecSID, null, null);
    }

    public static void SignInOfGener(Emp em, String lang, boolean isRememberMe) throws Exception {
        SignInOfGener(em, lang, isRememberMe, false, null, null);
    }

    public static void SignInOfGener(Emp em, String lang) throws Exception {
        SignInOfGener(em, lang, false, false, null, null);
    }

    public static void SignInOfGener(Emp em) throws Exception {
        SignInOfGener(em, "CH", false, false, null, null);
    }

    public static void SignInOfGener(Emp em, String lang, boolean isRememberMe, boolean IsRecSID, String authNo, String authName) throws Exception {
        if (ContextHolderUtils.getInstance() == null) {
            SystemConfig.setIsBSsystem(false);
        } else {
            SystemConfig.setIsBSsystem(true);
        }
        // 这里的登录记录太多
        // if (SystemConfig.isBSsystem()) {
        //     bp.sys.base.Glo.WriteUserLog(em.getNo(), "登录");
        // }
        HashMap<String, String> ht = new HashMap<>();
        // 存储WebUser信息，确保 No/Name 不为空
        String __no = em.getUserID();
        if (DataType.IsNullOrEmpty(__no)) __no = em.getNo();
        String __name = em.getName();
        if (DataType.IsNullOrEmpty(__name)) __name = __no;
        ht.put("No", __no);
        ht.put("Name", __name);
// 增加他的orgNo
//        if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single) {
//            ht.put("OrgNo",em.getOrgNo());
//        }

        if (!DataType.IsNullOrEmpty(authNo)) {
            ht.put("Auth", authNo); // 被授权人，实际工作的执行者.
            ht.put("AuthName", authName);
        } else {
            ht.put("Auth", ""); // 被授权人，实际工作的执行者.
            ht.put("AuthName", "");
        }

        //解决没有部门编号的问题.
        if (!DataType.IsNullOrEmpty(em.getOrgNo()) && DataType.IsNullOrEmpty(em.getDeptNo()))
        {
            bp.port.DeptEmp de = new bp.port.DeptEmp();
            de.SetValByKey("FK_Dept", em.getOrgNo());
            de.SetValByKey("FK_Emp", em.getNo());
            de.SetValByKey("OrgNo", em.getOrgNo());
            de.Insert();
            // em.FK_Dept = em.OrgNo;
        }

        /// 解决部门的问题.
        if (DataType.IsNullOrEmpty(em.getDeptNo())) {
           // String sql = "";
               // sql = "SELECT FK_Dept FROM Port_DeptEmp WHERE FK_Emp='" + em.getNo() + "'";
            Paras paras = new Paras();
            paras.SQL="SELECT FK_Dept FROM Port_DeptEmp WHERE FK_Emp="+SystemConfig.getAppCenterDBVarStr()+"FK_Emp";
            paras.Add("FK_Emp",em.getNo());
            String deptNo = DBAccess.RunSQLReturnString(paras);
            if (DataType.IsNullOrEmpty(deptNo)) {
                if ("Guest".equals(em.getNo()))
                {
                    if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
                    {
                        bp.port.DeptEmp de = new bp.port.DeptEmp();
                        de.SetValByKey("FK_Dept", "ccs");
                        de.SetValByKey("FK_Emp", "Guest");
                        de.Insert();
                    }
                }
                else
                {
                    if (DataType.IsNullOrEmpty(deptNo))
                        throw new Exception("@登录人员(" + em.getUserID() + "," + em.getName() + ")没有维护部门." + paras.SQL);
                }
            } else {
                // 调用接口更改所在的部门.
                WebUser.ChangeMainDept(em.getNo(), deptNo);
                em.SetValByKey("FK_Dept", deptNo);
            }
        }

        bp.port.Dept dept = new Dept();
        dept.SetValByKey("No", em.getDeptNo());
        if (dept.RetrieveFromDBSources() == 0) {
            throw new RuntimeException(
                    "@登录人员(" + em.getUserID() + "," + em.getName() + ")没有维护部门,或者部门编号{" + em.getDeptNo() + "}不存在.");
        }
        /// 解决部门的问题.

        ht.put("FK_Dept", em.getDeptNo());
        ht.put("OrgNo", dept.getOrgNo());
        ht.put("FK_DeptName", em.getDeptText());
        ht.put("SysLang", lang);

        // 构建请求内快照，确保后续 setToken 时可以一次性落盘到 Redis
        try { UserContextHolder.set(ht); } catch (Exception ignore) {}

        //判断是否启用Redis
        if(SystemConfig.getRedisIsEnable()){
            String ip = getSessionToken();
            if (!StringUtils.isBlank(ip)) {
                getWebUser_Redis().put("WebUser_" + ip,ht);
            }
        }else{
            // 非Redis场景使用批量设置，避免多次会话/写操作分散
            setItemValues(ht);
        }

        if (SystemConfig.isBSsystem()) {

            // cookie操作，为适应不同平台，统一使用HttpContextHelper
            ContextHolderUtils.addCookie("No", em.getUserID());
            if (isRememberMe) {
                ContextHolderUtils.addCookie("IsRememberMe", "1");
            } else {
                ContextHolderUtils.addCookie("IsRememberMe", "0");
            }

            ContextHolderUtils.addCookie("FK_Dept", em.getDeptNo());

            //设置组织编号.
            if (bp.difference.SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single)
                ContextHolderUtils.addCookie("OrgNo", em.getOrgNo());

//            ContextHolderUtils.addCookie("Tel", em.getTel());
            ContextHolderUtils.addCookie("Lang", lang);
            if (authNo == null) {
                authNo = "";
            }
            ContextHolderUtils.addCookie("Auth", authNo); // 授权人.
            ContextHolderUtils.addCookie("CCBPMRunModel", String.valueOf(SystemConfig.getCCBPMRunModel().getValue()));
            ContextHolderUtils.addCookie("AppCenterDBType", SystemConfig.getAppCenterDBType().toString());
            ContextHolderUtils.addCookie("CustomName", SystemConfig.getCustomerName());
            ContextHolderUtils.addCookie("CustomNo", SystemConfig.getCustomerNo());
            if (authName == null) {
                authName = "";
            }
        }
    }

    /**
     * 通过key,取出session.
     * <p>
     * param key key
     * param isNullAsVal 如果是Null, 返回的值.
     *
     * @return
     */
    public static String GetSessionByKey(String key, String isNullAsVal) {

        if (getIsBSMode() && ContextHolderUtils.getInstance() != null
                && ContextHolderUtils.getInstance().getSession() != null) {
            String str = (String) ContextHolderUtils.getSession().getAttribute(key);
            if (DataType.IsNullOrEmpty(str)) {
                str = isNullAsVal;
            }
            return str;
        } else {
            if (bp.pub.Current.Session.get(key) == null || bp.pub.Current.Session.get(key).toString().equals("")) {
                bp.pub.Current.Session.put(key, isNullAsVal);
                return isNullAsVal;
            } else {
                return (String) bp.pub.Current.Session.get(key);
            }
        }
    }

    ///#endregion

    /**
     * 是不是b/s 工作模式。
     */
    protected static boolean isBSMode() {
        if (ContextHolderUtils.getInstance() == null) {
            return false;
        } else {
            return true;
        }
    }

    /**
     * 设置session
     * <p>
     * param key 键
     * param val 值
     */
    public static void SetSessionByKey(String key, String val) {
        if (val == null) {
            return;
        }
        if (getIsBSMode() && null != ContextHolderUtils.getRequest() && null != ContextHolderUtils.getSession()) {
            ContextHolderUtils.getSession().setAttribute(key, val);
        } else {
            Current.SetSession(key, val);
        }
    }

    /**
     * 退出登录（向后兼容旧名 Exit）。
     * 将当前 Token 置废、清理Redis/会话/Cookie，并释放请求级上下文。
     */
    @Deprecated
    public static void Exit() throws Exception {
        logout();
    }

    /**
     * 退出登录统一入口。
     */
    public static void logout() throws Exception {
        final String token = getSessionToken();
        final String userNo = getNo();

        // 1) 令牌作废（DB层 REPLACE 将 Token_PC 切换为新值）
        if (!DataType.IsNullOrEmpty(token) && !DataType.IsNullOrEmpty(userNo)) {
            invalidateToken(token, userNo);
        }

        // 2) 移除Redis中的用户快照
        evictRedis(token);

        // 3) 清理服务端与请求级缓存
        clearServerState();
        clearThreadLocal();

        // 4) 清理客户端Cookie
        clearClientCookies();
    }

    // 将 WF_Emp.AtPara 中的 @Token_PC=oldToken 替换为新的 guid，避免旧token继续被使用。
    private static void invalidateToken(String oldToken, String userNo) {
        String guid = DBAccess.GenerGUID();
        String dbStr = SystemConfig.getAppCenterDBVarStr();
        Paras paras = new Paras();
        paras.SQL = "UPDATE WF_Emp SET AtPara=REPLACE(AtPara,'@Token_PC=" + dbStr + "Token1', '@Token_PC=" + dbStr + "Token2') WHERE No=" + dbStr + "UserNo";
        paras.Add("Token1", oldToken);
        paras.Add("Token2", guid);
        paras.Add("UserNo", userNo);
        try {
            DBAccess.RunSQL(paras);
        } catch (Exception ex) {
            // 兜底：参数化失败时退回到拼接（兼容早期驱动/方言）。
            String sql = "UPDATE WF_Emp SET AtPara = REPLACE(AtPara, '@Token_PC=" + oldToken + "', '@Token_PC=" + guid + "') WHERE No = '" + userNo + "'";
            DBAccess.RunSQL(sql);
        }
    }

    private static void evictRedis(String token) {
        if (!SystemConfig.getRedisIsEnable()) return;
        if (DataType.IsNullOrEmpty(token)) return;
        try {
            getWebUser_Redis().remove("WebUser_" + token);
        } catch (Exception ignore) {}
    }

    private static void clearServerState() {
        // 仅在未启用Redis的情况下，写回空值以清理本地会话镜像
        if (!SystemConfig.getRedisIsEnable()) {
            Map<String, String> clears = new HashMap<>();
            clears.put("No", "");
            clears.put("Name", "");
            clears.put("FK_Dept", "");
            clears.put("FK_DeptName", "");
            clears.put("SID", "");
            clears.put("Auth", "");
            clears.put("SysLang", "");
            try { setItemValues(clears); } catch (Exception ignore) {}
        }
    }

    private static void clearThreadLocal() {
        try { UserContextHolder.clear(); } catch (Exception ignore) {}
        try { ContextHolderUtils.clearThreadLocalCookies(); } catch (Exception ignore) {}
    }

    private static void clearClientCookies() {
        if (!SystemConfig.isBSsystem()) return;
        try {
            // 与原逻辑保持一致：将关键cookie置空
            ContextHolderUtils.addCookie("No", "");
            ContextHolderUtils.addCookie("Name", "");
            ContextHolderUtils.addCookie("IsRememberMe", "");
            ContextHolderUtils.addCookie("FK_Dept", "");
            ContextHolderUtils.addCookie("FK_DeptName", "");
            ContextHolderUtils.addCookie("Token", "");
            ContextHolderUtils.addCookie("SID", "");
            ContextHolderUtils.addCookie("Lang", "");
            ContextHolderUtils.addCookie("Auth", "");
        } catch (Exception ignore) {}
    }

    /**
     * 授权人
     */
    public static String getAuth() throws Exception {
        return getItemValue("Auth");
    }

    public static String getItemValue(String item) {
        // 1) Prefer per-request ThreadLocal context for consistency and less IO
        Map<String, String> ctx = UserContextHolder.get();
        if (ctx != null) {
            String v = ctx.get(item);
            return v == null || "null".equals(v) ? "" : v;
        }
        // 2) Legacy path: fetch from Redis or Cookie/Session
        if(SystemConfig.getRedisIsEnable()){
            String tok = getSessionToken();
            if (DataType.IsNullOrEmpty(tok)) return "";
            Object obj = getWebUser_Redis().get("WebUser_" + tok);
            if (obj == null) return "";
            if (obj instanceof Map) {
                Object v = ((Map<?, ?>) obj).get(item);
                if (v != null && !"null".equals(String.valueOf(v))) {
                    return String.valueOf(v);
                }
                return "";
            }
            // 非Map类型，作为异常情况处理为空
            return "";
        }
        return GetValFromCookie(item, null, true);
    }

    public static void setItemValue(String item, String value)  {
        if (value==null)
            value="";

        // Update ThreadLocal snapshot if present
        Map<String, String> ctx = UserContextHolder.get();
        if (ctx != null) {
            ctx.put(item, value);
        }

        if(SystemConfig.getRedisIsEnable()){
            String tok = getSessionToken();
            if (StringUtils.isBlank(tok)) return;
            // 统一按Map处理，避免类型严格为HashMap导致的兼容问题。
            Object obj = getWebUser_Redis().get("WebUser_" + tok);
            Map<String, Object> newMap = new HashMap<>();
            if (obj instanceof Map) {
                for (Map.Entry<?,?> e : ((Map<?,?>) obj).entrySet()) {
                    if (e.getKey() != null && e.getValue() != null)
                        newMap.put(String.valueOf(e.getKey()), e.getValue());
                }
            }
            newMap.put(item, value);
            // 回写至Redis
            getWebUser_Redis().put("WebUser_" + tok, newMap);
            return;
        }

        ContextHolderUtils.addCookie(item, value.trim());
        SetSessionByKey(item, value.trim());

    }

    /**
     * 批量设置用户项，单次合并写入，避免对Redis的多次写操作。
     * 当启用Redis时：读取当前用户快照，合并入入参后一次 put 回去。
     * 当未启用Redis时：逐项写入 Cookie 与 Session（与单项一致）。
     */
    public static void setItemValues(Map<String, String> items) {
        if (items == null || items.isEmpty()) return;

        // 更新请求内 ThreadLocal 快照
        Map<String, String> ctx = UserContextHolder.get();
        if (ctx != null) {
            for (Map.Entry<String, String> e : items.entrySet()) {
                ctx.put(e.getKey(), e.getValue() == null ? "" : e.getValue());
            }
        }

        if (SystemConfig.getRedisIsEnable()) {
            String tok = getSessionToken();
            if (StringUtils.isBlank(tok)) return;
            Object obj = getWebUser_Redis().get("WebUser_" + tok);
            Map<String, Object> merged = new HashMap<>();
            if (obj instanceof Map) {
                for (Map.Entry<?, ?> e : ((Map<?, ?>) obj).entrySet()) {
                    if (e.getKey() != null && e.getValue() != null)
                        merged.put(String.valueOf(e.getKey()), e.getValue());
                }
            }
            for (Map.Entry<String, String> e : items.entrySet()) {
                merged.put(e.getKey(), e.getValue() == null ? "" : e.getValue());
            }
            getWebUser_Redis().put("WebUser_" + tok, merged);
            return;
        }

        // 非Redis场景：与 setItemValue 一致逐项写 Cookie/Session
        for (Map.Entry<String, String> e : items.entrySet()) {
            String k = e.getKey();
            String v = e.getValue() == null ? "" : e.getValue().trim();
            ContextHolderUtils.addCookie(k, v);
            SetSessionByKey(k, v);
        }
    }

    /**
     * Build a per-request user context map from legacy storages (Redis or Cookie/Session).
     */
    public static Map<String, String> buildContextFromRequest() {
        HashMap<String,String> map = new HashMap<>();
        // If Redis enabled and token present, return the whole map.
        if (SystemConfig.getRedisIsEnable()) {
            String token = getSessionToken();
            if (!DataType.IsNullOrEmpty(token)) {
                Object obj = getWebUser_Redis().get("WebUser_" + token);
                if (obj instanceof Map) {
                    Map<?,?> raw = (Map<?,?>) obj;
                    for (Map.Entry<?,?> e : raw.entrySet()) {
                        if (e.getKey() != null && e.getValue() != null)
                            map.put(String.valueOf(e.getKey()), String.valueOf(e.getValue()));
                    }
                }
            }
        } else {
            // Populate from cookies/session with known keys
            String[] keys = new String[] {
                "No","Name","FK_Dept","FK_DeptName","FK_DeptNameOfFull",
                "OrgNo","OrgName","Token","Auth","AuthName","SID",
                "Tel","SysLang","IsFirstLogin","IsPassWordChange"
            };
            for (String k : keys) {
                String v = GetValFromCookie(k, null, true);
                if (!DataType.IsNullOrEmpty(v)) map.put(k, v);
            }
        }
        return map;
    }

    public static void setAuth(String value) throws Exception {
        setItemValue("Auth", value);
    }

    /**
     * 部门名称
     */
    public static String getDeptName() {
        return getItemValue("FK_DeptName");
    }

    public static void setDeptName(String value) throws Exception {
        setItemValue("FK_DeptName", value);
    }

    /**
     * 部门全称
     */
    public static String getDeptNameOfFull() {
        String val = getItemValue("FK_DeptNameOfFull");
		if (DataType.IsNullOrEmpty(val))
		{
			try
			{

				Paras ps = new Paras();
				ps.SQL = "SELECT NameOfPath FROM Port_Dept WHERE No =" + ps.getDBStr() + "No";
				ps.Add("No", WebUser.getDeptNo());
				val = DBAccess.RunSQLReturnStringIsNull(ps, null);
				if (DataType.IsNullOrEmpty(val))
					val = WebUser.getDeptName();

				WebUser.setDeptNameOfFull(val);
				return val;
			}
			catch (java.lang.Exception e)
			{
				val = WebUser.getDeptName();
			}
		}
		return val;
    }

    public static void setDeptNameOfFull(String value) throws Exception {
        setItemValue("FK_DeptNameOfFull", value);
    }

    /**
     * 令牌
     */
    public static String getToken() {
        if(SystemConfig.getRedisIsEnable())
            return getSessionToken();
        return getItemValue("Token");
    }

    public static void setToken(String value) throws Exception {
        ContextHolderUtils.addCookie("Token", value);
        setItemValue("Token", value);

        // Redis 模式下，设置 Token 的同时，将当前请求中的用户上下文一次性写入对应的 Redis 键
        if (SystemConfig.getRedisIsEnable()) {
            Map<String, String> snap = UserContextHolder.get();
            if (snap == null || snap.isEmpty()) {
                // 兜底：从 Cookie/Session 重建一次（仅限本请求）
                snap = buildContextFromRequest();
            }
            if (snap != null && !snap.isEmpty()) {
                // 直接使用传入的 value 作为 Redis 键，避免依赖 getSessionToken 的时序问题
                getWebUser_Redis().put("WebUser_" + value, new HashMap<>(snap));
            }
        }
    }

    /**
     * 语言
     */
    public static String getSysLang() {
        String lang = getItemValue("SysLang");
        return DataType.IsNullOrEmpty(lang) ? "CH" : lang;
    }

    public static void setSysLang(String value) throws Exception {
        SetSessionByKey("Lang", value);
    }

    /**
     * 当前登录人员的部门
     */
    public static String getDeptNo() {
        String val =  getItemValue("FK_Dept");
		if (val == null)
		{
			if (WebUser.getNo() == null)
				throw new RuntimeException("@登录信息丢失，请你确认是否启用了cookie? ");

			String sql = "SELECT FK_Dept FROM Port_Emp WHERE No='" + WebUser.getNo() + "'";
			String dept = DBAccess.RunSQLReturnStringIsNull(sql, null);
			if (dept == null)
			{
				sql = "SELECT FK_Dept FROM Port_Emp WHERE No='" + WebUser.getNo() + "'";
				dept = DBAccess.RunSQLReturnStringIsNull(sql, null);
			}

			if (dept == null)
				throw new RuntimeException("@err-003 FK_Dept，当前登录人员(" + WebUser.getNo() + ")，没有设置部门。");
            setItemValue("FK_Dept", dept);
			return dept;
		}
		return val;
    }

    public static void setDeptNo(String value){
        setItemValue("FK_Dept", value);
    }

    /**
     * 当前登录人员的父节点编号
     */
    public static String getDeptParentNo() throws Exception {
        String val = getItemValue("DeptParentNo");
        if (DataType.IsNullOrEmpty(val)) {
            if (bp.web.WebUser.getDeptNo() == null) {
                throw new RuntimeException("@err-001 DeptParentNo, FK_Dept 登录信息丢失。");
            }

            Dept dept = new Dept(bp.web.WebUser.getDeptNo());
            bp.web.WebUser.setDeptParentNo(dept.getParentNo());
            return dept.getParentNo();
        }
        return val;
    }

    public static void setDeptParentNo(String value) throws Exception {
        setItemValue("DeptParentNo", value);
    }

    public static String getNoOfRel() throws Exception {
        return getItemValue("No");
    }

    public static String GetValFromCookie(String valKey, String isNullAsVal, boolean isChinese) {
        if (!getIsBSMode()) {
            return Current.GetSessionStr(valKey, isNullAsVal);
        }

        try {
            // 先从session里面取.
            Object value = ContextHolderUtils.getSession().getAttribute(valKey);
            String v = value == null ? "" : String.valueOf(value);
            if (!DataType.IsNullOrEmpty(v)) {
                if (isChinese) {
                    v = URLDecoder.decode(v, "UTF-8");
                }
                return v;
            }
            if (valKey.equals("No") && DataType.IsNullOrEmpty(v))
                return "";
        } catch (java.lang.Exception e) {

        }

        try {
            String val = null;
            Cookie cookie = ContextHolderUtils.getCookie(valKey);
            if (cookie != null) {
                if (isChinese) {
                    val = URLDecoder.decode(cookie.getValue(), "UTF-8");
                } else {
                    val = cookie.getValue();
                }
            }

            if (DataType.IsNullOrEmpty(val)) {
                return "";
            }
            return val;
        } catch (java.lang.Exception e2) {
            e2.printStackTrace();
            return "";
        }
    }

    /**
     * 是不是b/s 工作模式。
     *
     * @throws Exception
     */
    protected static boolean getIsBSMode() {
        if (ContextHolderUtils.getInstance() == null) {
            return false;
        } else {
            return true;
        }
    }

    /**
     * 设置信息.
     * <p>
     * param keyVals
     */
    public static void SetValToCookie(String keyVals) {
        if (!SystemConfig.isBSsystem()) {
            return;
        }
        AtPara ap = new AtPara(keyVals);
        for (String key : ap.getHisHT().keySet()) {
            ContextHolderUtils.addCookie(key, ap.GetValStrByKey(key));
        }
    }

    public static boolean getIsAdmin() {
        if (WebUser.getNo() != null &&( WebUser.getNo().equals("admin") || WebUser.getNo().equals("system")))
            return true;

        try{
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single) {
                GloVar gloVar = new GloVar();
                gloVar.setNo(WebUser.getNo() + "_Adminer");
                if(gloVar.RetrieveFromDBSources()==0)
                    return false; //单机版.
                return true;
            }
        }catch(Exception e){
            throw new RuntimeException(e.getMessage());
        }


        // SAAS版本. 集团版
        if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single) {
            String sql = "SELECT FK_Emp FROM Port_OrgAdminer WHERE FK_Emp='" + WebUser.getUserID() + "' AND OrgNo='"
                    + WebUser.getOrgNo() + "'";
            if (DBAccess.RunSQLReturnTable(sql).Rows.size() == 0) {
                return false;
            }
            return true;
        }
        return false;
    }

    public static String getRootNo() throws Exception {
        if (WebUser.getNo().equals("admin"))
            return "0";
        if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single)
        {
            if (WebUser.getIsAdmin())
            {
                GloVar gloVar = new GloVar();
                gloVar.setNo(WebUser.getNo() + "_Adminer");
                if (gloVar.RetrieveFromDBSources() == 1)
                    return gloVar.getNote(); //单机版.
            }
            return "0";
        }
        return WebUser.getOrgNo();
    }
    /**
     * 编号
     */
    public static String getNo() {
        return getItemValue("No");
    }
    public static String getUserID() {
        if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
            return WebUser.getOrgNo() + "_" + WebUser.getNo();
        return WebUser.getNo();
    }

    public static void setNo(String value) throws Exception {
        setItemValue("No", value.trim());
    }

    /**
     * 名称
     */
    public static String getName() {
		String no = bp.web.WebUser.getNo();

		String val = getItemValue("Name");
        if(DataType.IsNullOrEmpty(val))
            val = no;
		if (val == null)
			throw new RuntimeException("@err-002 Name 登录信息丢失。");
		return val;
    }

    public static void setName(String value) throws Exception {
        setItemValue("Name", value);
    }

    /**
     * 运行设备
     */
    public static String getSheBei() throws Exception {
        return "PC";
		/*String no = bp.web.WebUser.getNo();
		String val = GetValFromCookie("SheBei", no, true);
		if (val == null)
		{
			return "PC";
		}
		return val;*/
    }

    public static void setSheBei(String value) throws Exception {
        SetSessionByKey("SheBei", value);
    }

    /**
     * 更新当前管理员的组织SID信息.
     */
    public static void UpdateSIDAndOrgNoSQL() throws Exception {
        String sql = "";
        if (!DBAccess.IsView("Port_Emp")) {
            sql = "UPDATE Port_Emp SET OrgNo='" + WebUser.getOrgNo() + "', FK_Dept='" + WebUser.getDeptNo() + "' WHERE No='" + WebUser.getNo() + "'";
            DBAccess.RunSQL(sql);

            sql = "UPDATE WF_Emp SET OrgNo='" + WebUser.getOrgNo() + "', FK_Dept='" + WebUser.getDeptNo() + "' WHERE No='" + WebUser.getNo() + "'";
            DBAccess.RunSQL(sql);
            return;
        }

        //比如: UPDATE XXX SET bumenbianao='@FK_Dept', zhizhibianhao='@OrgNo',  SID='@SID'  WHERE bianhao='@No'
        sql = bp.sys.base.Glo.getUpdateSIDAndOrgNoSQL();
        if (DataType.IsNullOrEmpty(sql)) {
            return;
        }
        //      throw new Exception("err@系统管理员缺少全局配置变量 AppSetting UpdateSIDAndOrgNoSQL ");

        sql = sql.replace("@FK_Dept", WebUser.getDeptNo());
        sql = sql.replace("@OrgNo", WebUser.getOrgNo());
        sql = sql.replace("@Token", WebUser.getToken());
        sql = sql.replace("@No", WebUser.getNo());
        DBAccess.RunSQL(sql);
    }

    /**
     * SID
     *
     * @throws Exception
     */
    public static String getSID() throws Exception {
        String val = GetValFromCookie("SID", null, true);
        if (val == null) {
            return "";
        }
        return val;
    }

    public static void setSID(String value) throws Exception {
        SetSessionByKey("SID", value);
    }

    /**
     * 设置SID
     * <p>
     * param sid
     *
     * @throws Exception
     */
    public static void SetSID(String sid) throws Exception {
        // 判断是否视图，如果为视图则不进行修改
        if (!DBAccess.IsView("Port_Emp", SystemConfig.getAppCenterDBType())) {
            Paras ps = new Paras();
            ps.SQL = "UPDATE Port_Emp SET SID=" + SystemConfig.getAppCenterDBVarStr() + "SID WHERE No="
                    + SystemConfig.getAppCenterDBVarStr() + "No";
            ps.Add("SID", sid);
            ps.Add("No", WebUser.getNo());
            DBAccess.RunSQL(ps);
        }
        WebUser.setSID(sid);
    }

    /**
     * 所在的组织
     */
    public static String getOrgNo() {
        if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single) {
            return "";
        }
        String val =  getItemValue("OrgNo");
        if (DataType.IsNullOrEmpty(val)) {
            if (WebUser.getNo() == null) {
                throw new RuntimeException("err@登录信息丢失，请重新登录.");
            }

            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS) {
                String no = DBAccess.RunSQLReturnString("SELECT OrgNo FROM Port_Emp WHERE UserID='" + WebUser.getNo() + "'");
                if (DataType.IsNullOrEmpty(no))
                    throw new RuntimeException("err@SAAS模式人员编号为["+WebUser.getNo()+"]的Port_Emp表中组织编号不能为空");
                setItemValue("OrgNo", no);
                return no;
            }

            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.GroupInc) {
                String no = DBAccess.RunSQLReturnString("SELECT OrgNo FROM Port_Emp WHERE No='" + WebUser.getNo() + "'");
                if (DataType.IsNullOrEmpty(no))
                    throw new RuntimeException("err@集团模式人员编号为["+WebUser.getNo()+"]的Port_Emp表中组织编号不能为空");
                setItemValue("OrgNo", no);
                return no;
            }
        }
        return val;
    }

    public static void setOrgNo(String value) {
        setItemValue("OrgNo", value);
    }

    public static String getOrgName() {
        if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single) {
            return "";
        }

        String val = getItemValue("OrgName");
        if (DataType.IsNullOrEmpty(val)) {
            if (WebUser.getNo() == null) {
                throw new RuntimeException("@err-006 OrgName 登录信息丢失，或者在 CCBPMRunModel=0 的模式下不能读取该节点.");
            }

            val = DBAccess.RunSQLReturnString("SELECT Name FROM Port_Org WHERE No='" + WebUser.getOrgNo() + "'");
            setItemValue("OrgName", val);

        }
        if (val == null) {
            val = "";
        }
        return val;
    }
    public static void setOrgName(String value) throws Exception {
        setItemValue("OrgName", value);
    }

    public static String getFWCPostion() {

        String val = getItemValue("FWCPostion");
        if (DataType.IsNullOrEmpty(val)) {
            if (WebUser.getNo() == null) {
                throw new RuntimeException("@err-006 OrgName 登录信息丢失，或者在 CCBPMRunModel=0 的模式下不能读取该节点.");
            }

            String userNo = WebUser.getNo();
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
                userNo = WebUser.getOrgNo()+ "_" + userNo;
            val = DBAccess.RunSQLReturnString("SELECT AtPara FROM WF_Emp WHERE No='" + userNo + "'");
            AtPara atPara = new AtPara(val);
            val = atPara.GetValStrByKey("FWCPostion");
            setItemValue("FWCPostion", val);

        }
        if (DataType.IsNullOrEmpty(val))
            val = "bottom";
        return val;
    }
    public static void setFWCPostion(String value) throws Exception {
        setItemValue("FWCPostion", value);
    }


    /**
     * 手机号
     */
    public static String getTel() throws Exception {
        String val = getItemValue("Tel");
        if (val == null) {
            if (WebUser.getNo() == null) {
                throw new RuntimeException("@登录信息丢失，请你确认是否启用了cookie? ");
            }

            String sql = "SELECT Tel FROM Port_Emp WHERE No='" + WebUser.getNo() + "'";
            String tel = DBAccess.RunSQLReturnStringIsNull(sql, null);

            setItemValue("Tel", tel);
            return tel;
        }
        return val;
    }

    public static void setTel(String value) throws Exception {
        setItemValue("Tel", value);
    }

    /**
     * 域
     */
    public static String getDomainExt() throws Exception {
        String val = getItemValue("DomainExt");
        if (val == null) {
            throw new RuntimeException("@err-003 DomainExt 登录信息丢失。");
        }
        return val;
    }

    public static void setDomainExt(String value) throws Exception {
        setItemValue("DomainExt", value);
    }

    public static Stations getHisStations() throws Exception {
        Stations sts = new Stations();
        QueryObject qo = new QueryObject(sts);
        if(SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
            qo.AddWhereInSQL("No", "SELECT FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" +WebUser.getUserID()+ "'");
        else
        qo.AddWhereInSQL("No", "SELECT FK_Station FROM Port_DeptEmpStation WHERE FK_Emp='" + WebUser.getNo() + "'");
        qo.DoQuery();

        return sts;
    }

    /**
     * 是否是授权状态
     */
    public static boolean getIsAuthorize() throws Exception {
        if (getAuth() == null || getAuth().equals("")) {
            return false;
        }
        return true;
    }

    /**
     * 使用授权人ID
     */
    public static String getAuthName() throws Exception {
        return getItemValue("AuthName");
		/*String val = GetValFromCookie("AuthName", null, false);
		if (val == null)
		{
			val = GetSessionByKey("AuthName", null);
		}
		return val;*/
    }

    public static void setAuthName(String value) throws Exception {
            setItemValue("AuthName", value);

    }

    /**
     * 获取唯一标识
     *
     * @return
     */
    // Kept for backward compatibility; delegates to getSessionToken.
    private static String getIp() { return getSessionToken(); }
    //第一次登录 0:否  1：是
    public static String getIsFirstLogin() {
        return getItemValue("IsFirstLogin");
    }
    //需要强制改密码 0:否  1：是
    public static String getIsPassWordChange()  {
        return  getItemValue("IsPassWordChange");
    }
    public static String getRoles() {
        List<String>list=new ArrayList<>();
        String sql="select FK_Station from Port_DeptEmpStation where FK_Emp='"+getNo()+"'";
        DataTable rlist= DBAccess.RunSQLReturnTable(sql);
        for(DataRow row: rlist.Rows){
          String role=  row.getValue(0).toString();
            list.add(role);
        }
        return String.join(",", list);
    }

    //第一次登录
    public static void setIsFirstLogin(String is)  {
        setItemValue("IsFirstLogin", is);
    }
    //需要强制改密码 0:否  1：是
    public static void setIsPassWordChange(String is)  {
        setItemValue("IsPassWordChange", is);
    }

    /**
     设置临时变量.

     @param key 不重复的标记
     @param vals 值
     */
    public static void TempValSaveByKey(String key, String vals) throws Exception {
        UserRegedit en = new UserRegedit();
        String mypk = WebUser.getUserID() + "_" + key;
        en.setMyPK(mypk);
        if (en.RetrieveFromDBSources() == 0)
        {
            en.setCfgKey("TempVar");
            en.SetValByKey("Vals", vals);
            en.Insert();
        }
        else
        {
            en.SetValByKey("Vals", vals);
            en.Update();
        }
    }
    /**
     获得临时变量
     @param key 不重复的值
     @return
     */

    public static String TempValGetByKey(String key) throws Exception {
        return TempValGetByKey(key, "");
    }

    //C# TO JAVA CONVERTER NOTE: Java does not support optional parameters. Overloaded method(s) are created above:
//ORIGINAL LINE: public static string TempValGetByKey(string key, string isNullValsAs = "")
    public static String TempValGetByKey(String key, String isNullValsAs) throws Exception {
        UserRegedit en = new UserRegedit();
        String mypk = WebUser.getUserID() + "_" + key;
        en.setMyPK(mypk);
        if (en.RetrieveFromDBSources() == 0)
        {
            return isNullValsAs;
        }
        return en.getVals();
    }

}
