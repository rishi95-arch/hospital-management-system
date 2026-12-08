package org.carepoint.model;

import java.time.LocalDate;

/** One patient row. Names and contact fields are ordinary Java objects, not database connections. */
public class Patient {
    private int patientId;
    private String fullName;
    private LocalDate dateOfBirth;
    private String gender;
    private String phone;
    private String email;
    private String address;

    public Patient() { }

    public Patient(int patientId, String fullName, LocalDate dateOfBirth, String gender,
                   String phone, String email, String address) {
        setPatientId(patientId);
        setFullName(fullName);
        setDateOfBirth(dateOfBirth);
        setGender(gender);
        setPhone(phone);
        setEmail(email);
        setAddress(address);
    }

    public int getPatientId() { return patientId; }
    public void setPatientId(int patientId) {
        if (patientId < 0) throw new IllegalArgumentException("Patient ID cannot be negative.");
        this.patientId = patientId;
    }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = required(fullName, 120, "Full name"); }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(LocalDate dateOfBirth) {
        if (dateOfBirth != null && dateOfBirth.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Date of birth cannot be in the future.");
        }
        this.dateOfBirth = dateOfBirth;
    }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = optional(gender, 30, "Gender"); }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = required(phone, 25, "Phone"); }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = optional(email, 120, "Email"); }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = optional(address, 255, "Address"); }

    static String required(String value, int max, String label) {
        if (value == null || value.trim().isEmpty()) throw new IllegalArgumentException(label + " is required.");
        String cleaned = value.trim();
        if (cleaned.length() > max) throw new IllegalArgumentException(label + " is too long.");
        return cleaned;
    }
    static String optional(String value, int max, String label) {
        if (value == null || value.trim().isEmpty()) return null;
        String cleaned = value.trim();
        if (cleaned.length() > max) throw new IllegalArgumentException(label + " is too long.");
        return cleaned;
    }
}
