import { PageHead, Section, Cards, Chips, DemoBanner } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Agriculture Digital Learning Library", "Tutorials, videos and guides organised by age group, skill level and subject.", "/learning-library/");
const subjects: [string, string][] = [["Farming tutorials","Step-by-step agricultural tutorials."],["Farming videos","Short video lessons."],["Smart farming guides","IoT, drones, greenhouses and hydroponics."],["Crop cultivation modules","Crop-by-crop learning modules."],["Soil health resources","Soil testing, composting and care."],["Organic farming lessons","Organic and natural practices."],["Fish farming guides","Ponds, feed and water quality."],["Livestock management guides","Animal care and health."],["Livestock and poultry training","Livestock, egg and poultry basics."],["Integrated farming lessons","Making farm activities work together."],["Entrepreneurship courses","Costing, branding and marketing."]];
export default function Page() {
  return (<>
    <PageHead title="Agriculture Digital Learning Library" sub="Learning materials organised by age group, skill level and subject." />
    <Section title="Browse by subject">
      <DemoBanner>The library structure is shown here. Lesson titles and files will be added later.</DemoBanner>
      <Cards items={subjects} />
    </Section>
    <Section title="Age group and skill level" alt>
      <p className="lead">Every item will carry an age group and a skill level, so students find material that suits them.</p>
      <h3>Age group</h3><Chips items={["Class 5 to 7","Class 8 to 10","Class 11 to 12","Adults and families"]} />
      <h3>Skill level</h3><Chips items={["Beginner","Intermediate","Advanced"]} />
    </Section>
  </>);
}
