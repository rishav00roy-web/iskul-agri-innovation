import { PageHead, Section, Cards, Chips } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Agriculture Digital Learning Library", "Tutorials, videos and guides organised by age group, skill level and subject.", "/learning-library/");
const subjects: [string, string][] = [["Organic and natural farming","Soil health, compost, natural inputs and growing vegetables and fruit."],["Livestock farming","Housing, feeding, health and care of cattle, goats, poultry and ducks."],["Fishery farming","Ponds and tanks, fish feed, water quality and fish health."],["Kitchen garden guides","Planning, growing and selling produce from a kitchen garden at home."]];
export default function Page() {
  return (<>
    <PageHead title="Agriculture Digital Learning Library" sub="Learning materials organised by age group, skill level and subject." />
    <Section title="Browse by subject">
      <Cards items={subjects} />
    </Section>
    <Section title="Age group and skill level" alt>
      <p className="lead">Every item will carry an age group and a skill level, so students can find material that suits them.</p>
      <h3>Age group</h3><Chips items={["Classes 5 to 7","Classes 8 to 10","Classes 11 and 12","College and university students"]} />
      <h3>Skill level</h3><Chips items={["Beginner","Intermediate","Advanced"]} />
    </Section>
  </>);
}
