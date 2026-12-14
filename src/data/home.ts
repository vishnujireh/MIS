import type { LucideIcon } from 'lucide-react'
import { sampleImage } from './illustrative.ts'
import {
  Award, Users, Sprout, MonitorSmartphone, Trophy, HeartHandshake,
  Presentation, FlaskConical, Monitor, Library, Volleyball, Trees, Bus, ShieldCheck,
  Music, Palette, Drama, Medal, PartyPopper, Sparkles,
} from 'lucide-react'

export const hero = {
  eyebrow: 'CBSE School · Muzaffarpur, Bihar',
  title: 'Where Young Minds Discover Their Potential',
  description:
    'At Mansa International School, we believe education is more than academic learning. We nurture curious minds, build strong values, and inspire every student to achieve success.',
  primaryCta: { label: 'Explore Our School', to: '/about' },
  secondaryCta: { label: 'Admission Enquiry', to: '/admissions' },
  image: { src: sampleImage('hero'), alt: 'Students learning together on the Mansa International School campus', label: 'Hero photo: students on campus' },
}

export const welcome = {
  title: 'Welcome to Mansa International School',
  paragraphs: [
    'Mansa International School is a CBSE school in Muzaffarpur, Bihar, guided by a simple belief captured in our motto: Minds Inspiring Success. We see every child as capable of remarkable growth when learning is meaningful, supportive and joyful.',
    'Our approach brings together strong academic foundations, curiosity-led learning and lasting values, so that students grow in knowledge, confidence and character in equal measure.',
  ],
  highlights: ['CBSE curriculum', 'Values-based learning', 'Holistic development'],
  cta: { label: 'Read More About Us', to: '/about' },
  image: { src: sampleImage('campus'), alt: 'Mansa International School campus building', label: 'Campus photograph' },
}

export type Feature = { icon: LucideIcon; title: string; description: string }

export const whyChoose: Feature[] = [
  { icon: Award, title: 'Academic Excellence', description: 'A structured CBSE programme that builds strong concepts and steady, measurable progress.' },
  { icon: Users, title: 'Dedicated Educators', description: 'Caring teachers who know their students well and guide each one with patience.' },
  { icon: Sprout, title: 'Holistic Development', description: 'Equal attention to intellect, creativity, character, health and wellbeing.' },
  { icon: MonitorSmartphone, title: 'Modern Learning Environment', description: 'Engaging classrooms that make learning interactive, visual and hands-on.' },
  { icon: Trophy, title: 'Sports & Extracurriculars', description: 'Opportunities to play, perform and compete that build teamwork and confidence.' },
  { icon: HeartHandshake, title: 'Values-Based Education', description: 'Integrity, respect and responsibility woven into everyday school life.' },
]

export const academics = {
  title: 'Learning that builds understanding, not just answers',
  description:
    'Our academic programme follows the CBSE framework and focuses on deep understanding. Students learn to ask questions, think independently and apply what they learn.',
  points: [
    { title: 'Structured learning', text: 'A clear, well-sequenced plan for every subject and class.' },
    { title: 'Concept-based education', text: 'Understanding the "why" before the "how".' },
    { title: 'Student participation', text: 'Discussion, collaboration and presentation in every classroom.' },
    { title: 'Individual attention', text: 'Regular feedback that helps each learner move forward.' },
    { title: 'Continuous learning', text: 'Ongoing assessment that supports growth across the year.' },
  ],
  cta: { label: 'Explore Academics', to: '/academics' },
  image: { src: sampleImage('classroom'), alt: 'Students engaged in a classroom lesson', label: 'Classroom photograph' },
}

export type Facility = { icon: LucideIcon; title: string; description: string; image: string | null; verified: boolean }

/** Set `verified: true` only after the school confirms the facility exists. */
export const facilities: Facility[] = [
  { icon: Presentation, title: 'Smart Classrooms', description: 'Bright, well-equipped rooms designed for interactive lessons.', image: sampleImage('smartClassroom'), verified: false },
  { icon: FlaskConical, title: 'Science Laboratories', description: 'Practical spaces for experiments and scientific enquiry.', image: sampleImage('scienceLab'), verified: false },
  { icon: Monitor, title: 'Computer Laboratory', description: 'Hands-on digital literacy and computing skills.', image: sampleImage('computerLab'), verified: false },
  { icon: Library, title: 'Library', description: 'A calm space that nurtures the habit of reading.', image: sampleImage('library'), verified: false },
  { icon: Volleyball, title: 'Sports Facilities', description: 'Facilities for games, fitness and physical education.', image: sampleImage('sports'), verified: false },
  { icon: Trees, title: 'Playground', description: 'Open space for outdoor play and activity.', image: sampleImage('playground'), verified: false },
  { icon: Bus, title: 'Transportation', description: 'Safe and reliable travel to and from school.', image: sampleImage('transport'), verified: false },
  { icon: ShieldCheck, title: 'Campus Safety', description: 'A secure, supervised environment for every child.', image: sampleImage('safety'), verified: false },
]

export const beyondAcademics: Feature[] = [
  { icon: Medal, title: 'Sports', description: 'Team games and athletics that build fitness and fair play.' },
  { icon: Drama, title: 'Cultural Activities', description: 'Stage performances that celebrate heritage and expression.' },
  { icon: Palette, title: 'Arts & Creativity', description: 'Drawing, painting and craft to nurture imagination.' },
  { icon: Music, title: 'Music & Dance', description: 'Rhythm, movement and melody as part of growing up.' },
  { icon: Sparkles, title: 'Competitions', description: 'Quizzes, debates and contests that build confidence.' },
  { icon: PartyPopper, title: 'Student Activities', description: 'Clubs, celebrations and events that bring school to life.' },
]

export const principal = {
  name: null as string | null,
  designation: 'Principal',
  photo: null as string | null,
  /** Paste the Principal's approved message here. Nothing is shown publicly until it is supplied. */
  excerpt: null as string | null,
  cta: { label: "Read the Principal's Message", to: '/about/principal-message' },
}

export const admissionsCta = {
  title: 'Give Your Child a Strong Foundation for a Bright Future',
  description: 'Discover an environment where learning, creativity, confidence, and values grow together.',
  primary: { label: 'Admission Enquiry', to: '/admissions' },
  secondary: { label: 'Admission Process', to: '/admissions/procedure' },
}

export const finalCta = {
  title: "Let's Build a Brighter Future Together",
  description: 'We would be glad to hear from you. Reach out with your questions or begin your admission enquiry today.',
  primary: { label: 'Admission Enquiry', to: '/admissions' },
  secondary: { label: 'Contact Us', to: '/contact' },
}
