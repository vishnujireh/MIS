import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

import type { Crumb } from '../../data/routes'
export type { Crumb }

export function Breadcrumbs({ items, tone = 'light' }: { items: Crumb[]; tone?: 'light' | 'dark' }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${tone === 'light' ? 'text-white/70' : 'text-muted'}`}>
        <li>
          <Link to="/" className="flex items-center gap-1 hover:text-gold"><Home aria-hidden className="size-3.5" />Home</Link>
        </li>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            <ChevronRight aria-hidden className="size-3.5 opacity-60" />
            {c.to && i < items.length - 1 ? (
              <Link to={c.to} className="hover:text-gold">{c.label}</Link>
            ) : (
              <span aria-current="page" className={tone === 'light' ? 'text-white' : 'text-navy'}>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
