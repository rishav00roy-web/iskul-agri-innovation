import { PageHead, Section, InstitutionNote } from "@/components/ui";
import RegForm, { OTHER } from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
import { INSTITUTION_TYPES, INSTITUTIONS_BY_TYPE, AFFILIATING_UNIVERSITIES } from "@/lib/assamInstitutions";
export const metadata = pageMeta("Education Institute Registration", "Register your school, college, university, ITI, coaching centre or learning centre as an agricultural learning centre.", "/register/education-institute/");
export default function Page() {
  return (<>
    <PageHead title="Education Institute Registration" sub="For schools, colleges, universities, ITIs and vocational institutes, coaching centres and other learning centres." />
    <Section title="Education institute details">
      <InstitutionNote />
      <RegForm title="Education institute registration"
        fields={[
          { kind: "select", name: "cat", label: "Institution type", required: true, options: INSTITUTION_TYPES },
          { kind: "combo", name: "name", label: "Institution name (Assam)", required: true, other: "Name of your institution", hint: "Click or start typing to search. If your institution is not listed, choose Other and type the name.", options: [OTHER], by: { field: "cat", lists: INSTITUTIONS_BY_TYPE, prompt: "institution type" } },
          { kind: "combo", name: "univ", label: "Affiliated university", required: true, other: "Name of the university", hint: "The university your college is affiliated to. If it is not listed, choose Other and type the name.", options: [...AFFILIATING_UNIVERSITIES, OTHER], showIf: ["cat", ["College"]] },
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
          { kind: "checks", name: "programmes", label: "Programmes of interest", options: ["Organic Farming","Integrated Farming","Livestock","Smart Agriculture","Entrepreneurship"] },
          { kind: "textarea", name: "support", label: "Infrastructure and training support needed" },
          { kind: "file", name: "photo", label: "Institution photo (optional)", accept: "image/jpeg,image/png", maxMB: 5, hint: "JPG or PNG, up to 5 MB." },
          { kind: "file", name: "regcert", label: "Registration certificate (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "file", name: "localcert", label: "Local authority certificate (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "consent", name: "consent", label: "I declare that the information is true, that I am authorised to apply for the institution, and that I consent to AGRIKUL contacting us. I understand that final terms are set by a signed agreement." },
        ]} />
    </Section>
  </>);
}
