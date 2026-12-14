import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Tag } from 'lucide-react'
import { PageBanner } from '../components/common/PageBanner'
import { Seo } from '../components/common/Seo'
import { Photo } from '../components/common/Photo'
import { Pending } from '../components/common/Pending'
import { NewsCard } from '../components/cards/NewsCard'
import { publishedNews } from './News'
import { breadcrumbJsonLd } from '../data/routes'
import { school } from '../data/school'
import { settings } from '../data/settings'
import { formatDate } from '../utils/date'
import NotFound from './NotFound'

export default function NewsDetail() {
  const { slug } = useParams()
  const all = publishedNews()
  const item = all.find((n) => n.slug === slug)
  if (!item) return <NotFound />
  const related = all.filter((n) => n.slug !== item.slug).sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category)).slice(0, 3)
  const crumbs = [{ label: 'News & Events', to: '/news' }, { label: item.title }]
  const article = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: item.title,
    datePublished: item.date,
    description: item.excerpt,
    ...(item.image ? { image: [settings.siteUrl + item.image] } : {}),
    author: { '@type': 'Organization', name: school.name },
    publisher: { '@type': 'Organization', name: school.name, logo: { '@type': 'ImageObject', url: settings.siteUrl + school.logo.srcLarge } },
    mainEntityOfPage: `${settings.siteUrl}/news/${item.slug}`,
  }
  return (
    <>
      <Seo title={item.title} description={item.excerpt} type="article" image={item.image ?? undefined} jsonLd={[breadcrumbJsonLd(crumbs), article]} />
      <PageBanner title={item.title} crumbs={crumbs} eyebrow="News & Events" />
      <article className="section bg-white">
        <div className="container-site max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-1.5"><CalendarDays aria-hidden className="size-4 text-gold" /><time dateTime={item.date}>{formatDate(item.date)}</time></span>
            <span className="flex items-center gap-1.5"><Tag aria-hidden className="size-4 text-gold" />{item.category}</span>
            {item.sample && <Pending label="Sample entry" />}
          </div>
          <Photo src={item.image} alt={item.title} priority className="mt-8 aspect-[16/9] rounded-3xl" />
          <div className="mt-10 space-y-5 text-[1.0625rem] leading-[1.85] text-ink/85">
            <p className="font-display text-xl text-navy">{item.excerpt}</p>
            {item.content.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <Link to="/news" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-navy">
            <ArrowLeft aria-hidden className="size-4" />Back to all news
          </Link>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section bg-mist">
          <div className="container-site">
            <h2 className="text-2xl font-semibold sm:text-3xl">Related news</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((n) => <li key={n.slug}><NewsCard item={n} /></li>)}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
