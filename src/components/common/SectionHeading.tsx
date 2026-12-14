import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type Props = {
  eyebrow?: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'dark', as: Tag = 'h2', className }: Props) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', className)}>
      {eyebrow && <p className={cn('eyebrow', tone === 'light' && 'text-gold-soft', align === 'center' && 'justify-center')}>{eyebrow}</p>}
      <Tag
        className={cn(
          'mt-3 text-[1.75rem] font-semibold leading-tight sm:text-[2.125rem] lg:text-[2.375rem]',
          tone === 'light' && 'text-white',
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', tone === 'light' ? 'text-white/75' : 'text-muted')}>{description}</p>
      )}
    </div>
  )
}
