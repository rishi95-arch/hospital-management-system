# CarePoint Hospital Management System

A BCA student project with a browser-based CarePoint hospital interface and a Java web application for managing basic hospital records.

## Technology

- Frontend: HTML, CSS, and JavaScript
- Backend: Java 17, Servlets, and JSP
- Database: MySQL-compatible TiDB Cloud through JDBC
- Web server: Apache Tomcat 10.1 (packaged with Docker for Render)
- Build: Maven

## Project folders

```text
frontend/                  Existing CarePoint website pages and assets
backend/src/main/java/     Java models, database access, security, and APIs
backend/src/main/webapp/   JSP files, web configuration, and frontend adapter
backend/src/test/java/    Java tests
database/                  Schema, sample data, and migration scripts
```

## Pages

- `frontend/index.html` — public hospital homepage
- `frontend/login.html` — admin login page
- `frontend/dashboard.html` — admin dashboard
- `frontend/patients.html` — patient records
- `frontend/doctors.html` — doctor directory
- `frontend/appointments.html` — appointment records

## Run and test locally

You need JDK 17 or newer and Maven. A MySQL-compatible database is needed to test saved records.

```sh
cd backend
mvn clean verify
```

The build creates `backend/target/carepoint.war`. See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for database setup, private environment variables, and local or Render run steps. Never commit real passwords or database connection values.

## Current verified status — 9 December 2026

- Render serves the Java application from branch `codex/full-stack-project`, commit `2576bd9`.
- The live frontend pages and their local CSS/JavaScript files returned HTTP 200.
- TiDB contains the four tables in `database/schema.sql`; the verified row count was zero for each table.
- The live `/api/health` endpoint returned HTTP 503 (`database: not connected`). Admin login and database-backed create/read/update/delete flows are therefore not verified as working.
- The original [GitHub Pages website](https://rishi95-arch.github.io/hospital-management-system/) still serves the static frontend. It does not run the Java backend.

See [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) for the day-by-day record and [VIVA_PREPARATION.md](VIVA_PREPARATION.md) for student-friendly explanations and practice questions.

All sample names and records are fictional. Do not enter real patient information.
