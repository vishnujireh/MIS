import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { ActivityList } from '../components/inner/ActivityList'
import { SplitSection } from '../components/inner/SplitSection'
import { Photo } from '../components/common/Photo'
import { FinalCta } from '../components/sections/home/FinalCta'
import { coCurricular, coCurricularImages } from '../data/campus'

export default function CoCurricular() {
  return (
    <InnerPage image={coCurricularImages.main}>
      <SplitSection eyebrow="Co-curricular Activities" title="Room to create, perform and lead" image={{ src: coCurricularImages.art, alt: 'Students in an art and craft class' }}>
        <p>Co-curricular activities help students discover their interests, express themselves and build confidence. They also develop collaboration, leadership and an appreciation for culture and the arts.</p>
      </SplitSection>
      <Section eyebrow="Activities" title="Arts, culture and more" tone="mist">
        <ActivityList items={coCurricular} />
      </Section>
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid auto-rows-[12rem] grid-cols-2 gap-4 sm:auto-rows-[15rem] lg:grid-cols-3">
          <Photo src={coCurricularImages.main} alt="Students performing a classical dance" className="col-span-2 row-span-2 rounded-2xl lg:col-span-2" />
          <Photo src={coCurricularImages.music} alt="Students in a music class" className="rounded-2xl" />
          <Photo src={coCurricularImages.celebration} alt="Students at an Independence Day assembly" className="rounded-2xl" />
        </div>
      </section>
      <FinalCta />
    </InnerPage>
  )
}
