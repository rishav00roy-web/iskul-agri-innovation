import Link from "next/link";
import { Btn, InvestNote, ProcureNote, WelfareNote } from "@/components/ui";
import Phases from "@/components/Phases";
import { IMAGES, pageMeta, type Slot } from "@/lib/site";

export const metadata = pageMeta("Learn. Cultivate. Innovate. Prosper.", "AGRIKUL · An ISKUL INDIA Initiative. Students train in organic and natural farming, livestock farming or fishery farming, grow produce at home, and earn while they learn.", "/");
metadata.title = { absolute: "AGRIKUL | Learn. Cultivate. Innovate. Prosper." };

const BENTO: { href: string; title: string; text: string; slot: Slot; c: string }[] = [
  { href: "/organic-farming/", title: "Organic and Natural Farming", text: "Grow crops without chemical fertilisers or pesticides.", slot: "agri-farm", c: "t1" },
  { href: "/livestock-farming/", title: "Livestock Farming", text: "Care for cattle, goats, poultry and ducks.", slot: "livestock", c: "t2" },
  { href: "/fish-farming/", title: "Fishery Farming", text: "Raise fish in ponds and tanks.", slot: "fish", c: "t3" },
  { href: "/kitchen-garden/", title: "Student Kitchen Garden", text: "Train first, then grow at home and earn.", slot: "home-garden", c: "t3" },
  { href: "/agricultural-education/", title: "Agricultural Training", text: "How training, assessment and certificates work.", slot: "institution", c: "t3" },
  { href: "/learning-library/", title: "Digital Learning Library", text: "Videos and guides by age and level.", slot: "classroom", c: "t3" },
];

export default function Home() {
  return (
    <>
      <section className="hero hero2">
        <div className="wrap hero2_in">
          <div className="hero_t hero2_t">
            <p className="pill_eyebrow">AGRIKUL · An ISKUL INDIA Initiative</p>
            <h1>From learning to livelihood.</h1>
            <p className="lead">Learn. Cultivate. Innovate. Prosper.</p>
          </div>
          <figure className="hero2_img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero-1600.webp" srcSet="/images/hero-800.webp 800w, /images/hero-1600.webp 1600w" sizes="(min-width: 900px) 46vw, 92vw" alt={IMAGES.hero.alt} width={1600} height={900} fetchPriority="high" />
          </figure>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Earn while you learn</h2>
          <p className="lead">AGRIKUL trains students in three areas: organic and natural farming, livestock farming and fishery farming. After training, students grow produce in a kitchen garden at home, and LIOS buys it back. The money helps them pay for their own education.</p>
          <div className="four">
            <div><b>Learn</b> Hands-on training at your school, college or university, with a certificate when you finish.</div>
            <div><b>Earn</b> LIOS buys back what you grow and sells it on the market, so you can pay for your studies.</div>
            <div><b>Eat well</b> Your family eats fresh food grown without chemical fertilisers or pesticides.</div>
            <div><b>Protect nature</b> Organic methods help protect soil and biodiversity. Growing food at home without chemical fertilisers can also lower its carbon footprint.</div>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <h2>From training to market</h2>
          <Phases>
            <div className="phase"><span className="dot">1</span><h3>In training</h3><p>Enrol through your school, college or university. Complete your training and pass the assessment to earn a certificate.</p></div>
            <div className="phase"><span className="dot">2</span><h3>Kitchen garden</h3><p>Apply through your institution to start a kitchen garden at home. You get a farming plan and guidance from trainers.</p></div>
            <div className="phase"><span className="dot">3</span><h3>To market</h3><p>Register your produce. LIOS buys it back, sells it on the market and pays you.</p></div>
          </Phases>
          <p><Btn href="/kitchen-garden/">See all 10 steps</Btn></p>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
                    <h2>What you can learn and do</h2>
          <div className="bento">
            {BENTO.map((b) => (
              <Link href={b.href} key={b.href} className={`tile_i ${b.c}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/${b.slot}-800.webp`} alt="" width={800} height={450} loading="lazy" />
                <div><h3>{b.title}</h3><p>{b.text}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
                    <h2>Who takes part</h2>
          <div className="join4">
            <Link className="jcard a" href="/register/education-institute/"><h3>Institutions</h3><p>Schools, colleges and universities.</p><span className="plus">Register your institution</span></Link>
            <Link className="jcard b" href="/investment/"><h3>Investors</h3><p>Voluntary, contract-based partnerships.</p><span className="plus">Investment</span></Link>
            <Link className="jcard c" href="/partners/"><h3>Trainers</h3><p>Teach what you know to students and farmers.</p><span className="plus">Learn more</span></Link>
            <div className="jcard d soon_card" aria-disabled="true"><h3>Farmers</h3><p>Train, work with institutions and sell to LIOS.</p><span className="soon_tag">Join as a farmer: coming soon</span></div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
                    <h2>Safe, voluntary and clearly separated</h2>
          <p className="lead">Training, investment and the LIOS buy-back are kept separate.</p>
          <WelfareNote />
          <InvestNote />
          <ProcureNote />
          <div className="cta_band" style={{ marginTop: 40 }}>
            <h2>See how it could work</h2>
            <p>Sample dashboards show how institutions, students, parents, investors and farm projects could follow progress. All figures are illustrative.</p>
            <Btn href="/dashboards/">See dashboards</Btn><Btn href="/about/" tone="ghost">Who runs it</Btn>
          </div>
        </div>
      </section>
    </>
  );
}
