import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { answer, institutions, refOf, siteName, when } from "@/lib/adminData";
import { Badge, Filters, narrow, param } from "../ui";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function Schools({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const sp = await searchParams, q = param(sp.q), status = param(sp.status, 20), site = param(sp.site, 10);
  const list = narrow(await institutions(), q, status, site, (r) => [r.name, r.district, answer(r.details, "State"), answer(r.details, "Head of institution")]);
  return (
    <>
      <h1>Schools <small className="adm-mut">({list.length})</small></h1>
      <Filters q={q} status={status} site={site} csv={`/api/admin/export/?list=schools`} />
      {list.length ? <div className="adm-scroll"><table className="adm-t">
        <thead><tr><th>Name</th><th>Type</th><th>District</th><th>Head and contact</th><th className="num">Stated</th><th className="num">Signed up</th><th>Website</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>{list.map((r) => <tr key={r.id}>
          <td><Link href={`/admin/schools/${r.id}/`}>{r.name}</Link><br /><small className="adm-mut">{refOf("institution", r.id)}</small></td>
          <td>{r.type}</td><td>{r.district}</td>
          <td>{answer(r.details, "Head of institution")}<br /><small>{answer(r.details, "Contact number")}</small></td>
          <td className="num">{r.students}</td><td className="num"><Link href={`/admin/students/?school=${encodeURIComponent(r.name)}`}>{r.signedUp}</Link></td>
          <td>{siteName(r.site)}</td><td>{when(r.at)}</td><td><Badge s={r.status} /></td>
        </tr>)}</tbody></table></div> : <p className="adm-mut">No schools match.</p>}
    </>
  );
}
