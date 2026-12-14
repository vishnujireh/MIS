import { useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, Loader2, MessageCircle, Mail } from 'lucide-react'
import { school } from '../../data/school'
import { settings } from '../../data/settings'
import { validate, type Rules } from '../../utils/validation'
import { formatMessage, whatsappLink } from '../../utils/whatsapp'

type Props<T extends Record<string, string>> = {
  initial: T
  rules: Rules<T>
  title: string
  /** Maps values to labelled lines for the WhatsApp / email message. */
  toFields: (v: T) => Array<[string, string]>
  children: (ctx: { values: T; errors: Partial<Record<keyof T, string>>; set: (k: keyof T) => (e: { target: { value: string } }) => void }) => ReactNode
  submitLabel: string
}

/**
 * Static-site form: validates in the browser, then opens WhatsApp (or the email app if no WhatsApp number
 * is configured) with the details prefilled. Nothing is stored on a server.
 */
export function WhatsAppForm<T extends Record<string, string>>({ initial, rules, title, toFields, children, submitLabel }: Props<T>) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [status, setStatus] = useState<'idle' | 'opening' | 'opened' | 'unconfigured'>('idle')

  const set = (k: keyof T) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values, rules)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      ;(e.currentTarget.querySelector(`#${first}`) as HTMLElement | null)?.focus()
      return
    }
    const message = formatMessage(title, toFields(values))
    const wa = whatsappLink(message)
    const href = wa ?? (school.email ? `mailto:${school.email}?subject=${encodeURIComponent(`${title} – ${school.name}`)}&body=${encodeURIComponent(message.replace(/\*/g, ''))}` : null)
    if (!href) {
      setStatus('unconfigured')
      return
    }
    setStatus('opening')
    window.setTimeout(() => {
      if (wa) window.open(wa, '_blank', 'noopener,noreferrer')
      else window.location.href = href
      setStatus('opened')
    }, 350)
  }

  const channel = school.whatsappNumber ? 'WhatsApp' : school.email ? 'email' : 'WhatsApp'

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      {children({ values, errors, set })}
      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:max-w-xs">
          {channel === 'email' ? <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-royal" /> : <MessageCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-[#0f7a3f]" />}
          Your details open in {channel} so you can review and send them to the school. Nothing is stored on this website.
        </p>
        <button
          type="submit"
          disabled={status === 'opening'}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0f7a3f] px-7 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgb(15_122_63/0.6)] transition hover:-translate-y-0.5 hover:bg-[#0b6633] disabled:opacity-70"
        >
          {status === 'opening' ? <Loader2 aria-hidden className="size-4 animate-spin" /> : channel === 'email' ? <Mail aria-hidden className="size-4" /> : <MessageCircle aria-hidden className="size-4" />}
          {status === 'opening' ? `Opening ${channel}…` : submitLabel}
        </button>
      </div>
      <div aria-live="polite">
        {status === 'opened' && (
          <p className="flex items-start gap-2 rounded-xl bg-[#1fa855]/10 p-4 text-sm text-[#126b37]">
            <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" />
            {channel} has opened with your details. Please press send there to deliver your enquiry. If it did not open, check that pop-ups are allowed.
          </p>
        )}
        {status === 'unconfigured' && (
          <p role="alert" className="rounded-xl border border-dashed border-crimson/40 bg-crimson/5 p-4 text-sm text-crimson">
            {settings.showPlaceholders
              ? 'The school’s WhatsApp number has not been configured yet (data/school.ts → whatsappNumber), so the enquiry cannot be sent.'
              : 'Online enquiries are not available at the moment. Please contact the school office directly.'}
          </p>
        )}
      </div>
    </form>
  )
}
