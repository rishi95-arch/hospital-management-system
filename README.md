# CarePoint Hospital Management System

CarePoint is a browser-based hospital administration project for a BCA college submission. It provides an administrator with pages to manage patient, doctor, and appointment records.

## Technology

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js 24 and TypeScript Netlify Functions
- Database: TiDB Cloud through the MySQL protocol
- Deployment: Netlify
- Source control: Git and GitHub

This Netlify branch keeps the earlier GitHub Pages frontend and database SQL as a design starting point. The Java/Tomcat implementation from the separate development branch is not used here; the TypeScript Netlify Functions are the active backend for this branch.

## Project folders

```text
frontend/                 Website pages, styles, and browser JavaScript
netlify/functions/        API function and database/authentication helpers
database/                 Database schemas and sample SQL
tests/                    Small automated input and error-safety checks
netlify.toml              Netlify build, routing, and function settings
package.json              Node dependencies and build/test commands
NETLIFY_SETUP.md          Required production setup steps
```

## Pages and features

- Public hospital homepage
- Admin sign-in with an HTTP-only session cookie
- Database-backed dashboard totals and upcoming appointments
- Patient add, list, search, edit, and delete
- Doctor add, list, search, edit, deactivate, and reactivate
- Appointment booking, search, status filtering, completion, and cancellation
- Parameterized SQL queries, server-side validation, and appointment slot conflict prevention

All administrative APIs require a valid session. Data is read from and written to TiDB; browser storage is not used as the database.

## Database

The new production schema is `carepoint_hospital_live`. It contains `admin_users`, `admin_sessions`, `patients`, `doctors`, and `appointments`. See `database/netlify-schema.sql` for the full schema. The first configured admin is added only when the admin table is empty.

## Local development

Install Node.js 24, then run:

```sh
npm install
npm test
npm run build
netlify dev
```

Local function requests need the environment variable names listed in `NETLIFY_SETUP.md`. Never commit passwords or `.env` files. Database testing requires access to a non-production or approved test schema.

## Deployment

Netlify should build this branch with `npm run build`, publish `frontend/`, and use `netlify/functions/`. Required database and administrator variables must be set in Netlify with Functions scope. See `NETLIFY_SETUP.md` before deploying. A successful static deploy alone does not prove the database or management features are working.
