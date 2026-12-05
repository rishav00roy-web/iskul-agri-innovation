"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { NumberInput } from "@astryxdesign/core/NumberInput";
import { DateInput } from "@astryxdesign/core/DateInput";
import { Selector } from "@astryxdesign/core/Selector";
import { CheckboxList, CheckboxListItem } from "@astryxdesign/core/CheckboxList";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { FileInput } from "@astryxdesign/core/FileInput";
import { DemoBadge } from "@/components/ui";

/** Today as YYYY-MM-DD in the visitor's own time zone. */
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export type Field =
  | { kind: "text" | "email" | "tel" | "date" | "number"; name: string; label: string; required?: boolean; requiredIf?: [string, string]; full?: boolean; hint?: string }
  | { kind: "select"; name: string; label: string; options: string[]; required?: boolean; full?: boolean }
  | { kind: "textarea"; name: string; label: string; required?: boolean; full?: boolean }
  | { kind: "checks"; name: string; label: string; options: string[] }
  | { kind: "file"; name: string; label: string; hint?: string; required?: boolean }
  | { kind: "consent"; name: string; label: string };

type ISO = `${number}${number}${number}${number}-${number}${number}-${number}${number}`;
type Val = string | number | null | boolean | string[] | File | File[] | undefined;

/** Front-end only registration form built from Astryx fields: validates in the browser, shows a thank-you state, sends and stores nothing. */
export default function RegForm({ title, fields, thanks }: { title: string; fields: Field[]; thanks: string }) {
  const [vals, setVals] = useState<Record<string, Val>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [maxDate, setMaxDate] = useState<string | undefined>(undefined);
  const [tried, setTried] = useState(0);
  const sumRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => { setMaxDate(today()); }, []);
  useEffect(() => { if (tried) sumRef.current?.focus(); }, [tried]);

  const set = (name: string, v: Val) => setVals((o) => ({ ...o, [name]: v }));
  const str = (n: string) => (typeof vals[n] === "string" ? (vals[n] as string).trim() : vals[n] == null ? "" : String(vals[n]));

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    for (const f of fields) {
      if (f.kind === "consent") { if (!vals[f.name]) errs[f.name] = "Please tick this box to continue."; continue; }
      const v = f.kind === "checks" ? ((vals[f.name] as string[] | undefined) ?? []).length : f.kind === "file" ? (vals[f.name] ? 1 : 0) : f.kind === "number" ? (vals[f.name] == null ? "" : String(vals[f.name])) : str(f.name);
      const need = ("required" in f && f.required) || ("requiredIf" in f && f.requiredIf && str(f.requiredIf[0]) === f.requiredIf[1]);
      if (need && !v) { errs[f.name] = "This field is required."; continue; }
      if (!v) continue;
      if (f.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v))) errs[f.name] = "Enter a valid email address.";
      if (f.kind === "tel") { const d = String(v).replace(/\D/g, ""); if (!/^[+]?[0-9\s-]+$/.test(String(v)) || d.length < 10 || d.length > 12) errs[f.name] = "Enter a valid phone number with 10 to 12 digits."; }
      if (f.kind === "date" && String(v) > today()) errs[f.name] = "The date cannot be in the future.";
      if (f.kind === "number" && Number(v) < 0) errs[f.name] = "Enter a number that is zero or more.";
    }
    // If the form asks both date of birth and an age group, they must agree, so a minor cannot skip guardian consent.
    const dob = str("dob"), age = str("age");
    if (dob && age && !errs.dob && !errs.age) {
      const t = today(), adult = Number(t.slice(0, 4)) - Number(dob.slice(0, 4)) - (t.slice(5) < dob.slice(5) ? 1 : 0) >= 18;
      if (adult !== (age === "18 or older")) errs.age = "This does not match the date of birth.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) { setTried((n) => n + 1); return; }
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const focusField = (name: string) => {
    const box = formRef.current?.querySelector<HTMLElement>(`[data-field="${name}"]`);
    box?.querySelector<HTMLElement>("input,textarea,select,button,[tabindex]")?.focus();
  };

  if (done) {
    return (
      <div className="thanks" role="status">
        <p><DemoBadge text="Demo preview" /></p>
        <h2>Thank you</h2>
        <p>{thanks}</p>
        <p className="small">This is a demonstration. Nothing was sent, saved or stored, and no one has received your details.</p>
        <Button variant="secondary" label="Fill the form again" onClick={() => { setDone(false); setVals({}); setErrors({}); }} />
      </div>
    );
  }

  const failed = fields.filter((f) => errors[f.name]);
  return (
    <form ref={formRef} className="form wide" onSubmit={submit} noValidate aria-label={title}>
      {failed.length > 0 && (
        <div className="errsum full" role="alert" tabIndex={-1} ref={sumRef}>
          <Banner status="error" title="There is a problem" collapsible={false}>
            <ul className="errlist">{failed.map((f) => (
              <li key={f.name}><a href={`#field-${f.name}`} onClick={(ev) => { ev.preventDefault(); focusField(f.name); }}>{f.kind === "consent" ? "Consent" : f.label.replace(/\s*\(.*\)$/, "")}: {errors[f.name]}</a></li>
            ))}</ul>
          </Banner>
        </div>
      )}
      {fields.map((f) => {
        const err = errors[f.name];
        const status = err ? ({ type: "error", message: err } as const) : undefined;
        const req = ("required" in f && f.required) || ("requiredIf" in f && !!f.requiredIf);
        const full = ("full" in f && f.full) || f.kind === "checks" || f.kind === "consent" || f.kind === "textarea" || f.kind === "file";
        let control;
        switch (f.kind) {
          case "select":
            control = <Selector label={f.label} options={f.options} value={(vals[f.name] as string) ?? undefined} onChange={(v) => set(f.name, v)} isRequired={f.required} status={status} htmlName={f.name} />; break;
          case "textarea":
            control = <TextArea label={f.label} value={(vals[f.name] as string) ?? ""} onChange={(v) => set(f.name, v)} isRequired={f.required} status={status} htmlName={f.name} rows={3} />; break;
          case "checks":
            control = <CheckboxList label={f.label} value={(vals[f.name] as string[]) ?? []} onChange={(v) => set(f.name, v)}>{f.options.map((o) => <CheckboxListItem key={o} value={o} label={o} />)}</CheckboxList>; break;
          case "file":
            control = <FileInput label={f.label} description={f.hint ?? "Demo only: the file is not uploaded."} value={(vals[f.name] as File | null) ?? null} onChange={(v) => set(f.name, v as File | null)} isRequired={f.required} status={status} />; break;
          case "consent":
            control = <CheckboxInput label={f.label} value={!!vals[f.name]} onChange={(v) => set(f.name, v)} status={err ? { type: "error", message: err } : undefined} htmlName={f.name} />; break;
          case "date":
            control = <DateInput label={f.label} value={((vals[f.name] as string) || undefined) as ISO | undefined} onChange={(v) => set(f.name, v ?? "")} max={maxDate as ISO | undefined} isRequired={f.required} status={status} />; break;
          case "number":
            control = <NumberInput label={f.label} value={(vals[f.name] as number | null) ?? null} onChange={(v) => set(f.name, v)} min={0} isRequired={f.required} status={status} htmlName={f.name} />; break;
          default:
            control = <TextInput type={f.kind} label={f.label} description={f.hint} value={(vals[f.name] as string) ?? ""} onChange={(v) => set(f.name, v)} isRequired={req || undefined} status={status} htmlName={f.name} {...(f.kind === "email" ? { autoComplete: "email" } : f.kind === "tel" ? { autoComplete: "tel", inputMode: "tel" as const } : {})} />;
        }
        return <div key={f.name} id={`field-${f.name}`} data-field={f.name} className={`fld${full ? " full" : ""}`}>{control}</div>;
      })}
      <div className="full">
        <Button type="submit" variant="primary" size="lg" label="Submit (demo)" />
        <p className="small">Fields marked Required must be filled in. This form runs in your browser only and sends nothing.</p>
      </div>
    </form>
  );
}
