import { PageHead, Section, Teasers } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Registration Forms", "Register your institution, register as a student, or join as an investor, trainer or farmer.", "/register/");
export default function Page() {
  return (<>
    <PageHead title="Registration Forms" sub="Choose the form that fits you." />
    <Section title="Register">
      <Teasers items={[
        { href: "/register/education-institute/", title: "Institution", text: "Schools, colleges and universities." },
        { href: "/register/student/", title: "Student", text: "Enrol in agricultural training. Under 18: parent or guardian consent. Adults: your own consent." },
        { href: "/register/investor/", title: "Investor", text: "Voluntary, contract-based investment interest.", soon: true },
        { href: "/register/farmer/", title: "Farmer", text: "Farmers who want to take part and supply products.", soon: true },
        { href: "/register/trainer/", title: "Trainer or expert", text: "Agriculture professionals who want to teach.", soon: true } ]} />
    </Section>
  </>);
}
