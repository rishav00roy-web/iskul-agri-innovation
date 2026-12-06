import Link from "next/link";
import { NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="fgrid">
          {NAV.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>{g.items.map((i) => <li key={i.href}>{i.soon ? <span className="dis" aria-disabled="true">{i.label} <small>Coming soon</small></span> : <Link href={i.href}>{i.label}</Link>}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="small legal">
          &copy; 2026 ISKUL INDIA · <Link href="/legal/">Ownership and legal</Link> · <Link href="/privacy/">Privacy Policy</Link> · <a href="https://www.iskulindia.org">www.iskulindia.org</a>
        </p>
      </div>
    </footer>
  );
}
