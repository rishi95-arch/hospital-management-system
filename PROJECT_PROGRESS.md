# Project Progress

This file tracks actual work completed in the Hospital Management Web Application. A task is marked complete only after its work exists in the project.

## Completed

- [x] Day 1 — Project planning, initial folder structure, README, `.gitignore`, and setup checks.
- [x] Day 2 — Public hospital homepage with responsive navigation, introduction, services, departments, contact section, and footer.
- [x] Day 3 — Admin login and dashboard UI previews, including basic browser-side interactions.
- [x] Day 4 — Patient management UI preview with add, search, and remove interactions using temporary sample data.
- [x] Day 5 — Doctor directory and appointment scheduling UI previews with basic browser-side interactions.

## Pending

- [x] Day 6 — Create the initial MySQL schema and fictional sample data scripts; static checks passed. MySQL execution remains unverified because a local MySQL client/server is not available.
- [ ] Day 7 — Add Java model classes and explain the OOP concepts used.
- [ ] Day 8 — Connect the Java application to MySQL with JDBC.
- [ ] Days 9–10 — Implement patient, doctor, and appointment operations.
- [ ] Day 11 — Validate forms and fix bugs.
- [ ] Day 12 — Finish documentation and review the project.

## Day 1 setup notes

- Java and Git are installed.
- Apache Tomcat and the MySQL command-line client were not found in PATH during the setup check.
- Current branch: `main`.
- GitHub remote: `https://github.com/rishi95-arch/hospital-management-system.git`.
- The full application is not complete. The Day 2 static homepage opens directly in a browser; backend/server/database features remain pending.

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

## Day 6 notes

- Added `database/schema.sql` with tables for admin users, patients, doctors, and appointments, including primary/foreign keys, indexes, safe appointment-history delete behavior, and duplicate doctor/time-slot prevention.
- Added `database/sample-data.sql` with fictional patient, doctor, and appointment records. No admin password is seeded; the later application must create hashed credentials.
- Updated this progress file and README to document the scripts and their current verification status.
- Static structure checks and `git diff --check` passed. The SQL was not executed against MySQL because the MySQL client/server is not available in the environment, so server compatibility and actual inserts still need verification.

## Netlify rebuild progress (new branch)

- Started branch `codex/carepoint-netlify-rebuild` from `main` to keep the GitHub Pages branch untouched.
- Connected the existing CarePoint pages to same-site API routes; removed page-only sample records from the admin modules.
- Added TypeScript Netlify API function routes for health, login/session/logout, dashboard, patients, doctors, and appointments.
- Added parameterized database operations, HTTPS session cookies, origin checks for writes, password hashing, idempotent table creation, and initial-admin bootstrap.
- Added a separate `carepoint_hospital_live` schema script, Node 24/Netlify settings, and setup instructions.
- Local checks completed: TypeScript build, Netlify offline build/function bundling, five unit tests, JavaScript syntax checks, HTML reference checks, and production dependency audit (zero reported vulnerabilities).
- **Still blocked:** Netlify account can list existing sites, but there is no CarePoint site among them and creating one returned HTTP 401 Unauthorized. The Netlify site cannot yet be linked to this GitHub branch or deployed.
- **Not verified:** TiDB credentials/schema, live database connection, admin login, database CRUD, browser tests, and public Netlify URL. No live deployment has been made from this branch.
