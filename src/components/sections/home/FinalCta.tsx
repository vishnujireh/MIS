import { finalCta } from '../../../data/home'
import { Button } from '../../common/Button'
import { Reveal } from '../../common/Reveal'

export function FinalCta() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="final-cta-title">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-cream px-6 py-12 sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-16">
            <div aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full border-[18px] border-gold/15" />
            <div className="relative max-w-xl">
              <h2 id="final-cta-title" className="text-[1.75rem] font-semibold leading-tight sm:text-[2.125rem]">{finalCta.title}</h2>
              <p className="mt-3 text-base text-muted sm:text-lg">{finalCta.description}</p>
            </div>
            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Button to={finalCta.primary.to} size="lg" arrow>{finalCta.primary.label}</Button>
              <Button to={finalCta.secondary.to} size="lg" variant="secondary">{finalCta.secondary.label}</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
