import type { CardItem } from './CardGrid'
import { settings } from '../../data/settings'
import { Pending } from '../common/Pending'
import { PendingNotice } from './PendingNotice'

/** Activity cards; unconfirmed items show only in review mode. */
export function ActivityList({ items }: { items: Array<CardItem & { verified: boolean }> }) {
  const visible = items.filter((i) => i.verified || settings.showPlaceholders)
  if (!visible.length) return <PendingNotice title="Details will be published soon">The school will share the list of activities offered.</PendingNotice>
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
      {visible.map(({ icon: Icon, title, description, verified }) => (
        <li key={title} className="flex gap-4 bg-white p-6">
          {Icon && (
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/40 text-crimson">
              <Icon aria-hidden className="size-5" strokeWidth={1.8} />
            </span>
          )}
          <div>
            <h3 className="text-base font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
            {!verified && <Pending label="To be confirmed" className="mt-2" />}
          </div>
        </li>
      ))}
    </ul>
  )
}
