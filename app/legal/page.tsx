import { PageHead, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Ownership and Legal", "Who is behind AGRIKUL, and important legal notes.", "/legal/");

export default function Page() {
  return (<>
    <PageHead title="Ownership and Legal" sub="AGRIKUL · An ISKUL INDIA Initiative. Learn. Cultivate. Innovate. Prosper." />
    <Section title="Who is behind AGRIKUL">
      <span className="logotile legal_logo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.webp" alt="ISKUL INDIA" width={720} height={480} loading="lazy" /></span>
      <p>AGRIKUL is an initiative of <b>LIOS J.V.</b> with Gousamuh Gramaya Foundation, Lios Agrotech Private Limited and Gramya Sarvodaya Foundation.</p>
    </Section>
    <Section title="Legal notes" alt>
      <ul>
        <li>AGRIKUL does not claim government recognition, board affiliation or accreditation.</li>
        <li>No investment returns are guaranteed.</li>
        <li>LIOS buys back the produce and sells it on the market.</li>
        <li>Final ownership, intellectual property, LIOS buy-back and profit-sharing follow signed agreements.</li>
        <li>Student participation is voluntary and supervised, with parent or guardian consent for students under 18 and the student&apos;s own consent for adults.</li>
      </ul>
      <p className="small">&copy; 2026 ISKUL INDIA. See also our <a href="/terms/">Terms and Conditions</a> and <a href="/privacy/">Privacy Policy</a>.</p>
    </Section>
  </>);
}
