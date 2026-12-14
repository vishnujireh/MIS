/**
 * CBSE Mandatory Public Disclosure (format per Appendix-IX of the CBSE Affiliation Bye-Laws).
 * Every `null` value is awaiting official information from the school; nothing here may be invented.
 * Place PDFs in /public/documents and set `file` to e.g. '/documents/affiliation-letter.pdf'.
 * Re-check the format against the latest CBSE circulars before the website goes live.
 */
export const disclosureLastUpdated: string | null = null // e.g. '2026-12-14'

export type InfoRow = { label: string; value: string | null }
export type DocRow = { label: string; file: string | null; updated?: string | null }

export const generalInfo: InfoRow[] = [
  { label: 'Name of the school', value: 'Mansa International School' },
  { label: 'Affiliation number', value: null },
  { label: 'School code', value: null },
  { label: 'Complete address with PIN code', value: null },
  { label: 'Principal name', value: null },
  { label: 'Principal qualification', value: null },
  { label: 'School email ID', value: null },
  { label: 'Contact details (landline / mobile)', value: null },
]

export const documents: DocRow[] = [
  { label: 'Copies of affiliation / upgradation letter and recent extension of affiliation', file: null },
  { label: 'Copies of societies / trust / company registration / renewal certificate', file: null },
  { label: 'Copy of No Objection Certificate (NOC) issued by the State Government / UT', file: null },
  { label: 'Copies of recognition certificate under RTE Act, 2009, and its renewal', file: null },
  { label: 'Copy of valid building safety certificate as per the National Building Code', file: null },
  { label: 'Copy of valid fire safety certificate issued by the competent authority', file: null },
  { label: 'Copy of the DEO certificate submitted by the school for affiliation / upgradation / extension', file: null },
  { label: 'Copies of valid water, health and sanitation certificates', file: null },
]

export const resultsAcademics: DocRow[] = [
  { label: 'Fee structure of the school', file: null },
  { label: 'Annual academic calendar', file: null },
  { label: 'List of School Management Committee (SMC)', file: null },
  { label: 'List of Parent Teacher Association (PTA) members', file: null },
  { label: 'Last three years’ result of the Board examination', file: null },
]

export type ResultRow = { year: string; registered: string; passed: string; percentage: string; remarks?: string }
/** Board results by class. Leave empty until official results are supplied. */
export const resultsClassX: ResultRow[] = []
export const resultsClassXII: ResultRow[] = []

export const staff: InfoRow[] = [
  { label: 'Principal', value: null },
  { label: 'Total number of teachers', value: null },
  { label: 'PGT', value: null },
  { label: 'TGT', value: null },
  { label: 'PRT', value: null },
  { label: 'Teachers section ratio', value: null },
  { label: 'Details of special educator', value: null },
  { label: 'Details of counsellor and wellness teacher', value: null },
  { label: 'Non-teaching staff', value: null },
]

export const infrastructure: InfoRow[] = [
  { label: 'Total campus area of the school (in square metres)', value: null },
  { label: 'Number and size of the classrooms (in square metres)', value: null },
  { label: 'Number and size of laboratories, including computer labs (in square metres)', value: null },
  { label: 'Internet facility (Yes / No)', value: null },
  { label: 'Number of girls’ toilets', value: null },
  { label: 'Number of boys’ toilets', value: null },
  { label: 'Library', value: null },
  { label: 'Sports facilities', value: null },
  { label: 'Link of YouTube video of the inspection of school covering the infrastructure', value: null },
]
