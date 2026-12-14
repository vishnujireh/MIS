import { settings } from './settings.ts'

/**
 * AI-generated illustrative photographs (public/images/photos/*), used while the school's own
 * authorised photographs are not yet available. They do NOT show the real school, students or staff.
 * Replace each with a genuine photo before launch, or set settings.useIllustrativeImages = false.
 */
const illustrative = {
  hero: '/images/photos/hero-1280.webp',
  campus: '/images/photos/campus-1280.webp',
  classroom: '/images/photos/classroom-1280.webp',
  smartClassroom: '/images/photos/smart-classroom-1280.webp',
  scienceLab: '/images/photos/science-lab-1280.webp',
  computerLab: '/images/photos/computer-lab-1280.webp',
  library: '/images/photos/library-1280.webp',
  sports: '/images/photos/sports-1280.webp',
  playground: '/images/photos/playground-1280.webp',
  transport: '/images/photos/transport-1280.webp',
  safety: '/images/photos/safety-1280.webp',
  cultural: '/images/photos/cultural-1280.webp',
  celebration: '/images/photos/celebration-1280.webp',
  activity: '/images/photos/activity-1280.webp',
  art: '/images/photos/art-1280.webp',
  music: '/images/photos/music-1280.webp',
}

export function sampleImage(key: keyof typeof illustrative): string | null {
  return settings.useIllustrativeImages ? illustrative[key] : null
}
