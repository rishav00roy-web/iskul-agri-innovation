import { PageHead, Section, Btn, Notice } from "@/components/ui";
import { DemoInstitutions, DemoStudents } from "@/components/DemoList";
import { pageMeta } from "@/lib/site";
export const metadata = { ...pageMeta("Demo Sign-ups", "Demo list of signed-up institutions and students.", "/register/registered/"), robots: { index: false } };
export default function Page() {
  return (<>
    <PageHead title="Demo Sign-ups" sub="Signed-up institutions and students in this demo." />
    <Section title="Institutions">
      <Notice title="Demo data">Records marked Demo are fictional examples. Records marked New sign-up came through the registration forms. Only the last 4 digits of an Aadhaar number are stored.</Notice>
      <DemoInstitutions />
      <p><Btn href="/register/education-institute/" tone="green">Register an institution</Btn></p>
    </Section>
    <Section title="Students" alt>
      <DemoStudents />
      <p><Btn href="/register/student/" tone="green">Register a student</Btn></p>
    </Section>
  </>);
}
