import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { location, school } from '../../data/school'
import { Pending } from '../common/Pending'
import { settings } from '../../data/settings'

/** Contact details block (renders only configured values; pending markers in review mode). */
export function ContactCard({ dark }: { dark?: boolean }) {
  const rows = [
    { icon: MapPin, label: 'Address', value: school.fullAddress ?? `${location}, ${school.country}`, pending: !school.fullAddress ? 'Full address' : null },
    { icon: Phone, label: 'Phone', value: school.phone, href: school.phoneHref ? `tel:${school.phoneHref}` : undefined, pending: 'Phone number' },
    { icon: Mail, label: 'Email', value: school.email, href: school.email ? `mailto:${school.email}` : undefined, pending: 'Email address' },
    { icon: Clock, label: 'Office hours', value: school.officeHours, pending: 'Office hours' },
  ]
  return (
    <ul className="space-y-5">
      {rows.filter((r) => r.value || settings.showPlaceholders).map(({ icon: Icon, label, value, href, pending }) => (
        <li key={label} className="flex gap-4">
          <span className={dark ? 'grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-gold' : 'grid size-11 shrink-0 place-items-center rounded-full bg-mist text-royal'}>
            <Icon aria-hidden className="size-[1.1rem]" />
          </span>
          <div>
            <p className={dark ? 'text-xs font-semibold uppercase tracking-[0.14em] text-white/60' : 'text-xs font-semibold uppercase tracking-[0.14em] text-muted'}>{label}</p>
            {value ? (
              href ? <a href={href} className={dark ? 'mt-0.5 block font-medium text-white hover:text-gold' : 'mt-0.5 block font-medium text-navy hover:text-royal'}>{value}</a> : <p className={dark ? 'mt-0.5 font-medium text-white' : 'mt-0.5 font-medium text-navy'}>{value}</p>
            ) : null}
            {pending && (!value || (label === 'Address' && !school.fullAddress)) && <Pending label={pending} tone={dark ? 'light' : 'dark'} className={value ? 'mt-1.5' : 'mt-1'} />}
          </div>
        </li>
      ))}
    </ul>
  )
}
