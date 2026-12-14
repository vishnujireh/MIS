import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Newspaper } from 'lucide-react'
import type { NewsItem } from '../../data/news'
import { formatDate } from '../../utils/date'
import { Photo } from '../common/Photo'
import { Pending } from '../common/Pending'

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative overflow-hidden">
        <Photo src={item.image} alt={item.title} icon={Newspaper} tone="mist" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.04]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-royal shadow-sm">{item.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-xs font-medium text-muted">
          <CalendarDays aria-hidden className="size-3.5 text-gold" />
          <time dateTime={item.date}>{formatDate(item.date)}</time>
          {item.sample && <Pending label="Sample" className="ml-auto" />}
        </p>
        <h3 className="mt-3 text-lg font-semibold leading-snug">
          <Link to={`/news/${item.slug}`} className="after:absolute after:inset-0 group-hover:text-royal">{item.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{item.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-royal">
          Read More <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  )
}
