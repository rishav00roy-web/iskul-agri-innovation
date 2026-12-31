import Link from "next/link";
import localFont from "next/font/local";
import { Btn, InvestNote, ProcureNote, WelfareNote } from "@/components/ui";
import Phases from "@/components/Phases";
import { IMAGES, pageMeta, type Slot } from "@/lib/site";

const dmSans = localFont({ src: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "100 1000", display: "swap" });

export const metadata = pageMeta("Learn. Cultivate. Innovate. Prosper.", "AGRIKUL · An ISKUL INDIA Initiative. Students train in organic and natural farming, livestock farming or fishery farming, grow produce at home, and earn while they learn.", "/");
metadata.title = { absolute: "AGRIKUL | Learn. Cultivate. Innovate. Prosper." };

const BENTO: { href: string; title: string; text: string; slot: Slot; c: string }[] = [
  { href: "/organic-farming/", title: "Organic and Natural Farming", text: "Grow crops without chemical fertilisers or pesticides.", slot: "field-beds", c: "t1" },
  { href: "/livestock-farming/", title: "Livestock Farming", text: "Care for cattle, goats, poultry and ducks.", slot: "livestock", c: "t2" },
  { href: "/fish-farming/", title: "Fishery Farming", text: "Raise fish in ponds and tanks.", slot: "fish", c: "t3" },
  { href: "/kitchen-garden/", title: "Student Kitchen Garden", text: "Train first, then grow at home and earn.", slot: "field-harvest", c: "t3" },
  { href: "/agricultural-education/", title: "Agricultural Training", text: "How training, assessment and certificates work.", slot: "field-demo", c: "t3" },
  { href: "/learning-library/", title: "Digital Learning Library", text: "Videos and guides by age and level.", slot: "field-talk", c: "t3" },
];

export default function Home() {
  return (
    <>
      <section className={`hero2 ${dmSans.className}`}>
        <figure className="hero2_img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/gallery/bags-walking-1200.webp" alt="A student carrying a seedling bag past classmates who are lining up more" width={1200} height={900} fetchPriority="high" />
        </figure>
        <div className="hero2_t">
          <p className="hero2_by">AGRIKUL · An ISKUL INDIA Initiative</p>
          <h1>From learning to livelihood</h1>
          <ul className="hero2_links">
            {BENTO.slice(0, 3).map((b) => <li key={b.href}><Link href={b.href}>{b.title}</Link></li>)}
          </ul>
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
                <img src={`/images/${b.slot}-800.webp`} alt="" style={{ objectPosition: IMAGES[b.slot].pos }} width={800} height={450} loading="lazy" />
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
            <Link className="jcard d" href="/partners/#farmers"><h3>Farmers</h3><p>Train, work with institutions and sell to LIOS.</p><span className="plus">Learn more</span></Link>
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
            <h2>Want to know more?</h2>
            <p>Read who runs AGRIKUL, or send us your questions.</p>
            <Btn href="/contact/">Contact us</Btn><Btn href="/about/" tone="ghost">Who runs it</Btn>
          </div>
        </div>
      </section>
    </>
  );
}
