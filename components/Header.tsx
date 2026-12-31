"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, ENROL } from "@/lib/site";
import JoinList from "./JoinList";

/**
 * Header: hides when scrolling down and returns on scroll up.
 * Menu: full-width panel that drops from the top with every page grouped in columns.
 */
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true); // near the top of the page: the home hero shows the header without its bar
  const [float, setFloat] = useState(false); // home page past the top: only the Enrol and Menu buttons, no bar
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
    // The home page (with its hero) never shows the pill header bar. Past the top 40px only the Enrol and Menu
    // buttons stay, fixed at the top with no bar behind them. At the very top the hero's own header shows.
    const pastHomeTop = (y: number) => y > 40 && !!document.querySelector(".hero2");
    setTop(last <= 40);
    setFloat(pastHomeTop(last));
    const onScroll = () => {
      const y = window.scrollY;
      setTop(y <= 40);
      if (pastHomeTop(y)) { setFloat(true); setHidden(false); last = y; return; }
      setFloat(false);
      if (Math.abs(y - last) > 8) { setHidden(y > last && y > 160); last = y; }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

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

  // One menu column. Join gets a highlighted card with the "Join as" options shown as chips.
  const renderGroup = (g: (typeof NAV)[number]) => {
    const plain = g.items.filter((i) => !i.group);
    const group = g.items.filter((i) => i.group);
    const cls = group.length ? "pc pc_join" : g.items.some((i) => i.desc) ? "pc" : "pc pc_sm";
    return (
      <div key={g.label} className={cls}>
        <p className="panel_h">{g.label}</p>
        <ul>
          {plain.map((i) => (
            <li key={i.href + i.label}>
              <Link href={i.href} aria-current={here(i.href)}><b>{i.label}</b>{i.desc && <span>{i.desc}</span>}</Link>
            </li>
          ))}
        </ul>
        {group.length > 0 && <>
          <p className="panel_sub">{group[0].group}</p>
          <ul className="pj_soon">
            {group.map((i) => <li key={i.href}><span role="link" aria-disabled="true" className="dis">{i.label}</span></li>)}
          </ul>
        </>}
      </div>
    );
  };
  const isBig = (g: (typeof NAV)[number]) => g.items.some((i) => i.desc || i.group);

  return (
    <>
      <header className={`site${hidden && !open ? " hide" : ""}${top ? " top" : ""}${float ? " float" : ""}`}>
        <div className="wrap bar">
          <Link className="logo" href="/" aria-label="AGRIKUL home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" alt="ISKUL INDIA logo" width={720} height={480} />
          </Link>
          <div className="bar_r">
            <div className="enrol" ref={enrolRef} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setEnrol(false); }}>
              <button type="button" className="btn sm nav_cta" aria-expanded={enrol} aria-controls="enrol-list" onClick={() => setEnrol((v) => !v)}>
                Enrol <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
              {enrol && <div id="enrol-list" className="enrol_pop"><JoinList items={ENROL} cls="enrol_ul" /></div>}
            </div>
            <button ref={openRef} className="menu" aria-label="Menu" aria-expanded={open} aria-controls="panel" onClick={() => setOpen(true)}>
              <span>Menu</span>
              <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true"><path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`scrim${open ? " on" : ""}`} onClick={() => { setOpen(false); openRef.current?.focus(); }} aria-hidden="true" />
      <nav id="panel" className={`panel${open ? " open" : ""}`} aria-label="Main" aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <div className="wrap">
          <div className="panel_top">
            <span className="panel_tag">AGRIKUL · An <span style={{ whiteSpace: "nowrap" }}>ISKUL INDIA</span> Initiative</span>
            <button ref={closeRef} className="x" onClick={() => { setOpen(false); openRef.current?.focus(); }}>
              <span>Close</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
          <div className="panel_cols">
            {NAV.filter(isBig).map(renderGroup)}
            <div className="pc_side">{NAV.filter((g) => !isBig(g)).map(renderGroup)}</div>
          </div>
          <div className="panel_foot">
            <Link className="btn ghost sm" href="/">Home</Link>
          </div>
        </div>
      </nav>
    </>
  );
}
