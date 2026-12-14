import { facilities } from '../../../data/home'
import { settings } from '../../../data/settings'
import { Button } from '../../common/Button'
import { Pending } from '../../common/Pending'
import { Photo } from '../../common/Photo'
import { Reveal } from '../../common/Reveal'
import { SectionHeading } from '../../common/SectionHeading'

export function FacilitiesPreview() {
  const items = facilities.filter((f) => f.verified || settings.showPlaceholders)
  if (!items.length) return null
  return (
    <section className="section bg-cream" aria-labelledby="facilities-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Infrastructure & Facilities"
            title="Spaces designed for learning and growth"
            description="A safe, well-planned campus where students can study, explore and play with confidence."
          />
          <Button to="/campus/facilities" variant="secondary" arrow className="shrink-0">View All Facilities</Button>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift">
                  <div className="overflow-hidden">
                    <Photo
                      src={f.image}
                      alt={f.title}
                      icon={f.icon}
                      tone={i % 2 ? 'cream' : 'mist'}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[16/9] transition-transform duration-500 group-hover:scale-[1.04] sm:aspect-[4/3]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.description}</p>
                    {!f.verified && <Pending label="To be confirmed" className="mt-3" />}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
