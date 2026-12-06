import { PageHead, Section, Cards, Ticks, Split, Chips, WelfareNote, ProcureNote, Btn } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Livestock Farming", "Livestock farming training: cattle, goats, pigs, ducks and poultry, with animal nutrition, health and welfare.", "/livestock-farming/");
export default function Page() {
  return (<>
    <PageHead title="Livestock Farming" sub="Responsible animal care: housing, feeding, health and small livestock enterprises." />
    <Section title="What students learn">
      <Split media={<Photo slot="livestock" />}>
        <Chips items={["Cattle rearing","Goat farming","Pig farming","Duck farming","Poultry farming","Animal nutrition","Fodder production","Animal health and care","Disease prevention","Vaccination awareness","Manure management","Organic fertiliser production","Livestock entrepreneurship"]} />
      </Split>
    </Section>
    <Section title="Modern livestock management" alt>
      <Cards items={[["Scientific cattle farming","Feeding, milking hygiene and herd records."],["Modern cattle sheds","Clean, ventilated and safe housing."],["Goat farming systems","Housing, grazing and feed planning."],["Integrated duck and poultry farming","Ducks and hens raised alongside ponds and crops."],["Animal health monitoring","Routine checks and spotting early signs of illness."],["Digital livestock management","Keeping simple digital records."],["Manure and waste recycling","Turning manure into compost and fertiliser."]]} />
    </Section>
    <Section title="Livestock records">
      <p className="lead">The records a livestock farm keeps, shown on the sample farm dashboard with illustrative figures.</p>
      <Ticks items={["Farm profile","Animal species and numbers","Animal health and vaccination records","Feed records","Milk, egg and other approved produce","LIOS buy-back and payment records"]} />
      <Btn href="/dashboards/farm/" tone="green">See the farm dashboard</Btn>
      <WelfareNote />
      <ProcureNote />
    </Section>
  </>);
}
