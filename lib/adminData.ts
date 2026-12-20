import "server-only";
import type { RowDataPacket } from "mysql2/promise";
import { db } from "@/lib/db";
import { open } from "@/lib/vault";
import type { Kind } from "@/lib/admin";

/** Read side of the sign-up tables, for the admin panel only. Old demo rows and test sign-ups (is_demo = 1) are never shown. */

export type Site = { site: string };
export type Status = { status: string; note: string; updated_by: string; updated_at: Date | null };
export type Doc = { id: number; field: string; mime: string };
export type Institution = { id: number; name: string; type: string; district: string; students: number; signedUp: number; at: Date; details: [string, string][] } & Status & Site;
export type Student = { id: number; name: string; institution: string; type: string; cls: string; programme: string; aadhaar_last4: string | null; at: Date; details: [string, string][] } & Status & Site;
export type Teacher = { id: number; name: string; subjects: string; qualification: string; experience: string; district: string; state: string; areas: string; pincode: string; at: Date } & Status & Site;

const decode = (blob: Buffer | null): [string, string][] => {
  if (!blob) return [];
  try { return JSON.parse(open(blob).toString("utf8")); } catch { return [["Note", "These details could not be read."]]; }
};
/** The first answer whose label starts with one of the given words. */
export const answer = (details: [string, string][], ...starts: string[]) =>
  details.find(([k]) => starts.some((s) => k.toLowerCase().startsWith(s.toLowerCase())))?.[1] ?? "";

const STATUS_COLS = (kind: Kind, alias: string) =>
  `COALESCE(st.status,'New') AS status, COALESCE(st.note,'') AS note, COALESCE(st.updated_by,'') AS updated_by, st.updated_at
   FROM ${alias} LEFT JOIN signup_status st ON st.kind = '${kind}' AND st.signup_id = x.id`;
const DETAILS = (kind: Kind) => `(SELECT d.details_enc FROM signup_details d WHERE d.kind = '${kind}' AND d.signup_id = x.id ORDER BY d.id DESC LIMIT 1) AS details_enc`;

export async function institutions(where = "", args: unknown[] = []): Promise<Institution[]> {
  const [rows] = await (await db()).query<RowDataPacket[]>(
    `SELECT x.id, x.site, x.name, x.type, x.district, x.students, x.created_at AS at, ${DETAILS("institution")},
       (SELECT COUNT(*) FROM demo_students s WHERE s.institution = x.name AND s.is_demo = 0) AS signedUp,
       ${STATUS_COLS("institution", "demo_institutions x")} WHERE x.is_demo = 0 ${where} ORDER BY x.id DESC`, args);
  return rows.map((r) => ({ ...(r as Institution), signedUp: Number(r.signedUp), details: decode(r.details_enc) }));
}

export async function students(where = "", args: unknown[] = []): Promise<Student[]> {
  const [rows] = await (await db()).query<RowDataPacket[]>(
    `SELECT x.id, x.site, x.name, x.institution, x.type, x.cls, x.programme, x.aadhaar_last4, x.created_at AS at, ${DETAILS("student")},
       ${STATUS_COLS("student", "demo_students x")} WHERE x.is_demo = 0 ${where} ORDER BY x.id DESC`, args);
  return rows.map((r) => ({ ...(r as Student), details: decode(r.details_enc) }));
}

export async function teachers(where = "", args: unknown[] = []): Promise<Teacher[]> {
  const [rows] = await (await db()).query<RowDataPacket[]>(
    `SELECT x.id, x.site, x.name, x.subjects, x.qualification, x.experience, x.district, x.created_at AS at,
       COALESCE(v.state,'') AS state, COALESCE(v.areas,'') AS areas, COALESCE(v.pincode,'') AS pincode,
       ${STATUS_COLS("teacher", "demo_teachers x")} LEFT JOIN teacher_vault v ON v.teacher_id = x.id WHERE x.is_demo = 0 ${where} ORDER BY x.id DESC`, args);
  return rows as Teacher[];
}

/** Identity numbers of one teacher, decrypted. Only called after the admin presses Show (and it is logged). */
export async function teacherIdentity(id: number) {
  const [rows] = await (await db()).query<RowDataPacket[]>("SELECT aadhaar_enc, pan_enc, phone_enc, whatsapp_enc FROM teacher_vault WHERE teacher_id = ?", [id]);
  const r = rows[0];
  if (!r) return null;
  const o = (b: Buffer) => { try { return open(b).toString("utf8"); } catch { return "(could not be read)"; } };
  return { aadhaar: o(r.aadhaar_enc), pan: o(r.pan_enc), phone: o(r.phone_enc), whatsapp: o(r.whatsapp_enc) };
}

export async function docs(kind: Kind, id: number): Promise<Doc[]> {
  const sql = kind === "teacher"
    ? "SELECT id, kind AS field, mime FROM teacher_docs WHERE teacher_id = ? ORDER BY id"
    : "SELECT id, field, mime FROM signup_docs WHERE kind = ? AND signup_id = ? ORDER BY id";
  const [rows] = await (await db()).query<RowDataPacket[]>(sql, kind === "teacher" ? [id] : [kind, id]);
  return rows as Doc[];
}

/** One stored upload, decrypted, with the sign-up it belongs to. */
export async function docFile(kind: Kind, docId: number) {
  const sql = kind === "teacher"
    ? "SELECT d.teacher_id AS owner, d.kind AS field, d.mime, d.data_enc FROM teacher_docs d JOIN demo_teachers x ON x.id = d.teacher_id WHERE d.id = ? AND x.is_demo = 0"
    : `SELECT d.signup_id AS owner, d.field, d.mime, d.data_enc FROM signup_docs d JOIN ${kind === "institution" ? "demo_institutions" : "demo_students"} x ON x.id = d.signup_id WHERE d.id = ? AND d.kind = ? AND x.is_demo = 0`;
  const [rows] = await (await db()).query<RowDataPacket[]>(sql, kind === "teacher" ? [docId] : [docId, kind]);
  const r = rows[0];
  return r ? { owner: Number(r.owner), field: String(r.field), mime: String(r.mime), data: open(r.data_enc) } : null;
}

export async function counts() {
  const [rows] = await (await db()).query<RowDataPacket[]>(
    `SELECT 'institution' AS k, COUNT(*) AS total, SUM(created_at >= CURDATE()) AS today, SUM(created_at >= CURDATE() - INTERVAL 6 DAY) AS week FROM demo_institutions WHERE is_demo = 0
     UNION ALL SELECT 'student', COUNT(*), SUM(created_at >= CURDATE()), SUM(created_at >= CURDATE() - INTERVAL 6 DAY) FROM demo_students WHERE is_demo = 0
     UNION ALL SELECT 'teacher', COUNT(*), SUM(created_at >= CURDATE()), SUM(created_at >= CURDATE() - INTERVAL 6 DAY) FROM demo_teachers WHERE is_demo = 0`);
  const out = {} as Record<Kind, { total: number; today: number; week: number }>;
  for (const r of rows) out[r.k as Kind] = { total: Number(r.total), today: Number(r.today ?? 0), week: Number(r.week ?? 0) };
  return out;
}

export async function recentLog(limit = 20) {
  const [rows] = await (await db()).query<RowDataPacket[]>("SELECT admin_email, action, target, ip, at FROM admin_log ORDER BY id DESC LIMIT ?", [limit]);
  return rows as { admin_email: string; action: string; target: string; ip: string; at: Date }[];
}

/** Dates as people in India read them. */
export const when = (d: Date | string | null) => d ? new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(d)) : "";
export const refOf = (kind: Kind, id: number) => `${kind === "institution" ? "I" : kind === "student" ? "S" : "T"}-${String(id).padStart(6, "0")}`;
/** Website names as the team knows them. */
export const siteName = (s: string) => (s === "main" ? "ISKUL INDIA" : s === "agri" ? "AGRIKUL" : "Not recorded");
/** Labels of answers that never appear in lists or downloads. */
export const PRIVATE_LABEL = /aadhaar|^consent|^i declare/i;
