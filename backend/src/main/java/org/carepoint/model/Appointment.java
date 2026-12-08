package org.carepoint.model;

import java.time.LocalDate;
import java.time.LocalTime;

public class Appointment {
    private int appointmentId;
    private int patientId;
    private int doctorId;
    private LocalDate appointmentDate;
    private LocalTime appointmentTime;
    private String reason;
    private String status = "Scheduled";

    public Appointment() { }

    public Appointment(int appointmentId, int patientId, int doctorId, LocalDate appointmentDate,
                       LocalTime appointmentTime, String reason, String status) {
        setAppointmentId(appointmentId);
        setPatientId(patientId);
        setDoctorId(doctorId);
        setAppointmentDate(appointmentDate);
        setAppointmentTime(appointmentTime);
        setReason(reason);
        setStatus(status);
    }

    public int getAppointmentId() { return appointmentId; }
    public void setAppointmentId(int appointmentId) {
        if (appointmentId < 0) throw new IllegalArgumentException("Appointment ID cannot be negative.");
        this.appointmentId = appointmentId;
    }
    public int getPatientId() { return patientId; }
    public void setPatientId(int patientId) {
        if (patientId < 1) throw new IllegalArgumentException("Choose a valid patient.");
        this.patientId = patientId;
    }
    public int getDoctorId() { return doctorId; }
    public void setDoctorId(int doctorId) {
        if (doctorId < 1) throw new IllegalArgumentException("Choose a valid doctor.");
        this.doctorId = doctorId;
    }
    public LocalDate getAppointmentDate() { return appointmentDate; }
    public void setAppointmentDate(LocalDate appointmentDate) {
        if (appointmentDate == null) throw new IllegalArgumentException("Appointment date is required.");
        this.appointmentDate = appointmentDate;
    }
    public LocalTime getAppointmentTime() { return appointmentTime; }
    public void setAppointmentTime(LocalTime appointmentTime) {
        if (appointmentTime == null) throw new IllegalArgumentException("Appointment time is required.");
        this.appointmentTime = appointmentTime;
    }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = Patient.optional(reason, 255, "Reason"); }
    public String getStatus() { return status; }
    public void setStatus(String status) {
        String value = Patient.required(status, 20, "Status");
        if (!value.equals("Scheduled") && !value.equals("Completed") && !value.equals("Cancelled")) {
            throw new IllegalArgumentException("Status must be Scheduled, Completed, or Cancelled.");
        }
        this.status = value;
    }
}
