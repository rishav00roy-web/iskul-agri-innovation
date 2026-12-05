import type { Metadata } from "next";

/** Assumed subdomain. Change here if the final address differs. */
export const SITE_URL = "https://agri.iskulindia.org";
export const MAIN_SITE = "https://www.iskulindia.org";
export const SITE_NAME = "ISKUL AGRI INNOVATION";

export type NavGroup = { label: string; items: { href: string; label: string; soon?: boolean }[] };

/** The Enrol dropdown. `soon` entries are listed but greyed out and not clickable. */
export const ENROL: { href: string; label: string; soon?: boolean }[] = [
  { href: "/register/student/", label: "Enrol as a Student" },
  { href: "/register/education-institute/", label: "Register Your Education Institute" },
  { href: "/register/investor/", label: "Become an Investor", soon: true },
  { href: "/partners/", label: "Join as an Agriculture Partner", soon: true },
];

export const NAV: NavGroup[] = [
  { label: "Learn", items: [
    { href: "/agricultural-education/", label: "Agricultural Education" },
    { href: "/fish-farming/", label: "ISKUL Fish Farming" },
    { href: "/livestock-farming/", label: "ISKUL Livestock Farming" },
    { href: "/integrated-farming/", label: "Integrated Farming" },
    { href: "/learning-library/", label: "Digital Learning Library" } ] },
  { label: "Programmes", items: [
    { href: "/home-farming/", label: "Student Home Farming" },
    { href: "/institution-management/", label: "Institutions & LIOS Procurement" },
    { href: "/investment/", label: "Investment Partnership" },
    { href: "/partners/", label: "Trainer & Farmer Partners" } ] },
  { label: "Join", items: [
    { href: "/register/", label: "Registration Forms" },
    { href: "/register/student/", label: "Enrol as a Student" },
    { href: "/register/education-institute/", label: "Register Education Institute" },
    { href: "/register/investor/", label: "Become an Investor", soon: true },
    { href: "/register/trainer/", label: "Join as Trainer" },
    { href: "/register/farmer/", label: "Join as Farmer" } ] },
  { label: "Demo Dashboards", items: [
    { href: "/dashboards/", label: "All Dashboards" },
    { href: "/dashboards/institution/", label: "Education Institute" },
    { href: "/dashboards/student/", label: "Student" },
    { href: "/dashboards/parent/", label: "Parent / Guardian" },
    { href: "/dashboards/investor/", label: "Investor" },
    { href: "/dashboards/farm/", label: "Farm Project" } ] },
  { label: "About", items: [
    { href: "/about/", label: "Organisation" },
    { href: "/contact/", label: "Contact" } ] },
];

export const ALL_PAGES = ["/", ...NAV.flatMap((g) => g.items.map((i) => i.href)).filter((v, i, a) => a.indexOf(v) === i)];

const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "ISKUL AGRI INNOVATION: learn agriculture, grow at home, connect to markets." };

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_IN", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [OG_IMAGE.url] },
  };
}

export type Slot =
  | "hero" | "classroom" | "skills-lab" | "agri-farm" | "smart-agri"
  | "drone-iot" | "teacher" | "partnership" | "learning-centre" | "fish" | "livestock";

/** Alt text for each image slot. Placeholders are flagged on the page. */
export const IMAGES: Record<Slot, { alt: string; placeholder?: boolean }> = {
  hero: { alt: "Indian students and a teacher examining a young plant together in a bright classroom, with a greenhouse visible through the window" },
  classroom: { alt: "Primary school children raising their hands as a teacher leads a lesson in a bright classroom" },
  "skills-lab": { alt: "Two students building a small robot car while classmates code on laptops in a school skills lab" },
  "agri-farm": { alt: "Students and a supervising teacher watering raised vegetable beds on a school learning farm" },
  "smart-agri": { alt: "A teacher and two students checking a tablet beside a vertical hydroponic rack of leafy greens" },
  "drone-iot": { alt: "A teacher showing a small drone to students with tablets beside a school vegetable plot" },
  teacher: { alt: "A smiling teacher standing in front of a whiteboard in her classroom" },
  "learning-centre": { alt: "Adult learners practising on laptops at a community learning centre" },
  partnership: { alt: "Placeholder image: institution leaders, farmers and community partners meeting", placeholder: true },
  fish: { alt: "Placeholder image: fish pond with students and a trainer", placeholder: true },
  livestock: { alt: "Placeholder image: livestock shed with a trainer", placeholder: true },
};
