import { PageHead, Section, Cards, Ticks, Btn, Split, MinorNote, WelfareNote } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Agricultural Education and Training", "A structured agricultural learning system: organic, integrated and smart agriculture, plus entrepreneurship.", "/agricultural-education/");
export default function Page() {
  return (<>
    <PageHead title="Agricultural Education and Training" sub="Four learning tracks, from organic and natural farming to smart farming and agricultural business." />
    <Section title="Four learning tracks">
      <Split media={<Photo slot="agri-farm" />}>
        <p>Training mixes classroom learning with supervised practical activity. Each track builds on the last, and students may take the tracks in order or choose the ones that interest them.</p>
        <Btn href="/register/student/" tone="green">Enrol as a student</Btn>
      </Split>
    </Section>
    <Section title="A. Organic and Natural Farming" alt><Cards small items={[["Cultivation","Organic cultivation and natural farming practices."],["Organic inputs","Preparing and using organic inputs."],["Composting","Vermicomposting and bio-composting."],["Soil improvement","Sustainable agriculture and soil improvement."]]} /></Section>
    <Section title="B. Integrated Farming">
      <Ticks items={["Crop cultivation, fruit cultivation and agroforestry","Fish farming and livestock integration","Livestock farming, including goats and poultry","Mushroom cultivation","Waste recycling"]} />
      <Btn href="/integrated-farming/">Explore the interactive illustration</Btn>
    </Section>
    <Section title="C. Smart and Futuristic Agriculture" alt>
      <Split media={<Photo slot="smart-agri" />}>
        <Ticks items={["Hydroponics, aeroponics and aquaponics","IoT-based agriculture and AI-assisted farming","Smart irrigation and greenhouse technology","Agricultural drones, robotics and automation","Precision agriculture"]} />
      </Split>
    </Section>
    <Section title="D. Agricultural Entrepreneurship"><Cards small items={[["Plan","Farm planning, production costing and business planning."],["Quality & packaging","Product quality management, packaging and branding."],["Sell","Marketing, value addition and agricultural supply chains."],["Money skills","Financial literacy for young farmers."]]} /></Section>
    <Section title="How training is managed">
      <Cards small items={[["Online courses & videos","Lessons students can follow in the digital library."],["Practical schedules","Training timetables and trainer assignments."],["Attendance","Attendance records for every session."],["Assignments & assessments","Written assignments and practical assessments."],["Final evaluation","A final evaluation at the end of each course."],["Certificates","Training certificates issued by ISKUL. These are not government certificates."]]} />
      <MinorNote />
      <WelfareNote />
      <p><Btn href="/learning-library/">Digital learning library</Btn> <Btn href="/dashboards/student/" tone="dark">See the student dashboard</Btn></p>
    </Section>
  </>);
}
