import { PageHead, Section, AgriNote } from "@/components/ui";
import Shots from "@/components/Shots";
import { GALLERY } from "@/lib/gallery";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Gallery", "Photos of students filling seedling bags, tending vegetable beds and learning outdoors.", "/gallery/");
export default function Page() {
  return (<>
    <PageHead title="Gallery" sub="Students learning by growing." />
    {GALLERY.map((g, i) => (
      <Section title={g.title} alt={i % 2 === 1} key={g.title}>
        <Shots items={g.shots} />
        {i === GALLERY.length - 1 && <AgriNote />}
      </Section>
    ))}
  </>);
}
