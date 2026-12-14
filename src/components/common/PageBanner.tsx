import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { SectionTabs, type SectionGroup } from '../inner/SectionTabs'

type Props = {
  title: string
  description?: string
  crumbs: Crumb[]
  image?: string | null
  /** Small label above the title, e.g. the section the page belongs to. */
  eyebrow?: string
  /** Sibling pages shown as numbered tabs under the heading. */
  group?: SectionGroup | null
}

const srcSet = (image: string) =>
  /-1280\.webp$/.test(image) ? `${image.replace(/-1280\.webp$/, '-640.webp')} 640w, ${image} 1280w` : image

/**
 * Reusable inner-page banner ("editorial light"): breadcrumbs, a large navy headline with the intro beside it,
 * sub-page tabs (segmented control), then a wide rounded photo strip with a gold accent.
 */
export function PageBanner({ title, description, crumbs, image, eyebrow, group }: Props) {
  return (
    <section className="bg-white">
      <div className="container-site pt-8 sm:pt-12 lg:pt-14">
        <Breadcrumbs items={crumbs} tone="dark" />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.08] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">{title}</h1>
          </div>
          {description && <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg lg:pb-2">{description}</p>}
        </div>
        <div className="mt-10">{group ? <SectionTabs group={group} /> : <div aria-hidden className="border-b border-line" />}</div>
        {image && (
          <div aria-hidden className="relative mt-8">
            <picture>
              <source srcSet={srcSet(image)} sizes="(min-width: 1200px) 1136px, 100vw" />
              <img src={image} alt="" className="aspect-[16/10] w-full rounded-[1.5rem] object-cover sm:aspect-[3/1] sm:rounded-[2rem]" fetchPriority="high" />
            </picture>
            {/* <div className="absolute -bottom-3 left-8 h-1.5 w-24 rounded-full bg-gold" /> */}
          </div>
        )}
      </div>
    </section>
  )
}
