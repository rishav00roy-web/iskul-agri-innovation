import { DashPage, Tiles, Box, Table, Pill, Prog, Bars } from "@/components/DashBits";
import { ProcureNote } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Farm Project Dashboard", "Illustrative farm and project management dashboard.", "/dashboards/farm/");
export default function Page() {
  return (
    <DashPage id="farm" title="Farm Project Dashboard" sub="Illustrative view for an institution integrated farm." who="Institution integrated farm" initials="IF">
      <Tiles items={[["3","Ponds"],["24","Animals"],["320 kg","Harvest this season"],["₹18,400","Sales"]]} />
      <div className="twocol">
        <Box title="Fish pond records"><Table head={["Pond","Species","Stocked","Water quality"]} rows={[["Pond 1","Rohu","500",<Pill key="a">Good</Pill>],["Pond 2","Catla","300",<Pill key="b" tone="amber">Check pH</Pill>],["Pond 3","Tilapia","400",<Pill key="d">Good</Pill>]]} /></Box>
        <Box title="Livestock records"><Table head={["Species","Number","Vaccination"]} rows={[["Goats","12",<Pill key="a">Up to date</Pill>],["Poultry","10",<Pill key="b" tone="amber">Due</Pill>],["Cattle","2",<Pill key="c">Up to date</Pill>]]} /></Box>
      </div>
      <div className="twocol">
        <Box title="Crop plan and harvest"><Prog pct={60} label="Vegetable season plan" /><Prog pct={30} label="Mushroom batch" /></Box>
        <Box title="Feed and inputs"><Table head={["Input","Stock"]} rows={[["Fish feed","40 kg"],["Goat feed","95 kg"],["Compost","300 kg"]]} /></Box>
      </div>
      <Box title="Monthly harvest, kg"><Bars data={[["Jul",40],["Aug",75],["Sep",110],["Oct",95]]} label="Harvest in kilograms" unit="" /></Box>
      <Box title="Procurement and payments"><Table head={["Product","Qty","Status","Payment"]} rows={[["Fish","40 kg",<Pill key="a">Accepted</Pill>,"Paid"],["Eggs","120",<Pill key="b" tone="amber">Awaiting check</Pill>,"Pending"],["Vegetables","30 kg",<Pill key="c" tone="blue">Scheduled</Pill>,"—"]]} /><ProcureNote /></Box>
      <Box title="Expenses and profit and loss"><Table head={["Item","Amount"]} rows={[["Revenue","₹18,400"],["Expenses","₹22,100"],["Net","−₹3,700"]]} /></Box>
    </DashPage>
  );
}
