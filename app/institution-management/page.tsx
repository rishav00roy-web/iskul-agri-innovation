import { PageHead, Section, Split, Cards, Steps, Chips, Btn, ProcureNote, AgreementNote, InstitutionNote, Notice } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Institutions and LIOS Procurement", "How institutions manage the programme, and how LIOS buys accepted products from students, families and institutions under written agreements.", "/institution-management/");
export default function Page() {
  return (<>
    <PageHead title="Institutions and LIOS Procurement" sub="How institutions run the programme, and how LIOS collects, checks, buys and pays for accepted products." />
    <Section title="Institution management features">
      <Split media={<Photo slot="institution" />}>
        <InstitutionNote />
        <p>Institutions run the programme day to day, from enrolment and training to records of what is grown and collected.</p>
      </Split>
      <Cards small items={[["Students & training","Student enrolment, training management and progress monitoring."],["People","Trainer coordination and communication with parents or guardians of students under 18."],["Home farming","Home farming applications and farm registration."],["Products","Product registration, collection scheduling, and quantity and quality records."],["Money","Procurement management and payment tracking."],["Reports","Reports for each institution."]]} />
      <p><Btn href="/register/education-institute/" tone="green">Register your education institute</Btn> <Btn href="/dashboards/institution/" tone="dark">See the institution dashboard</Btn></p>
    </Section>
    <Section title="How LIOS buys products" alt>
      <p className="lead">LIOS purchases accepted products from students, families, farmers and institutions. Each purchase follows written agreements, published quality standards, food-safety rules and legal requirements.</p>
      <Steps items={[["Product registered","A student, family, farmer or institution registers the product."],["Institution verifies","The institution verifies the programme records."],["LIOS checks","LIOS checks product availability and specifications."],["Collection scheduled","A collection time is agreed."],["Quality and quantity verified","Products are weighed and checked on collection."],["Price confirmed","The purchase price is confirmed."],["LIOS purchases","LIOS buys the accepted products."],["Payment recorded","Payment is processed and recorded."],["Tracking","The institution and the seller can follow the transaction."]]} />
    </Section>
    <Section title="What LIOS may buy">
      <Chips items={["Fresh vegetables","Fruits","Fresh fish","Mushrooms","Milk","Eggs","Approved poultry and livestock products","Nursery plants and seedlings","Compost and agricultural products"]} />
      <Notice title="Quality standards, pricing, quantities, collection and payment">The details below are placeholders until the written procurement policy is final.</Notice>
      <div className="tblw" tabIndex={0} role="region" aria-label="Procurement details to be confirmed"><table className="tbl">
        <thead><tr><th scope="col">Item</th><th scope="col">What will be shown here</th></tr></thead>
        <tbody>
          <tr><td>Quality standards</td><td>Published specifications and food-safety requirements for each product (to be confirmed).</td></tr>
          <tr><td>Pricing method</td><td>How prices are set and reviewed (to be confirmed).</td></tr>
          <tr><td>Accepted quantities</td><td>Minimum and maximum quantities for each product (to be confirmed).</td></tr>
          <tr><td>Collection arrangements</td><td>Collection points, days and packing needs (to be confirmed).</td></tr>
          <tr><td>Payment timelines</td><td>When payment is made after acceptance (to be confirmed).</td></tr>
        </tbody></table></div>
      <ProcureNote />
      <AgreementNote />
    </Section>
  </>);
}
