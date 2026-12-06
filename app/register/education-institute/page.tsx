import { PageHead, Section, InstitutionNote, Notice } from "@/components/ui";
import RegForm, { OTHER } from "@/components/RegForm";
import { pageMeta, PROGRAMMES } from "@/lib/site";
import { INSTITUTION_TYPES, INSTITUTIONS_BY_TYPE } from "@/lib/assamInstitutions";
export const metadata = pageMeta("Institution Registration", "Register your school, college or university with AGRIKUL.", "/register/education-institute/");
export default function Page() {
  return (<>
    <PageHead title="Institution Registration" sub="For schools, colleges and universities." />
    <Section title="Institution details">
      <InstitutionNote />
      <Notice title="Demo">This is a demo sign-up. Please use test details. Only the last 4 digits of an Aadhaar number are stored, and uploaded files are not saved.</Notice>
      <RegForm demo="institution" title="Institution registration"
        fields={[
          { kind: "select", name: "cat", label: "Institution type", required: true, options: INSTITUTION_TYPES },
          { kind: "combo", name: "name", label: "Institution name", required: true, other: "Name of your institution", hint: "Click or start typing to search. If your institution is not listed, choose Other and type the name.", options: [OTHER], by: { field: "cat", lists: INSTITUTIONS_BY_TYPE, prompt: "institution type" } },
          { kind: "text", name: "reg", label: "Registration number (optional)" },
          { kind: "textarea", name: "address", label: "Institution address", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "principal", label: "Head of institution (principal, director or head)", required: true },
          { kind: "tel", name: "phone", label: "Contact number", required: true },
          { kind: "email", name: "email", label: "Email address (optional)" },
          { kind: "number", name: "students", label: "Number of students", required: true },
          { kind: "text", name: "land", label: "Available land or garden space", hint: "For example: 2,000 sq ft", full: true },
          { kind: "select", name: "water", label: "Water availability", required: true, options: ["Piped water","Borewell or well","Pond or river nearby","Limited","None"] },
          { kind: "textarea", name: "facilities", label: "Existing agricultural facilities" },
          { kind: "checks", name: "programmes", label: "Programmes of interest", options: PROGRAMMES },
          { kind: "textarea", name: "support", label: "Infrastructure and training support needed" },
          { kind: "file", name: "photo", label: "Institution photo", required: true, accept: "image/jpeg,image/png", maxMB: 5, hint: "JPG or PNG, up to 5 MB." },
          { kind: "file", name: "regcert", label: "Registration certificate (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "file", name: "localcert", label: "Local authority certificate", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "consent", name: "consent", label: "I declare that the information is true, that I am authorised to apply for the institution, and that I consent to AGRIKUL contacting us. I understand that final terms are set by a signed agreement." },
        ]} />
    </Section>
  </>);
}
