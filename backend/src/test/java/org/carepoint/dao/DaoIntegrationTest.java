package org.carepoint.dao;

import org.carepoint.model.Appointment;
import org.carepoint.model.Doctor;
import org.carepoint.model.Patient;
import org.carepoint.util.ApiException;
import org.h2.jdbcx.JdbcDataSource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.sql.Connection;
import java.sql.Statement;
import java.time.LocalDate;
import java.time.LocalTime;

import static org.junit.jupiter.api.Assertions.*;

class DaoIntegrationTest {
    private JdbcDataSource source;
    private PatientDao patients;
    private DoctorDao doctors;
    private AppointmentDao appointments;
    private AdminDao admins;

    @BeforeEach void setUp() throws Exception {
        source=new JdbcDataSource();source.setURL("jdbc:h2:mem:carepoint;MODE=MySQL;DB_CLOSE_DELAY=-1;DATABASE_TO_LOWER=TRUE");source.setUser("sa");
        try(Connection c=source.getConnection();Statement s=c.createStatement()){
            s.execute("DROP ALL OBJECTS");
            s.execute("CREATE TABLE patients(patient_id INT AUTO_INCREMENT PRIMARY KEY,full_name VARCHAR(120) NOT NULL,date_of_birth DATE,gender VARCHAR(30),phone VARCHAR(25) NOT NULL,email VARCHAR(120),address VARCHAR(255))");
            s.execute("CREATE TABLE doctors(doctor_id INT AUTO_INCREMENT PRIMARY KEY,full_name VARCHAR(120) NOT NULL,department VARCHAR(100) NOT NULL,qualification VARCHAR(120),phone VARCHAR(25),email VARCHAR(120),years_experience TINYINT,is_active BOOLEAN DEFAULT TRUE NOT NULL)");
            s.execute("CREATE TABLE appointments(appointment_id INT AUTO_INCREMENT PRIMARY KEY,patient_id INT NOT NULL,doctor_id INT NOT NULL,appointment_date DATE NOT NULL,appointment_time TIME NOT NULL,reason VARCHAR(255),status VARCHAR(20) DEFAULT 'Scheduled' NOT NULL,booking_slot INT GENERATED ALWAYS AS (CASE WHEN status='Scheduled' THEN 1 ELSE NULL END),UNIQUE(doctor_id,appointment_date,appointment_time,booking_slot),FOREIGN KEY(patient_id) REFERENCES patients(patient_id) ON DELETE RESTRICT,FOREIGN KEY(doctor_id) REFERENCES doctors(doctor_id) ON DELETE RESTRICT)");
            s.execute("CREATE TABLE admin_users(admin_id INT AUTO_INCREMENT PRIMARY KEY,username VARCHAR(60) NOT NULL UNIQUE,password_hash VARCHAR(255) NOT NULL,display_name VARCHAR(100) NOT NULL,is_active BOOLEAN DEFAULT TRUE NOT NULL)");
        }
        var provider=(org.carepoint.config.ConnectionProvider)source::getConnection;
        patients=new PatientDao(provider);doctors=new DoctorDao(provider);appointments=new AppointmentDao(provider);admins=new AdminDao(provider);
    }

    @Test void patientDaoCreatesSearchesUpdatesAndDeletesRows() throws Exception {
        Patient p=patients.create(new Patient(0,"Asha Rao",LocalDate.of(1995,2,3),"Female","9000000001",null,"Demo address"));
        assertTrue(p.getPatientId()>0);assertEquals(1,patients.findAll("asha").size());
        p.setPhone("9000000002");assertTrue(patients.update(p.getPatientId(),p));assertEquals("9000000002",patients.findById(p.getPatientId()).getPhone());
        assertTrue(patients.delete(p.getPatientId()));assertTrue(patients.findAll("").isEmpty());
    }
    @Test void doctorDaoCanCreateEditAndDeactivateWithoutDeletingHistory() throws Exception {
        Doctor d=doctors.create(new Doctor(0,"Dr. Dev Rao","Cardiology","MBBS",null,null,4,true));
        assertEquals(1,doctors.findAll("cardio",false).size());d.setDepartment("Medicine");assertTrue(doctors.update(d.getDoctorId(),d));
        assertTrue(doctors.deactivate(d.getDoctorId()));assertTrue(doctors.findAll("",false).isEmpty());assertEquals(1,doctors.findAll("",true).size());
    }
    @Test void appointmentDaoEnforcesSlotAndSupportsStatusAndCancellation() throws Exception {
        Patient p=patients.create(new Patient(0,"Asha Rao",null,"Female","9000000001",null,null));
        Doctor d=doctors.create(new Doctor(0,"Dr. Dev Rao","Cardiology",null,null,null,4,true));
        LocalDate date=LocalDate.now().plusDays(2);LocalTime time=LocalTime.of(10,30);
        var first=appointments.create(new Appointment(0,p.getPatientId(),d.getDoctorId(),date,time,"Review","Scheduled"));
        assertEquals("Asha Rao",first.patientName());assertEquals(1,appointments.findAll("dev","").size());
        assertThrows(ApiException.class,()->appointments.create(new Appointment(0,p.getPatientId(),d.getDoctorId(),date,time,null,"Scheduled")));
        Appointment changed=first.appointment();changed.setStatus("Completed");assertTrue(appointments.update(changed.getAppointmentId(),changed));
        assertEquals("Completed",appointments.findById(changed.getAppointmentId()).appointment().getStatus());
        assertTrue(appointments.cancel(changed.getAppointmentId()));assertEquals("Cancelled",appointments.findById(changed.getAppointmentId()).appointment().getStatus());
        var replacement=appointments.create(new Appointment(0,p.getPatientId(),d.getDoctorId(),date,time,"Replacement booking","Scheduled"));
        assertTrue(replacement.appointment().getAppointmentId()>changed.getAppointmentId(),"A cancelled slot should be available again.");
        assertThrows(ApiException.class,()->patients.delete(p.getPatientId()),"Appointment foreign key must retain patient history.");
    }
    @Test void adminDaoRetrievesOnlyTheStoredHash() throws Exception {
        admins.create("demo-admin","pbkdf2-sha256$test","Demo Administrator");
        assertEquals("Demo Administrator",admins.findByUsername("demo-admin").getDisplayName());assertTrue(admins.exists());
        assertNull(admins.findByUsername("missing"));
    }
}
