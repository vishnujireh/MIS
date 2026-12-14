import { sampleImage } from './illustrative.ts'

export type GalleryCategory = 'Campus' | 'Classrooms' | 'Sports' | 'Annual Functions' | 'Cultural Activities' | 'Celebrations' | 'Educational Activities'
export const galleryCategories: GalleryCategory[] = ['Campus', 'Classrooms', 'Sports', 'Annual Functions', 'Cultural Activities', 'Celebrations', 'Educational Activities']

export type GalleryImage = { src: string | null; alt: string; caption: string; category: GalleryCategory }

/**
 * Use only photographs authorised by the school (especially images of students).
 * The first six items appear on the homepage preview.
 */
export const gallery: GalleryImage[] = [
  { src: sampleImage('campus'), alt: 'School campus building and front lawn', caption: 'Campus', category: 'Campus' },
  { src: sampleImage('classroom'), alt: 'Teacher guiding students during a lesson', caption: 'Classrooms', category: 'Classrooms' },
  { src: sampleImage('sports'), alt: 'Students playing basketball', caption: 'Sports', category: 'Sports' },
  { src: sampleImage('cultural'), alt: 'Students performing a classical dance on stage', caption: 'Cultural Events', category: 'Cultural Activities' },
  { src: sampleImage('celebration'), alt: 'Independence Day assembly', caption: 'Celebrations', category: 'Celebrations' },
  { src: sampleImage('activity'), alt: 'Students building a model together', caption: 'Educational Activities', category: 'Educational Activities' },
  { src: sampleImage('hero'), alt: 'Students walking across the campus', caption: 'Morning on campus', category: 'Campus' },
  { src: sampleImage('smartClassroom'), alt: 'Students in a smart classroom', caption: 'Smart classroom', category: 'Classrooms' },
  { src: sampleImage('scienceLab'), alt: 'Students doing a chemistry experiment', caption: 'Science laboratory', category: 'Educational Activities' },
  { src: sampleImage('playground'), alt: 'Children running on the playground', caption: 'Playtime', category: 'Sports' },
  { src: sampleImage('music'), alt: 'Students playing musical instruments', caption: 'Music class', category: 'Cultural Activities' },
  { src: sampleImage('art'), alt: 'Students painting in an art class', caption: 'Art and craft', category: 'Educational Activities' },
  { src: sampleImage('library'), alt: 'Students reading in the library', caption: 'Library', category: 'Campus' },
  { src: sampleImage('computerLab'), alt: 'Students in the computer laboratory', caption: 'Computer lab', category: 'Classrooms' },
]
