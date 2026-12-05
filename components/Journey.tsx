"use client";
import { useEffect, useRef } from "react";

export type JStep = { title: string; text: string; phase: "school" | "home" | "market" };
const LABEL = { school: "In training", home: "At home", market: "To market" };

/** The 10-step path. A line fills and steps light up as you scroll (static when motion is reduced). */
export default function Journey({ steps }: { steps: JStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".pstep"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.setProperty("--p", "1"); items.forEach((i) => i.classList.add("on")); return; }
    let raf = 0;
    const f = () => {
      raf = 0;
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      const mark = vh * 0.62;
      el.style.setProperty("--p", String(Math.max(0, Math.min(1, (mark - r.top) / r.height))));
      items.forEach((i) => i.classList.toggle("on", i.getBoundingClientRect().top < mark));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(f); };
    f(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <ol className="path" ref={ref}>
      {steps.map((s, i) => (
        <li key={s.title} className={`pstep ${s.phase}`}>
          <span className="num" aria-hidden="true">{i + 1}</span>
          <div className="pbody"><span className="tag">{LABEL[s.phase]}</span><h3><span className="sr">Step {i + 1}: </span>{s.title}</h3><p>{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
