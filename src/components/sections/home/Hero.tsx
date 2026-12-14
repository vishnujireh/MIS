import { m, useReducedMotion } from 'framer-motion'
import { BookOpenCheck, MapPin, ShieldCheck } from 'lucide-react'
import { hero } from '../../../data/home'
import { school } from '../../../data/school'
import { Button } from '../../common/Button'
import { Photo } from '../../common/Photo'

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[38%] bg-cream lg:block" />
      <div aria-hidden className="absolute -left-24 top-24 size-72 rounded-full bg-royal/5 blur-3xl" />
      <div className="container-site relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <div>
          <m.p {...fade(0)} className="eyebrow">{hero.eyebrow}</m.p>
          <h1
            id="hero-title"
            className="mt-5 text-[2.375rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.5rem]"
          >
            Where Young Minds <span className="text-royal">Discover</span>{' '}
            Their Potential
          </h1>
          <m.p {...fade(0.12)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.description}
          </m.p>
          <m.div {...fade(0.18)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to={hero.primaryCta.to} size="lg" arrow>{hero.primaryCta.label}</Button>
            <Button to={hero.secondaryCta.to} size="lg" variant="secondary">{hero.secondaryCta.label}</Button>
          </m.div>
          <m.ul {...fade(0.24)} className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
            {[
              { icon: BookOpenCheck, label: `${school.board} Curriculum` },
              { icon: ShieldCheck, label: 'Values-Based Learning' },
              { icon: MapPin, label: `${school.city}, ${school.state}` },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 font-medium text-navy">
                <span className="grid size-8 place-items-center rounded-full bg-mist text-royal">
                  <Icon aria-hidden className="size-4" />
                </span>
                {label}
              </li>
            ))}
          </m.ul>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <div aria-hidden className="absolute -right-4 -top-4 hidden h-28 w-28 rounded-tr-[2rem] border-r-2 border-t-2 border-gold/70 sm:block" />
          <Photo
            src={hero.image.src}
            alt={hero.image.alt}
            label={hero.image.label}
            tone="navy"
            priority
            className="aspect-[4/3] rounded-[2rem] shadow-lift sm:aspect-square lg:aspect-[4/5]"
          />
          <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl border border-line bg-white/95 p-4 shadow-lift backdrop-blur sm:left-auto sm:right-auto sm:-left-8 sm:max-w-sm sm:p-5">
            <img src={school.logo.src} alt="" width={64} height={64} className="size-14 shrink-0 sm:size-16" />
            <div>
              <p lang="sa" className="font-display text-[0.9375rem] font-semibold text-crimson">{school.mottoSanskrit}</p>
              <p className="mt-0.5 text-sm font-medium text-navy">{school.mottoEnglish}</p>
              <p className="mt-1 text-xs text-muted">{school.board} School · {school.city}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
