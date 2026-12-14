import { useState } from 'react'
import { Award, BookOpen, Medal, Music2, Trophy } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { PendingNotice } from '../components/inner/PendingNotice'
import { Photo } from '../components/common/Photo'
import { Button } from '../components/common/Button'
import { FinalCta } from '../components/sections/home/FinalCta'
import { achievements, achievementCategories, type AchievementCategory } from '../data/achievements'
import { cn } from '../utils/cn'

const icons: Record<AchievementCategory, typeof Award> = { Academic: BookOpen, Sports: Medal, Cultural: Music2, Competitions: Trophy, 'Awards & Recognition': Award }

export default function Achievements() {
  const [cat, setCat] = useState<string>('All')
  const items = achievements.filter((a) => cat === 'All' || a.category === cat)
  return (
    <InnerPage>
      <Section eyebrow="Celebrating Success" title="Our students’ achievements" description="Recognising effort and excellence in academics, sports, the arts and beyond.">
        <div role="group" aria-label="Filter achievements by category" className="flex flex-wrap gap-2">
          {['All', ...achievementCategories].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn('h-10 rounded-full border px-4 text-sm font-medium transition-colors', cat === c ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink hover:border-royal hover:text-royal')}>
              {c}
            </button>
          ))}
        </div>
        {items.length ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => {
              const Icon = icons[a.category]
              return (
                <li key={a.title} className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
                  <Photo src={a.image} alt={a.title} icon={Icon} tone="cream" className="aspect-[16/10]" />
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-royal">{a.category} · {a.session}</p>
                    <h2 className="mt-2 text-lg font-semibold">{a.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {achievementCategories.map((c) => {
                const Icon = icons[c]
                return (
                  <li key={c} className="rounded-2xl border border-line bg-mist/50 p-5 text-center">
                    <span className="mx-auto grid size-12 place-items-center rounded-full bg-white text-gold shadow-soft"><Icon aria-hidden className="size-5" /></span>
                    <p className="mt-3 text-sm font-semibold text-navy">{c}</p>
                  </li>
                )
              })}
            </ul>
            <PendingNotice className="mt-8" title="Achievements will be published once verified" action={<Button to="/news" variant="secondary" className="shrink-0">Latest News</Button>}>
              We share only achievements confirmed by the school.
            </PendingNotice>
          </>
        )}
      </Section>
      <FinalCta />
    </InnerPage>
  )
}
