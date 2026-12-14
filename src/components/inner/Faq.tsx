import { Plus } from 'lucide-react'

export type FaqItem = { q: string; a: string }

/** Accessible accordion built on native <details>. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-base font-medium text-navy">
            {f.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mist text-royal transition-transform duration-300 group-open:rotate-45">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 pb-6 pr-12 text-[0.9375rem] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
