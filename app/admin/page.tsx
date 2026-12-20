import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { counts, institutions, recentLog, refOf, siteName, students, teachers, when } from "@/lib/adminData";
import { Badge } from "./ui";

export default async function Overview({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  await requireAdmin();
  const { ok } = await searchParams;
  const [c, inst, stu, tea, log] = await Promise.all([counts(), institutions(), students(), teachers(), recentLog()]);
  const latest = [
    ...inst.map((r) => ({ at: r.at, kind: "School", name: r.name, sub: r.district, site: r.site, href: `/admin/schools/${r.id}/`, status: r.status })),
    ...stu.map((r) => ({ at: r.at, kind: "Student", name: r.name, sub: r.institution, site: r.site, href: `/admin/students/${r.id}/`, status: r.status })),
    ...tea.map((r) => ({ at: r.at, kind: "Teacher", name: r.name, sub: r.district, site: r.site, href: `/admin/teachers/${r.id}/`, status: r.status })),
  ].sort((a, b) => +new Date(b.at) - +new Date(a.at)).slice(0, 10);
  const tiles = [["Schools", c.institution, "/admin/schools/"], ["Students", c.student, "/admin/students/"], ["Teachers", c.teacher, "/admin/teachers/"]] as const;
  return (
    <>
      <h1>Overview</h1>
      {ok === "password" && <p className="adm-ok" role="status">Your new password is saved.</p>}
      <div className="adm-tiles">{tiles.map(([l, n, h]) => (
        <Link key={l} href={h} className="adm-tile"><span>{l}</span><strong>{n?.total ?? 0}</strong><small>{n?.today ?? 0} today · {n?.week ?? 0} in the last 7 days</small></Link>
      ))}</div>

      <h2>Students per school</h2>
      {inst.length ? <table className="adm-t"><thead><tr><th>School</th><th>District</th><th className="num">Stated</th><th className="num">Signed up</th></tr></thead>
        <tbody>{inst.map((r) => <tr key={r.id}><td><Link href={`/admin/students/?school=${encodeURIComponent(r.name)}`}>{r.name}</Link></td><td>{r.district}</td><td className="num">{r.students}</td><td className="num">{r.signedUp}</td></tr>)}</tbody></table>
        : <p className="adm-mut">No schools yet.</p>}

      <h2>Latest sign-ups</h2>
      {latest.length ? <table className="adm-t"><thead><tr><th>When</th><th>Type</th><th>Name</th><th>Status</th></tr></thead>
        <tbody>{latest.map((r) => <tr key={r.href}><td>{when(r.at)}</td><td>{r.kind}<br /><small className="adm-mut">{siteName(r.site)}</small></td><td><Link href={r.href}>{r.name}</Link><br /><small className="adm-mut">{r.sub}</small></td><td><Badge s={r.status} /></td></tr>)}</tbody></table>
        : <p className="adm-mut">No sign-ups yet.</p>}

      <h2>Recent activity</h2>
      {log.length ? <table className="adm-t"><thead><tr><th>When</th><th>Who</th><th>What</th><th>IP</th></tr></thead>
        <tbody>{log.map((r, i) => <tr key={i}><td>{when(r.at)}</td><td>{r.admin_email}</td><td>{r.action}{r.target && `: ${r.target}`}</td><td>{r.ip}</td></tr>)}</tbody></table>
        : <p className="adm-mut">Nothing yet.</p>}
      <p className="adm-mut">Reference numbers in the emails end with the same digits as here, for example {refOf("student", 12)}.</p>
    </>
  );
}
