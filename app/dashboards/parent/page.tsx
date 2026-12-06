import { DashPage, Tiles, Box, Table, Pill, Prog } from "@/components/DashBits";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Parent Dashboard", "Illustrative parent and guardian dashboard.", "/dashboards/parent/");
export default function Page() {
  return (
    <DashPage id="parent" title="Parent / Guardian Dashboard" sub="Illustrative guardian view for Student A, who is under 18." who="Guardian of Student A" initials="GA">
      <Tiles items={[["Given","Consent status"],["88%","Attendance"],["2 of 3","Assessments passed"],["Voluntary","Participation"]]} />
      <div className="twocol">
        <Box title="Learning progress: Organic and Natural Farming"><Prog pct={85} label="Soil health and compost" /><Prog pct={45} label="Seeds and nursery" /></Box>
        <Box title="Programme participation"><Table head={["Item","Status"]} rows={[["Training","Active"],["Kitchen garden application",<Pill key="a" tone="amber">Not applied</Pill>],["Consent on file",<Pill key="b">Yes</Pill>]]} /></Box>
      </div>
      <Box title="Messages from the institution"><ul><li>Parents' meeting next Saturday.</li><li>Please review the kitchen garden safety guide before applying.</li></ul></Box>
      <Box title="Your rights"><p>Participation is voluntary and you may withdraw consent at any time. Your child is never required to produce goods to receive training or a certificate.</p></Box>
    </DashPage>
  );
}
