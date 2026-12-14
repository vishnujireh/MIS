import { news } from '../../../data/news'
import { settings } from '../../../data/settings'
import { Button } from '../../common/Button'
import { NewsCard } from '../../cards/NewsCard'
import { Reveal } from '../../common/Reveal'
import { SectionHeading } from '../../common/SectionHeading'

export function NewsPreview() {
  const items = news
    .filter((n) => !n.sample || settings.showPlaceholders)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)
  if (!items.length) return null
  return (
    <section className="section bg-white" aria-labelledby="news-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="News & Events" title="Latest from our school" />
          <Button to="/news" variant="secondary" arrow className="shrink-0">View All News</Button>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((n, i) => (
            <li key={n.slug}>
              <Reveal delay={i * 0.06} className="h-full"><NewsCard item={n} /></Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
