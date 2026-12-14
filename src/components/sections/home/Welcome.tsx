import { Check } from 'lucide-react'
import { welcome } from '../../../data/home'
import { school } from '../../../data/school'
import { Button } from '../../common/Button'
import { Photo } from '../../common/Photo'
import { Reveal } from '../../common/Reveal'
import { SectionHeading } from '../../common/SectionHeading'

export function Welcome() {
  return (
    <section className="section bg-white" aria-labelledby="welcome-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="About Our School" title={welcome.title} className="[&_h2]:scroll-mt-24" />
          <div className="mt-6 space-y-4">
            {welcome.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="prose-body">{p}</p>
            ))}
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {welcome.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm font-semibold text-navy">
                <span className="grid size-5 place-items-center rounded-full bg-gold/15 text-gold"><Check aria-hidden className="size-3.5" strokeWidth={3} /></span>
                {h}
              </li>
            ))}
          </ul>
          <Button to={welcome.cta.to} arrow className="mt-9">{welcome.cta.label}</Button>
        </Reveal>
        <Reveal delay={0.1} className="relative">
          <div aria-hidden className="absolute -bottom-5 -left-3 h-2/3 sm:-left-5 w-2/3 rounded-[1.75rem] bg-cream" />
          <Photo src={welcome.image.src} alt={welcome.image.alt} label={welcome.image.label} tone="mist" className="relative aspect-[4/3] rounded-[1.75rem] shadow-soft" />
          <div className="absolute -right-3 -top-5 hidden rounded-2xl bg-navy px-5 py-4 text-white shadow-lift sm:block">
            <p className="font-display text-2xl font-semibold text-gold">{school.board}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-white/70">Curriculum</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
