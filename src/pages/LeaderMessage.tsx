import { Quote, UserRound } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { PendingNotice } from '../components/inner/PendingNotice'
import { Photo } from '../components/common/Photo'
import { Pending } from '../components/common/Pending'
import { Button } from '../components/common/Button'
import { FinalCta } from '../components/sections/home/FinalCta'
import { school } from '../data/school'
import type { Leader } from '../data/leadership'

/** Editorial layout for the Chairman's and Principal's messages. */
export default function LeaderMessage({ leader }: { leader: Leader }) {
  return (
    <InnerPage>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative">
              <div aria-hidden className="absolute -bottom-4 -right-4 h-2/3 w-2/3 rounded-[1.75rem] bg-cream" />
              <Photo src={leader.photo} alt={leader.name ? `${leader.name}, ${leader.role}` : `${leader.role} of ${school.name}`} label={`${leader.role}'s photograph`} icon={UserRound} tone="navy" className="relative aspect-[4/5] rounded-[1.75rem] shadow-soft" />
            </div>
            <div className="mt-8 border-l-4 border-crimson pl-5">
              {leader.name ? <p className="font-display text-xl font-semibold text-navy">{leader.name}</p> : <Pending label={`${leader.role}'s name`} />}
              {leader.qualification && <p className="mt-1 text-sm text-muted">{leader.qualification}</p>}
              <p className="mt-1 text-sm font-medium text-royal">{leader.role}, {school.name}</p>
            </div>
          </aside>
          <article>
            <p className="eyebrow">{leader.role}'s Message</p>
            <Quote aria-hidden className="mt-6 size-12 text-gold" strokeWidth={1.4} />
            {leader.message ? (
              <div className="mt-4 space-y-5 text-[1.0625rem] leading-[1.85] text-ink/85 first-of-type:[&>p]:font-display first-of-type:[&>p]:text-xl first-of-type:[&>p]:text-navy">
                {leader.message.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </div>
            ) : (
              <PendingNotice className="mt-6" title={`The ${leader.role}'s message will be published soon`} action={<Button to="/contact" variant="secondary" className="shrink-0">Contact Us</Button>}>
                We publish only messages supplied and approved by the school.
              </PendingNotice>
            )}
            {leader.signature && <img src={leader.signature} alt={`Signature of ${leader.name ?? leader.role}`} className="mt-10 h-16 w-auto" loading="lazy" />}
          </article>
        </div>
      </Section>
      <FinalCta />
    </InnerPage>
  )
}
