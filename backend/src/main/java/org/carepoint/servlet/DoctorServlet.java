package org.carepoint.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import org.carepoint.dao.DoctorDao;
import org.carepoint.model.Doctor;
import org.carepoint.util.ApiException;

import java.io.IOException;
import java.util.Map;

@WebServlet("/api/doctors/*")
public class DoctorServlet extends JsonServlet {
    private final DoctorDao doctors=new DoctorDao();
    @Override protected void doGet(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{String path=req.getPathInfo();if(path==null||"/".equals(path))ok(res,doctors.findAll(req.getParameter("search"),"true".equals(req.getParameter("includeInactive"))));else{
            Doctor d=doctors.findById(id(req));if(d==null)throw ApiException.notFound("Doctor not found.");ok(res,d);
        }}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doPost(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{Doctor d=read(req,Doctor.class);validate(d);created(res,doctors.create(d));}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doPut(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{int id=id(req);Doctor d=read(req,Doctor.class);validate(d);if(!doctors.update(id,d))throw ApiException.notFound("Doctor not found.");d.setDoctorId(id);ok(res,d);}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doDelete(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{if(!doctors.deactivate(id(req)))throw ApiException.notFound("Doctor not found.");noContent(res);}catch(Exception ex){fail(req,res,ex);}
    }
    private static void validate(Doctor d){
        if(d==null)throw ApiException.badRequest("Doctor details are required.");
        if(d.getEmail()!=null&&!d.getEmail().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"))throw ApiException.badRequest("Enter a valid email address.");
        if(d.getPhone()!=null&&d.getPhone().replaceAll("\\D","").length()<7)throw ApiException.badRequest("Enter a phone number with at least seven digits.");
    }
}
