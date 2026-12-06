import { DashPage, Tiles, Box, Table, Pill, Prog, Bars } from "@/components/DashBits";
import { pageMeta } from "@/lib/site";
import { LatestStudent } from "@/components/DemoList";
export const metadata = pageMeta("Student Dashboard", "Illustrative student dashboard.", "/dashboards/student/");
export default function Page() {
  return (
    <DashPage id="student" title="Student Dashboard" sub="Illustrative view for Student A, Class 8." who="Student A" initials="SA">
      <Tiles items={[["Organic and Natural Farming","Programme"],["88%","Attendance"],["0","Certificates earned so far"],["Not yet","Kitchen garden status"]]} />
      <Box title="Registration (demo)"><LatestStudent /></Box>
      <div className="twocol">
        <Box title="Programme progress"><Prog pct={85} label="Soil health and compost" /><Prog pct={45} label="Seeds and nursery" /><Prog pct={10} label="Natural pest control" /></Box>
        <Box title="Online learning materials"><ul><li>Soil preparation video</li><li>Seed germination guide</li><li>Composting tutorial</li></ul></Box>
      </div>
      <div className="twocol">
        <Box title="Assignments and assessments (2 of 3 passed)"><Table head={["Item","Result"]} rows={[["Soil quiz",<Pill key="a">Passed</Pill>],["Seed germination test",<Pill key="d">Passed</Pill>],["Nursery assignment",<Pill key="b" tone="amber">Due Friday</Pill>]]} /></Box>
        <Box title="Practical activity records"><Table head={["Date","Activity"]} rows={[["Week 1","Prepared seedbed"],["Week 2","Sowed seeds"],["Week 3","Watered and took notes"]]} /></Box>
      </div>
      <Box title="Weekly attendance"><Bars data={[["W1",100],["W2",80],["W3",90],["W4",85]]} label="Attendance percent" unit="%" /></Box>
      <div className="twocol">
        <Box title="Digital certificates"><p>No certificate yet. A certificate is issued after the programme and practical assessment are finished. It is an ISKUL INDIA training certificate, not a government certificate, and never depends on producing goods.</p></Box>
        <Box title="Kitchen garden"><p>Students can apply through their institution after passing the assessment. Participation is voluntary.</p><Prog pct={0} label="Kitchen garden application" /><p className="small">Produce registration and LIOS buy-back payments will appear here once the kitchen garden starts.</p></Box>
      </div>
    </DashPage>
  );
}
