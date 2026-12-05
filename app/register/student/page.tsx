import { PageHead, Section, DemoBanner, MinorNote } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Student Registration", "Enrol as a student in ISKUL Agri Innovation training (demonstration form).", "/register/student/");
export default function Page() {
  return (<>
    <PageHead title="Student Registration" sub="Enrol in agricultural training through a participating school." />
    <Section title="Student details">
      <DemoBanner />
      <MinorNote />
      <RegForm title="Student registration" thanks="Thank you. In the live programme, the school and your parent or guardian would now be contacted about your enrolment."
        fields={[
          { kind: "text", name: "name", label: "Student full name", required: true },
          { kind: "date", name: "dob", label: "Date of birth", required: true },
          { kind: "text", name: "class", label: "Class", required: true },
          { kind: "text", name: "school", label: "School", required: true },
          { kind: "text", name: "sid", label: "Student identification number (if available)" },
          { kind: "text", name: "guardian", label: "Parent or guardian name", required: true },
          { kind: "tel", name: "gphone", label: "Parent or guardian mobile number", required: true },
          { kind: "textarea", name: "address", label: "Address", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "checks", name: "interests", label: "Agricultural interests", options: ["Vegetables and gardening","Organic farming","Fish farming","Dairy and livestock","Poultry and ducks","Mushrooms","Smart agriculture","Agri business"] },
          { kind: "textarea", name: "exp", label: "Previous agricultural experience (if any)" },
          { kind: "select", name: "prog", label: "Preferred training programme", required: true, options: ["Basic Agriculture","Organic and Natural Farming","Integrated Farming","Smart Agriculture","Agricultural Entrepreneurship"] },
          { kind: "file", name: "photo", label: "Photograph (only where necessary)", hint: "Optional. Demo only: nothing is uploaded." },
          { kind: "consent", name: "consent", label: "I am the parent or guardian, and I consent to this student taking part. I understand participation is voluntary and that my child will not be required to produce goods for training or a certificate." },
        ]} />
    </Section>
  </>);
}
