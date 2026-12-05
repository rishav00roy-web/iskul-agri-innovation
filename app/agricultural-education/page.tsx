import { PageHead, Section, Cards, Ticks, Btn, Split, MinorNote, WelfareNote } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Agricultural Education and Training", "A structured agricultural learning system: basic, organic, integrated and smart agriculture, plus entrepreneurship.", "/agricultural-education/");
export default function Page() {
  return (<>
    <PageHead title="Agricultural Education and Training" sub="Five learning tracks, from soil and seeds to smart farming and agricultural business." />
    <Section title="Five learning tracks">
      <Split media={<Photo slot="agri-farm" />}>
        <p>Training mixes classroom learning with supervised practical activity. Each track builds on the last, and students may take them in order or choose those that interest them.</p>
        <Btn href="/register/student/" tone="green">Enrol as a student</Btn>
      </Split>
    </Section>
    <Section title="A. Basic Agriculture" alt><Cards small items={[["Soil and seeds","Soil preparation, seed selection and germination."],["Nursery & vegetables","Nursery management and vegetable cultivation."],["Organic basics & composting","Organic farming and composting."],["Water & soil health","Irrigation and soil health."],["Plant protection","Safe and responsible plant protection."]]} /></Section>
    <Section title="B. Organic and Natural Farming"><Cards small items={[["Cultivation","Organic cultivation and natural farming practices."],["Organic inputs","Preparing and using organic inputs."],["Composts","Vermicomposting and bio-composting."],["Soil improvement","Sustainable agriculture and soil improvement."]]} /></Section>
    <Section title="C. Integrated Farming" alt>
      <Ticks items={["Crop cultivation, fruit cultivation and agroforestry","Fish farming and livestock integration","Dairy, poultry and goat farming","Mushroom cultivation","Waste recycling"]} />
      <Btn href="/integrated-farming/">Explore the interactive illustration</Btn>
    </Section>
    <Section title="D. Smart and Futuristic Agriculture">
      <Split media={<Photo slot="smart-agri" />}>
        <Ticks items={["Hydroponics, aeroponics and aquaponics","IoT-based agriculture and AI-assisted farming","Smart irrigation and greenhouse technology","Agricultural drones, robotics and automation","Precision agriculture"]} />
      </Split>
    </Section>
    <Section title="E. Agricultural Entrepreneurship" alt><Cards small items={[["Plan","Farm planning, production costing and business planning."],["Quality & packaging","Product quality management, packaging and branding."],["Sell","Marketing, value addition and agricultural supply chains."],["Money skills","Financial literacy for young farmers."]]} /></Section>
    <Section title="How training is managed">
      <Cards small items={[["Online courses & videos","Lessons students can follow in the digital library."],["Practical schedules","Training timetables and trainer allocation."],["Attendance","Attendance records for every session."],["Assignments & assessments","Assignments and practical assessments."],["Final evaluation","A final evaluation at the end of a course."],["Certificates","Training certificates issued by ISKUL. These are not government certificates."]]} />
      <MinorNote />
      <WelfareNote />
      <p><Btn href="/learning-library/">Digital learning library</Btn> <Btn href="/dashboards/student/" tone="dark">Preview the student dashboard</Btn></p>
    </Section>
  </>);
}
