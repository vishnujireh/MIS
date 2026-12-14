import { Compass, HeartHandshake, Lightbulb, Scale, ShieldCheck, Sparkles, Star, Target, Users, BookOpen, Sprout, Smile } from 'lucide-react'
import { sampleImage } from './illustrative'
import type { CardItem } from '../components/inner/CardGrid'

export const aboutIntro = {
  title: 'A school built on curiosity, care and character',
  paragraphs: [
    'Mansa International School is a CBSE school in Muzaffarpur, Bihar. Our motto, "Minds Inspiring Success" (मनांसि प्रेरयन्ति सिद्धिम्), reflects what we hope every child experiences here: the confidence that comes from understanding, and the joy of discovering what they can achieve.',
    'We combine a strong academic foundation with an equal focus on values, creativity, physical wellbeing and social responsibility, so that students leave us ready for the next stage of learning and for life.',
  ],
  image: { src: sampleImage('campus'), alt: 'Mansa International School campus' },
}

export const philosophy = {
  title: 'Our educational philosophy',
  paragraphs: [
    'We believe children learn best when they feel safe, valued and curious. Lessons are designed to build real understanding: students explore ideas, ask questions, connect concepts to everyday life and apply what they learn.',
    'Teachers act as mentors who know each child well, notice how they learn, and guide them with patience and high expectations.',
  ],
  image: { src: sampleImage('classroom'), alt: 'Teacher guiding students in a classroom' },
}

/**
 * Proposed draft statements from the project brief. They must be approved by the school
 * before launch; set `approved: true` once confirmed.
 */
export const vision = {
  text: 'To inspire young minds to become confident, responsible, knowledgeable, and compassionate individuals who contribute positively to society.',
  approved: false,
}
export const mission = {
  text: 'To provide a supportive and engaging learning environment that promotes academic excellence, creativity, critical thinking, discipline, and strong moral values.',
  approved: false,
}

export const coreValues: CardItem[] = [
  { icon: Scale, title: 'Integrity', description: 'Being honest and fair, and doing the right thing even when no one is watching.' },
  { icon: HeartHandshake, title: 'Respect', description: 'Valuing every person, culture and point of view in our community.' },
  { icon: Compass, title: 'Discipline', description: 'Building good habits, focus and self-control that lead to success.' },
  { icon: Star, title: 'Excellence', description: 'Doing our best in every task and always looking to improve.' },
  { icon: Lightbulb, title: 'Creativity', description: 'Imagining, experimenting and expressing ideas with confidence.' },
  { icon: ShieldCheck, title: 'Responsibility', description: 'Owning our actions and caring for our school, society and environment.' },
  { icon: Sparkles, title: 'Compassion', description: 'Kindness and empathy towards others in everything we do.' },
]

export const learningApproach: CardItem[] = [
  { icon: BookOpen, title: 'Concept first', description: 'Students understand the idea before practising the method.' },
  { icon: Users, title: 'Active participation', description: 'Discussion, group work and presentations in every class.' },
  { icon: Target, title: 'Regular feedback', description: 'Ongoing assessment that shows each child how to improve.' },
  { icon: Sprout, title: 'Whole-child growth', description: 'Academics balanced with sports, arts and life skills.' },
]

export const commitment = {
  title: 'Our commitment to every student',
  points: [
    'A safe, caring and inclusive environment where every child feels they belong.',
    'Attention to each learner’s pace, strengths and areas for growth.',
    'Open, regular communication with parents as partners in learning.',
    'Opportunities to discover talents beyond the classroom.',
  ],
  icon: Smile,
  image: { src: sampleImage('activity'), alt: 'Students collaborating on a hands-on project' },
}
