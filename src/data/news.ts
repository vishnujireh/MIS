import { sampleImage } from './illustrative.ts'

export type NewsItem = {
  slug: string
  title: string
  date: string // ISO yyyy-mm-dd
  category: 'News' | 'Event' | 'Announcement' | 'Celebration'
  excerpt: string
  image: string | null
  content: string[]
  /** true = layout sample only. Sample items are never shown when settings.showPlaceholders is false. */
  sample?: boolean
}

export const news: NewsItem[] = [
  {
    slug: 'sample-admissions-announcement',
    title: 'Admissions announcement (sample entry)',
    date: '2026-12-01',
    category: 'Announcement',
    excerpt: 'Replace this sample with the school’s official admissions notice, including dates and classes.',
    image: sampleImage('campus'),
    content: ['This is a layout sample. Replace it with an official update from the school.'],
    sample: true,
  },
  {
    slug: 'sample-annual-day',
    title: 'Annual function highlights (sample entry)',
    date: '2026-11-20',
    category: 'Event',
    excerpt: 'Replace this sample with a short summary of a real school event and its photographs.',
    image: sampleImage('cultural'),
    content: ['This is a layout sample. Replace it with an official update from the school.'],
    sample: true,
  },
  {
    slug: 'sample-sports-meet',
    title: 'Sports meet report (sample entry)',
    date: '2026-11-05',
    category: 'News',
    excerpt: 'Replace this sample with a verified report from a school sports event.',
    image: sampleImage('sports'),
    content: ['This is a layout sample. Replace it with an official update from the school.'],
    sample: true,
  },
]
