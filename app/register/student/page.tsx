import { PageHead, Section } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { INSTITUTION_TYPES } from "@/lib/assamInstitutions";
import { pageMeta, PROGRAMMES } from "@/lib/site";
import { DEMO_INSTITUTIONS, institutionsByType } from "@/lib/demo";
import { Notice } from "@/components/ui";
export const metadata = pageMeta("Student Registration", "Register as a student for AGRIKUL training through your school, college or university.", "/register/student/");
export default function Page() {
  return (<>
    <PageHead title="Student Registration" sub="Register for agricultural training through your school, college or university." />
    <Section title="Student details">
      <Notice title="Demo">This is a demo sign-up. Please use test details. Only the last 4 digits of an Aadhaar number are stored, and uploaded files are not saved.</Notice>
      <RegForm demo="student" title="Student registration"
        fields={[
          { kind: "text", name: "name", label: "Student full name", required: true },
          { kind: "date", name: "dob", label: "Date of birth", required: true },
          { kind: "select", name: "age", label: "The student is", required: true, options: ["Under 18","18 or older"] },
          { kind: "select", name: "insttype", label: "Institution type", required: true, options: INSTITUTION_TYPES },
          { kind: "combo", name: "institution", label: "Institution name", required: true, noOther: true, other: "", hint: "Only institutions that have signed up with AGRIKUL are listed.", options: [], by: { field: "insttype", lists: institutionsByType(DEMO_INSTITUTIONS), prompt: "institution type" } },
          { kind: "aadhaar", name: "aadhaar", label: "Aadhaar number", required: true, hint: "Used only to verify identity." },
          { kind: "text", name: "class", label: "Class, course or year", required: true },
          { kind: "text", name: "sid", label: "Student ID number (if available)" },
          { kind: "text", name: "guardian", label: "Parent or guardian name (required if under 18)", requiredIf: ["age", "Under 18"] },
          { kind: "tel", name: "gphone", label: "Parent or guardian phone number (required if under 18)", requiredIf: ["age", "Under 18"] },
          { kind: "email", name: "email", label: "Email address (optional)" },
          { kind: "textarea", name: "address", label: "Address", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "textarea", name: "exp", label: "Previous agricultural experience (if any)" },
          { kind: "select", name: "prog", label: "Training programme", required: true, options: PROGRAMMES },
          { kind: "file", name: "photo", label: "Student photograph (optional)", accept: "image/jpeg,image/png", maxMB: 5, hint: "A photo of the student. JPG or PNG, up to 5 MB." },
          { kind: "file", name: "schoolid", label: "School or institution ID (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "file", name: "aadhaarcopy", label: "Aadhaar card, masked copy (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "Upload a masked copy, with the first 8 digits hidden. JPG, PNG or PDF, up to 5 MB." },
          { kind: "consent", name: "consent", label: "Consent. If the student is under 18, I am the parent or guardian and I consent to the student taking part. If the student is 18 or older, I am the student and I give my own consent. Participation is voluntary, and the student will not be required to produce goods for training or a certificate." },
        ]} />
    </Section>
  </>);
}
