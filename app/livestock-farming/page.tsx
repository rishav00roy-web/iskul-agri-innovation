import { PageHead, Section, Cards, Ticks, Split, Chips, WelfareNote, ProcureNote, Btn } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("ISKUL Livestock Farming", "Livestock and animal husbandry training: cattle, goat, pig, duck and poultry farming with animal health and welfare.", "/livestock-farming/");
export default function Page() {
  return (<>
    <PageHead title="ISKUL LIVESTOCK FARMING" sub="Responsible animal husbandry: care, health, nutrition and small livestock enterprises." />
    <Section title="Training categories">
      <Split media={<Photo slot="livestock" />}>
        <Chips items={["Cattle rearing","Goat farming","Pig farming","Duck farming","Poultry farming","Animal nutrition","Fodder production","Animal health and care","Disease prevention","Vaccination awareness","Manure management","Organic fertiliser production","Livestock entrepreneurship"]} />
      </Split>
    </Section>
    <Section title="Modern livestock management" alt>
      <Cards items={[["Scientific cattle farming","Feeding, milking hygiene and herd records."],["Modern cattle sheds","Clean, ventilated and safe housing."],["Goat farming systems","Housing, grazing and feed planning."],["Integrated duck and poultry farming","Ducks and hens raised alongside ponds and crops."],["Animal health monitoring","Routine checks and spotting early signs of illness."],["Digital livestock management","Keeping simple digital records."],["Manure and waste recycling","Turning manure into compost and fertiliser."]]} />
    </Section>
    <Section title="Livestock management dashboard">
      <p className="lead">The screen a farm project could use to keep records, shown here with illustrative figures.</p>
      <Ticks items={["Farmer registration and farm profile","Animal species and numbers","Animal health and vaccination records","Feed management","Milk and egg production, and other approved products","Product procurement and payment tracking"]} />
      <Btn href="/dashboards/farm/" tone="green">See the farm dashboard</Btn>
      <WelfareNote />
      <ProcureNote />
    </Section>
  </>);
}
