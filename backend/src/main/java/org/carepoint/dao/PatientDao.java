package org.carepoint.dao;

import org.carepoint.config.ConnectionProvider;
import org.carepoint.config.DatabaseConnection;
import org.carepoint.model.Patient;
import org.carepoint.util.ApiException;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class PatientDao {
    private final ConnectionProvider connections;
    public PatientDao() { this(DatabaseConnection::getConnection); }
    public PatientDao(ConnectionProvider connections) { this.connections = connections; }

    public List<Patient> findAll(String search) throws SQLException {
        String query = "SELECT patient_id, full_name, date_of_birth, gender, phone, email, address FROM patients "
                + "WHERE (? = '' OR LOWER(full_name) LIKE ? OR phone LIKE ?) ORDER BY patient_id DESC";
        try (Connection c = connections.getConnection(); PreparedStatement s = c.prepareStatement(query)) {
            String term = search == null ? "" : search.trim().toLowerCase();
            s.setString(1, term); s.setString(2, "%" + term + "%"); s.setString(3, "%" + term + "%");
            try (ResultSet r = s.executeQuery()) {
                List<Patient> rows = new ArrayList<>();
                while (r.next()) rows.add(map(r));
                return rows;
            }
        }
    }

    public Patient findById(int id) throws SQLException {
        try (Connection c = connections.getConnection(); PreparedStatement s = c.prepareStatement(
                "SELECT patient_id, full_name, date_of_birth, gender, phone, email, address FROM patients WHERE patient_id=?")) {
            s.setInt(1, id);
            try (ResultSet r = s.executeQuery()) { return r.next() ? map(r) : null; }
        }
    }

    public Patient create(Patient patient) throws SQLException {
        String query = "INSERT INTO patients (full_name,date_of_birth,gender,phone,email,address) VALUES (?,?,?,?,?,?)";
        try (Connection c = connections.getConnection(); PreparedStatement s = c.prepareStatement(query, Statement.RETURN_GENERATED_KEYS)) {
            bind(s, patient); s.executeUpdate();
            try (ResultSet keys = s.getGeneratedKeys()) { if (!keys.next()) throw new SQLException("Database did not return the new patient ID."); patient.setPatientId(keys.getInt(1)); }
            return patient;
        }
    }

    public boolean update(int id, Patient patient) throws SQLException {
        String query = "UPDATE patients SET full_name=?,date_of_birth=?,gender=?,phone=?,email=?,address=? WHERE patient_id=?";
        try (Connection c = connections.getConnection(); PreparedStatement s = c.prepareStatement(query)) {
            bind(s, patient); s.setInt(7, id); return s.executeUpdate() == 1;
        }
    }

    public boolean delete(int id) throws SQLException {
        try (Connection c = connections.getConnection(); PreparedStatement s = c.prepareStatement("DELETE FROM patients WHERE patient_id=?")) {
            s.setInt(1, id); return s.executeUpdate() == 1;
        } catch (SQLException ex) {
            if (ex.getSQLState() != null && ex.getSQLState().startsWith("23")) throw ApiException.conflict("This patient has appointment history and cannot be deleted.");
            throw ex;
        }
    }

    private static void bind(PreparedStatement s, Patient p) throws SQLException {
        s.setString(1,p.getFullName()); s.setObject(2,p.getDateOfBirth()); s.setString(3,p.getGender());
        s.setString(4,p.getPhone()); s.setString(5,p.getEmail()); s.setString(6,p.getAddress());
    }
    private static Patient map(ResultSet r) throws SQLException {
        Date dob = r.getDate("date_of_birth");
        return new Patient(r.getInt("patient_id"), r.getString("full_name"), dob == null ? null : dob.toLocalDate(),
                r.getString("gender"), r.getString("phone"), r.getString("email"), r.getString("address"));
    }
}
