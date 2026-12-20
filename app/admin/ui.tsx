import Link from "next/link";
import { STATUSES, type Kind } from "@/lib/admin";
import type { Doc, Status } from "@/lib/adminData";
import { when } from "@/lib/adminData";
import { setStatus } from "./actions";

export const Badge = ({ s }: { s: string }) => <span className={`adm-badge adm-${s.toLowerCase().replace(/\W+/g, "-")}`}>{s}</span>;

/** Every answer from the form, as label and value. */
export function Answers({ rows }: { rows: [string, string][] }) {
  if (!rows.length) return <p className="adm-mut">No other answers were saved for this sign-up.</p>;
  return <dl className="adm-dl">{rows.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

const NAMES: Record<string, string> = {
  photo: "Photo", regcert: "Registration certificate", localcert: "Local authority certificate", schoolid: "School ID",
  aadhaarcopy: "Aadhaar copy", aadhaarfront: "Aadhaar (front)", aadhaarback: "Aadhaar (back)", pancard: "PAN card", certificate: "Certificate", other: "Other document",
};
/** Uploads: photos are shown, every file can be opened or downloaded. Each view is logged. */
export function Docs({ kind, docs }: { kind: Kind; docs: Doc[] }) {
  if (!docs.length) return <p className="adm-mut">No documents were uploaded.</p>;
  return <ul className="adm-docs">{docs.map((d) => {
    const src = `/api/admin/doc/?k=${kind}&id=${d.id}`;
    return <li key={d.id}>
      {d.field === "photo" && d.mime.startsWith("image/") ? <a href={src} target="_blank" rel="noopener"><img src={src} alt={NAMES[d.field] ?? d.field} /></a> : <span className="adm-file">{d.mime === "application/pdf" ? "PDF" : "Image"}</span>}
      <span>{NAMES[d.field] ?? d.field}</span>
      <span><a href={src} target="_blank" rel="noopener">Open</a> · <a href={`${src}&dl=1`}>Download</a></span>
    </li>;
  })}</ul>;
}

export function StatusForm({ kind, id, st, back }: { kind: Kind; id: number; st: Status; back: string }) {
  return (
    <form action={setStatus} className="adm-status">
      <input type="hidden" name="kind" value={kind} /><input type="hidden" name="id" value={id} /><input type="hidden" name="back" value={back} />
      <label>Status<select name="status" defaultValue={st.status}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label>Private note<textarea name="note" rows={2} maxLength={500} defaultValue={st.note} placeholder="For example: called the guardian, documents are fine" /></label>
      <button type="submit">Save</button>
      {st.updated_by && <p className="adm-mut">Last changed by {st.updated_by}, {when(st.updated_at)}</p>}
    </form>
  );
}

/** Search box and optional filters for a list page. */
export function Filters({ q, status, site, extra, csv }: { q: string; status: string; site: string; extra?: React.ReactNode; csv: string }) {
  return (
    <form className="adm-filters" method="get">
      <input type="search" name="q" defaultValue={q} placeholder="Search" aria-label="Search" />
      {extra}
      <select name="site" defaultValue={site} aria-label="Website"><option value="">Both websites</option><option value="main">ISKUL INDIA</option><option value="agri">AGRIKUL</option></select>
      <select name="status" defaultValue={status} aria-label="Status"><option value="">Any status</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      <button type="submit">Show</button>
      <a className="adm-btn2" href={csv}>Download CSV</a>
    </form>
  );
}

export const Back = ({ href, label }: { href: string; label: string }) => <p><Link href={href}>← {label}</Link></p>;
export const Saved = ({ on }: { on: boolean }) => on ? <p className="adm-ok" role="status">Saved.</p> : null;

/** Narrows a list by a search word (any of the given fields) and a status. */
export function narrow<T extends { status: string; site: string }>(list: T[], q: string, status: string, site: string, fields: (r: T) => string[]) {
  const w = q.toLowerCase();
  return list.filter((r) => (!status || r.status === status) && (!site || r.site === site) && (!w || fields(r).some((f) => f.toLowerCase().includes(w))));
}
export const param = (v: string | string[] | undefined, max = 100) => (Array.isArray(v) ? v[0] : v ?? "").slice(0, max);

const DOC_MSG: Record<string, [string, string]> = {
  added: ["adm-ok", "Document added."],
  missing: ["adm-err", "Choose a file to upload."],
  large: ["adm-err", "The file is larger than 10 MB. Please use a smaller photo or scan."],
  type: ["adm-err", "Only JPG, PNG or PDF files can be added."],
};
/** Adds a document to this sign-up, for example an Aadhaar card that was not uploaded with the form. */
export function AddDoc({ kind, id, msg }: { kind: Kind; id: number; msg?: string }) {
  const m = msg ? DOC_MSG[msg] : undefined;
  return (
    <form action="/api/admin/upload/" method="post" encType="multipart/form-data" className="adm-status adm-add">
      {m && <p className={m[0]} role={m[0] === "adm-err" ? "alert" : "status"}>{m[1]}</p>}
      <input type="hidden" name="kind" value={kind} /><input type="hidden" name="id" value={id} />
      <label>Document<select name="field" defaultValue="aadhaarfront">
        {["aadhaarfront", "aadhaarback", "photo", "schoolid", "regcert", "localcert", "certificate", "other"].map((f) => <option key={f} value={f}>{NAMES[f]}</option>)}
      </select></label>
      <label>File (JPG, PNG or PDF, up to 10 MB)<input type="file" name="file" accept="image/jpeg,image/png,application/pdf" required /></label>
      <button type="submit">Add document</button>
    </form>
  );
}
