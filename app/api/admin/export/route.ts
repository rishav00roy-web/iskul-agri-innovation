import { audit, currentAdmin } from "@/lib/admin";
import { PRIVATE_LABEL, institutions, refOf, siteName, students, teachers, when } from "@/lib/adminData";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Quote for CSV, and stop spreadsheet apps from running a cell as a formula. */
const cell = (v: unknown) => { let s = String(v ?? ""); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
const csv = (rows: unknown[][]) => "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";

/** Every form answer gets its own column, in the order first seen. Aadhaar and consent text are left out. */
function withDetails<T extends { details: [string, string][] }>(list: T[], base: [string, (r: T) => unknown][]) {
  const labels: string[] = [];
  for (const r of list) for (const [k] of r.details) if (!PRIVATE_LABEL.test(k) && !labels.includes(k)) labels.push(k);
  return [[...base.map(([h]) => h), ...labels], ...list.map((r) => [...base.map(([, f]) => f(r)), ...labels.map((l) => r.details.find(([k]) => k === l)?.[1] ?? "")])];
}

/** CSV download of schools, students (optionally of one school) or teachers. No Aadhaar, PAN or documents. */
export async function GET(req: Request) {
  const a = await currentAdmin().catch(() => null);
  if (!a || a.mustChange) return new Response("Please log in at /admin/", { status: 401 });
  const u = new URL(req.url), list = u.searchParams.get("list"), school = (u.searchParams.get("school") ?? "").slice(0, 160);
  let rows: unknown[][], name: string;
  if (list === "schools") {
    rows = withDetails(await institutions(), [["Reference", (r) => refOf("institution", r.id)], ["Name", (r) => r.name], ["Type", (r) => r.type], ["District", (r) => r.district],
      ["Students stated", (r) => r.students], ["Students signed up", (r) => r.signedUp], ["Website", (r) => siteName(r.site)], ["Signed up on", (r) => when(r.at)], ["Status", (r) => r.status], ["Note", (r) => r.note]]);
    name = "schools";
  } else if (list === "students") {
    rows = withDetails(await students(school ? "AND x.institution = ?" : "", school ? [school] : []), [["Reference", (r) => refOf("student", r.id)], ["Name", (r) => r.name],
      ["School", (r) => r.institution], ["Class", (r) => r.cls], ["Website", (r) => siteName(r.site)], ["Signed up on", (r) => when(r.at)], ["Status", (r) => r.status], ["Note", (r) => r.note]]);
    name = school ? `students-${school.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}` : "students";
  } else if (list === "teachers") {
    const t = await teachers();
    rows = [["Reference", "Name", "Subjects", "Qualification", "Experience", "District", "State", "PIN code", "Programmes", "Website", "Signed up on", "Status", "Note"],
      ...t.map((r) => [refOf("teacher", r.id), r.name, r.subjects, r.qualification, r.experience, r.district, r.state, r.pincode, r.areas, siteName(r.site), when(r.at), r.status, r.note])];
    name = "teachers";
  } else return new Response("Not found", { status: 404 });
  await audit(a.email, "Downloaded list", name);
  const day = new Date().toISOString().slice(0, 10);
  return new Response(csv(rows), { headers: { "content-type": "text/csv; charset=utf-8", "cache-control": "no-store, private",
    "content-disposition": `attachment; filename="agrikul-${name}-${day}.csv"` } });
}
