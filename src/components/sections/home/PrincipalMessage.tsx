import { Quote, UserRound } from 'lucide-react'
import { principal } from '../../../data/home'
import { school } from '../../../data/school'
import { settings } from '../../../data/settings'
import { Button } from '../../common/Button'
import { Pending } from '../../common/Pending'
import { Photo } from '../../common/Photo'
import { Reveal } from '../../common/Reveal'

export function PrincipalMessage() {
  if (!principal.excerpt && !settings.showPlaceholders) return null
  return (
    <section className="section bg-mist" aria-labelledby="principal-title">
      <div className="container-site">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-white shadow-soft lg:grid-cols-[0.8fr_1.2fr] lg:gap-0">
          <Photo
            src={principal.photo}
            alt={principal.name ? `${principal.name}, ${principal.designation}` : `${principal.designation} of ${school.name}`}
            label="Principal's photograph"
            icon={UserRound}
            tone="navy"
            className="aspect-[4/3] h-full lg:aspect-auto lg:min-h-[28rem]"
          />
          <Reveal className="px-6 pb-10 sm:px-10 lg:px-14 lg:py-14">
            <p className="eyebrow">Principal's Message</p>
            <Quote aria-hidden className="mt-6 size-10 text-gold" strokeWidth={1.5} />
            <h2 id="principal-title" className="sr-only">Principal's Message</h2>
            {principal.excerpt ? (
              <blockquote className="mt-4 font-display text-xl font-medium leading-relaxed text-navy sm:text-2xl">{principal.excerpt}</blockquote>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-line bg-mist/60 p-5">
                <p className="text-[0.9375rem] leading-relaxed text-muted">
                  The Principal's welcome message will appear here once it is provided and approved by the school.
                </p>
                <Pending label="Message to be supplied" className="mt-3" />
              </div>
            )}
            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <span aria-hidden className="h-10 w-1 rounded-full bg-crimson" />
              <div>
                {principal.name ? (
                  <p className="font-display text-lg font-semibold text-navy">{principal.name}</p>
                ) : (
                  <Pending label="Principal's name" />
                )}
                <p className="mt-1 text-sm text-muted">{principal.designation}, {school.name}</p>
              </div>
            </div>
            <Button to={principal.cta.to} variant="link" arrow className="mt-6">{principal.cta.label}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
