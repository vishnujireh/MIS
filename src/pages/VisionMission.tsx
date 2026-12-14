import { Eye, Target } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { StatementCard } from '../components/inner/StatementCard'
import { CardGrid } from '../components/inner/CardGrid'
import { Section } from '../components/inner/Section'
import { FinalCta } from '../components/sections/home/FinalCta'
import { vision, mission, coreValues } from '../data/about'
import { school } from '../data/school'
import { sampleImage } from '../data/illustrative'

export default function VisionMission() {
  return (
    <InnerPage image={sampleImage('celebration')}>
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <StatementCard icon={Eye} label="Our Vision" text={vision.text} approved={vision.approved} dark />
          <StatementCard icon={Target} label="Our Mission" text={mission.text} approved={mission.approved} />
        </div>
        <div className="mx-auto mt-16 max-w-2xl text-center">
          <p className="eyebrow justify-center">Our Motto</p>
          <p lang="sa" className="mt-4 font-display text-3xl font-semibold text-crimson sm:text-4xl">{school.mottoSanskrit}</p>
          <p className="mt-2 font-display text-xl font-medium text-navy">{school.mottoEnglish}</p>
          <p className="prose-body mt-4">Our motto expresses a simple idea: when young minds are inspired, success follows. It reminds us that our purpose is to awaken curiosity and confidence in every student.</p>
        </div>
      </Section>
      <CardGrid eyebrow="Core Values" title="The values we live by" items={coreValues} cols={4} tone="mist" />
      <FinalCta />
    </InnerPage>
  )
}
