package org.carepoint.dao;

import org.carepoint.config.ConnectionProvider;
import org.carepoint.config.DatabaseConnection;
import org.carepoint.model.Doctor;
import org.carepoint.util.ApiException;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class DoctorDao {
    private final ConnectionProvider connections;
    public DoctorDao() { this(DatabaseConnection::getConnection); }
    public DoctorDao(ConnectionProvider connections) { this.connections = connections; }

    public List<Doctor> findAll(String search, boolean includeInactive) throws SQLException {
        String query = "SELECT doctor_id,full_name,department,qualification,phone,email,years_experience,is_active FROM doctors "
                + "WHERE (? OR is_active=TRUE) AND (?='' OR LOWER(full_name) LIKE ? OR LOWER(department) LIKE ?) ORDER BY doctor_id DESC";
        try (Connection c=connections.getConnection(); PreparedStatement s=c.prepareStatement(query)) {
            String term=search==null?"":search.trim().toLowerCase(); s.setBoolean(1,includeInactive); s.setString(2,term);
            s.setString(3,"%"+term+"%"); s.setString(4,"%"+term+"%");
            try (ResultSet r=s.executeQuery()) { List<Doctor> rows=new ArrayList<>(); while(r.next()) rows.add(map(r)); return rows; }
        }
    }
    public Doctor findById(int id) throws SQLException {
        try(Connection c=connections.getConnection(); PreparedStatement s=c.prepareStatement("SELECT doctor_id,full_name,department,qualification,phone,email,years_experience,is_active FROM doctors WHERE doctor_id=?")) {
            s.setInt(1,id); try(ResultSet r=s.executeQuery()){return r.next()?map(r):null;}
        }
    }
    public Doctor create(Doctor d) throws SQLException {
        String q="INSERT INTO doctors(full_name,department,qualification,phone,email,years_experience,is_active) VALUES(?,?,?,?,?,?,?)";
        try(Connection c=connections.getConnection(); PreparedStatement s=c.prepareStatement(q,Statement.RETURN_GENERATED_KEYS)) {
            bind(s,d); s.executeUpdate(); try(ResultSet k=s.getGeneratedKeys()){if(!k.next())throw new SQLException("Database did not return the new doctor ID.");d.setDoctorId(k.getInt(1));} return d;
        }
    }
    public boolean update(int id, Doctor d) throws SQLException {
        String q="UPDATE doctors SET full_name=?,department=?,qualification=?,phone=?,email=?,years_experience=?,is_active=? WHERE doctor_id=?";
        try(Connection c=connections.getConnection(); PreparedStatement s=c.prepareStatement(q)){bind(s,d);s.setInt(8,id);return s.executeUpdate()==1;}
    }
    /** Doctors are deactivated rather than deleted, so historical appointments remain valid. */
    public boolean deactivate(int id) throws SQLException {
        try(Connection c=connections.getConnection(); PreparedStatement s=c.prepareStatement("UPDATE doctors SET is_active=FALSE WHERE doctor_id=?")){s.setInt(1,id);return s.executeUpdate()==1;}
    }
    private static void bind(PreparedStatement s,Doctor d)throws SQLException {
        s.setString(1,d.getFullName());s.setString(2,d.getDepartment());s.setString(3,d.getQualification());s.setString(4,d.getPhone());s.setString(5,d.getEmail());
        if(d.getYearsExperience()==null)s.setNull(6,Types.TINYINT);else s.setInt(6,d.getYearsExperience());s.setBoolean(7,d.isActive());
    }
    private static Doctor map(ResultSet r)throws SQLException {
        int years=r.getInt("years_experience");Integer experience=r.wasNull()?null:years;
        return new Doctor(r.getInt("doctor_id"),r.getString("full_name"),r.getString("department"),r.getString("qualification"),
                r.getString("phone"),r.getString("email"),experience,r.getBoolean("is_active"));
    }
}
