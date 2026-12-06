import Link from "next/link";
import type { ReactNode } from "react";

export function Section({ title, eyebrow, intro, alt, id, children }: { title: string; eyebrow?: string; intro?: string; alt?: boolean; id?: string; children?: ReactNode }) {
  return (
    <section className={`sec${alt ? " alt" : ""}`} id={id}>
      <div className="wrap">
        {eyebrow && <p className="eyebrow-s">{eyebrow}</p>}
        <h2>{title}</h2>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function Cards({ items, small }: { items: [string, string][]; small?: boolean }) {
  return (
    <div className={`grid${small ? " g3" : ""}`}>
      {items.map(([t, d]) => (
        <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>
      ))}
    </div>
  );
}

export function Teasers({ items }: { items: { href: string; title: string; text: string; soon?: boolean }[] }) {
  return (
    <div className="grid">
      {items.map((i) => i.soon ? (
        <div className="card soon_card" key={i.href} aria-disabled="true">
          <h3>{i.title}</h3><p>{i.text}</p><span className="soon_tag">Coming soon</span>
        </div>
      ) : (
        <Link className="card link" href={i.href} key={i.href}>
          <h3>{i.title}</h3><p>{i.text}</p><span className="plus">Learn more</span>
        </Link>
      ))}
    </div>
  );
}

export function Ticks({ items }: { items: ReactNode[] }) {
  return <ul className="ticks">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

export function Notice({ title, green, level = "h3", children }: { title: string; green?: boolean; level?: "h2" | "h3"; children: ReactNode }) {
  const H = level;
  return <aside className={`notice${green ? " green" : ""}`}><H>{title}</H><p>{children}</p></aside>;
}

export const AgriNote = () => (
  <Notice title="Student participation" green>
    Student participation in agriculture activities is <b>voluntary, educational, age-appropriate and supervised</b>, and follows all applicable child labour laws. Activities are for learning, never for commercial labour.
  </Notice>
);

export function Split({ children, media, reverse }: { children: ReactNode; media: ReactNode; reverse?: boolean }) {
  return <div className={`split${reverse ? " rev" : ""}`}><div>{children}</div><div>{media}</div></div>;
}

export function PageHead({ title, sub }: { title: string; sub: string }) {
  return (
    <header className="pagehead">
      <div className="wrap">
        <p className="crumb"><Link href="/">Home</Link> / {title}</p>
        <h1>{title}</h1>
        <p className="lead">{sub}</p>
      </div>
    </header>
  );
}

/** A greyed-out button for something that is not open yet. Not a link and not focusable. */
export function SoonBtn({ children }: { children: ReactNode }) {
  return <span className="btn soon_btn" aria-disabled="true">{children} <small>Coming soon</small></span>;
}

export function Btn({ href, children, tone }: { href: string; children: ReactNode; tone?: "green" | "ghost" | "dark" }) {
  return <Link className={`btn${tone ? " " + tone : ""}`} href={href}>{children}</Link>;
}

export const InvestNote = ({ level }: { level?: "h2" | "h3" }) => (
  <Notice title="Investment: please read" level={level}>
    Investment is <b>voluntary and contract-based</b>. <b>No returns are guaranteed or fixed.</b> Agriculture carries risks such as weather, disease, market prices and production shortfalls, and an investor may receive less than expected or lose part or all of the amount invested. Terms, risks and profit-sharing are set out in a signed agreement, and independent advice is recommended.
  </Notice>
);

export const ProcureNote = () => (
  <Notice title="LIOS buys accepted products">
    LIOS purchases accepted products from students, families, farmers and institutions under written agreements, published quality standards, food-safety rules and legal requirements.
  </Notice>
);

export const InstitutionNote = () => (
  <Notice title="For every kind of education institution" green>
    AGRIKUL is open to schools, colleges, universities, ITIs and vocational institutes, coaching centres and other learning centres. Terms depend on each institution and are set out in a signed agreement.
  </Notice>
);

export const MinorNote = () => (
  <Notice title="Students, parents and guardians" green>
    Parent or guardian consent is required for every student under 18. Students aged 18 or older give their own consent. Participation is <b>voluntary</b>, supervised and age-appropriate. Students are <b>never required</b> to produce goods to take part in training or to receive a certificate. We follow child labour laws.
  </Notice>
);

export const WelfareNote = () => (
  <Notice title="Animal welfare and food safety" green>
    All activities follow applicable animal-welfare, food-safety and local regulations. Animals are kept in clean, humane conditions, and food products are handled hygienically.
  </Notice>
);

export const AgreementNote = () => (
  <Notice title="Signed agreements decide">
    Final ownership, intellectual property, procurement and profit-sharing are set by the signed agreements between the parties. This website describes the programme in general terms and is not a contract or an offer.
  </Notice>
);

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="steps">
      {items.map(([t, d], i) => (
        <li key={t}><span className="n" aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
      ))}
    </ol>
  );
}

export function Chips({ items }: { items: string[] }) {
  return <ul className="chips">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}
