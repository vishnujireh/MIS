import { Link } from 'react-router-dom'
import { school } from '../../data/school'
import { cn } from '../../utils/cn'

export function Brand({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Link to="/" className={cn('flex items-center gap-3', className)} aria-label={`${school.name} ${school.mottoEnglish} – home`}>
      <img src={school.logo.src} alt="" width={52} height={52} className="size-12 shrink-0 sm:size-[3.25rem]" />
      <span className="flex flex-col leading-tight">
        <span className={cn('whitespace-nowrap font-display text-[0.9375rem] font-semibold sm:text-base xl:text-[0.9375rem] min-[1400px]:text-base', tone === 'dark' ? 'text-navy' : 'text-white')}>
          {school.name}
        </span>
        <span className={cn('mt-0.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em]', tone === 'dark' ? 'text-gold-ink' : 'text-gold-soft')}>
          {school.mottoEnglish}
        </span>
      </span>
    </Link>
  )
}
