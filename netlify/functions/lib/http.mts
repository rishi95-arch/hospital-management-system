export class ApiError extends Error {
  public readonly status: number;

  constructor(
    status: number,
    message: string,
  ) {
    super(message);
    this.status = status;
  }
}

export function json(data: unknown, status = 200, extraHeaders?: HeadersInit): Response {
  const headers = new Headers(extraHeaders);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(data), { status, headers });
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 32_000) throw new ApiError(413, "Request is too large.");
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    throw new ApiError(400, "Send valid JSON.");
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ApiError(400, "Send a JSON object.");
  }
  return value as Record<string, unknown>;
}

export function text(value: unknown, field: string, maxLength: number, required = true): string | null {
  if (typeof value !== "string") {
    if (!required && (value === null || value === undefined || value === "")) return null;
    throw new ApiError(400, `${field} is required.`);
  }
  const result = value.trim();
  if (!result && !required) return null;
  if (required && !result) throw new ApiError(400, `${field} is required.`);
  if (result.length > maxLength) throw new ApiError(400, `${field} is too long.`);
  return result;
}

export function integer(value: unknown, field: string, min: number, max: number): number {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(number) || number < min || number > max) {
    throw new ApiError(400, `${field} must be between ${min} and ${max}.`);
  }
  return number;
}

export function email(value: unknown): string | null {
  const result = text(value, "Email", 120, false);
  if (result && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result)) {
    throw new ApiError(400, "Enter a valid email address.");
  }
  return result;
}

export function recordId(value: string | undefined): number {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw new ApiError(400, "A valid record ID is required.");
  return id;
}

export function requireMethod(request: Request, allowed: string[]): void {
  if (!allowed.includes(request.method)) {
    throw new ApiError(405, "Method not allowed.");
  }
}

export function checkSameOrigin(request: Request): void {
  const origin = request.headers.get("origin");
  if (!origin) throw new ApiError(403, "Request origin could not be verified.");
  try {
    if (new URL(origin).origin !== new URL(request.url).origin) {
      throw new ApiError(403, "Request origin could not be verified.");
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(403, "Request origin could not be verified.");
  }
}
