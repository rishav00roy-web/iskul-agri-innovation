import Link from "next/link";
import { notFound } from "next/navigation";
import { audit, requireAdmin } from "@/lib/admin";
import { docs, refOf, teacherIdentity, teachers, siteName, when } from "@/lib/adminData";
import { AddDoc, Answers, Back, Badge, Docs, Saved, StatusForm } from "../../ui";

const mask = (v: string) => v.length > 4 ? `${"X".repeat(v.length - 4)}${v.slice(-4)}` : v;

export default async function Teacher({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; show?: string; doc?: string }> }) {
  const a = await requireAdmin();
  const id = Number((await params).id), sp = await searchParams;
  if (!Number.isInteger(id) || id < 1) notFound();
  const [r] = await teachers("AND x.id = ?", [id]);
  if (!r) notFound();
  const show = sp.show === "1";
  const [files, ident] = await Promise.all([docs("teacher", id), teacherIdentity(id)]);
  if (show && ident) await audit(a.email, "Showed identity numbers", refOf("teacher", id));
  const v = (s: string) => (show ? s : mask(s));
  const rows: [string, string][] = [["Subjects", r.subjects], ["Qualification", r.qualification], ["Experience", r.experience],
    ["District", r.district], ["State", r.state], ["PIN code", r.pincode], ["Programmes", r.areas]];
  if (ident) rows.push(["Phone", v(ident.phone)], ["WhatsApp", v(ident.whatsapp)], ["Aadhaar", v(ident.aadhaar)], ["PAN", v(ident.pan)]);
  return (
    <>
      <Back href="/admin/teachers/" label="All teachers" />
      <h1>{r.name} <Badge s={r.status} /></h1>
      <p className="adm-mut">{refOf("teacher", r.id)} · {siteName(r.site)} · signed up {when(r.at)}</p>
      <Saved on={!!sp.saved} />
      <div className="adm-cols">
        <section><h2>Details</h2><Answers rows={rows.filter(([, x]) => x)} />
          {ident && (show ? <Link href={`/admin/teachers/${r.id}/`}>Hide numbers</Link> : <Link href={`/admin/teachers/${r.id}/?show=1`}>Show phone, Aadhaar and PAN</Link>)}</section>
        <section><h2>Status</h2><StatusForm kind="teacher" id={r.id} st={r} back={`/admin/teachers/${r.id}/`} />
          <h2>Documents</h2><Docs kind="teacher" docs={files} /><h2>Add a document</h2><AddDoc kind="teacher" id={r.id} msg={sp.doc} /></section>
      </div>
    </>
  );
}
