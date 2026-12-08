-- Apply once to an existing database created with the original schema.sql.
-- This keeps the existing rows and only changes which rows reserve a time slot.
-- After this migration, only Scheduled appointments reserve the doctor/date/time.

USE carepoint_hospital;

ALTER TABLE appointments
  DROP INDEX uq_appointments_doctor_slot,
  ADD COLUMN booking_slot TINYINT
    GENERATED ALWAYS AS (CASE WHEN status = 'Scheduled' THEN 1 ELSE NULL END) VIRTUAL,
  ADD UNIQUE KEY uq_appointments_doctor_slot
    (doctor_id, appointment_date, appointment_time, booking_slot);
