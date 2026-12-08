package org.carepoint.servlet;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.carepoint.util.ApiException;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Map;

abstract class JsonServlet extends HttpServlet {
    protected static final ObjectMapper JSON = new ObjectMapper()
            .registerModule(new JavaTimeModule())
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);

    protected <T> T read(HttpServletRequest request, Class<T> type) throws IOException {
        try { return JSON.readValue(request.getInputStream(), type); }
        catch (IOException ex) { throw ApiException.badRequest("The request body is missing or has invalid JSON."); }
    }
    protected void send(HttpServletResponse response, int status, Object value) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        JSON.writeValue(response.getOutputStream(), value);
    }
    protected void ok(HttpServletResponse response, Object value) throws IOException { send(response,200,value); }
    protected void created(HttpServletResponse response, Object value) throws IOException { send(response,201,value); }
    protected void noContent(HttpServletResponse response) { response.setStatus(204); }
    protected String pathId(HttpServletRequest request) {
        String path=request.getPathInfo();
        if(path==null || !path.matches("/\\d+")) throw ApiException.badRequest("A numeric record ID is required in the URL.");
        try { return path.substring(1); } catch (RuntimeException ex) { throw ApiException.badRequest("Invalid record ID."); }
    }
    protected int id(HttpServletRequest request) {
        try { int value=Integer.parseInt(pathId(request)); if(value<1)throw new NumberFormatException(); return value; }
        catch(NumberFormatException ex) { throw ApiException.badRequest("Record ID must be a positive number."); }
    }
    protected void fail(HttpServletRequest request,HttpServletResponse response,Exception ex)throws IOException {
        if(response.isCommitted())return;
        int status=500;String message="The request could not be completed. Check the server configuration and try again.";
        if(ex instanceof ApiException api){status=api.getStatus();message=api.getMessage();}
        else if(ex instanceof SQLException sql){
            getServletContext().log("Database request failed (SQLState="+sql.getSQLState()+")",sql);
            if("23000".equals(sql.getSQLState())){status=409;message="The change conflicts with existing records.";}
            else if(sql.getMessage()!=null && sql.getMessage().startsWith("Required environment variable")){status=503;message="Database is not configured yet.";}
            else {status=503;message="Database is temporarily unavailable.";}
        } else if(ex instanceof IOException){status=400;message="The request could not be read.";}
        else if(ex instanceof IllegalArgumentException){status=400;message=ex.getMessage();}
        else getServletContext().log("Unexpected API error at "+request.getRequestURI(),ex);
        send(response,status,Map.of("error",message));
    }
}
