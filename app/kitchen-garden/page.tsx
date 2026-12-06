import { PageHead, Section, Cards, Btn, Split } from "@/components/ui";
import Journey from "@/components/Journey";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Student Kitchen Garden Programme", "Train at your school, college or university, grow at home, and earn while you learn: LIOS buys back the produce so students can help pay for their education.", "/kitchen-garden/");
export default function Page() {
  return (<>
    <PageHead title="Student Kitchen Garden Programme" sub="Learn at your institution. Grow at home. Earn for your education." />
    <Section title="The idea">
      <Split media={<Photo slot="home-garden" />}>
        <p className="lead">Students train in one of three programmes: organic and natural farming, livestock farming or fishery farming. After passing their assessment, they can start a kitchen garden at home. LIOS buys back the produce, so students earn while they learn and can help pay for their own education.</p>
        <Btn href="/register/student/" tone="green">Register as a student</Btn>
      </Split>
    </Section>
    <Section title="The ten steps" alt>
      <Journey steps={[
        { phase: "school", title: "Enrolment", text: "The student enrols through their school, college or university." },
        { phase: "school", title: "Agricultural training", text: "The student trains in their chosen programme through lessons and supervised practical work." },
        { phase: "school", title: "Assessment and certificate", text: "The student passes a practical assessment and receives a training certificate." },
        { phase: "home", title: "Kitchen garden application", text: "The student applies through their institution to start a kitchen garden at home in their chosen programme." },
        { phase: "home", title: "Site check", text: "The programme team checks the space and water available at home to make sure the plan is suitable." },
        { phase: "home", title: "Farming support", text: "Approved students receive a farming plan, technical guidance and access to available inputs." },
        { phase: "home", title: "Growing", text: "The student grows and looks after their kitchen garden, with guidance from trainers." },
        { phase: "market", title: "Produce registration", text: "The student registers their produce with its quantity and quality." },
        { phase: "market", title: "LIOS buy-back", text: "LIOS checks the produce and buys back what it accepts, under a written agreement." },
        { phase: "market", title: "Payment for education", text: "The student is paid and every sale is recorded digitally. The money can go towards their education costs." },
      ]} />
    </Section>
    <Section title="Why it matters">
      <Cards small items={[["Earn while you learn","Students earn from what they grow and can help pay for their own education."],["Healthier food","Families eat fresh food grown without chemical fertilisers or pesticides."],["Better for nature","Organic methods help protect soil and biodiversity and can lower the carbon footprint of food."]]} />
      <p><Btn href="/dashboards/student/" tone="dark">See the student dashboard</Btn> <Btn href="/dashboards/parent/" tone="dark">See the parent dashboard</Btn></p>
    </Section>
  </>);
}
