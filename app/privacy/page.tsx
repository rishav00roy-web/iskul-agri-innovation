import { PageHead, Section, Notice } from "@/components/ui";
import { pageMeta, CONTACT } from "@/lib/site";

export const metadata = pageMeta("Privacy Policy", "How AGRIKUL handles personal information from students, parents, guardians, institutions, trainers, farmers and investors.", "/privacy/");

export default function Page() {
  return (<>
    <PageHead title="Privacy Policy" sub="How we handle the information you give us." />
    <Section title="Before you read">
      <Notice title="Draft">This is a draft policy. It will be reviewed by a lawyer before online registration opens, and the final version will be published on this page.</Notice>
      <p>AGRIKUL is an ISKUL INDIA Initiative, owned and managed by LIOS LAB PRIVATE LIMITED. This policy explains what information we ask for, why we ask for it and how we look after it. We aim to follow India&apos;s Digital Personal Data Protection Act, 2023.</p>
      <p><b>Online forms are not switched on yet.</b> When you press Submit, your entries are checked in your browser only. Apart from messages to the Ask AI assistant (see below), nothing you type or upload is sent to us or saved. This policy describes how we will handle information once registration opens.</p>
    </Section>
    <Section title="What we will collect" alt>
      <ul>
        <li><b>Students:</b> name, date of birth, age group, institution, class or course, address, district and state, interests and experience, and a mobile number or email address.</li>
        <li><b>Parents and guardians:</b> name and mobile number, for students under 18.</li>
        <li><b>Aadhaar number:</b> asked only to confirm a student&apos;s identity. The number is masked as you type, and the student can also upload a masked copy of the Aadhaar card with the first 8 digits hidden. We will never show either publicly or use them for anything else.</li>
        <li><b>Photos and documents:</b> a student photograph and school or institution ID, an institution photo, registration certificate or local authority certificate, and documents from trainers and investors.</li>
        <li><b>Institutions, trainers, farmers and investors:</b> the contact, organisation, farm or investment details asked for on each form.</li>
        <li><b>Chat messages:</b> what you type into the Ask AI assistant.</li>
      </ul>
    </Section>
    <Section title="Why we need it">
      <ul>
        <li>To register students and institutions, and run training, attendance, assessments and certificates.</li>
        <li>To check identity and, for students under 18, confirm a parent&apos;s or guardian&apos;s consent.</li>
        <li>To plan kitchen garden support, record produce and make LIOS buy-back payments.</li>
        <li>To manage investment partnerships under signed agreements.</li>
        <li>To answer your questions.</li>
      </ul>
      <p>We do not sell personal information, and we do not use it for advertising.</p>
    </Section>
    <Section title="Children and consent" alt>
      <p>For every student under 18, a parent or guardian must give consent before the student takes part, and can withdraw that consent at any time. Students aged 18 or older give their own consent.</p>
    </Section>
    <Section title="Who can see it">
      <ul>
        <li>The AGRIKUL team at LIOS LAB PRIVATE LIMITED, and only the people who need it for their work.</li>
        <li>The student&apos;s own school, college or university, for programme records.</li>
        <li>Service providers that help us run the website, such as hosting. Chat messages are sent to our AI service provider, Groq, to produce a reply. The website itself does not save chat conversations.</li>
        <li>Government authorities, only when the law requires it.</li>
      </ul>
      <p>Please do not type Aadhaar numbers, bank details or passwords into the chat.</p>
    </Section>
    <Section title="How long we keep it" alt>
      <p>We will keep personal information only as long as the programme needs it or the law requires, and then delete it. Exact periods will be added here before registration opens.</p>
    </Section>
    <Section title="Your rights">
      <p>You can ask to see the information we hold about you, correct it, or have it deleted. A parent or guardian can do this for a student under 18. You can also withdraw consent at any time.</p>
    </Section>
    <Section title="Contact" alt>
      <p>For privacy questions or requests:</p>
      <ul><li>Email: {CONTACT.email ? <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> : "to be added"}</li><li>WhatsApp: <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">{CONTACT.phone}</a></li><li>Call: <a href={CONTACT.tel}>{CONTACT.phone}</a></li></ul>
      <p className="small">Last updated: 6 December 2026 (draft).</p>
    </Section>
  </>);
}
