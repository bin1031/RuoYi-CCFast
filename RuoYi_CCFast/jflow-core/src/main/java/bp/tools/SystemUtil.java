package bp.tools;

import bp.da.DataType;
import bp.da.Log;
import bp.difference.ContextHolderUtils;
import net.sf.json.JSONObject;

public class SystemUtil {
    /**
     * 根据ip获取地址
     * http://whois.pconline.com.cn:
     * @return {"ip":"123.232.211.159","pro":"山东省","proCode":"370000"
    ,"city":"济南市","cityCode":"370100","region":"","regionCode":"0","addr":"山东省济南市 联通","regionNames":"","err":""}
     *   http://ip-api.com/json/:
     *   {"status":"success","country":"中国","countryCode":"CN","region":"SD","regionName":"山东","city":"青岛市"
     *   ,"lat":36.0662,"lon":120.383,"timezone":"Asia/Shanghai","isp":"China Unicom Shandong Province Network","org":"","as":"AS4837 CHINA UNICOM China169 Backbone"}
     */
    public static String GetCityByIp(String addressIp) {
        if (DataType.IsNullOrEmpty(addressIp)) {
            addressIp = bp.difference.Glo.getRemotIP();
        }
        if ("127.0.0.1".equals(addressIp) || "0:0:0:0:0:0:0:1".equals(addressIp)) {
            try {
                String rstr = HttpClientUtil.doGet("http://httpbin.org/ip");
                JSONObject json = JSONObject.fromObject(rstr);
                addressIp = (String) json.get("origin");
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        // 3. 依次尝试多个地理位置API
        String result = null;

        // 尝试1: ip-api.com（国外，免费但有限制）
        result = tryIpApiCom(addressIp);
        if (result != null) return result;

        // 尝试2: ip.taobao.com（国内，但已停止服务）
        // result = tryTaobaoIP(addressIp);
        // if (result != null) return result;

        // 尝试3: whois.pconline.com.cn（国内可用）
        result = tryPconlineIP(addressIp);
        if (result != null) return result;
        return "";
    }
    /**
     * 尝试使用 ip-api.com 查询（修复字段截断问题）
     */
    private static String tryIpApiCom(String ip) {
        try {
            String url = "http://ip-api.com/json/" + ip + "?fields=status,message,country,countryCode,region,regionName,city,lat,lon,timezone,isp,org,as&lang=zh-CN";
            String result = HttpClientUtil.sendGet(url, null, "UTF-8"); // 设置5秒超时

            if (result != null && !result.isEmpty()) {
                JSONObject json = JSONObject.fromObject(result);
                if ("success".equals(json.getString("status"))) {
                    return result;
                }
            }
        } catch (Exception e) {
            Log.DebugWriteError("ip-api.com 查询失败: " + e.getMessage());
        }
        return null;
    }

    /**
     * 使用太平洋电脑网IP查询（国内可用）
     */
    private static String tryPconlineIP(String ip) {
        try {
            String url = "http://whois.pconline.com.cn/ipJson.jsp?ip=" + ip + "&json=true";
            String result = HttpClientUtil.sendGet(url, null, "GBK");

            if (result != null && !result.isEmpty()) {
                // 返回格式：{"ip":"x.x.x.x","pro":"省份","city":"城市","region":"地区"}
                JSONObject json = JSONObject.fromObject(result);
                // 转换为统一格式
                JSONObject unified = new JSONObject();
                unified.put("status", "success");
                unified.put("country", "中国");
                unified.put("countryCode", "CN");
                unified.put("regionName", json.optString("pro", ""));
                unified.put("city", json.optString("city", ""));
                unified.put("addr", json.optString("addr", ""));
                return unified.toString();
            }
        } catch (Exception e) {
            Log.DebugWriteError("pconline 查询失败: " + e.getMessage());
        }
        return null;
    }


    //获取客户端系统
    public static String GetOperatingSystem()
    {
        // 获取 User-Agent 头部
        String userAgent = ContextHolderUtils.getRequest().getHeader("User-Agent").toString();
        if (userAgent.contains("Windows"))
            return "Windows";
        else if (userAgent.contains("Macintosh"))
            return "Mac OS";
        else if (userAgent.contains("Linux"))
            return "Linux";
        else if (userAgent.contains("Android"))
            return "Android";
        else if (userAgent.contains("iPhone"))
            return "iOS (iPhone)";
        else if (userAgent.contains("iPad"))
            return "iOS (iPad)";
        else
            return "未知操作系统";
    }
    //获取客户端浏览器
    public static String GetBrowser()
    {
        // 获取 User-Agent 头部
        String userAgent = ContextHolderUtils.getRequest().getHeader("User-Agent").toString();
        if (userAgent.contains("Chrome"))
            return "Chrome";
        else if (userAgent.contains("Firefox"))
            return "Firefox";
        else if (userAgent.contains("Safari") && !userAgent.contains("Chrome"))
            return "Safari";
        else if (userAgent.contains("MSIE") || userAgent.contains("Trident"))
            return "Internet Explorer";
        else if (userAgent.contains("Edge"))
            return "Edge";
        else
            return "未知浏览器";
    }
}
