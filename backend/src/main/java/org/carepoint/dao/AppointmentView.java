package org.carepoint.dao;

import org.carepoint.model.Appointment;

public record AppointmentView(Appointment appointment, String patientName, String doctorName, String department) { }
