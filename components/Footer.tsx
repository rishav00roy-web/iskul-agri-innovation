import Link from "next/link";
import { CONTACT, NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="fgrid">
          {NAV.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>{g.items.map((i, k) => <li key={i.href + i.label}>{i.group && g.items[k - 1]?.group !== i.group && <span className="enrol_g">{i.group}</span>}{i.soon ? <span className="dis" aria-disabled="true">{i.label} <small>Coming soon</small></span> : <Link href={i.href}>{i.label}</Link>}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="small fcontact">WhatsApp <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">{CONTACT.phone}</a> · Call <a href={CONTACT.tel}>{CONTACT.phone}</a>{CONTACT.email && <> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></>}</p>
        <p className="small legal">
          &copy; 2026 ISKUL INDIA · <Link href="/legal/">Ownership and legal</Link> · <Link href="/privacy/">Privacy Policy</Link> · <a href="https://www.iskulindia.org">www.iskulindia.org</a>
        </p>
      </div>
    </footer>
  );
}
