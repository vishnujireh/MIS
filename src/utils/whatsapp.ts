import { school } from '../data/school'

/** Builds a wa.me link with a prefilled message. Returns null when no WhatsApp number is configured. */
export function whatsappLink(message: string, number = school.whatsappNumber): string | null {
  if (!number) return null
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

export function formatMessage(title: string, fields: Array<[string, string]>) {
  const lines = fields.filter(([, v]) => v.trim()).map(([k, v]) => `*${k}:* ${v.trim()}`)
  return [`*${title}*`, `${school.name}, ${school.city}`, '', ...lines].join('\n')
}
