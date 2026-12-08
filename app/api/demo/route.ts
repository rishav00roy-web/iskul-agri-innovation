import type { RowDataPacket } from "mysql2/promise";
import { db, dbConfigured } from "@/lib/db";
import { PROGRAMMES } from "@/lib/site";
import { sendSignUpEmails } from "@/lib/mail";
import { cors, json, limited, ipOf, str, email, siteOf, ref } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES = ["School", "College", "University"];
const AGES = ["Under 18", "18 or older"];
/** The three AGRIKUL programmes, plus the other ISKUL INDIA programmes the main site's form offers. */
const ALLOWED_PROGRAMMES = [...PROGRAMMES, "Academic Programmes", "Skill Development", "Courses", "Scholarship Programme"];
export function OPTIONS(req: Request) { return new Response(null, { status: 204, headers: cors(req) }); }

export async function GET(req: Request) {
  if (!dbConfigured()) return json(req, { error: "db_not_configured" }, 503);
  try {
    const p = await db();
    const [inst] = await p.query<RowDataPacket[]>("SELECT name,type,district,students,is_demo,created_at FROM demo_institutions WHERE is_demo = 0 ORDER BY id");
    return json(req, {
      institutions: inst.map((r) => ({ name: r.name, type: r.type, district: r.district, students: r.students, demo: r.is_demo ? true : undefined, at: r.created_at })),
      // Student and teacher records are not sent out: no page lists them.
      students: [],
      teachers: [],
    });
  } catch (e) { console.error("demo GET", e); return json(req, { error: "db_error" }, 500); }
}

export async function POST(req: Request) {
  if (!dbConfigured()) return json(req, { error: "db_not_configured" }, 503);
  const ip = ipOf(req);
  if (limited(ip)) return json(req, { error: "rate_limited" }, 429);
  let body: { kind?: string; rec?: Record<string, unknown> };
  try { body = await req.json(); } catch { return json(req, { error: "bad_request" }, 400); }
  const r = body.rec ?? {};
  try {
    const p = await db();
    if (body.kind === "institution") {
      const name = str(r.name, 160), type = str(r.type, 20), district = str(r.district, 80), students = Math.max(0, Math.min(1_000_000, Number(r.students) || 0));
      if (!name || !TYPES.includes(type) || !district) return json(req, { error: "invalid" }, 400);
      const [res] = await p.query("INSERT IGNORE INTO demo_institutions (name,type,district,students) VALUES (?,?,?,?)", [name, type, district, students]);
      const { affectedRows, insertId } = res as unknown as { affectedRows: number; insertId: number };
      if (!affectedRows) return json(req, { error: "exists" }, 409);
      const site = siteOf(req), reference = ref(site, "I", insertId);
      void sendSignUpEmails(site, { kind: "institution", ref: reference, email: email(r.email), name, type, district, students });
      return json(req, { ok: true, ref: reference });
    }
    if (body.kind === "student") {
      const name = str(r.name, 120), institution = str(r.institution, 160), cls = str(r.cls, 80), programme = str(r.programme, 60), age = str(r.age, 20);
      // Only the last 4 digits of an Aadhaar number are ever stored.
      const digits = String(r.aadhaar ?? "").replace(/\D/g, ""), last4 = digits.length >= 4 ? digits.slice(-4) : null;
      if (!name || !cls || !ALLOWED_PROGRAMMES.includes(programme) || !AGES.includes(age)) return json(req, { error: "invalid" }, 400);
      const [found] = await p.query<RowDataPacket[]>("SELECT type FROM demo_institutions WHERE name = ? AND is_demo = 0", [institution]);
      if (!found.length) return json(req, { error: "unknown_institution" }, 400);
      const [res] = await p.query("INSERT INTO demo_students (name,institution,type,cls,programme,age,aadhaar_last4) VALUES (?,?,?,?,?,?,?)", [name, institution, found[0].type, cls, programme, age, last4]);
      const site = siteOf(req), reference = ref(site, "S", (res as unknown as { insertId: number }).insertId);
      void sendSignUpEmails(site, { kind: "student", ref: reference, email: email(r.email), name, institution, cls, programme, age });
      return json(req, { ok: true, ref: reference });
    }
    // Teachers sign up through /api/teacher/ (identity documents go to the encrypted vault).
    return json(req, { error: "bad_request" }, 400);
  } catch (e) { console.error("demo POST", e); return json(req, { error: "db_error" }, 500); }
}
