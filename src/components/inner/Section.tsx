import type { ReactNode } from 'react'
import { SectionHeading } from '../common/SectionHeading'
import { cn } from '../../utils/cn'

const bg = { white: 'bg-white', mist: 'bg-mist', cream: 'bg-cream' }

/** Generic titled section wrapper. */
export function Section({ eyebrow, title, description, children, tone = 'white', align = 'left', id, className }: {
  eyebrow?: string; title?: string; description?: string; children: ReactNode; tone?: 'white' | 'mist' | 'cream'; align?: 'left' | 'center'; id?: string; className?: string
}) {
  return (
    <section id={id} className={cn('section scroll-mt-28', bg[tone], className)}>
      <div className="container-site">
        {title && <SectionHeading eyebrow={eyebrow} title={title} description={description} align={align} />}
        <div className={cn(title && 'mt-12')}>{children}</div>
      </div>
    </section>
  )
}
