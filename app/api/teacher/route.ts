import type { ResultSetHeader } from "mysql2/promise";
import { db, dbConfigured } from "@/lib/db";
import { sendSignUpEmails } from "@/lib/mail";
import { seal, vaultConfigured } from "@/lib/vault";
import { cors, json, limited, ipOf, str, email, siteOf, ref, EXPERIENCE } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Teacher sign-up with identity documents (multipart form).
 * The full Aadhaar number, PAN, phone numbers and every uploaded file are encrypted (lib/vault.ts)
 * before they reach the database, in tables separate from the teacher record. Nothing here is ever
 * served back to the web: there is no read route.
 */
const MAX = 5 * 1024 * 1024;
const FILES = { photo: ["jpeg", "png"], aadhaarfront: ["jpeg", "png", "pdf"], aadhaarback: ["jpeg", "png", "pdf"], pancard: ["jpeg", "png", "pdf"], certificate: ["jpeg", "png", "pdf"] } as const;
const MIME = { jpeg: "image/jpeg", png: "image/png", pdf: "application/pdf" } as const;
/** Programme choices on the main site's teacher form. The older wording is still accepted while pages update. */
const AREAS = ["Academic Programmes", "Skill Development: computers, AI, coding and robotics", "AGRIKUL: agriculture and farming",
  "Academic subjects", "Computers, AI, coding and robotics", "AGRIKUL: agriculture and vocational skills"];

/** File type from its first bytes, not from the name or the browser's claim. */
const sniff = (b: Buffer): keyof typeof MIME | null =>
  b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? "jpeg"
  : b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])) ? "png"
  : b.subarray(0, 4).toString("latin1") === "%PDF" ? "pdf" : null;

/** Aadhaar check digit (Verhoeff). */
const D = [[0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],[5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]];
const P = [[0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],[9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]];
const validAadhaar = (n: string) => /^[2-9]\d{11}$/.test(n) && n.split("").reverse().reduce((c, d, i) => D[c][P[i % 8][Number(d)]], 0) === 0;
const validPan = (s: string) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(s);
const phone = (v: string) => { const d = v.replace(/\D/g, ""); return d.length >= 10 && d.length <= 12 ? d : ""; };

export function OPTIONS(req: Request) { return new Response(null, { status: 204, headers: cors(req) }); }

export async function POST(req: Request) {
  if (!dbConfigured() || !vaultConfigured()) return json(req, { error: "not_configured" }, 503);
  if (limited(ipOf(req))) return json(req, { error: "rate_limited" }, 429);
  let fd: FormData;
  try { fd = await req.formData(); } catch { return json(req, { error: "bad_request" }, 400); }
  const g = (k: string, max = 160) => str(fd.get(k), max);

  const name = g("name", 120), subjects = g("subjects"), qualification = g("qualification", 60), experience = g("experience", 30);
  const district = g("district", 80), state = g("state", 80);
  const pincode = g("pincode", 10).replace(/\s/g, "");
  const areas = fd.getAll("areas").map(String).filter((a) => AREAS.includes(a));
  const mobile = phone(g("phone", 20)), whatsapp = phone(g("whatsapp", 20));
  const aadhaar = g("aadhaar", 20).replace(/\D/g, ""), pan = g("pan", 10).toUpperCase();
  if (!name || !subjects || !district || !state || !areas.length || !mobile || !whatsapp
    || !qualification || !EXPERIENCE.includes(experience)) return json(req, { error: "invalid" }, 400);
  if (pincode && !/^[1-9][0-9]{5}$/.test(pincode)) return json(req, { error: "invalid_pincode" }, 400);
  if (!validAadhaar(aadhaar)) return json(req, { error: "invalid_aadhaar" }, 400);
  if (!validPan(pan)) return json(req, { error: "invalid_pan" }, 400);

  const docs: { kind: string; mime: string; data: Buffer }[] = [];
  for (const [kind, allowed] of Object.entries(FILES)) {
    const f = fd.get(kind);
    if (!(f instanceof File) || !f.size) return json(req, { error: "missing_file", field: kind }, 400);
    if (f.size > MAX) return json(req, { error: "file_too_large", field: kind }, 400);
    const data = Buffer.from(await f.arrayBuffer()), type = sniff(data);
    if (!type || !(allowed as readonly string[]).includes(type)) return json(req, { error: "bad_file_type", field: kind }, 400);
    docs.push({ kind, mime: MIME[type], data });
  }

  const p = await db().catch(() => null);
  if (!p) return json(req, { error: "db_error" }, 500);
  const c = await p.getConnection();
  try {
    await c.beginTransaction();
    const [t] = await c.query<ResultSetHeader>("INSERT INTO demo_teachers (name,subjects,qualification,experience,institution,district) VALUES (?,?,?,?,'',?)", [name, subjects, qualification, experience, district]);
    await c.query("INSERT INTO teacher_vault (teacher_id,aadhaar_enc,pan_enc,phone_enc,whatsapp_enc,state,areas,pincode) VALUES (?,?,?,?,?,?,?,?)",
      [t.insertId, seal(aadhaar), seal(pan), seal(mobile), seal(whatsapp), state, areas.join("; ").slice(0, 255), pincode]);
    for (const d of docs) await c.query("INSERT INTO teacher_docs (teacher_id,kind,mime,data_enc) VALUES (?,?,?,?)", [t.insertId, d.kind, d.mime, seal(d.data)]);
    await c.commit();
    const site = siteOf(req), reference = ref(site, "T", t.insertId);
    // The emails carry no identity numbers or files.
    void sendSignUpEmails(site, { kind: "teacher", ref: reference, email: email(fd.get("email")), name, subjects, qualification, experience, district, state, pincode, areas: areas.join("; ") });
    return json(req, { ok: true, ref: reference });
  } catch (e) {
    await c.rollback().catch(() => {});
    console.error("teacher POST", (e as Error).message);
    return json(req, { error: "db_error" }, 500);
  } finally { c.release(); }
}
