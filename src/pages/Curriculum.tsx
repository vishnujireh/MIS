import { CalendarDays, Download } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { CardGrid } from '../components/inner/CardGrid'
import { PendingNotice } from '../components/inner/PendingNotice'
import { SplitSection } from '../components/inner/SplitSection'
import { Reveal } from '../components/common/Reveal'
import { Button } from '../components/common/Button'
import { FinalCta } from '../components/sections/home/FinalCta'
import { curriculumStages, classesOffered, subjects, academicSession, learningOutcomes } from '../data/academics'
import { sampleImage } from '../data/illustrative'

export default function Curriculum() {
  return (
    <InnerPage image={sampleImage('library')}>
      <SplitSection eyebrow="CBSE Curriculum" title="A nationally recognised framework" image={{ src: sampleImage('smartClassroom'), alt: 'Students in a smart classroom' }}>
        <p>The school follows the curriculum prescribed by the Central Board of Secondary Education (CBSE), New Delhi. The CBSE curriculum, aligned with the National Curriculum Framework, emphasises conceptual understanding, competency-based learning and the all-round development of every child.</p>
        <p>Learning is organised into stages, each with its own focus, so that students build steadily on what they have already learned.</p>
      </SplitSection>

      <Section eyebrow="Learning Stages" title="The CBSE learning journey" tone="mist" description="The stages below describe the CBSE framework. The classes offered by our school are listed further down.">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {curriculumStages.map((s, i) => (
            <li key={s.stage}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="relative h-full overflow-hidden rounded-2xl bg-white p-6 shadow-soft">
                  <span className="font-display text-5xl font-semibold text-navy/[0.06]">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="-mt-4 text-lg font-semibold">{s.stage}</h3>
                  <p className="mt-1 text-sm font-semibold text-royal">{s.classes}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.focus}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="At Our School" title="Classes and subjects">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">Classes offered</h3>
            {classesOffered ? <p className="prose-body mt-2">{classesOffered}</p> : <PendingNotice className="mt-4" title="Class information will be published soon">Please contact the school to confirm availability for your child’s class.</PendingNotice>}
          </div>
          <div>
            <h3 className="text-lg font-semibold">Subjects</h3>
            {subjects ? (
              <dl className="mt-4 divide-y divide-line rounded-2xl border border-line">
                {subjects.map((g) => (
                  <div key={g.group} className="grid gap-1 p-4 sm:grid-cols-[10rem_1fr]">
                    <dt className="text-sm font-semibold text-navy">{g.group}</dt>
                    <dd className="text-sm text-muted">{g.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <PendingNotice className="mt-4" title="Subject list will be published soon">Subjects follow the CBSE scheme of studies for each class.</PendingNotice>
            )}
          </div>
        </div>
      </Section>

      <CardGrid eyebrow="Learning Outcomes" title="What our students take with them" items={learningOutcomes} cols={4} tone="cream" />

      <Section eyebrow="Academic Session" title="The school year">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-line p-6 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold"><CalendarDays aria-hidden className="size-5" /></span>
          <p className="flex-1 text-[0.9375rem] text-muted">{academicSession.text} The detailed academic calendar is shared by the school at the start of each session.</p>
          {academicSession.calendarPdf && (
            <Button to={academicSession.calendarPdf} variant="secondary"><Download aria-hidden className="size-4" />Academic calendar (PDF)</Button>
          )}
        </div>
      </Section>
      <FinalCta />
    </InnerPage>
  )
}
