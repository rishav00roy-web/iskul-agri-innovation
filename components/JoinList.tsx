"use client";
import Link from "next/link";
import { useId, useState } from "react";
import type { NavItem } from "@/lib/site";

/**
 * The ways to join: plain links first, then grouped items (such as "Join as") behind a dropdown button.
 * Items marked `soon` are shown greyed out and are not links.
 */
export default function JoinList({ items, cls, current }: { items: NavItem[]; cls: string; current?: (href: string) => "page" | undefined }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const plain = items.filter((i) => !i.group);
  const group = items.filter((i) => i.group);
  const label = group[0]?.group;
  const item = (i: NavItem) => i.soon
    ? <span role="link" aria-disabled="true" className="dis">{i.label} <small>Coming soon</small></span>
    : <Link href={i.href} aria-current={current?.(i.href)}>{i.label}</Link>;
  return (
    <ul className={cls}>
      {plain.map((i) => <li key={i.href + i.label}>{item(i)}</li>)}
      {label && (
        <li className="join_dd">
          <button type="button" className="join_btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
            {label}
            <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
          <ul id={id} className="join_sub" hidden={!open}>
            {group.map((i) => <li key={i.href + i.label}>{item(i)}</li>)}
          </ul>
        </li>
      )}
    </ul>
  );
}
