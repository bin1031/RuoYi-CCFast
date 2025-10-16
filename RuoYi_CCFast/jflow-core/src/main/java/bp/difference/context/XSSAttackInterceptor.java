package bp.difference.context;
import org.springframework.stereotype.Component;

import javax.servlet.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

/**
 * request 拦截器
 * XSS过滤器
 */
@Component
public class XSSAttackInterceptor  implements Filter {

    private static final long serialVersionUID = 7427725804042693717L;

    @Override
    public void init(FilterConfig filterConfig) throws ServletException {

    }

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain filterChain) throws IOException, ServletException {
        XssHttpServletRequestWrapper xssRequest = new XssHttpServletRequestWrapper((HttpServletRequest) request);

        filterChain.doFilter(xssRequest, response);
    }

    @Override
    public void destroy() {

    }


}
