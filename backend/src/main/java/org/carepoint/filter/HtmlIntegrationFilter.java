package org.carepoint.filter;

import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpServletResponseWrapper;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import jakarta.servlet.ServletOutputStream;
import jakarta.servlet.WriteListener;

/** Adds the separate full-stack adapter only on the packaged application, not to source/Pages files. */
@WebFilter(urlPatterns="/frontend/*")
public class HtmlIntegrationFilter implements Filter {
    @Override public void doFilter(ServletRequest req,ServletResponse res,FilterChain chain)throws IOException,ServletException{
        HttpServletRequest request=(HttpServletRequest)req;HttpServletResponse response=(HttpServletResponse)res;
        if(!request.getRequestURI().toLowerCase().endsWith(".html")){chain.doFilter(req,res);return;}
        ByteArrayOutputStream buffer=new ByteArrayOutputStream();
        HttpServletResponseWrapper wrapper=new HttpServletResponseWrapper(response){
            private PrintWriter writer;
            private ServletOutputStream stream;
            @Override public PrintWriter getWriter() throws IOException {
                if(stream!=null)throw new IllegalStateException("Output stream already selected.");
                if(writer==null)writer=new PrintWriter(new OutputStreamWriter(buffer,StandardCharsets.UTF_8));return writer;
            }
            @Override public ServletOutputStream getOutputStream(){
                if(writer!=null)throw new IllegalStateException("Writer already selected.");
                if(stream==null)stream=new ServletOutputStream(){
                    @Override public void write(int value){buffer.write(value);}
                    @Override public boolean isReady(){return true;}
                    @Override public void setWriteListener(WriteListener listener){ }
                };
                return stream;
            }
            @Override public void setContentLength(int len) { }
            @Override public void setContentLengthLong(long len) { }
        };
        chain.doFilter(request,wrapper);
        if(response.getContentType()!=null&&response.getContentType().contains("text/html")){
            try{wrapper.getWriter().flush();}catch(IllegalStateException alreadyUsingStream){ }
        }
        String html=buffer.toString(StandardCharsets.UTF_8);
        if(response.getStatus()<400 && response.getContentType()!=null && response.getContentType().contains("text/html")){
            String script="<script defer src=\""+request.getContextPath()+"/assets/js/backend-integration.js\"></script>";
            int closing=html.toLowerCase().lastIndexOf("</body>");
            html=closing>=0?html.substring(0,closing)+script+html.substring(closing):html+script;
        }
        response.setCharacterEncoding("UTF-8");
        response.setContentType("text/html;charset=UTF-8");
        response.getWriter().write(html);
    }
}
