import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { school } from '../../data/school'
import { settings } from '../../data/settings'

type Props = { title?: string; description: string; image?: string; type?: 'website' | 'article'; jsonLd?: object[] }

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

/** Per-page metadata. Keeps title, description, canonical, Open Graph, Twitter and JSON-LD in sync on navigation. */
export function Seo({ title, description, image = '/images/og-image.jpg', type = 'website', jsonLd = [] }: Props) {
  const { pathname } = useLocation()
  useEffect(() => {
    const fullTitle = title ? `${title} | ${school.name}, ${school.city}` : `${school.name} | CBSE School in ${school.city}, ${school.state}`
    const url = settings.siteUrl + pathname
    const img = image.startsWith('http') ? image : settings.siteUrl + image
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:site_name', school.name)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
    document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove())
    for (const data of jsonLd) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.seo = ''
      s.textContent = JSON.stringify(data)
      document.head.appendChild(s)
    }
  }, [title, description, image, type, pathname, jsonLd])
  return null
}

export function schoolJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['School', 'EducationalOrganization'],
    name: school.name,
    alternateName: school.shortName,
    url: settings.siteUrl,
    logo: settings.siteUrl + school.logo.srcLarge,
    slogan: school.mottoEnglish,
    address: {
      '@type': 'PostalAddress',
      ...(school.fullAddress ? { streetAddress: school.fullAddress } : {}),
      addressLocality: school.city,
      addressRegion: school.state,
      addressCountry: 'IN',
    },
    ...(school.phone ? { telephone: school.phone } : {}),
    ...(school.email ? { email: school.email } : {}),
    sameAs: Object.values(school.social).filter(Boolean),
  }
}
