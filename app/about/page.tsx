import { PageHead, Section, Cards, Notice, AgreementNote, Btn } from "@/components/ui";
import { pageMeta, MAIN_SITE } from "@/lib/site";
export const metadata = pageMeta("About AGRIKUL", "AGRIKUL is owned by LIOS LAB PRIVATE LIMITED with three joint-venture partners.", "/about/");
export default function Page() {
  return (<>
    <PageHead title="About AGRIKUL" sub="Learn. Cultivate. Innovate. Prosper." />
    <Section title="What it is">
      <p className="lead">AGRIKUL is an ISKUL INDIA Initiative. Students at schools, colleges and universities train in one of three programmes: organic and natural farming, livestock farming or fishery farming. After training, they can grow produce in a kitchen garden at home, and LIOS buys it back, so they earn while they learn and can help pay for their own education.</p>
      <p><a className="plus" href={MAIN_SITE}>Visit ISKUL INDIA (www.iskulindia.org)</a></p>
    </Section>
    <Section title="Organisation structure" alt>
      <div className="org">
        <div className="top"><span className="small" style={{ color: "#d6e0f2" }}>Project owner</span><b>LIOS LAB PRIVATE LIMITED</b>Owner of AGRIKUL</div>
        <div className="wrapper"><b>Joint-venture partners</b></div>
        <div className="row">
          <div className="jv"><h3>Gousamuh Gramaya Foundation</h3><p className="small">Joint-venture partner</p></div>
          <div className="jv"><h3>Lios Agrotech Private Limited</h3><p className="small">Joint-venture partner</p></div>
          <div className="jv"><h3>Gramya Sarvodaya Foundation</h3><p className="small">Joint-venture partner</p></div>
        </div>
      </div>
      <AgreementNote />
      <Notice title="Recognition">AGRIKUL does not claim government recognition, board affiliation or accreditation.</Notice>
    </Section>
    <Section title="Three things kept separate">
      <Cards small items={[["Education","Training and certificates, never tied to production or income."],["Investment","Voluntary and contract-based, with risks disclosed. No returns are guaranteed."],["LIOS buy-back","LIOS buys back the produce and sells it on the market."]]} />
      <Btn href="/contact/">Contact us</Btn>
    </Section>
  </>);
}
