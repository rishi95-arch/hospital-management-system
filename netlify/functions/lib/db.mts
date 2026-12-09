import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";
import bcrypt from "bcryptjs";

let pool: Pool | undefined;
let ready: Promise<void> | undefined;

function requiredSetting(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing required setting: ${name}`);
  return value;
}

function databasePool(): Pool {
  if (pool) return pool;

  const jdbcUrl = requiredSetting("DB_URL");
  const match = jdbcUrl.match(/^jdbc:mysql:\/\/([^/:?#]+)(?::(\d+))?\/([^?]+)(?:\?.*)?$/);
  if (!match) {
    throw new Error("DB_URL must be a JDBC MySQL URL with a database name");
  }

  const sslMode = (process.env.DB_SSL_MODE || "VERIFY_IDENTITY").toUpperCase();
  if (sslMode !== "VERIFY_IDENTITY") {
    throw new Error("DB_SSL_MODE must be VERIFY_IDENTITY for production connections");
  }

  const host = match[1];
  pool = mysql.createPool({
    host,
    port: Number(match[2] || 4000),
    database: decodeURIComponent(match[3]),
    user: requiredSetting("DB_USERNAME"),
    password: requiredSetting("DB_PASSWORD"),
    ssl: { rejectUnauthorized: true, verifyIdentity: true, minVersion: "TLSv1.2" },
    waitForConnections: true,
    connectionLimit: 5,
    connectTimeout: 10000,
    decimalNumbers: true,
    dateStrings: ["DATE", "DATETIME", "TIMESTAMP"],
  });
  return pool;
}

const migrations = [
  `CREATE TABLE IF NOT EXISTS admin_users (
    admin_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    username VARCHAR(120) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(120) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (admin_id), UNIQUE KEY uq_admin_users_username (username)
  ) ENGINE=InnoDB`,
  `CREATE TABLE IF NOT EXISTS admin_sessions (
    session_hash CHAR(64) NOT NULL,
    admin_id BIGINT UNSIGNED NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (session_hash), KEY idx_admin_sessions_expiry (expires_at),
    CONSTRAINT fk_admin_sessions_admin FOREIGN KEY (admin_id)
      REFERENCES admin_users (admin_id) ON DELETE CASCADE
  ) ENGINE=InnoDB`,
  `CREATE TABLE IF NOT EXISTS patients (
    patient_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    age TINYINT UNSIGNED NOT NULL,
    gender VARCHAR(40) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    email VARCHAR(120) NULL,
    address VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (patient_id), KEY idx_patients_name (full_name), KEY idx_patients_phone (phone)
  ) ENGINE=InnoDB`,
  `CREATE TABLE IF NOT EXISTS doctors (
    doctor_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    department VARCHAR(100) NOT NULL,
    qualification VARCHAR(120) NULL,
    phone VARCHAR(25) NULL,
    email VARCHAR(120) NULL,
    years_experience TINYINT UNSIGNED NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (doctor_id), KEY idx_doctors_name (full_name),
    KEY idx_doctors_department (department), KEY idx_doctors_active (is_active)
  ) ENGINE=InnoDB`,
  `CREATE TABLE IF NOT EXISTS appointments (
    appointment_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    patient_id BIGINT UNSIGNED NOT NULL,
    doctor_id BIGINT UNSIGNED NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    reason VARCHAR(255) NULL,
    status ENUM('Scheduled', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Scheduled',
    active_slot TINYINT GENERATED ALWAYS AS
      (CASE WHEN status = 'Cancelled' THEN NULL ELSE 1 END) STORED,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (appointment_id),
    UNIQUE KEY uq_appointments_doctor_slot
      (doctor_id, appointment_date, appointment_time, active_slot),
    KEY idx_appointments_patient_date (patient_id, appointment_date),
    KEY idx_appointments_doctor_date (doctor_id, appointment_date),
    KEY idx_appointments_status_date (status, appointment_date),
    CONSTRAINT fk_appointments_patient FOREIGN KEY (patient_id)
      REFERENCES patients (patient_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_appointments_doctor FOREIGN KEY (doctor_id)
      REFERENCES doctors (doctor_id) ON UPDATE CASCADE ON DELETE RESTRICT
  ) ENGINE=InnoDB`,
];

async function migrateAndBootstrap(): Promise<void> {
  const connection = databasePool();
  for (const migration of migrations) await connection.query(migration);

  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) return;

  const [rows] = await connection.execute<RowDataPacket[]>(
    "SELECT admin_id FROM admin_users LIMIT 1",
  );
  if (rows.length > 0) return;

  const passwordHash = await bcrypt.hash(password, 12);
  const displayName = process.env.ADMIN_DISPLAY_NAME?.trim() || "CarePoint Admin";
  await connection.execute(
    "INSERT IGNORE INTO admin_users (username, password_hash, display_name) VALUES (?, ?, ?)",
    [username, passwordHash, displayName],
  );
}

export async function database(): Promise<Pool> {
  if (!ready) {
    ready = migrateAndBootstrap().catch((error: unknown) => {
      ready = undefined;
      throw error;
    });
  }
  await ready;
  return databasePool();
}

export async function healthCheck(): Promise<void> {
  const connection = await database();
  await connection.query("SELECT 1");
}

export function safeDatabaseError(error: unknown): Record<string, string | number> {
  if (!error || typeof error !== "object") return { type: "UnknownError" };
  const value = error as { name?: unknown; code?: unknown; sqlState?: unknown; errno?: unknown };
  const result: Record<string, string | number> = {
    type: typeof value.name === "string" ? value.name.slice(0, 60) : "DatabaseError",
  };
  if (typeof value.code === "string") result.code = value.code.slice(0, 60);
  if (typeof value.sqlState === "string") result.sqlState = value.sqlState.slice(0, 10);
  if (typeof value.errno === "number") result.vendorCode = value.errno;
  return result;
}
