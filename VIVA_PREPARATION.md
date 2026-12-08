# CarePoint Hospital Management System — Viva Notes

## Explain the project simply

This is a browser-based hospital administration project. It keeps patient, doctor, and appointment records organized. The existing CarePoint HTML/CSS/JavaScript screens form the frontend. In the full-stack Java package, a Servlet receives browser requests, Java model objects represent the records, DAO classes run SQL using JDBC, and MySQL stores the information. Apache Tomcat runs the Java web application.

The existing GitHub Pages website is the static frontend. A Java application is also deployed on Render from the `codex/full-stack-project` branch. The current live check found that the app cannot connect to TiDB: `/api/health` returns HTTP 503. The four database tables exist, but each is empty. The Java unit and DAO tests use H2 in MySQL mode; this does not prove that the live TiDB connection works.

## Key ideas

1. **Hospital Management System:** A computer application that helps hospital staff organize basic records and visits.
2. **Problem solved:** It gives staff one organized place to find patients, doctors, and appointment information instead of keeping separate handwritten lists.
3. **Technologies:** HTML/CSS/JavaScript for pages, Java Servlets for requests, JDBC for Java-to-database communication, MySQL for saved records, and Tomcat to run the Java web app.
4. **Why Java:** Java supports object-oriented classes and can run on a web server such as Tomcat.
5. **JDBC:** The Java library/API used to connect to a database and send SQL commands.
6. **MySQL:** A relational database that stores information in related tables.
7. **Apache Tomcat:** The web server that loads the Java web application and runs its Servlets.
8. **Frontend to backend:** JavaScript sends same-site HTTP requests to a Servlet API; the Servlet checks the request, calls a DAO, and returns JSON for the page to display.
9. **API:** A set of URLs and request rules that let the frontend ask the backend to read or change information.
10. **Authentication:** Checking that the user is allowed to sign in. Here the password is compared with a salted PBKDF2 hash, then the server gives a session cookie.
11. **Models:** `Patient`, `Doctor`, `Appointment`, and `Admin` are Java classes that hold related record fields.
12. **Encapsulation:** Fields are private; methods control how other code reads or changes them.
13. **Getters and setters:** Methods that read a field or validate and update it.
14. **Primary key:** A unique ID for one row, such as `patient_id`.
15. **Foreign key:** A link from a row in one table to a row in another. An appointment links a patient and doctor.
16. **Appointment booking:** The server checks the submitted IDs, date and time, then saves the appointment. The database's unique doctor/date/time rule rejects duplicate slots.
17. **Saving patient records:** The Servlet validates the patient, the DAO uses a PreparedStatement, and MySQL stores the record after a successful insert.
18. **Deployment:** Tomcat runs the packaged WAR. The database is a separate service; environment variables provide connection settings and secrets.
19. **Current limitations:** The backend is deployed, but its TiDB connection is failing. Admin login and database-backed workflows have not been verified. The patient form asks for age, while the database stores date of birth, so the adapter estimates a date from age.
20. **Future improvements:** Add proper patient date-of-birth fields, password reset/change, stronger admin management, audit logs, backups, role permissions, and production-grade monitoring.

## 18 simple viva questions

1. **What is the purpose of your project?** — To organize basic hospital patient, doctor, and appointment records.
2. **What is the frontend?** — The pages people see and use in the browser.
3. **What is the backend?** — The server code that checks requests and reads or changes database records.
4. **What does a Servlet do?** — It receives an HTTP request and sends back a response.
5. **Why is Tomcat used?** — It runs Java Servlets and web applications.
6. **What does JDBC stand for in this project?** — Java Database Connectivity; it lets Java work with SQL databases.
7. **Where are project records saved?** — In MySQL tables when a MySQL database is configured and connected.
8. **What is a DAO?** — A Data Access Object; it keeps database SQL work separate from page/request code.
9. **Why use PreparedStatement?** — It separates SQL from input values and helps prevent SQL injection.
10. **What is a model class?** — A Java class holding the fields for one kind of record.
11. **Give an encapsulation example.** — `Patient` has private fields and public getters/setters.
12. **What is a primary key?** — A unique value identifying a table row.
13. **What is a foreign key?** — A database rule linking a row to a related row in another table.
14. **How is an admin password stored?** — As a PBKDF2 hash with a random salt, not as readable text.
15. **What happens when a doctor slot is already booked?** — The database rejects the duplicate and the API reports a conflict.
16. **Why deactivate a doctor instead of deleting?** — Old appointments still need to refer to that doctor.
17. **What does the health endpoint check?** — It tries to open a JDBC connection and reports whether the database responds.
18. **Is the Java app already live?** — The Java app is deployed on Render, but it is not fully working because its database health check returns HTTP 503.

## Honest demo wording

“I have preserved the CarePoint frontend and built Java Servlet/JDBC backend code with models, DAO operations, login, and record APIs. The Render service is deployed, and the TiDB schema has the four project tables. The live health check currently fails with HTTP 503, and all four tables have zero rows. I tested the Java model and DAO code with H2, but I have not verified live login or cloud record persistence.”
