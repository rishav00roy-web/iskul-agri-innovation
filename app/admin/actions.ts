"use server";
import type { RowDataPacket } from "mysql2/promise";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { COOKIE, KINDS, STATUSES, audit, checkPassword, clearFailures, clientIp, hashPassword, lockedOut, makeSession, noteFailure, requireAdmin, type Kind } from "@/lib/admin";
import { refOf } from "@/lib/adminData";

const s = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const cookieOpts = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/" };

export async function login(fd: FormData) {
  const email = s(fd.get("email"), 160).toLowerCase(), pw = s(fd.get("password"), 200);
  const ip = await clientIp();
  if (lockedOut(ip, email)) redirect("/admin/login/?e=locked");
  const [rows] = await (await db()).query<RowDataPacket[]>("SELECT email, pw_hash, ver FROM admins WHERE email = ? AND active = 1 AND (expires_at IS NULL OR expires_at > UTC_TIMESTAMP())", [email]);
  const a = rows[0];
  if (!a || !pw || !checkPassword(pw, a.pw_hash)) {
    noteFailure(ip, email);
    await new Promise((r) => setTimeout(r, 800));
    redirect("/admin/login/?e=bad");
  }
  clearFailures(ip, email);
  const sess = makeSession(a.email, a.ver);
  (await cookies()).set(COOKIE, sess.value, { ...cookieOpts, maxAge: sess.maxAge });
  await (await db()).query("UPDATE admins SET last_login = CURRENT_TIMESTAMP WHERE email = ?", [a.email]);
  await audit(a.email, "Logged in");
  redirect("/admin/");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/admin/login/");
}

export async function changePassword(fd: FormData) {
  const a = await requireAdmin({ allowMustChange: true });
  const cur = s(fd.get("current"), 200), next = s(fd.get("next"), 200), again = s(fd.get("again"), 200);
  const [rows] = await (await db()).query<RowDataPacket[]>("SELECT pw_hash FROM admins WHERE email = ?", [a.email]);
  if (!rows[0] || !checkPassword(cur, rows[0].pw_hash)) redirect("/admin/password/?e=current");
  if (next.length < 6) redirect("/admin/password/?e=short");
  if (next !== again) redirect("/admin/password/?e=match");
  if (next === cur) redirect("/admin/password/?e=same");
  await (await db()).query("UPDATE admins SET pw_hash = ?, ver = ver + 1, must_change = 0 WHERE email = ?", [hashPassword(next), a.email]);
  // The version changed, so every session (this one too) is now invalid: give this browser a fresh one.
  const sess = makeSession(a.email, a.ver + 1);
  (await cookies()).set(COOKIE, sess.value, { ...cookieOpts, maxAge: sess.maxAge });
  await audit(a.email, "Changed password");
  redirect("/admin/?ok=password");
}

export async function setStatus(fd: FormData) {
  const a = await requireAdmin();
  const kind = s(fd.get("kind"), 20) as Kind, id = Number(fd.get("id")), status = s(fd.get("status"), 20), note = s(fd.get("note"), 500);
  const back = s(fd.get("back"), 200);
  if (!KINDS.includes(kind) || !Number.isInteger(id) || id < 1 || !(STATUSES as readonly string[]).includes(status)) redirect("/admin/");
  await (await db()).query(
    "INSERT INTO signup_status (kind, signup_id, status, note, updated_by) VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE status = VALUES(status), note = VALUES(note), updated_by = VALUES(updated_by)",
    [kind, id, status, note, a.email]);
  await audit(a.email, "Set status", `${refOf(kind, id)} ${status}`);
  redirect(back.startsWith("/admin/") ? `${back}${back.includes("?") ? "&" : "?"}saved=1` : "/admin/");
}
