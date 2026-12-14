import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { ActivityList } from '../components/inner/ActivityList'
import { SplitSection } from '../components/inner/SplitSection'
import { Photo } from '../components/common/Photo'
import { FinalCta } from '../components/sections/home/FinalCta'
import { sports, sportsImages } from '../data/campus'

export default function Sports() {
  return (
    <InnerPage image={sportsImages.main}>
      <SplitSection eyebrow="Sports & Physical Education" title="Healthy bodies, confident minds" image={{ src: sportsImages.second, alt: 'Children running on the school playground' }}>
        <p>Sport teaches lessons that last a lifetime: teamwork, discipline, resilience and fair play. Regular physical activity also helps students stay healthy, focused and happy.</p>
        <p>Students take part in physical education and a range of games and activities suited to their age.</p>
      </SplitSection>
      <Section eyebrow="Activities" title="Sports at school" tone="mist">
        <ActivityList items={sports} />
      </Section>
      <section className="bg-white pb-16 sm:pb-20">
        <div className="container-site grid gap-4 pt-16 sm:grid-cols-2 sm:pt-20">
          <Photo src={sportsImages.main} alt="Students playing basketball" className="aspect-[4/3] rounded-2xl" />
          <Photo src={sportsImages.second} alt="Students on the sports field" className="aspect-[4/3] rounded-2xl" />
        </div>
      </section>
      <FinalCta />
    </InnerPage>
  )
}
