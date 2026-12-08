package org.carepoint.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import org.carepoint.dao.*;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Map;

@WebServlet("/api/dashboard")
public class DashboardServlet extends JsonServlet {
    private final ConnectionProviderWithCounts connections=new ConnectionProviderWithCounts();
    private final AppointmentDao appointments=new AppointmentDao();
    @Override protected void doGet(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{ok(res,Map.of("totalPatients",connections.count("patients"),"totalDoctors",connections.count("doctors"),
                "totalAppointments",connections.count("appointments"),"upcomingAppointments",appointments.upcoming(5),"recentAppointments",appointments.findAll("","").stream().limit(5).toList()));}
        catch(Exception ex){fail(req,res,ex);}
    }
    private static final class ConnectionProviderWithCounts{
        int count(String table)throws java.sql.SQLException{
            if(!table.matches("patients|doctors|appointments"))throw new IllegalArgumentException("Unexpected table name.");
            try(Connection c=org.carepoint.config.DatabaseConnection.getConnection();PreparedStatement s=c.prepareStatement("SELECT COUNT(*) FROM "+table);ResultSet r=s.executeQuery()){r.next();return r.getInt(1);}
        }
    }
}
