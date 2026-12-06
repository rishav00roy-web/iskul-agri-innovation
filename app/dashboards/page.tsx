import { PageHead, Section, Teasers } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Dashboards", "How institution, student, parent, investor and farm project dashboards may look, with illustrative figures.", "/dashboards/");
export default function Page() {
  return (<>
    <PageHead title="Dashboards" sub="Sample screens that show how the programme could be managed." />
    <Section title="Choose a dashboard">
      <Teasers items={[
        { href: "/dashboards/institution/", title: "Education institute", text: "Applications, students, training schedule, procurement and notifications." },
        { href: "/dashboards/student/", title: "Student", text: "Courses, attendance, assessments, certificates and home farming." },
        { href: "/dashboards/parent/", title: "Parent / Guardian", text: "For students under 18: follow learning progress and consent." },
        { href: "/dashboards/investor/", title: "Investor", text: "Contributions, reports and statements." },
        { href: "/dashboards/farm/", title: "Farm project", text: "Production, records, procurement and payments." } ]} />
    </Section>
  </>);
}
