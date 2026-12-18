"use client";
import Link from "next/link";
import Combo from "./Combo";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { institutionsByType, maskAadhaar, store, type DemoInstitution } from "@/lib/demo";

/** Today as YYYY-MM-DD in the visitor's own time zone. */
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

/**
 * Phone photos are often larger than the 5 MB limit. A JPG or PNG over 1 MB is redrawn at most
 * 2000 px on its longest side as a JPG, so it uploads quickly and stays under the limit.
 * If anything fails, the original file is kept and the size check below explains the problem.
 */
async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png)$/.test(file.type) || file.size <= 1048576) return file;
  try {
    const img = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
    const ctx = c.getContext("2d");
    if (!ctx) return file;
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    for (const q of [0.85, 0.7, 0.5]) {
      const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", q));
      if (blob && blob.size <= 4 * 1048576) return new File([blob], file.name.replace(/\.[^.]*$/, "") + ".jpg", { type: "image/jpeg" });
    }
  } catch { /* keep the original */ }
  return file;
}

/** Choosing this entry in a combo field reveals a box to type the name. */
export const OTHER = "Other (type the name)";

export type Field =
  | { kind: "text" | "email" | "tel" | "date" | "number" | "aadhaar"; name: string; label: string; required?: boolean; requiredIf?: [string, string]; full?: boolean; hint?: string }
  | { kind: "select"; name: string; label: string; options: string[]; required?: boolean; full?: boolean; showIf?: [string, string[]] }
  /** `by`: the list depends on another field's value (for example institution type). A type with no list asks for the name in a text box. */
  | { kind: "combo"; name: string; label: string; options: string[]; required?: boolean; full?: boolean; other: string; hint?: string; by?: { field: string; lists: Record<string, string[]>; prompt: string }; showIf?: [string, string[]]; noOther?: boolean }
  | { kind: "textarea"; name: string; label: string; required?: boolean; full?: boolean }
  | { kind: "checks"; name: string; label: string; options: string[] }
  | { kind: "file"; name: string; label: string; hint?: string; required?: boolean; accept?: string; maxMB?: number }
  | { kind: "consent"; name: string; label: string };

/** Options of a combo field, given the current value of the field it depends on. */
function comboOptions(f: Extract<Field, { kind: "combo" }>, dep: string, lists?: Record<string, string[]>): string[] {
  if (!f.by) return f.options;
  return [...((lists ?? f.by.lists)[dep] ?? []), ...(f.noOther ? [] : [OTHER])];
}

type Demo = "student" | "institution";
const visible = (f: Field, get: (n: string) => string) => !("showIf" in f && f.showIf) || f.showIf[1].includes(get(f.showIf[0]));

/** Registration form: validates in the browser. The contact variant emails support@ through /api/contact/. */
/** `closed` forms are listed on the site but cannot be filled in yet: a short notice shows instead. */
/** `demo` forms save the sign-up in this browser only (see lib/demo.ts) and show it on the demo pages. */
export default function RegForm(props: { title: string; fields: Field[]; variant?: "contact"; closed?: boolean; demo?: Demo }) {
  if (props.closed) {
    return (
      <div className="thanks" role="status">
        <h2>Registration opens soon</h2>
        <p>This registration is not open yet. Please check back soon. In the meantime, you can reach the team through the <Link href="/contact/">Contact page</Link>.</p>
      </div>
    );
  }
  return <RegFormInner {...props} />;
}

function RegFormInner({ title, fields, variant, demo }: { title: string; fields: Field[]; variant?: "contact"; demo?: Demo }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const sumRef = useRef<HTMLDivElement>(null);
  const [tried, setTried] = useState(0);
  useEffect(() => { if (tried) sumRef.current?.focus(); }, [tried]);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [combo, setCombo] = useState<Record<string, string>>({});
  const [maxDate, setMaxDate] = useState<string | undefined>(undefined);
  useEffect(() => { setMaxDate(today()); }, []);
  // Student picker: the demo institutions plus any institution signed up in this browser.
  const [lists, setLists] = useState<Record<string, string[]> | undefined>(undefined);
  const [saving, setSaving] = useState(false);
  const [saveErr, setSaveErr] = useState("");
  const [sent, setSent] = useState<{ ref: string; email: string } | null>(null);
  useEffect(() => { if (demo === "student") store.institutions().then((l) => setLists(institutionsByType(l))).catch(() => {}); }, [demo]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    const get = (n: string) => String(fd.get(n) ?? "");
    for (const f of fields) {
      if (!visible(f, get)) continue;
      if (f.kind === "combo" && f.by && !get(f.by.field)) { if (f.required) errs[f.name] = `Choose the ${f.by.prompt} first.`; continue; }
      const v = f.kind === "checks" ? fd.getAll(f.name).length : f.kind === "file" ? (fd.get(f.name) as File | null)?.name : String(fd.get(f.name) ?? "").trim();
      if (f.kind === "consent") { if (!fd.get(f.name)) errs[f.name] = "Please tick this box to continue."; continue; }
      const need = ("required" in f && f.required) || ("requiredIf" in f && f.requiredIf && String(fd.get(f.requiredIf[0]) ?? "") === f.requiredIf[1]);
      if (need && !v) { errs[f.name] = "This field is required."; continue; }
      if (f.kind === "combo" && v && !comboOptions(f, f.by ? get(f.by.field) : "", lists).includes(String(v))) errs[f.name] = "Choose a name from the list, or choose Other.";
      if (f.kind === "combo" && v === OTHER && !String(fd.get(f.name + "_other") ?? "").trim()) errs[f.name + "_other"] = "Type the name.";
      if (!v) continue;
      if (f.kind === "aadhaar") { const d = String(v).replace(/\D/g, ""); if (d.length !== 12 || !/^[2-9]/.test(d)) errs[f.name] = "Enter the 12-digit Aadhaar number."; }
      if (f.kind === "file") { const file = fd.get(f.name) as File; if (f.maxMB && file.size > f.maxMB * 1048576) errs[f.name] = `The file must be ${f.maxMB} MB or smaller.`; else if (f.accept && !f.accept.split(",").includes(file.type)) errs[f.name] = "This file type is not accepted."; }
      if (f.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v))) errs[f.name] = "Enter a valid email address.";
      if (f.kind === "tel") { const d = String(v).replace(/\D/g, ""); if (!/^[+]?[0-9\s()-]+$/.test(String(v)) || d.length < 10 || d.length > 12) errs[f.name] = "Enter a valid phone number with 10 to 12 digits."; }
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
    if (demo) {
      const rec = demo === "institution"
        ? { name: get("name") === OTHER ? get("name_other").trim() : get("name"), type: get("cat") as DemoInstitution["type"], district: get("district"), students: Number(get("students")) || 0, email: get("email") }
        : { name: get("name"), institution: get("institution"), type: get("insttype"), cls: get("class"), programme: get("prog") || (fd.getAll("interests").map(String)[0] ?? "").replace(/^AGRIKUL: /, ""), age: get("age"), aadhaar: maskAadhaar(get("aadhaar")), email: get("email") };
      // Every other answer, by its label, so the team gets the whole form. The Aadhaar number never leaves the browser in full.
      const details: [string, string][] = [];
      const files: [string, File][] = [];
      for (const f of fields) {
        if (!visible(f, get) || f.kind === "consent" || f.kind === "aadhaar") continue;
        if (f.kind === "file") { const file = fd.get(f.name); if (file instanceof File && file.size) files.push([f.name, file]); continue; }
        const v = f.kind === "checks" ? fd.getAll(f.name).map(String).join(", ") : f.kind === "combo" && get(f.name) === OTHER ? get(f.name + "_other").trim() : get(f.name).trim();
        if (v) details.push([f.label.replace(/\s*\((optional|if any|if available|required if under 18)\)$/i, ""), v]);
      }
      setSaving(true); setSaveErr("");
      store.add(demo, rec, { details, files }).then((ref) => { setSent({ ref, email: get("email") }); setDone(true); window.scrollTo({ top: 0, behavior: "smooth" }); })
        .catch((err: Error) => setSaveErr(err.message === "exists" ? "An institution with this name has already signed up."
          : err.message === "file_too_large" ? "A file is larger than 5 MB. Please choose a smaller file."
          : err.message === "bad_file_type" ? "A file is not a JPG, PNG or PDF. Please choose another file."
          : err.message === "missing_file" ? "Please add the required files."
          : err.message === "unknown_institution" ? "This institution is not signed up yet. Please choose one from the list."
          : "The sign-up could not be saved. Please try again in a moment."))
        .finally(() => setSaving(false));
      return;
    }
    if (variant === "contact") {
      setSaving(true); setSaveErr("");
      fetch("/api/contact/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: get("name"), email: get("email"), who: get("who"), message: get("msg") }) })
        .then((r) => { if (!r.ok) throw new Error(String(r.status)); setDone(true); window.scrollTo({ top: 0, behavior: "smooth" }); })
        .catch(() => setSaveErr("The message could not be sent. Please try again in a moment, or message us on WhatsApp."))
        .finally(() => setSaving(false));
      return;
    }
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const eid = (n: string) => `e_${n}`;
  return (<>
    {done && demo && (
      <div className="thanks" role="status">
        <h2>Registration received</h2>
        <p>Thank you. Your registration has been saved.{demo === "student" && " Only the last 4 digits of the Aadhaar number are kept."}</p>
        {sent?.ref && <p>Your reference number is <b>{sent.ref}</b>.{sent.email && " A confirmation email is on its way to the address you gave."}</p>}
      </div>
    )}
    {done && !demo && (
      <div className="thanks" role="status">
        <h2>{variant === "contact" ? "Message sent" : "Registrations open soon"}</h2>
        {variant === "contact" ? (
          <p>Thank you. Your message has been sent. We will reply to the email address you gave.</p>
        ) : (
          <p>Online registration is not open yet, so your details have not been received or saved. Registrations will open soon. In the meantime, you can reach the team through the <Link href="/contact/">Contact page</Link>.</p>
        )}
        {/* The form stays on the page (hidden), so going back keeps everything the visitor typed. */}
        {variant !== "contact" && <button type="button" className="btn dark" onClick={() => setDone(false)}>Back to the form</button>}
      </div>
    )}
    <form className="form wide" onSubmit={submit} noValidate aria-label={title} hidden={done}>
      {Object.keys(errors).length > 0 && (
        <div className="errsum full" role="alert" tabIndex={-1} ref={sumRef} aria-labelledby="errsum_t">
          <h2 id="errsum_t">There is a problem</h2>
          <ul>{fields.flatMap((f) => [f.name, f.name + "_other"].filter((k) => errors[k]).map((k) => (
            <li key={k}><a href={`#f_${k}`} onClick={(ev) => { ev.preventDefault(); document.getElementById(`f_${k}`)?.focus(); }}>{f.kind === "consent" ? "Consent" : k.endsWith("_other") && f.kind === "combo" ? f.other : f.label.replace(/\s*\(.*\)$/, "")}: {errors[k]}</a></li>
          )))}</ul>
        </div>
      )}
      {fields.map((f) => {
        if (!visible(f, (n) => combo[n] ?? "")) return null;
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
              <select name={f.name} id={`f_${f.name}`} value={combo[f.name] ?? ""} onChange={(e) => { const v = e.target.value; setCombo((o) => { const n = { ...o, [f.name]: v }; for (const g of fields) if (g.kind === "combo" && g.by?.field === f.name) delete n[g.name]; return n; }); }} {...aria}><option value="" disabled>Select</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>{em}</label>;
          case "combo": {
            const oe = errors[f.name + "_other"];
            const dep = f.by ? combo[f.by.field] ?? "" : "";
            const opts = comboOptions(f, dep, lists);
            if (f.by && !dep) return <div key={f.name} className={`cfield${full}`}><label htmlFor={`f_${f.name}`}>{f.label}{f.required && " *"}</label>
              <input type="text" id={`f_${f.name}`} disabled placeholder={`Choose the ${f.by.prompt} first`} {...aria} />{em}</div>;
            if (f.by && f.noOther && !opts.length) return <div key={f.name} className={`cfield${full}`}><label htmlFor={`f_${f.name}`}>{f.label}{f.required && " *"}</label>
              <input type="text" id={`f_${f.name}`} disabled placeholder={`No ${dep.toLowerCase()} has signed up yet`} {...aria} />{em}</div>;
            if (f.by && opts.length === 1 && !f.noOther) return <div key={f.name} className={`cfield${full}`}><label htmlFor={`f_${f.name}_other`}>{f.label}{f.required && " *"}</label>
              <input type="hidden" name={f.name} value={OTHER} />
              <input type="text" name={`${f.name}_other`} id={`f_${f.name}_other`} aria-required="true" aria-invalid={oe ? true : undefined} aria-describedby={oe ? eid(f.name + "_other") : undefined} />
              <span className="small">Type the full name of your {dep.toLowerCase()}.</span>{oe && <p className="err" id={eid(f.name + "_other")}>{oe}</p>}</div>;
            return <div key={f.name} className={`cfield${full}`}><label htmlFor={`f_${f.name}`}>{f.label}{f.required && " *"}</label>
              <Combo id={`f_${f.name}`} name={f.name} value={combo[f.name] ?? ""} onChange={(v) => setCombo((o) => ({ ...o, [f.name]: v }))} options={opts} other={f.noOther ? "" : OTHER} aria={aria} />
              {f.hint && <span className="small" id={`h_${f.name}`}>{f.hint}</span>}{em}
              {combo[f.name] === OTHER && <div className="other"><label>{f.other} *<input type="text" name={`${f.name}_other`} id={`f_${f.name}_other`} aria-required="true" aria-invalid={oe ? true : undefined} aria-describedby={oe ? eid(f.name + "_other") : undefined} />{oe && <p className="err" id={eid(f.name + "_other")}>{oe}</p>}</label></div>}</div>;
          }
          case "textarea":
            return <label key={f.name} className="full">{f.label}{f.required && " *"}<textarea name={f.name} id={`f_${f.name}`} rows={3} {...aria} />{em}</label>;
          case "checks":
            return <fieldset key={f.name}><legend>{f.label}</legend><div className="opts">{f.options.map((o, k) => <label key={o}><input type="checkbox" name={f.name} id={k === 0 ? `f_${f.name}` : undefined} value={o} />{o}</label>)}</div></fieldset>;
          case "file":
            return <label key={f.name} className="full">{f.label}{f.required && " *"}<input type="file" name={f.name} id={`f_${f.name}`} accept={f.accept} onChange={async (e) => {
                const input = e.currentTarget, file = input.files?.[0];
                if (!file) return;
                const small = await shrinkImage(file);
                if (small !== file) { const dt = new DataTransfer(); dt.items.add(small); input.files = dt.files; }
              }} {...aria} aria-describedby={[`h_${f.name}`, err ? eid(f.name) : ""].filter(Boolean).join(" ")} />
              <span className="small" id={`h_${f.name}`}>{f.hint}</span>{em}</label>;
          case "consent":
            return <div key={f.name} className="full"><label className="check"><input type="checkbox" name={f.name} id={`f_${f.name}`} {...aria} /><span>{f.label}</span></label>{em}</div>;
          case "aadhaar":
            return <label key={f.name} className={full.trim()}>{f.label}{f.required && " *"}
              <span className="mask"><input type={shown[f.name] ? "text" : "password"} name={f.name} id={`f_${f.name}`} inputMode="numeric" autoComplete="off" spellCheck={false} placeholder="XXXX XXXX XXXX" value={combo[f.name] ?? ""} onChange={(e) => setCombo((o) => ({ ...o, [f.name]: e.target.value.replace(/\D/g, "").slice(0, 12).replace(/(\d{4})(?=\d)/g, "$1 ") }))} {...aria} /><button type="button" className="show" aria-pressed={!!shown[f.name]} onClick={() => setShown((o) => ({ ...o, [f.name]: !o[f.name] }))}>{shown[f.name] ? "Hide" : "Show"}</button></span>
              {f.hint && <span className="small" id={`h_${f.name}`}>{f.hint}</span>}{em}</label>;
          default:
            return <label key={f.name} className={full.trim()}>{f.label}{f.required && " *"}
              <input type={f.kind} name={f.name} id={`f_${f.name}`} {...aria} {...(f.kind === "email" ? { autoComplete: "email" } : f.kind === "tel" ? { autoComplete: "tel" } : {})} {...(f.kind === "number" ? { min: 0 } : {})} {...(f.kind === "date" && maxDate ? { max: maxDate } : {})} />
              {f.hint && <span className="small" id={`h_${f.name}`}>{f.hint}</span>}{em}</label>;
        }
      })}
      <div className="full">
        {saveErr && <p className="err" role="alert">{saveErr}</p>}
        <button className="btn green" type="submit" disabled={saving}>{saving ? (variant === "contact" ? "Sending…" : "Saving…") : variant === "contact" ? "Send message" : "Submit"}</button>
        <p className="small">Fields marked * are required. By submitting, you agree to our <Link href="/terms/">Terms and Conditions</Link>. Read how we handle your information in our <Link href="/privacy/">Privacy Policy</Link>.</p>
      </div>
    </form>
  </>);
}
