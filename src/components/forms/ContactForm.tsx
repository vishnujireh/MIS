import { isEmail, isIndianMobile, required } from '../../utils/validation'
import { TextAreaField, TextField } from './Field'
import { WhatsAppForm } from './WhatsAppForm'

const initial = { name: '', email: '', phone: '', subject: '', message: '' }
type Values = typeof initial

export function ContactForm() {
  return (
    <WhatsAppForm<Values>
      initial={initial}
      title="Website Enquiry"
      submitLabel="Send Message"
      rules={{
        name: required('your name'),
        email: (v) => (!v.trim() ? 'Please enter your email address.' : isEmail(v) ? null : 'Please enter a valid email address.'),
        phone: (v) => (!v.trim() || isIndianMobile(v) ? null : 'Please enter a valid 10-digit mobile number.'),
        subject: required('a subject'),
        message: (v) => (v.trim().length < 10 ? 'Please enter a message of at least 10 characters.' : null),
      }}
      toFields={(v) => [['Name', v.name], ['Email', v.email], ['Phone', v.phone], ['Subject', v.subject], ['Message', v.message]]}
    >
      {({ values, errors, set }) => (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="name" label="Name" required autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} />
          <TextField id="email" label="Email" type="email" required autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} />
          <TextField id="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} error={errors.phone} hint="Optional" />
          <TextField id="subject" label="Subject" required value={values.subject} onChange={set('subject')} error={errors.subject} />
          <TextAreaField id="message" label="Message" required rows={5} className="sm:col-span-2" value={values.message} onChange={set('message')} error={errors.message} />
        </div>
      )}
    </WhatsAppForm>
  )
}
