package org.carepoint.servlet;

import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.util.Map;

@WebFilter(urlPatterns="/api/*")
public class ApiSecurityFilter implements Filter {
    @Override public void doFilter(ServletRequest req,ServletResponse res,FilterChain chain)throws IOException,ServletException{
        HttpServletRequest request=(HttpServletRequest)req;HttpServletResponse response=(HttpServletResponse)res;
        response.setHeader("X-Content-Type-Options","nosniff");
        response.setHeader("X-Frame-Options","DENY");
        response.setHeader("Referrer-Policy","same-origin");
        String uri=request.getRequestURI();
        String method=request.getMethod();
        if("POST".equals(method)||"PUT".equals(method)||"DELETE".equals(method)||"PATCH".equals(method)){
            String origin=request.getHeader("Origin");String host=request.getHeader("Host");
            String fetchSite=request.getHeader("Sec-Fetch-Site");
            boolean crossOrigin=origin!=null&&host!=null&&!origin.matches("^https?://"+java.util.regex.Pattern.quote(host)+"$");
            if(crossOrigin||"cross-site".equalsIgnoreCase(fetchSite)){
                response.setStatus(403);response.setContentType("application/json");response.setCharacterEncoding("UTF-8");
                JsonServlet.JSON.writeValue(response.getOutputStream(),java.util.Map.of("error","Cross-site requests are not allowed."));return;
            }
        }
        boolean publicRoute=uri.endsWith("/api/health") || uri.endsWith("/api/auth/login") || uri.endsWith("/api/auth/session");
        if(!publicRoute){
            HttpSession session=request.getSession(false);
            if(session==null || session.getAttribute("adminId")==null){
                response.setStatus(401);response.setContentType("application/json");response.setCharacterEncoding("UTF-8");
                JsonServlet.JSON.writeValue(response.getOutputStream(),Map.of("error","Please sign in to use the admin system."));return;
            }
        }
        chain.doFilter(req,res);
    }
}
