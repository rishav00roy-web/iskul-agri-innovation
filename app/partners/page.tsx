import { PageHead, Section, Cards, Chips, Ticks, Btn, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Trainer and Farmer Partnership", "Join AGRIKUL as an agriculture trainer, expert or partner farmer.", "/partners/");
export default function Page() {
  return (<>
    <PageHead title="Trainer and Farmer Partnership" sub="For qualified professionals who want to teach, and for farmers who want to learn and supply products." />
    <Section title="Agriculture expert and trainer">
      <Split media={<Photo slot="teacher" />}>
        <Chips items={["Agriculture trainers","Agronomists","Horticulture experts","Fish farming specialists","Aquaculture experts","Veterinary and livestock experts","Cattle experts","Smart agriculture specialists","Agricultural entrepreneurs"]} />
        <p>Registration covers your profile, qualifications, experience and specialisation. Your documents are verified, and you can track your application.</p>
        <Btn href="/register/trainer/" tone="green">Join as a trainer</Btn>
      </Split>
    </Section>
    <Section title="Farmer partnership" alt>
      <Split reverse media={<Photo slot="partnership" />}>
        <Ticks items={["Farmer registration and farm details","Agricultural experience and crop information","Fish farming and livestock details","Product availability","Training opportunities and institution interaction programmes","Procurement opportunities and partnership records"]} />
        <p className="small">Procurement opportunities depend on quality, safety and signed agreements. No purchase of any product or quantity is promised.</p>
        <Btn href="/register/farmer/" tone="green">Join as a farmer</Btn>
      </Split>
    </Section>
  </>);
}
