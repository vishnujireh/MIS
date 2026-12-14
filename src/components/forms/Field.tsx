import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

const control =
  'block w-full rounded-xl border bg-white px-4 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:border-royal focus:outline-none focus:ring-4 focus:ring-royal/10'

type Base = { id: string; label: string; error?: string; required?: boolean; hint?: string; className?: string }

function Wrap({ id, label, error, required, hint, className, children }: Base & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
        {required && <span className="ml-0.5 text-crimson" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-crimson">{error}</p>
      )}
    </div>
  )
}

const describedBy = (id: string, error?: string, hint?: string) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined)

export function TextField({ id, label, error, required, hint, className, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Wrap {...{ id, label, error, required, hint, className }}>
      <input id={id} name={id} aria-invalid={!!error} aria-required={required} aria-describedby={describedBy(id, error, hint)} className={cn(control, 'h-12', error ? 'border-crimson' : 'border-line')} {...rest} />
    </Wrap>
  )
}

export function SelectField({ id, label, error, required, hint, className, children, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Wrap {...{ id, label, error, required, hint, className }}>
      <select id={id} name={id} aria-invalid={!!error} aria-required={required} aria-describedby={describedBy(id, error, hint)} className={cn(control, 'h-12 appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%235b6577%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10', error ? 'border-crimson' : 'border-line')} {...rest}>
        {children}
      </select>
    </Wrap>
  )
}

export function TextAreaField({ id, label, error, required, hint, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Wrap {...{ id, label, error, required, hint, className }}>
      <textarea id={id} name={id} rows={4} aria-invalid={!!error} aria-required={required} aria-describedby={describedBy(id, error, hint)} className={cn(control, 'py-3', error ? 'border-crimson' : 'border-line')} {...rest} />
    </Wrap>
  )
}
