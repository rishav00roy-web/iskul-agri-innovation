import type { Metadata } from "next";
import Link from "next/link";
import "./admin.css";
import { currentAdmin } from "@/lib/admin";
import { logout } from "./actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const NAV = [["/admin/", "Overview"], ["/admin/schools/", "Schools"], ["/admin/students/", "Students"], ["/admin/teachers/", "Teachers"]];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const a = await currentAdmin().catch(() => null);
  return (
    <div className="adm">
      <header className="adm-top">
        <strong>ISKUL INDIA admin</strong>
        {a && !a.mustChange && <nav aria-label="Admin">{NAV.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</nav>}
        {a && <form action={logout} className="adm-out"><span className="adm-me">{a.email}</span> <Link href="/admin/password/">Password</Link> <button type="submit">Log out</button></form>}
      </header>
      <div className="adm-body">{children}</div>
    </div>
  );
}
