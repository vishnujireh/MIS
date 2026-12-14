import { InnerPage } from '../components/inner/InnerPage'
import { SplitSection } from '../components/inner/SplitSection'
import { CardGrid } from '../components/inner/CardGrid'
import { Section } from '../components/inner/Section'
import { Button } from '../components/common/Button'
import { AdmissionsCta } from '../components/sections/home/AdmissionsCta'
import { academicPhilosophy, educationalApproach, studentDevelopment, assessment, academicSupport } from '../data/academics'
import { sampleImage } from '../data/illustrative'

export default function Academics() {
  return (
    <InnerPage image={sampleImage('classroom')}>
      <SplitSection eyebrow="Academic Philosophy" title={academicPhilosophy.title} image={academicPhilosophy.image}>
        {academicPhilosophy.paragraphs.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
        <div className="flex flex-wrap gap-3 pt-3">
          <Button to="/academics/curriculum" arrow>Curriculum</Button>
          <Button to="/academics/teaching-methodology" variant="secondary">Teaching Methodology</Button>
        </div>
      </SplitSection>
      <CardGrid eyebrow="Educational Approach" title="How we teach" items={educationalApproach} cols={4} tone="mist" />
      <CardGrid eyebrow="Student Development" title="Growing the whole learner" description="Academic achievement matters, and so do the skills and values that help students thrive." items={studentDevelopment} cols={4} />
      <SplitSection eyebrow="Assessment" title={assessment.title} image={assessment.image} reverse tone="cream">
        {assessment.paragraphs.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
      </SplitSection>
      <Section eyebrow="Academic Support" title="Help when students need it" align="center">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {academicSupport.map(({ icon: Icon, title, description }) => (
            <li key={title} className="rounded-2xl border-t-4 border-gold bg-mist/60 p-6">
              {Icon && <Icon aria-hidden className="size-6 text-royal" />}
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Section>
      <AdmissionsCta />
    </InnerPage>
  )
}
