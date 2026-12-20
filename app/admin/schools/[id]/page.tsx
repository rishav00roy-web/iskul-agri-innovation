import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { docs, institutions, refOf, students, siteName, when } from "@/lib/adminData";
import { AddDoc, Answers, Back, Badge, Docs, Saved, StatusForm } from "../../ui";

export default async function School({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; doc?: string }> }) {
  await requireAdmin();
  const id = Number((await params).id), sp = await searchParams;
  if (!Number.isInteger(id) || id < 1) notFound();
  const [r] = await institutions("AND x.id = ?", [id]);
  if (!r) notFound();
  const [files, kids] = await Promise.all([docs("institution", id), students("AND x.institution = ?", [r.name])]);
  return (
    <>
      <Back href="/admin/schools/" label="All schools" />
      <h1>{r.name} <Badge s={r.status} /></h1>
      <p className="adm-mut">{refOf("institution", r.id)} · {r.type} · {r.district} · {siteName(r.site)} · signed up {when(r.at)}</p>
      <Saved on={!!sp.saved} />
      <div className="adm-cols">
        <section><h2>Form answers</h2><Answers rows={r.details} /></section>
        <section><h2>Status</h2><StatusForm kind="institution" id={r.id} st={r} back={`/admin/schools/${r.id}/`} />
          <h2>Documents</h2><Docs kind="institution" docs={files} /><h2>Add a document</h2><AddDoc kind="institution" id={r.id} msg={sp.doc} /></section>
      </div>
      <h2>Students from this school ({kids.length} of {r.students} stated)</h2>
      {kids.length ? <table className="adm-t"><thead><tr><th>Name</th><th>Class</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>{kids.map((k) => <tr key={k.id}><td><Link href={`/admin/students/${k.id}/`}>{k.name}</Link></td><td>{k.cls}</td><td>{when(k.at)}</td><td><Badge s={k.status} /></td></tr>)}</tbody></table>
        : <p className="adm-mut">No students yet.</p>}
      <p><a className="adm-btn2" href={`/api/admin/export/?list=students&school=${encodeURIComponent(r.name)}`}>Download this school&apos;s students (CSV)</a></p>
    </>
  );
}
