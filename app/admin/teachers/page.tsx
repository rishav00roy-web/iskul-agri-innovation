import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { refOf, teachers, siteName, when } from "@/lib/adminData";
import { Badge, Filters, narrow, param } from "../ui";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function Teachers({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const sp = await searchParams, q = param(sp.q), status = param(sp.status, 20), site = param(sp.site, 10);
  const list = narrow(await teachers(), q, status, site, (r) => [r.name, r.subjects, r.district, r.state, r.qualification]);
  return (
    <>
      <h1>Teachers <small className="adm-mut">({list.length})</small></h1>
      <Filters q={q} status={status} site={site} csv="/api/admin/export/?list=teachers" />
      {list.length ? <div className="adm-scroll"><table className="adm-t">
        <thead><tr><th>Name</th><th>Subjects</th><th>Qualification</th><th>Experience</th><th>District, state</th><th>Website</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>{list.map((r) => <tr key={r.id}>
          <td><Link href={`/admin/teachers/${r.id}/`}>{r.name}</Link><br /><small className="adm-mut">{refOf("teacher", r.id)}</small></td>
          <td>{r.subjects}</td><td>{r.qualification}</td><td>{r.experience}</td><td>{r.district}{r.state && `, ${r.state}`}</td>
          <td>{siteName(r.site)}</td><td>{when(r.at)}</td><td><Badge s={r.status} /></td>
        </tr>)}</tbody></table></div> : <p className="adm-mut">No teachers match.</p>}
    </>
  );
}
