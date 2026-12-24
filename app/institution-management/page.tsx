import { PageHead, Section, Split, Cards, Steps, Chips, Btn, ProcureNote, AgreementNote, InstitutionNote, Notice } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Institutions and LIOS Buy-back", "How institutions manage the programme, and how LIOS buys back the produce and sells it on the market.", "/institution-management/");
export default function Page() {
  return (<>
    <PageHead title="Institutions and LIOS Buy-back" sub="How institutions run the programme, and how LIOS buys back the produce and sells it on the market." />
    <Section title="Institution management features">
      <Split media={<Photo slot="field-session" />}>
        <InstitutionNote />
        <p>Institutions run the programme day to day, from enrolment and training to records of what is grown and collected.</p>
      </Split>
      <Cards small items={[["Students and training","Student enrolment, training management and progress monitoring."],["People","Trainer coordination and communication with parents or guardians of students under 18."],["Kitchen gardens","Kitchen garden applications and registration."],["Products","Product registration, collection scheduling, and quantity and quality records."],["Money","LIOS buy-back and payment tracking."],["Reports","Reports for each institution."]]} />
      <p><Btn href="/register/education-institute/" tone="green">Register your institution</Btn></p>
    </Section>
    <Section title="How the LIOS buy-back works" alt>
      <p className="lead">LIOS buys back the produce and sells it on the market. The money is paid to the student and every sale is recorded.</p>
      <Steps items={[["Produce registered","The student registers the produce with its quantity and quality."],["Institution checks","The institution checks the programme records."],["Collection","A collection time is agreed."],["LIOS buys back","LIOS buys back the produce."],["Sold on the market","LIOS sells the produce on the market."],["Payment recorded","The student is paid and the sale is recorded digitally."]]} />
    </Section>
    <Section title="What LIOS buys">
      <Chips items={["Fresh vegetables","Fruits","Fresh fish","Milk","Eggs","Approved poultry and livestock products","Nursery plants and seedlings","Compost and agricultural products"]} />
      <ProcureNote />
      <AgreementNote />
    </Section>
  </>);
}
