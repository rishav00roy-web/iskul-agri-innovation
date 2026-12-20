import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { docs, institutions, refOf, students, siteName, when } from "@/lib/adminData";
import { AddDoc, Answers, Back, Badge, Docs, Saved, StatusForm } from "../../ui";

export default async function Student({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; doc?: string }> }) {
  await requireAdmin();
  const id = Number((await params).id), sp = await searchParams;
  if (!Number.isInteger(id) || id < 1) notFound();
  const [r] = await students("AND x.id = ?", [id]);
  if (!r) notFound();
  const [files, [school]] = await Promise.all([docs("student", id), institutions("AND x.name = ?", [r.institution])]);
  return (
    <>
      <Back href={`/admin/students/?school=${encodeURIComponent(r.institution)}`} label={`Students of ${r.institution}`} />
      <h1>{r.name} <Badge s={r.status} /></h1>
      <p className="adm-mut">{refOf("student", r.id)} · {school ? <Link href={`/admin/schools/${school.id}/`}>{r.institution}</Link> : r.institution} · {r.cls} · {siteName(r.site)} · signed up {when(r.at)}
        {r.aadhaar_last4 && <> · Aadhaar XXXX XXXX {r.aadhaar_last4}</>}</p>
      <Saved on={!!sp.saved} />
      <div className="adm-cols">
        <section><h2>Form answers</h2><Answers rows={r.details} /></section>
        <section><h2>Status</h2><StatusForm kind="student" id={r.id} st={r} back={`/admin/students/${r.id}/`} />
          <h2>Documents</h2><Docs kind="student" docs={files} /><h2>Add a document</h2><AddDoc kind="student" id={r.id} msg={sp.doc} /></section>
      </div>
    </>
  );
}
