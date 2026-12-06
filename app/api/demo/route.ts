import type { RowDataPacket } from "mysql2/promise";
import { db, dbConfigured } from "@/lib/db";
import { PROGRAMMES } from "@/lib/site";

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
/** The three AGRIKUL programmes, plus the other ISKUL INDIA programmes the main site's form offers. */
const ALLOWED_PROGRAMMES = [...PROGRAMMES, "Academic Programmes", "Skill Development", "Courses", "Scholarship Programme"];
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function OPTIONS(req: Request) { return new Response(null, { status: 204, headers: cors(req) }); }

export async function GET(req: Request) {
  if (!dbConfigured()) return json(req, { error: "db_not_configured" }, 503);
  try {
    const p = await db();
    const [inst] = await p.query<RowDataPacket[]>("SELECT name,type,district,students,is_demo,created_at FROM demo_institutions ORDER BY is_demo DESC, id");
    const [stu] = await p.query<RowDataPacket[]>("SELECT name,institution,type,cls,programme,age,aadhaar_last4,is_demo,created_at FROM demo_students ORDER BY is_demo DESC, id");
    return json(req, {
      institutions: inst.map((r) => ({ name: r.name, type: r.type, district: r.district, students: r.students, demo: r.is_demo ? true : undefined, at: r.created_at })),
      students: stu.map((r) => ({ name: r.name, institution: r.institution, type: r.type, cls: r.cls, programme: r.programme, age: r.age, aadhaar: r.aadhaar_last4 ? `XXXX XXXX ${r.aadhaar_last4}` : "", demo: r.is_demo ? true : undefined, at: r.created_at })),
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
      const [res] = await p.query<RowDataPacket[] & { affectedRows: number }>("INSERT IGNORE INTO demo_institutions (name,type,district,students) VALUES (?,?,?,?)", [name, type, district, students]);
      if (!(res as unknown as { affectedRows: number }).affectedRows) return json(req, { error: "exists" }, 409);
      return json(req, { ok: true });
    }
    if (body.kind === "student") {
      const name = str(r.name, 120), institution = str(r.institution, 160), cls = str(r.cls, 80), programme = str(r.programme, 60), age = str(r.age, 20);
      // Only the last 4 digits of an Aadhaar number are ever stored.
      const digits = String(r.aadhaar ?? "").replace(/\D/g, ""), last4 = digits.length >= 4 ? digits.slice(-4) : null;
      if (!name || !cls || !ALLOWED_PROGRAMMES.includes(programme) || !AGES.includes(age)) return json(req, { error: "invalid" }, 400);
      const [found] = await p.query<RowDataPacket[]>("SELECT type FROM demo_institutions WHERE name = ?", [institution]);
      if (!found.length) return json(req, { error: "unknown_institution" }, 400);
      await p.query("INSERT INTO demo_students (name,institution,type,cls,programme,age,aadhaar_last4) VALUES (?,?,?,?,?,?,?)", [name, institution, found[0].type, cls, programme, age, last4]);
      return json(req, { ok: true });
    }
    return json(req, { error: "bad_request" }, 400);
  } catch (e) { console.error("demo POST", e); return json(req, { error: "db_error" }, 500); }
}
