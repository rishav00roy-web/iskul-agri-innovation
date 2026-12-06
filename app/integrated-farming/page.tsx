import { PageHead, Section, Cards, Notice } from "@/components/ui";
import IntegratedMap from "@/components/IntegratedMap";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Integrated Farming System", "An interactive illustration of how crops, livestock (including fish), compost and trees can reuse water, residues and by-products.", "/integrated-farming/");
export default function Page() {
  return (<>
    <PageHead title="Integrated Farming System" sub="How different farm activities can support one another." />
    <Section title="Explore the farm" intro="Select an activity to see what it gives to, and needs from, the others.">
      <IntegratedMap />
    </Section>
    <Section title="Why integrate?" alt>
      <Cards small items={[["Reuse water","Pond water can irrigate crops where conditions allow."],["Reuse residues","Crop residues feed animals or become compost."],["Reuse by-products","Manure and crop residues return to the soil as compost."],["Spread risk","Several activities can steady a family's income."]]} />
      <Notice title="Responsible reuse">By-products should be treated and used safely: composted before use, kept away from water sources, and handled in line with food-safety and animal-welfare rules. An integrated farm still depends on weather, markets and good management, and income is not guaranteed.</Notice>
    </Section>
  </>);
}
