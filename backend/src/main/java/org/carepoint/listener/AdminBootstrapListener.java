package org.carepoint.listener;

import jakarta.servlet.ServletContextEvent;
import jakarta.servlet.ServletContextListener;
import jakarta.servlet.annotation.WebListener;
import org.carepoint.dao.AdminDao;
import org.carepoint.util.PasswordUtil;

import java.sql.SQLException;
import java.util.Arrays;

/** Creates the first administrator only when explicit startup environment variables exist. */
@WebListener
public class AdminBootstrapListener implements ServletContextListener {
    @Override public void contextInitialized(ServletContextEvent event){
        String username=System.getenv("ADMIN_USERNAME");String password=System.getenv("ADMIN_PASSWORD");
        String displayName=System.getenv().getOrDefault("ADMIN_DISPLAY_NAME","CarePoint Admin");
        if(username==null||username.isBlank()||password==null||password.isBlank()){
            event.getServletContext().log("Initial admin not auto-created: set ADMIN_USERNAME and ADMIN_PASSWORD to enable it.");return;
        }
        char[] secret=password.toCharArray();
        try{
            if(username.length()>60||displayName.length()>100)throw new IllegalArgumentException("Admin username/display name is too long.");
            AdminDao admins=new AdminDao();
            if(admins.exists()){event.getServletContext().log("Admin account already exists; bootstrap did not alter any credentials.");return;}
            admins.create(username.trim(),PasswordUtil.hash(secret),displayName.trim());
            event.getServletContext().log("Created the initial admin account from environment configuration.");
        }catch(SQLException|IllegalArgumentException ex){event.getServletContext().log("Initial admin setup failed. Check database and environment configuration.",ex);}
        finally{Arrays.fill(secret,'\0');}
    }
}
