import { PageHead, Section, Cards, Ticks, Btn, InvestNote, AgreementNote, Notice } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("AGRIKUL Investment Partnership", "Voluntary, contract-based agricultural investment partnerships. No guaranteed or fixed returns; risks disclosed.", "/investment/");
const rows: [string, string, string, string][] = [["LIOS", "₹10,00,000", "50%", "₹2,50,000"], ["Institution Management A", "₹6,00,000", "30%", "₹1,50,000"], ["Institution Management B", "₹4,00,000", "20%", "₹1,00,000"]];
export default function Page() {
  return (<>
    <PageHead title="AGRIKUL Investment Partnership" sub="For investors, agricultural entrepreneurs and education institutions or their authorised management organisations." />
    <Section title="Read this first"><InvestNote /><AgreementNote /></Section>
    <Section title="Investment models" alt>
      <Cards items={[["A. LIOS Investment Partnership","Investment in agricultural infrastructure, technology, equipment, production units and project expansion."],["B. Institution Management Investment Partnership","Participating institutions or their management organisations may contribute approved financial resources, infrastructure, land access or other agreed resources."],["C. Joint Investment Projects","LIOS and participating institution management organisations may jointly set up projects such as those listed below."]]} />
      <Ticks items={["Institution agriculture farms","Smart farming units and hydroponic systems","Greenhouses and nurseries","Mushroom production units","Fish farming units","Livestock units, including poultry","Agricultural processing centres"]} />
      <Btn href="/register/investor/" tone="green">Register investor interest</Btn> <Btn href="/dashboards/investor/" tone="dark">See the investor dashboard</Btn>
    </Section>
    <Section title="How profit-sharing works">
      <p className="lead">Profit-sharing is calculated according to <b>verified investment contributions</b> and the terms of the <b>signed project agreement</b>, after agreed expenses and liabilities.</p>
      <Notice title="Illustrative example only"><b>These figures are made up to explain the method. They are not a forecast, an offer or a promise of any return.</b> Loss-sharing, asset ownership, capital risk, exit conditions and distribution are defined separately in signed agreements.</Notice>
      <div className="tblw" tabIndex={0} role="region" aria-label="Illustrative profit-sharing example"><table className="tbl">
        <caption className="small" style={{ textAlign: "left", padding: "8px 0" }}>Illustrative example: total investment ₹20,00,000, assumed distributable net profit ₹5,00,000</caption>
        <thead><tr><th scope="col">Partner</th><th scope="col">Investment</th><th scope="col">Investment share</th><th scope="col">Profit share (illustrative)</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
          <tr><th scope="row">Total</th><td><b>₹20,00,000</b></td><td><b>100%</b></td><td><b>₹5,00,000</b></td></tr></tbody></table></div>
    </Section>
    <Section title="Financial management features" alt>
      <Ticks items={["Investment percentage calculation","Accounts for each project and records of operating expenses","Revenue and expenditure statements","Net profit calculation and profit-sharing statements","Investor payment history and digital agreements","Audit and financial reports"]} />
      <p className="small">Participation must comply with applicable company, tax and investment laws, and the legal authority of each organisation will be verified.</p>
    </Section>
  </>);
}
