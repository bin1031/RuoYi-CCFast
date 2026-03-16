package bp.da;

import java.io.File;
import java.io.Serializable;
import java.nio.charset.StandardCharsets;
import java.util.Hashtable;
import java.util.concurrent.ConcurrentHashMap;

import bp.difference.ContextHolderUtils;
import bp.difference.SystemConfig;
import bp.en.*;
import bp.tools.ConvertTools;
import bp.tools.Rand;
import org.redisson.api.RedissonClient;
import org.redisson.api.RMapCache;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Cache 的摘要说明。
 */
public class Cache  implements Serializable {

    private static final long serialVersionUID = 1L;
    private static final Logger Log = LoggerFactory.getLogger(Cache.class);

    public Cache() {
    }
    private static   RedissonClient redisson = ContextHolderUtils.getRedisson();
    //定义redis存储的key值
    private static String bsCacheKey = SystemConfig.getRedisCacheKey("BSCache");
    // Bill_Cache 单据模板Cache.
    private static String billCacheKey = SystemConfig.getRedisCacheKey("BillCache");
    private static String sqlCacheKey = SystemConfig.getRedisCacheKey("SQLCache");
    private static String ensDataCacheKey = SystemConfig.getRedisCacheKey("EnsDataCache");
    private static String ensCacheExtKey = SystemConfig.getRedisCacheKey("EnsDataCacheExt");
    private static String mapCacheKey = SystemConfig.getRedisCacheKey("MapCache");
    private static final String tsMapCacheKey = SystemConfig.getRedisCacheKey("MapCacheTS");
    private static final String userLockKey = SystemConfig.getRedisCacheKey("UserLock");
    private static final String verifycodeKey = SystemConfig.getRedisCacheKey("verifycode");

    // 记录失败次数
    private static Hashtable failRecord = new Hashtable();
    // 记录锁定用户
    private static Hashtable lockTable = new Hashtable();
    //记录验证码
    private static Hashtable verifycode = new Hashtable();

    //定义redis
    private static RMapCache<Object,Object> _BS_Cache_Redis;
    private static RMapCache<Object,Object> _Bill_Cache_Redis;
    private static RMapCache<Object,Object> _SQL_Cache_Redis;
    private static RMapCache<Object,Object> _EnsData_Cache_Redis;
    private static RMapCache<Object,Object> _EnsData_Cache_Ext_Redis;
    private static RMapCache<Object,Object> _Map_Cache_Redis;
    private static RMapCache<String, java.util.Map<String, Object>> _Map_CacheTS_Redis;
    //#存储登录密码错误次数信息
    private static RMapCache<String, Object> _UserLock_Redis;
    //#存储验证码
    private static RMapCache<String, Object> _verifycode_Redis;
    //不启用redis的存储
    private static Hashtable<String, Object> _BS_Cache = new Hashtable<>();
    private static Hashtable<String, Object> _Bill_Cache = new Hashtable<>();
    private static Hashtable<String, Object> _SQL_Cache = new Hashtable<>();
    private static Hashtable<String, Object> _EnsData_Cache = new Hashtable<>();
    private static Hashtable<String, Object> _EnsData_Cache_Ext = new Hashtable<>();
    private static Hashtable<String, Object> _Map_Cache = new Hashtable<String, Object>();
    private static ConcurrentHashMap<String, Map> _Map_CacheTS = null;
    public static void ClearCache(){
        if (SystemConfig.getRedisIsEnable()) {
            getBS_Cache_Redis().clear();
            getBill_Cache_Redis().clear();
            getSQL_Cache_Redis().clear();
            getEnsData_Cache_Redis().clear();
            getEnsData_Cache_Ext_Redis().clear();
            getUserLockRedis().clear();
            getVerifyCodeRedis().clear();
            return;
        }
        if (_BS_Cache != null) {
            _BS_Cache.clear();
        }
        if (_SQL_Cache != null) {
            _SQL_Cache.clear();
        }
        if (_EnsData_Cache != null) {
            _EnsData_Cache.clear();
        }
        if (_EnsData_Cache_Ext != null) {
            _EnsData_Cache_Ext.clear();
        }
        if (_Bill_Cache != null) {
            _Bill_Cache.clear();
        }
    }
//    public static void ClearCache() {
//        ClearNotContainMapCache();
//        if (SystemConfig.getRedisIsEnable()) {
//            getMap_Cache_Redis().clear();
//            getMapCacheRedsTS().clear();
//            return;
//        }
//        if (_Map_Cache != null) {
//            _Map_Cache.clear();
//        }
//    }
    public static void ClearCache(String enName) {
        if(SystemConfig.getRedisIsEnable()){
            getBS_Cache_Redis().remove(enName);
            getBill_Cache_Redis().remove(enName);
            getSQL_Cache_Redis().remove(enName);
            getEnsData_Cache_Redis().remove(enName);
            getEnsData_Cache_Ext_Redis().remove(enName);
            //getMap_Cache_Redis().remove(enName);
            //getMapCacheRedsTS().remove(enName);
            getUserLockRedis().clear();
            getVerifyCodeRedis().clear();
            return;
        }
        if (_BS_Cache != null) {
            if (_BS_Cache.containsKey(enName) == true)
                _BS_Cache.remove(enName);
        }
        if (_SQL_Cache != null) {
            if (_SQL_Cache.containsKey(enName) == true)
                _SQL_Cache.remove(enName);
        }

        if (_EnsData_Cache != null) {
            if (_EnsData_Cache.containsKey(enName) == true)
                _EnsData_Cache.remove(enName);
        }
//        if (_Map_Cache != null) {
//            if (_Map_Cache.containsKey(enName) == true)
//                _Map_Cache.remove(enName);
//        }
        if (_EnsData_Cache_Ext != null) {
            if (_EnsData_Cache_Ext.containsKey(enName) == true)
                _EnsData_Cache_Ext.remove(enName);
        }
        if (_Bill_Cache != null) {
            if (_Bill_Cache.containsKey(enName) == true)
                _Bill_Cache.remove(enName);
        }
//        if (_Map_CacheTS != null) {
//            if (_Map_CacheTS.containsKey(enName) == true)
//                _Map_CacheTS.remove(enName);
//        }
    }

    // BS_Cache
    public static Hashtable<String, Object> getBS_Cache() {
        if (_BS_Cache == null) {
            _BS_Cache = new Hashtable();
        }
        return _BS_Cache;
    }
    public static RMapCache<Object,Object> getBS_Cache_Redis(){
        if (_BS_Cache_Redis == null) {
            _BS_Cache_Redis = redisson.getMapCache(bsCacheKey);
        }
        return _BS_Cache_Redis;
    }

    //单据的存储
    public static Hashtable<String, Object> getBill_Cache() {
        if (_Bill_Cache == null) {
            _Bill_Cache = new Hashtable();
        }
        return _Bill_Cache;
    }
    public static RMapCache<Object,Object> getBill_Cache_Redis() {
        if (_Bill_Cache_Redis == null) {
            _Bill_Cache_Redis = redisson.getMapCache(billCacheKey);
        }
        return _Bill_Cache_Redis;
    }
    public static Object GetBillCache(String clName){
        if(SystemConfig.getRedisIsEnable())
            return getBill_Cache_Redis().get(clName);
        else
            return getBill_Cache().get(clName);
    }
    public static void setBill_Cache(String clName, Object paras ) {
        if (clName == null)
            return;
        if (paras == null) {
            if(SystemConfig.getRedisIsEnable())
                getBill_Cache_Redis().remove(clName);
            else
                getBill_Cache().remove(clName);
            return;
        }
        if(SystemConfig.getRedisIsEnable())
            getBill_Cache_Redis().put(clName, paras);
        else
            getBill_Cache().put(clName, paras);
    }

    // SQL Cache
    public static Hashtable<String, Object> getSQL_Cache() {

        if (_SQL_Cache == null) {
            _SQL_Cache = new Hashtable<String, Object>();
        }
        return _SQL_Cache;
    }
    public static RMapCache getSQL_Cache_Redis() {
        if (_SQL_Cache_Redis == null) {
            _SQL_Cache_Redis = redisson.getMapCache(sqlCacheKey);
        }
        return _SQL_Cache_Redis;
    }
    public static Hashtable<String, Object> getEnsData_Cache() {
        if (_EnsData_Cache == null) {
            _EnsData_Cache = new Hashtable<String, Object>();
        }
        return _EnsData_Cache;
    }
    public static RMapCache getEnsData_Cache_Redis() {
        if (_EnsData_Cache_Redis == null) {
            _EnsData_Cache_Redis = redisson.getMapCache(ensDataCacheKey);
        }
        return _EnsData_Cache_Redis;
    }

    public static Hashtable<String, Object> getEnsData_Cache_Ext() {
        if (_EnsData_Cache_Ext == null) {
            _EnsData_Cache_Ext = new Hashtable<String, Object>();
        }
        return _EnsData_Cache_Ext;
    }
    public static RMapCache getEnsData_Cache_Ext_Redis() {
        if (_EnsData_Cache_Ext_Redis == null) {
            _EnsData_Cache_Ext_Redis = redisson.getMapCache(ensCacheExtKey);
        }
        return _EnsData_Cache_Ext_Redis;
    }
    public static Hashtable<String, Object> getMap_Cache() {
        if (_Map_Cache == null) {
            _Map_Cache = new Hashtable<String, Object>();
        }
        return _Map_Cache;
    }
    public static RMapCache getMap_Cache_Redis() {
        if (_Map_Cache_Redis == null) {
            _Map_Cache_Redis = redisson.getMapCache(mapCacheKey);
        }
        return _Map_Cache_Redis;
    }
    public static ConcurrentHashMap<String, Map> getMapCacheTS() {
        if (_Map_CacheTS == null)
            _Map_CacheTS = new ConcurrentHashMap<>();
        return _Map_CacheTS;
    }

    public static RMapCache<String, java.util.Map<String, Object>> getMapCacheRedsTS() {
        if (SystemConfig.getRedisIsEnable())
            _Map_CacheTS_Redis =redisson.getMapCache(tsMapCacheKey);
        return _Map_CacheTS_Redis;
    }
    public static RMapCache<String, Object> getUserLockRedis() {
        if (SystemConfig.getRedisIsEnable())
            _UserLock_Redis =redisson.getMapCache(userLockKey);
        return _UserLock_Redis;
    }
    public static RMapCache<String, Object> getVerifyCodeRedis() {
        if (SystemConfig.getRedisIsEnable())
            _verifycode_Redis =redisson.getMapCache(verifycodeKey);
        return _verifycode_Redis;
    }

    public static SQLCache GetSQL(String clName) {
        if(SystemConfig.getRedisIsEnable()){
            SQLCache tempVar = (SQLCache)getSQL_Cache_Redis().get(clName);
            return (SQLCache) ((tempVar instanceof SQLCache) ? tempVar : null);
        }
        SQLCache tempVar = (SQLCache) getSQL_Cache().get(clName);
        return (SQLCache) ((tempVar instanceof SQLCache) ? tempVar : null);
    }

    public static void SetSQL(String clName, SQLCache csh) {
        if (clName == null || csh == null) {
            throw new RuntimeException("clName.  csh 参数有一个为空。");
        }
       if(SystemConfig.getRedisIsEnable())
            getSQL_Cache_Redis().put(clName, csh);
        else
            getSQL_Cache().put(clName, csh);
    }

    public static Entities GetEnsData(String clName) {
        Entities tempVar = (Entities) getEnsData_Cache().get(clName);
        Entities ens = (Entities) ((tempVar instanceof Entities) ? tempVar : null);
        if (ens == null)
            return null;
        if (ens.size() == 0)
            return null;
        return ens;
    }

    public static void EnsDataSet(String clName, Entities obj) {
        if (obj.size() == 0) {
        }
        getEnsData_Cache().put(clName, obj);
        if (SystemConfig.getRedisIsEnable())
            getEnsData_Cache_Redis().put(clName, obj);
    }

    public static void remove(String clName) {
        getEnsData_Cache().remove(clName);
        if (SystemConfig.getRedisIsEnable())
            getEnsData_Cache_Redis().remove(clName);
    }

    // EnsData Cache 扩展 临时的Cache 文件。



    /**
     * 为部分数据做的缓冲处理
     * <p>
     * param clName
     *
     * @return
     */
    public static Entities GetEnsDataExt(String clName) {
        // 判断是否失效了。
        if (SystemConfig.isTempCacheFail()) {
            getEnsData_Cache_Ext().clear();
            if (SystemConfig.getRedisIsEnable())
                getEnsData_Cache_Redis().clear();
            return null;
        }
        try {
            if (SystemConfig.getRedisIsEnable()){
                Entities ens;
                Entities tempVar = (Entities) getEnsData_Cache_Redis().get(clName);
                ens = (Entities) ((tempVar instanceof Entities) ? tempVar : null);
                return ens;
            }
            Entities ens;
            Entities tempVar = (Entities) getEnsData_Cache_Ext().get(clName);
            ens = (Entities) ((tempVar instanceof Entities) ? tempVar : null);
            return ens;
        } catch (Exception e) {
            return null;
        }
    }

    /**
     * 为部分数据做的缓冲处理
     * <p>
     * param clName
     * param obj
     */
    public static void SetEnsDataExt(String clName, Entities obj) {
        if (clName == null || obj == null) {
            throw new RuntimeException("clName.  obj 参数有一个为空。");
        }
        if(SystemConfig.getRedisIsEnable())
            getEnsData_Cache_Ext_Redis().put(clName, obj);
        else
            getEnsData_Cache_Ext().put(clName, obj);

    }

    public static Map GetMap(String clName) {
        try {
            if(SystemConfig.getRedisIsEnable()){
                Map tempVar = (Map) getMap_Cache_Redis().get(clName);
                return (Map) ((tempVar instanceof Map) ? tempVar : null);
            }
            Map tempVar = (Map) getMap_Cache().get(clName);
            return (Map) ((tempVar instanceof Map) ? tempVar : null);
        } catch (Exception e) {
            return null;
        }
    }

    public static void SetMap(String clName, Map map) {
        if (clName == null)
            return;
        if (map == null) {
            if(SystemConfig.getRedisIsEnable())
                getMap_Cache_Redis().remove(clName);
            else
                getMap_Cache().remove(clName);
            return;
        }
        if(SystemConfig.getRedisIsEnable())
            getMap_Cache_Redis().put(clName, map);
        else
            getMap_Cache().put(clName, map);
    }

    public static Map GetMapTS(String clName) {
        try {
            Object storedObject = null;
            if(SystemConfig.getRedisIsEnable()){
                storedObject = getMapCacheRedsTS().get(clName);
            } else {
                storedObject = getMapCacheTS().get(clName);
            }

            if (storedObject == null)
                return null;

            if (storedObject instanceof Map) {
                return (Map) storedObject;
            }

            if (storedObject instanceof Hashtable) {
                Hashtable<String, Object> container = (Hashtable<String, Object>) storedObject;
                if (container.containsKey("map"))
                    return (Map) container.get("map");
            }
            return null;
        } catch (Exception e) {
            return null;
        }
    }

    public static void SetMapTS(String clName, Map map) {
        SetMapTS(clName, map, 0);
    }

    public static boolean SetMapTS(String clName, Map map, long version) {
        if (clName == null)
            return false;

        if (map == null) {
            if(SystemConfig.getRedisIsEnable())
                getMapCacheRedsTS().remove(clName);
            else
                getMapCacheTS().remove(clName);
            return true;
        }

        // 比较/更新
        long currentVersion = 0;
        Object storedObject = null;
        if(SystemConfig.getRedisIsEnable()) {
            storedObject = getMapCacheRedsTS().get(clName);
        } else {
            storedObject = getMapCacheTS().get(clName);
        }

        if (storedObject instanceof Hashtable) {
            Hashtable<String, Object> container = (Hashtable<String, Object>) storedObject;
            if (container.containsKey("version")) {
                Object verObj = container.get("version");
                if (verObj instanceof Long)
                    currentVersion = (long)verObj;
                else if (verObj instanceof Integer)
                    currentVersion = (long)(int)verObj;
            }
        }

        if (version > 0 && version <= currentVersion) {
            return false;
        }

        if (version == 0 && currentVersion > 0) {
            return false;
        }

        // 生成新缓存
        Hashtable<String, Object> newContainer = new Hashtable<>();
        newContainer.put("map", map);
        newContainer.put("version", version);

        // 更新
        if(SystemConfig.getRedisIsEnable())
            getMapCacheRedsTS().put(clName, newContainer);
        else
            getMapCacheTS().put(clName, map);

        //清一下实体的缓存
        try {
            Entity en = ClassFactory.GetEn(clName);
            if(en!=null){
                ClearCache(clName);
                en.CheckPhysicsTable();
            }
        } catch (Exception e) {
            Log.error("SetMapTS执行CheckPhysicsTable失败, 实体类=[{}], 错误信息=[{}], 请检查该实体对应表的主键/索引是否与达梦库中已有对象冲突(如-2140索引已存在、-2109约束名无效)。", clName, e.getMessage(), e);
            throw new RuntimeException(e);
        }

        return true;
    }

    /**
     * 是否存map.
     *
     * @param clName
     * @return
     */
    public static boolean IsExitMapTS(String clName) {
        if (clName == null) {
            throw new RuntimeException("clName.不能为空。");
        }
        if(SystemConfig.getRedisIsEnable())
            return getMapCacheRedsTS().containsKey(clName);
        return getMapCacheTS().containsKey(clName);
    }

    // 取出对象

    /**
     * 从 Cache 里面取出对象.
     */
    public static Object GetObj(String key, Depositary where) {
        if (where == Depositary.None) {
            throw new RuntimeException("您没有把(" + key + ")放到session or application 里面不能找出他们.");
        }
        if (where == Depositary.Application) {
            if(SystemConfig.getRedisIsEnable())
                return getBS_Cache_Redis().get(key);
            return getBS_Cache().get(key);
        } else {
            return ContextHolderUtils.getSession().getAttribute(key);
        }

    }

    public static Object GetObjFormApplication(String key, Object isNullAsVal) {
        Object obj;
        if(SystemConfig.getRedisIsEnable())
            obj = getBS_Cache_Redis().get(key);
        else
            obj = getBS_Cache().get(key);
        if (obj == null) {
            return isNullAsVal;
        } else {
            return obj;
        }
    }

    /**
     * RemoveObj
     * <p>
     * param key
     * param where
     */
    public static void RemoveObj(String key, Depositary where) {
        if (!Cache.IsExits(key, where)) {
            return;
        }
        if (where == Depositary.Application) {

        } else {

            ContextHolderUtils.getSession().removeAttribute(key);
        }

    }

    // 放入对象
    public static void RemoveObj(String key) {
        if(SystemConfig.getRedisIsEnable())
            getBS_Cache_Redis().remove(key);
        else
            getBS_Cache().remove(key);
    }
    public static void AddObj(String key, Depositary where, Object obj) {
        if (key == null) {
            throw new RuntimeException("您需要为obj=" + obj.toString() + ",设置为主键值。key");
        }

        if (obj == null) {
            throw new RuntimeException("您需要为obj=null  设置为主键值。key=" + key);
        }

        if (where == Depositary.None) {
            throw new RuntimeException("您没有把(" + key + ")放到 session or application 里面设置他们.");
        }

        if (where == Depositary.Application) {
            if(SystemConfig.getRedisIsEnable())
                getBS_Cache_Redis().put(key, obj);
            else
                getBS_Cache().put(key, obj);
        }
    }

    // 判断对象是不是存在

    /**
     * 判断对象是不是存在
     */
    public static boolean IsExits(String key, Depositary where) {
        if (where == Depositary.Application) {
            return true;
        } else {
            return true;
        }

    }
    /**
     * 读取单据RTF模板文件
     * @param cfile 模板文件全路径
     * @param isCheckCache 是否启用缓存
     * @return  RTF内容字符
     * @throws Exception
     */
    public static String GetBillStr(String cfile, boolean isCheckCache,String templateMyPK) throws Exception {
        String val = "";
         Object obj = GetBillCache(cfile);
         if(obj == null) val = "";
         else val = obj.toString();
        if (isCheckCache == true) {
            val = null;
        }

        if (DataType.IsNullOrEmpty(val)) {
            String file = null;
            if (cfile.contains(":")) {
                file = cfile;
            } else {
                file = SystemConfig.getPathOfDataUser() + "CyclostyleFile/" + cfile;
            }
            try {
                val = ConvertTools.StreamReaderToStringConvert(file, "us-ascii");
            } catch (Exception ex) {
                try {
                    //判断文件是否存储到数据库表中
                    byte[] bytes = DBAccess.GetByteFromDB("Sys_FrmPrintTemplate", "MyPK", templateMyPK, "DBFile");
                    if(bytes == null )
                        throw new RuntimeException("@读取单据模板时出现错误。cfile=" + cfile + " @Ex=" + ex.getMessage());
                    val = new String(bytes, StandardCharsets.UTF_8);
                }catch(Exception e){
                    throw new RuntimeException("@读取单据模板时出现错误。" + ex.getMessage());
                }

            }
            setBill_Cache(cfile, val);
        }
        return val.substring(0);
    }

    public static String[] GetBillParas(String cfile, String ensStrs, Entities ens,String templateMyPK) throws Exception {
        Object obj = GetBillCache(cfile + "Para");
        if(obj!=null){
            return (String[])obj;
        }
        Attrs attrs = new Attrs();
        for (Entity en : Entities.convertEntities(ens)) {
            String perKey = en.toString();

            Attrs enAttrs = en.getEnMap().getAttrs();
            for (Attr attr : enAttrs) {
                Attr attrN = new Attr();
                attrN.setKey(perKey + "." + attr.getKey());
                if (attr.getItIsRefAttr()) {
                    attrN.setField(perKey + "." + attr.getKey() + "Text");
                }
                attrN.setMyDataType(attr.getMyDataType());
                attrN.setMyFieldType(attr.getMyFieldType());
                attrN.setUIBindKey(attr.getUIBindKey());
                attrN.setField(attr.getField());
                attrs.Add(attrN);
            }
        }

        String [] paras = Cache.GetBillParas_Gener(cfile, attrs,templateMyPK);
        setBill_Cache(cfile + "Para", paras);
        return paras;
    }

    public static String[] GetBillParas(String cfile, String ensStrs, Entity en,String templateMyPK) throws Exception {
        Object obj = GetBillCache(cfile + "Para");
        if(obj!=null){
            return (String[])obj;
        }
        String[] paras = Cache.GetBillParas_Gener(cfile, en.getEnMap().getAttrs(),templateMyPK);
        setBill_Cache(cfile + "Para", paras);
        return paras;
    }
    //获取rtf打印中替换的字段
    public static String[] GetBillParas_Gener(String cfile, Attrs attrs,String templateMyPK) throws Exception {
        String[] paras = new String[300];
        String Billstr = Cache.GetBillStr(cfile, true,templateMyPK);
        int i = 0;
        boolean haveError = false;
        String msg = "";
        String []Billstrs=Billstr.split("<");
        for(String str:Billstrs){
            int index=str.indexOf(">");
            if(index!=-1){
                String para=str.substring(0,index);
                // 首先解决空格的问题.
                String real = para.toString();
                if (attrs != null && real.contains(" ")) {
                    real = real.replace(" ", "");
                    Billstr = Billstr.replace(para, real);
                    para = real;
                    haveError = true;
                }
                // 解决特殊符号
                if (attrs != null && real.contains("\\") && real.contains("ND") == false) {
                    haveError = true;
                    String findKey = null;
                    int keyLen = 0;
                    for (Attr attr : attrs) {
                        if (real.contains(attr.getKey())) {
                            if (keyLen <= attr.getKey().length()) {
                                keyLen = attr.getKey().length();
                                findKey = attr.getKey();
                            }
                        }
                    }
                    if (findKey == null) {
                        msg += "@参数:<font color=red><b>(" + real + ")</b></font>可能拼写错误。";
                        continue;
                    }
                    if (real.contains(findKey + ".NYR") == true) {
                        real = findKey + ".NYR";
                    } else if (real.contains(findKey + ".RMB") == true) {
                        real = findKey + ".RMB";
                    } else if (real.contains(findKey + ".RMBDX") == true) {
                        real = findKey + ".RMBDX";
                    } else {
                        real = findKey;
                    }
                    Billstr = Billstr.replace(para, real);
                }
                paras[i] = para;
                i++;
            }
        }
        if (haveError) {
            String myfile = SystemConfig.getPathOfDataUser() + "/CyclostyleFile/" + cfile;
            if (!new File(myfile).exists()) {
                myfile = cfile;
            }
            try {
                ConvertTools.StreamWriteConvert(Billstr, myfile);
            } catch (Exception e) {
                bp.da.Log.DebugWriteError(e.getMessage());
            }
        }
        return paras;
    }

    // 判断用户是否被锁定
    public static Long isBeenLock(String userNo)
    {
        if(SystemConfig.getRedisIsEnable())
        {
            if( getUserLockRedis().containsKey("lock"+userNo))
            {
                // 如果正被锁定
                if (System.currentTimeMillis()/1000< (Long)getUserLockRedis().get("lock"+userNo))
                {
                    return (Long)getUserLockRedis().get("lock"+userNo)-System.currentTimeMillis()/1000;
                }
                else
                {
                    // 超时解锁用户
                    getUserLockRedis().remove("lock"+userNo);
                    getUserLockRedis().remove("fail"+userNo);
                    return 0l;
                }
            }
        }else{
            // 如果包含此用户，判断是否到锁定结束时间。
            if (lockTable.containsKey(userNo))
            {
                // 如果正被锁定
                if (System.currentTimeMillis()/1000 < (Long)lockTable.get(userNo))
                {
                    return (Long)lockTable.get(userNo)-System.currentTimeMillis()/1000;
                }
                else
                {
                    // 超时解锁用户
                    lockTable.remove(userNo);
                    failRecord.remove(userNo);
                    return 0l;
                }
            }
        }
        return 0l;
    }
    //用户名密码错误时的
    public static void handleLoginFail(String userNo)
    {
        if(SystemConfig.getRedisIsEnable())
        {
            // 没有记录则新增
            if (!getUserLockRedis().containsKey("fail"+userNo))
            {
                int failCount = 1;
                getUserLockRedis().put("fail"+userNo, failCount);
            }
            else
            {
                try
                {
                    int failCount = (Integer)getUserLockRedis().get("fail"+userNo);
                    failCount++;
                    getUserLockRedis().put("fail"+userNo, failCount);
                    if (failCount >= 3 && !getUserLockRedis().containsKey("lock"+userNo))
                    {
                        getUserLockRedis().put("lock"+userNo, System.currentTimeMillis()/1000 + Long.parseLong(SystemConfig.getUserLockTimeSeconds()));
                    }
                }
                catch (java.lang.Exception e)
                {
                    getUserLockRedis().put("fail"+userNo, 1);
                }
            }
        }else{
            // 没有记录则新增
            if (!failRecord.containsKey(userNo))
            {
                int failCount = 1;
                failRecord.put(userNo, failCount);
            }
            else
            {
                try
                {
                    int failCount = (Integer)failRecord.get(userNo);
                    failCount++;
                    failRecord.put(userNo, failCount);
                    if (failCount >= 3 && !lockTable.containsKey(userNo))
                    {
                        lockTable.put(userNo, (System.currentTimeMillis()/1000 + Long.parseLong(SystemConfig.getUserLockTimeSeconds())));
                    }
                }
                catch (java.lang.Exception e)
                {
                    failRecord.put(userNo, 1);
                }
            }
        }
    }

    public static void handleLoginSuccess(String userNo)
    {
        if(SystemConfig.getRedisIsEnable())
        {
            getUserLockRedis().remove("fail"+userNo);
        }else{
            failRecord.remove(userNo);
        }
    }

    //记录验证码
    public static void saveVerifycode(String codeSign,String codeValue) throws Exception {
        if (SystemConfig.getRedisIsEnable()) {
            getVerifyCodeRedis().put(codeSign, codeValue.toLowerCase());
        }else{
            verifycode.put(codeSign, codeValue.toLowerCase());
        }
    }
    //校验验证码是否正确
    public static boolean exeVerifycode(String codeSign,String codeValue ) throws Exception {
        //如果为空，则不处理。只有账号，密码错误过一次才会有验证码并验证
        if (DataType.IsNullOrEmpty(codeSign) && DataType.IsNullOrEmpty(codeValue)) {
            return true;
        }
        if (SystemConfig.getRedisIsEnable()) {
            if(getVerifyCodeRedis().containsKey(codeSign)){
                boolean isEqual = getVerifyCodeRedis().get(codeSign).toString().equals(codeValue.toLowerCase());
                return isEqual;
            }
        }else{
            if(verifycode.containsKey(codeSign)){
                boolean isEqual = verifycode.get(codeSign).toString().equals(codeValue.toLowerCase());
                return isEqual;
            }
        }
        return false;
    }
    //清除缓存验证码
    public static void removeVerifycode(String codeSign) throws Exception {
        if (DataType.IsNullOrEmpty(codeSign)) {
            return;
        }
        if (SystemConfig.getRedisIsEnable() ) {
            getVerifyCodeRedis().remove(codeSign);
        }else {
            verifycode.remove(codeSign);
        }
    }

    public static void main(String[] args) throws InterruptedException {

    }
}
