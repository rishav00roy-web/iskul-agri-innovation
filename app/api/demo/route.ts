import type { RowDataPacket } from "mysql2/promise";
import { db, dbConfigured } from "@/lib/db";
import { PROGRAMMES } from "@/lib/site";
import { sendSignUpEmails, type Site } from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The main site (a static site) posts its demo sign-ups here too. */
const ORIGINS = ["https://iskulindia.org", "https://www.iskulindia.org", "https://agri.iskulindia.org"];
const cors = (req: Request): Record<string, string> => {
  const o = req.headers.get("origin") ?? "";
  return ORIGINS.includes(o) || /^https:\/\/iskullindia-[a-z0-9-]+\.vercel\.app$/.test(o)
    ? { "access-control-allow-origin": o, "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type", vary: "origin" }
    : {};
};
const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors(req) } });

/* Best-effort per-IP limit on sign-ups (in memory). */
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now(), list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  list.push(now); hits.set(ip, list);
  return list.length > 20;
};

const TYPES = ["School", "College", "University"];
const AGES = ["Under 18", "18 or older"];
/** Choices on the main site's teacher form. */
const QUALIFICATIONS = ["Higher secondary (Class 12)", "Diploma", "Bachelor's degree", "Bachelor's degree with B.Ed.", "Master's degree", "Master's degree with B.Ed. or M.Ed.", "PhD", "Other"];
const EXPERIENCE = ["No experience yet", "Less than 1 year", "1 to 3 years", "3 to 5 years", "5 to 10 years", "More than 10 years"];
/** The three AGRIKUL programmes, plus the other ISKUL INDIA programmes the main site's form offers. */
const ALLOWED_PROGRAMMES = [...PROGRAMMES, "Academic Programmes", "Skill Development", "Courses", "Scholarship Programme"];
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** Optional email: kept only long enough to send the confirmation, never stored. */
const email = (v: unknown) => { const e = str(v, 160); return /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[a-z]{2,}$/i.test(e) ? e : ""; };
/** Sign-ups from the main site's pages get emails from info@, the rest from agrikul@. */
const siteOf = (req: Request): Site => {
  const o = req.headers.get("origin") ?? "";
  return /^https:\/\/(www\.)?iskulindia\.org$/.test(o) || /^https:\/\/iskullindia-[a-z0-9-]+\.vercel\.app$/.test(o) ? "main" : "agri";
};
const ref = (site: Site, kind: "S" | "I" | "T", id: number) => `${site === "main" ? "ISK" : "AGK"}-${kind}-${String(id).padStart(6, "0")}`;

export function OPTIONS(req: Request) { return new Response(null, { status: 204, headers: cors(req) }); }

export async function GET(req: Request) {
  if (!dbConfigured()) return json(req, { error: "db_not_configured" }, 503);
  try {
    const p = await db();
    const [inst] = await p.query<RowDataPacket[]>("SELECT name,type,district,students,is_demo,created_at FROM demo_institutions ORDER BY is_demo DESC, id");
    const [stu] = await p.query<RowDataPacket[]>("SELECT name,institution,type,cls,programme,age,aadhaar_last4,is_demo,created_at FROM demo_students ORDER BY is_demo DESC, id");
    const [tea] = await p.query<RowDataPacket[]>("SELECT name,subjects,qualification,experience,institution,district,is_demo,created_at FROM demo_teachers ORDER BY is_demo DESC, id");
    return json(req, {
      institutions: inst.map((r) => ({ name: r.name, type: r.type, district: r.district, students: r.students, demo: r.is_demo ? true : undefined, at: r.created_at })),
      students: stu.map((r) => ({ name: r.name, institution: r.institution, type: r.type, cls: r.cls, programme: r.programme, age: r.age, aadhaar: r.aadhaar_last4 ? `XXXX XXXX ${r.aadhaar_last4}` : "", demo: r.is_demo ? true : undefined, at: r.created_at })),
      teachers: tea.map((r) => ({ name: r.name, subjects: r.subjects, qualification: r.qualification, experience: r.experience, institution: r.institution, district: r.district, demo: r.is_demo ? true : undefined, at: r.created_at })),
    });
  } catch (e) { console.error("demo GET", e); return json(req, { error: "db_error" }, 500); }
}

export async function POST(req: Request) {
  if (!dbConfigured()) return json(req, { error: "db_not_configured" }, 503);
  const ip = (req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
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
      const [found] = await p.query<RowDataPacket[]>("SELECT type FROM demo_institutions WHERE name = ?", [institution]);
      if (!found.length) return json(req, { error: "unknown_institution" }, 400);
      const [res] = await p.query("INSERT INTO demo_students (name,institution,type,cls,programme,age,aadhaar_last4) VALUES (?,?,?,?,?,?,?)", [name, institution, found[0].type, cls, programme, age, last4]);
      const site = siteOf(req), reference = ref(site, "S", (res as unknown as { insertId: number }).insertId);
      void sendSignUpEmails(site, { kind: "student", ref: reference, email: email(r.email), name, institution, cls, programme, age });
      return json(req, { ok: true, ref: reference });
    }
    if (body.kind === "teacher") {
      const name = str(r.name, 120), subjects = str(r.subjects, 160), qualification = str(r.qualification, 60), experience = str(r.experience, 30), institution = str(r.institution, 160), district = str(r.district, 80);
      if (!name || !subjects || !district || !QUALIFICATIONS.includes(qualification) || !EXPERIENCE.includes(experience)) return json(req, { error: "invalid" }, 400);
      const [res] = await p.query("INSERT INTO demo_teachers (name,subjects,qualification,experience,institution,district) VALUES (?,?,?,?,?,?)", [name, subjects, qualification, experience, institution, district]);
      const site = siteOf(req), reference = ref(site, "T", (res as unknown as { insertId: number }).insertId);
      void sendSignUpEmails(site, { kind: "teacher", ref: reference, email: email(r.email), name, subjects, qualification, experience, institution, district });
      return json(req, { ok: true, ref: reference });
    }
    return json(req, { error: "bad_request" }, 400);
  } catch (e) { console.error("demo POST", e); return json(req, { error: "db_error" }, 500); }
}
