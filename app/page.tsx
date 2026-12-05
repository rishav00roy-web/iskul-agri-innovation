import Link from "next/link";
import { Btn, MinorNote, InvestNote, ProcureNote, WelfareNote } from "@/components/ui";
import Ticker from "@/components/Ticker";
import { IMAGES, pageMeta, type Slot } from "@/lib/site";

export const metadata = pageMeta("Learn Agriculture. Grow at Home. Connect to Markets.", "ISKUL AGRI INNOVATION, a flagship programme of ISKUL INDIA: agricultural education, smart farming, student home farming and market-linked entrepreneurship.", "/");
metadata.title = { absolute: "ISKUL AGRI INNOVATION | Learn Agriculture. Grow at Home. Connect to Markets." };

const TOPICS = ["Organic farming", "Fish farming", "Dairy and livestock", "Poultry and ducks", "Mushrooms", "Hydroponics", "Agri drones", "Integrated farms", "Home farming", "Market linkage"];
const BENTO: { href: string; title: string; text: string; slot: Slot; c: string }[] = [
  { href: "/agricultural-education/", title: "Agricultural Education", text: "Five tracks from soil to smart farming.", slot: "agri-farm", c: "t1" },
  { href: "/fish-farming/", title: "ISKUL Fish Farming", text: "Ponds, biofloc, RAS and aquaponics.", slot: "fish", c: "t2" },
  { href: "/livestock-farming/", title: "ISKUL Livestock Farming", text: "Dairy, goats, ducks and poultry.", slot: "livestock", c: "t3" },
  { href: "/integrated-farming/", title: "Integrated Farming", text: "How a farm shares water and by-products.", slot: "smart-agri", c: "t4" },
  { href: "/home-farming/", title: "Student Home Farming", text: "Learn in training, grow at home.", slot: "classroom", c: "t5" },
  { href: "/learning-library/", title: "Digital Learning Library", text: "Videos and guides by age and level.", slot: "drone-iot", c: "t6" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero_bg" src="/images/hero-1600.webp" srcSet="/images/hero-800.webp 800w, /images/hero-1600.webp 1600w" sizes="100vw" alt={IMAGES.hero.alt} width={1600} height={900} fetchPriority="high" />
        <div className="hero_shade" />
        <div className="wrap hero_t">
          <p className="pill_eyebrow">ISKUL AGRI INNOVATION · a flagship programme of ISKUL INDIA</p>
          <h1>FROM CLASSROOM LEARNING TO REAL-WORLD AGRICULTURE.</h1>
          <p className="lead">Agricultural education, smart farming, investment and market-linked entrepreneurship for students, education institutions and families.</p>
          <div className="cta4">
            <Btn href="/register/student/">Enrol as a Student</Btn>
            <Btn href="/register/institution/" tone="green">Register Your Institution</Btn>
            <Btn href="/register/investor/" tone="ghost">Become an Investor</Btn>
            <Btn href="/partners/" tone="ghost">Join as an Agriculture Partner</Btn>
          </div>
        </div>
              </section>

      <Ticker topics={TOPICS} />

      <section className="sec">
        <div className="wrap">
                    <p className="bigquote">Institutions become learning centres. Students learn. Families grow. LIOS buys accepted products.</p>
          <div className="four">
            <div><b>Learn</b>Agriculture, with supervised practical training.</div>
            <div><b>Grow</b>Suitable activities at home, with parents or guardians.</div>
            <div><b>Connect</b>Technical support, and a market through LIOS purchasing.</div>
            <div><b>Build</b>Skills and enterprise for your future.</div>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
                    <h2>From the classroom to the market</h2>
          <div className="phases">
            <div className="phase"><span className="dot">1</span><h3>In training</h3><p>Enrol through your institution, learn in theory and practice, take the assessment and earn a certificate. Producing goods is never required.</p></div>
            <div className="phase"><span className="dot">2</span><h3>At home</h3><p>Eligible students may apply for a suitable activity and an approved farming plan, with a parent or guardian if under 18.</p></div>
            <div className="phase"><span className="dot">3</span><h3>To market</h3><p>Products are registered and checked. LIOS buys accepted products under written agreements and quality standards. Purchase of every product or quantity is not promised.</p></div>
          </div>
          <p><Btn href="/home-farming/">See all 10 steps</Btn></p>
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
            <Link className="jcard a" href="/register/institution/"><h3>Institutions</h3><p>Schools, colleges, ITIs, coaching and learning centres.</p><span className="plus">Register institution</span></Link>
            <Link className="jcard b" href="/investment/"><h3>Investors</h3><p>Voluntary, contract-based partnerships.</p><span className="plus">Investment</span></Link>
            <Link className="jcard c" href="/partners/"><h3>Trainers</h3><p>Teach what you know to students and farmers.</p><span className="plus">Join as trainer</span></Link>
            <Link className="jcard d" href="/register/farmer/"><h3>Farmers</h3><p>Train, connect with institutions and sell to LIOS.</p><span className="plus">Join as farmer</span></Link>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
                    <h2>Safe, voluntary and clearly separated</h2>
          <p className="lead">Education, investment and commercial procurement are kept apart.</p>
          <MinorNote />
          <WelfareNote />
          <InvestNote />
          <ProcureNote />
          <div className="cta_band" style={{ marginTop: 40 }}>
            <h2>See how it may work</h2>
            <p>Browse the demo dashboards for institutions, students, parents, investors and farm projects. They use made-up sample data.</p>
            <Btn href="/dashboards/">Preview dashboards</Btn><Btn href="/about/" tone="ghost">Who runs it</Btn>
          </div>
        </div>
      </section>
    </>
  );
}
