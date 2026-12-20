import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { db, dbConfigured } from "@/lib/db";
import { PROGRAMMES } from "@/lib/site";
import { sendSignUpEmails } from "@/lib/mail";
import { seal, vaultConfigured } from "@/lib/vault";
import { cors, json, limited, ipOf, str, email, siteOf, ref, MIME, sniff } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES = ["School", "College", "University"];
const AGES = ["Under 18", "18 or older"];
/** The three AGRIKUL programmes, plus the other ISKUL INDIA programmes the main site's form offers. */
const ALLOWED_PROGRAMMES = [...PROGRAMMES, "Academic Programmes", "Skill Development", "Courses", "Scholarship Programme"];
/** Institutions the team marked "Rejected" in the admin panel are left out of the public list. */
const NOT_REJECTED = "NOT EXISTS (SELECT 1 FROM signup_status s WHERE s.kind = 'institution' AND s.signup_id = demo_institutions.id AND s.status = 'Rejected')";
export function OPTIONS(req: Request) { return new Response(null, { status: 204, headers: cors(req) }); }

export async function GET(req: Request) {
  if (!dbConfigured()) return json(req, { error: "db_not_configured" }, 503);
  try {
    const p = await db();
    const [inst] = await p.query<RowDataPacket[]>(`SELECT name,type,district,students,is_demo,created_at FROM demo_institutions WHERE is_demo = 0 AND ${NOT_REJECTED} ORDER BY id`);
    return json(req, {
      institutions: inst.map((r) => ({ name: r.name, type: r.type, district: r.district, students: r.students, demo: r.is_demo ? true : undefined, at: r.created_at })),
      // Student and teacher records are not sent out: no page lists them.
      students: [],
      teachers: [],
    });
  } catch (e) { console.error("demo GET", e); return json(req, { error: "db_error" }, 500); }
}

/** Uploads each form may send, and the file types allowed for each. */
const FILES: Record<string, Record<string, readonly (keyof typeof MIME)[]>> = {
  institution: { photo: ["jpeg", "png"], regcert: ["jpeg", "png", "pdf"], localcert: ["jpeg", "png", "pdf"] },
  student: { photo: ["jpeg", "png"], schoolid: ["jpeg", "png", "pdf"], aadhaarcopy: ["jpeg", "png", "pdf"] },
};
/** Uploads the AGRIKUL forms mark as required. Checked only for the full (multipart) form, so the main site's shorter JSON form still works. */
const REQUIRED_FILES: Record<string, string[]> = { institution: ["photo", "localcert"], student: [] };
const MAX_FILE = 5 * 1024 * 1024;
const EXT = { jpeg: "jpg", png: "png", pdf: "pdf" } as const;
type Doc = { field: string; mime: string; ext: string; data: Buffer };

/**
 * Body is either JSON { kind, rec } (main site) or a multipart form from AGRIKUL's own forms with
 * kind, rec (JSON), details (JSON list of [label, answer] for every other field) and the uploads.
 * details and uploads are encrypted (lib/vault.ts) in signup_details / signup_docs, and sent to support@.
 */
async function readBody(req: Request): Promise<{ kind?: string; rec: Record<string, unknown>; details: [string, string][]; docs: Doc[]; full: boolean } | { error: string; field?: string }> {
  if (!(req.headers.get("content-type") ?? "").includes("multipart/form-data")) {
    const b = await req.json().catch(() => null) as { kind?: string; rec?: Record<string, unknown> } | null;
    return b ? { kind: b.kind, rec: b.rec ?? {}, details: [], docs: [], full: false } : { error: "bad_request" };
  }
  const fd = await req.formData().catch(() => null);
  if (!fd) return { error: "bad_request" };
  const kind = String(fd.get("kind") ?? "");
  let rec: Record<string, unknown> = {}, raw: unknown = [];
  try { rec = JSON.parse(String(fd.get("rec") ?? "{}")); raw = JSON.parse(String(fd.get("details") ?? "[]")); } catch { return { error: "bad_request" }; }
  const details = (Array.isArray(raw) ? raw : []).slice(0, 40)
    .filter((d): d is [string, string] => Array.isArray(d) && typeof d[0] === "string" && typeof d[1] === "string")
    .map(([k, v]) => [k.slice(0, 120), v.trim().slice(0, 2000)] as [string, string]).filter(([, v]) => v);
  const docs: Doc[] = [];
  for (const [field, allowed] of Object.entries(FILES[kind] ?? {})) {
    const f = fd.get(field);
    if (!(f instanceof File) || !f.size) { if (REQUIRED_FILES[kind]?.includes(field)) return { error: "missing_file", field }; continue; }
    if (f.size > MAX_FILE) return { error: "file_too_large", field };
    const data = Buffer.from(await f.arrayBuffer()), type = sniff(data);
    if (!type || !allowed.includes(type)) return { error: "bad_file_type", field };
    docs.push({ field, mime: MIME[type], ext: EXT[type], data });
  }
  return { kind, rec, details, docs, full: true };
}

export async function POST(req: Request) {
  if (!dbConfigured()) return json(req, { error: "db_not_configured" }, 503);
  const ip = ipOf(req);
  if (limited(ip)) return json(req, { error: "rate_limited" }, 429);
  const body = await readBody(req);
  if ("error" in body) return json(req, body, 400);
  const r = body.rec;
  if (body.full && !vaultConfigured()) return json(req, { error: "not_configured" }, 503);
  let c: PoolConnection | null = null;
  try {
    c = await (await db()).getConnection();
    /** Saves the extra answers and uploads with the record, in the same transaction. */
    const keep = async (kind: string, id: number) => {
      if (body.details.length) await c!.query("INSERT INTO signup_details (kind,signup_id,details_enc) VALUES (?,?,?)", [kind, id, seal(JSON.stringify(body.details))]);
      for (const d of body.docs) await c!.query("INSERT INTO signup_docs (kind,signup_id,field,mime,data_enc) VALUES (?,?,?,?,?)", [kind, id, d.field, d.mime, seal(d.data)]);
    };
    const files = (reference: string) => body.docs.map((d) => ({ filename: `${reference}-${d.field}.${d.ext}`, content: d.data, contentType: d.mime }));
    if (body.kind === "institution") {
      const name = str(r.name, 160), type = str(r.type, 20), district = str(r.district, 80), students = Math.max(0, Math.min(1_000_000, Number(r.students) || 0));
      if (!name || !TYPES.includes(type) || !district) return json(req, { error: "invalid" }, 400);
      await c.beginTransaction();
      const [res] = await c.query<ResultSetHeader>("INSERT IGNORE INTO demo_institutions (name,type,district,students,site) VALUES (?,?,?,?,?)", [name, type, district, students, siteOf(req)]);
      if (!res.affectedRows) { await c.rollback(); return json(req, { error: "exists" }, 409); }
      await keep("institution", res.insertId);
      await c.commit();
      const site = siteOf(req), reference = ref(site, "I", res.insertId);
      void sendSignUpEmails(site, { kind: "institution", ref: reference, email: email(r.email), name, type, district, students, extra: body.details, files: files(reference) });
      return json(req, { ok: true, ref: reference });
    }
    if (body.kind === "student") {
      const name = str(r.name, 120), institution = str(r.institution, 160), cls = str(r.cls, 80), programme = str(r.programme, 60), age = str(r.age, 20);
      // Only the last 4 digits of an Aadhaar number are ever stored.
      const digits = String(r.aadhaar ?? "").replace(/\D/g, ""), last4 = digits.length >= 4 ? digits.slice(-4) : null;
      // The AGRIKUL student form no longer asks for a programme or age group (both left empty); the main site still sends them.
      if (!name || !cls || (programme && !ALLOWED_PROGRAMMES.includes(programme)) || (age && !AGES.includes(age))) return json(req, { error: "invalid" }, 400);
      const [found] = await c.query<RowDataPacket[]>(`SELECT type FROM demo_institutions WHERE name = ? AND is_demo = 0 AND ${NOT_REJECTED}`, [institution]);
      if (!found.length) return json(req, { error: "unknown_institution" }, 400);
      await c.beginTransaction();
      const [res] = await c.query<ResultSetHeader>("INSERT INTO demo_students (name,institution,type,cls,programme,age,aadhaar_last4,site) VALUES (?,?,?,?,?,?,?,?)", [name, institution, found[0].type, cls, programme, age, last4, siteOf(req)]);
      await keep("student", res.insertId);
      await c.commit();
      const site = siteOf(req), reference = ref(site, "S", res.insertId);
      void sendSignUpEmails(site, { kind: "student", ref: reference, email: email(r.email), name, institution, cls, programme, age, extra: body.details, files: files(reference) });
      return json(req, { ok: true, ref: reference });
    }
    // Teachers sign up through /api/teacher/ (identity documents go to the encrypted vault).
    return json(req, { error: "bad_request" }, 400);
  } catch (e) { await c?.rollback().catch(() => {}); console.error("demo POST", (e as Error).message); return json(req, { error: "db_error" }, 500); }
  finally { c?.release(); }
}
