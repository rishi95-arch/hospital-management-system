# Project Progress

This file tracks actual work completed in the Hospital Management Web Application. A task is marked complete only after its work exists in the project.

## Completed

- [x] Day 1 — Project planning, initial folder structure, README, `.gitignore`, and setup checks.
- [x] Day 2 — Public hospital homepage with responsive navigation, introduction, services, departments, contact section, and footer.
- [x] Day 3 — Admin login and dashboard UI previews, including basic browser-side interactions.
- [x] Day 4 — Patient management UI preview with add, search, and remove interactions using temporary sample data.
- [x] Day 5 — Doctor directory and appointment scheduling UI previews with basic browser-side interactions.
- [x] Days 6–7 — SQL schema, Java models, DAOs, Servlet APIs, session authentication code, and a runtime adapter; Maven tests passed with H2.
- [x] Days 9–10 implementation — Patient, doctor, appointment, and dashboard API operations are present; live authenticated CRUD is not yet verified.
- [x] Day 12 preparation — README, deployment guidance, progress notes, and viva notes are present.
- [x] Deployment setup — Existing Render service is live on `codex/full-stack-project`; TiDB contains the four project tables.

## Pending

- [ ] Day 8 — Finish the Render-to-TiDB JDBC connection. The live health endpoint currently returns HTTP 503.
- [ ] Day 11 — Complete authenticated browser tests against TiDB after the health check succeeds.

## Live deployment check — 2026-12-09

- Render reports the service Live on commit `2576bd9` from `codex/full-stack-project`.
- The six frontend pages and their referenced local CSS/JavaScript files returned HTTP 200.
- TiDB SQL Editor confirmed all four tables exist. A read-only row-count query returned zero for each table.
- `/api/health` returned HTTP 503 (`database: not connected`). The login session endpoint and protected patient, doctor, and appointment endpoints returned HTTP 401 without a signed-in session.
- Admin login, database-backed CRUD, persistence, and browser console errors remain unverified. Do not tell an examiner those features are working until these checks pass.
- The GitHub Pages site returned HTTP 200. The `main` branch remained at `df5e50e`; no deployment settings or main-branch files were changed.

## Day 1 setup notes

- Java and Git are installed.
- Apache Tomcat and the MySQL command-line client were not found in PATH during the setup check.
- Starting branch at the time of Day 1: `main`.
- GitHub remote: `https://github.com/rishi95-arch/hospital-management-system.git`.
- Day 1 was project planning only. The later sections record work added after that day.

## Day 2 notes

- Added `frontend/index.html`, `frontend/css/style.css`, and `frontend/js/main.js`.
- The page is a static public-facing homepage. Its department and contact information are clearly marked as sample/demo content.
- Checked HTML parsing, in-page navigation targets, local asset links, JavaScript syntax, and whitespace errors. Opened the page locally and inspected its narrow-screen layout.
- The homepage is static and has no database connection. Admin and dashboard screens are planned for Day 3, while authentication and database-backed behavior remain pending.

## Day 3 notes

- Added `frontend/login.html` and `frontend/dashboard.html`; the public homepage footer now links to the login preview.
- Added `frontend/css/forms.css`, `frontend/css/dashboard.css`, `frontend/js/login.js`, and `frontend/js/dashboard.js`.
- Login fields use basic browser validation. The password can be shown/hidden. Submitting valid-looking values only shows a note; it does not log in, send, or save credentials.
- The dashboard displays fictional sample totals and appointment rows. At the end of Day 3, the other management modules were still marked “Soon”; they were introduced as UI previews on Days 4–5. No records are read from or written to MySQL.
- The dashboard date and mobile sidebar menu work in the UI preview. Authentication and database connectivity remain pending.

## Day 4 notes

- Added `frontend/patients.html`, `frontend/css/patients.css`, and `frontend/js/patients.js`.
- Added a patient form for name, age, gender, and phone number, with browser checks plus a small JavaScript check for names/phone numbers made of spaces or too few digits.
- Added three fictional sample patients, live search by name or phone number, and a remove action. Adding/removing changes only the in-memory preview for the current page; refreshing loses changes.
- Linked Patients in the admin navigation from the dashboard and marked it active on the patient page. Doctor and appointment interfaces had not been built yet at the end of Day 4; Day 5 adds those UI previews.
- Checked page markup/asset links, JavaScript syntax, form submission, search filtering, and removing a temporary preview record in the browser. No Servlet, JDBC, or MySQL code was added.

## Day 5 notes

- Added `frontend/doctors.html`, `frontend/css/doctors.css`, and `frontend/js/doctors.js` for a fictional doctor directory with name/department search.
- Added `frontend/appointments.html`, `frontend/css/appointments.css`, and `frontend/js/appointments.js` for a sample appointment form and schedule list.
- Appointment options use fictional sample patients/doctors. The form requires patient, doctor, date, and time, disallows past dates, and blocks duplicate doctor/date/time slots in the current page preview.
- Appointment search filters by patient or doctor. New appointments remain in memory only and disappear after leaving or refreshing the page.
- Connected Dashboard, Patients, Doctors, and Appointments links across the admin sidebar. Verified doctor search, appointment conflict handling, adding an appointment, appointment search, JavaScript syntax, HTML links, and whitespace checks in the browser/local checks.
- No Servlet, JDBC, or MySQL code was added; records are still demonstration data.

Roadmap items may be adjusted to match actual progress and course requirements. Do not mark pending work complete before it is implemented and checked.

## Full-stack implementation update — 2026-12-08

- Started from the existing clean `main` commit `df5e50e` and created the development branch `codex/full-stack-project`.
- An unrelated pre-existing untracked file `java/max_element.java` was present and has been left untouched.
- Added a Java 17 Maven WAR project in `backend/`: Patient, Doctor, Appointment and Admin models; environment-based JDBC connection; password hashing; DAOs; Servlet APIs for authentication, CRUD, dashboard and health; secure session handling; and a runtime adapter that serves the original frontend without editing its files.
- The current patient UI collects age while the SQL schema stores date of birth. The runtime adapter derives an approximate date from the age value; add a real date-of-birth field before treating patient demographics as accurate.
- Updated the appointment-slot unique rule so only Scheduled visits reserve a slot; added a one-time migration for databases created from the previous Day 6 schema. H2 tests verify cancelled slots can be reused. The migration itself has not been run against MySQL/TiDB.
- Tests actually run: `mvn -f backend/pom.xml test` passed 8 tests (4 model/password and 4 DAO tests) using H2 in MySQL compatibility mode. This does not verify MySQL/TiDB behavior.
- Pending: a real database account/service, schema import, MySQL JDBC health-check, Tomcat/Docker runtime smoke test, browser end-to-end test, and cloud deployment. The current GitHub Pages site remains the static frontend.
- Added local deployment, free-tier limitation, and viva notes. No cloud account was created; no deployment, commit, or push was performed.

## Day 6 notes

- Added `database/schema.sql` with tables for admin users, patients, doctors, and appointments, including primary/foreign keys, indexes, safe appointment-history delete behavior, and duplicate doctor/time-slot prevention.
- Added `database/sample-data.sql` with fictional patient, doctor, and appointment records. No admin password is seeded; the later application must create hashed credentials.
- Updated this progress file and README to document the scripts and their current verification status.
- Static structure checks and `git diff --check` passed. The SQL was not executed against MySQL because the MySQL client/server is not available in the environment, so server compatibility and actual inserts still need verification.
