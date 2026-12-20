import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { answer, institutions, refOf, students, siteName, when } from "@/lib/adminData";
import { Badge, Filters, narrow, param } from "../ui";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function Students({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const sp = await searchParams, q = param(sp.q), status = param(sp.status, 20), site = param(sp.site, 10), school = param(sp.school, 160);
  const [all, schools] = await Promise.all([students(school ? "AND x.institution = ?" : "", school ? [school] : []), institutions()]);
  const list = narrow(all, q, status, site, (r) => [r.name, r.institution, r.cls, answer(r.details, "Parent or guardian name"), answer(r.details, "Parent or guardian phone")]);
  const csv = `/api/admin/export/?list=students${school ? `&school=${encodeURIComponent(school)}` : ""}`;
  return (
    <>
      <h1>Students <small className="adm-mut">({list.length})</small></h1>
      <Filters q={q} status={status} site={site} csv={csv} extra={
        <select name="school" defaultValue={school} aria-label="School"><option value="">All schools</option>{schools.map((s) => <option key={s.id}>{s.name}</option>)}</select>} />
      {list.length ? <div className="adm-scroll"><table className="adm-t">
        <thead><tr><th>Name</th><th>School</th><th>Class</th><th>Parent or guardian</th><th>Website</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>{list.map((r) => <tr key={r.id}>
          <td><Link href={`/admin/students/${r.id}/`}>{r.name}</Link><br /><small className="adm-mut">{refOf("student", r.id)}</small></td>
          <td>{r.institution}</td><td>{r.cls}</td>
          <td>{answer(r.details, "Parent or guardian name")}<br /><small>{answer(r.details, "Parent or guardian phone")}</small></td>
          <td>{siteName(r.site)}</td><td>{when(r.at)}</td><td><Badge s={r.status} /></td>
        </tr>)}</tbody></table></div> : <p className="adm-mut">No students match.</p>}
    </>
  );
}
