import { PageHead, Section, DemoBanner, ProcureNote } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Farmer Registration", "Register as a partner farmer (demonstration form).", "/register/farmer/");
export default function Page() {
  return (<>
    <PageHead title="Farmer Registration" sub="Join as a partner farmer with ISKUL AGRI INNOVATION." />
    <Section title="Farmer and farm details">
      <DemoBanner />
      <ProcureNote />
      <RegForm title="Farmer registration" thanks="Thank you. In the live programme the team would now contact you about training, institution programmes and procurement by LIOS."
        fields={[
          { kind: "text", name: "name", label: "Farmer name", required: true },
          { kind: "tel", name: "phone", label: "Phone", required: true },
          { kind: "text", name: "village", label: "Village and district", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "text", name: "land", label: "Farm size and details", hint: "For example: 2 acres, borewell irrigation", full: true },
          { kind: "number", name: "years", label: "Years of agricultural experience" },
          { kind: "text", name: "crops", label: "Crop information" },
          { kind: "text", name: "fish", label: "Fish farming details (if any)" },
          { kind: "text", name: "livestock", label: "Livestock details (if any)" },
          { kind: "text", name: "products", label: "Products available" },
          { kind: "checks", name: "interest", label: "I am interested in", options: ["Training","Institution interaction programmes","Procurement opportunities"] },
          { kind: "consent", name: "consent", label: "I declare the information is true. I understand that procurement depends on quality, safety and a signed agreement, and that no purchase of any product or quantity is promised." },
        ]} />
    </Section>
  </>);
}
