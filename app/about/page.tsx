import { PageHead, Section, Cards, Notice, AgreementNote, Btn } from "@/components/ui";
import { pageMeta, MAIN_SITE } from "@/lib/site";
export const metadata = pageMeta("Organisation and Structure", "ISKUL AGRI INNOVATION is owned by LIOS LAB PRIVATE LIMITED with three joint-venture partners.", "/about/");
export default function Page() {
  return (<>
    <PageHead title="About ISKUL AGRI INNOVATION" sub="Growing Knowledge. Cultivating Innovation. Empowering Future Farmers." />
    <Section title="What it is">
      <p className="lead">ISKUL AGRI INNOVATION is a flagship programme of ISKUL INDIA. It brings together agricultural education, smart and integrated farming, student home farming, investment partnerships and market linkage in one connected programme for schools, colleges, universities, ITIs and vocational institutes, coaching centres and other learning centres. LIOS buys accepted products from students, families, farmers and institutions under written agreements.</p>
      <p><a className="plus" href={MAIN_SITE}>Visit ISKUL INDIA (www.iskulindia.org)</a></p>
    </Section>
    <Section title="Organisation structure" alt>
      <div className="org">
        <div className="top"><span className="small" style={{ color: "#d6e0f2" }}>Project owner</span><b>LIOS LAB PRIVATE LIMITED</b>Owner of ISKUL AGRI INNOVATION</div>
        <div className="wrapper"><b>Joint-venture partners</b></div>
        <div className="row">
          <div className="jv"><h3>GOUSAMUH GRAMAYA FOUNDATION</h3><p className="small">Joint-venture partner (GGF)</p></div>
          <div className="jv"><h3>LIOS AGROTECH PRIVATE LIMITED</h3><p className="small">Joint-venture partner</p></div>
          <div className="jv"><h3>GRAMYA SARVODAYA FOUNDATION</h3><p className="small">Joint-venture partner</p></div>
        </div>
      </div>
      <AgreementNote />
      <Notice title="Recognition">ISKUL AGRI INNOVATION does not claim government recognition, board affiliation or accreditation.</Notice>
    </Section>
    <Section title="How it separates three things">
      <Cards small items={[["Education","Training and certificates. Never conditional on production or income."],["Investment","Voluntary, contract-based, with risks disclosed. No guaranteed returns."],["Procurement","Commercial purchase by LIOS under written agreements."]]} />
      <Btn href="/contact/">Contact us</Btn>
    </Section>
  </>);
}
