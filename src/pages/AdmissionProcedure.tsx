import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { Steps } from '../components/inner/Steps'
import { Pending } from '../components/common/Pending'
import { AdmissionsCta } from '../components/sections/home/AdmissionsCta'
import { procedure, procedureVerified, requiredDocuments, documentsVerified } from '../data/admissions'
import { sampleImage } from '../data/illustrative'

export default function AdmissionProcedure() {
  return (
    <InnerPage image={sampleImage('safety')}>
      <Section eyebrow="How It Works" title="From enquiry to confirmation" description="Our admissions team guides you at every stage.">
        <Steps steps={procedure} />
        {!procedureVerified && <Pending label="Process to be verified by the school" className="mt-8" />}
      </Section>
      <Section eyebrow="Checklist" title="Documents to keep ready" tone="mist">
        <ul className="grid gap-3 sm:grid-cols-2">
          {requiredDocuments.map((d, i) => (
            <li key={d} className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-soft">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy font-display text-xs font-semibold text-gold">{i + 1}</span>
              <span className="text-[0.9375rem] text-ink">{d}</span>
            </li>
          ))}
        </ul>
        {!documentsVerified && <Pending label="Indicative list – school to confirm" className="mt-6" />}
      </Section>
      <AdmissionsCta />
    </InnerPage>
  )
}
