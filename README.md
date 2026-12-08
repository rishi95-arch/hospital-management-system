# Hospital Management Web Application

A medium-level, browser-based BCA semester project for managing basic hospital records.

## Confirmed technology stack

- Frontend: HTML, CSS, JavaScript
- Backend: Java Servlets and JSP
- Database: MySQL through JDBC
- Local server: Apache Tomcat
- Version control: Git and GitHub

## Planned modules

- Public hospital home page
- Basic admin login and dashboard
- Patient records (add, view, edit, delete)
- Doctor records
- Appointments (patient, doctor, date, time, status)

The original CarePoint frontend remains in `frontend/` and the live GitHub Pages site remains a static frontend. The Java/Tomcat application is being prepared separately in `backend/`; its runtime adapter packages the existing frontend files unchanged and connects the existing interfaces to the Servlet API. The complete application is not yet live because a real MySQL service and hosting account have not been connected.

## Development roadmap

1. Day 1 — Project setup and planning
2. Day 2 — Hospital home page
3. Day 3 — Login and dashboard interface (UI preview complete)
4. Day 4 — Patient management interface (UI preview complete)
5. Day 5 — Doctor and appointment interfaces (UI previews complete)
6. Day 6 — MySQL schema and sample data
7. Day 7 — Java model classes, DAO layer, protected Servlet APIs, and existing-page runtime integration (implemented; see test and deployment limits below)
8. Day 8 — Verify JDBC against the real MySQL-compatible database and configure deployment secrets
9. Days 9–10 — Verify the full login and patient/doctor/appointment workflow against the real database
10. Day 11 — Browser, server, security, mobile, and bug-fix review
11. Day 12 — Documentation and final review

The roadmap can change to match actual progress and course requirements. No unfinished feature should be represented as complete.

## Project layout

```text
frontend/
  index.html           # Public hospital homepage (Day 2)
  login.html           # Admin login UI preview (Day 3)
  dashboard.html       # Admin dashboard UI preview (Day 3)
  patients.html        # Patient management UI preview (Day 4)
  doctors.html         # Searchable doctor directory UI preview (Day 5)
  appointments.html    # Appointment scheduling UI preview (Day 5)
  css/style.css        # Homepage styles and responsive layout
  css/forms.css        # Login form styles
  css/dashboard.css    # Login and dashboard layout styles
  css/patients.css     # Patient management form and table styles
  css/doctors.css      # Doctor directory styles
  css/appointments.css # Appointment form and schedule styles
  js/main.js           # Mobile navigation and footer year
  js/login.js          # Password visibility and preview message
  js/dashboard.js      # Mobile sidebar and current date
  js/patients.js       # Temporary sample record add, search, and remove interactions
  js/doctors.js        # Search the sample doctor directory
  js/appointments.js   # Temporary appointment booking, search, and slot check
backend/
  pom.xml              # Maven WAR build (Java 17, Tomcat 10.1)
  src/main/java/       # Java source (Servlets, models, DAO, security, JDBC)
  src/main/webapp/     # Runtime frontend adapter and servlet configuration
  src/test/java/       # Model, password and H2 DAO integration tests
database/              # SQL schema and sample data
DEPLOYMENT_GUIDE.md
VIVA_PREPARATION.md
README.md
.gitignore
```

## Database foundation (Day 6)

The initial MySQL schema is in `database/schema.sql`; fictional development records are in `database/sample-data.sql`. Import the schema first, then the sample data, using MySQL Workbench or the MySQL command-line client. The schema includes admin accounts (password hashes only), patients, doctors, appointments, foreign keys, lookup indexes, and a unique doctor/date/time appointment slot. Sample records are invented for demos and should not be used as real patient data. No admin account is included because the application must create credentials using secure password hashing.

The production SQL scripts have not yet been run against a real MySQL server in this environment. Java uses JDBC and the DAO classes have been tested with H2 in MySQL compatibility mode; connection to the actual MySQL/TiDB service remains unverified.

## Java backend status

- Models: `Patient`, `Doctor`, `Appointment`, and `Admin`, with private fields, constructors, getters/setters, and basic validation.
- JDBC: `DatabaseConnection` reads `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and `DB_SSL_MODE` from environment variables. Remote TLS defaults to hostname verification.
- Security: salted PBKDF2 password hashes, first-admin bootstrap from private environment variables, 30-minute session timeout, admin API protection, same-origin request checks, and a database health endpoint.
- Data APIs: patient create/list/search/update/delete; doctor create/list/search/update/deactivate; appointment create/list/search/update/cancel; and live dashboard totals.
- Appointment slot safety: only a `Scheduled` appointment reserves its doctor/date/time; cancelling/completing releases it. `database/migrations/001_reusable_cancelled_appointment_slots.sql` updates an existing database created before this change.
- Frontend: when served by the Java WAR, a runtime script connects the current screens to the APIs. The original HTML/CSS/JavaScript files remain unmodified. GitHub Pages still serves the original static preview and does not run the Java backend.
- Tests: Maven model/password tests and DAO integration tests against an in-memory H2 test database. These do not prove compatibility with a remote MySQL deployment.

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for local environment setup and the known free hosting limits. See [VIVA_PREPARATION.md](VIVA_PREPARATION.md) for a simple project explanation and practice questions.

## Tools

Use a JDK 17+, Maven, Git, Apache Tomcat 10.1 or Docker, and MySQL. In the inspected environment Java and Maven are available; local Tomcat, MySQL and Docker commands are unavailable. Do not assume they are installed just because the project can compile and run its H2 tests.

## Running the current page

Open the existing GitHub Pages URL to view the public static frontend. Its login and management pages remain demonstration-only. For the separate Java app, build `backend/target/carepoint.war`, deploy it to Tomcat 10.1 (or use the Dockerfile), configure the database/admin environment variables, and visit `/frontend/index.html`. The connected app cannot be demonstrated until a MySQL-compatible database is available and `/api/health` returns success. All bundled patient, doctor, department and appointment data is fictional.
