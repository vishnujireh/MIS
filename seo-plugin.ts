import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { pages, breadcrumbJsonLd } from './src/data/routes.ts'
import { news } from './src/data/news.ts'
import { school } from './src/data/school.ts'
import { settings } from './src/data/settings.ts'
import { hero } from './src/data/home.ts'
import { gallery } from './src/data/gallery.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

type Entry = { path: string; title: string; description: string; image?: string; type?: string; jsonLd: object[]; preload?: string | null }

/**
 * After the build, writes a copy of index.html for every public route with that page's own
 * <title>, meta description, canonical URL, Open Graph / Twitter tags and JSON-LD, so crawlers and
 * link previews see correct metadata without running JavaScript. Also generates sitemap.xml and robots.txt.
 */
export function staticSeo(): Plugin {
  return {
    name: 'mis-static-seo',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(process.cwd(), "dist")
      const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
      const site = settings.siteUrl.replace(/\/$/, '')
      const orgLd = {
        '@context': 'https://schema.org',
        '@type': ['School', 'EducationalOrganization'],
        name: school.name,
        alternateName: school.shortName,
        url: site,
        logo: site + school.logo.srcLarge,
        slogan: school.mottoEnglish,
        address: { '@type': 'PostalAddress', addressLocality: school.city, addressRegion: school.state, addressCountry: 'IN', ...(school.fullAddress ? { streetAddress: school.fullAddress } : {}) },
        ...(school.phone ? { telephone: school.phone } : {}),
        ...(school.email ? { email: school.email } : {}),
      }
      const entries: Entry[] = [
        { path: '/', title: `${school.name} | CBSE School in ${school.city}, ${school.state}`, description: `${school.name} is a CBSE school in ${school.city}, ${school.state}, nurturing curious minds, strong values and all-round development. Explore academics, campus life and admissions.`, jsonLd: [orgLd], preload: hero.image.src },
        ...pages.map((p) => ({ path: p.path, title: `${p.title} | ${school.name}, ${school.city}`, description: p.description, jsonLd: [breadcrumbJsonLd(p.crumbs)], preload: p.path === '/gallery' ? gallery.find((g) => g.src)?.src : null })),
        ...news
          .filter((n) => !n.sample || settings.showPlaceholders)
          .map((n) => ({
            path: `/news/${n.slug}`,
            title: `${n.title} | ${school.name}, ${school.city}`,
            description: n.excerpt,
            image: n.image ?? undefined,
            type: 'article',
            jsonLd: [{ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title, datePublished: n.date, description: n.excerpt, author: { '@type': 'Organization', name: school.name } }],
          })),
      ]
      for (const e of entries) {
        const url = site + (e.path === '/' ? '/' : e.path)
        const img = site + (e.image ?? '/images/og-image.jpg')
        const head = [
          `<title>${esc(e.title)}</title>`,
          `<meta name="description" content="${esc(e.description)}" />`,
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:type" content="${e.type ?? 'website'}" />`,
          `<meta property="og:site_name" content="${esc(school.name)}" />`,
          `<meta property="og:title" content="${esc(e.title)}" />`,
          `<meta property="og:description" content="${esc(e.description)}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${img}" />`,
          `<meta property="og:locale" content="en_IN" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<meta name="twitter:title" content="${esc(e.title)}" />`,
          `<meta name="twitter:description" content="${esc(e.description)}" />`,
          `<meta name="twitter:image" content="${img}" />`,
          ...(e.preload && /-1280\.webp$/.test(e.preload)
            ? [`<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${e.preload.replace(/-1280\.webp$/, '-640.webp')} 640w, ${e.preload} 1280w" imagesizes="(min-width: 1024px) 50vw, 100vw" />`]
            : []),
          ...e.jsonLd.map((d) => `<script type="application/ld+json" data-seo>${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
        ].join('\n    ')
        const html = template
          .replace(/<title>[\s\S]*?<\/title>\s*/, '')
          .replace(/<meta name="description"[^>]*>\s*/, '')
          .replace(/<meta (property|name)="(og|twitter):[^"]*"[^>]*>\s*/g, '')
          .replace('</head>', `    ${head}\n  </head>`)
        const out = e.path === '/' ? path.join(dist, 'index.html') : path.join(dist, e.path, 'index.html')
        fs.mkdirSync(path.dirname(out), { recursive: true })
        fs.writeFileSync(out, html)
      }
      const today = new Date().toISOString().slice(0, 10)
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
        .map((e) => `  <url><loc>${site}${e.path === '/' ? '/' : e.path}</loc><lastmod>${today}</lastmod><priority>${e.path === '/' ? '1.0' : e.path.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`)
        .join('\n')}\n</urlset>\n`
      fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
      fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
      console.log(`[seo] wrote ${entries.length} route pages, sitemap.xml and robots.txt`)
    },
  }
}
