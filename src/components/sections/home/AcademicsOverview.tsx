import { academics } from '../../../data/home'
import { Button } from '../../common/Button'
import { Photo } from '../../common/Photo'
import { Reveal } from '../../common/Reveal'
import { SectionHeading } from '../../common/SectionHeading'

export function AcademicsOverview() {
  return (
    <section className="section bg-white" aria-labelledby="academics-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <Photo src={academics.image.src} alt={academics.image.alt} label={academics.image.label} tone="cream" className="aspect-[4/3] rounded-[1.75rem] lg:aspect-[4/5]" />
          <div aria-hidden className="absolute -right-4 bottom-10 hidden h-24 w-1.5 rounded-full bg-crimson lg:block" />
        </Reveal>
        <Reveal delay={0.08} className="order-1 lg:order-2">
          <SectionHeading eyebrow="Academics" title={academics.title} description={academics.description} />
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {academics.points.map((p, i) => (
              <li key={p.title} className="flex gap-5 py-4">
                <span className="font-display text-sm font-semibold text-gold-ink tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Button to={academics.cta.to} arrow className="mt-8">{academics.cta.label}</Button>
        </Reveal>
      </div>
    </section>
  )
}
