package org.carepoint.dao;

import org.carepoint.config.ConnectionProvider;
import org.carepoint.config.DatabaseConnection;
import org.carepoint.model.Appointment;
import org.carepoint.util.ApiException;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class AppointmentDao {
    private final ConnectionProvider connections;
    public AppointmentDao() { this(DatabaseConnection::getConnection); }
    public AppointmentDao(ConnectionProvider connections) { this.connections=connections; }
    private static final String SELECT="SELECT a.appointment_id,a.patient_id,a.doctor_id,a.appointment_date,a.appointment_time,a.reason,a.status,p.full_name AS patient_name,d.full_name AS doctor_name,d.department "
            +"FROM appointments a JOIN patients p ON p.patient_id=a.patient_id JOIN doctors d ON d.doctor_id=a.doctor_id ";

    public List<AppointmentView> findAll(String search,String status) throws SQLException {
        String q=SELECT+"WHERE (?='' OR LOWER(p.full_name) LIKE ? OR LOWER(d.full_name) LIKE ?) AND (?='' OR a.status=?) ORDER BY a.appointment_date DESC,a.appointment_time DESC";
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement(q)){
            String term=search==null?"":search.trim().toLowerCase();String state=status==null?"":status.trim();
            s.setString(1,term);s.setString(2,"%"+term+"%");s.setString(3,"%"+term+"%");s.setString(4,state);s.setString(5,state);
            try(ResultSet r=s.executeQuery()){List<AppointmentView> rows=new ArrayList<>();while(r.next())rows.add(map(r));return rows;}
        }
    }
    public List<AppointmentView> upcoming(int limit) throws SQLException {
        String q=SELECT+"WHERE a.appointment_date>=CURRENT_DATE AND a.status='Scheduled' ORDER BY a.appointment_date,a.appointment_time LIMIT ?";
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement(q)){s.setInt(1,limit);try(ResultSet r=s.executeQuery()){List<AppointmentView> rows=new ArrayList<>();while(r.next())rows.add(map(r));return rows;}}
    }
    public AppointmentView create(Appointment a) throws SQLException {
        String q="INSERT INTO appointments(patient_id,doctor_id,appointment_date,appointment_time,reason,status) VALUES(?,?,?,?,?,?)";
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement(q,Statement.RETURN_GENERATED_KEYS)){
            bind(s,a);s.executeUpdate();try(ResultSet k=s.getGeneratedKeys()){if(!k.next())throw new SQLException("Database did not return the new appointment ID.");a.setAppointmentId(k.getInt(1));}
            return findById(a.getAppointmentId());
        }catch(SQLException ex){if(ex.getSQLState()!=null&&ex.getSQLState().startsWith("23"))throw ApiException.conflict("That doctor already has an appointment at this date and time, or a patient/doctor ID is invalid.");throw ex;}
    }
    public AppointmentView findById(int id)throws SQLException{
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement(SELECT+"WHERE a.appointment_id=?")){s.setInt(1,id);try(ResultSet r=s.executeQuery()){return r.next()?map(r):null;}}
    }
    public boolean update(int id,Appointment a)throws SQLException{
        String q="UPDATE appointments SET patient_id=?,doctor_id=?,appointment_date=?,appointment_time=?,reason=?,status=? WHERE appointment_id=?";
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement(q)){bind(s,a);s.setInt(7,id);return s.executeUpdate()==1;}
        catch(SQLException ex){if(ex.getSQLState()!=null&&ex.getSQLState().startsWith("23"))throw ApiException.conflict("That doctor already has an appointment at this date and time, or a patient/doctor ID is invalid.");throw ex;}
    }
    public boolean cancel(int id)throws SQLException{
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement("UPDATE appointments SET status='Cancelled' WHERE appointment_id=?")){s.setInt(1,id);return s.executeUpdate()==1;}
    }
    private static void bind(PreparedStatement s,Appointment a)throws SQLException{
        s.setInt(1,a.getPatientId());s.setInt(2,a.getDoctorId());s.setObject(3,a.getAppointmentDate());s.setObject(4,a.getAppointmentTime());s.setString(5,a.getReason());s.setString(6,a.getStatus());
    }
    private static AppointmentView map(ResultSet r)throws SQLException{
        Appointment a=new Appointment(r.getInt("appointment_id"),r.getInt("patient_id"),r.getInt("doctor_id"),r.getDate("appointment_date").toLocalDate(),r.getTime("appointment_time").toLocalTime(),r.getString("reason"),r.getString("status"));
        return new AppointmentView(a,r.getString("patient_name"),r.getString("doctor_name"),r.getString("department"));
    }
}
