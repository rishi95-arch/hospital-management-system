package org.carepoint.listener;

import jakarta.servlet.ServletContextEvent;
import jakarta.servlet.ServletContextListener;
import jakarta.servlet.annotation.WebListener;

@WebListener
public class SessionCookieListener implements ServletContextListener {
    @Override public void contextInitialized(ServletContextEvent event) {
        var cookie=event.getServletContext().getSessionCookieConfig();
        cookie.setHttpOnly(true);
        cookie.setSecure(Boolean.parseBoolean(System.getenv().getOrDefault("COOKIE_SECURE","false")));
        cookie.setAttribute("SameSite","Lax");
    }
}
