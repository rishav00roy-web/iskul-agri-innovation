import { DashPage, Tiles, Box, Table, Pill } from "@/components/DashBits";
import { InvestNote } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Investor Dashboard (Demo)", "Demo preview of the investor dashboard with sample data.", "/dashboards/investor/");
export default function Page() {
  return (
    <DashPage id="investor" title="Investor Dashboard" sub="Sample investor: Sample Partner A (fictional)." who="Sample Partner A" initials="PA">
      <InvestNote />
      <Tiles items={[["2","Projects"],["₹6,00,000","Contribution (sample)"],["₹14,20,000","Approved budget, Institution smart farm (sample)"],["Sample","Figures are not real"]]} />
      <Box title="Project participation and contributions"><Table head={["Project","Contribution","Share","Status"]} rows={[["Institution smart farm (sample)","₹4,00,000","28%",<Pill key="a">Active</Pill>],["Fish unit (sample)","₹2,00,000","20%",<Pill key="b" tone="blue">Planned</Pill>]]} /></Box>
      <div className="twocol">
        <Box title="Expenditure and revenue, Institution smart farm (sample)"><Table head={["Item","Amount"]} rows={[["Expenditure to date","₹3,10,000"],["Revenue to date","₹1,90,000"],["Net position","−₹1,20,000"]]} /><p className="small">Early-stage projects may show losses. Results can be lower than planned.</p></Box>
        <Box title="Profit-sharing statement"><p>No distribution yet. Any distribution depends on verified contributions, actual net profit after expenses and liabilities, and the signed agreement.</p></Box>
      </div>
      <div className="twocol">
        <Box title="Payment history"><Table head={["Date","Item","Amount"]} rows={[["Month 1","Contribution","₹4,00,000"],["Month 3","Contribution","₹2,00,000"]]} /></Box>
        <Box title="Agreement documents"><ul><li>Project agreement A (sample).pdf</li><li>Project agreement B (sample).pdf</li></ul></Box>
      </div>
    </DashPage>
  );
}
