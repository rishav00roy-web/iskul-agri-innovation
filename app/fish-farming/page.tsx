import { PageHead, Section, Cards, Ticks, Split, Chips, WelfareNote, ProcureNote, Btn } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("ISKUL Fish Farming", "Fish farming and aquaculture training: pond fish farming, biofloc, RAS, aquaponics, water quality and marketing.", "/fish-farming/");
export default function Page() {
  return (<>
    <PageHead title="ISKUL FISH FARMING" sub="Training and projects in fish farming and aquaculture, from the village pond to modern units." />
    <Section title="Training categories">
      <Split media={<Photo slot="fish" />}>
        <Chips items={["Pond fish farming","Scientific fish cultivation","Composite fish farming","Fish seed and hatchery awareness","Fish feed management","Water quality management","Fish health and disease prevention","Biofloc fish farming","RAS (Recirculating Aquaculture System)","Aquaponics","Fish harvesting and marketing"]} />
      </Split>
    </Section>
    <Section title="Fish farming projects" alt>
      <Cards items={[["Home-based fish farming","Small, suitable units with parent or guardian involvement."],["Institution demonstrations","Learning ponds and tanks at schools, colleges and other institutions."],["Small-scale enterprises","Family or group fish farming businesses."],["Modern aquaculture units","Biofloc and RAS style units."],["Integrated fish and vegetable","Using pond water for crops."]]} />
    </Section>
    <Section title="Fish farm management dashboard">
      <p className="lead">A preview of the screen a farm project may use to keep records. It is a demonstration with sample data.</p>
      <Ticks items={["Farmer and pond registration","Fish species and stocking details","Feed and water quality records","Health records and production details","Harvesting schedules","Product registration, LIOS procurement records and payment tracking"]} />
      <Btn href="/dashboards/farm/" tone="green">Preview the farm dashboard</Btn>
      <ProcureNote />
      <WelfareNote />
    </Section>
  </>);
}
