import { PageHead, Section, DemoBanner } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Contact", "Send a question about ISKUL Agri Innovation (demonstration form).", "/contact/");
export default function Page() {
  return (<>
    <PageHead title="Contact" sub="Questions about institutions, students, investment or partnerships." />
    <Section title="Send a message">
      <DemoBanner>This form does not send anything yet. Real contact details (email, phone, address) will be added before launch.</DemoBanner>
      <RegForm title="Contact" thanks="Thank you. In the live site your message would now reach the programme team."
        fields={[{ kind: "text", name: "name", label: "Name", required: true }, { kind: "email", name: "email", label: "Email", required: true },
          { kind: "select", name: "who", label: "I am a", required: true, options: ["Student or parent","Education institution","Investor","Trainer or expert","Farmer","Other"], full: true },
          { kind: "textarea", name: "msg", label: "Message", required: true }]} />
    </Section>
  </>);
}
