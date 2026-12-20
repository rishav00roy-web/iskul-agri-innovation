import "server-only";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import type { RowDataPacket } from "mysql2/promise";
import { db } from "@/lib/db";

/**
 * Admin login for /admin/.
 * Passwords: scrypt, stored as "scrypt$N$r$p$salt$hash" in the admins table (never the password itself).
 * Session: a signed cookie (HMAC-SHA256 with a key derived from VAULT_KEY) holding the email, an expiry and
 * the account's version number. Changing the password bumps the version, which ends every other session.
 */
export const COOKIE = "ik_admin";
const HOURS = 8;
const N = 16384, R = 8, P = 1, LEN = 64;

export function hashPassword(pw: string) {
  const salt = randomBytes(16);
  return ["scrypt", N, R, P, salt.toString("base64"), scryptSync(pw, salt, LEN, { N, r: R, p: P }).toString("base64")].join("$");
}
export function checkPassword(pw: string, stored: string) {
  const [alg, n, r, p, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const want = Buffer.from(hash, "base64");
  const got = scryptSync(pw, Buffer.from(salt, "base64"), want.length, { N: Number(n), r: Number(r), p: Number(p), maxmem: 64 * 1024 * 1024 });
  return timingSafeEqual(got, want);
}

const signKey = () => {
  const k = Buffer.from(process.env.VAULT_KEY ?? "", "base64");
  if (k.length !== 32) throw new Error("VAULT_KEY must be 32 bytes, base64");
  return createHmac("sha256", k).update("iskul-admin-session-v1").digest();
};
const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");
const sign = (body: string) => createHmac("sha256", signKey()).update(body).digest();

export function makeSession(email: string, ver: number) {
  const body = b64(JSON.stringify({ e: email, v: ver, x: Date.now() + HOURS * 3_600_000 }));
  return { value: `${body}.${b64(sign(body))}`, maxAge: HOURS * 3600 };
}
function readSession(value: string | undefined): { e: string; v: number } | null {
  if (!value) return null;
  const [body, mac] = value.split(".");
  if (!body || !mac) return null;
  const want = sign(body), got = Buffer.from(mac, "base64url");
  if (got.length !== want.length || !timingSafeEqual(got, want)) return null;
  try {
    const s = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return typeof s.e === "string" && typeof s.v === "number" && s.x > Date.now() ? s : null;
  } catch { return null; }
}

export type Admin = { email: string; ver: number; mustChange: boolean };

/** The signed-in admin, or null. */
export async function currentAdmin(): Promise<Admin | null> {
  const s = readSession((await cookies()).get(COOKIE)?.value);
  if (!s) return null;
  const [rows] = await (await db()).query<RowDataPacket[]>("SELECT email, ver, must_change FROM admins WHERE email = ? AND active = 1 AND (expires_at IS NULL OR expires_at > UTC_TIMESTAMP())", [s.e]);
  const a = rows[0];
  return a && a.ver === s.v ? { email: a.email, ver: a.ver, mustChange: !!a.must_change } : null;
}

/** For every admin page and route: sends anyone not signed in to the login page, and a new account to set its own password first. */
export async function requireAdmin(opts: { allowMustChange?: boolean } = {}): Promise<Admin> {
  const a = await currentAdmin();
  if (!a) redirect("/admin/login/");
  if (a.mustChange && !opts.allowMustChange) redirect("/admin/password/");
  return a;
}

export async function clientIp() {
  const h = await headers();
  return (h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0] || "unknown").trim().slice(0, 64);
}

/** Activity log: every login, document view, identity reveal, status change and download. */
export async function audit(email: string, action: string, target = "") {
  await (await db()).query("INSERT INTO admin_log (admin_email, action, target, ip) VALUES (?,?,?,?)", [email, action.slice(0, 40), target.slice(0, 120), await clientIp()]);
}

/* Login lockout: 5 failed tries in 15 minutes, per IP and per email (in memory, so a restart clears it). */
const fails = new Map<string, number[]>();
const WINDOW = 15 * 60_000, MAX_FAILS = 5;
const recent = (k: string) => (fails.get(k) ?? []).filter((t) => Date.now() - t < WINDOW);
export const lockedOut = (ip: string, email: string) => recent(`ip:${ip}`).length >= MAX_FAILS || recent(`em:${email}`).length >= MAX_FAILS;
export function noteFailure(ip: string, email: string) {
  for (const k of [`ip:${ip}`, `em:${email}`]) fails.set(k, [...recent(k), Date.now()]);
}
export function clearFailures(ip: string, email: string) { fails.delete(`ip:${ip}`); fails.delete(`em:${email}`); }

export const STATUSES = ["New", "Verified", "Needs follow-up", "Rejected"] as const;
export type Kind = "institution" | "student" | "teacher";
export const KINDS: Kind[] = ["institution", "student", "teacher"];
