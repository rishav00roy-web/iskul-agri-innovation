import { PageHead, Section, DemoBanner, InvestNote } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Investor Registration", "Register interest in agricultural investment partnerships (demonstration form).", "/register/investor/");
export default function Page() {
  return (<>
    <PageHead title="Investor Registration" sub="Express interest. This is not an offer, an agreement or a commitment." />
    <Section title="Investor details">
      <DemoBanner />
      <InvestNote />
      <RegForm title="Investor registration" thanks="Thank you. In the live programme the team would now contact you to discuss projects, risks and agreement terms. Nothing here is a commitment."
        fields={[
          { kind: "text", name: "name", label: "Investor or organisation name", required: true },
          { kind: "select", name: "type", label: "Organisation type", required: true, options: ["Individual","Company","Education institution or its management","Foundation or trust","Other"] },
          { kind: "text", name: "contact", label: "Contact person", required: true },
          { kind: "tel", name: "phone", label: "Phone", required: true },
          { kind: "email", name: "email", label: "Email", required: true },
          { kind: "textarea", name: "address", label: "Address", required: true },
          { kind: "text", name: "amount", label: "Proposed investment amount (₹)", hint: "An estimate only. Not binding.", required: true },
          { kind: "select", name: "invtype", label: "Investment type", required: true, options: ["Cash","Infrastructure or land access","Equipment","Other agreed resources"] },
          { kind: "select", name: "project", label: "Preferred project", options: ["Institution agriculture farm","Smart farming or hydroponics","Greenhouse or nursery","Mushroom unit","Fish farming unit","Dairy or livestock unit","Poultry unit","Processing centre"] },
          { kind: "text", name: "location", label: "Project location" },
          { kind: "textarea", name: "exp", label: "Investment experience" },
          { kind: "file", name: "docs", label: "Supporting documents" },
          { kind: "consent", name: "consent", label: "I understand that investment is voluntary and contract-based, that no returns are guaranteed or fixed, that I may lose some or all of my investment, and that terms are set by a signed agreement. My legal authority can be verified." },
        ]} />
    </Section>
  </>);
}
