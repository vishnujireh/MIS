import { FileCheck2, GraduationCap, MessageCircle } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { Steps } from '../components/inner/Steps'
import { Faq } from '../components/inner/Faq'
import { ContactCard } from '../components/inner/ContactCard'
import { AdmissionForm } from '../components/forms/AdmissionForm'
import { Pending } from '../components/common/Pending'
import { Button } from '../components/common/Button'
import { SectionHeading } from '../components/common/SectionHeading'
import { procedure, procedureVerified, eligibility, requiredDocuments, documentsVerified, faqs } from '../data/admissions'
import { classesOffered } from '../data/academics'
import { school } from '../data/school'
import { sampleImage } from '../data/illustrative'

export default function Admissions() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <InnerPage image={sampleImage('hero')} jsonLd={[faqLd]}>
      {/* Welcome + quick links */}
      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Welcome" title={`Join the ${school.shortName} family`} />
            <p className="prose-body mt-6">Thank you for considering {school.name} for your child. Choosing a school is an important decision, and we are here to make the admission process simple, clear and friendly.</p>
            <p className="prose-body mt-4">Start with an enquiry below. Our admissions team will get in touch to answer your questions and guide you through each step.</p>
          </div>
          <ul className="grid gap-3 self-center">
            {[
              { icon: MessageCircle, title: 'Admission enquiry', text: 'Send your details on WhatsApp', to: '#enquiry' },
              { icon: FileCheck2, title: 'Admission procedure', text: 'Step-by-step guide', to: '/admissions/procedure' },
              { icon: GraduationCap, title: 'Fee structure', text: 'Fees and payment details', to: '/admissions/fee-structure' },
            ].map(({ icon: Icon, title, text, to }) => (
              <li key={title}>
                <a href={to} className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-royal/40 hover:bg-mist">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy text-gold"><Icon aria-hidden className="size-5" /></span>
                  <span className="flex-1"><span className="block font-semibold text-navy">{title}</span><span className="text-sm text-muted">{text}</span></span>
                  <span aria-hidden className="text-royal transition-transform group-hover:translate-x-1">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section eyebrow="Admission Procedure" title="Five simple steps" tone="mist">
        <Steps steps={procedure} />
        {!procedureVerified && <Pending label="Process to be verified by the school" className="mt-8" />}
      </Section>

      <Section eyebrow="Before You Apply" title="Eligibility, documents and classes">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-line p-6">
            <h3 className="text-lg font-semibold">Eligibility</h3>
            {eligibility.length ? (
              <table className="mt-4 w-full text-sm">
                <tbody className="divide-y divide-line">{eligibility.map((e) => <tr key={e.cls}><th className="py-2 pr-4 text-left font-semibold text-navy">{e.cls}</th><td className="py-2 text-muted">{e.criteria}</td></tr>)}</tbody>
              </table>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted">Age and eligibility criteria for each class are shared by the school during counselling. Please contact us for details.</p>
            )}
          </article>
          <article className="rounded-2xl border border-line p-6">
            <h3 className="text-lg font-semibold">Required documents</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {requiredDocuments.map((d) => <li key={d} className="flex gap-2.5"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />{d}</li>)}
            </ul>
            {!documentsVerified && <Pending label="Indicative list – school to confirm" className="mt-4" />}
          </article>
          <article className="rounded-2xl border border-line p-6">
            <h3 className="text-lg font-semibold">Classes offered</h3>
            {classesOffered ? <p className="mt-3 text-sm text-muted">{classesOffered}</p> : <p className="mt-3 text-sm leading-relaxed text-muted">Please contact the school to confirm seat availability for your child’s class.</p>}
          </article>
        </div>
      </Section>

      <section id="enquiry" className="section scroll-mt-24 bg-cream">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <SectionHeading eyebrow="Admission Enquiry" title="Send us your enquiry" description="Fill in the form and press send. WhatsApp opens with your details ready to share with our admissions team." />
            <div className="mt-8 rounded-2xl bg-navy p-6 text-white">
              <ContactCard dark />
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-soft sm:p-9">
            <AdmissionForm />
          </div>
        </div>
      </section>

      <Section eyebrow="FAQs" title="Frequently asked questions" align="center">
        <div className="mx-auto max-w-3xl"><Faq items={faqs} /></div>
        <div className="mt-8 text-center">
          <Button to="/contact" variant="secondary">Still have questions? Contact us</Button>
        </div>
      </Section>
    </InnerPage>
  )
}
