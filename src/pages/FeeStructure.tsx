import { Download, IndianRupee } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { Section } from '../components/inner/Section'
import { ContactCard } from '../components/inner/ContactCard'
import { Button } from '../components/common/Button'
import { FinalCta } from '../components/sections/home/FinalCta'
import { fees } from '../data/fees'

export default function FeeStructure() {
  return (
    <InnerPage>
      <Section eyebrow={fees.session ? `Session ${fees.session}` : 'Fee Information'} title="Fee structure">
        {fees.rows.length ? (
          <>
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <caption className="sr-only">Class-wise fee structure</caption>
                <thead className="bg-navy text-white">
                  <tr>{['Class', 'Admission fee', 'Tuition fee', 'Other charges'].map((h) => <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {fees.rows.map((r) => (
                    <tr key={r.cls} className="even:bg-mist/60">
                      <th scope="row" className="px-5 py-4 font-semibold text-navy">{r.cls}</th>
                      <td className="px-5 py-4">{r.admission}</td>
                      <td className="px-5 py-4">{r.tuition}</td>
                      <td className="px-5 py-4">{r.other}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {fees.paymentFrequency && <p className="text-sm text-muted"><strong className="text-navy">Payment frequency:</strong> {fees.paymentFrequency}</p>}
              {fees.paymentInstructions.length > 0 && (
                <div>
                  <h3 className="text-base font-semibold">Payment instructions</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">{fees.paymentInstructions.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              )}
            </div>
            {fees.pdf && <Button to={fees.pdf} variant="secondary" className="mt-6"><Download aria-hidden className="size-4" />Download fee structure (PDF)</Button>}
          </>
        ) : (
          <div className="grid overflow-hidden rounded-3xl border border-line lg:grid-cols-[1.3fr_1fr]">
            <div className="p-8 sm:p-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-navy text-gold"><IndianRupee aria-hidden className="size-6" /></span>
              <h3 className="mt-6 text-2xl font-semibold">Contact the school for fee details</h3>
              <p className="prose-body mt-3">The fee structure for the current session, including admission, tuition and other applicable charges, is shared directly by the school office. Our team will be happy to explain the fees, payment schedule and payment methods.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/admissions#enquiry" arrow>Send an Enquiry</Button>
                <Button to="/contact" variant="secondary">Contact Us</Button>
              </div>
            </div>
            <div className="bg-mist p-8 sm:p-10"><ContactCard /></div>
          </div>
        )}
      </Section>
      <FinalCta />
    </InnerPage>
  )
}
