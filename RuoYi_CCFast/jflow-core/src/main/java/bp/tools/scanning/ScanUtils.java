package bp.tools.scanning;


import javax.servlet.ServletRequest;
import java.util.Enumeration;
import java.util.Map;

/**
 * 漏扫工具类
 */
public class ScanUtils
{
	
    //执行系统命令
	public static Runtime getRuntime()
	{
		return Runtime.getRuntime();
	}

	//request获取string参数
	public static String getStringParameter(ServletRequest request, String paramName, String defaultValue) {
		if (request == null || paramName == null || paramName.trim().isEmpty()) {
			return defaultValue;
		}

		String value = request.getParameter(paramName);
		if (value == null || value.trim().isEmpty() || "null".equalsIgnoreCase(value.trim())) {
			return defaultValue;
		}
		return value.trim();
	}

	//request获取map参数
	public static Map<String, String[]> getMapParameter(ServletRequest request) {
		return request.getParameterMap();
	}

	//request获取map参数
	public static Enumeration<String> getParameterNames(ServletRequest request) {
		return request.getParameterNames();
	}


}
