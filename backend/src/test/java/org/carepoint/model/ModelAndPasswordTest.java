package org.carepoint.model;

import org.carepoint.util.PasswordUtil;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalTime;

import static org.junit.jupiter.api.Assertions.*;

class ModelAndPasswordTest {
    @Test void patientConstructorAndSettersKeepValuesEncapsulated() {
        Patient p=new Patient(1,"  Asha Rao ",LocalDate.of(2000,1,2),"Female","9000000000",null,"Demo Street");
        assertEquals(1,p.getPatientId());assertEquals("Asha Rao",p.getFullName());assertEquals("9000000000",p.getPhone());
        p.setAddress("New demo address");assertEquals("New demo address",p.getAddress());
        assertThrows(IllegalArgumentException.class,()->p.setFullName("  "));
    }
    @Test void doctorValidatesExperienceAndHasDefaults() {
        Doctor d=new Doctor(0,"Dr. Dev Rao","Cardiology",null,null,null,4,true);
        assertEquals("Cardiology",d.getDepartment());assertTrue(d.isActive());
        assertThrows(IllegalArgumentException.class,()->d.setYearsExperience(81));
    }
    @Test void appointmentValidatesIdsAndStatus() {
        Appointment a=new Appointment(1,2,3,LocalDate.of(2027,1,1),LocalTime.of(9,30),"Check-up","Scheduled");
        assertEquals(2,a.getPatientId());assertEquals(LocalTime.of(9,30),a.getAppointmentTime());
        assertThrows(IllegalArgumentException.class,()->a.setStatus("Unknown"));
        assertThrows(IllegalArgumentException.class,()->a.setDoctorId(0));
    }
    @Test void passwordsAreSaltedAndOnlyTheMatchingPasswordVerifies() {
        char[] password="Viva-Only-Strong-Password-1".toCharArray();
        String first=PasswordUtil.hash(password);String second=PasswordUtil.hash(password);
        assertNotEquals(first,second,"Each password hash must have a unique salt.");
        assertTrue(PasswordUtil.verify(password,first));
        assertFalse(PasswordUtil.verify("wrong-password".toCharArray(),first));
        assertFalse(PasswordUtil.verify(password,"broken-format"));
        assertThrows(IllegalArgumentException.class,()->PasswordUtil.hash("short".toCharArray()));
    }
}
