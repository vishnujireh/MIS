export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
/** Indian mobile number: 10 digits starting 6-9, optional +91 / 0 prefix, spaces or dashes allowed. */
export const isIndianMobile = (v: string) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))

export type Rules<T> = Partial<Record<keyof T, (value: string, all: T) => string | null>>

export function validate<T extends Record<string, string>>(values: T, rules: Rules<T>) {
  const errors: Partial<Record<keyof T, string>> = {}
  for (const key of Object.keys(rules) as Array<keyof T>) {
    const msg = rules[key]!(values[key] ?? '', values)
    if (msg) errors[key] = msg
  }
  return errors
}

export const required = (label: string) => (v: string) => (v.trim() ? null : `Please enter ${label}.`)
