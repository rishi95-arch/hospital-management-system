package org.carepoint.model;

public class Doctor {
    private int doctorId;
    private String fullName;
    private String department;
    private String qualification;
    private String phone;
    private String email;
    private Integer yearsExperience;
    private boolean active = true;

    public Doctor() { }

    public Doctor(int doctorId, String fullName, String department, String qualification,
                  String phone, String email, Integer yearsExperience, boolean active) {
        setDoctorId(doctorId);
        setFullName(fullName);
        setDepartment(department);
        setQualification(qualification);
        setPhone(phone);
        setEmail(email);
        setYearsExperience(yearsExperience);
        setActive(active);
    }

    public int getDoctorId() { return doctorId; }
    public void setDoctorId(int doctorId) {
        if (doctorId < 0) throw new IllegalArgumentException("Doctor ID cannot be negative.");
        this.doctorId = doctorId;
    }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = Patient.required(fullName, 120, "Full name"); }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = Patient.required(department, 100, "Department"); }
    public String getQualification() { return Patient.optional(qualification, 120, "Qualification"); }
    public void setQualification(String qualification) { this.qualification = Patient.optional(qualification, 120, "Qualification"); }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = Patient.optional(phone, 25, "Phone"); }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = Patient.optional(email, 120, "Email"); }
    public Integer getYearsExperience() { return yearsExperience; }
    public void setYearsExperience(Integer yearsExperience) {
        if (yearsExperience != null && (yearsExperience < 0 || yearsExperience > 80)) {
            throw new IllegalArgumentException("Experience must be between 0 and 80 years.");
        }
        this.yearsExperience = yearsExperience;
    }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
