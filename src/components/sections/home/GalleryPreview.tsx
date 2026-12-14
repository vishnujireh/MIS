import { Link } from 'react-router-dom'
import { Images } from 'lucide-react'
import { gallery } from '../../../data/gallery'
import { Button } from '../../common/Button'
import { Photo } from '../../common/Photo'
import { Reveal } from '../../common/Reveal'
import { SectionHeading } from '../../common/SectionHeading'
import { cn } from '../../../utils/cn'

const layout = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1 lg:col-span-2',
]
const tones = ['royal', 'cream', 'mist', 'mist', 'cream'] as const

export function GalleryPreview() {
  const items = gallery.slice(0, 5)
  return (
    <section className="section bg-mist" aria-labelledby="gallery-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Gallery" title="Moments from campus life" description="A glimpse of learning, celebration and everyday life at our school." />
          <Button to="/gallery" variant="secondary" arrow className="shrink-0">View All Gallery</Button>
        </div>
        <Reveal>
          <ul className="mt-12 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 lg:auto-rows-[12.5rem] lg:grid-cols-4">
            {items.map((g, i) => (
              <li key={g.caption} className={cn(layout[i])}>
                <Link to="/gallery" className="group relative block h-full overflow-hidden rounded-2xl">
                  <Photo src={g.src} alt={g.alt} icon={Images} tone={tones[i]} className="h-full transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-4 pt-10 text-sm font-semibold text-white">
                    {g.caption}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
