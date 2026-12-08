package org.carepoint.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import org.carepoint.dao.AdminDao;
import org.carepoint.model.Admin;
import org.carepoint.util.PasswordUtil;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Map;

@WebServlet("/api/auth/*")
public class AuthServlet extends JsonServlet {
    private final AdminDao admins=new AdminDao();
    public record LoginRequest(String username,String password) { }

    @Override protected void doGet(HttpServletRequest req,HttpServletResponse res)throws IOException{
        String path=req.getPathInfo();
        if(!"/session".equals(path)){send(res,404,Map.of("error","Route not found."));return;}
        HttpSession session=req.getSession(false);
        if(session==null || session.getAttribute("adminId")==null){send(res,401,Map.of("authenticated",false));return;}
        ok(res,Map.of("authenticated",true,"displayName",session.getAttribute("displayName")));
    }
    @Override protected void doPost(HttpServletRequest req,HttpServletResponse res)throws IOException{
        String path=req.getPathInfo();
        if("/logout".equals(path)){
            HttpSession session=req.getSession(false);if(session!=null)session.invalidate();noContent(res);return;
        }
        if(!"/login".equals(path)){send(res,404,Map.of("error","Route not found."));return;}
        LoginRequest body;
        try{body=read(req,LoginRequest.class);}catch(Exception ex){fail(req,res,ex);return;}
        if(body.username()==null || body.password()==null || body.username().isBlank() || body.password().isEmpty()){
            send(res,400,Map.of("error","Enter your username and password."));return;
        }
        char[] password=body.password().toCharArray();
        try{
            Admin admin=admins.findByUsername(body.username().trim());
            if(admin==null || !PasswordUtil.verify(password,admin.getPasswordHash())){send(res,401,Map.of("error","The username or password is incorrect."));return;}
            HttpSession old=req.getSession(false);if(old!=null)old.invalidate();
            HttpSession session=req.getSession(true);req.changeSessionId();
            session.setMaxInactiveInterval(30*60);session.setAttribute("adminId",admin.getAdminId());session.setAttribute("displayName",admin.getDisplayName());
            ok(res,Map.of("authenticated",true,"displayName",admin.getDisplayName()));
        }catch(SQLException ex){fail(req,res,ex);}finally{java.util.Arrays.fill(password,'\0');}
    }
}
