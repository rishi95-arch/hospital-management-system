# Netlify setup

CarePoint is deployed as a static site from `frontend/` with serverless TypeScript functions in `netlify/functions/`. The existing Java/Tomcat files are not used by this deployment.

## Database

Create the new TiDB schema `carepoint_hospital_live` without deleting the older database. Run `database/netlify-schema.sql` once, or grant the application database user permission to create the schema and required tables. The function migration creates the tables idempotently after the database is reachable.

The production function environment needs these names, scoped to **Functions**:

- `DB_URL` — JDBC MySQL URL ending in `/carepoint_hospital_live` (TiDB host, port 4000)
- `DB_USERNAME`
- `DB_PASSWORD`
- `DB_SSL_MODE` — `VERIFY_IDENTITY`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_DISPLAY_NAME`

Do not put values in `netlify.toml`, source files, GitHub, or browser code. After setting or changing production variables, create a new production deployment. Bootstrap creates the first admin only if `admin_users` has no rows; it does not reset an existing account.

## Build settings

- Build command: `npm run build`
- Publish directory: `frontend`
- Functions directory: `netlify/functions`
- Node.js: 24
- API routes: `/api/*`

## Local checks

Run `npm install`, then `npm test` and `npm run build`. `netlify dev` runs the pages and function routes locally. Database-backed tests require the same environment names with a separate development database.
