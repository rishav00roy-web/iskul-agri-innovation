import { PageHead, Section, DemoBanner, InstitutionNote } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Institution Registration", "Register your school, college, university, ITI, coaching centre or learning centre as an agricultural learning centre (demonstration form).", "/register/institution/");
export default function Page() {
  return (<>
    <PageHead title="Institution Registration" sub="For schools, colleges, universities, ITIs and vocational institutes, coaching centres and other learning centres." />
    <Section title="Institution details">
      <DemoBanner />
      <InstitutionNote />
      <RegForm title="Institution registration" thanks="Thank you. In the live programme your application ID and status would now be shared with the institution."
        fields={[
          { kind: "text", name: "name", label: "Institution name", required: true },
          { kind: "select", name: "cat", label: "Institution type", required: true, options: ["School","College","University","ITI or vocational institute","Coaching centre","Other learning centre"] },
          { kind: "text", name: "reg", label: "Registration number", required: true },
          { kind: "textarea", name: "address", label: "Institution address", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "principal", label: "Head of institution (principal, director or head)", required: true },
          { kind: "tel", name: "phone", label: "Contact number", required: true },
          { kind: "email", name: "email", label: "Email address", required: true },
          { kind: "number", name: "students", label: "Number of students or learners", required: true },
          { kind: "text", name: "land", label: "Available land or garden space", hint: "For example: 2,000 sq ft", full: true },
          { kind: "select", name: "water", label: "Water availability", required: true, options: ["Piped water","Borewell or well","Pond or river nearby","Limited","None"] },
          { kind: "textarea", name: "facilities", label: "Existing agricultural facilities" },
          { kind: "checks", name: "programmes", label: "Interested programme categories", options: ["Basic Agriculture","Organic Farming","Integrated Farming","Fish Farming","Livestock","Smart Agriculture","Entrepreneurship"] },
          { kind: "textarea", name: "support", label: "Required infrastructure and training support" },
          { kind: "file", name: "docs", label: "Supporting document" },
          { kind: "consent", name: "consent", label: "I declare the information is true, I am authorised to apply for the institution, and I consent to ISKUL AGRI INNOVATION contacting us. I understand final terms are set by a signed agreement." },
        ]} />
    </Section>
  </>);
}
