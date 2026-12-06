import { PageHead, Section } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Contact", "Send a question about AGRIKUL.", "/contact/");
export default function Page() {
  return (<>
    <PageHead title="Contact" sub="Questions about institutions, students, investment or partnerships." />
    <Section title="Send a message">
      <RegForm variant="contact" title="Contact"
        fields={[{ kind: "text", name: "name", label: "Name", required: true }, { kind: "email", name: "email", label: "Email", required: true },
          { kind: "select", name: "who", label: "I am a", required: true, options: ["Student or parent","Education institution","Investor","Trainer or expert","Farmer","Other"], full: true },
          { kind: "textarea", name: "msg", label: "Message", required: true }]} />
    </Section>
    <Section title="Contact details" alt>
      <ul><li>Email: to be added</li><li>Phone: to be added</li><li>Address: to be added</li></ul>
    </Section>
  </>);
}
