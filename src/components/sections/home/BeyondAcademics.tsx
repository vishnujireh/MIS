import { beyondAcademics } from '../../../data/home'
import { Button } from '../../common/Button'
import { Reveal } from '../../common/Reveal'
import { SectionHeading } from '../../common/SectionHeading'

export function BeyondAcademics() {
  return (
    <section className="section bg-white" aria-labelledby="beyond-title">
      <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Beyond Academics"
            title="Where talents find their stage"
            description="Life at school extends well beyond the classroom. Sports, arts and cultural life help students discover what they love and build confidence along the way."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/campus/sports" arrow>Sports & Activities</Button>
            <Button to="/campus/co-curricular" variant="secondary">Co-curricular</Button>
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {beyondAcademics.map(({ icon: Icon, title, description }, i) => (
            <li key={title} className="bg-white">
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <div className="group flex h-full gap-4 p-6 transition-colors duration-300 hover:bg-mist sm:p-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/40 text-crimson transition-colors group-hover:border-crimson group-hover:bg-crimson group-hover:text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
