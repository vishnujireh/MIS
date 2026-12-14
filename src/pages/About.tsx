import { Check, Eye, Target } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { SplitSection } from '../components/inner/SplitSection'
import { CardGrid } from '../components/inner/CardGrid'
import { StatementCard } from '../components/inner/StatementCard'
import { Section } from '../components/inner/Section'
import { Button } from '../components/common/Button'
import { AdmissionsCta } from '../components/sections/home/AdmissionsCta'
import { aboutIntro, philosophy, vision, mission, coreValues, learningApproach, commitment } from '../data/about'
import { sampleImage } from '../data/illustrative'
import { Photo } from '../components/common/Photo'
import { UserRound } from 'lucide-react'

export default function About() {
  return (
    <InnerPage image={sampleImage('campus')}>
      <SplitSection eyebrow="Who We Are" title={aboutIntro.title} image={aboutIntro.image}>
        {aboutIntro.paragraphs.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
      </SplitSection>

      <SplitSection eyebrow="Educational Philosophy" title={philosophy.title} image={philosophy.image} reverse tone="cream">
        {philosophy.paragraphs.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
      </SplitSection>

      <Section eyebrow="Vision & Mission" title="What guides us">
        <div className="grid gap-6 lg:grid-cols-2">
          <StatementCard icon={Eye} label="Our Vision" text={vision.text} approved={vision.approved} dark />
          <StatementCard icon={Target} label="Our Mission" text={mission.text} approved={mission.approved} />
        </div>
      </Section>

      <CardGrid eyebrow="Core Values" title="The values we live by" items={coreValues} cols={4} tone="mist" />
      <CardGrid eyebrow="Learning Approach" title="How our students learn" items={learningApproach} cols={4} />

      <SplitSection eyebrow="Our Promise" title={commitment.title} image={commitment.image} reverse tone="cream">
        <ul className="space-y-3">
          {commitment.points.map((p) => (
            <li key={p} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold"><Check aria-hidden className="size-3.5" strokeWidth={3} /></span>
              {p}
            </li>
          ))}
        </ul>
      </SplitSection>

      <Section eyebrow="Leadership" title="Guided by experienced leadership" description="Read messages from the people who lead our school community.">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { role: "Chairman's Message", to: '/about/chairman-message' },
            { role: "Principal's Message", to: '/about/principal-message' },
          ].map((l) => (
            <article key={l.to} className="flex items-center gap-5 rounded-2xl border border-line bg-white p-5 shadow-soft">
              <Photo src={null} alt={l.role} icon={UserRound} tone="navy" className="size-24 shrink-0 rounded-2xl" />
              <div>
                <h3 className="text-lg font-semibold">{l.role}</h3>
                <Button to={l.to} variant="link" arrow className="mt-2">Read message</Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <AdmissionsCta />
    </InnerPage>
  )
}
