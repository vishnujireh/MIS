import { classOptions } from '../../data/admissions'
import { isEmail, isIndianMobile, required } from '../../utils/validation'
import { SelectField, TextAreaField, TextField } from './Field'
import { WhatsAppForm } from './WhatsAppForm'

const initial = { parentName: '', studentName: '', dob: '', gender: '', applyingClass: '', previousSchool: '', phone: '', email: '', address: '', message: '' }
type Values = typeof initial

const today = new Date().toISOString().slice(0, 10)

export function AdmissionForm() {
  return (
    <WhatsAppForm<Values>
      initial={initial}
      title="Admission Enquiry"
      submitLabel="Send Enquiry on WhatsApp"
      rules={{
        parentName: required('the parent or guardian’s name'),
        studentName: required('the student’s name'),
        dob: (v) => (!v ? 'Please enter the date of birth.' : v > today ? 'Date of birth cannot be in the future.' : null),
        gender: required('the gender'),
        applyingClass: (v) => (v ? null : 'Please choose a class.'),
        phone: (v) => (!v.trim() ? 'Please enter a contact number.' : isIndianMobile(v) ? null : 'Please enter a valid 10-digit mobile number.'),
        email: (v) => (!v.trim() || isEmail(v) ? null : 'Please enter a valid email address.'),
      }}
      toFields={(v) => [
        ['Parent/Guardian', v.parentName],
        ['Student', v.studentName],
        ['Date of birth', v.dob ? new Date(v.dob + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''],
        ['Gender', v.gender],
        ['Applying for', v.applyingClass],
        ['Previous school', v.previousSchool],
        ['Contact number', v.phone],
        ['Email', v.email],
        ['Address', v.address],
        ['Message', v.message],
      ]}
    >
      {({ values, errors, set }) => (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="parentName" label="Parent / Guardian name" required autoComplete="name" value={values.parentName} onChange={set('parentName')} error={errors.parentName} />
          <TextField id="studentName" label="Student name" required value={values.studentName} onChange={set('studentName')} error={errors.studentName} />
          <TextField id="dob" label="Date of birth" type="date" required max={today} value={values.dob} onChange={set('dob')} error={errors.dob} />
          <SelectField id="gender" label="Gender" required value={values.gender} onChange={set('gender')} error={errors.gender}>
            <option value="">Select</option>
            <option>Female</option>
            <option>Male</option>
            <option>Prefer not to say</option>
          </SelectField>
          <SelectField id="applyingClass" label="Applying for class" required value={values.applyingClass} onChange={set('applyingClass')} error={errors.applyingClass}>
            <option value="">Select a class</option>
            {classOptions.map((c) => <option key={c}>{c}</option>)}
          </SelectField>
          <TextField id="previousSchool" label="Previous school" value={values.previousSchool} onChange={set('previousSchool')} hint="If applicable" />
          <TextField id="phone" label="Parent contact number" type="tel" inputMode="tel" autoComplete="tel" required placeholder="10-digit mobile number" value={values.phone} onChange={set('phone')} error={errors.phone} />
          <TextField id="email" label="Email address" type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} />
          <TextAreaField id="address" label="Residential address" rows={2} autoComplete="street-address" className="sm:col-span-2" value={values.address} onChange={set('address')} />
          <TextAreaField id="message" label="Additional message" className="sm:col-span-2" value={values.message} onChange={set('message')} />
        </div>
      )}
    </WhatsAppForm>
  )
}
