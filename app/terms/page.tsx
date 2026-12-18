import Link from "next/link";
import { PageHead, Section, Notice } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Terms and Conditions", "The terms for using the AGRIKUL website and its registration forms.", "/terms/");

export default function Page() {
  return (<>
    <PageHead title="Terms and Conditions" sub="The terms for using this website and its registration forms." />
    <Section title="Before you read">
      <Notice title="Draft">These are draft terms. They will be reviewed by a lawyer, and the final version will be published on this page.</Notice>
      <p>AGRIKUL is an ISKUL INDIA Initiative. It is an initiative of LIOS J.V. with Gousamuh Gramaya Foundation, Lios Agrotech Private Limited and Gramya Sarvodaya Foundation. These terms apply when you use this website or send us a registration form. By submitting a form, you agree to them.</p>
    </Section>
    <Section title="Registration forms" alt>
      <ul>
        <li>Fields marked * are required.</li>
        <li>The information you give must be true and complete.</li>
        <li>For a student under 18, a parent or guardian must fill in the form and give consent. Students aged 18 or older give their own consent.</li>
        <li>Registering does not guarantee a place in a programme.</li>
        <li>AGRIKUL works with schools, colleges and universities. Terms depend on each institution and are set out in a signed agreement.</li>
        <li>Final ownership, intellectual property, LIOS buy-back and profit-sharing follow signed agreements.</li>
      </ul>
    </Section>
    <Section title="Your identity details and documents">
      <ul>
        <li><b>Students:</b> only the last 4 digits of the Aadhaar number are stored.</li>
        <li><b>Students and institutions:</b> uploaded files are not saved yet. We will ask for them when we contact you.</li>
        <li><b>Teachers</b> (who register on www.iskulindia.org): your Aadhaar number, PAN, phone numbers and documents are encrypted and stored securely. They are used only to verify your identity.</li>
      </ul>
      <p>Read how we handle your information in our <Link href="/privacy/">Privacy Policy</Link>.</p>
    </Section>
    <Section title="Contact" alt>
      <p>For questions about these terms, use the details on our <Link href="/contact/">contact page</Link>.</p>
      <p className="small">Last updated: 8 December 2026 (draft).</p>
    </Section>
  </>);
}
