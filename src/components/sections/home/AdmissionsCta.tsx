import { admissionsCta } from '../../../data/home'
import { Button } from '../../common/Button'
import { Reveal } from '../../common/Reveal'

export function AdmissionsCta() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-20 text-white sm:py-24" aria-labelledby="admissions-cta-title">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_85%_20%,rgb(0_48_128/0.9)_0%,transparent_70%)]" />
      <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-[0.06]">
        <defs>
          <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#fff" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cta-grid)" />
      </svg>
      <div className="container-site">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center text-gold-soft">Admissions</p>
          <h2 id="admissions-cta-title" className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {admissionsCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/75 sm:text-lg">{admissionsCta.description}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to={admissionsCta.primary.to} variant="accent" size="lg" arrow>{admissionsCta.primary.label}</Button>
            <Button to={admissionsCta.secondary.to} variant="outline-light" size="lg">{admissionsCta.secondary.label}</Button>
          </div>
        </Reveal>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-gold/80" />
    </section>
  )
}
