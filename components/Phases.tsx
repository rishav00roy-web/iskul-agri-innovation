"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** The home page's one scroll moment: each phase lights up as it is reached, and the chevron before it lights with it. Static under reduced motion. */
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
        items.forEach((i) => ScrollTrigger.create({ trigger: i, start: "top 70%", onEnter: () => i.classList.add("on"), onLeaveBack: () => i.classList.remove("on") }));
        return () => items.forEach((i) => i.classList.remove("on"));
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { items.forEach((i) => i.classList.add("on")); });
      undo = () => mm.revert();
    })().catch(() => { items.forEach((i) => i.classList.add("on")); });
    return () => { cancelled = true; undo(); };
  }, []);
  return <div className="phases" ref={ref}>{children}</div>;
}
