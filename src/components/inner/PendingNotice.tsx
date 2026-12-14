import { FileClock } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

/**
 * Shown where official content has not been supplied yet. Unlike <Pending/>, this stays visible on the
 * live site, because it states a fact ("details will be published"), not a placeholder value.
 */
export function PendingNotice({ title, children, action, className }: { title: string; children?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col items-start gap-4 rounded-2xl border border-dashed border-navy/20 bg-mist/70 p-6 sm:flex-row sm:items-center sm:p-7', className)}>
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-gold shadow-soft">
        <FileClock aria-hidden className="size-5" />
      </span>
      <div className="flex-1">
        <h3 className="text-base font-semibold">{title}</h3>
        {children && <div className="mt-1 text-sm leading-relaxed text-muted">{children}</div>}
      </div>
      {action}
    </div>
  )
}
