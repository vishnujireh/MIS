import type { LucideIcon } from 'lucide-react'
import { Camera } from 'lucide-react'
import { settings } from '../../data/settings'
import { cn } from '../../utils/cn'

type Tone = 'navy' | 'royal' | 'cream' | 'mist'

type Props = {
  src: string | null
  alt: string
  /** Shown on the placeholder so reviewers know which photograph is needed. */
  label?: string
  icon?: LucideIcon
  tone?: Tone
  className?: string
  imgClassName?: string
  priority?: boolean
  sizes?: string
}

const tones: Record<Tone, string> = {
  navy: 'bg-[radial-gradient(120%_90%_at_85%_10%,#1d4fa8_0%,#003080_38%,#001840_100%)] text-white/80',
  royal: 'bg-[radial-gradient(120%_90%_at_15%_0%,#2f68c9_0%,#0b3f9e_45%,#002566_100%)] text-white/80',
  cream: 'bg-[radial-gradient(120%_90%_at_80%_0%,#fffaf0_0%,#f4f0e5_55%,#e9e0c9_100%)] text-navy/60',
  mist: 'bg-[radial-gradient(120%_90%_at_20%_0%,#ffffff_0%,#eef2f8_55%,#dde5f1_100%)] text-navy/55',
}

/**
 * Image with a graceful branded fallback. Until the school supplies authorised photographs,
 * `src` is null and a tasteful placeholder is drawn instead of a stock image.
 */
export function Photo({ src, alt, label, icon: Icon = Camera, tone = 'navy', className, imgClassName, priority, sizes }: Props) {
  if (src) {
    return (
      <div className={cn('overflow-hidden bg-mist', className)}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          srcSet={/-1280\.webp$/.test(src) ? `${src.replace(/-1280\.webp$/, '-640.webp')} 640w, ${src} 1280w` : undefined}
          sizes={sizes ?? '(min-width: 1024px) 50vw, 100vw'}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      </div>
    )
  }
  const dark = tone === 'navy' || tone === 'royal'
  return (
    <div role="img" aria-label={alt} className={cn('relative isolate overflow-hidden', tones[tone], className)}>
      {/* fine line pattern */}
      <svg aria-hidden className={cn('absolute inset-0 h-full w-full', dark ? 'opacity-[0.10]' : 'opacity-[0.35]')}>
        <defs>
          <pattern id={`p-${tone}`} width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="28" stroke={dark ? '#ffffff' : '#c9b98f'} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#p-${tone})`} />
      </svg>
      <div aria-hidden className={cn('absolute -right-16 -top-16 size-56 rounded-full blur-3xl', dark ? 'bg-gold/25' : 'bg-gold/20')} />
      <div aria-hidden className={cn('absolute -bottom-20 -left-10 size-56 rounded-full blur-3xl', dark ? 'bg-crimson/20' : 'bg-royal/10')} />
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
        <span className={cn('grid size-12 place-items-center rounded-full ring-1', dark ? 'bg-white/10 ring-white/20' : 'bg-white/70 ring-navy/10')}>
          <Icon aria-hidden className="size-5" strokeWidth={1.6} />
        </span>
        {settings.showPlaceholders && label && (
          <span className="max-w-[16rem] text-xs font-medium uppercase tracking-[0.14em]">{label}</span>
        )}
      </div>
    </div>
  )
}
