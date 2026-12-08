import { PageHead, Section, Cards, Ticks, Btn, InvestNote, AgreementNote } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("AGRIKUL Investment Partnership", "Voluntary, contract-based agricultural investment partnerships. No guaranteed or fixed returns; risks disclosed.", "/investment/");
export default function Page() {
  return (<>
    <PageHead title="AGRIKUL Investment Partnership" sub="For investors, agricultural entrepreneurs and schools, colleges and universities or their authorised management organisations." />
    <Section title="Read this first"><InvestNote /><AgreementNote /></Section>
    <Section title="Investment models" alt>
      <Cards items={[["A. LIOS Investment Partnership","Investment in agricultural infrastructure, technology, equipment, production units and project expansion."],["B. Institution Management Investment Partnership","Participating institutions or their management organisations may contribute approved financial resources, infrastructure, land access or other agreed resources."],["C. Joint Investment Projects","LIOS and participating institution management organisations may jointly set up projects such as those listed below."]]} />
      <Ticks items={["Organic farms and nurseries at institutions","Livestock units","Fishery units"]} />
      <Btn href="/contact/">Ask about investment</Btn>
    </Section>
    <Section title="How profit-sharing works">
      <p className="lead">Profit-sharing is calculated according to <b>verified investment contributions</b> and the terms of the <b>signed project agreement</b>, after agreed expenses and liabilities.</p>
    </Section>
    <Section title="Financial management features" alt>
      <Ticks items={["Investment percentage calculation","Accounts for each project and records of operating expenses","Revenue and expenditure statements","Net profit calculation and profit-sharing statements","Investor payment history and digital agreements","Audit and financial reports"]} />
      <p className="small">Participation must comply with applicable company, tax and investment laws, and the legal authority of each organisation will be verified.</p>
    </Section>
  </>);
}
