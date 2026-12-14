import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu } from 'lucide-react'
import { mainNav, type NavItem } from '../../data/navigation'
import { school } from '../../data/school'
import { cn } from '../../utils/cn'
import { MobileNav } from './MobileNav'

export function isActive(item: NavItem, pathname: string) {
  if (item.to === '/') return pathname === '/'
  const targets = [item.to, ...(item.children?.map((c) => c.to) ?? [])]
  return targets.some((t) => pathname === t || pathname.startsWith(t + '/'))
}

const pill = (active: boolean, open = false) =>
  cn(
    'relative flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[0.8125rem] font-medium transition-colors duration-200 min-[1400px]:px-3 min-[1400px]:text-sm',
    active ? 'bg-navy text-white' : open ? 'bg-mist text-navy' : 'text-ink hover:bg-mist hover:text-navy',
  )

function ActiveDot({ show }: { show: boolean }) {
  if (!show) return null
  return <span aria-hidden className="absolute -bottom-[3px] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold ring-2 ring-white" />
}

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const ref = useRef<HTMLLIElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const active = isActive(item, pathname)
  const id = `menu-${item.label.toLowerCase().replace(/\W+/g, '-')}`

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        window.clearTimeout(timer.current)
        setOpen(true)
      }}
      onMouseLeave={() => {
        timer.current = window.setTimeout(() => setOpen(false), 140)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          ref.current?.querySelector('button')?.focus()
        }
      }}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className={pill(active, open)}>
        {item.label}
        <ChevronDown aria-hidden className={cn('size-3.5 opacity-70 transition-transform duration-200', open && 'rotate-180')} />
        <ActiveDot show={active} />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            id={id}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
          >
            <div className="flex w-[34rem] overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-lift">
              <ul className="flex-1 p-1">
                {item.children!.map((c) => (
                  <li key={c.to + c.label}>
                    <NavLink to={c.to} end className={({ isActive: a }) => cn('group flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-mist', a && 'bg-mist')}>
                      {({ isActive: a }) => (
                        <>
                          <span className="flex-1">
                            <span className={cn('block text-sm font-semibold', a ? 'text-royal' : 'text-navy')}>{c.label}</span>
                            {c.description && <span className="mt-0.5 block text-xs text-muted">{c.description}</span>}
                          </span>
                          <ArrowRight aria-hidden className="size-4 -translate-x-1 text-royal opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
              {item.feature && (
                <Link
                  to={item.feature.cta.to}
                  className="group relative isolate flex w-52 shrink-0 flex-col justify-end overflow-hidden rounded-2xl bg-navy p-5 text-white"
                >
                  <img src={school.logo.src} alt="" aria-hidden className="absolute -right-10 -top-10 -z-10 size-40 opacity-[0.12]" />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-royal/60 to-transparent" />
                  <span aria-hidden className="mb-auto h-0.5 w-8 rounded-full bg-gold" />
                  <span className="mt-10 font-display text-base font-semibold leading-snug">{item.feature.title}</span>
                  <span className="mt-1.5 text-xs leading-relaxed text-white/70">{item.feature.text}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold">
                    {item.feature.cta.label}
                    <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn('sticky top-0 z-40 transition-[padding] duration-300', scrolled ? 'pt-2' : 'pt-3 sm:pt-4')}>
      {/* soft fade so content scrolling underneath never clashes with the floating bar */}
      <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-white via-white/80 to-transparent transition-opacity duration-300', scrolled ? 'opacity-100' : 'opacity-0')} />
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div
          className={cn(
            'relative flex items-center justify-between gap-3 rounded-full border bg-white/95 px-2 backdrop-blur-md transition-all duration-300 supports-[backdrop-filter]:bg-white/85',
            scrolled ? 'h-16 sm:h-[4.5rem] border-line shadow-[0_12px_32px_-14px_rgb(0_24_64/0.35)]' : 'h-16 sm:h-[4.5rem] border-line/80 shadow-[0_8px_28px_-16px_rgb(0_24_64/0.28)]',
          )}
        >
          {/* Brand: crest medallion hangs below the bar at the top of the page, then tucks in on scroll */}
          <Link to="/" aria-label={`${school.name} ${school.mottoEnglish} – home`} className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3">
            <span
              className={cn(
                'relative grid shrink-0 place-items-center rounded-full bg-white transition-all duration-300',
'size-12 ring-1 ring-line sm:size-14',
              )}
            >
              <img src={school.logo.src} alt="" width={80} height={80} className="size-11 sm:size-[3.25rem]" />
            </span>
            <span className="leading-tight xl:hidden">
              <span className="block whitespace-nowrap font-display text-[0.8125rem] font-semibold text-navy min-[380px]:text-sm min-[400px]:text-[0.9375rem] sm:text-base">{school.name}</span>
              <span className="mt-0.5 block whitespace-nowrap text-[0.5625rem] font-semibold uppercase tracking-[0.14em] min-[400px]:text-[0.625rem] text-gold-ink sm:text-[0.6875rem]">
                {school.mottoEnglish}
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) =>
                item.children ? (
                  <Dropdown key={item.label} item={item} />
                ) : (
                  <li key={item.label}>
                    <NavLink to={item.to} end={item.to === '/'} className={({ isActive: a }) => pill(a)}>
                      {({ isActive: a }) => (
                        <>
                          {item.label}
                          <ActiveDot show={a} />
                        </>
                      )}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/admissions"
              className="group hidden h-14 items-center gap-2 whitespace-nowrap rounded-full bg-crimson pl-5 pr-2 text-sm font-semibold text-white transition hover:bg-crimson-700 sm:inline-flex"
            >
              Apply Now
              <span className="grid size-9 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-[-45deg]">
                <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
            <button
              type="button"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-navy sm:size-14 text-white transition-colors hover:bg-royal xl:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(true)}
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </div>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </header>
  )
}
