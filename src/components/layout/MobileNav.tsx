import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronDown, Mail, Phone, X } from 'lucide-react'
import { mainNav } from '../../data/navigation'
import { school } from '../../data/school'
import { cn } from '../../utils/cn'
import { Brand } from './Brand'
import { isActive } from './Header'

export function MobileNav({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => onClose(), [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    const current = mainNav.find((i) => i.children && isActive(i, pathname))
    setExpanded(current?.label ?? null)
    window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>('button, a')?.focus(), 50)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a, button')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <m.div
            className="absolute inset-0 bg-navy/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <m.div
            ref={panelRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
              <Brand />
              <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-10 place-items-center rounded-full text-navy hover:bg-mist">
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {mainNav.map((item) => {
                  const active = isActive(item, pathname)
                  if (!item.children)
                    return (
                      <li key={item.label}>
                        <NavLink
                          to={item.to}
                          end={item.to === '/'}
                          className={cn('flex min-h-12 items-center rounded-xl px-4 font-display text-[0.9375rem] font-medium', active ? 'bg-mist text-royal' : 'text-navy hover:bg-mist')}
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    )
                  const isOpen = expanded === item.label
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        className={cn('flex min-h-12 w-full items-center justify-between rounded-xl px-4 font-display text-[0.9375rem] font-medium', active ? 'text-royal' : 'text-navy', 'hover:bg-mist')}
                      >
                        {item.label}
                        <ChevronDown aria-hidden className={cn('size-4 transition-transform', isOpen && 'rotate-180')} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <m.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            {item.children.map((c) => (
                              <li key={c.to + c.label}>
                                <NavLink
                                  to={c.to}
                                  end
                                  className={({ isActive: a }) => cn('ml-4 flex min-h-11 items-center border-l-2 pl-4 text-sm', a ? 'border-gold font-semibold text-royal' : 'border-line text-muted hover:text-navy')}
                                >
                                  {c.label}
                                </NavLink>
                              </li>
                            ))}
                          </m.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="space-y-3 border-t border-line p-5">
              <Link to="/admissions" className="flex h-12 items-center justify-center rounded-full bg-crimson text-sm font-semibold text-white">
                Apply for Admission
              </Link>
              {(school.phone || school.email) && (
                <div className="flex justify-center gap-5 text-sm text-muted">
                  {school.phone && <a href={`tel:${school.phoneHref}`} className="flex items-center gap-1.5"><Phone className="size-4" aria-hidden />Call</a>}
                  {school.email && <a href={`mailto:${school.email}`} className="flex items-center gap-1.5"><Mail className="size-4" aria-hidden />Email</a>}
                </div>
              )}
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
