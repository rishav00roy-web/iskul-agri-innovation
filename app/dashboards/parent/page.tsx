import { DashPage, Tiles, Box, Table, Pill, Prog } from "@/components/DashBits";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Parent Dashboard (Demo)", "Demo preview of the parent and guardian dashboard with sample data.", "/dashboards/parent/");
export default function Page() {
  return (
    <DashPage id="parent" title="Parent / Guardian Dashboard" sub="Sample guardian view for Student A, who is under 18 (fictional)." who="Guardian of Student A (sample)" initials="GA">
      <Tiles items={[["Given","Consent status"],["88%","Attendance"],["2 of 3","Assessments passed"],["Voluntary","Participation"]]} />
      <div className="twocol">
        <Box title="Learning progress"><Prog pct={85} label="Organic and Natural Farming" /><Prog pct={45} label="Integrated Farming" /></Box>
        <Box title="Programme participation"><Table head={["Item","Status"]} rows={[["Training","Active"],["Home farming application",<Pill key="a" tone="amber">Not applied</Pill>],["Consent on file",<Pill key="b">Yes</Pill>]]} /></Box>
      </div>
      <Box title="Messages from the institution (sample)"><ul><li>Parents meeting next Saturday.</li><li>Please review the home farming safety guide before applying.</li></ul></Box>
      <Box title="Your rights"><p>Participation is voluntary and you may withdraw consent at any time. Your child is never required to produce goods for training or a certificate.</p></Box>
    </DashPage>
  );
}
