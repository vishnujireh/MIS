import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { PageBanner } from '../common/PageBanner'
import { Seo } from '../common/Seo'
import { useSectionGroup } from './SectionTabs'
import { getPage, breadcrumbJsonLd } from '../../data/routes'
import { school } from '../../data/school'

type Props = { children: ReactNode; image?: string | null; title?: string; description?: string; jsonLd?: object[] }

/** Standard inner-page frame: SEO, banner with breadcrumbs and sibling-page tabs, then page content. */
export function InnerPage({ children, image, title, description, jsonLd = [] }: Props) {
  const { pathname } = useLocation()
  const meta = getPage(pathname)
  const group = useSectionGroup()
  const t = title ?? meta?.title ?? ''
  const crumbs = meta?.crumbs ?? [{ label: t }]
  const eyebrow = group && group.label !== t ? group.label : school.name
  return (
    <>
      <Seo title={t} description={description ?? meta?.description ?? ''} jsonLd={[breadcrumbJsonLd(crumbs), ...jsonLd]} />
      <PageBanner
        title={t}
        description={description ?? meta?.description}
        crumbs={crumbs}
        image={image}
        eyebrow={eyebrow}
        group={group}
      />
      {children}
    </>
  )
}
