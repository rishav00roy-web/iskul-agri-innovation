import { PageHead, Section, Chips, MinorNote, Btn, Split, Notice } from "@/components/ui";
import Journey from "@/components/Journey";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Student Home Farming Programme", "Learn at your institution, grow at home: a voluntary, supervised path from agricultural training to suitable home farming.", "/home-farming/");
export default function Page() {
  return (<>
    <PageHead title="Student Home Farming Programme" sub="LEARN AT YOUR INSTITUTION – GROW AT HOME." />
    <Section title="The idea">
      <Split media={<Photo slot="home-garden" />}>
        <p className="lead">After successfully completing the relevant agricultural training and assessment, eligible students can apply to start suitable agricultural activities at home, with the involvement and supervision of their parents or guardians.</p>
        <Btn href="/register/student/" tone="green">Enrol as a student</Btn>
      </Split>
      <MinorNote />
    </Section>
    <Section title="The ten steps" alt>
      <Journey steps={[
        { phase: "school", title: "Student enrolment", text: "The student registers through a participating institution: a school, college, ITI or other learning centre." },
        { phase: "school", title: "Agricultural training", text: "Theoretical and practical agricultural education." },
        { phase: "school", title: "Assessment and certification", text: "The student completes the required training and practical assessment." },
        { phase: "home", title: "Home farming application", text: "The student submits an application. For students under 18, a parent or guardian applies with them." },
        { phase: "home", title: "Farm assessment", text: "The programme team looks at available space, water, family support and suitability." },
        { phase: "home", title: "Farming support", text: "Eligible participants receive an approved farming plan, technical guidance and access to available inputs or support." },
        { phase: "home", title: "Home production", text: "The family carries out the approved activity." },
        { phase: "market", title: "Product registration", text: "Eligible products are registered with quantity, quality and production details." },
        { phase: "market", title: "LIOS procurement", text: "LIOS buys accepted products from the student or family under written agreements, quality standards and legal requirements, with the institution coordinating the administration. No purchase of any product or quantity is promised." },
        { phase: "market", title: "Payment and records", text: "Digital records of collection, quality checks, weighing, pricing and payment." },
      ]} />
    </Section>
    <Section title="Suggested home farming activities">
      <Chips items={["Vegetable cultivation","Kitchen gardening","Nursery and seedlings","Mushroom cultivation","Fruit cultivation","Small-scale fish farming","Duck and poultry farming","Goat farming","Compost production","Other suitable family-supported activities"]} />
      <Notice title="Voluntary, supervised, never required" green>All activities are voluntary, age-appropriate and supervised by parents or guardians. Students are not employed as commercial farm labour, and are never required to produce goods to receive education, training or certificates. Training and certificates are kept entirely separate from any home production or sale. LIOS does not promise that any product or quantity will be bought.</Notice>
      <p><Btn href="/dashboards/student/" tone="dark">Preview the student dashboard</Btn> <Btn href="/dashboards/parent/" tone="dark">Preview the parent dashboard</Btn></p>
    </Section>
  </>);
}
