import { PageHead, Section, DemoBanner } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Trainer and Expert Registration", "Register as an agriculture trainer or expert (demonstration form).", "/register/trainer/");
export default function Page() {
  return (<>
    <PageHead title="Trainer and Expert Registration" sub="Share your agricultural expertise with institutions and students." />
    <Section title="Your profile">
      <DemoBanner />
      <RegForm title="Trainer registration" thanks="Thank you. In the live programme your documents would now be verified and you could follow your application status."
        fields={[
          { kind: "text", name: "name", label: "Full name", required: true },
          { kind: "email", name: "email", label: "Email", required: true },
          { kind: "tel", name: "phone", label: "Phone", required: true },
          { kind: "text", name: "district", label: "District and state", required: true },
          { kind: "select", name: "role", label: "I am a", required: true, options: ["Agriculture trainer","Agronomist","Horticulture expert","Fish farming specialist","Aquaculture expert","Veterinary or livestock expert","Dairy farming expert","Smart agriculture specialist","Agricultural entrepreneur"] },
          { kind: "text", name: "quals", label: "Educational qualifications", required: true },
          { kind: "number", name: "years", label: "Years of experience", required: true },
          { kind: "textarea", name: "spec", label: "Specialisation", required: true },
          { kind: "file", name: "docs", label: "Documents for verification" },
          { kind: "consent", name: "consent", label: "I declare the information is true and agree that my documents may be verified. I understand I will work with children only under institution supervision and child-protection rules." },
        ]} />
    </Section>
  </>);
}
