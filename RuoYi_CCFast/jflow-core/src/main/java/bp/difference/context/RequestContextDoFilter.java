package bp.difference.context;

import bp.difference.ContextHolderUtils;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import javax.servlet.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class RequestContextDoFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        try {
            // 备份cookies到ThreadLocal
            HttpServletRequest request = (HttpServletRequest) req;
            HttpServletResponse response = (HttpServletResponse) res;
            // 设置到ThreadLocal
            ContextHolderUtils.set(request, response);
            // 继续处理请求
            chain.doFilter(request, response);
        } finally {
            // 清理ThreadLocal资源，防止内存泄漏
            ContextHolderUtils.clearThreadLocalCookies();
            ContextHolderUtils.clear();
        }
    }


}
