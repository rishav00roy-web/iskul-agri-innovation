import { PageHead, Section, Cards, Ticks, Split, Chips, WelfareNote, ProcureNote, Btn } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("ISKUL Livestock Farming", "Livestock training: cattle, goats, pigs, ducks, poultry and fish, with animal health, welfare and water quality.", "/livestock-farming/");
export default function Page() {
  return (<>
    <PageHead title="ISKUL LIVESTOCK FARMING" sub="Responsible animal husbandry and fish farming: care, health, nutrition and small livestock enterprises." />
    <Section title="Training categories">
      <Split media={<Photo slot="livestock" />}>
        <Chips items={["Cattle rearing","Goat farming","Pig farming","Duck farming","Poultry farming","Fish farming","Animal nutrition","Fodder production","Animal health and care","Disease prevention","Vaccination awareness","Manure management","Organic fertiliser production","Livestock entrepreneurship"]} />
      </Split>
    </Section>
    <Section title="Modern livestock management" alt>
      <Cards items={[["Scientific cattle farming","Feeding, milking hygiene and herd records."],["Modern cattle sheds","Clean, ventilated and safe housing."],["Goat farming systems","Housing, grazing and feed planning."],["Integrated duck and poultry farming","Ducks and hens raised alongside ponds and crops."],["Animal health monitoring","Routine checks and spotting early signs of illness."],["Digital livestock management","Keeping simple digital records."],["Manure and waste recycling","Turning manure into compost and fertiliser."]]} />
    </Section>
    <Section title="Fish farming">
      <Split media={<Photo slot="fish" />}>
        <p className="lead">Fish farming is part of livestock training, from the village pond to modern aquaculture units.</p>
        <Chips items={["Pond fish farming","Scientific fish cultivation","Composite fish farming","Fish seed and hatchery awareness","Fish feed management","Water quality management","Fish health and disease prevention","Biofloc fish farming","RAS (Recirculating Aquaculture System)","Aquaponics","Fish harvesting and marketing"]} />
      </Split>
    </Section>
    <Section title="Fish farming projects" alt>
      <Cards items={[["Home-based fish farming","Small, suitable units with parent or guardian involvement."],["Institution demonstrations","Learning ponds and tanks at schools, colleges and other institutions."],["Small-scale enterprises","Family or group fish farming businesses."],["Modern aquaculture units","Biofloc and RAS-style units."],["Integrated fish and vegetable farming","Using pond water to grow crops."]]} />
    </Section>
    <Section title="Livestock management dashboard">
      <p className="lead">The screen a farm project could use to keep records, shown here with illustrative figures.</p>
      <Ticks items={["Farmer registration and farm profile","Animal species and numbers, including ponds and fish stocking","Animal health and vaccination records","Feed and water quality records","Milk, egg and fish production, and other approved products","Harvesting schedules","Product procurement and payment tracking"]} />
      <Btn href="/dashboards/farm/" tone="green">See the farm dashboard</Btn>
      <WelfareNote />
      <ProcureNote />
    </Section>
  </>);
}
