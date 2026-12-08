package org.carepoint.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import org.carepoint.dao.AppointmentDao;
import org.carepoint.model.Appointment;
import org.carepoint.util.ApiException;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalTime;

@WebServlet("/api/appointments/*")
public class AppointmentServlet extends JsonServlet {
    private final AppointmentDao appointments=new AppointmentDao();
    @Override protected void doGet(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{String path=req.getPathInfo();if(path==null||"/".equals(path))ok(res,appointments.findAll(req.getParameter("search"),req.getParameter("status")));else{
            var row=appointments.findById(id(req));if(row==null)throw ApiException.notFound("Appointment not found.");ok(res,row);
        }}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doPost(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{Appointment a=read(req,Appointment.class);validate(a);if(a.getAppointmentDate().isBefore(LocalDate.now()))throw ApiException.badRequest("Appointment date cannot be in the past.");created(res,appointments.create(a));}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doPut(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{int id=id(req);Appointment a=read(req,Appointment.class);validate(a);if("Scheduled".equals(a.getStatus())&&a.getAppointmentDate().isBefore(LocalDate.now()))throw ApiException.badRequest("A scheduled appointment cannot be moved into the past.");if(!appointments.update(id,a))throw ApiException.notFound("Appointment not found.");a.setAppointmentId(id);ok(res,appointments.findById(id));}catch(Exception ex){fail(req,res,ex);}
    }
    @Override protected void doDelete(HttpServletRequest req,HttpServletResponse res)throws IOException{
        try{if(!appointments.cancel(id(req)))throw ApiException.notFound("Appointment not found.");noContent(res);}catch(Exception ex){fail(req,res,ex);}
    }
    private static void validate(Appointment a){if(a==null)throw ApiException.badRequest("Appointment details are required.");}
}
