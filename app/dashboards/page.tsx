import { PageHead, Section, DemoBanner, Teasers } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Demo Dashboards", "Preview how institution, student, parent, investor and farm project dashboards may look. Sample data only.", "/dashboards/");
export default function Page() {
  return (<>
    <PageHead title="Demo Dashboards" sub="Screens to show how the programme may be managed." />
    <Section title="Choose a dashboard">
      <DemoBanner>These are design previews with made-up sample data. There is no login, and nothing is saved.</DemoBanner>
      <Teasers items={[
        { href: "/dashboards/institution/", title: "Education institute", text: "Applications, students, training schedule, procurement and notifications." },
        { href: "/dashboards/student/", title: "Student", text: "Courses, attendance, assessments, certificates and home farming." },
        { href: "/dashboards/parent/", title: "Parent / Guardian", text: "For students under 18: follow learning and consent." },
        { href: "/dashboards/investor/", title: "Investor", text: "Contributions, reports and statements." },
        { href: "/dashboards/farm/", title: "Farm project", text: "Production, records, procurement and payments." } ]} />
    </Section>
  </>);
}
