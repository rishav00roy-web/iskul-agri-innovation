"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Marks the page as script-enabled (used by the floating chip). Scrolling itself moves nothing; motion lives in the hero entrance, hover and press, and one scrubbed moment per page. */
export function RevealInit() {
  useEffect(() => { document.documentElement.classList.add("js"); }, []);
  return null;
}

/** Floating "register interest" chip, shown after scrolling on larger screens. */
export function EnquireChip() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <aside aria-label="Quick link"><Link href="/register/student/" className={`chip${show ? " on" : ""}`} tabIndex={show ? 0 : -1} aria-hidden={!show}><span className="plusg" aria-hidden="true" />Register as a Student</Link></aside>;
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
