import { PageHead, Section, Cards, Teasers, Btn, Split, WelfareNote } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Agricultural Training", "AGRIKUL training in three programmes: organic and natural farming, livestock farming and fishery farming, with a practical assessment and a training certificate.", "/agricultural-education/");
export default function Page() {
  return (<>
    <PageHead title="Agricultural Training" sub="Three programmes. Hands-on training. A certificate when you finish." />
    <Section title="How training works">
      <Split media={<Photo slot="agri-farm" />}>
        <p>Students train at their school, college or university. Each programme mixes lessons with supervised practical work, and ends with a practical assessment and a training certificate.</p>
        <Btn href="/register/student/" tone="green">Register as a student</Btn>
      </Split>
    </Section>
    <Section title="Choose one of three programmes" alt>
      <Teasers items={[
        { href: "/organic-farming/", title: "Organic and Natural Farming", text: "Soil health, compost, natural inputs, and vegetables and fruit grown without chemicals." },
        { href: "/livestock-farming/", title: "Livestock Farming", text: "Housing, feeding and caring for cattle, goats, poultry and ducks." },
        { href: "/fish-farming/", title: "Fishery Farming", text: "Ponds and tanks, fish feed, water quality and fish health." },
      ]} />
    </Section>
    <Section title="How training is managed">
      <Cards small items={[["Online lessons and videos","Lessons students can follow in the digital library."],["Practical schedules","Training timetables and trainer assignments."],["Attendance","Attendance records for every session."],["Assignments and assessments","Written assignments and practical assessments."],["Final evaluation","A final evaluation at the end of each programme."],["Certificates","Training certificates issued by ISKUL INDIA. These are not government certificates."]]} />
      <WelfareNote />
      <p><Btn href="/learning-library/">Digital learning library</Btn> <Btn href="/dashboards/student/" tone="dark">See the student dashboard</Btn></p>
    </Section>
  </>);
}
