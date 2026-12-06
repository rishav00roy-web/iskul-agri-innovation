import { PageHead, Section, Split, Cards, Steps, Chips, Btn, ProcureNote, AgreementNote, InstitutionNote, Notice } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Institutions and LIOS Buy-back", "How institutions manage the programme, and how LIOS buys back the produce and sells it on the market.", "/institution-management/");
export default function Page() {
  return (<>
    <PageHead title="Institutions and LIOS Buy-back" sub="How institutions run the programme, and how LIOS buys back the produce and sells it on the market." />
    <Section title="Institution management features">
      <Split media={<Photo slot="institution" />}>
        <InstitutionNote />
        <p>Institutions run the programme day to day, from enrolment and training to records of what is grown and collected.</p>
      </Split>
      <Cards small items={[["Students and training","Student enrolment, training management and progress monitoring."],["People","Trainer coordination and communication with parents or guardians of students under 18."],["Kitchen gardens","Kitchen garden applications and registration."],["Products","Product registration, collection scheduling, and quantity and quality records."],["Money","Procurement management and payment tracking."],["Reports","Reports for each institution."]]} />
      <p><Btn href="/register/education-institute/" tone="green">Register your institution</Btn> <Btn href="/dashboards/institution/" tone="dark">See the institution dashboard</Btn></p>
    </Section>
    <Section title="How the LIOS buy-back works" alt>
      <p className="lead">LIOS buys back the produce and sells it on the market. The money is paid to the student and every sale is recorded.</p>
      <Steps items={[["Produce registered","The student registers the produce with its quantity and quality."],["Institution checks","The institution checks the programme records."],["Collection","A collection time is agreed."],["LIOS buys back","LIOS buys back the produce."],["Sold on the market","LIOS sells the produce on the market."],["Payment recorded","The student is paid and the sale is recorded digitally."]]} />
    </Section>
    <Section title="What LIOS buys">
      <Chips items={["Fresh vegetables","Fruits","Fresh fish","Milk","Eggs","Approved poultry and livestock products","Nursery plants and seedlings","Compost and agricultural products"]} />
      <Notice title="Quality standards, pricing, quantities, collection and payment">The details below are placeholders until the buy-back policy is final.</Notice>
      <div className="tblw" tabIndex={0} role="region" aria-label="Buy-back details to be confirmed"><table className="tbl">
        <thead><tr><th scope="col">Item</th><th scope="col">What will be shown here</th></tr></thead>
        <tbody>
          <tr><td>Quality standards</td><td>Quality checks for each product (to be confirmed).</td></tr>
          <tr><td>Pricing method</td><td>How prices are set and reviewed (to be confirmed).</td></tr>
          <tr><td>Quantities</td><td>How quantities are recorded for each product (to be confirmed).</td></tr>
          <tr><td>Collection arrangements</td><td>Collection points, days and packing needs (to be confirmed).</td></tr>
          <tr><td>Payment timelines</td><td>When the student is paid after collection (to be confirmed).</td></tr>
        </tbody></table></div>
      <ProcureNote />
      <AgreementNote />
    </Section>
  </>);
}
