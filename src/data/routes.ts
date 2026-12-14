export type Crumb = { label: string; to?: string }
import { settings } from './settings.ts'

export type PageMeta = { path: string; title: string; description: string; crumbs: Crumb[] }

const about = { label: 'About Us', to: '/about' }
const academics = { label: 'Academics', to: '/academics' }
const campus = { label: 'Campus Life', to: '/campus/facilities' }
const admissions = { label: 'Admissions', to: '/admissions' }
const media = { label: 'Media', to: '/gallery' }

/** Titles and SEO descriptions for every inner page (also used for the sitemap and prerendering). */
export const pages: PageMeta[] = [
  { path: '/about', title: 'About Us', description: 'Learn about our school, our educational philosophy and our commitment to every student.', crumbs: [{ label: 'About Us' }] },
  { path: '/about/vision-mission', title: 'Vision & Mission', description: 'Our vision, mission and the core values that guide life at school.', crumbs: [about, { label: 'Vision & Mission' }] },
  { path: '/about/chairman-message', title: "Chairman's Message", description: "A message from the Chairman of the school.", crumbs: [about, { label: "Chairman's Message" }] },
  { path: '/about/principal-message', title: "Principal's Message", description: "A message from the Principal of the school.", crumbs: [about, { label: "Principal's Message" }] },
  { path: '/academics', title: 'Academics', description: 'Our academic philosophy, approach to assessment and student support under the CBSE framework.', crumbs: [{ label: 'Academics' }] },
  { path: '/academics/curriculum', title: 'Curriculum', description: 'An overview of the CBSE curriculum, subjects and learning outcomes at our school.', crumbs: [academics, { label: 'Curriculum' }] },
  { path: '/academics/teaching-methodology', title: 'Teaching Methodology', description: 'Interactive, concept-based and practical teaching that keeps students engaged.', crumbs: [academics, { label: 'Teaching Methodology' }] },
  { path: '/campus/facilities', title: 'Infrastructure & Facilities', description: 'Classrooms, laboratories, library, sports and the facilities that support learning on campus.', crumbs: [campus, { label: 'Infrastructure & Facilities' }] },
  { path: '/campus/sports', title: 'Sports & Activities', description: 'Sports, physical education and activities that build fitness, teamwork and confidence.', crumbs: [campus, { label: 'Sports & Activities' }] },
  { path: '/campus/co-curricular', title: 'Co-curricular Activities', description: 'Arts, music, dance and cultural activities that nurture creativity.', crumbs: [campus, { label: 'Co-curricular Activities' }] },
  { path: '/admissions', title: 'Admissions', description: 'Admission enquiry, eligibility, required documents and FAQs for parents in Muzaffarpur.', crumbs: [{ label: 'Admissions' }] },
  { path: '/admissions/procedure', title: 'Admission Procedure', description: 'A simple, step-by-step guide to the admission process.', crumbs: [admissions, { label: 'Admission Procedure' }] },
  { path: '/admissions/fee-structure', title: 'Fee Structure', description: 'Fee information, payment frequency and payment instructions.', crumbs: [admissions, { label: 'Fee Structure' }] },
  { path: '/gallery', title: 'Gallery', description: 'Photographs of campus life, classrooms, sports, celebrations and events.', crumbs: [media, { label: 'Gallery' }] },
  { path: '/news', title: 'News & Events', description: 'The latest news, events and announcements from the school.', crumbs: [media, { label: 'News & Events' }] },
  { path: '/achievements', title: 'Achievements', description: 'Celebrating the academic, sports and cultural achievements of our students.', crumbs: [media, { label: 'Achievements' }] },
  { path: '/cbse-disclosure', title: 'CBSE Mandatory Public Disclosure', description: 'Mandatory public disclosure information and documents as required by CBSE.', crumbs: [{ label: 'CBSE Mandatory Public Disclosure' }] },
  { path: '/contact', title: 'Contact Us', description: 'Address, phone, email and directions. Send us your enquiry.', crumbs: [{ label: 'Contact Us' }] },
  { path: '/privacy-policy', title: 'Privacy Policy', description: 'How this website handles information.', crumbs: [{ label: 'Privacy Policy' }] },
  { path: '/terms', title: 'Terms & Conditions', description: 'Terms of use for this website.', crumbs: [{ label: 'Terms & Conditions' }] },
]

export const getPage = (path: string) => pages.find((p) => p.path === path.replace(/\/$/, '') || p.path === path)

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const items = [{ label: 'Home', to: '/' }, ...crumbs]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.to ? { item: settings.siteUrl + c.to } : {}),
    })),
  }
}
