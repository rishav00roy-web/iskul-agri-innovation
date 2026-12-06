"use client";
import { useEffect, useState } from "react";
import { store, type DemoInstitution, type DemoStudent } from "@/lib/demo";

/** Live demo data from the storage layer: the seeded records plus new sign-ups. */
function useDemo() {
  const [d, setD] = useState<{ inst: DemoInstitution[]; stu: DemoStudent[] } | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    const load = () => Promise.all([store.institutions(), store.students()]).then(([inst, stu]) => { setD({ inst, stu }); setErr(false); }).catch(() => setErr(true));
    load();
    window.addEventListener("demo-signup", load);
    return () => window.removeEventListener("demo-signup", load);
  }, []);
  return err ? "error" as const : d;
}

const Tag = ({ demo }: { demo?: true }) => <span className={`pill${demo ? "" : " blue"}`}>{demo ? "Demo" : "New sign-up"}</span>;

export function DemoInstitutions() {
  const d = useDemo();
  if (d === "error") return <p className="small">The demo list could not be loaded right now.</p>;
  if (!d) return <p className="small">Loading…</p>;
  return (
    <div className="tblw" tabIndex={0} role="region" aria-label="Signed-up institutions"><table className="tbl">
      <thead><tr><th scope="col">Institution</th><th scope="col">Type</th><th scope="col">District</th><th scope="col">Students</th><th scope="col">Source</th></tr></thead>
      <tbody>{d.inst.map((i) => <tr key={i.name + (i.at ?? "")}><td>{i.name}</td><td>{i.type}</td><td>{i.district}</td><td>{i.students}</td><td><Tag demo={i.demo} /></td></tr>)}</tbody>
    </table></div>
  );
}

export function DemoStudents({ institution }: { institution?: string }) {
  const d = useDemo();
  if (d === "error") return <p className="small">The demo list could not be loaded right now.</p>;
  if (!d) return <p className="small">Loading…</p>;
  const rows = institution ? d.stu.filter((s) => s.institution === institution) : d.stu;
  return (
    <div className="tblw" tabIndex={0} role="region" aria-label="Signed-up students"><table className="tbl">
      <thead><tr><th scope="col">Student</th><th scope="col">Institution</th><th scope="col">Class or year</th><th scope="col">Programme</th><th scope="col">Aadhaar</th><th scope="col">Source</th></tr></thead>
      <tbody>{rows.map((s) => <tr key={s.name + (s.at ?? "")}><td>{s.name}</td><td>{s.institution}</td><td>{s.cls}</td><td>{s.programme}</td><td>{s.aadhaar || "—"}</td><td><Tag demo={s.demo} /></td></tr>)}</tbody>
    </table></div>
  );
}

/** The newest student sign-up in this browser, or the first demo student. */
export function LatestStudent() {
  const d = useDemo();
  if (d === "error") return <p className="small">The demo list could not be loaded right now.</p>;
  if (!d) return <p className="small">Loading…</p>;
  const s = d.stu[d.stu.length - 1];
  return <p><b>{s.name}</b>, {s.cls}, {s.institution}. Programme: {s.programme}. <Tag demo={s.demo} /></p>;
}
