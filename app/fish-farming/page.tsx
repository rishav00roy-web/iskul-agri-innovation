import { PageHead, Section, Cards, Ticks, Split, Chips, WelfareNote, ProcureNote, Btn } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Fishery Farming", "Fishery farming training: pond fish farming, fish feed, water quality, fish health, biofloc, RAS, aquaponics, harvesting and marketing.", "/fish-farming/");
export default function Page() {
  return (<>
    <PageHead title="Fishery Farming" sub="Raise healthy fish, from the village pond to modern tanks." />
    <Section title="What students learn">
      <Split media={<Photo slot="fish" />}>
        <Chips items={["Pond fish farming","Scientific fish cultivation","Composite fish farming","Fish seed and hatchery awareness","Fish feed management","Water quality management","Fish health and disease prevention","Biofloc fish farming","RAS (recirculating aquaculture system)","Aquaponics","Harvesting and marketing"]} />
        <Btn href="/register/student/" tone="green">Register as a student</Btn>
      </Split>
    </Section>
    <Section title="Fishery projects" alt>
      <Cards items={[["Home fish units","Small tanks or ponds suited to the space at home."],["Institution demonstrations","Learning ponds and tanks at schools, colleges and universities."],["Modern aquaculture units","Biofloc and RAS units."],["Fish and vegetables together","Using nutrient-rich pond water to grow crops."]]} />
    </Section>
    <Section title="Fish farm records">
      <p className="lead">The records a fish farm keeps, shown on the sample farm dashboard with illustrative figures.</p>
      <Ticks items={["Pond registration and fish stocking","Feed and water quality records","Fish health records","Harvesting schedules","Produce registration, LIOS buy-back and payment records"]} />
      <Btn href="/dashboards/farm/" tone="green">See the farm dashboard</Btn>
      <ProcureNote />
      <WelfareNote />
    </Section>
  </>);
}
