package bp.web;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Map;

/**
 * Per-request user context based on ThreadLocal to avoid static cross-request state.
 */
public final class UserContextHolder {
    private static final ThreadLocal<Map<String, String>> CTX = new ThreadLocal<>();
    private static final ThreadLocal<String> REQ_TOKEN = new ThreadLocal<>();
    private static final Logger LOG = LoggerFactory.getLogger(UserContextHolder.class);

    private UserContextHolder() {}

    public static void set(Map<String, String> ctx) {
        if (ctx == null) {
            CTX.remove();
        } else {
            CTX.set(ctx);
        }
    }

    public static Map<String, String> get() {
        return CTX.get();
    }

    public static boolean has() {
        return CTX.get() != null;
    }

    public static void clear() {
        if (LOG.isDebugEnabled()) {
            StackTraceElement[] stackTrace = Thread.currentThread().getStackTrace();
            StringBuilder sb = new StringBuilder("当前调用堆栈:\n");
            for (StackTraceElement element : stackTrace) {
                sb.append("\t").append(element).append("\n");
            }
            LOG.debug(sb.toString());
        }
        CTX.remove();
        REQ_TOKEN.remove();
    }

    public static void clearRequestToken() {
        LOG.info("Clearing REQ_TOKEN");
        REQ_TOKEN.remove();
    }

    // Per-request chosen token override to stabilize writes/reads.
    public static void setRequestToken(String token) {
        if (token == null || token.isEmpty()) {
            REQ_TOKEN.remove();
        } else {
            REQ_TOKEN.set(token);
        }
    }
    public static String getRequestToken() { return REQ_TOKEN.get(); }
}
