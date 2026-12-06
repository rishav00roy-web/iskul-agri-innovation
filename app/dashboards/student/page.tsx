import { DashPage, Tiles, Box, Table, Pill, Prog, Bars } from "@/components/DashBits";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Student Dashboard", "Illustrative student dashboard.", "/dashboards/student/");
export default function Page() {
  return (
    <DashPage id="student" title="Student Dashboard" sub="Illustrative view for Student A, Class 8." who="Student A" initials="SA">
      <Tiles items={[["3","Courses enrolled"],["88%","Attendance"],["0","Certificates earned so far"],["Not yet","Home farming status"]]} />
      <div className="twocol">
        <Box title="Course enrolment and completion"><Prog pct={85} label="Organic and Natural Farming" /><Prog pct={45} label="Integrated Farming" /><Prog pct={10} label="Smart Agriculture" /></Box>
        <Box title="Online learning materials"><ul><li>Soil preparation video</li><li>Seed germination guide</li><li>Composting tutorial</li></ul></Box>
      </div>
      <div className="twocol">
        <Box title="Assignments and assessments (2 of 3 passed)"><Table head={["Item","Result"]} rows={[["Soil quiz",<Pill key="a">Passed</Pill>],["Seed germination test",<Pill key="d">Passed</Pill>],["Nursery assignment",<Pill key="b" tone="amber">Due Friday</Pill>]]} /></Box>
        <Box title="Practical activity records"><Table head={["Date","Activity"]} rows={[["Week 1","Prepared seedbed"],["Week 2","Sowed seeds"],["Week 3","Watered and took notes"]]} /></Box>
      </div>
      <Box title="Weekly attendance"><Bars data={[["W1",100],["W2",80],["W3",90],["W4",85]]} label="Attendance percent" unit="%" /></Box>
      <div className="twocol">
        <Box title="Digital certificates"><p>No certificate yet: Organic and Natural Farming is 85% complete. A certificate is issued after the course and practical assessment are finished. It is an ISKUL training certificate, not a government certificate, and never depends on producing goods.</p></Box>
        <Box title="Home farming and project"><p>Students become eligible after the assessment, with parent or guardian involvement. Participation is voluntary.</p><Prog pct={0} label="Home farming application" /><p className="small">Product registration will appear here once the student is eligible.</p></Box>
      </div>
    </DashPage>
  );
}
