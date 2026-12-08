package org.carepoint.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import org.carepoint.config.DatabaseConnection;

import java.io.IOException;
import java.sql.Connection;
import java.util.Map;

@WebServlet("/api/health")
public class HealthServlet extends JsonServlet {
    @Override protected void doGet(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try(Connection ignored=DatabaseConnection.getConnection()){ok(res,Map.of("status","ok","database","connected"));}
        catch(Exception ex){getServletContext().log("Health check could not connect to database.",ex);send(res,503,Map.of("status","unavailable","database","not connected"));}
    }
}
