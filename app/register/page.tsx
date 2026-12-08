import { PageHead, Section, Teasers } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Registration Forms", "Register your institution or register as a student.", "/register/");
export default function Page() {
  return (<>
    <PageHead title="Registration Forms" sub="Choose the form that fits you." />
    <Section title="Register">
      <Teasers items={[
        { href: "/register/education-institute/", title: "Institution", text: "Schools, colleges and universities." },
        { href: "/register/student/", title: "Student", text: "Enrol in agricultural training. Under 18: parent or guardian consent. Adults: your own consent." } ]} />
    </Section>
  </>);
}
