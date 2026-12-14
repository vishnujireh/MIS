import { useState } from 'react'
import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { PendingNotice } from '../components/inner/PendingNotice'
import { NewsCard } from '../components/cards/NewsCard'
import { Reveal } from '../components/common/Reveal'
import { news } from '../data/news'
import { settings } from '../data/settings'
import { cn } from '../utils/cn'

export const publishedNews = () => news.filter((n) => !n.sample || settings.showPlaceholders).sort((a, b) => b.date.localeCompare(a.date))

export default function News() {
  const all = publishedNews()
  const cats = ['All', ...Array.from(new Set(all.map((n) => n.category)))]
  const [cat, setCat] = useState('All')
  const items = all.filter((n) => cat === 'All' || n.category === cat)
  return (
    <InnerPage>
      <Section>
        {all.length > 0 && (
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn('h-10 rounded-full border px-4 text-sm font-medium transition-colors', cat === c ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink hover:border-royal hover:text-royal')}>
                {c}
              </button>
            ))}
          </div>
        )}
        {items.length ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((n, i) => (
              <li key={n.slug}><Reveal delay={(i % 3) * 0.05} className="h-full"><NewsCard item={n} /></Reveal></li>
            ))}
          </ul>
        ) : (
          <PendingNotice title="News and events will be published soon">Check back for the latest updates from our school.</PendingNotice>
        )}
      </Section>
    </InnerPage>
  )
}
