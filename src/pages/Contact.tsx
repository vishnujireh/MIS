import { MapPin, Navigation } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { ContactCard } from '../components/inner/ContactCard'
import { ContactForm } from '../components/forms/ContactForm'
import { SectionHeading } from '../components/common/SectionHeading'
import { SocialIcons, hasSocial } from '../components/common/SocialIcons'
import { Pending } from '../components/common/Pending'
import { school } from '../data/school'
import { settings } from '../data/settings'

export default function Contact() {
  return (
    <InnerPage>
      <section className="section bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div>
            <SectionHeading eyebrow="Get in Touch" title="We’d love to hear from you" description="Reach us using the details below, or send a message and we’ll respond as soon as possible." />
            <div className="mt-8 rounded-3xl border border-line p-6 sm:p-7">
              <p className="font-display text-lg font-semibold text-navy">{school.name}</p>
              <div className="mt-5"><ContactCard /></div>
              {hasSocial && (
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Follow us</p>
                  <SocialIcons className="mt-3" itemClassName="size-10 bg-mist text-navy hover:bg-navy hover:text-white" />
                </div>
              )}
              {!hasSocial && settings.showPlaceholders && <Pending label="Social media links" className="mt-6" />}
            </div>
          </div>
          <div className="rounded-3xl bg-cream p-6 sm:p-9">
            <h2 className="text-2xl font-semibold">Send us a message</h2>
            <p className="mt-2 text-sm text-muted">All fields marked * are required.</p>
            <div className="mt-7"><ContactForm /></div>
          </div>
        </div>
      </section>
      <section aria-label="Location map" className="bg-white pb-16 sm:pb-24">
        <div className="container-site">
          {school.mapEmbedUrl ? (
            <div className="overflow-hidden rounded-3xl border border-line">
              <iframe src={school.mapEmbedUrl} title={`Map showing the location of ${school.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full" allowFullScreen />
            </div>
          ) : (
            <div className="relative isolate grid h-72 place-items-center overflow-hidden rounded-3xl bg-mist text-center">
              <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-40"><defs><pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#c9d3e3" /></pattern></defs><rect width="100%" height="100%" fill="url(#map-grid)" /></svg>
              <div className="px-6">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-crimson text-white shadow-lift"><MapPin aria-hidden className="size-6" /></span>
                <p className="mt-4 font-display text-lg font-semibold text-navy">{school.city}, {school.state}</p>
                <p className="mt-1 text-sm text-muted">The map will appear here once the school’s exact location is confirmed.</p>
                {settings.showPlaceholders && <Pending label="Verified Google Maps location" className="mt-3" />}
              </div>
            </div>
          )}
          {school.mapLink && (
            <a href={school.mapLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-navy">
              <Navigation aria-hidden className="size-4" />Get directions on Google Maps
            </a>
          )}
        </div>
      </section>
    </InnerPage>
  )
}
