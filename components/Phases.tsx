"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** The home page's one scroll moment: a line draws across the three phases and each lights up as it is reached. Static under reduced motion. */
export default function Phases({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".phase"));
    let cancelled = false; let undo = () => {};
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fill = { v: 0 };
        gsap.to(fill, { v: 1, ease: "none", onUpdate: () => el.style.setProperty("--p", String(fill.v)), scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
        items.forEach((i) => ScrollTrigger.create({ trigger: i, start: "top 70%", onEnter: () => i.classList.add("on"), onLeaveBack: () => i.classList.remove("on") }));
        return () => items.forEach((i) => i.classList.remove("on"));
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { el.style.setProperty("--p", "1"); items.forEach((i) => i.classList.add("on")); });
      undo = () => mm.revert();
    })().catch(() => { el.style.setProperty("--p", "1"); items.forEach((i) => i.classList.add("on")); });
    return () => { cancelled = true; undo(); };
  }, []);
  return <div className="phases" ref={ref}><span className="ph_line" aria-hidden="true" />{children}</div>;
}
