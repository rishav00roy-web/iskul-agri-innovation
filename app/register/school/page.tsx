import { PageHead, Section, DemoBanner } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("School Registration", "Register your school as an agricultural learning centre (demonstration form).", "/register/school/");
export default function Page() {
  return (<>
    <PageHead title="School Registration" sub="Register your school with ISKUL AGRI INNOVATION." />
    <Section title="School details">
      <DemoBanner />
      <RegForm title="School registration" thanks="Thank you. In the live programme your application ID and status would now be shared with the school."
        fields={[
          { kind: "text", name: "name", label: "School name", required: true },
          { kind: "select", name: "cat", label: "School category", required: true, options: ["Primary","Upper primary","Secondary","Higher secondary","Other"] },
          { kind: "text", name: "reg", label: "Registration number", required: true },
          { kind: "textarea", name: "address", label: "School address", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "principal", label: "Principal or headmaster name", required: true },
          { kind: "tel", name: "phone", label: "Contact number", required: true },
          { kind: "email", name: "email", label: "Email address", required: true },
          { kind: "number", name: "students", label: "Number of students", required: true },
          { kind: "text", name: "land", label: "Available land or garden space", hint: "For example: 2,000 sq ft", full: true },
          { kind: "select", name: "water", label: "Water availability", required: true, options: ["Piped water","Borewell or well","Pond or river nearby","Limited","None"] },
          { kind: "textarea", name: "facilities", label: "Existing agricultural facilities" },
          { kind: "checks", name: "programmes", label: "Interested programme categories", options: ["Basic Agriculture","Organic Farming","Integrated Farming","Fish Farming","Livestock","Smart Agriculture","Entrepreneurship"] },
          { kind: "textarea", name: "support", label: "Required infrastructure and training support" },
          { kind: "file", name: "docs", label: "Supporting document" },
          { kind: "consent", name: "consent", label: "I declare the information is true, I am authorised to apply for the school, and I consent to ISKUL AGRI INNOVATION contacting us. I understand final terms are set by a signed agreement." },
        ]} />
    </Section>
  </>);
}
