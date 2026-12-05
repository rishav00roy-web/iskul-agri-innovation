import { PageHead, Section, Cards, Steps, Chips, Btn, ProcureNote, AgreementNote, Notice } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Schools and LIOS Procurement", "School management features and the LIOS product procurement workflow, with quality standards and agreements.", "/school-management/");
export default function Page() {
  return (<>
    <PageHead title="Schools and LIOS Procurement" sub="How schools manage the programme and how accepted products are collected, checked and paid for." />
    <Section title="School management features">
      <Cards small items={[["Students & training","Student enrolment, training management and progress monitoring."],["People","Trainer coordination and parent communication."],["Home farming","Home farming applications and farm registration."],["Products","Product registration, collection scheduling, and quantity and quality records."],["Money","Procurement management and payment tracking."],["Reports","School-wise reports."]]} />
      <p><Btn href="/register/school/" tone="green">Register your school</Btn> <Btn href="/dashboards/school/" tone="dark">Preview the school dashboard</Btn></p>
    </Section>
    <Section title="LIOS product procurement workflow" alt>
      <Steps items={[["Product registered","A student or family registers the product."],["School verifies","The school verifies the programme records."],["LIOS checks","LIOS checks product availability and specifications."],["Collection scheduled","A collection time is agreed."],["Quality and quantity verified","Weighed and checked on collection."],["Price confirmed","The purchase price is confirmed."],["LIOS purchases","LIOS buys the accepted products."],["Payment recorded","Payment is processed and recorded."],["Tracking","School and family can follow the transaction."]]} />
    </Section>
    <Section title="Potential procurement categories">
      <Chips items={["Fresh vegetables","Fruits","Fresh fish","Mushrooms","Milk and dairy products","Eggs","Approved poultry and livestock products","Nursery plants and seedlings","Compost and agricultural products"]} />
      <Notice title="Quality standards, pricing, quantities, collection and payment">The details below are shown as placeholders until the written procurement policy is final.</Notice>
      <div className="tblw" tabIndex={0} role="region" aria-label="Procurement policy details"><table className="tbl">
        <thead><tr><th scope="col">Item</th><th scope="col">What will be shown here</th></tr></thead>
        <tbody>
          <tr><td>Quality standards</td><td>Published specifications and food-safety requirements per product (to be confirmed).</td></tr>
          <tr><td>Pricing method</td><td>How prices are set and reviewed (to be confirmed).</td></tr>
          <tr><td>Accepted quantities</td><td>Minimum and maximum quantities per product (to be confirmed).</td></tr>
          <tr><td>Collection arrangements</td><td>Collection points, days and packing needs (to be confirmed).</td></tr>
          <tr><td>Payment timelines</td><td>When payment is made after acceptance (to be confirmed).</td></tr>
        </tbody></table></div>
      <ProcureNote />
      <AgreementNote />
    </Section>
  </>);
}
