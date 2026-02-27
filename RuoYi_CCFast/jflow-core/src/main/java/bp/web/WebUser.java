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
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.redisson.api.RBucket;

import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import java.net.URLDecoder;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * User 的摘要说明。
 */
public class WebUser {

    // Track user for non-web fallbacks (legacy). Required for backward compatibility.
    private static String currentUser = "";

    private static final Logger logger = LoggerFactory.getLogger(WebUser.class);

    public static void setCurrentUser(String no){
        currentUser = no;
    }

    public static String getCurrentUser(){
        return currentUser;
    }

    private static RedissonClient redisson = ContextHolderUtils.getRedisson();

    public static String redisKey = SystemConfig.getRedisCacheKey("WebUserCache");
    private static String redisBucketPrefix = SystemConfig.getRedisCacheKey("WebUser:");
    private static RMapCache<String, Object> _WebUser_Cache;
    public static RMapCache<String, Object> getWebUser_Redis() {
        if (_WebUser_Cache == null) {
            _WebUser_Cache = redisson.getMapCache(redisKey);
        }
        return _WebUser_Cache;
    }

    private static String bucketKey(String token) { return redisBucketPrefix + token; }
    private static RBucket<Map<String, ?>> getBucket(String token) { return redisson.getBucket(bucketKey(token)); }
    private static void writeSnapshotToRedis(String token, Map<String, ?> snap) {
        if (DataType.IsNullOrEmpty(token) || snap == null) return;
        int ttlMin = getTokenActiveMinutesCfg();
        
        try { 
            // 检查key是否已存在，如果存在则先删除再重新设置以确保TTL刷新
            String webUserKey = "WebUser_" + token;
            if (getWebUser_Redis().containsKey(webUserKey)) {
                getWebUser_Redis().remove(webUserKey);
            }
            getWebUser_Redis().put(webUserKey, new HashMap<>(snap), ttlMin, TimeUnit.MINUTES); 
        } catch (Exception ignore) {}
        
        try { 
            // 同样处理bucket key
            if (getBucket(token).isExists()) {
                getBucket(token).delete();
            }
            getBucket(token).set(new HashMap<>(snap), ttlMin, TimeUnit.MINUTES); 
        } catch (Exception ignore) {}
    }
    private static Map<String, ?> readSnapshotFromRedis(String token) {
        if (DataType.IsNullOrEmpty(token)) return null;
        try {
            Object v = getBucket(token).get();
            if (v instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, ?> map = (Map<String, ?>) v;
                return map;
            }
        } catch (Exception ignore) {}
        try {
            Object v2 = getWebUser_Redis().get("WebUser_" + token);
            if (v2 instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, ?> map = (Map<String, ?>) v2;
                return map;
            }
        } catch (Exception ignore) {}
        return null;
    }
    private static void removeSnapshotFromRedis(String token) {
        if (DataType.IsNullOrEmpty(token)) return;
        
        try { 
            // 清理WebUserCache中的key
            String webUserKey = "WebUser_" + token;
            getWebUser_Redis().remove(webUserKey); 
            try { bp.da.Log.DebugWriteInfo("WebUser.logout: removed WebUserCache key: " + webUserKey); } catch (Exception ignore) {}
        } catch (Exception ignore) {}
        
        try { 
            // 清理对应的bucket
            if (getBucket(token).isExists()) {
                getBucket(token).delete();
                try { bp.da.Log.DebugWriteInfo("WebUser.logout: removed bucket: " + bucketKey(token)); } catch (Exception ignore) {}
            }
        } catch (Exception ignore) {}
    }

    // 获取Token有效期（分钟），缺省300，与Port_Token/WF_Emp中NextTime(300)保持一致。
    private static int getTokenActiveMinutesCfg() {
        try {
            String v = SystemConfig.GetValByKey("TokenActiveMinutes", "300");
            return Integer.parseInt(v);
        } catch (Exception ignore) {
            return 300;
        }
    }

    // Centralized, safer retrieval of the current session token from request/cookie/attr.
    private static String getSessionToken() {
        // 0) Per-request override if present ensures single-token consistency.
        String forced = UserContextHolder.getRequestToken();
        if (!DataType.IsNullOrEmpty(forced)) return forced;

        // 1) Require a real web request to read token; never touch DB/WFEmp here.
        HttpServletRequest request = ContextHolderUtils.getRequest();
        if (request == null) {
            // Non-web context: return empty to avoid recursive dependency on WebUser/WFEmp/DB.
            return "";
        }

        String token = null;
        // Prefer per-request attribute (set by controller when token comes via query/header)
        try {
            Object obj = request.getAttribute("Token");
            if (obj != null) token = String.valueOf(obj);
        } catch (Exception ignore) {}

        // Authorization: Bearer <token> / Token <token>
        if (DataType.IsNullOrEmpty(token)) {
            try {
                String auth = request.getHeader("Authorization");
                if (DataType.IsNullOrEmpty(auth)) auth = request.getHeader("authorization");
                if (!DataType.IsNullOrEmpty(auth)) {
                    String v = auth.trim();
                    String low = v.toLowerCase(java.util.Locale.ROOT);
                    if (low.startsWith("bearer ")) {
                        token = v.substring(7).trim();
                    } else if (low.startsWith("token ")) {
                        token = v.substring(6).trim();
                    }
                }
            } catch (Exception ignore) {}
        }

        // Then header
        if (DataType.IsNullOrEmpty(token)) {
            try { token = request.getHeader("Token"); } catch (Exception ignore) {}
        }
        if (DataType.IsNullOrEmpty(token)) {
            try { token = request.getHeader("token"); } catch (Exception ignore) {}
        }
        // 不支持自定义扩展头，避免扩散复杂度
        // Then query parameter (?Token=...)
        if (DataType.IsNullOrEmpty(token)) {
            try { token = request.getParameter("Token"); } catch (Exception ignore) {}
        }
        if (DataType.IsNullOrEmpty(token)) {
            try { token = request.getParameter("token"); } catch (Exception ignore) {}
        }
        // Finally cookie (prefer enhanced to leverage ThreadLocal backup from CookieBackupFilter)
        if (DataType.IsNullOrEmpty(token)) {
            try {
                Cookie cookie = ContextHolderUtils.getEnhancedCookie("Token");
                if (cookie != null) token = cookie.getValue();
            } catch (Exception ignore) {}
        }

        // 注意：不要在此做 DB 兜底（如通过构造 WFEmp 读取 Token_PC），
        // 该行为会在 Redis 元数据构建期间触发递归：
        // EnMap -> SysEnums/语言 -> WebUser -> WFEmp -> EnMap ... 最终导致 StackOverflowError。
        // 无请求上下文或无 Token 时，保持返回空字符串。
        // 非 Web 场景下如确需 Token，请调用方显式设置 UserContextHolder.setRequestToken(...) 或在登录流程中设置。
        // 统一清理无效占位
        if (token == null) return "";
        String t = token.trim();
        if ("null".equalsIgnoreCase(t) || "undefined".equalsIgnoreCase(t)) return "";
        return t;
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
            paras.SQL = new StringBuilder("SELECT FK_Dept FROM Port_DeptEmp WHERE FK_Emp=")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("FK_Emp")
				.toString();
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
                // 在写入新session前，先清理可能存在的旧keys（防止重复累积）
                cleanupExistingUserKeys(ip, __no);
                writeSnapshotToRedis(ip, ht);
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
    @SuppressWarnings("unchecked")
    public static String GetSessionByKey(String key, String isNullAsVal) {

        if (getIsBSMode() && ContextHolderUtils.getInstance() != null
                && ContextHolderUtils.getSession() != null) {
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
        logger.info("logout trigger");
        final String token = getSessionToken();
        final String userNo = getNo();

        // 1) 令牌作废（DB层 REPLACE 将 Token_PC 切换为新值）
        if (!DataType.IsNullOrEmpty(token) && !DataType.IsNullOrEmpty(userNo)) {
            invalidateToken(token, userNo);
        }

        // 2) 移除Redis中的用户快照（增强清理逻辑，防止key累积）
        if (SystemConfig.getRedisIsEnable()) {
            evictRedisEnhanced(token, userNo);
        }

        // 3) 清理服务器状态（非Redis场景）
        clearServerState();

        // 4) 清理ThreadLocal上下文
        UserContextHolder.clear();

        // 5) 清理请求级token (如果方法存在则调用)
        try {
            UserContextHolder.clearRequestToken();
        } catch (Exception e) {
            // 方法不存在时忽略
        }
    }

    /**
     * 获取用户的当前token（从数据库，用于退出登录时的清理）
     * @param userNo 用户编号
     * @return token，如果无法获取则返回空字符串
     */
    private static String getTokenFromDB(String userNo) {
        if (DataType.IsNullOrEmpty(userNo)) return "";
        
        try {
            String sql = new StringBuilder("SELECT AtPara FROM WF_Emp WHERE No = ")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("No")
				.toString();
            bp.da.Paras paras = new bp.da.Paras();
            paras.SQL = sql;
            paras.Add("No",userNo);
            String atPara = bp.da.DBAccess.RunSQLReturnString(paras);
            
            if (DataType.IsNullOrEmpty(atPara)) return "";
            
            // 解析AtPara中的@Token_PC
            bp.da.AtPara ap = new bp.da.AtPara(atPara);
            String token = ap.GetValStrByKey("Token_PC");
            return DataType.IsNullOrEmpty(token) ? "" : token;
            
        } catch (Exception e) {
            try { bp.da.Log.DebugWriteInfo("getTokenFromDB failed for user=" + userNo + ": " + e.getMessage()); } catch (Exception ignore) {}
            return "";
        }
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

    /**
     * 增强的Redis清理方法，防止key累积
     * @param token 当前token（从web context获取）
     * @param userNo 用户编号
     */
    private static void evictRedisEnhanced(String token, String userNo) {
        if (!SystemConfig.getRedisIsEnable()) return;
        
        try {
            int cleanedCount = 0;
            
            // 1) 如果web context的token为空，尝试从数据库获取
            if (DataType.IsNullOrEmpty(token) && !DataType.IsNullOrEmpty(userNo)) {
                token = getTokenFromDB(userNo);
                logger.info("WebUser.logout: got token from DB: {} for user: {}", token, userNo);
                if (!DataType.IsNullOrEmpty(token)) {
                    try { bp.da.Log.DebugWriteInfo("WebUser.logout: got token from DB: " + token + " for user: " + userNo); } catch (Exception ignore) {}
                }
            }
            
            // 2) 删除当前token相关的keys
            if (!DataType.IsNullOrEmpty(token)) {
                removeSnapshotFromRedis(token);
                cleanedCount++;
            }
            
            // 3) 如果有userNo，清理该用户的所有过期keys（防止累积）
            if (!DataType.IsNullOrEmpty(userNo)) {
                cleanedCount += cleanupAllUserKeysFromRedis(userNo);
            }
            
            try { 
                bp.da.Log.DebugWriteInfo("WebUser.logout: enhanced Redis cleanup completed for user=" + userNo + ", token=" + token + ", cleaned " + cleanedCount + " keys"); 
            } catch (Exception ignore) {}
            
        } catch (Exception e) {
            try { 
                bp.da.Log.DebugWriteInfo("WebUser.logout: enhanced Redis cleanup failed: " + e.getMessage()); 
            } catch (Exception ignore) {}
        }
    }
    
    /**
     * 清理指定用户在Redis中的所有相关keys
     * @param userNo 用户编号
     * @return 清理的key数量
     */
    private static int cleanupAllUserKeysFromRedis(String userNo) {
        if (DataType.IsNullOrEmpty(userNo)) return 0;
        
        int cleanedCount = 0;
        try {
            // 1) 清理WebUser_* keys
            for (Object k : getWebUser_Redis().keySet()) {
                if (k == null) continue;
                String ks = String.valueOf(k);
                if (!ks.startsWith("WebUser_")) continue;
                
                try {
                    Object v = getWebUser_Redis().get(k);
                    if (v instanceof Map) {
                        Object no = ((Map<?, ?>) v).get("No");
                        if (no != null && userNo.equals(String.valueOf(no))) {
                            getWebUser_Redis().remove(k);
                            // 同时清理对应的bucket
                            String tokenGuess = ks.substring("WebUser_".length());
                            if (getBucket(tokenGuess).isExists()) {
                                getBucket(tokenGuess).delete();
                            }
                            cleanedCount++;
                            try { bp.da.Log.DebugWriteInfo("WebUser.logout: cleaned user key: " + ks + " for user: " + userNo); } catch (Exception ignore) {}
                        }
                    }
                } catch (Exception ignore) {}
            }
            
            // 2) 清理所有bucket keys（二次扫描确保清理干净）
            Iterable<String> bucketKeys = redisson.getKeys().getKeysByPattern(redisBucketPrefix + "*");
            for (String bk : bucketKeys) {
                try {
                    if (!bk.startsWith(redisBucketPrefix)) continue;
                    String tokenGuess = bk.substring(redisBucketPrefix.length());
                    Object v = getBucket(tokenGuess).get();
                    if (v instanceof Map) {
                        Object no = ((Map<?, ?>) v).get("No");
                        if (no != null && userNo.equals(String.valueOf(no))) {
                            getBucket(tokenGuess).delete();
                            // 确保对应的WebUserCache key也被清理
                            getWebUser_Redis().remove("WebUser_" + tokenGuess);
                            cleanedCount++;
                            try { bp.da.Log.DebugWriteInfo("WebUser.logout: cleaned bucket: " + bk + " for user: " + userNo); } catch (Exception ignore) {}
                        }
                    }
                } catch (Exception ignore) {}
            }
            
            // 3) 从数据库获取用户的token并强制清理（兜底方案）
            String dbToken = getTokenFromDB(userNo);
            if (!DataType.IsNullOrEmpty(dbToken)) {
                if (getWebUser_Redis().containsKey("WebUser_" + dbToken)) {
                    getWebUser_Redis().remove("WebUser_" + dbToken);
                    cleanedCount++;
                    try { bp.da.Log.DebugWriteInfo("WebUser.logout: force cleaned DB token key: WebUser_" + dbToken + " for user: " + userNo); } catch (Exception ignore) {}
                }
                if (getBucket(dbToken).isExists()) {
                    getBucket(dbToken).delete();
                    cleanedCount++;
                    try { bp.da.Log.DebugWriteInfo("WebUser.logout: force cleaned DB token bucket: " + bucketKey(dbToken) + " for user: " + userNo); } catch (Exception ignore) {}
                }
            }
            
            try { bp.da.Log.DebugWriteInfo("WebUser.logout: cleanupAllUserKeys completed for user=" + userNo + ", cleaned " + cleanedCount + " keys"); } catch (Exception ignore) {}
            
        } catch (Exception e) {
            // 清理失败不影响主流程
            try { bp.da.Log.DebugWriteInfo("cleanupAllUserKeysFromRedis failed: " + e.getMessage()); } catch (Exception ignore) {}
        }
        
        return cleanedCount;
    }
    
    /**
     * 在创建新session前清理已存在的用户keys（防止重复累积）
     * @param currentToken 当前token
     * @param userNo 用户编号
     */
    private static void cleanupExistingUserKeys(String currentToken, String userNo) {
        if (!SystemConfig.getRedisIsEnable()) return;
        if (DataType.IsNullOrEmpty(userNo)) return;
        
        try {
            // 清理该用户的所有旧keys，但保留当前token的key（避免删除正在使用的）
            for (Object k : getWebUser_Redis().keySet()) {
                if (k == null) continue;
                String ks = String.valueOf(k);
                if (!ks.startsWith("WebUser_")) continue;
                
                String tokenGuess = ks.substring("WebUser_".length());
                // 跳过当前token
                if (currentToken.equals(tokenGuess)) continue;
                
                try {
                    Object v = getWebUser_Redis().get(k);
                    if (v instanceof Map) {
                        Object no = ((Map<?, ?>) v).get("No");
                        if (no != null && userNo.equals(String.valueOf(no))) {
                            getWebUser_Redis().remove(k);
                            getBucket(tokenGuess).delete();
                        }
                    }
                } catch (Exception ignore) {}
            }
            
            // 同样清理bucket中的旧keys
            Iterable<String> bucketKeys = redisson.getKeys().getKeysByPattern(redisBucketPrefix + "*");
            for (String bk : bucketKeys) {
                try {
                    if (!bk.startsWith(redisBucketPrefix)) continue;
                    String tokenGuess = bk.substring(redisBucketPrefix.length());
                    // 跳过当前token
                    if (currentToken.equals(tokenGuess)) continue;
                    
                    Object v = getBucket(tokenGuess).get();
                    if (v instanceof Map) {
                        Object no = ((Map<?, ?>) v).get("No");
                        if (no != null && userNo.equals(String.valueOf(no))) {
                            getBucket(tokenGuess).delete();
                        }
                    }
                } catch (Exception ignore) {}
            }
            
        } catch (Exception e) {
            // 清理失败不影响登录流程
            try { bp.da.Log.DebugWriteInfo("cleanupExistingUserKeys failed: " + e.getMessage()); } catch (Exception ignore) {}
        }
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
            Map<String, ?> obj = (Map<String, ?>) readSnapshotFromRedis(tok);
            if (obj == null) return "";
            if (obj instanceof Map) {
                Object v = obj.get(item);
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
            Object obj = readSnapshotFromRedis(tok);
            Map<String, Object> newMap = new HashMap<>();
            if (obj instanceof Map) {
                for (Map.Entry<?,?> e : ((Map<?,?>) obj).entrySet()) {
                    if (e.getKey() != null && e.getValue() != null)
                        newMap.put(String.valueOf(e.getKey()), e.getValue());
                }
            }
            newMap.put(item, value);
            // 回写至Redis，并刷新TTL
            writeSnapshotToRedis(tok, newMap);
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
            Map<String, ?> obj = readSnapshotFromRedis(tok);
            Map<String, Object> merged = new HashMap<>();
            if (obj != null) { merged.putAll(obj); }
            for (Map.Entry<String, String> e : items.entrySet()) {
                merged.put(e.getKey(), e.getValue() == null ? "" : e.getValue());
            }
            // 回写至Redis，并刷新TTL
            writeSnapshotToRedis(tok, merged);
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
                Map<String, ?> raw = readSnapshotFromRedis(token);
                if (raw != null) {
                    for (Map.Entry<String, ?> e : raw.entrySet()) {
                        if (e.getKey() != null && e.getValue() != null)
                            map.put(e.getKey(), String.valueOf(e.getValue()));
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
                writeSnapshotToRedis(value, snap);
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
            Cookie cookie = ContextHolderUtils.getEnhancedCookie(valKey);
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
            Log.DebugWriteError(e2.getMessage());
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
        bp.da.AtPara ap = new bp.da.AtPara(keyVals);
        for (String key : ap.getHisHT().keySet()) {
            ContextHolderUtils.addCookie(key, ap.GetValStrByKey(key));
        }
    }
   //是否管理员（包括二级）
    public static boolean getIsAdmin() {
        if (WebUser.getNo() != null &&( WebUser.getNo().equals("admin") || WebUser.getNo().equals("system")))
            return true;

        // SAAS版本. 集团版
        if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single) {
            String sql = "SELECT FK_Emp FROM Port_OrgAdminer WHERE FK_Emp='" + WebUser.getUserID() + "' AND OrgNo='"
                    + WebUser.getOrgNo() + "'";
            if (DBAccess.RunSQLReturnTable(sql).Rows.size() == 0) {
                return false;
            }
            return true;
        }

        try{
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single) {
                String sql = "SELECT FK_Emp FROM Port_OrgAdminer WHERE FK_Emp='" + WebUser.getNo() + "'";
                if (DBAccess.RunSQLReturnTable(sql).Rows.size() > 0) {
                    return true;
                }
                //旧版
                GloVar gloVar = new GloVar();
                gloVar.setNo(WebUser.getNo() + "_Adminer");
                if(gloVar.RetrieveFromDBSources()==0){
                    String sqll = "SELECT FK_Emp FROM Port_OrgAdminer WHERE FK_Emp='" + WebUser.getUserID() + "'";
                    if (DBAccess.RunSQLReturnTable(sqll).Rows.size() != 0)
                        return true;
                  return false; //单机版.
                }
                return true;
            }
        }catch(Exception e){
            throw new RuntimeException(e.getMessage());
        }



        return false;
    }
    //是否二级管理员
    public static boolean getIsAdmin2() {
        if (WebUser.getNo() != null &&( WebUser.getNo().equals("admin") || WebUser.getNo().equals("system")))
            return false;
        // SAAS版本. 集团版
        if (SystemConfig.getCCBPMRunModel() != CCBPMRunModel.Single) {
            String sql = "SELECT FK_Emp FROM Port_OrgAdminer WHERE FK_Emp='" + WebUser.getNo() + "' AND OrgNo='"
                    + WebUser.getOrgNo() + "'";
            int rt=DBAccess.RunSQLReturnTable(sql).Rows.size();
            sql = "SELECT adminer FROM port_org WHERE adminer='" + WebUser.getUserID() + "' AND No='"
                    + WebUser.getOrgNo() + "'";
            int rto=DBAccess.RunSQLReturnTable(sql).Rows.size();
            if (rt==1 && rto==0)
                return true;
         }
        //单组织
        try{
            if (SystemConfig.getCCBPMRunModel() == CCBPMRunModel.Single) {
                String sql = "SELECT FK_Emp FROM Port_OrgAdminer WHERE FK_Emp='" + WebUser.getNo() + "'";
                if (DBAccess.RunSQLReturnTable(sql).Rows.size() > 0) {
                    return true;
                }
                //旧版
                GloVar gloVar = new GloVar();
                gloVar.setNo(WebUser.getNo() + "_Adminer");
                if(gloVar.RetrieveFromDBSources()>0)
                 return true;
            }
        }catch(Exception e){
            throw new RuntimeException(e.getMessage());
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
            ps.SQL = new StringBuilder("UPDATE Port_Emp SET SID=")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("SID WHERE No=")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("No")
				.toString();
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
            bp.da.AtPara atPara = new bp.da.AtPara(val);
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
     * 工具栏位置（top/bottom）
     */
    public static String getToolBarPosition() {
        String val = getItemValue("ToolBarPosition");
        if (DataType.IsNullOrEmpty(val)) {
            if (WebUser.getNo() == null) {
                throw new RuntimeException("@err-006 OrgName 登录信息丢失，或者在 CCBPMRunModel=0 的模式下不能读取该节点.");
            }

            String userNo = WebUser.getNo();
            if (bp.difference.SystemConfig.getCCBPMRunModel() == CCBPMRunModel.SAAS)
                userNo = WebUser.getOrgNo()+ "_" + userNo;
            val = DBAccess.RunSQLReturnString("SELECT AtPara FROM WF_Emp WHERE No='" + userNo + "'");
            bp.da.AtPara atPara = new bp.da.AtPara(val);
            val = atPara.GetValStrByKey("ToolBarPosition");
            setItemValue("ToolBarPosition", val);
        }
        if (DataType.IsNullOrEmpty(val))
            val = "top";
        return val;
    }
    public static void setToolBarPosition(String value) throws Exception {
        setItemValue("ToolBarPosition", value);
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

    /**
     * 第一次登录 0:否  1：是
     */
    public static String getIsFirstLogin() {
        return getItemValue("IsFirstLogin");
    }
    /**
     * 需要强制改密码 0:否  1：是
     */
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
