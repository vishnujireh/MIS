import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { footerColumns } from '../../data/navigation'
import { location, school } from '../../data/school'
import { SocialIcons } from '../common/SocialIcons'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      {/* crest watermark */}
      <img
        src={school.logo.srcLarge}
        alt=""
        aria-hidden
        loading="lazy"
        width={560}
        height={560}
        className="pointer-events-none absolute -right-48 top-16 -z-10 hidden size-[35rem] opacity-[0.03] grayscale lg:block"
      />
      <div aria-hidden className="h-0.5 bg-gold" />

      {/* Upper band: identity + call to action */}
      <div className="container-site">
        <div className="flex flex-col gap-10 border-b border-white/10 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
          <Link to="/" className="flex items-center gap-5">
            <img src={school.logo.src} alt="" width={88} height={88} loading="lazy" className="size-20 shrink-0 sm:size-[5.5rem]" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-semibold text-white sm:text-2xl">{school.name}</span>
              <span lang="sa" className="mt-2 block text-sm font-medium text-gold-soft">{school.mottoSanskrit}</span>
              <span className="mt-1 block text-xs font-medium uppercase tracking-[0.16em] text-gold">{school.mottoEnglish}</span>
            </span>
          </Link>
          <div className="lg:max-w-md lg:text-right">
            <p className="font-display text-lg font-semibold sm:text-xl">Begin your child's journey with us</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                to="/admissions"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold transition hover:bg-crimson-700"
              >
                Admission Enquiry
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold transition hover:border-white hover:bg-white/5"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Link columns + contact */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.25fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <h2 className="font-display text-base font-semibold text-white">Visit Us</h2>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>{school.fullAddress ?? `${location}, ${school.country}`}</span>
              </li>
              {school.phone && (
                <li className="flex gap-3">
                  <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href={`tel:${school.phoneHref}`} className="hover:text-white">{school.phone}</a>
                </li>
              )}
              {school.email && (
                <li className="flex gap-3">
                  <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href={`mailto:${school.email}`} className="break-all hover:text-white">{school.email}</a>
                </li>
              )}
            </ul>
            <Link to="/contact" className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-white">
              Contact & directions
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <SocialIcons className="mt-6" itemClassName="size-9 border border-white/15 text-white/80 hover:border-gold hover:bg-gold hover:text-navy" />
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title} className={col.title.startsWith('Admissions') ? 'col-span-2 sm:col-span-1' : undefined}>
              <h2 className="font-display text-base font-semibold text-white">{col.title}</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="text-white/70 transition-colors hover:text-gold">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-black/20">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-white/55 md:flex-row md:text-left">
          <p>© {year} {school.name}, {school.city}. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <li><Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-gold">Terms &amp; Conditions</Link></li>
            <li><Link to="/cbse-disclosure" className="hover:text-gold">CBSE Mandatory Disclosure</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
