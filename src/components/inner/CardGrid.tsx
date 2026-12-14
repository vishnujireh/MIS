import type { LucideIcon } from 'lucide-react'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import { cn } from '../../utils/cn'

export type CardItem = { icon?: LucideIcon; title: string; description: string }

type Props = {
  eyebrow?: string
  title?: string
  description?: string
  items: CardItem[]
  cols?: 2 | 3 | 4
  tone?: 'white' | 'mist' | 'cream'
  align?: 'left' | 'center'
}

const colClass = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }
const bg = { white: 'bg-white', mist: 'bg-mist', cream: 'bg-cream' }

/** Section of icon cards (same card style as the homepage "Why Choose MIS"). */
export function CardGrid({ eyebrow, title, description, items, cols = 3, tone = 'white', align = 'center' }: Props) {
  return (
    <section className={cn('section', bg[tone])}>
      <div className="container-site">
        {title && <SectionHeading align={align} eyebrow={eyebrow} title={title} description={description} />}
        <ul className={cn('grid gap-5', colClass[cols], title && 'mt-12')}>
          {items.map(({ icon: Icon, title: t, description: d }, i) => (
            <li key={t}>
              <Reveal delay={(i % cols) * 0.05} className="h-full">
                <article className={cn('group h-full rounded-2xl border border-line p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift', tone === 'white' ? 'bg-mist/40' : 'bg-white')}>
                  {Icon ? (
                    <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-royal">
                      <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                    </span>
                  ) : (
                    <span className="font-display text-sm font-semibold text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                  )}
                  <h3 className="mt-5 text-lg font-semibold">{t}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{d}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
