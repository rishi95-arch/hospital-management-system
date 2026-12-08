package org.carepoint.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import org.carepoint.dao.PatientDao;
import org.carepoint.model.Patient;
import org.carepoint.util.ApiException;

import java.io.IOException;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.Map;

@WebServlet("/api/patients/*")
public class PatientServlet extends JsonServlet {
    private final PatientDao patients=new PatientDao();
    @Override protected void doGet(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{String path=req.getPathInfo();if(path==null||"/".equals(path))ok(res,patients.findAll(req.getParameter("search")));else{
            Patient p=patients.findById(id(req));if(p==null)throw ApiException.notFound("Patient not found.");ok(res,p);
        }}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doPost(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{Patient p=read(req,Patient.class);validate(p);created(res,patients.create(p));}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doPut(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{int id=id(req);Patient p=read(req,Patient.class);validate(p);if(!patients.update(id,p))throw ApiException.notFound("Patient not found.");p.setPatientId(id);ok(res,p);}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doDelete(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{if(!patients.delete(id(req)))throw ApiException.notFound("Patient not found.");noContent(res);}catch(Exception ex){fail(req,res,ex);}
    }
    private static void validate(Patient p){if(p==null)throw ApiException.badRequest("Patient details are required.");if(p.getPhone().replaceAll("\\D","").length()<7)throw ApiException.badRequest("Enter a phone number with at least seven digits.");if(p.getEmail()!=null&&!p.getEmail().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"))throw ApiException.badRequest("Enter a valid email address.");}
}
