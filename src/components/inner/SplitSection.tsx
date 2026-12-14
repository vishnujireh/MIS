import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Photo } from '../common/Photo'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import { cn } from '../../utils/cn'

type Props = {
  eyebrow?: string
  title: string
  children: ReactNode
  image?: { src: string | null; alt: string; label?: string; icon?: LucideIcon }
  reverse?: boolean
  tone?: 'white' | 'mist' | 'cream'
  id?: string
}

const bg = { white: 'bg-white', mist: 'bg-mist', cream: 'bg-cream' }

/** Two-column text + photo section used across inner pages. */
export function SplitSection({ eyebrow, title, children, image, reverse, tone = 'white', id }: Props) {
  return (
    <section id={id} className={cn('section scroll-mt-28', bg[tone])}>
      <div className={cn('container-site grid items-center gap-12 lg:gap-20', image && 'lg:grid-cols-2')}>
        <Reveal className={cn(reverse && image && 'lg:order-2')}>
          <SectionHeading eyebrow={eyebrow} title={title} />
          <div className="mt-6 space-y-4 [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted sm:[&_p]:text-[1.0625rem]">{children}</div>
        </Reveal>
        {image && (
          <Reveal delay={0.08} className={cn('relative', reverse && 'lg:order-1')}>
            <div aria-hidden className={cn('absolute -bottom-4 h-2/3 w-2/3 rounded-[1.75rem]', reverse ? '-left-4' : '-right-4', tone === 'cream' ? 'bg-white' : 'bg-cream')} />
            <Photo src={image.src} alt={image.alt} label={image.label} icon={image.icon} tone="mist" className="relative aspect-[4/3] rounded-[1.75rem] shadow-soft" />
          </Reveal>
        )}
      </div>
    </section>
  )
}
