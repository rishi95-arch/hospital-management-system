import { randomBytes, createHash } from "node:crypto";
import bcrypt from "bcryptjs";
import type { RowDataPacket } from "mysql2/promise";
import { database } from "./db.mts";
import { ApiError } from "./http.mts";

const COOKIE_NAME = "carepoint_session";
const SESSION_HOURS = 8;

function sessionHash(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function cookieValue(request: Request): string | null {
  const cookie = request.headers.get("cookie") || "";
  const part = cookie.split(";").map((item) => item.trim())
    .find((item) => item.startsWith(`${COOKIE_NAME}=`));
  return part ? decodeURIComponent(part.slice(COOKIE_NAME.length + 1)) : null;
}

function cookieHeader(value: string, maxAge: number): string {
  const secure = process.env.CONTEXT === "dev" ? "" : "; Secure";
  return `${COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export interface AdminSession {
  adminId: number;
  username: string;
  displayName: string;
}

export async function login(username: string, password: string): Promise<{ cookie: string; admin: AdminSession }> {
  const pool = await database();
  const [rows] = await pool.execute<RowDataPacket[]>(
    "SELECT admin_id, username, password_hash, display_name FROM admin_users WHERE username = ? AND is_active = TRUE LIMIT 1",
    [username],
  );
  const admin = rows[0];
  const valid = admin && await bcrypt.compare(password, String(admin.password_hash));
  if (!valid) throw new ApiError(401, "Username or password is incorrect.");

  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_HOURS * 60 * 60 * 1000);
  await pool.execute(
    "INSERT INTO admin_sessions (session_hash, admin_id, expires_at) VALUES (?, ?, ?)",
    [sessionHash(token), admin.admin_id, expires],
  );
  return {
    cookie: cookieHeader(token, SESSION_HOURS * 60 * 60),
    admin: {
      adminId: Number(admin.admin_id),
      username: String(admin.username),
      displayName: String(admin.display_name),
    },
  };
}

export async function currentAdmin(request: Request): Promise<AdminSession> {
  const token = cookieValue(request);
  if (!token) throw new ApiError(401, "Sign in to continue.");
  const pool = await database();
  const [rows] = await pool.execute<RowDataPacket[]>(
    `SELECT a.admin_id, a.username, a.display_name
       FROM admin_sessions s JOIN admin_users a ON a.admin_id = s.admin_id
      WHERE s.session_hash = ? AND s.expires_at > CURRENT_TIMESTAMP AND a.is_active = TRUE
      LIMIT 1`,
    [sessionHash(token)],
  );
  if (!rows[0]) throw new ApiError(401, "Your session has expired. Sign in again.");
  return {
    adminId: Number(rows[0].admin_id),
    username: String(rows[0].username),
    displayName: String(rows[0].display_name),
  };
}

export async function logout(request: Request): Promise<string> {
  const token = cookieValue(request);
  if (token) {
    const pool = await database();
    await pool.execute("DELETE FROM admin_sessions WHERE session_hash = ?", [sessionHash(token)]);
  }
  return cookieHeader("", 0);
}
