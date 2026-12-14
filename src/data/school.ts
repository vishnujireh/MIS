/**
 * Central school profile. Every value set to `null` is NOT yet verified and must be supplied
 * by the school. Components hide null values on the live site (see settings.showPlaceholders).
 */
export const school = {
  name: 'Mansa International School',
  shortName: 'MIS',
  board: 'CBSE',
  boardFull: 'Central Board of Secondary Education',
  city: 'Muzaffarpur',
  state: 'Bihar',
  country: 'India',
  mottoEnglish: 'Minds Inspiring Success',
  mottoSanskrit: 'मनांसि प्रेरयन्ति सिद्धिम्',
  logo: {
    src: '/images/mis-logo-256.webp',
    srcLarge: '/images/mis-logo-512.webp',
    alt: 'Mansa International School crest with the motto Minds Inspiring Success',
  },

  // ---- To be supplied by the school ----
  fullAddress: null as string | null,
  phone: null as string | null, // display format, e.g. "+91 98765 43210"
  phoneHref: null as string | null, // e.g. "+919876543210"
  whatsappNumber: null as string | null, // international format without "+", e.g. "919876543210"
  email: null as string | null,
  officeHours: null as string | null,
  mapEmbedUrl: null as string | null,
  mapLink: null as string | null,
  affiliationNumber: null as string | null,
  schoolCode: null as string | null,
  establishedYear: null as string | null,

  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
  },
}

export const location = `${school.city}, ${school.state}`
