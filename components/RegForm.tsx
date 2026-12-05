"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";

/** Today as YYYY-MM-DD in the visitor's own time zone. */
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
import { DemoBadge } from "@/components/ui";

export type Field =
  | { kind: "text" | "email" | "tel" | "date" | "number"; name: string; label: string; required?: boolean; requiredIf?: [string, string]; full?: boolean; hint?: string }
  | { kind: "select"; name: string; label: string; options: string[]; required?: boolean; full?: boolean }
  | { kind: "textarea"; name: string; label: string; required?: boolean; full?: boolean }
  | { kind: "checks"; name: string; label: string; options: string[] }
  | { kind: "file"; name: string; label: string; hint?: string; required?: boolean }
  | { kind: "consent"; name: string; label: string };

/** Front-end only registration form: validates in the browser, shows a thank-you state, sends and stores nothing. */
export default function RegForm({ title, fields, thanks }: { title: string; fields: Field[]; thanks: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const sumRef = useRef<HTMLDivElement>(null);
  const [tried, setTried] = useState(0);
  useEffect(() => { if (tried) sumRef.current?.focus(); }, [tried]);
  const [maxDate, setMaxDate] = useState<string | undefined>(undefined);
  useEffect(() => { setMaxDate(today()); }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    for (const f of fields) {
      const v = f.kind === "checks" ? fd.getAll(f.name).length : f.kind === "file" ? (fd.get(f.name) as File | null)?.name : String(fd.get(f.name) ?? "").trim();
      if (f.kind === "consent") { if (!fd.get(f.name)) errs[f.name] = "Please tick this box to continue."; continue; }
      const need = ("required" in f && f.required) || ("requiredIf" in f && f.requiredIf && String(fd.get(f.requiredIf[0]) ?? "") === f.requiredIf[1]);
      if (need && !v) { errs[f.name] = "This field is required."; continue; }
      if (!v) continue;
      if (f.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v))) errs[f.name] = "Enter a valid email address.";
      if (f.kind === "tel") { const d = String(v).replace(/\D/g, ""); if (!/^[+]?[0-9\s-]+$/.test(String(v)) || d.length < 10 || d.length > 12) errs[f.name] = "Enter a valid phone number with 10 to 12 digits."; }
      if (f.kind === "date" && String(v) > today()) errs[f.name] = "The date cannot be in the future.";
      if (f.kind === "number" && Number(v) < 0) errs[f.name] = "Enter a number that is zero or more.";
    }
    // If the form asks both date of birth and an age group, they must agree, so a minor cannot skip guardian consent.
    const dob = String(fd.get("dob") ?? ""), age = String(fd.get("age") ?? "");
    if (dob && age && !errs.dob && !errs.age) {
      const t = today(), adult = Number(t.slice(0, 4)) - Number(dob.slice(0, 4)) - (t.slice(5) < dob.slice(5) ? 1 : 0) >= 18;
      if (adult !== (age === "18 or older")) errs.age = "This does not match the date of birth.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) { setTried((n) => n + 1); return; }
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (done) {
    return (
      <div className="thanks" role="status">
        <p><DemoBadge text="Demo preview" /></p>
        <h2>Thank you</h2>
        <p>{thanks}</p>
        <p className="small">This is a demonstration. Nothing was sent, saved or stored, and no one has received your details.</p>
        <button className="btn dark" onClick={() => setDone(false)}>Fill the form again</button>
      </div>
    );
  }

  const eid = (n: string) => `e_${n}`;
  return (
    <form className="form wide" onSubmit={submit} noValidate aria-label={title}>
      {Object.keys(errors).length > 0 && (
        <div className="errsum full" role="alert" tabIndex={-1} ref={sumRef} aria-labelledby="errsum_t">
          <h2 id="errsum_t">There is a problem</h2>
          <ul>{fields.filter((f) => errors[f.name]).map((f) => (
            <li key={f.name}><a href={`#f_${f.name}`} onClick={(ev) => { ev.preventDefault(); document.getElementById(`f_${f.name}`)?.focus(); }}>{f.kind === "consent" ? "Consent" : f.label.replace(/\s*\(.*\)$/, "")}: {errors[f.name]}</a></li>
          ))}</ul>
        </div>
      )}
      {fields.map((f) => {
        const err = errors[f.name];
        const hasHint = "hint" in f && !!f.hint;
        const desc = [hasHint ? `h_${f.name}` : "", err ? eid(f.name) : ""].filter(Boolean).join(" ") || undefined;
        const req = ("required" in f && f.required) || ("requiredIf" in f && !!f.requiredIf);
        const aria = { "aria-invalid": err ? true : undefined, "aria-describedby": desc, "aria-required": req ? true : undefined } as const;
        const em = err && <p className="err" id={eid(f.name)} >{err}</p>;
        const full = ("full" in f && f.full) ? " full" : "";
        switch (f.kind) {
          case "select":
            return <label key={f.name} className={full.trim()}>{f.label}{f.required && " *"}
              <select name={f.name} id={`f_${f.name}`} defaultValue="" {...aria}><option value="" disabled>Select</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>{em}</label>;
          case "textarea":
            return <label key={f.name} className="full">{f.label}{f.required && " *"}<textarea name={f.name} id={`f_${f.name}`} rows={3} {...aria} />{em}</label>;
          case "checks":
            return <fieldset key={f.name}><legend>{f.label}</legend><div className="opts">{f.options.map((o, k) => <label key={o}><input type="checkbox" name={f.name} id={k === 0 ? `f_${f.name}` : undefined} value={o} />{o}</label>)}</div></fieldset>;
          case "file":
            return <label key={f.name} className="full">{f.label}{f.required && " *"}<input type="file" name={f.name} id={`f_${f.name}`} {...aria} aria-describedby={[`h_${f.name}`, err ? eid(f.name) : ""].filter(Boolean).join(" ")} />
              <span className="small" id={`h_${f.name}`}>{f.hint ?? "Demo only: the file is not uploaded."}</span>{em}</label>;
          case "consent":
            return <div key={f.name} className="full"><label className="check"><input type="checkbox" name={f.name} id={`f_${f.name}`} {...aria} /><span>{f.label}</span></label>{em}</div>;
          default:
            return <label key={f.name} className={full.trim()}>{f.label}{f.required && " *"}
              <input type={f.kind} name={f.name} id={`f_${f.name}`} {...aria} {...(f.kind === "email" ? { autoComplete: "email" } : f.kind === "tel" ? { autoComplete: "tel" } : {})} {...(f.kind === "number" ? { min: 0 } : {})} {...(f.kind === "date" && maxDate ? { max: maxDate } : {})} />
              {f.hint && <span className="small" id={`h_${f.name}`}>{f.hint}</span>}{em}</label>;
        }
      })}
      <div className="full">
        <button className="btn green" type="submit">Submit (demo)</button>
        <p className="small">Fields marked * are required. This form runs in your browser only and sends nothing.</p>
      </div>
    </form>
  );
}
