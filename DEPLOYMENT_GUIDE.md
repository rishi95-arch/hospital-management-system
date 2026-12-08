# CarePoint local and free-preview deployment guide

This guide describes how to run the separate Java/Tomcat application. It does not alter the existing GitHub Pages site. The packaged app contains the current `frontend/` pages under `/frontend/` and adds a server-side adapter only while it is running.

## Current verified state

- Java 17 source compatibility and the Maven WAR build are used.
- The existing SQL file remains the source of truth for table columns.
- Java DAO integration tests use an in-memory H2 database in MySQL compatibility mode. This is helpful for repeatable tests, but it is not a real MySQL/TiDB server test.
- No production database, administrator, Docker service, Render service, or cloud account has been created by this project work.
- The current GitHub Pages deployment remains the static frontend. It does not run Java Servlets or JDBC.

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

## Free hosting notes checked 8 December 2026

These providers and quotas can change. Recheck the linked official pages immediately before creating services. No service or billing account was activated as part of this work.

- Render currently labels free web services as suitable for hobby/testing use and says they spin down after 15 minutes without traffic, with cold starts around one minute. The free filesystem is ephemeral. Usage includes monthly limits; if outbound bandwidth is exhausted, Render says it can bill supplementary usage or suspend services when no payment method is present. Do not attach a payment method or select a paid compute plan. See [Render free instance limits](https://render.com/docs/free).
- TiDB Cloud Starter currently lists free monthly allowances, but says usage beyond the allowance is charged. The official pricing page lists organization-wide allowance plus MySQL-compatible instance-specific limits. TiDB requires TLS on public Starter endpoints; the current JDBC default verifies the server identity. Do not proceed unless the account can enforce a zero-spend cap without payment details; never enable billing for this project. See [TiDB Cloud pricing](https://www.pingcap.com/pricing/) and [TiDB TLS connection notes](https://docs.pingcap.com/tidbcloud/secure-connections-to-serverless-clusters/).
- Render notes that unusually high outbound traffic, including traffic to an external database, may lead to a free service being suspended. Keep database usage small and check the latest limits before choosing this architecture. See [Render free instance limits](https://render.com/docs/free).
- Render Free Postgres is not appropriate for this MySQL JDBC project and currently expires after 30 days, according to Render's documentation.

**Deployment was not performed.** This workspace has no Docker, Tomcat, or MySQL executable, and it has no Render/TiDB account credentials. Manual account creation, resource provisioning, secrets entry, and deployment approval are still required. Do not paste passwords or access tokens into chat or source files.

## Verify a deployment

1. Open `/api/health`; it should return HTTP 200 and `{"status":"ok","database":"connected"}`.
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
