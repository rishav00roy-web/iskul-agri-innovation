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
    let cancelled = false;
    let undo = () => {};
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The line fills as you scroll (scrubbed); each step lights up as it passes the reading line.
        const fill = { v: 0 };
        gsap.to(fill, { v: 1, ease: "none", onUpdate: () => el.style.setProperty("--p", String(fill.v)), scrollTrigger: { trigger: el, start: "top 62%", end: "bottom 62%", scrub: 0.4 } });
        items.forEach((i) => ScrollTrigger.create({ trigger: i, start: "top 62%", onEnter: () => i.classList.add("on"), onLeaveBack: () => i.classList.remove("on") }));
        return () => items.forEach((i) => i.classList.remove("on"));
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { el.style.setProperty("--p", "1"); items.forEach((i) => i.classList.add("on")); });
      undo = () => mm.revert();
    })().catch(() => { el.style.setProperty("--p", "1"); items.forEach((i) => i.classList.add("on")); });
    return () => { cancelled = true; undo(); };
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
