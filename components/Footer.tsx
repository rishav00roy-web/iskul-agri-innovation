import Link from "next/link";
import { NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <span className="logotile">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.webp" alt="ISKUL INDIA" width={720} height={480} loading="lazy" /></span>
            <p><b>ISKUL AGRI INNOVATION</b>, a flagship programme of ISKUL INDIA.</p><p className="tagline">Growing Knowledge. Cultivating Innovation. Empowering Future Farmers.</p>
            <p className="small">Owned and managed by <b>LIOS LAB PRIVATE LIMITED</b>. Joint-venture partners: Gousamuh Gramaya Foundation, Lios Agrotech Private Limited, Gramya Sarvodaya Foundation.</p>
          </div>
          {NAV.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>{g.items.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="small legal">
          ISKUL AGRI INNOVATION does not claim government recognition, board affiliation or accreditation. No returns are guaranteed. LIOS buys accepted products under written agreements, and no purchase of any product or quantity is promised. Final ownership, IP, procurement and profit-sharing follow signed agreements. Student participation is voluntary and supervised, with parent or guardian consent for minors and the student's own consent for adults. &copy; 2026 ISKUL INDIA. <a href="https://www.iskulindia.org">www.iskulindia.org</a>
        </p>
      </div>
    </footer>
  );
}
