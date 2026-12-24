import { PageHead, Section, Cards, Chips, Split, ProcureNote, Btn } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Organic and Natural Farming", "Organic and natural farming training: healthy soil, compost, natural inputs and growing vegetables and fruit without chemical fertilisers or pesticides.", "/organic-farming/");
export default function Page() {
  return (<>
    <PageHead title="Organic and Natural Farming" sub="Grow healthy food without chemical fertilisers or pesticides." />
    <Section title="What students learn">
      <Split media={<Photo slot="field-beds" />}>
        <Chips items={["Organic cultivation","Natural farming practices","Soil health and soil testing","Composting and vermicomposting","Preparing organic inputs","Natural pest control","Seeds, nursery and seedlings","Vegetable and fruit growing","Water-saving irrigation","Harvesting and storage"]} />
        <Btn href="/register/student/" tone="green">Register as a student</Btn>
      </Split>
    </Section>
    <Section title="In the kitchen garden" alt>
      <Cards items={[["Vegetables and greens","Seasonal vegetables and leafy greens grown in beds or containers."],["Fruit","Small fruit plants suited to the space available."],["Compost","Kitchen and garden waste turned into compost for the beds."],["Seedlings","Raising seedlings for the garden and for sale."]]} />
      <p><Btn href="/kitchen-garden/">How the kitchen garden works</Btn></p>
    </Section>
    <Section title="Why organic">
      <Cards small items={[["Healthier food","Fresh food grown without chemical fertilisers or pesticides."],["Healthy soil","Compost and natural inputs build soil that stays fertile."],["Better for nature","Organic methods help protect biodiversity and can lower the carbon footprint of food."]]} />
      <ProcureNote />
    </Section>
  </>);
}
