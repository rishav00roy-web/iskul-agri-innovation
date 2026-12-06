import type { Metadata } from "next";

/** Assumed subdomain. Change here if the final address differs. */
export const SITE_URL = "https://agri.iskulindia.org";
export const MAIN_SITE = "https://www.iskulindia.org";
export const SITE_NAME = "AGRIKUL";

/** `group` starts a small sub-heading (such as "Join as") above that item and the ones after it. `soon` items are greyed out. */
export type NavItem = { href: string; label: string; soon?: boolean; group?: string; desc?: string };
export type NavGroup = { label: string; items: NavItem[] };

/** The three AGRIKUL programmes. Use these names everywhere: pages, forms, chatbot. */
export const PROGRAMMES = ["Organic and Natural Farming", "Livestock Farming", "Fishery Farming"];

/** The ways to join: register as an institution or a student, or "Join as" an investor, trainer or farmer (coming soon, shown in a dropdown). */
export const ENROL: NavItem[] = [
  { href: "/register/education-institute/", label: "Register as an Institution", desc: "For schools, colleges and universities" },
  { href: "/register/student/", label: "Register as a Student", desc: "Apply through your institution" },
  { href: "/register/investor/", label: "Investor", soon: true, group: "Join as" },
  { href: "/register/trainer/", label: "Trainer", soon: true, group: "Join as" },
  { href: "/register/farmer/", label: "Farmer", soon: true, group: "Join as" },
];

export const NAV: NavGroup[] = [
  { label: "Learn", items: [
    { href: "/agricultural-education/", label: "Agricultural Training", desc: "How the training works" },
    { href: "/organic-farming/", label: "Organic and Natural Farming", desc: "Soil, compost and chemical-free growing" },
    { href: "/livestock-farming/", label: "Livestock Farming", desc: "Cattle, goats, poultry and ducks" },
    { href: "/fish-farming/", label: "Fishery Farming", desc: "Ponds, tanks and fish care" },
    { href: "/learning-library/", label: "Digital Learning Library", desc: "Videos and guides" } ] },
  { label: "Programmes", items: [
    { href: "/kitchen-garden/", label: "Student Kitchen Garden", desc: "Learn, grow at home and earn" },
    { href: "/institution-management/", label: "Institutions and LIOS Buy-back", desc: "How LIOS buys back the produce" },
    { href: "/investment/", label: "Investment Partnership", desc: "Voluntary and contract-based" },
    { href: "/partners/", label: "Trainer and Farmer Partners", desc: "Teach, advise or supply" } ] },
  { label: "Join", items: ENROL },
  { label: "Dashboards", items: [
    { href: "/dashboards/", label: "All Dashboards" },
    { href: "/dashboards/institution/", label: "Institution" },
    { href: "/dashboards/student/", label: "Student" },
    { href: "/dashboards/parent/", label: "Parent or Guardian" },
    { href: "/dashboards/investor/", label: "Investor" },
    { href: "/dashboards/farm/", label: "Farm Project" } ] },
  { label: "About", items: [
    { href: "/about/", label: "About AGRIKUL" },
    { href: "/contact/", label: "Contact" } ] },
];

/** Pages for the sitemap. Demo dashboards and forms that are not open yet are left out, so search engines do not index them. */
export const ALL_PAGES = ["/", ...NAV.flatMap((g) => g.items.filter((i) => !i.soon && !i.href.startsWith("/dashboards/")).map((i) => i.href)).filter((v, i, a) => a.indexOf(v) === i), "/privacy/", "/legal/"];

const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "AGRIKUL · An ISKUL INDIA Initiative. Learn. Cultivate. Innovate. Prosper." };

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
  | "drone-iot" | "teacher" | "partnership" | "learning-centre" | "fish" | "livestock" | "home-garden" | "institution";

/** Alt text for each image slot. Placeholders are flagged on the page. */
export const IMAGES: Record<Slot, { alt: string; placeholder?: boolean; pos?: string }> = {
  hero: { alt: "Indian students and a teacher examining a young plant together in a bright classroom, with a greenhouse visible through the window" },
  classroom: { alt: "Primary school children raising their hands as a teacher leads a lesson in a bright classroom" },
  "skills-lab": { alt: "Two students building a small robot car while classmates code on laptops in a school skills lab" },
  "agri-farm": { alt: "Students and a supervising teacher watering raised vegetable beds on a school learning farm" },
  "smart-agri": { alt: "A teacher and two students checking a tablet beside a vertical hydroponic rack of leafy greens" },
  "drone-iot": { alt: "A teacher showing a small drone to students with tablets beside a school vegetable plot" },
  teacher: { alt: "A smiling teacher standing in front of a whiteboard in her classroom" },
  "learning-centre": { alt: "Adult learners practising on laptops at a community learning centre" },
  partnership: { alt: "Placeholder image: institution leaders, farmers and community partners meeting", placeholder: true },
  fish: { alt: "A trainer and four students in school uniform testing water quality beside a concrete fish pond with an aerator, hills in the background", pos: "68% 50%" },
  livestock: { alt: "A trainer talking to four students in school uniform, one holding a tablet, beside a brown and white cow eating fresh fodder in a clean cattle shed", pos: "58% 50%" },
  "home-garden": { alt: "A teenager and his mother tending a kitchen garden of leafy greens and tomatoes while a grandmother sits in a cane chair in front of the family home", pos: "46% 50%" },
  institution: { alt: "Students and staff walking along a paved path on a modern institution campus, with a glass-walled learning greenhouse and raised vegetable beds beside the path", pos: "55% 50%" },
};

/** Contact details. Shown only on the contact page (Rishav, 6 Dec 2026). Email is an alias of the support@iskulindia.org mailbox. */
export const CONTACT = { phone: "+91 91813 30755", tel: "tel:+919181330755", whatsapp: "https://wa.me/919181330755", email: "agrikul@iskulindia.org", address: "Lios Lab Private Limited, Jorhat, Assam, India" };
