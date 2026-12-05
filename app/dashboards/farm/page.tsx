import { DashPage, Tiles, Box, Table, Pill, Prog, Bars } from "@/components/DashBits";
import { ProcureNote } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Farm Project Dashboard (Demo)", "Demo preview of a farm and project management dashboard with sample data.", "/dashboards/farm/");
export default function Page() {
  return (
    <DashPage id="farm" title="Farm Project Dashboard" sub="Sample project: Institution integrated farm (fictional)." who="Institution integrated farm (sample)" initials="IF">
      <Tiles items={[["3","Ponds"],["24","Animals"],["320 kg","Harvest this season (sample)"],["₹18,400","Sales (sample)"]]} />
      <div className="twocol">
        <Box title="Fish pond records"><Table head={["Pond","Species","Stocked","Water quality"]} rows={[["Pond 1","Rohu (sample)","500",<Pill key="a">Good</Pill>],["Pond 2","Catla (sample)","300",<Pill key="b" tone="amber">Check pH</Pill>],["Pond 3","Tilapia (sample)","400",<Pill key="d">Good</Pill>]]} /></Box>
        <Box title="Livestock records"><Table head={["Species","Number","Vaccination"]} rows={[["Goats","12",<Pill key="a">Up to date</Pill>],["Poultry","10",<Pill key="b" tone="amber">Due</Pill>],["Dairy cattle","2",<Pill key="c">Up to date</Pill>]]} /></Box>
      </div>
      <div className="twocol">
        <Box title="Crop plan and harvest"><Prog pct={60} label="Vegetable season plan" /><Prog pct={30} label="Mushroom batch" /></Box>
        <Box title="Feed and inputs"><Table head={["Input","Stock"]} rows={[["Fish feed","40 kg"],["Goat feed","95 kg"],["Compost","300 kg"]]} /></Box>
      </div>
      <Box title="Monthly harvest, kg (sample)"><Bars data={[["Jul",40],["Aug",75],["Sep",110],["Oct",95]]} label="Harvest in kilograms" unit="" /></Box>
      <Box title="Procurement and payments (sample)"><Table head={["Product","Qty","Status","Payment"]} rows={[["Fish","40 kg",<Pill key="a">Accepted</Pill>,"Paid"],["Eggs","120",<Pill key="b" tone="amber">Awaiting check</Pill>,"Pending"],["Vegetables","30 kg",<Pill key="c" tone="blue">Scheduled</Pill>,"—"]]} /><ProcureNote /></Box>
      <Box title="Expenses and profit and loss (sample)"><Table head={["Item","Amount"]} rows={[["Revenue","₹18,400"],["Expenses","₹22,100"],["Net","−₹3,700"]]} /></Box>
    </DashPage>
  );
}
