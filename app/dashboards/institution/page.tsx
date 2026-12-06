import { DashPage, Tiles, Box, Table, Pill, Prog, Bars } from "@/components/DashBits";
import { pageMeta } from "@/lib/site";
import { DemoStudents } from "@/components/DemoList";
export const metadata = pageMeta("Institution Dashboard", "Illustrative institution dashboard.", "/dashboards/institution/");
export default function Page() {
  return (
    <DashPage id="institution" title="Institution Dashboard" sub="Illustrative view for Institution A." who="Institution A" initials="IA">
      <Tiles items={[["APP-0001","Application ID"],["Approved","Application status"],["124","Students enrolled"],["3","Kitchen garden applications"]]} />
      <div className="twocol">
        <Box title="Institution profile"><p>Institution A<br />Type: College · District: District A<br />Head: Name of head</p></Box>
        <Box title="Notifications"><ul><li>Training for Batch B starts next Monday.</li><li>Collection scheduled for Friday.</li><li>3 documents waiting for review.</li></ul></Box>
      </div>
      <Box title="Registered students (demo)"><DemoStudents /><p className="small">Includes students signed up in this browser. <a href="/register/registered/">See all demo sign-ups</a>.</p></Box>
      <Box title="Students enrolled by batch"><Bars data={[["Batch A",30],["Batch B",34],["Batch C",32],["Batch D",28]]} label="Students by batch" /></Box>
      <Box title="Training schedule"><Table head={["Batch","Topic","Trainer","Day"]} rows={[["Batch A","Soil and seeds","Trainer A","Mon"],["Batch B","Nursery management","Trainer B","Wed"],["Batch C","Composting","Trainer A","Fri"]]} /></Box>
      <div className="twocol">
        <Box title="Agriculture club and farm"><Prog pct={70} label="Institution farm bed preparation" /><Prog pct={40} label="Compost unit set-up" /></Box>
        <Box title="Kitchen garden applications"><Table head={["Student","Status"]} rows={[["Student B",<Pill key="a">Approved</Pill>],["Student C",<Pill key="b" tone="amber">Under assessment</Pill>],["Student D",<Pill key="c" tone="blue">Submitted</Pill>]]} /></Box>
      </div>
      <div className="twocol">
        <Box title="LIOS buy-back records"><Table head={["Product","Quantity","Status"]} rows={[["Vegetables","18 kg",<Pill key="a">Bought back</Pill>],["Eggs","60",<Pill key="b" tone="amber">Awaiting check</Pill>]]} /></Box>
        <Box title="Financial report"><Table head={["Item","Amount"]} rows={[["Produce bought back","₹4,200"],["Paid so far","₹3,000"],["Pending","₹1,200"]]} /></Box>
      </div>
    </DashPage>
  );
}
