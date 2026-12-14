import { InnerPage } from '../components/inner/InnerPage'
import { school } from '../data/school'

type Block = { h: string; p: string[] }

const contactLine = `For any questions, please contact ${school.name} using the details on our Contact Us page.`

const privacy: Block[] = [
  { h: 'Overview', p: [`This website is an information website for ${school.name}, ${school.city}. This policy explains what information is handled when you use it.`] },
  { h: 'Information we collect', p: ['This website does not have user accounts and does not store any personal information on a server or database.', 'When you fill in the admission enquiry or contact form, your details are placed into a message in WhatsApp (or your email app). The message is sent only if you choose to send it. Once sent, it is handled by the school through that service.'] },
  { h: 'Cookies and analytics', p: ['This website does not use advertising cookies. If the school adds website analytics in future, this policy will be updated.'] },
  { h: 'Third-party services', p: ['Links to WhatsApp, email, maps or social media take you to services that have their own privacy policies.'] },
  { h: 'Children’s information', p: ['Details about a child shared through an enquiry are used only to respond to that enquiry and for the admission process.'] },
  { h: 'Changes to this policy', p: ['We may update this policy from time to time. The latest version will always be available on this page.'] },
  { h: 'Contact', p: [contactLine] },
]

const terms: Block[] = [
  { h: 'Use of this website', p: [`By using this website you agree to these terms. The website provides general information about ${school.name}.`] },
  { h: 'Accuracy of information', p: ['We aim to keep information accurate and up to date. Official notices, fees and admission decisions are confirmed by the school office, and these take precedence over information on this website.'] },
  { h: 'Enquiries', p: ['Submitting an enquiry does not guarantee admission. Admission is subject to the school’s procedures, seat availability and eligibility criteria.'] },
  { h: 'Intellectual property', p: ['The school name, logo, text and photographs on this website belong to the school and may not be reused without permission.'] },
  { h: 'External links', p: ['This website may link to external websites. The school is not responsible for their content or practices.'] },
  { h: 'Changes', p: ['These terms may be updated from time to time. Continued use of the website means you accept the updated terms.'] },
  { h: 'Contact', p: [contactLine] },
]

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const blocks = kind === 'privacy' ? privacy : terms
  return (
    <InnerPage>
      <section className="section bg-white">
        <div className="container-site max-w-3xl">
          <div className="space-y-10">
            {blocks.map((b, i) => (
              <section key={b.h}>
                <h2 className="flex items-baseline gap-3 text-xl font-semibold"><span className="font-display text-sm text-gold-ink">{String(i + 1).padStart(2, '0')}</span>{b.h}</h2>
                <div className="mt-3 space-y-3 pl-8">{b.p.map((p) => <p key={p.slice(0, 20)} className="prose-body">{p}</p>)}</div>
              </section>
            ))}
          </div>
          <p className="mt-12 border-t border-line pt-6 text-xs text-muted">This document is a general template and should be reviewed by the school before publication.</p>
        </div>
      </section>
    </InnerPage>
  )
}
