package org.carepoint.model;

/** Admin data exposed by the application. Passwords are never stored in this model. */
public class Admin {
    private int adminId;
    private String username;
    private String passwordHash;
    private String displayName;
    private boolean active = true;

    public Admin() { }
    public Admin(int adminId, String username, String passwordHash, String displayName, boolean active) {
        setAdminId(adminId);
        setUsername(username);
        setPasswordHash(passwordHash);
        setDisplayName(displayName);
        setActive(active);
    }
    public int getAdminId() { return adminId; }
    public void setAdminId(int adminId) {
        if (adminId < 0) throw new IllegalArgumentException("Admin ID cannot be negative.");
        this.adminId = adminId;
    }
    public String getUsername() { return Patient.required(username, 60, "Username"); }
    public void setUsername(String username) { this.username = Patient.required(username, 60, "Username"); }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = Patient.required(passwordHash, 255, "Password hash"); }
    public String getDisplayName() { return Patient.required(displayName, 100, "Display name"); }
    public void setDisplayName(String displayName) { this.displayName = Patient.required(displayName, 100, "Display name"); }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
