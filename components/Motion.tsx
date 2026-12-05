"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fade-and-rise on scroll for section content. Content stays visible if JS is off or motion is reduced. */
export function RevealInit() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".sec .wrap > *, .band .wrap > *"));
    const vh = window.innerHeight;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => { if (el.getBoundingClientRect().top < vh) el.classList.add("in"); });
    document.documentElement.classList.add("js");
    els.forEach((el) => { el.classList.add("rv"); if (!el.classList.contains("in")) io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  return null;
}

/** Floating "register interest" chip, shown after scrolling on larger screens. */
export function EnquireChip() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <aside aria-label="Quick link"><Link href="/register/student/" className={`chip${show ? " on" : ""}`} tabIndex={show ? 0 : -1} aria-hidden={!show}><span className="plusg" aria-hidden="true" />Enrol as a Student</Link></aside>;
}

/** Horizontal scroll-snap row with arrow buttons and drag-to-scroll. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const by = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.7), behavior: "smooth" });
  return (
    <div className="car" role="region" aria-label={label}>
      <div className="car_btns">
        <button onClick={() => by(-1)} aria-label="Scroll left">&larr;</button>
        <button onClick={() => by(1)} aria-label="Scroll right">&rarr;</button>
      </div>
      <div
        className="car_row" ref={ref} tabIndex={0}
        onPointerDown={(e) => { if (e.pointerType !== "mouse") return; drag.current = { down: true, x: e.clientX, left: ref.current!.scrollLeft, moved: false }; }}
        onPointerMove={(e) => { const d = drag.current; if (!d.down) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; ref.current!.scrollLeft = d.left - dx; }}
        onPointerUp={() => { drag.current.down = false; }}
        onPointerLeave={() => { drag.current.down = false; }}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
      >
        {children}
      </div>
    </div>
  );
}

/** Writes scroll position to a CSS variable for the gentle hero parallax. Does nothing if motion is reduced. */
export function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const f = () => { raf = 0; document.documentElement.style.setProperty("--sy", String(Math.min(window.scrollY, 1200))); };
    const on = () => { if (!raf) raf = requestAnimationFrame(f); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return null;
}
