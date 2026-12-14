import type { Step } from '../components/inner/Steps'
import type { FaqItem } from '../components/inner/Faq'

/** The school must verify this process before publication. */
export const procedure: Step[] = [
  { title: 'Submit an enquiry', description: 'Fill in the admission enquiry form on this page. It opens WhatsApp with your details ready to send.' },
  { title: 'School contact and counselling', description: 'Our admissions team contacts you to answer questions and guide you on the next steps.' },
  { title: 'Application and documents', description: 'Complete the application form and submit the required documents.' },
  { title: 'Interaction or assessment', description: 'Where applicable, a friendly interaction or assessment appropriate to the class.' },
  { title: 'Admission confirmation', description: 'On confirmation, complete the formalities to secure your child’s seat.' },
]
export const procedureVerified = false

/** Eligibility by class. Leave empty until the school confirms its criteria (e.g. age as on 31 March). */
export const eligibility: Array<{ cls: string; criteria: string }> = []

/** Indicative list; the school must confirm the final document list. */
export const requiredDocuments = [
  'Birth certificate of the student',
  'Recent passport-size photographs of the student and parents',
  'Transfer certificate from the previous school (where applicable)',
  'Report card / mark sheet of the last class attended (where applicable)',
  'Address proof',
  'Aadhaar card of the student (if available)',
]
export const documentsVerified = false

export const classOptions = ['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12']

export const faqs: FaqItem[] = [
  { q: 'How do I start the admission process?', a: 'Fill in the admission enquiry form on this page. When you submit it, WhatsApp opens with your details ready to send to the school. Our team will then contact you.' },
  { q: 'Is my enquiry stored on this website?', a: 'No. This website does not store any form data. Your enquiry is sent only when you press send in WhatsApp.' },
  { q: 'Which board does the school follow?', a: 'The school follows the curriculum of the Central Board of Secondary Education (CBSE).' },
  { q: 'Where can I find fee details?', a: 'Please see the Fee Structure page, or contact the school office for the current fee details.' },
  { q: 'Can I visit the campus before applying?', a: 'Please contact the school to arrange a visit at a convenient time.' },
]
