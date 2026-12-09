package org.carepoint.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import org.carepoint.config.DatabaseConnection;

import java.io.IOException;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.Collections;
import java.util.IdentityHashMap;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;

@WebServlet("/api/health")
public class HealthServlet extends JsonServlet {
    private static final Pattern JDBC_URL = Pattern.compile("(?i)jdbc:mysql://[^\\s,;]+|jdbc:mariadb://[^\\s,;]+");
    private static final Pattern CREDENTIAL_FIELD = Pattern.compile("(?i)(password|passwd|pwd|username|user|token|secret)\\s*[=:]\\s*[^\\s,;&]+|\\buser\\s+['\"][^'\"]+['\"]");

    @Override protected void doGet(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try(Connection ignored=DatabaseConnection.getConnection()){ok(res,Map.of("status","ok","database","connected"));}
        catch(Exception ex){
            logDatabaseFailure(ex);
            send(res,503,Map.of("status","unavailable","database","not connected"));
        }
    }

    /** Log useful JDBC diagnostics without writing exception stacks or credentials to Render logs. */
    private void logDatabaseFailure(Exception failure){
        Throwable root=rootCause(failure);
        SQLException sql=findSqlException(failure);
        String exceptionClass=(sql!=null?sql:root).getClass().getName();
        String sqlState=sql==null?"unavailable":safeField(sql.getSQLState());
        String vendorCode=sql==null?"unavailable":Integer.toString(sql.getErrorCode());
        String message=sanitize(root.getMessage());
        getServletContext().log("Health check JDBC failure: exceptionClass="+exceptionClass
                +", sqlState="+sqlState+", vendorCode="+vendorCode+", rootCause="+message);
    }

    private static Throwable rootCause(Throwable failure){
        Set<Throwable> seen=Collections.newSetFromMap(new IdentityHashMap<>());
        Throwable current=failure;
        while(current.getCause()!=null&&seen.add(current)) current=current.getCause();
        return current;
    }

    private static SQLException findSqlException(Throwable failure){
        Set<Throwable> seen=Collections.newSetFromMap(new IdentityHashMap<>());
        Throwable current=failure;
        while(current!=null&&seen.add(current)){
            if(current instanceof SQLException sql) return sql;
            current=current.getCause();
        }
        return null;
    }

    private static String safeField(String value){
        return value==null||value.isBlank()?"unavailable":value.replaceAll("[^A-Za-z0-9_-]","_");
    }

    private static String sanitize(String message){
        if(message==null||message.isBlank()) return "no message";
        String safe=JDBC_URL.matcher(message).replaceAll("[JDBC URL redacted]");
        safe=CREDENTIAL_FIELD.matcher(safe).replaceAll("credential=[redacted]");
        for(String key:new String[]{"DB_PASSWORD","DB_USERNAME","ADMIN_PASSWORD","ADMIN_USERNAME"}){
            String value=System.getenv(key);
            if(value!=null&&!value.isBlank()) safe=safe.replace(value,"[redacted]");
        }
        safe=safe.replaceAll("[\\r\\n\\t]"," ").trim();
        return safe.length()>300?safe.substring(0,300):safe;
    }
}
