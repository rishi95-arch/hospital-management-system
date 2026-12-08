# CarePoint local and free-preview deployment guide

This guide describes how to run the separate Java/Tomcat application. It does not alter the existing GitHub Pages site. The packaged app contains the current `frontend/` pages under `/frontend/` and adds a server-side adapter only while it is running.

## Current verified state

- Render serves the Java application from `codex/full-stack-project` at commit `2576bd9`.
- The six frontend pages and their local CSS/JavaScript files returned HTTP 200.
- TiDB contains `admin_users`, `patients`, `doctors`, and `appointments`. A read-only check found zero rows in each table.
- `/api/health` returned HTTP 503 with `database: not connected`. Admin login and database-backed record changes are not verified as working.
- The original GitHub Pages site remains a separate static frontend; it does not run Java Servlets or JDBC.
- Maven tests use H2 in MySQL compatibility mode. They do not replace testing against the live TiDB database.

## Software needed for local use

- JDK 17 or newer (the project compiles for Java 17).
- Maven 3.8 or newer.
- MySQL 8.0 or a compatible MySQL service.
- Apache Tomcat 10.1 for direct WAR deployment, or Docker to use the provided container.

## Database setup

1. Create a database/user in your local MySQL server. Do not reuse a personal or production database.
2. Run `database/schema.sql` against that server.
3. Optionally load the fictional rows from `database/sample-data.sql`. The SQL dates may need to be updated when you import them.
4. Set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` in your shell or hosting dashboard. Do not put their real values in Git.
5. For a local, non-TLS MySQL server, set `DB_SSL_MODE=DISABLED`. For a remote TLS endpoint, keep `DB_SSL_MODE=VERIFY_IDENTITY` and use the provider's certificate/hostname.

`DB_URL` example (local only): `jdbc:mysql://localhost:3306/carepoint_hospital?serverTimezone=UTC`.

## First administrator

When the web application starts, it creates the first admin only if `ADMIN_USERNAME` and `ADMIN_PASSWORD` are set and the `admin_users` table is empty. Use a unique password with at least 12 characters. `ADMIN_DISPLAY_NAME` is optional. The password is stored as PBKDF2-HMAC-SHA256 with a random salt. If any admin row already exists, startup will not change its password. Keep these environment variables private and remove `ADMIN_PASSWORD` from the runtime configuration after the one-time account has been created. Set a new password through the account-management method you choose; password-change UI is not part of this version.

## Build and run locally

From the repository root:

```sh
cd backend
mvn clean test package
```

The WAR is `backend/target/carepoint.war`. Deploy it to Tomcat 10.1, set the environment variables above, and start Tomcat. For HTTPS hosting, set `COOKIE_SECURE=true`; for local HTTP only, use `COOKIE_SECURE=false`.

With Docker installed, build at the repository root:

```sh
docker build -t carepoint-hospital .
```

Then run it after setting private environment variables in your local shell or a protected env file that is not committed. The container serves `/frontend/index.html`; `/api/health` reports whether JDBC can reach the database.

## API routes

- `GET /api/health` — database health check (public, no secret details returned).
- `POST /api/auth/login`, `GET /api/auth/session`, `POST /api/auth/logout`.
- `/api/patients` — list/search, create, update by ID, and delete by ID.
- `/api/doctors` — list/search, create, update, and deactivate/reactivate.
- `/api/appointments` — list/search/filter, create, update status/details, and cancel.
- `GET /api/dashboard` — database totals and recent/upcoming appointments.

The browser adapter makes same-origin requests and admin routes require a session. Patient birth date is estimated from the existing age-only form because the database schema stores `date_of_birth`; the existing public frontend itself has not been rewritten.

## Existing deployment

- Render service: `carepoint-hospital-system` (Free plan).
- Render branch: `codex/full-stack-project`.
- Public application: <https://carepoint-hospital-system-1had.onrender.com>.
- TiDB Cloud stores the project schema. The Render application currently cannot connect to it; `/api/health` returns HTTP 503.
- Environment variable names are configured in Render. Keep their values private and do not commit them.
- GitHub Pages remains the public static frontend: <https://rishi95-arch.github.io/hospital-management-system/>.

## Verify a deployment

1. Open `/api/health`; a connected database returns HTTP 200 and `{"status":"ok","database":"connected"}`. Current verified result: HTTP 503.
2. Open `/frontend/index.html`, then the login page.
3. Sign in with the privately configured admin account; management routes should redirect to login before authentication.
4. Add and edit a fictional patient and doctor; refresh and confirm values persist.
5. Create an appointment, try the same doctor/date/time again, update status, and cancel it.
6. Check `/api/dashboard` totals and sign out. A signed-out API request should return HTTP 401.

Do not test with real patient details. HTTPS and a connected database are required before calling the integrated site deployed.

## Troubleshooting

- HTTP 503 at `/api/health`: check database service status, DB URL, username/password, database name, and TLS mode.
- Login says service unavailable: the DB must work first, and an initial admin must be created from private environment variables while the admin table is empty.
- HTTP 401 from admin APIs: log in again; sessions expire after 30 minutes of inactivity.
- Patient delete returns HTTP 409: the database prevents deleting patients with appointment history.
- Doctor disappears from appointment choices: only active doctors can be booked; use Reactivate in the directory.
- Duplicate booking returns HTTP 409: a doctor already has that exact date/time slot.
- The schema uses a virtual generated column to reserve only Scheduled slots, allowing a cancelled/completed slot to be booked later. TiDB supports indexes on generated columns, but the migration was not run against TiDB here; verify it in the target database before using it.
- Missing pages after WAR deployment: open `/frontend/index.html`; the root welcome page redirects there.
- On Render Free, the first request after inactivity may be slow because the service sleeps.
