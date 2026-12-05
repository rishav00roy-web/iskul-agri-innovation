import { PageHead, Section, DemoBanner, Teasers } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Registration Forms", "Register as an education institute, student, investor, trainer or farmer (demonstration forms).", "/register/");
export default function Page() {
  return (<>
    <PageHead title="Registration Forms" sub="Choose who you are." />
    <Section title="Register">
      <DemoBanner>These forms check your entries in the browser and show a thank-you message. They do not send or store anything.</DemoBanner>
      <Teasers items={[
        { href: "/register/student/", title: "Student", text: "Enrol in agricultural training. Under 18: parent or guardian consent. Adults: your own consent." },
        { href: "/register/institution/", title: "Education institute", text: "Schools, colleges, universities, ITIs, coaching and other learning centres." },
        { href: "/register/investor/", title: "Investor", text: "Voluntary, contract-based investment interest." },
        { href: "/register/trainer/", title: "Trainer or expert", text: "Agriculture professionals who want to teach." },
        { href: "/register/farmer/", title: "Farmer", text: "Farmers who want to take part and supply." } ]} />
    </Section>
  </>);
}
