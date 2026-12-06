/**
 * Demo sign-ups. The seeded records below are fictional; the server copies them into the
 * database the first time it starts. New sign-ups are saved through the storage layer below.
 */
export type DemoInstitution = { name: string; type: "School" | "College" | "University"; district: string; students: number; demo?: true; at?: string; email?: string };
export type DemoStudent = { name: string; institution: string; type: string; cls: string; programme: string; age: string; aadhaar: string; demo?: true; at?: string; email?: string };

export const DEMO_INSTITUTIONS: DemoInstitution[] = [
  { name: "Brahmaputra Valley Higher Secondary School (Demo)", type: "School", district: "Kamrup Metro", students: 640, demo: true },
  { name: "Majuli Riverside Public School (Demo)", type: "School", district: "Majuli", students: 410, demo: true },
  { name: "Kaziranga College of Science (Demo)", type: "College", district: "Golaghat", students: 1200, demo: true },
  { name: "Assam Green Valley University (Demo)", type: "University", district: "Jorhat", students: 5400, demo: true },
  { name: "Tezpur Hills Senior Secondary School (Demo)", type: "School", district: "Sonitpur", students: 520, demo: true },
  { name: "Dibrugarh Tea Garden Model School (Demo)", type: "School", district: "Dibrugarh", students: 380, demo: true },
  { name: "Barak Valley College of Agriculture (Demo)", type: "College", district: "Cachar", students: 950, demo: true },
  { name: "Nagaon Women's College (Demo)", type: "College", district: "Nagaon", students: 1100, demo: true },
  { name: "Northeast Rural University (Demo)", type: "University", district: "Kamrup", students: 4200, demo: true },
  { name: "Kokrajhar Open University (Demo)", type: "University", district: "Kokrajhar", students: 3100, demo: true },
];

export const DEMO_STUDENTS: DemoStudent[] = [
  { name: "Ananya Das", institution: DEMO_INSTITUTIONS[0].name, type: "School", cls: "Class 9", programme: "Organic and Natural Farming", age: "Under 18", aadhaar: "XXXX XXXX 4821", demo: true },
  { name: "Rahul Bora", institution: DEMO_INSTITUTIONS[1].name, type: "School", cls: "Class 11", programme: "Fishery Farming", age: "Under 18", aadhaar: "XXXX XXXX 1934", demo: true },
  { name: "Priya Gogoi", institution: DEMO_INSTITUTIONS[2].name, type: "College", cls: "BSc, Year 2", programme: "Livestock Farming", age: "18 or older", aadhaar: "XXXX XXXX 7710", demo: true },
  { name: "Bikash Saikia", institution: DEMO_INSTITUTIONS[3].name, type: "University", cls: "MSc Agriculture, Year 1", programme: "Organic and Natural Farming", age: "18 or older", aadhaar: "XXXX XXXX 3056", demo: true },
];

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
  async add(kind: Kind, rec: DemoInstitution | DemoStudent): Promise<string> {
    const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, rec }) });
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
