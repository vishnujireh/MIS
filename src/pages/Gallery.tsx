import { useState } from 'react'
import { Expand } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { PendingNotice } from '../components/inner/PendingNotice'
import { Photo } from '../components/common/Photo'
import { Lightbox } from '../components/gallery/Lightbox'
import { gallery, galleryCategories } from '../data/gallery'
import { sampleImage } from '../data/illustrative'
import { cn } from '../utils/cn'

export default function Gallery() {
  const [filter, setFilter] = useState<string>('All')
  const [index, setIndex] = useState<number | null>(null)
  const available = galleryCategories.filter((c) => gallery.some((g) => g.category === c))
  const items = gallery.filter((g) => g.src && (filter === 'All' || g.category === filter))

  return (
    <InnerPage image={sampleImage('cultural')}>
      <Section>
        <div role="group" aria-label="Filter photos by category" className="flex flex-wrap gap-2">
          {['All', ...available].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={cn('h-10 rounded-full border px-4 text-sm font-medium transition-colors', filter === c ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink hover:border-royal hover:text-royal')}
            >
              {c}
            </button>
          ))}
        </div>
        {items.length ? (
          <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
            {items.map((g, i) => (
              <li key={g.caption + g.alt} className="break-inside-avoid">
                <button type="button" onClick={() => setIndex(i)} className="group relative block w-full overflow-hidden rounded-2xl text-left" aria-label={`Open photo: ${g.caption}`}>
                  <Photo src={g.src} alt={g.alt} priority={i < 2} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={cn('transition-transform duration-500 group-hover:scale-[1.03]', i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]')} />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-navy/85 to-transparent p-4 pt-12 text-white">
                    <span>
                      <span className="block text-sm font-semibold">{g.caption}</span>
                      {g.category !== g.caption && <span className="text-xs text-white/70">{g.category}</span>}
                    </span>
                    <Expand aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <PendingNotice className="mt-10" title="Photos will be added soon" />
        )}
      </Section>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </InnerPage>
  )
}
