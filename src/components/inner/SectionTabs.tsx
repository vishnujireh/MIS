import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { mainNav, type NavItem, type NavLink as NavLinkItem } from '../../data/navigation'
import { cn } from '../../utils/cn'

export type SectionGroup = { label: string; links: NavLinkItem[] }

/** Returns the nav group the current page belongs to (e.g. About Us), with its de-duplicated child pages. */
export function useSectionGroup(): SectionGroup | null {
  const { pathname } = useLocation()
  const group: NavItem | undefined = mainNav.find((i) => i.children?.some((c) => c.to === pathname))
  if (!group?.children) return null
  const links = group.children.filter((c, i, arr) => arr.findIndex((x) => x.to === c.to) === i)
  return { label: group.label, links }
}

/** Sibling-page tabs (e.g. About > Overview / Vision & Mission / …): a soft segmented control where the current page is a raised white pill. */
export function SectionTabs({ group }: { group: SectionGroup }) {
  const listRef = useRef<HTMLUListElement>(null)
  const { pathname } = useLocation()
  // On narrow screens the control scrolls sideways: bring the current tab into view (horizontally only).
  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!list || !active || list.scrollWidth <= list.clientWidth) return
    list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2
  }, [pathname])
  return (
    <nav aria-label={`${group.label} pages`} className="ml-auto w-fit max-w-full">
      <ul ref={listRef} className="relative flex gap-1 overflow-x-auto rounded-full bg-mist p-1.5 ring-1 ring-line [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {group.links.map((l) => (
          <li key={l.to} className="shrink-0">
            <NavLink
              to={l.to}
              end
              className={({ isActive }) =>
                cn(
                  'flex h-11 items-center whitespace-nowrap rounded-full px-5 text-sm font-medium transition',
                  isActive ? 'bg-white text-navy shadow-soft ring-1 ring-navy/5' : 'text-muted hover:text-navy',
                )
              }
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
