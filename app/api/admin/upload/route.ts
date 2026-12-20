import type { RowDataPacket } from "mysql2/promise";
import { KINDS, audit, currentAdmin, type Kind } from "@/lib/admin";
import { refOf } from "@/lib/adminData";
import { db } from "@/lib/db";
import { MIME, sniff } from "@/lib/http";
import { seal } from "@/lib/vault";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Document types an admin can add to a sign-up, for example an Aadhaar card brought in on paper. */
const ADD_FIELDS = ["aadhaarfront", "aadhaarback", "photo", "schoolid", "regcert", "localcert", "certificate", "other"];
const MAX = 10 * 1024 * 1024;
const TABLE: Record<Kind, string> = { institution: "demo_institutions", student: "demo_students", teacher: "demo_teachers" };
const PAGE: Record<Kind, string> = { institution: "schools", student: "students", teacher: "teachers" };

/** Adds an uploaded document to an existing sign-up, encrypted like the ones sent with the form. */
export async function POST(req: Request) {
  const a = await currentAdmin().catch(() => null);
  if (!a || a.mustChange) return new Response("Please log in at /admin/", { status: 401 });
  // Only forms on this site may post here.
  const origin = req.headers.get("origin"), host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return new Response("Forbidden", { status: 403 });
  const fd = await req.formData().catch(() => null);
  const kind = String(fd?.get("kind") ?? "") as Kind, id = Number(fd?.get("id")), field = String(fd?.get("field") ?? "");
  if (!fd || !KINDS.includes(kind) || !Number.isInteger(id) || id < 1) return new Response("Bad request", { status: 400 });
  // A relative address, so the browser stays on the host it is using (behind the proxy, req.url may name another one).
  const back = (e: string) => new Response(null, { status: 303, headers: { location: `/admin/${PAGE[kind]}/${id}/?${e}` } });
  if (!ADD_FIELDS.includes(field)) return back("doc=type");
  const f = fd.get("file");
  if (!(f instanceof File) || !f.size) return back("doc=missing");
  if (f.size > MAX) return back("doc=large");
  const data = Buffer.from(await f.arrayBuffer()), type = sniff(data);
  if (!type) return back("doc=type");
  const p = await db();
  const [found] = await p.query<RowDataPacket[]>(`SELECT id FROM ${TABLE[kind]} WHERE id = ? AND is_demo = 0`, [id]);
  if (!found.length) return new Response("Not found", { status: 404 });
  if (kind === "teacher") await p.query("INSERT INTO teacher_docs (teacher_id,kind,mime,data_enc) VALUES (?,?,?,?)", [id, field, MIME[type], seal(data)]);
  else await p.query("INSERT INTO signup_docs (kind,signup_id,field,mime,data_enc) VALUES (?,?,?,?,?)", [kind, id, field, MIME[type], seal(data)]);
  await audit(a.email, "Added document", `${refOf(kind, id)} ${field}`);
  return back("doc=added");
}
