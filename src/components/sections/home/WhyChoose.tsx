import { whyChoose } from '../../../data/home'
import { school } from '../../../data/school'
import { Reveal } from '../../common/Reveal'
import { SectionHeading } from '../../common/SectionHeading'

export function WhyChoose() {
  return (
    <section className="section bg-mist" aria-labelledby="why-title">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow={`Why Choose ${school.shortName}`}
          title="An education that shapes the whole child"
          description="Thoughtful teaching, caring guidance and a balanced school life that prepares students for what comes next."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map(({ icon: Icon, title, description }, i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <article className="group h-full rounded-2xl border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royal/20 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-royal">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
