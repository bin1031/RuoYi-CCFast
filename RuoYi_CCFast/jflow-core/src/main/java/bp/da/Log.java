package bp.da;

import bp.difference.SystemConfig;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.spi.LocationAwareLogger;

import java.io.PrintWriter;
import java.io.StringWriter;


public class Log {

	private static Logger logger = LoggerFactory.getLogger(Log.class);
	/**空数组*/
	private static final Object[] EMPTY_ARRAY = new Object[] {};
	/**全类名*/
	private static final String FQCN = Log.class.getName();

	/**
	 * 获取栈中类信息
	 * param stackDepth 栈深（下标） 2：调用者类信息
	 * @return org.slf4j.spi.LocationAwareLogger
	 * @author wxt
	 * @date 2019/7/10 8:40
	 */
	private static LocationAwareLogger getLocationAwareLogger(final int stackDepth) {
		/**通过堆栈信息获取调用当前方法的类名和方法名*/
		// 使用标准API替代JDK内部API，兼容Java 9+
		// Thread.currentThread().getStackTrace() 的索引：
		// 0: Thread.getStackTrace()
		// 1: getLocationAwareLogger()
		// 2: 调用getLocationAwareLogger的方法（如DefaultLogWriteLine）
		// 3: 真正的调用者
		// 原代码中stackDepth=2对应真正的调用者，所以需要+2
		StackTraceElement[] stackTrace = Thread.currentThread().getStackTrace();
		int actualIndex = stackDepth + 2;
		if (actualIndex < stackTrace.length) {
			StackTraceElement frame = stackTrace[actualIndex];
			return (LocationAwareLogger) LoggerFactory.getLogger(frame.getClassName());
		}
		// 如果无法获取堆栈信息，返回默认logger
		return (LocationAwareLogger) logger;
	}


	public static void DebugWriteInfo(String msg) {
		DefaultLogWriteLine(LogType.Info, msg);
	}

	public static void DebugWriteWarning(String msg) {
		DefaultLogWriteLine(LogType.Warning, msg);
	}

	public static void DebugWriteError(String msg) {
		DefaultLogWriteLine(LogType.Error, msg);
	}

	public static void DebugWriteError(Exception ex) {
		DefaultLogWriteLine(LogType.Error, getStackTraceInfo(ex));
	}

	public static String getStackTraceInfo(Exception e) {
		try (StringWriter sw = new StringWriter();
			 PrintWriter pw = new PrintWriter(sw)) {
			e.printStackTrace(pw); // 将异常的栈信息输出到 PrintWriter 中
			return sw.toString();
		} catch (Exception ex) {
			return "发生错误：无法获取堆栈信息:"+ex.getMessage();
		}
	}

	public static boolean isLoggerDebugEnabled() {
		
	    return SystemConfig.isDebug();

	}

	public static void DefaultLogWriteLineDebug(String msg) {
		DefaultLogWriteLine(LogType.Debug, msg);
	}



	public static void DefaultLogWriteLineInfo(String msg) {
		DefaultLogWriteLine(LogType.Info, msg);
	}


	public static void DefaultLogWriteLineWarning(String msg) {
		DefaultLogWriteLine(LogType.Warning, msg);
	}


	public static void DefaultLogWriteLineError(String msg) {
		DefaultLogWriteLine(LogType.Error, msg);
	}
	public static void DefaultLogWriteLineError(String msg,Object tag1,Object tag2) {
		msg.replace("{}",tag1.toString());
		msg.replace("{}",tag2.toString());
		DefaultLogWriteLine(LogType.Error, msg);
	}
	public static void DefaultLogWriteLineError(String msg,Object tag1,Object tag2,Object tag3) {
		msg.replace("{}",tag1.toString());
		msg.replace("{}",tag2.toString());
		msg.replace("{}",tag3.toString());
		DefaultLogWriteLine(LogType.Error, msg);
	}
	public static void DefaultLogWriteLineError(String msg,Object tag1,Object tag2, Throwable ex) {
		msg.replace("{}",tag1.toString());
		msg.replace("{}",tag2.toString());
		Log.DefaultLogWriteLineError(msg, ex);
	}
	public static void DefaultLogWriteLineError(String msg,Object tag1) {
		msg.replace("{}",tag1.toString());
		DefaultLogWriteLine(LogType.Error, msg);
	}
	public static void DefaultLogWriteLineError(String msg, Throwable ex) {
		Log.DefaultLogWriteLineError(msg, ex);
	}


	public static void DefaultLogWriteLine(LogType type, String info) {
		switch (type) {
		case Debug:
			getLocationAwareLogger(2).log(null, FQCN, LocationAwareLogger.DEBUG_INT, info, EMPTY_ARRAY, null);
			break;
		case Info:
			getLocationAwareLogger(2).log(null, FQCN, LocationAwareLogger.INFO_INT, info, EMPTY_ARRAY, null);
			break;
	    case Warning:
			getLocationAwareLogger(2).log(null, FQCN, LocationAwareLogger.WARN_INT, info, EMPTY_ARRAY, null);
			break;
		case Error:
			getLocationAwareLogger(2).log(null, FQCN, LocationAwareLogger.ERROR_INT, info, EMPTY_ARRAY, null);
			break;
		}
	}
	public static void DebugWriteException(Exception ex)
	{
		if (logger != null)
		{
			Log.DefaultLogWriteLineError(String.valueOf(ex));
		}
	}


}
