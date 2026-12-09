import type { Context } from "@netlify/functions";
import type { ExecuteValues } from "mysql2";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { currentAdmin, login, logout } from "./lib/auth.mts";
import { database, healthCheck, safeDatabaseError } from "./lib/db.mts";
import {
  ApiError, checkSameOrigin, email, integer, json, readJson, recordId,
  requireMethod, text,
} from "./lib/http.mts";

function apiPath(request: Request): string {
  const path = new URL(request.url).pathname
    .replace(/^\/.netlify\/functions\/api/, "/api")
    .replace(/^\/api\/?/, "");
  return `/${path}`.replace(/\/$/, "") || "/";
}

function errorResponse(error: unknown): Response {
  if (error instanceof ApiError) return json({ error: error.message }, error.status);
  const databaseCode = error && typeof error === "object" ? (error as { code?: string }).code : "";
  if (databaseCode === "ER_DUP_ENTRY") return json({ error: "That record conflicts with an existing value or appointment slot." }, 409);
  if (databaseCode === "ER_ROW_IS_REFERENCED_2" || databaseCode === "ER_NO_REFERENCED_ROW_2") {
    return json({ error: "This record is linked to another item and cannot be changed that way." }, 409);
  }
  console.error("CarePoint API request failed", safeDatabaseError(error));
  return json({ error: "The service could not complete this request. Please try again." }, 500);
}

function like(value: string): string {
  return `%${value.replace(/[\\%_]/g, "\\$&")}%`;
}

async function health(): Promise<Response> {
  try {
    await healthCheck();
    return json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("CarePoint health database check failed", safeDatabaseError(error));
    return json({ status: "unavailable", database: "not connected" }, 503);
  }
}

async function handle(request: Request): Promise<Response> {
  const path = apiPath(request);
  const url = new URL(request.url);

  if (path === "/health") {
    requireMethod(request, ["GET"]);
    return health();
  }

  if (path === "/auth/login") {
    requireMethod(request, ["POST"]);
    checkSameOrigin(request);
    const body = await readJson(request);
    const username = text(body.username, "Username", 120) as string;
    if (typeof body.password !== "string" || body.password.length < 1 || body.password.length > 256) {
      throw new ApiError(400, "Password is required.");
    }
    const password = body.password;
    const result = await login(username, password);
    return json({ admin: result.admin }, 200, { "Set-Cookie": result.cookie });
  }

  if (path === "/auth/session") {
    requireMethod(request, ["GET"]);
    return json({ admin: await currentAdmin(request) });
  }

  if (path === "/auth/logout") {
    requireMethod(request, ["POST"]);
    checkSameOrigin(request);
    const clearedCookie = await logout(request);
    return json({ success: true }, 200, { "Set-Cookie": clearedCookie });
  }

  await currentAdmin(request);

  if (path === "/dashboard") {
    requireMethod(request, ["GET"]);
    const pool = await database();
    const [[patients], [doctors], [appointments], [upcoming]] = await Promise.all([
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS total FROM patients"),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS total FROM doctors WHERE is_active = TRUE"),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS total FROM appointments"),
      pool.query<RowDataPacket[]>(
        `SELECT a.appointment_id AS id, p.full_name AS patientName, d.full_name AS doctorName,
                a.appointment_date AS date, a.appointment_time AS time, a.status
           FROM appointments a JOIN patients p ON p.patient_id = a.patient_id
           JOIN doctors d ON d.doctor_id = a.doctor_id
          WHERE a.status = 'Scheduled' AND a.appointment_date >= CURRENT_DATE
          ORDER BY a.appointment_date, a.appointment_time LIMIT 8`,
      ),
    ]);
    return json({
      counts: {
        patients: Number(patients[0].total),
        doctors: Number(doctors[0].total),
        appointments: Number(appointments[0].total),
      },
      upcoming,
    });
  }

  if (path === "/patients") {
    const pool = await database();
    if (request.method === "GET") {
      const query = (url.searchParams.get("q") || "").trim();
      const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT patient_id AS id, full_name AS name, age, gender, phone, email, address
           FROM patients ${query ? "WHERE full_name LIKE ? OR phone LIKE ?" : ""}
          ORDER BY full_name LIMIT 300`,
        query ? [like(query), like(query)] : [],
      );
      return json({ patients: rows });
    }
    if (request.method === "POST") {
      checkSameOrigin(request);
      const body = await readJson(request);
      const values = patientValues(body);
      const [result] = await pool.execute<ResultSetHeader>(
        "INSERT INTO patients (full_name, age, gender, phone, email, address) VALUES (?, ?, ?, ?, ?, ?)", values,
      );
      return json({ patient: { id: result.insertId, ...patientObject(body) } }, 201);
    }
    throw new ApiError(405, "Method not allowed.");
  }

  const patientMatch = path.match(/^\/patients\/(\d+)$/);
  if (patientMatch) {
    const id = recordId(patientMatch[1]);
    const pool = await database();
    if (request.method === "PUT") {
      checkSameOrigin(request);
      const body = await readJson(request);
      const values = patientValues(body);
      const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE patients SET full_name = ?, age = ?, gender = ?, phone = ?, email = ?, address = ?
          WHERE patient_id = ?`, [...values, id],
      );
      if (!result.affectedRows) throw new ApiError(404, "Patient not found.");
      return json({ success: true });
    }
    if (request.method === "DELETE") {
      checkSameOrigin(request);
      const [result] = await pool.execute<ResultSetHeader>("DELETE FROM patients WHERE patient_id = ?", [id]);
      if (!result.affectedRows) throw new ApiError(404, "Patient not found.");
      return json({ success: true });
    }
    throw new ApiError(405, "Method not allowed.");
  }

  if (path === "/doctors") {
    const pool = await database();
    if (request.method === "GET") {
      const query = (url.searchParams.get("q") || "").trim();
      const activeOnly = url.searchParams.get("active") === "true";
      const filters: string[] = [];
      const values: ExecuteValues[] = [];
      if (activeOnly) filters.push("is_active = TRUE");
      if (query) {
        filters.push("(full_name LIKE ? OR department LIKE ?)");
        values.push(like(query), like(query));
      }
      const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT doctor_id AS id, full_name AS name, department, qualification,
                phone, email, years_experience AS experience, is_active AS isActive
           FROM doctors ${filters.length ? `WHERE ${filters.join(" AND ")}` : ""}
          ORDER BY is_active DESC, full_name LIMIT 300`, values,
      );
      return json({ doctors: rows });
    }
    if (request.method === "POST") {
      checkSameOrigin(request);
      const body = await readJson(request);
      const values = doctorValues(body);
      const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO doctors (full_name, department, qualification, phone, email, years_experience)
         VALUES (?, ?, ?, ?, ?, ?)`, values,
      );
      return json({ doctor: { id: result.insertId } }, 201);
    }
    throw new ApiError(405, "Method not allowed.");
  }

  const doctorMatch = path.match(/^\/doctors\/(\d+)$/);
  if (doctorMatch) {
    const id = recordId(doctorMatch[1]);
    const pool = await database();
    if (request.method === "PUT") {
      checkSameOrigin(request);
      const body = await readJson(request);
      const values = doctorValues(body);
      const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE doctors SET full_name = ?, department = ?, qualification = ?, phone = ?, email = ?, years_experience = ?
          WHERE doctor_id = ?`, [...values, id],
      );
      if (!result.affectedRows) throw new ApiError(404, "Doctor not found.");
      return json({ success: true });
    }
    if (request.method === "PATCH") {
      checkSameOrigin(request);
      const body = await readJson(request);
      if (typeof body.isActive !== "boolean") throw new ApiError(400, "isActive must be true or false.");
      const [result] = await pool.execute<ResultSetHeader>(
        "UPDATE doctors SET is_active = ? WHERE doctor_id = ?", [body.isActive, id],
      );
      if (!result.affectedRows) throw new ApiError(404, "Doctor not found.");
      return json({ success: true });
    }
    if (request.method === "DELETE") {
      checkSameOrigin(request);
      const [result] = await pool.execute<ResultSetHeader>("DELETE FROM doctors WHERE doctor_id = ?", [id]);
      if (!result.affectedRows) throw new ApiError(404, "Doctor not found.");
      return json({ success: true });
    }
    throw new ApiError(405, "Method not allowed.");
  }

  if (path === "/appointments") {
    const pool = await database();
    if (request.method === "GET") {
      const query = (url.searchParams.get("q") || "").trim();
      const status = url.searchParams.get("status");
      const filters: string[] = [];
      const values: ExecuteValues[] = [];
      if (status && ["Scheduled", "Completed", "Cancelled"].includes(status)) {
        filters.push("a.status = ?");
        values.push(status);
      }
      if (query) {
        filters.push("(p.full_name LIKE ? OR d.full_name LIKE ?)");
        values.push(like(query), like(query));
      }
      const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT a.appointment_id AS id, a.patient_id AS patientId, a.doctor_id AS doctorId,
                p.full_name AS patientName, d.full_name AS doctorName,
                a.appointment_date AS date, a.appointment_time AS time, a.reason, a.status
           FROM appointments a JOIN patients p ON p.patient_id = a.patient_id
           JOIN doctors d ON d.doctor_id = a.doctor_id
           ${filters.length ? `WHERE ${filters.join(" AND ")}` : ""}
          ORDER BY a.appointment_date DESC, a.appointment_time DESC LIMIT 300`, values,
      );
      return json({ appointments: rows });
    }
    if (request.method === "POST") {
      checkSameOrigin(request);
      const body = await readJson(request);
      const values = appointmentValues(body);
      const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason)
         VALUES (?, ?, ?, ?, ?)`, values,
      );
      return json({ appointment: { id: result.insertId } }, 201);
    }
    throw new ApiError(405, "Method not allowed.");
  }

  const appointmentMatch = path.match(/^\/appointments\/(\d+)$/);
  if (appointmentMatch) {
    const id = recordId(appointmentMatch[1]);
    const pool = await database();
    if (request.method === "PUT" || request.method === "PATCH") {
      checkSameOrigin(request);
      const body = await readJson(request);
      if (body.status !== undefined) {
        const status = text(body.status, "Status", 20) as string;
        if (!["Scheduled", "Completed", "Cancelled"].includes(status)) {
          throw new ApiError(400, "Choose Scheduled, Completed, or Cancelled.");
        }
        const [result] = await pool.execute<ResultSetHeader>(
          "UPDATE appointments SET status = ? WHERE appointment_id = ?", [status, id],
        );
        if (!result.affectedRows) throw new ApiError(404, "Appointment not found.");
        return json({ success: true });
      }
      const values = appointmentValues(body);
      const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE appointments SET patient_id = ?, doctor_id = ?, appointment_date = ?, appointment_time = ?, reason = ?
          WHERE appointment_id = ?`, [...values, id],
      );
      if (!result.affectedRows) throw new ApiError(404, "Appointment not found.");
      return json({ success: true });
    }
    if (request.method === "DELETE") {
      checkSameOrigin(request);
      const [result] = await pool.execute<ResultSetHeader>(
        "UPDATE appointments SET status = 'Cancelled' WHERE appointment_id = ?", [id],
      );
      if (!result.affectedRows) throw new ApiError(404, "Appointment not found.");
      return json({ success: true });
    }
    throw new ApiError(405, "Method not allowed.");
  }

  throw new ApiError(404, "API route not found.");
}

function patientValues(body: Record<string, unknown>): ExecuteValues[] {
  const name = text(body.name, "Full name", 120) as string;
  const age = integer(body.age, "Age", 0, 120);
  const gender = text(body.gender, "Gender", 40) as string;
  const phone = text(body.phone, "Phone", 25) as string;
  if (phone.replace(/\D/g, "").length < 7) throw new ApiError(400, "Enter a valid phone number.");
  return [name, age, gender, phone, email(body.email), text(body.address, "Address", 255, false)];
}

function patientObject(body: Record<string, unknown>): Record<string, unknown> {
  return {
    name: text(body.name, "Full name", 120),
    age: integer(body.age, "Age", 0, 120),
    gender: text(body.gender, "Gender", 40),
    phone: text(body.phone, "Phone", 25),
  };
}

function doctorValues(body: Record<string, unknown>): ExecuteValues[] {
  const phone = text(body.phone, "Phone", 25, false);
  if (phone && phone.replace(/\D/g, "").length < 7) throw new ApiError(400, "Enter a valid phone number.");
  return [
    text(body.name, "Full name", 120), text(body.department, "Department", 100),
    text(body.qualification, "Qualification", 120, false), phone,
    email(body.email), body.experience === "" || body.experience === null || body.experience === undefined
      ? null : integer(body.experience, "Experience", 0, 80),
  ];
}

export function appointmentValues(body: Record<string, unknown>): ExecuteValues[] {
  const date = text(body.date, "Appointment date", 10) as string;
  const time = text(body.time, "Appointment time", 8) as string;
  const dateParts = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const dateCheck = dateParts && new Date(Date.UTC(Number(dateParts[1]), Number(dateParts[2]) - 1, Number(dateParts[3])));
  if (!dateParts || !dateCheck || dateCheck.toISOString().slice(0, 10) !== date) {
    throw new ApiError(400, "Enter a valid appointment date.");
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(time)) {
    throw new ApiError(400, "Enter a valid appointment time.");
  }
  return [
    integer(body.patientId, "Patient", 1, Number.MAX_SAFE_INTEGER),
    integer(body.doctorId, "Doctor", 1, Number.MAX_SAFE_INTEGER),
    date, time.length === 5 ? `${time}:00` : time,
    text(body.reason, "Reason", 255, false),
  ];
}

export default async (request: Request, _context: Context): Promise<Response> => {
  try {
    return await handle(request);
  } catch (error) {
    return errorResponse(error);
  }
};
