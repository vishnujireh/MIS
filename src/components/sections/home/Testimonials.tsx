import { Quote } from 'lucide-react'
import { testimonials } from '../../../data/testimonials'
import { SectionHeading } from '../../common/SectionHeading'

/** Hidden until genuine testimonials are added in data/testimonials.ts. */
export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="section bg-white" aria-labelledby="testimonials-title">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Parent Voices" title="What our families say" />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name} className="rounded-2xl border border-line bg-white p-7 shadow-soft">
              <Quote aria-hidden className="size-7 text-gold" />
              <blockquote className="mt-4 text-[0.9375rem] leading-relaxed text-ink">{t.quote}</blockquote>
              <p className="mt-5 font-semibold text-navy">{t.name}</p>
              <p className="text-sm text-muted">{t.relation}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
