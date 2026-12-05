"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, ENROL } from "@/lib/site";

/** The four ways to join. Only items without `soon` are links; the rest are shown greyed out. */
function EnrolItems({ cls }: { cls: string }) {
  return (
    <ul className={cls}>
      {ENROL.map((e) => (
        <li key={e.label}>
          {e.soon
            ? <span role="link" aria-disabled="true" className="dis">{e.label} <small>Coming soon</small></span>
            : <Link href={e.href}>{e.label}</Link>}
        </li>
      ))}
    </ul>
  );
}

/**
 * Header: hides when scrolling down and returns on scroll up.
 * Menu: full-width panel that drops from the top with every page grouped in columns.
 */
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [enrol, setEnrol] = useState(false);
  const enrolRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); setEnrol(false); }, [path]);

  useEffect(() => {
    if (!enrol) return;
    const away = (e: Event) => { if (!enrolRef.current?.contains(e.target as Node)) setEnrol(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setEnrol(false); enrolRef.current?.querySelector<HTMLElement>("button")?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [enrol]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) { setHidden(y > last && y > 160); last = y; }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") { setOpen(false); openRef.current?.focus(); return; }
      if (e.key === "Tab") {
        // keep keyboard focus inside the open menu
        const f = Array.from(document.querySelectorAll<HTMLElement>("#panel a[href], #panel button"));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const here = (href: string) => (path === href || path === href.replace(/\/$/, "") ? "page" : undefined);

  return (
    <>
      <header className={`site${hidden && !open ? " hide" : ""}`}>
        <div className="wrap bar">
          <Link className="logo" href="/" aria-label="ISKUL AGRI INNOVATION home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" alt="ISKUL INDIA logo" width={720} height={480} />
          </Link>
          <nav className="nav_d" aria-label="Quick links">
            <Link href="/agricultural-education/" aria-current={here("/agricultural-education/")}>Learn</Link>
            <Link href="/home-farming/" aria-current={here("/home-farming/")}>Home farming</Link>
            <Link href="/investment/" aria-current={here("/investment/")}>Investment</Link>
            <Link href="/dashboards/" aria-current={here("/dashboards/")}>Dashboards</Link>
          </nav>
          <div className="bar_r">
            <span className="demo_tag">Front-end preview</span>
            <div className="enrol hide-sm" ref={enrolRef} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setEnrol(false); }}>
              <button type="button" className="btn sm nav_cta" aria-expanded={enrol} aria-controls="enrol-list" onClick={() => setEnrol((v) => !v)}>
                Enrol <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
              {enrol && <div id="enrol-list" className="enrol_pop"><EnrolItems cls="enrol_ul" /></div>}
            </div>
            <button ref={openRef} className="menu" aria-expanded={open} aria-controls="panel" onClick={() => setOpen(true)}>
              <span>Menu</span>
              <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true"><path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`scrim${open ? " on" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <nav id="panel" className={`panel${open ? " open" : ""}`} aria-label="Main" aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <div className="wrap">
          <div className="panel_top">
            <span className="panel_tag">ISKUL AGRI INNOVATION</span>
            <button ref={closeRef} className="x" onClick={() => { setOpen(false); openRef.current?.focus(); }}>
              <span>Close</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
          <div className="panel_cols">
            {NAV.map((g) => (
              <div key={g.label}>
                <p className="panel_h">{g.label}</p>
                <ul>
                  {g.items.map((i) => (
                    <li key={i.href}>{"soon" in i && i.soon
                      ? <span role="link" aria-disabled="true" className="dis">{i.label} <small>Coming soon</small></span>
                      : <Link href={i.href} aria-current={here(i.href)}>{i.label}</Link>}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="panel_foot">
            <p className="panel_h">Enrol</p>
            <EnrolItems cls="enrol_ul panel_enrol" />
            <Link className="btn ghost" href="/contact/">Contact</Link> <Link className="btn ghost" href="/">Home</Link>
          </div>
        </div>
      </nav>
    </>
  );
}
