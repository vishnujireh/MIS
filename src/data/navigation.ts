export type NavLink = { label: string; to: string; description?: string }
export type NavFeature = { title: string; text: string; cta: NavLink }
export type NavItem = NavLink & { children?: NavLink[]; feature?: NavFeature }

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    feature: { title: 'Minds Inspiring Success', text: 'Our motto guides how we teach, care for and inspire every child.', cta: { label: 'Our story', to: '/about' } },
    children: [
      { label: 'Overview', to: '/about', description: 'Who we are and what we believe' },
      { label: 'Vision & Mission', to: '/about/vision-mission', description: 'Our purpose and direction' },
      { label: "Chairman's Message", to: '/about/chairman-message', description: 'A word from our Chairman' },
      { label: "Principal's Message", to: '/about/principal-message', description: 'A word from our Principal' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    feature: { title: 'CBSE Curriculum', text: 'Concept-based learning that builds understanding, not just answers.', cta: { label: 'Explore academics', to: '/academics' } },
    children: [
      { label: 'Academics', to: '/academics', description: 'Our academic philosophy' },
      { label: 'Curriculum', to: '/academics/curriculum', description: 'CBSE curriculum overview' },
      { label: 'Teaching Methodology', to: '/academics/teaching-methodology', description: 'How learning happens' },
    ],
  },
  {
    label: 'Campus Life',
    to: '/campus/facilities',
    feature: { title: 'Beyond the classroom', text: 'Sports, arts and culture that help students find their stage.', cta: { label: 'Discover campus life', to: '/campus/facilities' } },
    children: [
      { label: 'Infrastructure & Facilities', to: '/campus/facilities', description: 'Spaces built for learning' },
      { label: 'Sports & Activities', to: '/campus/sports', description: 'Fitness, teamwork and play' },
      { label: 'Co-curricular Activities', to: '/campus/co-curricular', description: 'Arts, music and culture' },
    ],
  },
  {
    label: 'Admissions',
    to: '/admissions',
    feature: { title: 'Begin the journey', text: 'Send an enquiry and our team will guide you through every step.', cta: { label: 'Admission enquiry', to: '/admissions' } },
    children: [
      { label: 'Admission Process', to: '/admissions/procedure', description: 'Step-by-step guidance' },
      { label: 'Admission Enquiry', to: '/admissions', description: 'Send us an enquiry' },
      { label: 'Fee Structure', to: '/admissions/fee-structure', description: 'Fees and payment details' },
    ],
  },
  {
    label: 'Media',
    to: '/gallery',
    feature: { title: 'Life at MIS', text: 'Moments, milestones and stories from our school community.', cta: { label: 'View gallery', to: '/gallery' } },
    children: [
      { label: 'Gallery', to: '/gallery', description: 'Moments from campus' },
      { label: 'News & Events', to: '/news', description: 'Latest updates' },
      { label: 'Achievements', to: '/achievements', description: 'Celebrating our students' },
    ],
  },
  { label: 'CBSE Disclosure', to: '/cbse-disclosure' },
  { label: 'Contact Us', to: '/contact' },
]

export const footerColumns: Array<{ title: string; links: NavLink[] }> = [
  {
    title: 'About',
    links: [
      { label: 'Overview', to: '/about' },
      { label: 'Vision & Mission', to: '/about/vision-mission' },
      { label: "Chairman's Message", to: '/about/chairman-message' },
      { label: "Principal's Message", to: '/about/principal-message' },
      { label: 'CBSE Disclosure', to: '/cbse-disclosure' },
    ],
  },
  {
    title: 'Academics & Campus',
    links: [
      { label: 'Academics', to: '/academics' },
      { label: 'Curriculum', to: '/academics/curriculum' },
      { label: 'Facilities', to: '/campus/facilities' },
      { label: 'Sports & Activities', to: '/campus/sports' },
      { label: 'Co-curricular', to: '/campus/co-curricular' },
    ],
  },
  {
    title: 'Admissions & Media',
    links: [
      { label: 'Admission Process', to: '/admissions/procedure' },
      { label: 'Admission Enquiry', to: '/admissions' },
      { label: 'Fee Structure', to: '/admissions/fee-structure' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'News & Events', to: '/news' },
    ],
  },
]
