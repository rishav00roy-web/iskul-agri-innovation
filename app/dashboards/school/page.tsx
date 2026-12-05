import { DashPage, Tiles, Box, Table, Pill, Prog, Bars } from "@/components/DashBits";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("School Dashboard (Demo)", "Demo preview of the school dashboard with sample data.", "/dashboards/school/");
export default function Page() {
  return (
    <DashPage id="school" title="School Dashboard" sub="Sample school: Green Valley High School (fictional)." who="Green Valley High (sample)" initials="GV">
      <Tiles items={[["SAMPLE-0001","Application ID"],["Approved","Application status"],["124","Students enrolled"],["3","Home farming applications"]]} />
      <div className="twocol">
        <Box title="School profile"><p>Green Valley High School (sample)<br />Category: Secondary · District: Sample District<br />Principal: Sample Name</p></Box>
        <Box title="Notifications"><ul><li>Training batch 2 starts next Monday (sample).</li><li>Collection scheduled for Friday (sample).</li><li>3 documents waiting for review (sample).</li></ul></Box>
      </div>
      <Box title="Students enrolled by class (sample)"><Bars data={[["Cl 6",30],["Cl 7",34],["Cl 8",32],["Cl 9",28]]} label="Students by class" /></Box>
      <Box title="Training schedule"><Table head={["Batch","Topic","Trainer","Day"]} rows={[["Batch 1","Soil and seeds","Trainer A","Mon"],["Batch 2","Nursery management","Trainer B","Wed"],["Batch 3","Composting","Trainer A","Fri"]]} /></Box>
      <div className="twocol">
        <Box title="Agriculture club and farm"><Prog pct={70} label="School farm bed preparation" /><Prog pct={40} label="Compost unit set-up" /></Box>
        <Box title="Home farming applications"><Table head={["Student","Status"]} rows={[["Student B",<Pill key="a">Approved</Pill>],["Student C",<Pill key="b" tone="amber">Under assessment</Pill>],["Student D",<Pill key="c" tone="blue">Submitted</Pill>]]} /></Box>
      </div>
      <div className="twocol">
        <Box title="Product procurement records"><Table head={["Product","Qty","Status"]} rows={[["Vegetables","18 kg",<Pill key="a">Accepted</Pill>],["Eggs","60",<Pill key="b" tone="amber">Awaiting check</Pill>]]} /></Box>
        <Box title="Financial report (sample)"><Table head={["Item","Amount"]} rows={[["Accepted products","₹4,200"],["Paid so far","₹3,000"],["Pending","₹1,200"]]} /></Box>
      </div>
    </DashPage>
  );
}
