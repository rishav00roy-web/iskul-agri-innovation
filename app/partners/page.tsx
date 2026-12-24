import { PageHead, Section, Cards, Chips, Ticks, Btn, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Trainer and Farmer Partnership", "Join AGRIKUL as an agriculture trainer, expert or partner farmer.", "/partners/");
export default function Page() {
  return (<>
    <PageHead title="Trainer and Farmer Partnership" sub="For qualified professionals who want to teach, and for farmers who want to learn and supply products." />
    <Section title="Agriculture expert and trainer">
      <Split media={<Photo slot="teacher" />}>
        <Chips items={["Organic and natural farming trainers","Agronomists","Livestock and veterinary experts","Fishery and aquaculture experts"]} />
        <p>Registration covers your profile, qualifications, experience and specialisation. Your documents are verified, and you can track your application.</p>
        <Btn href="/contact/">Contact us</Btn>
      </Split>
    </Section>
    <Section title="Farmer partnership" alt id="farmers">
      <Split reverse media={<Photo slot="field-guides" />}>
        <Ticks items={["Farmer registration and farm details","Agricultural experience and crop information","Fishery and livestock details","Product availability","Training opportunities and institution interaction programmes","Selling produce to LIOS and partnership records"]} />
        <p className="small">LIOS buys farmers' products that meet its quality and safety standards, under signed agreements.</p>
        <Btn href="/contact/">Contact us</Btn>
      </Split>
    </Section>
  </>);
}
