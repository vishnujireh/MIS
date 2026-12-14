import { BookOpenCheck, Brain, ClipboardCheck, FlaskConical, HandHelping, Lightbulb, MessagesSquare, Presentation, Puzzle, Sprout, Target, Users } from 'lucide-react'
import type { CardItem } from '../components/inner/CardGrid'
import { sampleImage } from './illustrative'

export const academicPhilosophy = {
  title: 'Strong foundations, deep understanding',
  paragraphs: [
    'Our academic programme follows the curriculum and guidelines of the Central Board of Secondary Education (CBSE). We focus on helping students truly understand concepts, so that knowledge stays with them and can be applied in new situations.',
    'Lessons move from the concrete to the abstract, connect subjects to real life, and give students time to practise, question and reflect.',
  ],
  image: { src: sampleImage('classroom'), alt: 'Students in a classroom lesson' },
}

export const educationalApproach: CardItem[] = [
  { icon: Lightbulb, title: 'Concept-based learning', description: 'Understanding the reasoning behind every idea before moving on.' },
  { icon: Users, title: 'Collaborative classrooms', description: 'Pair work, group tasks and discussion build communication skills.' },
  { icon: FlaskConical, title: 'Learning by doing', description: 'Experiments, projects and activities that make lessons memorable.' },
  { icon: Target, title: 'Clear learning goals', description: 'Students know what they are learning and why it matters.' },
]

export const studentDevelopment: CardItem[] = [
  { icon: Brain, title: 'Thinking skills', description: 'Reasoning, problem-solving and creative thinking.' },
  { icon: MessagesSquare, title: 'Communication', description: 'Confident reading, writing, speaking and listening.' },
  { icon: Sprout, title: 'Character', description: 'Values, responsibility and respect for others.' },
  { icon: HandHelping, title: 'Wellbeing', description: 'Physical health, emotional balance and resilience.' },
]

export const assessment = {
  title: 'Assessment that supports learning',
  paragraphs: [
    'Assessment follows the CBSE framework and is used to understand each child’s progress, not only to grade it. A mix of classwork, projects, oral work, periodic tests and examinations gives a complete picture of learning.',
    'Regular feedback helps students see their strengths and next steps, and keeps parents informed.',
  ],
  icon: ClipboardCheck,
  image: { src: sampleImage('activity'), alt: 'Students working on a project together' },
}

export const academicSupport: CardItem[] = [
  { icon: HandHelping, title: 'Individual attention', description: 'Teachers track progress and support students who need extra help.' },
  { icon: BookOpenCheck, title: 'Remedial support', description: 'Focused revision to close learning gaps early.' },
  { icon: Presentation, title: 'Enrichment', description: 'Additional challenge for students ready to go further.' },
  { icon: Puzzle, title: 'Parent partnership', description: 'Regular communication on progress and ways to help at home.' },
]

/** CBSE curriculum stages (National Curriculum Framework). Describes the board's framework, not the school's offer. */
export const curriculumStages = [
  { stage: 'Foundational Stage', classes: 'Pre-primary to Class 2', focus: 'Play-based, activity-based learning that builds language, numeracy and social skills.' },
  { stage: 'Preparatory Stage', classes: 'Classes 3 to 5', focus: 'Reading, writing, mathematics and discovery through experiential learning.' },
  { stage: 'Middle Stage', classes: 'Classes 6 to 8', focus: 'Subject concepts in science, mathematics, languages, social science and the arts.' },
  { stage: 'Secondary Stage', classes: 'Classes 9 to 12', focus: 'Depth, critical thinking and subject choice, leading to CBSE Board examinations.' },
]

/**
 * Classes and subjects actually offered by the school. Keep `null` until confirmed;
 * e.g. classesOffered: 'Nursery to Class 8', subjects: [{ group: 'Languages', items: ['English', 'Hindi', 'Sanskrit'] }]
 */
export const classesOffered: string | null = null
export const subjects: Array<{ group: string; items: string[] }> | null = null
export const academicSession = {
  text: 'The CBSE academic session generally runs from April to March.',
  calendarPdf: null as string | null, // e.g. '/documents/academic-calendar-2026-27.pdf'
}

export const learningOutcomes: CardItem[] = [
  { icon: Lightbulb, title: 'Conceptual clarity', description: 'Students understand and can explain key ideas in each subject.' },
  { icon: Brain, title: 'Application', description: 'They apply knowledge to solve problems and real-life situations.' },
  { icon: MessagesSquare, title: 'Expression', description: 'They communicate ideas clearly in speech and writing.' },
  { icon: Sprout, title: 'Values & life skills', description: 'They show responsibility, empathy and teamwork.' },
]

export const methodology: Array<CardItem & { image: string | null }> = [
  { icon: MessagesSquare, title: 'Interactive learning', description: 'Questions, discussion and dialogue make every student an active participant rather than a passive listener.', image: sampleImage('smartClassroom') },
  { icon: Lightbulb, title: 'Concept-based learning', description: 'We build understanding step by step, using examples, models and visuals before moving to practice.', image: sampleImage('classroom') },
  { icon: Users, title: 'Classroom participation', description: 'Presentations, group tasks and peer learning help students build confidence and communication skills.', image: sampleImage('activity') },
  { icon: Brain, title: 'Critical thinking', description: 'Open-ended questions and problem-solving tasks teach students to analyse, reason and evaluate.', image: sampleImage('library') },
  { icon: FlaskConical, title: 'Practical learning', description: 'Experiments, activities and projects connect classroom ideas to the real world.', image: sampleImage('scienceLab') },
  { icon: Target, title: 'Student engagement', description: 'Varied activities, digital resources and timely feedback keep students motivated and involved.', image: sampleImage('computerLab') },
]
