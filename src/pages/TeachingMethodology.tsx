import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { Photo } from '../components/common/Photo'
import { Reveal } from '../components/common/Reveal'
import { FinalCta } from '../components/sections/home/FinalCta'
import { methodology } from '../data/academics'
import { sampleImage } from '../data/illustrative'
import { cn } from '../utils/cn'

export default function TeachingMethodology() {
  return (
    <InnerPage image={sampleImage('smartClassroom')}>
      <Section eyebrow="Our Methods" title="Teaching that keeps every student involved" description="Six principles shape how lessons are planned and taught in every classroom.">
        <ol className="space-y-6 lg:space-y-10">
          {methodology.map(({ icon: Icon, title, description, image }, i) => (
            <li key={title}>
              <Reveal>
                <article className={cn('grid items-center gap-6 overflow-hidden rounded-3xl border border-line bg-white shadow-soft md:grid-cols-2', i % 2 === 1 && 'md:[&>*:first-child]:order-2')}>
                  <Photo src={image} alt={title} icon={Icon} tone="mist" className="aspect-[16/10] h-full md:aspect-auto md:min-h-[18rem]" />
                  <div className="p-7 sm:p-10">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm font-semibold text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                      <span aria-hidden className="h-px w-10 bg-gold/50" />
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{description}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
      <FinalCta />
    </InnerPage>
  )
}
