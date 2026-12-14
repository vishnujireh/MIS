import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { PendingNotice } from '../components/inner/PendingNotice'
import { Photo } from '../components/common/Photo'
import { Pending } from '../components/common/Pending'
import { Reveal } from '../components/common/Reveal'
import { AdmissionsCta } from '../components/sections/home/AdmissionsCta'
import { facilityDetails } from '../data/campus'
import { settings } from '../data/settings'
import { sampleImage } from '../data/illustrative'

export default function Facilities() {
  const items = facilityDetails.filter((f) => f.verified || settings.showPlaceholders)
  return (
    <InnerPage image={sampleImage('campus')}>
      <Section eyebrow="Our Campus" title="Facilities that support every kind of learning" description="Thoughtfully planned spaces for study, discovery, play and wellbeing.">
        {items.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <article className="group h-full overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-lift">
                    <div className="relative overflow-hidden">
                      <Photo src={f.image} alt={f.title} icon={f.icon} tone={i % 2 ? 'cream' : 'mist'} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.04]" />
                      <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-white/95 text-royal shadow-sm">
                        <f.icon aria-hidden className="size-[1.1rem]" />
                      </span>
                    </div>
                    <div className="p-6">
                      <h2 className="text-lg font-semibold">{f.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
                      {!f.verified && <Pending label="To be confirmed" className="mt-3" />}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <PendingNotice title="Facility details will be published soon" />
        )}
      </Section>
      <AdmissionsCta />
    </InnerPage>
  )
}
