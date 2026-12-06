import { PageHead, Section } from "@/components/ui";
import RegForm, { OTHER } from "@/components/RegForm";
import { INSTITUTION_TYPES, INSTITUTIONS_BY_TYPE, AFFILIATING_UNIVERSITIES } from "@/lib/assamInstitutions";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Student Registration", "Enrol as a student in AGRIKUL training through your school, college or other institution.", "/register/student/");
export default function Page() {
  return (<>
    <PageHead title="Student Registration" sub="Enrol in agricultural training through a participating institution." />
    <Section title="Student details">
      <RegForm title="Student registration"
        fields={[
          { kind: "text", name: "name", label: "Student full name", required: true },
          { kind: "date", name: "dob", label: "Date of birth", required: true },
          { kind: "select", name: "age", label: "The student is", required: true, options: ["Under 18","18 or older"] },
          { kind: "select", name: "insttype", label: "Institution type", required: true, options: INSTITUTION_TYPES },
          { kind: "combo", name: "institution", label: "Institution (Assam)", required: true, other: "Name of your institution", hint: "Click or start typing to search. If your institution is not listed, choose Other and type the name.", options: [OTHER], by: { field: "insttype", lists: INSTITUTIONS_BY_TYPE, prompt: "institution type" } },
          { kind: "combo", name: "univ", label: "Affiliated university (if you know it)", other: "Name of the university", hint: "The university your college is affiliated to.", options: [...AFFILIATING_UNIVERSITIES, OTHER], showIf: ["insttype", ["College"]] },
          { kind: "aadhaar", name: "aadhaar", label: "Aadhaar number", required: true, hint: "Asked only to verify identity. Please enter it only when registration opens." },
          { kind: "text", name: "class", label: "Class, course or year", required: true },
          { kind: "text", name: "sid", label: "Student ID number (if available)" },
          { kind: "text", name: "guardian", label: "Parent or guardian name (required if under 18)", requiredIf: ["age", "Under 18"] },
          { kind: "tel", name: "gphone", label: "Parent or guardian mobile (required if under 18)", requiredIf: ["age", "Under 18"] },
          { kind: "tel", name: "sphone", label: "Student mobile number (required if 18 or older)", requiredIf: ["age", "18 or older"] },
          { kind: "email", name: "email", label: "Email address (optional)" },
          { kind: "textarea", name: "address", label: "Address", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "checks", name: "interests", label: "Agricultural interests", options: ["Organic farming","Livestock","Smart agriculture","Agribusiness"] },
          { kind: "textarea", name: "exp", label: "Previous agricultural experience (if any)" },
          { kind: "select", name: "prog", label: "Preferred training programme", required: true, options: ["Organic and Natural Farming","Integrated Farming","Smart Agriculture","Agricultural Entrepreneurship"] },
          { kind: "file", name: "photo", label: "Student photograph (optional)", accept: "image/jpeg,image/png", maxMB: 5, hint: "A photo of the student. JPG or PNG, up to 5 MB." },
          { kind: "file", name: "schoolid", label: "School or institution ID (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "file", name: "aadhaarcopy", label: "Aadhaar card, masked copy", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "Upload a masked copy, with the first 8 digits hidden. JPG, PNG or PDF, up to 5 MB." },
          { kind: "consent", name: "consent", label: "Consent. If the student is under 18, I am the parent or guardian and I consent to the student taking part. If the student is 18 or older, I am the student and I give my own consent. Participation is voluntary, and the student will not be required to produce goods for training or a certificate." },
        ]} />
    </Section>
  </>);
}
