/**
 * Sign-ups (institutions and students), saved through the storage layer below.
 */
export type DemoInstitution = { name: string; type: "School" | "College" | "University"; district: string; students: number; demo?: true; at?: string; email?: string };
export type DemoStudent = { name: string; institution: string; type: string; cls: string; programme: string; age: string; aadhaar: string; demo?: true; at?: string; email?: string };

/**
 * Storage layer. Pages call only these functions, so the backend can change without touching them.
 * Today it is the AGRIKUL server's /api/demo route, backed by MySQL on Hostinger.
 */
type Kind = "institution" | "student";
/** Where the API lives. The main site sets NEXT_PUBLIC_DEMO_API to the AGRIKUL address. */
const API = `${process.env.NEXT_PUBLIC_DEMO_API ?? ""}/api/demo/`;
let cache: Promise<{ institutions: DemoInstitution[]; students: DemoStudent[] }> | null = null;
const load = () => (cache ??= fetch(API, { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).catch((e) => { cache = null; throw e; }));

export const store = {
  async institutions(): Promise<DemoInstitution[]> { return (await load()).institutions; },
  async students(): Promise<DemoStudent[]> { return (await load()).students; },
  /** Returns the reference number. Throws with the server's error code (for example "exists") when the sign-up is not saved. `email` is used only to send the confirmation. */
  /** `full`: every other answer and the uploads (AGRIKUL's own forms). Sent as a multipart form; without it, plain JSON. */
  async add(kind: Kind, rec: DemoInstitution | DemoStudent, full?: { details: [string, string][]; files: [string, File][] }): Promise<string> {
    let init: RequestInit = { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, rec }) };
    if (full) {
      const fd = new FormData();
      fd.set("kind", kind); fd.set("rec", JSON.stringify(rec)); fd.set("details", JSON.stringify(full.details));
      for (const [k, f] of full.files) fd.set(k, f);
      init = { method: "POST", body: fd };
    }
    const r = await fetch(API, init);
    if (!r.ok) throw new Error((await r.json().catch(() => ({})))?.error ?? String(r.status));
    cache = null;
    window.dispatchEvent(new Event("demo-signup"));
    return (await r.json().catch(() => ({})))?.ref ?? "";
  },
};

/** Institution names grouped by type, for the student form's picker. */
export const institutionsByType = (list: DemoInstitution[]) =>
  list.reduce<Record<string, string[]>>((m, i) => { (m[i.type] ??= []).push(i.name); return m; }, {});

/** Only the last 4 digits of an Aadhaar number ever leave the browser. */
export const maskAadhaar = (v: string) => { const d = v.replace(/\D/g, ""); return d.length >= 4 ? `XXXX XXXX ${d.slice(-4)}` : ""; };
