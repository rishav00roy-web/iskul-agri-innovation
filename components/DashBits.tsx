import Link from "next/link";
import { Badge } from "@astryxdesign/core/Badge";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Table as ATable, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from "@astryxdesign/core/Table";
import type { ReactNode } from "react";
import { DemoBadge, DemoBanner, PageHead } from "@/components/ui";

const TABS = [["institution", "Institution"], ["student", "Student"], ["parent", "Parent / Guardian"], ["investor", "Investor"], ["farm", "Farm project"]];

export function DashPage({ id, title, sub, who, initials, children }: { id: string; title: string; sub: string; who: string; initials: string; children: ReactNode }) {
  return (
    <>
      <PageHead title={title} sub={sub} />
      <section className="sec nopad-b"><div className="wrap">
        <div className="shell">
          <aside className="side" aria-label="Dashboard menu">
            <div className="who"><span className="av" aria-hidden="true">{initials}</span><div><b>{who}</b><small>Sample account</small></div></div>
            <nav aria-label="Demo dashboards">
              {TABS.map(([k, l]) => <Link key={k} href={`/dashboards/${k}/`} aria-current={k === id ? "page" : undefined}>{l}</Link>)}
            </nav>
            <p className="dm"><DemoBadge text="Demo preview" /><br />Made-up data. Nothing is saved.</p>
          </aside>
          <div className="dash">
            <DemoBanner />
            {children}
          </div>
        </div>
      </div></section>
      <div style={{ height: 96 }} />
    </>
  );
}

export const Tiles = ({ items }: { items: [string, string][] }) => (
  <div className="tiles">{items.map(([v, l]) => <div className="tile" key={l}><b>{v}</b><span>{l}</span></div>)}</div>
);

export const Box = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="panelbox"><h3>{title}</h3>{children}</section>
);

export function Table({ head, rows }: { head: string[]; rows: (string | ReactNode)[][] }) {
  return (
    <div className="tblw" tabIndex={0} role="region" aria-label="Table (scrolls sideways on small screens)">
      <ATable>
        <TableHeader><TableRow>{head.map((h) => <TableHeaderCell key={h}>{h}</TableHeaderCell>)}</TableRow></TableHeader>
        <TableBody>{rows.map((r, i) => <TableRow key={i}>{r.map((c, j) => <TableCell key={j}>{c}</TableCell>)}</TableRow>)}</TableBody>
      </ATable>
    </div>
  );
}

export const Pill = ({ children, tone }: { children: ReactNode; tone?: "amber" | "blue" }) => <Badge variant={tone === "amber" ? "warning" : tone === "blue" ? "info" : "success"} label={children} />;

export const Prog = ({ pct, label }: { pct: number; label: string }) => (
  <div className="prog2"><ProgressBar label={label} value={pct} variant="success" /><small>{pct}%</small></div>
);

/** Simple bar chart with the values printed on the bars (sample data). */
export function Bars({ data, label, unit = "" }: { data: [string, number][]; label: string; unit?: string }) {
  const max = Math.max(...data.map((d) => d[1]), 1);
  return (
    <div className="bars" role="img" aria-label={`${label}: ${data.map((d) => `${d[0]} ${d[1]}${unit}`).join(", ")}`}>
      {data.map(([k, v]) => <div key={k}><b>{v}{unit}</b><i style={{ height: `${Math.max(6, (v / max) * 78)}%` }} />{k}</div>)}
    </div>
  );
}
