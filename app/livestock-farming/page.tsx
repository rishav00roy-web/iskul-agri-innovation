import { PageHead, Section, Cards, Ticks, Split, Chips, WelfareNote, ProcureNote, Btn } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("ISKUL Livestock Farming", "Livestock and animal husbandry training: dairy, goat, pig, duck and poultry farming with animal health and welfare.", "/livestock-farming/");
export default function Page() {
  return (<>
    <PageHead title="ISKUL LIVESTOCK FARMING" sub="Responsible animal husbandry: care, health, nutrition and small livestock enterprises." />
    <Section title="Training categories">
      <Split media={<Photo slot="livestock" />}>
        <Chips items={["Cattle rearing","Dairy farming","Goat farming","Pig farming","Duck farming","Poultry farming","Animal nutrition","Fodder production","Animal health and care","Disease prevention","Vaccination awareness","Manure management","Organic fertiliser production","Livestock entrepreneurship"]} />
      </Split>
    </Section>
    <Section title="Modern livestock management" alt>
      <Cards items={[["Scientific dairy farming","Feeding, milking hygiene and herd records."],["Modern cattle sheds","Clean, ventilated and safe housing."],["Goat farming systems","Housing, grazing and feed planning."],["Integrated duck and poultry","Birds working with ponds and crops."],["Animal health monitoring","Routine checks and early signs of illness."],["Digital livestock management","Simple digital records."],["Manure and waste recycling","Turning manure into compost and fertiliser."]]} />
    </Section>
    <Section title="Livestock management dashboard">
      <p className="lead">A preview of the record-keeping screen, using sample data.</p>
      <Ticks items={["Farmer registration and farm profile","Animal species and numbers","Animal health and vaccination records","Feed management","Milk and egg production, and other approved products","Product procurement and payment tracking"]} />
      <Btn href="/dashboards/farm/" tone="green">Preview the farm dashboard</Btn>
      <WelfareNote />
      <ProcureNote />
    </Section>
  </>);
}
