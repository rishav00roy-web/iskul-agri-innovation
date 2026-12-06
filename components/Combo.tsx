"use client";
import { useMemo, useRef, useState, type InputHTMLAttributes } from "react";

const MAX = 60;

/** Searchable dropdown: opens on click or typing, filters as you type, and always offers the `other` option last. */
export default function Combo({ id, name, value, onChange, options, other, aria }: {
  id: string; name: string; value: string; onChange: (v: string) => void; options: string[]; other: string;
  aria: InputHTMLAttributes<HTMLInputElement>;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = `${id}_list`;

  const { shown, total } = useMemo(() => {
    const words = value.toLowerCase().split(/\s+/).filter(Boolean);
    const opts = options.filter((o) => o !== other);
    const all = value === other || opts.includes(value) ? opts : opts.filter((o) => { const l = o.toLowerCase(); return words.every((w) => l.includes(w)); });
    return { shown: other ? [...all.slice(0, MAX), other] : all.slice(0, MAX), total: all.length };
  }, [value, options, other]);

  const pick = (v: string) => { onChange(v); setOpen(false); input.current?.focus(); };
  const move = (i: number) => {
    const n = (i + shown.length) % shown.length; setActive(n);
    list.current?.querySelector<HTMLElement>(`#${id}_o${n}`)?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div className={`combo${open ? " open" : ""}`}>
      <input
        ref={input} type="text" id={id} name={name} value={value} autoComplete="off" placeholder="Click or start typing to search"
        role="combobox" aria-expanded={open} aria-controls={listId} aria-autocomplete="list"
        aria-activedescendant={open ? `${id}_o${active}` : undefined}
        onFocus={() => setOpen(true)} onClick={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={(e) => { onChange(e.target.value); setOpen(true); setActive(0); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); if (!open) setOpen(true); else move(active + 1); }
          else if (e.key === "ArrowUp") { e.preventDefault(); move(active - 1); }
          else if (e.key === "Enter" && open) { e.preventDefault(); pick(shown[active]); }
          else if (e.key === "Escape" && open) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
        }}
        {...aria}
      />
      <button type="button" className="combo_btn" tabIndex={-1} aria-hidden="true" onMouseDown={(e) => e.preventDefault()} onClick={() => { setOpen((o) => !o); input.current?.focus(); }}>
        <svg width="14" height="9" viewBox="0 0 14 9"><path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {open && (
        <ul className="combo_list" role="listbox" id={listId} ref={list} aria-label="Institutions">
          {shown.map((o, i) => (
            <li key={o} id={`${id}_o${i}`} role="option" aria-selected={i === active}
              className={`${i === active ? "act" : ""}${o === other ? " oth" : ""}`}
              onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setActive(i)} onClick={() => pick(o)}>{o}</li>
          ))}
          {total > MAX && <li className="more" aria-hidden="true">Showing {MAX} of {total}. Keep typing to narrow the list.</li>}
          {total === 0 && <li className="more" aria-hidden="true">No match in the list. Choose Other to type the name.</li>}
        </ul>
      )}
    </div>
  );
}
