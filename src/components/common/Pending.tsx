import { settings } from '../../data/settings'
import { cn } from '../../utils/cn'

/** Visible marker for content the school still needs to supply. Renders nothing on the live site. */
export function Pending({ label, className, tone = 'dark' }: { label: string; className?: string; tone?: 'dark' | 'light' }) {
  if (!settings.showPlaceholders) return null
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border border-dashed px-2 py-0.5 text-[0.6875rem] font-medium tracking-wide',
        tone === 'dark' ? 'border-crimson/40 bg-crimson/5 text-crimson' : 'border-gold/60 bg-white/5 text-gold-soft',
        className,
      )}
      title="Placeholder: to be supplied and verified by the school"
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}
