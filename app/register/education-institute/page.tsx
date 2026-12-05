import { PageHead, Section, DemoBanner, InstitutionNote } from "@/components/ui";
import RegForm, { OTHER } from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
import { ASSAM_INSTITUTIONS } from "@/lib/assamInstitutions";
export const metadata = pageMeta("Education Institute Registration", "Register your school, college, university, ITI, coaching centre or learning centre as an agricultural learning centre (demonstration form).", "/register/institution/");
export default function Page() {
  return (<>
    <PageHead title="Education Institute Registration" sub="For schools, colleges, universities, ITIs and vocational institutes, coaching centres and other learning centres." />
    <Section title="Education institute details">
      <DemoBanner />
      <InstitutionNote />
      <RegForm title="Education institute registration" thanks="Thank you. In the live programme your application ID and status would now be shared with the institution."
        fields={[
          { kind: "combo", name: "name", label: "Institution name (Assam)", required: true, other: "Name of your institution", hint: "Start typing to search colleges, universities and polytechnics. For a school, ITI or any institution not listed, choose Other and type the name.", options: [...ASSAM_INSTITUTIONS, OTHER] },
          { kind: "select", name: "cat", label: "Institution type", required: true, options: ["School","College","University","ITI or vocational institute","Coaching centre","Other learning centre"] },
          { kind: "text", name: "reg", label: "Registration number (optional)" },
          { kind: "textarea", name: "address", label: "Institution address", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "principal", label: "Head of institution (principal, director or head)", required: true },
          { kind: "tel", name: "phone", label: "Contact number", required: true },
          { kind: "email", name: "email", label: "Email address (optional)" },
          { kind: "number", name: "students", label: "Number of students or learners", required: true },
          { kind: "text", name: "land", label: "Available land or garden space", hint: "For example: 2,000 sq ft", full: true },
          { kind: "select", name: "water", label: "Water availability", required: true, options: ["Piped water","Borewell or well","Pond or river nearby","Limited","None"] },
          { kind: "textarea", name: "facilities", label: "Existing agricultural facilities" },
          { kind: "checks", name: "programmes", label: "Interested programme categories", options: ["Organic Farming","Integrated Farming","Fish Farming","Livestock","Smart Agriculture","Entrepreneurship"] },
          { kind: "textarea", name: "support", label: "Required infrastructure and training support" },
          { kind: "file", name: "photo", label: "Institution photo (optional)", accept: "image/jpeg,image/png", maxMB: 5, hint: "JPG or PNG, up to 5 MB. Demo only: nothing is uploaded." },
          { kind: "file", name: "regcert", label: "Registration certificate (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB. Demo only: nothing is uploaded." },
          { kind: "file", name: "localcert", label: "Local authority certificate (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB. Demo only: nothing is uploaded." },
          { kind: "consent", name: "consent", label: "I declare the information is true, I am authorised to apply for the institution, and I consent to ISKUL AGRI INNOVATION contacting us. I understand final terms are set by a signed agreement." },
        ]} />
    </Section>
  </>);
}
