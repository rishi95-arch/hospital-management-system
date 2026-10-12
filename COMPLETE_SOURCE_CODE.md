# Complete Source Code Reference

This document is a readable snapshot of the current tracked website source and project documentation/configuration. Each section preserves the corresponding file contents inside a fenced code block; files remain separate and are not combined into an executable program.

No Java backend source files are included because none currently exist in the repository. Empty `.gitkeep` placeholders, generated files, caches, `.DS_Store` files, and credentials are excluded.

## `.gitignore`

**Original path:** `.gitignore`
**File type:** gitignore

```gitignore
# Java build output
/build/
/target/
*.class

# IDE settings
.idea/
.vscode/
*.iml

# OS files
.DS_Store
Thumbs.db
```

## `README.md`

**Original path:** `README.md`
**File type:** markdown

````markdown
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

The project is being built incrementally. The public homepage, admin login, dashboard, patient management, doctor directory, and appointment screens are currently frontend previews. Patient records can be added, searched, and removed; appointments can be scheduled and searched. These changes stay in the open page and are not saved. Authentication, database, and backend features are still planned.

## Development roadmap

1. Day 1 — Project setup and planning
2. Day 2 — Hospital home page
3. Day 3 — Login and dashboard interface (UI preview complete)
4. Day 4 — Patient management interface (UI preview complete)
5. Day 5 — Doctor and appointment interfaces (UI previews complete)
6. Day 6 — MySQL schema and sample data
7. Day 7 — Java model classes and OOP
8. Day 8 — JDBC connection
9. Days 9–10 — Patient, doctor, and appointment operations
10. Day 11 — Validation and bug fixes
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
  src/main/java/       # Java source (Servlets, models, DAO)
database/              # SQL schema and sample data
README.md
.gitignore
```

## Database foundation (Day 6)

The initial MySQL schema is in `database/schema.sql`; fictional development records are in `database/sample-data.sql`. Import the schema first, then the sample data, using MySQL Workbench or the MySQL command-line client. The schema includes admin accounts (password hashes only), patients, doctors, appointments, foreign keys, lookup indexes, and a unique doctor/date/time appointment slot. Sample records are invented for demos and should not be used as real patient data. No admin account is included because the application must create credentials using secure password hashing.

These SQL scripts have not yet been run against a MySQL server on this machine: the MySQL client/server was not found in PATH during setup inspection. JDBC and database-backed application behavior are still pending.

## Tools

Use a JDK, Git, a code editor, Apache Tomcat, and MySQL. The local setup should be checked before installing anything. Java and Git are currently available; Tomcat and MySQL command-line tools were not found in PATH during the Day 1 check.

## Running the current page

Open `frontend/index.html`, `frontend/login.html`, `frontend/dashboard.html`, `frontend/patients.html`, `frontend/doctors.html`, or `frontend/appointments.html` in a web browser to view the current UI previews. These static pages do not need Tomcat. The login is not connected to authentication; patient and appointment records are fictional and changes are temporary in the page; and the dashboard uses sample data rather than MySQL. Servlet/JSP functionality will need Tomcat and will be configured in a later stage. Department, contact, patient, doctor, and appointment details are demonstration content and should be reviewed before the final presentation.
````

## `PROJECT_PROGRESS.md`

**Original path:** `PROJECT_PROGRESS.md`
**File type:** markdown

```markdown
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
```

## `frontend/index.html`

**Original path:** `frontend/index.html`
**File type:** html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f6faf9">
    <meta name="description" content="A welcoming hospital homepage concept for the Hospital Management Web Application student project.">
    <title>CarePoint Hospital | Care you can count on</title>
    <link rel="stylesheet" href="css/style.css">
    <script src="js/main.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to content</a>

    <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <symbol id="icon-cross" viewBox="0 0 24 24">
        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" fill="currentColor"/>
      </symbol>
      <symbol id="icon-arrow" viewBox="0 0 24 24">
        <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </symbol>
      <symbol id="icon-heart" viewBox="0 0 24 24">
        <path d="M20.8 8.7c0 5.2-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M5.5 12h3l1.5-3 2.3 6 1.6-3h5.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </symbol>
      <symbol id="icon-person" viewBox="0 0 24 24">
        <circle cx="12" cy="7.5" r="3.3" fill="none" stroke="currentColor" stroke-width="1.7"/>
        <path d="M5.5 20v-1.7a6.5 6.5 0 0 1 13 0V20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </symbol>
      <symbol id="icon-calendar" viewBox="0 0 24 24">
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/>
        <path d="M7.5 3v4m9-4v4M4 9.5h16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </symbol>
      <symbol id="icon-location" viewBox="0 0 24 24">
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" fill="none" stroke="currentColor" stroke-width="1.7"/>
        <circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/>
      </symbol>
      <symbol id="icon-clock" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/>
        <path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </symbol>
    </svg>

    <div class="announcement-bar">
      <div class="container announcement-inner">
        <span class="announcement-dot" aria-hidden="true"></span>
        <p>Thoughtful care for every stage of life</p>
        <a href="#contact">Plan your visit <span aria-hidden="true">&rarr;</span></a>
      </div>
    </div>

    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#home" aria-label="CarePoint Hospital home">
          <span class="brand-mark"><svg aria-hidden="true"><use href="#icon-cross"></use></svg></span>
          <span class="brand-name">carepoint<span>hospital</span></span>
        </a>

        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>

        <nav class="primary-navigation" id="primary-navigation" aria-label="Main navigation">
          <a class="nav-link active" href="#home">Home</a>
          <a class="nav-link" href="#about">About</a>
          <a class="nav-link" href="#services">Services</a>
          <a class="nav-link" href="#departments">Departments</a>
          <a class="nav-link" href="#contact">Contact</a>
          <a class="button button-small header-cta" href="#contact">Get in touch <svg aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <section class="hero" id="home" aria-labelledby="hero-title">
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="eyebrow"><span></span> A hospital for your whole family</p>
            <h1 id="hero-title">Care you can <span>count on.</span></h1>
            <p class="hero-description">A welcoming place for guidance, check-ups and care across life’s everyday health needs.</p>
            <div class="hero-actions">
              <a class="button" href="#services">Explore our services <svg aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
              <a class="text-link" href="#about">Get to know us</a>
            </div>
            <div class="hero-note">
              <span class="note-icon"><svg aria-hidden="true"><use href="#icon-heart"></use></svg></span>
              <p><strong>Care starts with listening.</strong><br>Here for you and your family.</p>
            </div>
          </div>

          <div class="hero-art" aria-label="Illustration of a welcoming hospital building" role="img">
            <div class="art-orbit orbit-one"></div>
            <div class="art-orbit orbit-two"></div>
            <div class="sun-shape"></div>
            <div class="building-shadow"></div>
            <div class="hospital-building">
              <div class="building-roof"><span></span><span></span><span></span><span></span></div>
              <div class="building-sign"><span class="sign-cross"><svg aria-hidden="true"><use href="#icon-cross"></use></svg></span><span>CAREPOINT<br><small>HOSPITAL</small></span></div>
              <div class="building-windows" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              <div class="building-door"></div>
            </div>
            <div class="art-caption"><span class="caption-sparkle" aria-hidden="true">✳</span><span>Here for your health<br><small>Every step of the way</small></span></div>
            <div class="art-leaf leaf-one"></div>
            <div class="art-leaf leaf-two"></div>
          </div>
        </div>
        <div class="hero-wave" aria-hidden="true"></div>
      </section>

      <section class="care-points" aria-label="Our approach to care">
        <div class="container care-points-inner">
          <div><span class="point-number">01</span><span>People-first approach</span></div>
          <div><span class="point-number">02</span><span>Care across specialties</span></div>
          <div><span class="point-number">03</span><span>Clear appointment support</span></div>
        </div>
      </section>

      <section class="section services-section" id="services" aria-labelledby="services-title">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow"><span></span> What we offer</p>
              <h2 id="services-title">Care made a little <span>simpler.</span></h2>
            </div>
            <p class="section-intro">Find the right place to start, with support for common health needs and everyday visits.</p>
          </div>
          <div class="service-grid">
            <article class="service-card service-card-featured">
              <span class="card-index">01</span>
              <span class="service-icon"><svg aria-hidden="true"><use href="#icon-person"></use></svg></span>
              <h3>Doctor consultations</h3>
              <p>Meet with a care professional for guidance, check-ups and follow-up support.</p>
              <a href="#departments" aria-label="Explore departments for doctor consultations">Explore departments <svg aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
            </article>
            <article class="service-card">
              <span class="card-index">02</span>
              <span class="service-icon icon-mint"><svg aria-hidden="true"><use href="#icon-heart"></use></svg></span>
              <h3>Diagnostic support</h3>
              <p>Get help understanding the next steps for common tests and health checks.</p>
              <a href="#contact" aria-label="Contact us about diagnostic support">Learn more <svg aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
            </article>
            <article class="service-card">
              <span class="card-index">03</span>
              <span class="service-icon icon-peach"><svg aria-hidden="true"><use href="#icon-calendar"></use></svg></span>
              <h3>Appointment guidance</h3>
              <p>Our team can help you understand how to plan and prepare for a visit.</p>
              <a href="#contact" aria-label="Contact us for appointment guidance">Plan a visit <svg aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
            </article>
          </div>
        </div>
      </section>

      <section class="about-section" id="about" aria-labelledby="about-title">
        <div class="container about-grid">
          <div class="about-visual" aria-hidden="true">
            <div class="about-circle circle-large"></div>
            <div class="about-circle circle-small"></div>
            <div class="about-quote-card"><span class="quote-mark">“</span><p>Good care is built on trust, time and understanding.</p><span class="quote-line"></span></div>
            <div class="about-stamp"><svg><use href="#icon-heart"></use></svg><span>Care<br>with heart</span></div>
            <div class="about-sparkle sparkle-one">✳</div><div class="about-sparkle sparkle-two">✳</div>
          </div>
          <div class="about-copy">
            <p class="eyebrow"><span></span> A little about us</p>
            <h2 id="about-title">A friendly place to begin your <span>care journey.</span></h2>
            <p>Finding care should feel clear and welcoming. CarePoint brings essential hospital information, departments and visit guidance together in one easy-to-understand place.</p>
            <p>This student project is designed around simple, organized communication between the hospital team and the people they care for.</p>
            <a class="text-link text-link-dark" href="#contact">Talk to our team <svg aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
          </div>
        </div>
      </section>

      <section class="section departments-section" id="departments" aria-labelledby="departments-title">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow"><span></span> Our departments</p>
              <h2 id="departments-title">Different needs, thoughtful <span>care.</span></h2>
            </div>
            <p class="section-intro">Explore some of the specialties represented in this hospital project.</p>
          </div>
          <div class="department-grid">
            <article class="department-card"><span class="department-symbol symbol-blue">G</span><div><h3>General Medicine</h3><p>Everyday health and check-ups</p></div><span class="department-arrow" aria-hidden="true">↗</span></article>
            <article class="department-card"><span class="department-symbol symbol-peach">P</span><div><h3>Pediatrics</h3><p>Care for children and families</p></div><span class="department-arrow" aria-hidden="true">↗</span></article>
            <article class="department-card"><span class="department-symbol symbol-mint">O</span><div><h3>Orthopedics</h3><p>Bones, joints and movement</p></div><span class="department-arrow" aria-hidden="true">↗</span></article>
            <article class="department-card"><span class="department-symbol symbol-lilac">C</span><div><h3>Cardiology</h3><p>Heart health consultations</p></div><span class="department-arrow" aria-hidden="true">↗</span></article>
          </div>
          <p class="demo-note">Department names are sample project content and can be changed to match your final project.</p>
        </div>
      </section>

      <section class="contact-section" id="contact" aria-labelledby="contact-title">
        <div class="container contact-panel">
          <div class="contact-copy">
            <p class="eyebrow eyebrow-light"><span></span> We’re here to help</p>
            <h2 id="contact-title">Your next step starts with a <span>conversation.</span></h2>
            <p>Reach out to learn more about services, departments or planning a visit.</p>
            <a class="button button-light" href="mailto:hello@carepoint.example">Email our team <svg aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
          </div>
          <div class="contact-details">
            <div class="contact-detail"><span class="detail-icon"><svg aria-hidden="true"><use href="#icon-location"></use></svg></span><div><h3>Visit</h3><p>CarePoint Hospital<br>Your City, India</p></div></div>
            <div class="contact-detail"><span class="detail-icon"><svg aria-hidden="true"><use href="#icon-clock"></use></svg></span><div><h3>Hours</h3><p>Monday – Saturday<br>9:00 AM – 6:00 PM</p></div></div>
            <p class="contact-demo-note">Demo contact details — replace these with approved project details before your final presentation.</p>
          </div>
          <div class="contact-decoration" aria-hidden="true"></div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-main">
        <a class="brand brand-footer" href="#home" aria-label="CarePoint Hospital home">
          <span class="brand-mark"><svg aria-hidden="true"><use href="#icon-cross"></use></svg></span>
          <span class="brand-name">carepoint<span>hospital</span></span>
        </a>
        <p>A student project concept for clear, people-first hospital information.</p>
        <div class="footer-links"><a href="#services">Services</a><a href="#departments">Departments</a><a href="#contact">Contact</a><a href="login.html">Admin Login</a></div>
      </div>
      <div class="container footer-bottom"><span>© <span id="current-year">2026</span> CarePoint Hospital — student project concept</span><a href="#home">Back to top ↑</a></div>
    </footer>
  </body>
</html>
```

## `frontend/login.html`

**Original path:** `frontend/login.html`
**File type:** html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f1f7f5">
    <meta name="description" content="Admin sign-in page UI concept for the CarePoint Hospital student project.">
    <title>Admin Login | CarePoint Hospital</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/dashboard.css">
    <link rel="stylesheet" href="css/forms.css">
    <script src="js/login.js" defer></script>
  </head>
  <body class="auth-page">
    <a class="skip-link" href="#login-main">Skip to login form</a>
    <header class="auth-header">
      <div class="container auth-header-inner">
        <a class="brand" href="index.html" aria-label="CarePoint Hospital homepage">
          <span class="brand-mark"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" fill="currentColor"/></svg></span>
          <span class="brand-name">carepoint<span>hospital</span></span>
        </a>
        <a class="auth-back-link" href="index.html">← Back to homepage</a>
      </div>
    </header>

    <main class="auth-main" id="login-main">
      <section class="auth-card" aria-labelledby="login-title">
        <div class="auth-art">
          <div class="auth-art-ring ring-one"></div>
          <div class="auth-art-ring ring-two"></div>
          <div class="auth-art-cross" aria-hidden="true"><span></span><span></span></div>
          <p class="auth-art-label">CAREPOINT <span>ADMIN PORTAL</span></p>
          <div class="auth-art-message">
            <span class="auth-art-kicker">A calm space to coordinate care</span>
            <h2>Welcome back to your hospital workspace.</h2>
            <p>Simple tools for keeping everyday hospital information organized.</p>
          </div>
          <div class="auth-art-footnote"><span></span> Student project UI concept</div>
        </div>

        <div class="auth-form-panel">
          <div class="auth-form-heading">
            <span class="form-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1.5a7 7 0 0 1 14 0V20Z"/></svg></span>
            <p class="eyebrow"><span></span> ADMIN ACCESS</p>
            <h1 id="login-title">Sign in to continue</h1>
            <p class="auth-subtitle">Enter your admin details to preview the dashboard.</p>
          </div>

          <form class="login-form" id="admin-login-form" action="#" method="post">
            <div class="form-field">
              <label for="username">Username or email</label>
              <input id="username" name="username" type="text" autocomplete="username" placeholder="e.g. admin@carepoint.example" minlength="3" required>
            </div>
            <div class="form-field">
              <label for="password">Password</label>
              <div class="password-input-wrap">
                <input id="password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" minlength="6" required>
                <button class="password-toggle" id="password-toggle" type="button" aria-pressed="false" aria-label="Show password">Show</button>
              </div>
              <span class="field-hint">For this UI preview, enter any username and a password with at least 6 characters.</span>
            </div>
            <button class="button login-submit" type="submit">Sign in <span aria-hidden="true">→</span></button>
            <p class="form-status" id="login-status" role="status" aria-live="polite">This is a design preview. Login authentication will be added in a later project stage.</p>
          </form>

          <div class="auth-safe-note"><span aria-hidden="true">i</span><p>Do not use a real password here. This page does not send or save your details.</p></div>
          <a class="auth-mobile-home" href="index.html">Return to the public homepage</a>
        </div>
      </section>
      <p class="auth-page-caption">A student project interface · Authentication is not connected yet</p>
    </main>
  </body>
</html>
```

## `frontend/dashboard.html`

**Original path:** `frontend/dashboard.html`
**File type:** html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f5f8f7">
    <meta name="description" content="Admin dashboard UI concept for the CarePoint Hospital student project.">
    <title>Admin Dashboard | CarePoint Hospital</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/dashboard.css">
    <script src="js/dashboard.js" defer></script>
  </head>
  <body class="dashboard-page">
    <a class="skip-link" href="#dashboard-main">Skip to dashboard content</a>
    <div class="dashboard-layout">
      <aside class="sidebar" id="dashboard-sidebar" aria-label="Admin navigation">
        <a class="brand sidebar-brand" href="index.html" aria-label="CarePoint Hospital homepage">
          <span class="brand-mark"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" fill="currentColor"/></svg></span>
          <span class="brand-name">carepoint<span>hospital</span></span>
        </a>

        <p class="sidebar-label">WORKSPACE</p>
        <nav class="sidebar-navigation" aria-label="Dashboard sections">
          <a class="sidebar-link sidebar-link-active" href="dashboard.html" aria-current="page"><span class="sidebar-icon" aria-hidden="true">⌂</span> Overview</a>
          <a class="sidebar-link" href="patients.html"><span class="sidebar-icon" aria-hidden="true">＋</span> Patients</a>
          <a class="sidebar-link" href="doctors.html"><span class="sidebar-icon" aria-hidden="true">♡</span> Doctors</a>
          <a class="sidebar-link" href="appointments.html"><span class="sidebar-icon" aria-hidden="true">▦</span> Appointments</a>
        </nav>

        <div class="sidebar-bottom">
          <div class="sidebar-project-note"><span class="note-dot"></span><p>UI preview<br><strong>Sample data only</strong></p></div>
          <a class="sidebar-home-link" href="index.html">← Public homepage</a>
          <a class="sidebar-logout" href="login.html"><span aria-hidden="true">↪</span> Back to login</a>
        </div>
      </aside>

      <div class="sidebar-scrim" id="sidebar-scrim"></div>

      <div class="dashboard-content-wrap">
        <header class="dashboard-topbar">
          <button class="sidebar-toggle" id="sidebar-toggle" type="button" aria-expanded="false" aria-controls="dashboard-sidebar" aria-label="Open dashboard navigation"><span></span><span></span><span></span></button>
          <div class="topbar-context"><span class="topbar-dot"></span><span>Admin workspace</span></div>
          <a class="topbar-public-link" href="index.html">View public site <span aria-hidden="true">↗</span></a>
          <div class="admin-avatar" aria-label="Demo administrator">A</div>
        </header>

        <main class="dashboard-main" id="dashboard-main">
          <div class="dashboard-heading-row">
            <div>
              <p class="eyebrow"><span></span> OVERVIEW</p>
              <h1>Good day, Admin <span class="wave-emoji" aria-hidden="true">✳</span></h1>
              <p class="dashboard-welcome">Here’s a simple snapshot of the hospital workspace.</p>
            </div>
            <div class="dashboard-date"><span class="date-label">TODAY</span><strong id="dashboard-date">Date preview</strong></div>
          </div>

          <div class="demo-banner" role="note"><span aria-hidden="true">i</span><p><strong>Dashboard preview:</strong> the numbers and appointments below are sample UI content. Nothing is connected to MySQL yet.</p></div>

          <section class="stats-grid" aria-label="Sample hospital totals">
            <article class="stat-card">
              <div class="stat-card-top"><span class="stat-icon stat-icon-teal" aria-hidden="true">＋</span><span class="stat-label">TOTAL PATIENTS</span></div>
              <strong class="stat-value">128</strong>
              <span class="stat-note">Sample count · not live</span>
            </article>
            <article class="stat-card">
              <div class="stat-card-top"><span class="stat-icon stat-icon-blue" aria-hidden="true">♡</span><span class="stat-label">TOTAL DOCTORS</span></div>
              <strong class="stat-value">12</strong>
              <span class="stat-note">Sample count · not live</span>
            </article>
            <article class="stat-card">
              <div class="stat-card-top"><span class="stat-icon stat-icon-peach" aria-hidden="true">▦</span><span class="stat-label">APPOINTMENTS</span></div>
              <strong class="stat-value">24</strong>
              <span class="stat-note">Sample count · not live</span>
            </article>
          </section>

          <section class="appointments-panel" aria-labelledby="appointments-title">
            <div class="panel-heading">
              <div><p class="eyebrow"><span></span> SCHEDULE</p><h2 id="appointments-title">Recent appointments</h2></div>
              <span class="sample-pill">SAMPLE DATA</span>
            </div>
            <div class="table-scroll">
              <table class="appointment-table">
                <thead><tr><th scope="col">PATIENT</th><th scope="col">DOCTOR</th><th scope="col">DATE &amp; TIME</th><th scope="col">STATUS</th></tr></thead>
                <tbody>
                  <tr><td><span class="patient-avatar avatar-mint">AM</span><span class="table-person">Aarav Mehta</span></td><td>Dr. N. Rao</td><td>04 Oct · 10:30 AM</td><td><span class="status-badge status-scheduled">Scheduled</span></td></tr>
                  <tr><td><span class="patient-avatar avatar-blue">SK</span><span class="table-person">Sara Khan</span></td><td>Dr. P. Shah</td><td>04 Oct · 11:15 AM</td><td><span class="status-badge status-completed">Completed</span></td></tr>
                  <tr><td><span class="patient-avatar avatar-peach">RV</span><span class="table-person">Rohan Verma</span></td><td>Dr. A. Iyer</td><td>04 Oct · 12:00 PM</td><td><span class="status-badge status-cancelled">Cancelled</span></td></tr>
                </tbody>
              </table>
            </div>
            <p class="table-footnote">Names and appointment details are fictional examples for the interface preview.</p>
          </section>

          <footer class="dashboard-footer"><span>CarePoint Hospital · BCA student project</span><span>Dashboard UI only — authentication and database are not connected.</span></footer>
        </main>
      </div>
    </div>
  </body>
</html>
```

## `frontend/patients.html`

**Original path:** `frontend/patients.html`
**File type:** html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f5f8f7">
    <meta name="description" content="Patient management interface preview for the CarePoint Hospital student project.">
    <title>Patients | CarePoint Hospital</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/dashboard.css">
    <link rel="stylesheet" href="css/patients.css">
    <script src="js/dashboard.js" defer></script>
    <script src="js/patients.js" defer></script>
  </head>
  <body class="dashboard-page">
    <a class="skip-link" href="#patients-main">Skip to patient management</a>
    <div class="dashboard-layout">
      <aside class="sidebar" id="dashboard-sidebar" aria-label="Admin navigation">
        <a class="brand sidebar-brand" href="index.html" aria-label="CarePoint Hospital homepage">
          <span class="brand-mark"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" fill="currentColor"/></svg></span>
          <span class="brand-name">carepoint<span>hospital</span></span>
        </a>
        <p class="sidebar-label">WORKSPACE</p>
        <nav class="sidebar-navigation" aria-label="Dashboard sections">
          <a class="sidebar-link" href="dashboard.html"><span class="sidebar-icon" aria-hidden="true">⌂</span> Overview</a>
          <a class="sidebar-link sidebar-link-active" href="patients.html" aria-current="page"><span class="sidebar-icon" aria-hidden="true">＋</span> Patients</a>
          <a class="sidebar-link" href="doctors.html"><span class="sidebar-icon" aria-hidden="true">♡</span> Doctors</a>
          <a class="sidebar-link" href="appointments.html"><span class="sidebar-icon" aria-hidden="true">▦</span> Appointments</a>
        </nav>
        <div class="sidebar-bottom">
          <div class="sidebar-project-note"><span class="note-dot"></span><p>UI preview<br><strong>Session-only sample data</strong></p></div>
          <a class="sidebar-home-link" href="index.html">← Public homepage</a>
          <a class="sidebar-logout" href="login.html"><span aria-hidden="true">↪</span> Back to login</a>
        </div>
      </aside>
      <div class="sidebar-scrim" id="sidebar-scrim"></div>
      <div class="dashboard-content-wrap">
        <header class="dashboard-topbar">
          <button class="sidebar-toggle" id="sidebar-toggle" type="button" aria-expanded="false" aria-controls="dashboard-sidebar" aria-label="Open dashboard navigation"><span></span><span></span><span></span></button>
          <div class="topbar-context"><span class="topbar-dot"></span><span>Admin workspace</span></div>
          <a class="topbar-public-link" href="index.html">View public site <span aria-hidden="true">↗</span></a>
          <div class="admin-avatar" aria-label="Demo administrator">A</div>
        </header>
        <main class="dashboard-main patients-main" id="patients-main">
          <div class="dashboard-heading-row">
            <div>
              <p class="eyebrow"><span></span> PATIENT RECORDS</p>
              <h1>Patients</h1>
              <p class="dashboard-welcome">Add and find patient details in this interface preview.</p>
            </div>
            <div class="dashboard-date"><span class="date-label">TODAY</span><strong id="dashboard-date">Date preview</strong></div>
          </div>
          <div class="demo-banner" role="note"><span aria-hidden="true">i</span><p><strong>Frontend demo:</strong> records are fictional and stay in this page only. They are not saved to MySQL or a server.</p></div>

          <section class="patient-form-panel" aria-labelledby="add-patient-title">
            <div class="patient-panel-heading">
              <div><p class="eyebrow"><span></span> NEW RECORD</p><h2 id="add-patient-title">Add a patient</h2></div>
              <span class="sample-pill">UI PREVIEW</span>
            </div>
            <form id="patient-form" class="patient-form">
              <label class="patient-field patient-field-name" for="patient-name">Full name <span aria-hidden="true">*</span>
                <input id="patient-name" name="name" type="text" autocomplete="name" minlength="2" maxlength="60" placeholder="e.g. Aarav Mehta" required>
              </label>
              <label class="patient-field" for="patient-age">Age <span aria-hidden="true">*</span>
                <input id="patient-age" name="age" type="number" min="0" max="120" inputmode="numeric" placeholder="Age" required>
              </label>
              <label class="patient-field" for="patient-gender">Gender <span aria-hidden="true">*</span>
                <select id="patient-gender" name="gender" required>
                  <option value="" selected disabled>Select</option>
                  <option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option>
                </select>
              </label>
              <label class="patient-field patient-field-contact" for="patient-phone">Phone number <span aria-hidden="true">*</span>
                <input id="patient-phone" name="phone" type="tel" autocomplete="tel" minlength="7" maxlength="15" pattern="[0-9+() -]{7,15}" placeholder="e.g. 98765 43210" required>
              </label>
              <button class="patient-submit" type="submit"><span aria-hidden="true">＋</span> Add patient</button>
            </form>
            <p id="patient-feedback" class="patient-feedback" role="status" aria-live="polite"></p>
          </section>

          <section class="patient-list-panel" aria-labelledby="patient-list-title">
            <div class="patient-list-heading">
              <div><p class="eyebrow"><span></span> DIRECTORY</p><h2 id="patient-list-title">Patient list <span class="patient-count" id="patient-count">0 records</span></h2></div>
              <label class="patient-search-label" for="patient-search">Search patients
                <input id="patient-search" type="search" placeholder="Search by name or phone">
              </label>
            </div>
            <div class="table-scroll">
              <table class="appointment-table patient-table">
                <thead><tr><th scope="col">PATIENT</th><th scope="col">AGE</th><th scope="col">GENDER</th><th scope="col">PHONE</th><th scope="col"><span class="visually-hidden">ACTION</span></th></tr></thead>
                <tbody id="patient-table-body"></tbody>
              </table>
            </div>
            <p class="table-footnote" id="patient-empty-state">No matching patient records.</p>
          </section>
          <footer class="dashboard-footer"><span>CarePoint Hospital · BCA student project</span><span>Demo only — no authentication or database connection.</span></footer>
        </main>
      </div>
    </div>
  </body>
</html>
```

## `frontend/doctors.html`

**Original path:** `frontend/doctors.html`
**File type:** html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f5f8f7">
    <meta name="description" content="Doctor directory interface preview for the CarePoint Hospital student project.">
    <title>Doctors | CarePoint Hospital</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/dashboard.css">
    <link rel="stylesheet" href="css/doctors.css">
    <script src="js/dashboard.js" defer></script>
    <script src="js/doctors.js" defer></script>
  </head>
  <body class="dashboard-page">
    <a class="skip-link" href="#doctors-main">Skip to doctor directory</a>
    <div class="dashboard-layout">
      <aside class="sidebar" id="dashboard-sidebar" aria-label="Admin navigation">
        <a class="brand sidebar-brand" href="index.html" aria-label="CarePoint Hospital homepage">
          <span class="brand-mark"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" fill="currentColor"/></svg></span>
          <span class="brand-name">carepoint<span>hospital</span></span>
        </a>
        <p class="sidebar-label">WORKSPACE</p>
        <nav class="sidebar-navigation" aria-label="Dashboard sections">
          <a class="sidebar-link" href="dashboard.html"><span class="sidebar-icon" aria-hidden="true">⌂</span> Overview</a>
          <a class="sidebar-link" href="patients.html"><span class="sidebar-icon" aria-hidden="true">＋</span> Patients</a>
          <a class="sidebar-link sidebar-link-active" href="doctors.html" aria-current="page"><span class="sidebar-icon" aria-hidden="true">♡</span> Doctors</a>
          <a class="sidebar-link" href="appointments.html"><span class="sidebar-icon" aria-hidden="true">▦</span> Appointments</a>
        </nav>
        <div class="sidebar-bottom">
          <div class="sidebar-project-note"><span class="note-dot"></span><p>UI preview<br><strong>Sample data only</strong></p></div>
          <a class="sidebar-home-link" href="index.html">← Public homepage</a>
          <a class="sidebar-logout" href="login.html"><span aria-hidden="true">↪</span> Back to login</a>
        </div>
      </aside>
      <div class="sidebar-scrim" id="sidebar-scrim"></div>
      <div class="dashboard-content-wrap">
        <header class="dashboard-topbar">
          <button class="sidebar-toggle" id="sidebar-toggle" type="button" aria-expanded="false" aria-controls="dashboard-sidebar" aria-label="Open dashboard navigation"><span></span><span></span><span></span></button>
          <div class="topbar-context"><span class="topbar-dot"></span><span>Admin workspace</span></div>
          <a class="topbar-public-link" href="index.html">View public site <span aria-hidden="true">↗</span></a>
          <div class="admin-avatar" aria-label="Demo administrator">A</div>
        </header>
        <main class="dashboard-main doctors-main" id="doctors-main">
          <div class="dashboard-heading-row">
            <div>
              <p class="eyebrow"><span></span> CARE TEAM</p>
              <h1>Doctors</h1>
              <p class="dashboard-welcome">Browse the hospital team in this directory preview.</p>
            </div>
            <div class="dashboard-date"><span class="date-label">TODAY</span><strong id="dashboard-date">Date preview</strong></div>
          </div>
          <div class="demo-banner" role="note"><span aria-hidden="true">i</span><p><strong>Sample directory:</strong> names, departments, and contact details below are fictional examples, not hospital records.</p></div>
          <section class="doctor-list-panel" aria-labelledby="doctor-list-title">
            <div class="doctor-list-heading">
              <div><p class="eyebrow"><span></span> DIRECTORY</p><h2 id="doctor-list-title">Our doctors <span class="doctor-count" id="doctor-count">0 doctors</span></h2></div>
              <label class="doctor-search-label" for="doctor-search">Find a doctor
                <input id="doctor-search" type="search" placeholder="Search name or department">
              </label>
            </div>
            <div class="table-scroll">
              <table class="appointment-table doctor-table">
                <thead><tr><th scope="col">DOCTOR</th><th scope="col">DEPARTMENT</th><th scope="col">EXPERIENCE</th><th scope="col">PHONE</th><th scope="col">AVAILABILITY</th></tr></thead>
                <tbody id="doctor-table-body"></tbody>
              </table>
            </div>
            <p class="table-footnote" id="doctor-empty-state">Doctor details are demonstration content only.</p>
          </section>
          <footer class="dashboard-footer"><span>CarePoint Hospital · BCA student project</span><span>Directory preview only — not connected to a database.</span></footer>
        </main>
      </div>
    </div>
  </body>
</html>
```

## `frontend/appointments.html`

**Original path:** `frontend/appointments.html`
**File type:** html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f5f8f7">
    <meta name="description" content="Appointment management interface preview for the CarePoint Hospital student project.">
    <title>Appointments | CarePoint Hospital</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/dashboard.css">
    <link rel="stylesheet" href="css/appointments.css">
    <script src="js/dashboard.js" defer></script>
    <script src="js/appointments.js" defer></script>
  </head>
  <body class="dashboard-page">
    <a class="skip-link" href="#appointments-main">Skip to appointment management</a>
    <div class="dashboard-layout">
      <aside class="sidebar" id="dashboard-sidebar" aria-label="Admin navigation">
        <a class="brand sidebar-brand" href="index.html" aria-label="CarePoint Hospital homepage">
          <span class="brand-mark"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" fill="currentColor"/></svg></span>
          <span class="brand-name">carepoint<span>hospital</span></span>
        </a>
        <p class="sidebar-label">WORKSPACE</p>
        <nav class="sidebar-navigation" aria-label="Dashboard sections">
          <a class="sidebar-link" href="dashboard.html"><span class="sidebar-icon" aria-hidden="true">⌂</span> Overview</a>
          <a class="sidebar-link" href="patients.html"><span class="sidebar-icon" aria-hidden="true">＋</span> Patients</a>
          <a class="sidebar-link" href="doctors.html"><span class="sidebar-icon" aria-hidden="true">♡</span> Doctors</a>
          <a class="sidebar-link sidebar-link-active" href="appointments.html" aria-current="page"><span class="sidebar-icon" aria-hidden="true">▦</span> Appointments</a>
        </nav>
        <div class="sidebar-bottom">
          <div class="sidebar-project-note"><span class="note-dot"></span><p>UI preview<br><strong>Session-only sample data</strong></p></div>
          <a class="sidebar-home-link" href="index.html">← Public homepage</a>
          <a class="sidebar-logout" href="login.html"><span aria-hidden="true">↪</span> Back to login</a>
        </div>
      </aside>
      <div class="sidebar-scrim" id="sidebar-scrim"></div>
      <div class="dashboard-content-wrap">
        <header class="dashboard-topbar">
          <button class="sidebar-toggle" id="sidebar-toggle" type="button" aria-expanded="false" aria-controls="dashboard-sidebar" aria-label="Open dashboard navigation"><span></span><span></span><span></span></button>
          <div class="topbar-context"><span class="topbar-dot"></span><span>Admin workspace</span></div>
          <a class="topbar-public-link" href="index.html">View public site <span aria-hidden="true">↗</span></a>
          <div class="admin-avatar" aria-label="Demo administrator">A</div>
        </header>
        <main class="dashboard-main appointments-main" id="appointments-main">
          <div class="dashboard-heading-row">
            <div>
              <p class="eyebrow"><span></span> VISITS &amp; SCHEDULE</p>
              <h1>Appointments</h1>
              <p class="dashboard-welcome">Schedule a visit in this interface preview.</p>
            </div>
            <div class="dashboard-date"><span class="date-label">TODAY</span><strong id="dashboard-date">Date preview</strong></div>
          </div>
          <div class="demo-banner" role="note"><span aria-hidden="true">i</span><p><strong>Frontend demo:</strong> appointment options and records are fictional. New entries only stay in this page and are not saved to MySQL.</p></div>
          <section class="appointment-form-panel" aria-labelledby="new-appointment-title">
            <div class="appointment-panel-heading">
              <div><p class="eyebrow"><span></span> NEW VISIT</p><h2 id="new-appointment-title">Book an appointment</h2></div>
              <span class="sample-pill">UI PREVIEW</span>
            </div>
            <form id="appointment-form" class="appointment-form">
              <label class="appointment-field" for="appointment-patient">Patient <span aria-hidden="true">*</span>
                <select id="appointment-patient" name="patient" required><option value="" selected disabled>Select a patient</option></select>
              </label>
              <label class="appointment-field" for="appointment-doctor">Doctor <span aria-hidden="true">*</span>
                <select id="appointment-doctor" name="doctor" required><option value="" selected disabled>Select a doctor</option></select>
              </label>
              <label class="appointment-field" for="appointment-date">Date <span aria-hidden="true">*</span>
                <input id="appointment-date" name="date" type="date" required>
              </label>
              <label class="appointment-field" for="appointment-time">Time <span aria-hidden="true">*</span>
                <select id="appointment-time" name="time" required><option value="" selected disabled>Select a time</option><option>09:00</option><option>10:30</option><option>11:15</option><option>12:00</option><option>14:30</option><option>16:00</option></select>
              </label>
              <button class="appointment-submit" type="submit"><span aria-hidden="true">＋</span> Book visit</button>
            </form>
            <p id="appointment-feedback" class="appointment-feedback" role="status" aria-live="polite"></p>
          </section>
          <section class="appointment-list-panel" aria-labelledby="appointment-list-title">
            <div class="appointment-list-heading">
              <div><p class="eyebrow"><span></span> SCHEDULE</p><h2 id="appointment-list-title">Appointment list <span class="appointment-count" id="appointment-count">0 appointments</span></h2></div>
              <label class="appointment-search-label" for="appointment-search">Find an appointment
                <input id="appointment-search" type="search" placeholder="Search patient or doctor">
              </label>
            </div>
            <div class="table-scroll">
              <table class="appointment-table schedule-table">
                <thead><tr><th scope="col">PATIENT</th><th scope="col">DOCTOR</th><th scope="col">DATE</th><th scope="col">TIME</th><th scope="col">STATUS</th></tr></thead>
                <tbody id="appointment-table-body"></tbody>
              </table>
            </div>
            <p class="table-footnote" id="appointment-empty-state">Names and visits are fictional examples for the interface preview.</p>
          </section>
          <footer class="dashboard-footer"><span>CarePoint Hospital · BCA student project</span><span>Appointments preview only — no patient records are stored.</span></footer>
        </main>
      </div>
    </div>
  </body>
</html>
```

## `frontend/css/style.css`

**Original path:** `frontend/css/style.css`
**File type:** css

```css
:root {
  color-scheme: light;
  --ink: #153a3d;
  --ink-soft: #466467;
  --teal: #167c78;
  --teal-dark: #0d625f;
  --mint: #e2f2ef;
  --mint-pale: #f3f9f7;
  --paper: #ffffff;
  --line: #dce9e6;
  --peach: #f8e3d7;
  --shadow: 0 18px 45px rgba(20, 65, 65, .1);
  --font-body: 'Avenir Next', Avenir, 'Segoe UI', sans-serif;
  --font-heading: 'Avenir Next', Avenir, 'Segoe UI', sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--font-body); font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased; }
svg { display: block; width: 1.2rem; height: 1.2rem; }
.icon-library { position: absolute; width: 0; height: 0; overflow: hidden; }
.container { width: min(1160px, calc(100% - 48px)); margin-inline: auto; }
.skip-link { position: absolute; top: -60px; left: 20px; z-index: 1000; padding: 10px 16px; border-radius: 8px; background: var(--ink); color: white; }
.skip-link:focus { top: 12px; }
a { color: inherit; text-decoration: none; }
a:focus-visible, button:focus-visible { outline: 3px solid #ed9e68; outline-offset: 4px; }

.announcement-bar { background: var(--ink); color: #eaf5f2; font-size: .77rem; letter-spacing: .015em; }
.announcement-inner { min-height: 38px; display: flex; align-items: center; gap: 9px; }
.announcement-inner p { margin: 0; }
.announcement-dot { width: 7px; height: 7px; border-radius: 50%; background: #85c9a5; }
.announcement-inner a { margin-left: auto; color: #c4e3d9; }
.announcement-inner a span { padding-left: 5px; }

.site-header { position: sticky; top: 0; z-index: 50; background: rgba(255, 255, 255, .96); border-bottom: 1px solid rgba(220, 233, 230, .78); backdrop-filter: blur(12px); }
.header-inner { display: flex; min-height: 82px; align-items: center; justify-content: space-between; gap: 30px; }
.brand { display: inline-flex; align-items: center; gap: 10px; flex: 0 0 auto; }
.brand-mark { display: grid; width: 38px; height: 38px; place-items: center; border-radius: 12px; background: var(--teal); color: white; }
.brand-mark svg { width: 20px; height: 20px; }
.brand-name { display: flex; flex-direction: column; color: var(--ink); font-family: var(--font-heading); font-size: 1.16rem; font-weight: 800; line-height: 1.05; letter-spacing: -.055em; }
.brand-name span { margin-top: 3px; color: #6f8887; font-family: var(--font-body); font-size: .56rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; }
.primary-navigation { display: flex; align-items: center; gap: clamp(18px, 2.5vw, 34px); }
.nav-link { position: relative; padding: 8px 0; color: #587072; font-size: .85rem; font-weight: 600; transition: color .2s ease; }
.nav-link:hover, .nav-link.active { color: var(--teal-dark); }
.nav-link.active::after { position: absolute; right: 0; bottom: 1px; left: 0; height: 2px; background: var(--teal); content: ''; }
.button { display: inline-flex; min-height: 50px; align-items: center; justify-content: center; gap: 14px; padding: 0 21px; border: 1px solid var(--teal); border-radius: 7px; background: var(--teal); color: white; font-size: .87rem; font-weight: 700; transition: background .2s ease, transform .2s ease; }
.button:hover { transform: translateY(-2px); background: var(--teal-dark); }
.button svg, .text-link svg { width: 17px; height: 17px; }
.button-small { min-height: 42px; padding-inline: 15px; font-size: .79rem; }
.menu-toggle { display: none; }

.hero { position: relative; overflow: hidden; padding: 82px 0 56px; background: var(--mint-pale); }
.hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr .94fr; align-items: center; gap: 48px; }
.hero-copy { padding: 6px 0 20px; }
.eyebrow { display: flex; align-items: center; gap: 9px; margin: 0 0 18px; color: var(--teal); font-size: .72rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.eyebrow > span { width: 20px; height: 2px; background: currentColor; }
h1, h2, h3, p { overflow-wrap: break-word; }
h1, h2, h3 { margin-top: 0; font-family: var(--font-heading); }
.hero h1 { max-width: 610px; margin-bottom: 20px; font-size: clamp(3.4rem, 6.2vw, 5.65rem); font-weight: 700; line-height: .99; letter-spacing: -.075em; }
.hero h1 span, .section-heading h2 span, .about-copy h2 span, .contact-copy h2 span { color: var(--teal); }
.hero-description { max-width: 510px; margin: 0; color: var(--ink-soft); font-size: 1.08rem; line-height: 1.75; }
.hero-actions { display: flex; align-items: center; gap: 26px; margin-top: 28px; }
.text-link { display: inline-flex; align-items: center; gap: 8px; color: var(--ink); font-size: .87rem; font-weight: 700; }
.text-link:hover { color: var(--teal); }
.hero-note { display: flex; align-items: center; gap: 13px; margin-top: 40px; }
.note-icon { display: grid; width: 43px; height: 43px; place-items: center; border: 1px solid #c9e1dc; border-radius: 50%; color: var(--teal); }
.note-icon svg { width: 21px; height: 21px; }
.hero-note p { margin: 0; color: #6a8282; font-size: .75rem; line-height: 1.5; }
.hero-note strong { color: var(--ink); font-size: .81rem; }

.hero-art { position: relative; min-height: 425px; overflow: hidden; border-radius: 46% 46% 15px 15px; background: linear-gradient(145deg, #d8efea 2%, #b6dbd2 52%, #95c7ba 100%); isolation: isolate; }
.hero-art::after { position: absolute; z-index: -1; right: -10%; bottom: -23%; left: -12%; height: 58%; border-radius: 50% 50% 0 0; background: #76ae9d; content: ''; }
.art-orbit { position: absolute; border: 1px solid rgba(255,255,255,.48); border-radius: 50%; }
.orbit-one { top: 7%; left: 13%; width: 74%; height: 76%; transform: rotate(-20deg); }
.orbit-two { top: 15%; left: 8%; width: 83%; height: 72%; transform: rotate(19deg); }
.sun-shape { position: absolute; top: 11%; right: 15%; width: 78px; height: 78px; border-radius: 50%; background: #f7d49a; box-shadow: 0 0 0 14px rgba(255,255,255,.13); }
.building-shadow { position: absolute; right: 13%; bottom: 14%; left: 12%; height: 9%; border-radius: 50%; background: rgba(27, 81, 73, .2); filter: blur(11px); }
.hospital-building { position: absolute; right: 15%; bottom: 17%; left: 15%; height: 55%; border: 5px solid rgba(255,255,255,.65); border-bottom: 0; border-radius: 8px 8px 0 0; background: #fbfdfb; box-shadow: 0 22px 40px rgba(29, 91, 80, .14); }
.building-roof { position: absolute; top: -13px; right: -11px; left: -11px; display: flex; height: 14px; justify-content: space-around; border-radius: 5px; background: #338e80; }
.building-roof span { width: 5px; height: 100%; background: rgba(255,255,255,.2); }
.building-sign { position: absolute; top: 14%; left: 50%; display: flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid #e5eeeb; border-radius: 7px; background: #fff; color: var(--ink); font-size: .55rem; font-weight: 800; letter-spacing: .08em; line-height: 1.4; transform: translateX(-50%); white-space: nowrap; }
.building-sign small { color: var(--teal); font-size: .44rem; letter-spacing: .15em; }
.sign-cross { display: grid; width: 24px; height: 24px; place-items: center; border-radius: 6px; background: var(--teal); color: white; }
.sign-cross svg { width: 13px; height: 13px; }
.building-windows { position: absolute; top: 45%; right: 9%; left: 9%; display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.building-windows i { height: 36px; border: 1px solid #d6eae5; border-radius: 3px; background: #d5eee8; }
.building-door { position: absolute; bottom: 0; left: 50%; width: 16%; height: 30%; border: 3px solid #e3eeea; border-bottom: 0; border-radius: 24px 24px 0 0; background: #87c4b5; transform: translateX(-50%); }
.art-caption { position: absolute; z-index: 3; right: 5%; bottom: 9%; display: flex; align-items: center; gap: 10px; padding: 11px 16px; border: 1px solid rgba(255,255,255,.82); border-radius: 10px; background: rgba(255,255,255,.92); box-shadow: var(--shadow); color: var(--ink); font-size: .71rem; font-weight: 700; line-height: 1.35; }
.art-caption small { color: #708785; font-size: .65rem; font-weight: 500; }
.caption-sparkle { color: #e19d61; font-size: 1.45rem; }
.art-leaf { position: absolute; z-index: 2; bottom: 12%; width: 32px; height: 66px; border-radius: 100% 0 100% 0; background: #367e6e; opacity: .8; transform-origin: bottom; }
.leaf-one { left: 8%; transform: rotate(-25deg); }
.leaf-two { left: 12%; height: 51px; background: #579c85; transform: rotate(25deg); }
.hero-wave { position: absolute; bottom: -1px; left: -2%; width: 104%; height: 17px; border-radius: 50% 50% 0 0; background: white; }

.care-points { border-bottom: 1px solid var(--line); }
.care-points-inner { display: grid; min-height: 81px; grid-template-columns: repeat(3, 1fr); align-items: center; }
.care-points-inner > div { display: flex; align-items: center; justify-content: center; gap: 12px; color: #587174; font-size: .83rem; font-weight: 600; }
.care-points-inner > div + div { border-left: 1px solid var(--line); }
.point-number { color: #94b8b0; font-family: var(--font-heading); font-size: .71rem; font-weight: 800; letter-spacing: .08em; }

.section { padding: 100px 0; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 45px; margin-bottom: 37px; }
.section-heading .eyebrow { margin-bottom: 14px; }
.section-heading h2, .about-copy h2 { max-width: 600px; margin: 0; font-size: clamp(2.1rem, 4vw, 3.35rem); font-weight: 700; line-height: 1.12; letter-spacing: -.06em; }
.section-intro { max-width: 335px; margin: 0 0 4px; color: #6d8283; font-size: .93rem; line-height: 1.7; }
.service-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.service-card { position: relative; min-height: 276px; padding: 27px 27px 23px; border: 1px solid var(--line); border-radius: 10px; background: #fff; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
.service-card:hover { transform: translateY(-4px); border-color: #b6d6ce; box-shadow: 0 15px 35px rgba(30, 78, 75, .08); }
.service-card-featured { background: #f5faf8; }
.card-index { position: absolute; top: 24px; right: 25px; color: #a8c4be; font-family: var(--font-heading); font-size: .72rem; font-weight: 700; }
.service-icon { display: grid; width: 49px; height: 49px; place-items: center; border-radius: 14px; background: #d7ebe5; color: var(--teal); }
.service-icon svg { width: 25px; height: 25px; }
.icon-mint { background: #e7f0da; color: #648347; }
.icon-peach { background: #fae8da; color: #b66d45; }
.service-card h3 { margin: 20px 0 8px; font-size: 1.14rem; letter-spacing: -.035em; }
.service-card p { min-height: 54px; margin: 0; color: #6e8281; font-size: .86rem; line-height: 1.6; }
.service-card > a { display: inline-flex; align-items: center; gap: 9px; margin-top: 17px; color: var(--teal-dark); font-size: .78rem; font-weight: 700; }
.service-card > a svg { width: 16px; height: 16px; transition: transform .2s ease; }
.service-card > a:hover svg { transform: translateX(3px); }

.about-section { overflow: hidden; padding: 89px 0; background: #f1f7f5; }
.about-grid { display: grid; grid-template-columns: .88fr 1fr; align-items: center; gap: clamp(55px, 9vw, 120px); }
.about-visual { position: relative; min-height: 355px; }
.about-circle { position: absolute; border-radius: 50%; }
.circle-large { top: 9%; left: 13%; width: 280px; height: 280px; background: #c2e1d8; }
.circle-small { top: 1%; left: 56%; width: 105px; height: 105px; background: #f6d7bf; }
.about-quote-card { position: absolute; top: 28%; left: 4%; width: 83%; max-width: 365px; min-height: 172px; padding: 25px 29px; border: 1px solid rgba(255,255,255,.75); border-radius: 9px; background: rgba(255,255,255,.95); box-shadow: var(--shadow); }
.quote-mark { color: var(--teal); font-family: Georgia, serif; font-size: 3.3rem; line-height: .9; }
.about-quote-card p { max-width: 270px; margin: 4px 0 16px; font-family: var(--font-heading); font-size: 1.23rem; font-weight: 600; line-height: 1.4; letter-spacing: -.04em; }
.quote-line { display: block; width: 38px; height: 3px; border-radius: 4px; background: #dd9864; }
.about-stamp { position: absolute; right: 1%; bottom: 6%; display: flex; width: 105px; height: 105px; flex-direction: column; align-items: center; justify-content: center; gap: 5px; border: 7px solid #f1f7f5; border-radius: 50%; background: var(--teal); color: white; font-size: .61rem; font-weight: 700; line-height: 1.2; text-align: center; text-transform: uppercase; }
.about-stamp svg { width: 23px; height: 23px; }
.about-sparkle { position: absolute; color: #d4915d; }
.sparkle-one { top: 8%; left: 3%; font-size: 1.3rem; }
.sparkle-two { right: 10%; bottom: 35%; color: var(--teal); font-size: .9rem; }
.about-copy > p:not(.eyebrow) { max-width: 490px; color: #6a8081; font-size: .94rem; line-height: 1.75; }
.about-copy h2 { margin-bottom: 20px; }
.about-copy h2 span { display: inline; }
.about-copy .text-link { margin-top: 9px; color: var(--teal-dark); }

.departments-section { padding-top: 100px; padding-bottom: 98px; }
.department-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 13px; }
.department-card { display: flex; min-height: 100px; align-items: center; gap: 16px; padding: 17px 20px; border: 1px solid var(--line); border-radius: 8px; background: white; transition: border-color .2s ease, background .2s ease; }
.department-card:hover { border-color: #add1c7; background: #fbfdfc; }
.department-symbol { display: grid; width: 46px; height: 46px; flex: 0 0 auto; place-items: center; border-radius: 50%; font-family: var(--font-heading); font-size: 1.15rem; font-weight: 700; }
.symbol-blue { background: #e0eff4; color: #477f91; }
.symbol-peach { background: #f8e5d9; color: #b46e48; }
.symbol-mint { background: #e2efe1; color: #64876b; }
.symbol-lilac { background: #ece8f5; color: #806f9f; }
.department-card h3 { margin: 0 0 3px; font-size: .96rem; letter-spacing: -.025em; }
.department-card p { margin: 0; color: #7e9090; font-size: .77rem; }
.department-arrow { margin-left: auto; color: #88aaa3; font-size: 1.05rem; }
.demo-note { margin: 16px 0 0; color: #8a9b9a; font-size: .72rem; }

.contact-section { padding: 0 0 95px; }
.contact-panel { position: relative; display: grid; grid-template-columns: 1.15fr .85fr; gap: 70px; overflow: hidden; padding: 54px 62px; border-radius: 12px; background: var(--ink); color: white; }
.contact-copy, .contact-details { position: relative; z-index: 1; }
.eyebrow-light { color: #a8d6ca; }
.contact-copy h2 { max-width: 580px; margin: 0 0 16px; font-size: clamp(2rem, 3.7vw, 3rem); line-height: 1.12; letter-spacing: -.06em; }
.contact-copy h2 span { color: #90d0bf; }
.contact-copy > p:not(.eyebrow) { max-width: 450px; margin: 0; color: #bbd0ce; font-size: .91rem; }
.button-light { margin-top: 25px; border-color: white; background: white; color: var(--ink); }
.button-light:hover { border-color: #dff1ec; background: #dff1ec; }
.contact-details { display: grid; align-content: center; gap: 21px; padding-left: 30px; border-left: 1px solid rgba(212, 236, 230, .2); }
.contact-detail { display: flex; align-items: flex-start; gap: 13px; }
.detail-icon { display: grid; width: 34px; height: 34px; flex: 0 0 auto; place-items: center; border: 1px solid rgba(188, 226, 216, .4); border-radius: 8px; color: #a7d8ca; }
.detail-icon svg { width: 18px; height: 18px; }
.contact-detail h3 { margin: 0 0 3px; color: #c2e5dc; font-size: .76rem; letter-spacing: .06em; text-transform: uppercase; }
.contact-detail p { margin: 0; color: #f1f8f6; font-size: .85rem; line-height: 1.5; }
.contact-demo-note { margin: -4px 0 0 47px; color: #a5bfbb; font-size: .66rem; line-height: 1.5; }
.contact-decoration { position: absolute; top: -170px; right: -165px; width: 390px; height: 390px; border: 1px solid rgba(140, 195, 182, .14); border-radius: 50%; box-shadow: 0 0 0 26px rgba(140, 195, 182, .04), 0 0 0 54px rgba(140, 195, 182, .035); }

.site-footer { background: #f4f8f7; }
.footer-main { display: flex; min-height: 112px; align-items: center; justify-content: space-between; gap: 30px; }
.brand-footer .brand-mark { width: 34px; height: 34px; border-radius: 10px; }
.footer-main > p { max-width: 340px; margin: 0; color: #7b8e8d; font-size: .76rem; }
.footer-links { display: flex; gap: 22px; color: #587274; font-size: .76rem; font-weight: 600; }
.footer-links a:hover, .footer-bottom a:hover { color: var(--teal); }
.footer-bottom { display: flex; min-height: 53px; align-items: center; justify-content: space-between; border-top: 1px solid #deebe7; color: #829392; font-size: .68rem; }
.footer-bottom a { font-weight: 600; }

@media (max-width: 900px) {
  .primary-navigation { gap: 17px; }
  .nav-link { font-size: .79rem; }
  .header-cta { display: none; }
  .hero-grid { gap: 28px; }
  .hero h1 { font-size: clamp(3.2rem, 7vw, 4.5rem); }
  .hero-art { min-height: 370px; }
  .section { padding: 82px 0; }
  .about-grid { gap: 55px; }
  .contact-panel { gap: 35px; padding: 48px; }
}

@media (max-width: 680px) {
  html { scroll-padding-top: 72px; }
  .container { width: min(100% - 36px, 520px); }
  .announcement-inner { min-height: 35px; font-size: .65rem; }
  .announcement-inner a { font-size: .65rem; }
  .header-inner { min-height: 68px; }
  .brand-mark { width: 35px; height: 35px; }
  .menu-toggle { display: flex; width: 42px; height: 42px; flex-direction: column; align-items: center; justify-content: center; gap: 5px; border: 1px solid var(--line); border-radius: 7px; background: white; cursor: pointer; }
  .menu-toggle span { width: 17px; height: 2px; border-radius: 2px; background: var(--ink); transition: transform .2s ease, opacity .2s ease; }
  .menu-toggle[aria-expanded="true"] span:first-child { transform: translateY(7px) rotate(45deg); }
  .menu-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
  .menu-toggle[aria-expanded="true"] span:last-child { transform: translateY(-7px) rotate(-45deg); }
  .primary-navigation { position: absolute; top: 100%; right: 0; left: 0; display: none; align-items: stretch; gap: 0; padding: 9px 18px 18px; border-bottom: 1px solid var(--line); background: white; box-shadow: 0 15px 25px rgba(20,65,65,.08); }
  .primary-navigation.is-open { display: flex; flex-direction: column; }
  .nav-link { padding: 12px 3px; border-bottom: 1px solid #eef3f1; font-size: .88rem; }
  .nav-link.active::after { display: none; }
  .header-cta { display: inline-flex; align-self: flex-start; margin-top: 13px; }
  .hero { padding: 55px 0 39px; }
  .hero-grid { grid-template-columns: 1fr; gap: 34px; }
  .hero-copy { padding: 0; }
  .hero h1 { max-width: 470px; font-size: clamp(3.25rem, 14vw, 4.8rem); }
  .hero-description { max-width: 430px; font-size: .97rem; }
  .hero-note { margin-top: 28px; }
  .hero-art { min-height: 325px; margin-inline: 4px; border-radius: 45% 45% 13px 13px; }
  .hospital-building { right: 13%; left: 13%; }
  .art-caption { right: 4%; bottom: 8%; }
  .care-points-inner { min-height: unset; grid-template-columns: 1fr; padding-block: 10px; }
  .care-points-inner > div { justify-content: flex-start; min-height: 44px; font-size: .77rem; }
  .care-points-inner > div + div { border-top: 1px solid var(--line); border-left: 0; }
  .section { padding: 70px 0; }
  .section-heading { display: block; margin-bottom: 27px; }
  .section-heading h2, .about-copy h2 { font-size: clamp(2.1rem, 10vw, 3rem); }
  .section-intro { margin-top: 14px; font-size: .87rem; }
  .service-grid { grid-template-columns: 1fr; gap: 12px; }
  .service-card { min-height: 0; padding: 22px; }
  .service-card p { min-height: unset; }
  .service-card h3 { margin-top: 16px; }
  .about-section { padding: 65px 0; }
  .about-grid { grid-template-columns: 1fr; gap: 28px; }
  .about-visual { min-height: 300px; max-width: 440px; width: 100%; margin-inline: auto; }
  .circle-large { width: 245px; height: 245px; }
  .about-quote-card { top: 27%; width: 82%; }
  .about-copy > p:not(.eyebrow) { font-size: .88rem; }
  .departments-section { padding-block: 70px; }
  .department-grid { grid-template-columns: 1fr; gap: 10px; }
  .department-card { min-height: 85px; padding: 14px; }
  .contact-section { padding-bottom: 65px; }
  .contact-panel { grid-template-columns: 1fr; gap: 30px; padding: 34px 25px; }
  .contact-copy h2 { font-size: 2.25rem; }
  .contact-details { padding: 25px 0 0; border-top: 1px solid rgba(212,236,230,.2); border-left: 0; }
  .footer-main { align-items: flex-start; flex-direction: column; gap: 17px; padding-block: 25px; }
  .footer-main > p { margin: 0; }
  .footer-links { flex-wrap: wrap; gap: 17px; }
  .footer-bottom { align-items: flex-start; flex-direction: column; justify-content: center; gap: 6px; padding-block: 12px; font-size: .65rem; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
```

## `frontend/css/forms.css`

**Original path:** `frontend/css/forms.css`
**File type:** css

```css
.auth-page { min-height: 100vh; background: #f1f7f5; }
.auth-header { position: relative; z-index: 2; background: rgba(255,255,255,.86); border-bottom: 1px solid #deebe7; }
.auth-header-inner { display:flex; min-height:75px; align-items:center; justify-content:space-between; }
.auth-back-link { color:#577273; font-size:.82rem; font-weight:600; }
.auth-back-link:hover, .auth-mobile-home:hover { color:var(--teal); }
.auth-main { display:flex; min-height:calc(100vh - 75px); align-items:center; justify-content:center; flex-direction:column; padding:38px 24px 24px; }
.auth-card { display:grid; width:min(960px,100%); min-height:560px; grid-template-columns:.9fr 1.1fr; overflow:hidden; border:1px solid #dfebe7; border-radius:14px; background:white; box-shadow:0 24px 70px rgba(22,67,65,.11); }
.auth-art { position:relative; display:flex; min-height:560px; flex-direction:column; overflow:hidden; padding:31px; background:linear-gradient(154deg,#0e5d5a 0%,#147a73 55%,#3d9c88 100%); color:white; isolation:isolate; }
.auth-art::before { position:absolute; z-index:-1; right:-105px; bottom:-195px; width:470px; height:470px; border:1px solid rgba(213,245,236,.19); border-radius:50%; box-shadow:0 0 0 28px rgba(213,245,236,.045),0 0 0 62px rgba(213,245,236,.035); content:''; }
.auth-art-ring { position:absolute; z-index:-1; border:1px solid rgba(222,247,239,.2); border-radius:50%; }
.ring-one { top:17%; right:-10%; width:290px; height:290px; }
.ring-two { top:22%; right:-2%; width:230px; height:230px; }
.auth-art-cross { position:absolute; top:21%; left:50%; width:72px; height:72px; transform:translateX(-50%); opacity:.95; }
.auth-art-cross span:first-child { position:absolute; top:0; left:28px; width:16px; height:72px; border-radius:4px; background:#d7eee4; }
.auth-art-cross span:last-child { position:absolute; top:28px; left:0; width:72px; height:16px; border-radius:4px; background:#d7eee4; }
.auth-art-label { display:flex; align-items:center; gap:8px; margin:0; font-family:var(--font-heading); font-size:.76rem; font-weight:800; letter-spacing:.1em; }
.auth-art-label span { padding-left:9px; border-left:1px solid rgba(255,255,255,.42); color:#c2e3d9; font-family:var(--font-body); font-size:.6rem; font-weight:600; letter-spacing:.12em; }
.auth-art-message { margin-top:auto; }
.auth-art-kicker { color:#bfe2d7; font-size:.68rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; }
.auth-art-message h2 { max-width:340px; margin:12px 0 12px; font-size:2.1rem; line-height:1.2; letter-spacing:-.055em; }
.auth-art-message p { max-width:310px; margin:0; color:#d1e9e2; font-size:.85rem; }
.auth-art-footnote { display:flex; align-items:center; gap:8px; margin-top:32px; color:#d2e9e3; font-size:.67rem; }
.auth-art-footnote span { width:7px; height:7px; border-radius:50%; background:#f1c78b; }
.auth-form-panel { display:flex; flex-direction:column; justify-content:center; padding:52px clamp(32px,6vw,68px); }
.auth-form-heading { margin-bottom:27px; }
.form-icon { display:grid; width:47px; height:47px; place-items:center; margin-bottom:20px; border-radius:13px; background:#e2f2ee; color:var(--teal); }
.form-icon svg { width:25px; height:25px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }
.auth-form-heading .eyebrow { margin-bottom:9px; font-size:.65rem; }
.auth-form-heading h1 { margin:0 0 7px; font-size:1.75rem; letter-spacing:-.055em; }
.auth-subtitle { margin:0; color:#708584; font-size:.84rem; }
.login-form { display:grid; gap:19px; }
.form-field { display:grid; gap:7px; }
.form-field label { color:#36595a; font-size:.78rem; font-weight:700; }
.form-field input { width:100%; min-height:47px; padding:0 13px; border:1px solid #d8e5e2; border-radius:6px; outline:none; background:#fff; color:var(--ink); font:inherit; font-size:.82rem; transition:border-color .2s ease,box-shadow .2s ease; }
.form-field input::placeholder { color:#a0afad; }
.form-field input:focus { border-color:var(--teal); box-shadow:0 0 0 3px rgba(22,124,120,.12); }
.form-field input:invalid:not(:placeholder-shown) { border-color:#c96d61; }
.password-input-wrap { position:relative; }
.password-input-wrap input { padding-right:64px; }
.password-toggle { position:absolute; top:50%; right:12px; padding:4px; border:0; background:transparent; color:var(--teal-dark); font:inherit; font-size:.72rem; font-weight:700; cursor:pointer; transform:translateY(-50%); }
.field-hint { color:#859594; font-size:.67rem; line-height:1.5; }
.login-submit { width:100%; margin-top:2px; cursor:pointer; font:inherit; font-size:.86rem; }
.login-submit span { font-size:1.1rem; }
.form-status { min-height:44px; margin:-5px 0 0; padding:10px 12px; border:1px solid #e5efec; border-radius:6px; background:#f7faf9; color:#728583; font-size:.69rem; line-height:1.5; }
.form-status.status-notice { border-color:#e8d4b1; background:#fffbf3; color:#785e37; }
.auth-safe-note { display:flex; align-items:flex-start; gap:9px; margin-top:21px; padding-top:17px; border-top:1px solid #edf2f0; }
.auth-safe-note > span { display:grid; width:17px; height:17px; flex:0 0 auto; place-items:center; border-radius:50%; background:#e7f0ed; color:#507977; font-size:.65rem; font-weight:700; }
.auth-safe-note p { margin:0; color:#879593; font-size:.67rem; line-height:1.5; }
.auth-mobile-home { display:none; margin-top:17px; color:#607c7c; font-size:.76rem; font-weight:600; }
.auth-page-caption { margin:15px 0 0; color:#829392; font-size:.68rem; text-align:center; }

@media(max-width:720px) {
  .auth-main { min-height:calc(100vh - 68px); padding:23px 17px; }
  .auth-header-inner { min-height:68px; }
  .auth-card { max-width:460px; min-height:unset; grid-template-columns:1fr; }
  .auth-art { display:none; }
  .auth-form-panel { padding:34px 27px 27px; }
  .auth-mobile-home { display:inline-block; }
  .auth-page-caption { max-width:320px; line-height:1.5; }
}

@media(max-width:370px) {
  .auth-header-inner { width:calc(100% - 28px); }
  .auth-back-link { font-size:.72rem; }
  .auth-form-panel { padding-inline:20px; }
}
```

## `frontend/css/dashboard.css`

**Original path:** `frontend/css/dashboard.css`
**File type:** css

```css
.dashboard-page { min-height:100vh; background:#f5f8f7; }
.dashboard-layout { min-height:100vh; }
.sidebar { position:fixed; z-index:60; inset:0 auto 0 0; display:flex; width:244px; flex-direction:column; padding:24px 16px 17px; border-right:1px solid #e0ebe7; background:#fff; }
.sidebar-brand { padding:0 8px 29px; }
.sidebar-label { margin:0 10px 11px; color:#9aabaa; font-size:.61rem; font-weight:800; letter-spacing:.15em; }
.sidebar-navigation { display:grid; gap:4px; }
.sidebar-link { display:flex; min-height:42px; align-items:center; gap:12px; padding:0 11px; border-radius:6px; color:#667d7e; font-size:.8rem; font-weight:600; }
a.sidebar-link:hover { background:#f4f8f7; color:var(--teal-dark); }
.sidebar-link-active { background:#eaf4f1; color:var(--teal-dark); }
.sidebar-icon { display:grid; width:20px; place-items:center; color:#84a39e; font-size:1.05rem; }
.sidebar-link-active .sidebar-icon { color:var(--teal); }
.sidebar-link-disabled { color:#9cacab; cursor:default; }
.sidebar-link-disabled small { margin-left:auto; padding:3px 5px; border-radius:4px; background:#f1f4f3; color:#9aa7a6; font-size:.5rem; font-weight:800; letter-spacing:.04em; }
.sidebar-bottom { display:grid; gap:9px; margin-top:auto; }
.sidebar-project-note { display:flex; align-items:flex-start; gap:9px; margin:0 4px 10px; padding:11px 10px; border:1px solid #e6efec; border-radius:7px; background:#f7faf9; }
.sidebar-project-note .note-dot { width:7px; height:7px; flex:0 0 auto; margin-top:5px; border-radius:50%; background:#d19b59; }
.sidebar-project-note p { margin:0; color:#8a9997; font-size:.65rem; line-height:1.5; }
.sidebar-project-note strong { color:#546f70; font-size:.68rem; }
.sidebar-home-link, .sidebar-logout { display:flex; min-height:36px; align-items:center; gap:8px; padding:0 10px; color:#718584; font-size:.74rem; font-weight:600; }
.sidebar-home-link:hover, .sidebar-logout:hover { color:var(--teal); }
.sidebar-logout { border-top:1px solid #e9efed; padding-top:8px; }
.sidebar-logout span { font-size:1rem; }
.dashboard-content-wrap { min-height:100vh; margin-left:244px; }
.dashboard-topbar { position:sticky; z-index:30; top:0; display:flex; height:65px; align-items:center; gap:15px; padding:0 clamp(22px,4vw,52px); border-bottom:1px solid #e0ebe7; background:rgba(255,255,255,.94); backdrop-filter:blur(12px); }
.topbar-context { display:flex; align-items:center; gap:8px; color:#627a79; font-size:.75rem; font-weight:600; }
.topbar-dot { width:7px; height:7px; border-radius:50%; background:#81b4a0; }
.topbar-public-link { margin-left:auto; color:#66807f; font-size:.73rem; font-weight:600; }
.topbar-public-link:hover { color:var(--teal); }
.topbar-public-link span { margin-left:4px; }
.admin-avatar { display:grid; width:32px; height:32px; place-items:center; border:2px solid white; border-radius:50%; background:#e7d9c7; color:#775d43; font-size:.77rem; font-weight:800; box-shadow:0 0 0 1px #e6ddd1; }
.sidebar-toggle { display:none; }
.dashboard-main { width:min(1160px,100%); margin-inline:auto; padding:37px clamp(22px,4vw,52px) 24px; }
.dashboard-heading-row { display:flex; align-items:end; justify-content:space-between; gap:20px; margin-bottom:23px; }
.dashboard-heading-row .eyebrow { margin-bottom:8px; font-size:.62rem; }
.dashboard-heading-row h1 { margin:0; font-size:clamp(1.8rem,3vw,2.3rem); line-height:1.2; letter-spacing:-.06em; }
.wave-emoji { display:inline-block; color:#d39d5e; font-size:.72em; vertical-align:middle; }
.dashboard-welcome { margin:6px 0 0; color:#829392; font-size:.81rem; }
.dashboard-date { display:grid; gap:2px; justify-items:end; padding-bottom:3px; }
.date-label { color:#9baaa8; font-size:.56rem; font-weight:800; letter-spacing:.13em; }
.dashboard-date strong { color:#536b6c; font-size:.76rem; font-weight:600; }
.demo-banner { display:flex; align-items:center; gap:10px; margin-bottom:19px; padding:11px 14px; border:1px solid #e8d9b9; border-radius:6px; background:#fffaf0; color:#745f3c; }
.demo-banner > span { display:grid; width:17px; height:17px; flex:0 0 auto; place-items:center; border-radius:50%; background:#f3e7cb; color:#80623a; font-size:.67rem; font-weight:800; }
.demo-banner p { margin:0; font-size:.7rem; line-height:1.55; }
.demo-banner strong { color:#57472e; }
.stats-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:13px; }
.stat-card { min-height:145px; padding:17px; border:1px solid #e1ebe8; border-radius:8px; background:white; box-shadow:0 2px 8px rgba(29,67,65,.025); }
.stat-card-top { display:flex; align-items:center; gap:9px; }
.stat-icon { display:grid; width:31px; height:31px; place-items:center; border-radius:8px; font-size:1rem; font-weight:700; }
.stat-icon-teal { background:#e2f2ed; color:#328176; }
.stat-icon-blue { background:#e7eff6; color:#577f9e; }
.stat-icon-peach { background:#faeee2; color:#b17a4e; }
.stat-label { color:#829291; font-size:.58rem; font-weight:800; letter-spacing:.08em; }
.stat-value { display:block; margin:13px 0 3px; color:#24494a; font-family:var(--font-heading); font-size:2rem; font-weight:700; line-height:1; letter-spacing:-.07em; }
.stat-note { color:#96a4a2; font-size:.63rem; }
.appointments-panel { margin-top:21px; overflow:hidden; border:1px solid #e1ebe8; border-radius:8px; background:white; }
.panel-heading { display:flex; min-height:83px; align-items:center; justify-content:space-between; gap:15px; padding:15px 19px; }
.panel-heading .eyebrow { margin:0 0 3px; font-size:.56rem; }
.panel-heading h2 { margin:0; font-size:1.05rem; letter-spacing:-.04em; }
.sample-pill { padding:5px 8px; border:1px solid #e8efed; border-radius:20px; color:#829291; font-size:.51rem; font-weight:800; letter-spacing:.07em; }
.table-scroll { overflow-x:auto; }
.appointment-table { width:100%; border-collapse:collapse; text-align:left; white-space:nowrap; }
.appointment-table thead { background:#f7faf9; }
.appointment-table th { height:37px; padding:0 14px; color:#8a9a98; font-size:.54rem; font-weight:800; letter-spacing:.08em; }
.appointment-table td { height:57px; padding:0 14px; border-top:1px solid #edf2f0; color:#6f8282; font-size:.67rem; }
.appointment-table th:first-child, .appointment-table td:first-child { padding-left:19px; }
.appointment-table td:first-child { display:flex; align-items:center; gap:9px; color:#38595a; font-weight:600; }
.patient-avatar { display:grid; width:26px; height:26px; flex:0 0 auto; place-items:center; border-radius:50%; font-size:.52rem; font-weight:800; }
.avatar-mint { background:#e4f0e8; color:#5f876b; }
.avatar-blue { background:#e6edf5; color:#5c7e9d; }
.avatar-peach { background:#f6e8db; color:#aa7651; }
.status-badge { display:inline-flex; align-items:center; gap:5px; padding:4px 7px; border-radius:20px; font-size:.59rem; font-weight:700; }
.status-badge::before { width:5px; height:5px; border-radius:50%; background:currentColor; content:''; }
.status-scheduled { background:#edf4fd; color:#507aa8; }
.status-completed { background:#eaf5ed; color:#4d8660; }
.status-cancelled { background:#fbefed; color:#b66c61; }
.table-footnote { margin:0; padding:10px 19px 13px; border-top:1px solid #edf2f0; color:#9aa7a5; font-size:.61rem; }
.dashboard-footer { display:flex; justify-content:space-between; gap:15px; margin-top:19px; color:#94a19f; font-size:.61rem; }
.sidebar-scrim { display:none; }

@media(max-width:1050px) {
  .sidebar { width:215px; }
  .dashboard-content-wrap { margin-left:215px; }
  .dashboard-main { padding-inline:25px; }
  .stat-card { padding:14px; }
  .stat-label { font-size:.52rem; }
  .appointment-table th, .appointment-table td { padding-inline:10px; }
}

@media(max-width:760px) {
  .sidebar { width:min(275px,84vw); transform:translateX(-101%); transition:transform .22s ease; box-shadow:none; }
  .sidebar.is-open { transform:translateX(0); box-shadow:12px 0 35px rgba(23,63,60,.13); }
  .sidebar-scrim.is-visible { position:fixed; z-index:55; inset:0; display:block; background:rgba(15,38,38,.35); }
  .dashboard-content-wrap { margin-left:0; }
  .dashboard-topbar { height:59px; gap:12px; padding-inline:17px; }
  .sidebar-toggle { display:flex; width:35px; height:35px; flex-direction:column; align-items:center; justify-content:center; gap:4px; border:1px solid #dce8e4; border-radius:6px; background:#fff; cursor:pointer; }
  .sidebar-toggle span { width:14px; height:2px; border-radius:2px; background:#446967; }
  .topbar-context { font-size:.7rem; }
  .topbar-public-link { font-size:.67rem; }
  .dashboard-main { padding:27px 17px 18px; }
  .dashboard-heading-row { align-items:flex-start; }
  .dashboard-heading-row h1 { font-size:1.75rem; }
  .dashboard-date { padding-top:9px; }
  .dashboard-date strong { font-size:.65rem; }
  .stats-grid { gap:8px; }
  .stat-card { min-height:128px; padding:11px; }
  .stat-card-top { align-items:flex-start; flex-direction:column; gap:7px; }
  .stat-label { font-size:.48rem; line-height:1.35; }
  .stat-icon { width:27px; height:27px; }
  .stat-value { margin-top:10px; font-size:1.7rem; }
  .stat-note { font-size:.54rem; }
  .appointments-panel { margin-top:15px; }
  .panel-heading { padding-inline:13px; }
  .appointment-table { min-width:640px; }
  .table-footnote { padding-inline:13px; }
  .dashboard-footer { flex-direction:column; gap:4px; }
}

@media(max-width:420px) {
  .topbar-public-link { font-size:0; }
  .topbar-public-link span { font-size:.9rem; }
  .dashboard-heading-row { flex-direction:column; gap:10px; }
  .dashboard-date { justify-items:start; padding:0; }
  .stats-grid { grid-template-columns:1fr; }
  .stat-card { display:grid; min-height:unset; grid-template-columns:1fr auto; align-items:center; gap:0 8px; }
  .stat-card-top { grid-row:span 2; align-items:center; flex-direction:row; }
  .stat-value { margin:0; }
  .stat-note { grid-column:2; text-align:right; }
}

@media(prefers-reduced-motion:reduce) {
  *,*::before,*::after { scroll-behavior:auto!important; transition-duration:.01ms!important; animation-duration:.01ms!important; animation-iteration-count:1!important; }
}
```

## `frontend/css/patients.css`

**Original path:** `frontend/css/patients.css`
**File type:** css

```css
.patients-main { max-width:1160px; }
.patient-form-panel, .patient-list-panel { overflow:hidden; border:1px solid #e1ebe8; border-radius:8px; background:#fff; box-shadow:0 2px 8px rgba(29,67,65,.025); }
.patient-form-panel { margin-bottom:18px; }
.patient-panel-heading, .patient-list-heading { display:flex; min-height:78px; align-items:center; justify-content:space-between; gap:18px; padding:14px 19px; }
.patient-panel-heading .eyebrow, .patient-list-heading .eyebrow { margin:0 0 3px; font-size:.56rem; }
.patient-panel-heading h2, .patient-list-heading h2 { margin:0; font-size:1.05rem; letter-spacing:-.04em; }
.patient-form { display:grid; grid-template-columns:1.4fr .55fr .9fr 1.1fr auto; align-items:end; gap:12px; padding:0 19px 15px; }
.patient-field { display:grid; gap:6px; color:#687f7e; font-size:.66rem; font-weight:700; }
.patient-field > span { color:#bc7164; }
.patient-field input, .patient-field select, .patient-search-label input { width:100%; min-height:39px; padding:0 10px; border:1px solid #dce7e3; border-radius:5px; outline:none; background:white; color:#355b5b; font:500 .72rem var(--font-body); }
.patient-field input::placeholder, .patient-search-label input::placeholder { color:#a1aeac; }
.patient-field input:focus, .patient-field select:focus, .patient-search-label input:focus { border-color:#75a99c; box-shadow:0 0 0 3px rgba(92,157,142,.12); }
.patient-submit { display:flex; min-height:39px; align-items:center; justify-content:center; gap:6px; padding:0 13px; border:0; border-radius:5px; background:var(--teal-dark); color:#fff; cursor:pointer; font:700 .68rem var(--font-body); white-space:nowrap; }
.patient-submit:hover { background:var(--teal); }
.patient-submit span { font-size:1rem; }
.patient-feedback { min-height:0; margin:0; padding:0 19px; color:#4d806a; font-size:.68rem; }
.patient-feedback:not(:empty) { padding-bottom:14px; }
.patient-feedback.is-error { color:#a85249; }
.patient-list-heading { align-items:end; }
.patient-count { margin-left:6px; color:#91a09e; font-family:var(--font-body); font-size:.61rem; font-weight:500; letter-spacing:0; }
.patient-search-label { display:grid; width:min(270px,45%); gap:5px; color:#829291; font-size:.59rem; font-weight:700; }
.patient-search-label input { min-height:35px; }
.patient-table { min-width:680px; }
.patient-table td { height:55px; }
.patient-table .patient-delete { padding:5px 8px; border:1px solid #f0dfdc; border-radius:4px; background:#fff; color:#a7655e; cursor:pointer; font:600 .61rem var(--font-body); }
.patient-table .patient-delete:hover { background:#fbefed; }
.patient-empty-row td { height:63px; color:#91a09e; text-align:center; }
.patients-main .patient-list-panel + .dashboard-footer { margin-top:19px; }
.visually-hidden { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; clip-path:inset(50%); }
@media(max-width:1050px) {
  .patient-form { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .patient-field-name, .patient-field-contact { grid-column:span 1; }
  .patient-submit { justify-self:start; }
}
@media(max-width:600px) {
  .patients-main .dashboard-heading-row { flex-direction:column; gap:10px; }
  .patients-main .dashboard-date { justify-items:start; padding:0; }
  .patient-panel-heading, .patient-list-heading { align-items:flex-start; flex-direction:column; padding:13px; }
  .patient-form { grid-template-columns:1fr 1fr; gap:10px; padding:0 13px 13px; }
  .patient-field-name, .patient-field-contact { grid-column:1 / -1; }
  .patient-feedback { padding-inline:13px; }
  .patient-search-label { width:100%; }
}
```

## `frontend/css/doctors.css`

**Original path:** `frontend/css/doctors.css`
**File type:** css

```css
.doctors-main { max-width:1160px; }
.doctor-list-panel { overflow:hidden; border:1px solid #e1ebe8; border-radius:8px; background:#fff; box-shadow:0 2px 8px rgba(29,67,65,.025); }
.doctor-list-heading { display:flex; min-height:78px; align-items:end; justify-content:space-between; gap:18px; padding:14px 19px; }
.doctor-list-heading .eyebrow { margin:0 0 3px; font-size:.56rem; }
.doctor-list-heading h2 { margin:0; font-size:1.05rem; letter-spacing:-.04em; }
.doctor-count { margin-left:6px; color:#91a09e; font-family:var(--font-body); font-size:.61rem; font-weight:500; letter-spacing:0; }
.doctor-search-label { display:grid; width:min(270px,45%); gap:5px; color:#829291; font-size:.59rem; font-weight:700; }
.doctor-search-label input { width:100%; min-height:35px; padding:0 10px; border:1px solid #dce7e3; border-radius:5px; outline:none; color:#355b5b; font:500 .72rem var(--font-body); }
.doctor-search-label input:focus { border-color:#75a99c; box-shadow:0 0 0 3px rgba(92,157,142,.12); }
.doctor-table { min-width:760px; }
.doctor-table td { height:61px; }
.doctor-table td:first-child { display:flex; align-items:center; gap:9px; color:#38595a; font-weight:600; }
.doctor-avatar { display:grid; width:30px; height:30px; flex:0 0 auto; place-items:center; border-radius:50%; background:#e7eff6; color:#577f9e; font-size:.56rem; font-weight:800; }
.doctor-specialty { color:#587674; }
.doctor-availability { display:inline-flex; align-items:center; gap:6px; padding:4px 8px; border-radius:20px; background:#eaf5ed; color:#4d8660; font-size:.59rem; font-weight:700; }
.doctor-availability::before { width:5px; height:5px; border-radius:50%; background:currentColor; content:''; }
.doctor-empty-row td { height:63px; color:#91a09e; text-align:center; }
@media(max-width:600px) {
  .doctors-main .dashboard-heading-row { flex-direction:column; gap:10px; }
  .doctors-main .dashboard-date { justify-items:start; padding:0; }
  .doctor-list-heading { align-items:flex-start; flex-direction:column; padding:13px; }
  .doctor-search-label { width:100%; }
}
```

## `frontend/css/appointments.css`

**Original path:** `frontend/css/appointments.css`
**File type:** css

```css
.appointments-main { max-width:1160px; }
.appointment-form-panel, .appointment-list-panel { overflow:hidden; border:1px solid #e1ebe8; border-radius:8px; background:#fff; box-shadow:0 2px 8px rgba(29,67,65,.025); }
.appointment-form-panel { margin-bottom:18px; }
.appointment-panel-heading, .appointment-list-heading { display:flex; min-height:78px; align-items:center; justify-content:space-between; gap:18px; padding:14px 19px; }
.appointment-panel-heading .eyebrow, .appointment-list-heading .eyebrow { margin:0 0 3px; font-size:.56rem; }
.appointment-panel-heading h2, .appointment-list-heading h2 { margin:0; font-size:1.05rem; letter-spacing:-.04em; }
.appointment-form { display:grid; grid-template-columns:1.2fr 1.2fr .85fr .8fr auto; align-items:end; gap:12px; padding:0 19px 15px; }
.appointment-field { display:grid; gap:6px; color:#687f7e; font-size:.66rem; font-weight:700; }
.appointment-field > span { color:#bc7164; }
.appointment-field input, .appointment-field select, .appointment-search-label input { width:100%; min-height:39px; padding:0 10px; border:1px solid #dce7e3; border-radius:5px; outline:none; background:white; color:#355b5b; font:500 .72rem var(--font-body); }
.appointment-field input:focus, .appointment-field select:focus, .appointment-search-label input:focus { border-color:#75a99c; box-shadow:0 0 0 3px rgba(92,157,142,.12); }
.appointment-submit { display:flex; min-height:39px; align-items:center; justify-content:center; gap:6px; padding:0 13px; border:0; border-radius:5px; background:var(--teal-dark); color:#fff; cursor:pointer; font:700 .68rem var(--font-body); white-space:nowrap; }
.appointment-submit:hover { background:var(--teal); }
.appointment-submit span { font-size:1rem; }
.appointment-feedback { min-height:0; margin:0; padding:0 19px; color:#4d806a; font-size:.68rem; }
.appointment-feedback:not(:empty) { padding-bottom:14px; }
.appointment-feedback.is-error { color:#a85249; }
.appointment-list-heading { align-items:end; }
.appointment-count { margin-left:6px; color:#91a09e; font-family:var(--font-body); font-size:.61rem; font-weight:500; letter-spacing:0; }
.appointment-search-label { display:grid; width:min(270px,45%); gap:5px; color:#829291; font-size:.59rem; font-weight:700; }
.appointment-search-label input { min-height:35px; }
.schedule-table { min-width:690px; }
.schedule-table td { height:57px; }
.schedule-status { display:inline-flex; align-items:center; gap:5px; padding:4px 7px; border-radius:20px; background:#edf4fd; color:#507aa8; font-size:.59rem; font-weight:700; }
.schedule-status::before { width:5px; height:5px; border-radius:50%; background:currentColor; content:''; }
.appointment-empty-row td { height:63px; color:#91a09e; text-align:center; }
@media(max-width:1050px) {
  .appointment-form { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .appointment-submit { justify-self:start; }
}
@media(max-width:600px) {
  .appointments-main .dashboard-heading-row { flex-direction:column; gap:10px; }
  .appointments-main .dashboard-date { justify-items:start; padding:0; }
  .appointment-panel-heading, .appointment-list-heading { align-items:flex-start; flex-direction:column; padding:13px; }
  .appointment-form { grid-template-columns:1fr 1fr; gap:10px; padding:0 13px 13px; }
  .appointment-search-label { width:100%; }
  .appointment-feedback { padding-inline:13px; }
}
```

## `frontend/js/main.js`

**Original path:** `frontend/js/main.js`
**File type:** javascript

```javascript
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      navigation.classList.remove('is-open');
    });
  });
}

const yearElement = document.querySelector('#current-year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
```

## `frontend/js/login.js`

**Original path:** `frontend/js/login.js`
**File type:** javascript

```javascript
const passwordField = document.querySelector('#password');
const passwordToggle = document.querySelector('#password-toggle');
const loginForm = document.querySelector('#admin-login-form');
const loginStatus = document.querySelector('#login-status');

if (passwordField && passwordToggle) {
  passwordToggle.addEventListener('click', () => {
    const showPassword = passwordField.type === 'password';
    passwordField.type = showPassword ? 'text' : 'password';
    passwordToggle.textContent = showPassword ? 'Hide' : 'Show';
    passwordToggle.setAttribute('aria-pressed', String(showPassword));
    passwordToggle.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
  });
}

if (loginForm && loginStatus) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    loginStatus.textContent = 'The form is only a UI preview. Real admin authentication will be added in a later project stage.';
    loginStatus.classList.add('status-notice');
  });
}
```

## `frontend/js/dashboard.js`

**Original path:** `frontend/js/dashboard.js`
**File type:** javascript

```javascript
const dashboardDate = document.querySelector('#dashboard-date');
const sidebar = document.querySelector('#dashboard-sidebar');
const sidebarToggle = document.querySelector('#sidebar-toggle');
const sidebarScrim = document.querySelector('#sidebar-scrim');

if (dashboardDate) {
  dashboardDate.textContent = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());
}

function setSidebarOpen(isOpen) {
  if (!sidebar || !sidebarToggle || !sidebarScrim) return;

  sidebar.classList.toggle('is-open', isOpen);
  sidebarScrim.classList.toggle('is-visible', isOpen);
  sidebarToggle.setAttribute('aria-expanded', String(isOpen));
  sidebarToggle.setAttribute('aria-label', isOpen ? 'Close dashboard navigation' : 'Open dashboard navigation');
}

if (sidebarToggle) {
  sidebarToggle.addEventListener('click', () => {
    const isOpen = sidebarToggle.getAttribute('aria-expanded') === 'true';
    setSidebarOpen(!isOpen);
  });
}

if (sidebarScrim) {
  sidebarScrim.addEventListener('click', () => setSidebarOpen(false));
}

if (sidebar) {
  sidebar.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setSidebarOpen(false));
  });
}
```

## `frontend/js/patients.js`

**Original path:** `frontend/js/patients.js`
**File type:** javascript

```javascript
const patientForm = document.querySelector('#patient-form');
const patientTableBody = document.querySelector('#patient-table-body');
const patientSearch = document.querySelector('#patient-search');
const patientCount = document.querySelector('#patient-count');
const patientEmptyState = document.querySelector('#patient-empty-state');
const patientFeedback = document.querySelector('#patient-feedback');

// Fictional records for this page preview only; they are not saved to a server.
const patients = [
  { id: 1, name: 'Aarav Mehta', age: 34, gender: 'Male', phone: '98765 43210' },
  { id: 2, name: 'Sara Khan', age: 28, gender: 'Female', phone: '98123 45670' },
  { id: 3, name: 'Rohan Verma', age: 52, gender: 'Male', phone: '97654 32109' },
];
let nextPatientId = patients.length + 1;

function renderPatients(searchText = '') {
  const query = searchText.trim().toLocaleLowerCase();
  const matchingPatients = patients.filter((patient) =>
    patient.name.toLocaleLowerCase().includes(query) || patient.phone.toLocaleLowerCase().includes(query),
  );

  patientTableBody.replaceChildren();
  matchingPatients.forEach((patient) => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    const initials = patient.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    const avatar = document.createElement('span');
    avatar.className = 'patient-avatar avatar-mint';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = initials;
    const name = document.createElement('span');
    name.className = 'table-person';
    name.textContent = patient.name;
    nameCell.append(avatar, name);
    row.append(nameCell);

    [patient.age, patient.gender, patient.phone].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = String(value);
      row.append(cell);
    });

    const actionCell = document.createElement('td');
    const deleteButton = document.createElement('button');
    deleteButton.className = 'patient-delete';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Remove';
    deleteButton.setAttribute('aria-label', `Remove ${patient.name} from this preview`);
    deleteButton.addEventListener('click', () => {
      const patientIndex = patients.findIndex((entry) => entry.id === patient.id);
      if (patientIndex !== -1) patients.splice(patientIndex, 1);
      patientFeedback.textContent = `${patient.name} removed from this page preview.`;
      patientFeedback.classList.remove('is-error');
      renderPatients(patientSearch.value);
    });
    actionCell.append(deleteButton);
    row.append(actionCell);
    patientTableBody.append(row);
  });

  patientCount.textContent = `${patients.length} ${patients.length === 1 ? 'record' : 'records'}`;
  patientEmptyState.textContent = matchingPatients.length ? 'Sample names and contact details are fictional.' : 'No matching patient records.';
}

if (patientForm) {
  patientForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!patientForm.reportValidity()) return;

    const formData = new FormData(patientForm);
    const name = String(formData.get('name')).trim();
    const phone = String(formData.get('phone')).trim();
    if (name.length < 2) {
      patientFeedback.textContent = 'Enter a name with at least two non-space characters.';
      patientFeedback.classList.add('is-error');
      document.querySelector('#patient-name').focus();
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      patientFeedback.textContent = 'Enter a phone number with at least seven digits.';
      patientFeedback.classList.add('is-error');
      document.querySelector('#patient-phone').focus();
      return;
    }

    const patient = {
      id: nextPatientId,
      name,
      age: Number(formData.get('age')),
      gender: String(formData.get('gender')),
      phone,
    };

    patients.unshift(patient);
    nextPatientId += 1;
    patientForm.reset();
    patientSearch.value = '';
    patientFeedback.textContent = `${patient.name} added to this page preview. The record is not saved after you leave.`;
    patientFeedback.classList.remove('is-error');
    renderPatients();
  });
}

if (patientSearch) {
  patientSearch.addEventListener('input', () => renderPatients(patientSearch.value));
}

renderPatients();
```

## `frontend/js/doctors.js`

**Original path:** `frontend/js/doctors.js`
**File type:** javascript

```javascript
const doctorTableBody = document.querySelector('#doctor-table-body');
const doctorSearch = document.querySelector('#doctor-search');
const doctorCount = document.querySelector('#doctor-count');
const doctorEmptyState = document.querySelector('#doctor-empty-state');

// Fictional doctors for the directory preview; replace these with database records later.
const doctors = [
  { name: 'Dr. Nisha Rao', department: 'Cardiology', experience: '12 years', phone: '90000 00001', availability: 'Available' },
  { name: 'Dr. Priya Shah', department: 'Pediatrics', experience: '9 years', phone: '90000 00002', availability: 'Available' },
  { name: 'Dr. Arjun Iyer', department: 'Orthopedics', experience: '15 years', phone: '90000 00003', availability: 'Available' },
  { name: 'Dr. Kabir Das', department: 'Dermatology', experience: '7 years', phone: '90000 00004', availability: 'Available' },
];

function renderDoctors(searchText = '') {
  const query = searchText.trim().toLocaleLowerCase();
  const matches = doctors.filter((doctor) =>
    doctor.name.toLocaleLowerCase().includes(query) || doctor.department.toLocaleLowerCase().includes(query),
  );
  doctorTableBody.replaceChildren();

  matches.forEach((doctor) => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    const avatar = document.createElement('span');
    avatar.className = 'doctor-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = doctor.name.split(/\s+/).slice(1, 3).map((part) => part[0]).join('').toUpperCase();
    const name = document.createElement('span');
    name.textContent = doctor.name;
    nameCell.append(avatar, name);
    row.append(nameCell);

    const department = document.createElement('td');
    department.className = 'doctor-specialty';
    department.textContent = doctor.department;
    row.append(department);

    [doctor.experience, doctor.phone].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });

    const availabilityCell = document.createElement('td');
    const availability = document.createElement('span');
    availability.className = 'doctor-availability';
    availability.textContent = doctor.availability;
    availabilityCell.append(availability);
    row.append(availabilityCell);
    doctorTableBody.append(row);
  });

  doctorCount.textContent = `${matches.length} ${matches.length === 1 ? 'doctor' : 'doctors'}`;
  doctorEmptyState.textContent = matches.length ? 'Doctor details are fictional demonstration content.' : 'No doctors match your search.';
}

doctorSearch.addEventListener('input', () => renderDoctors(doctorSearch.value));
renderDoctors();
```

## `frontend/js/appointments.js`

**Original path:** `frontend/js/appointments.js`
**File type:** javascript

```javascript
const appointmentForm = document.querySelector('#appointment-form');
const patientSelect = document.querySelector('#appointment-patient');
const doctorSelect = document.querySelector('#appointment-doctor');
const appointmentDate = document.querySelector('#appointment-date');
const appointmentSearch = document.querySelector('#appointment-search');
const appointmentTableBody = document.querySelector('#appointment-table-body');
const appointmentCount = document.querySelector('#appointment-count');
const appointmentEmptyState = document.querySelector('#appointment-empty-state');
const appointmentFeedback = document.querySelector('#appointment-feedback');

// These fictional options mirror the sample patient and doctor pages.
const samplePatients = ['Aarav Mehta', 'Sara Khan', 'Rohan Verma'];
const sampleDoctors = ['Dr. Nisha Rao', 'Dr. Priya Shah', 'Dr. Arjun Iyer', 'Dr. Kabir Das'];
function dateAfterDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDateString(date);
}

const appointments = [
  { patient: 'Aarav Mehta', doctor: 'Dr. Nisha Rao', date: dateAfterDays(0), time: '10:30', status: 'Scheduled' },
  { patient: 'Sara Khan', doctor: 'Dr. Priya Shah', date: dateAfterDays(1), time: '11:15', status: 'Scheduled' },
  { patient: 'Rohan Verma', doctor: 'Dr. Arjun Iyer', date: dateAfterDays(2), time: '14:30', status: 'Scheduled' },
];

function addOptions(select, choices) {
  choices.forEach((choice) => {
    const option = document.createElement('option');
    option.value = choice;
    option.textContent = choice;
    select.append(option);
  });
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    .format(new Date(year, month - 1, day));
}

function formatTime(timeString) {
  const [hour, minute] = timeString.split(':').map(Number);
  return new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
    .format(new Date(2026, 0, 1, hour, minute));
}

function renderAppointments(searchText = '') {
  const query = searchText.trim().toLocaleLowerCase();
  const matches = appointments.filter((appointment) =>
    appointment.patient.toLocaleLowerCase().includes(query) || appointment.doctor.toLocaleLowerCase().includes(query),
  );
  appointmentTableBody.replaceChildren();

  matches.forEach((appointment) => {
    const row = document.createElement('tr');
    [appointment.patient, appointment.doctor, formatDate(appointment.date), formatTime(appointment.time)].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    const statusCell = document.createElement('td');
    const status = document.createElement('span');
    status.className = 'schedule-status';
    status.textContent = appointment.status;
    statusCell.append(status);
    row.append(statusCell);
    appointmentTableBody.append(row);
  });

  appointmentCount.textContent = `${appointments.length} ${appointments.length === 1 ? 'appointment' : 'appointments'}`;
  appointmentEmptyState.textContent = matches.length ? 'Appointment entries are fictional demonstration content.' : 'No appointments match your search.';
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

addOptions(patientSelect, samplePatients);
addOptions(doctorSelect, sampleDoctors);
appointmentDate.min = localDateString(new Date());

appointmentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!appointmentForm.reportValidity()) return;

  const appointment = {
    patient: patientSelect.value,
    doctor: doctorSelect.value,
    date: appointmentDate.value,
    time: document.querySelector('#appointment-time').value,
    status: 'Scheduled',
  };
  const timeConflict = appointments.some((existing) =>
    existing.doctor === appointment.doctor && existing.date === appointment.date && existing.time === appointment.time,
  );
  if (timeConflict) {
    appointmentFeedback.textContent = 'That doctor already has a sample appointment at this time. Choose another slot.';
    appointmentFeedback.classList.add('is-error');
    return;
  }

  appointments.unshift(appointment);
  appointmentForm.reset();
  appointmentSearch.value = '';
  appointmentFeedback.textContent = 'Appointment added to this page preview. It is not saved after you leave.';
  appointmentFeedback.classList.remove('is-error');
  renderAppointments();
});

appointmentSearch.addEventListener('input', () => renderAppointments(appointmentSearch.value));
renderAppointments();
```

## `database/schema.sql`

**Original path:** `database/schema.sql`
**File type:** sql

```sql
-- CarePoint Hospital Management System
-- Day 6: initial MySQL schema (fictional demo data is in sample-data.sql).
-- Import with MySQL 8.0 or later. Do not store real patient information here.

CREATE DATABASE IF NOT EXISTS carepoint_hospital
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE carepoint_hospital;

CREATE TABLE IF NOT EXISTS admin_users (
  admin_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(60) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (admin_id),
  UNIQUE KEY uq_admin_users_username (username)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS patients (
  patient_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  date_of_birth DATE NULL,
  gender VARCHAR(30) NULL,
  phone VARCHAR(25) NOT NULL,
  email VARCHAR(120) NULL,
  address VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (patient_id),
  KEY idx_patients_name (full_name),
  KEY idx_patients_phone (phone)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS doctors (
  doctor_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  department VARCHAR(100) NOT NULL,
  qualification VARCHAR(120) NULL,
  phone VARCHAR(25) NULL,
  email VARCHAR(120) NULL,
  years_experience TINYINT UNSIGNED NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (doctor_id),
  KEY idx_doctors_name (full_name),
  KEY idx_doctors_department (department)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS appointments (
  appointment_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  patient_id INT UNSIGNED NOT NULL,
  doctor_id INT UNSIGNED NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  reason VARCHAR(255) NULL,
  status ENUM('Scheduled', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Scheduled',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (appointment_id),
  UNIQUE KEY uq_appointments_doctor_slot (doctor_id, appointment_date, appointment_time),
  KEY idx_appointments_patient_date (patient_id, appointment_date),
  CONSTRAINT fk_appointments_patient
    FOREIGN KEY (patient_id) REFERENCES patients (patient_id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_appointments_doctor
    FOREIGN KEY (doctor_id) REFERENCES doctors (doctor_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;
```

## `database/sample-data.sql`

**Original path:** `database/sample-data.sql`
**File type:** sql

```sql
-- Fictional records for local development and demonstrations only.
-- Run schema.sql first. No admin account is seeded: create one through the
-- application after secure password hashing is implemented.

USE carepoint_hospital;

INSERT INTO patients (patient_id, full_name, date_of_birth, gender, phone, email, address)
VALUES
  (1, 'Aarav Sharma', '2002-04-15', 'Male', '9000000001', 'aarav.example@example.test', 'Demo address 1'),
  (2, 'Meera Patel', '1998-11-02', 'Female', '9000000002', 'meera.example@example.test', 'Demo address 2'),
  (3, 'Kabir Singh', '2000-07-21', 'Male', '9000000003', NULL, 'Demo address 3');

INSERT INTO doctors (doctor_id, full_name, department, qualification, phone, email, years_experience)
VALUES
  (1, 'Dr. Ananya Rao', 'Cardiology', 'MBBS, MD', '9100000001', 'ananya.example@example.test', 8),
  (2, 'Dr. Rohan Mehta', 'Pediatrics', 'MBBS, DCH', '9100000002', 'rohan.example@example.test', 6),
  (3, 'Dr. Sana Khan', 'Dermatology', 'MBBS, MD', '9100000003', 'sana.example@example.test', 5);

-- These fixed example dates may be in the past when you import this later.
-- Update the dates to future dates before using them to test new bookings.
INSERT INTO appointments
  (appointment_id, patient_id, doctor_id, appointment_date, appointment_time, reason, status)
VALUES
  (1, 1, 1, '2026-10-20', '10:00:00', 'Routine consultation', 'Scheduled'),
  (2, 2, 2, '2026-10-21', '11:30:00', 'General check-up', 'Scheduled'),
  (3, 3, 3, '2026-10-22', '14:00:00', 'Skin consultation', 'Scheduled');
```
