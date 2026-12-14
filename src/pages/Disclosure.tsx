import { Download, ExternalLink, FileText } from 'lucide-react'
import { InnerPage } from '../components/inner/InnerPage'
import { generalInfo, documents, resultsAcademics, resultsClassX, resultsClassXII, staff, infrastructure, disclosureLastUpdated, type DocRow, type InfoRow, type ResultRow } from '../data/disclosure'
import { formatDate } from '../utils/date'
import { cn } from '../utils/cn'

const sections = [
  { id: 'general', letter: 'A', title: 'General Information' },
  { id: 'documents', letter: 'B', title: 'Documents and Information' },
  { id: 'results', letter: 'C', title: 'Results and Academics' },
  { id: 'staff', letter: 'D', title: 'Staff (Teaching)' },
  { id: 'infrastructure', letter: 'E', title: 'School Infrastructure' },
]

const Awaiting = () => <span className="inline-flex items-center rounded-md bg-mist px-2 py-0.5 text-xs font-medium text-muted">Awaiting official information</span>

function Heading({ id }: { id: string }) {
  const s = sections.find((x) => x.id === id)!
  return (
    <h2 id={id} className="flex scroll-mt-28 items-center gap-3 text-xl font-semibold sm:text-2xl">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy font-display text-base text-gold">{s.letter}</span>
      {s.title}
    </h2>
  )
}

function InfoTable({ rows, caption }: { rows: InfoRow[]; caption: string }) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-left text-sm max-sm:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-navy text-white max-sm:hidden">
          <tr><th scope="col" className="w-14 px-4 py-3.5 font-semibold">S.No.</th><th scope="col" className="px-4 py-3.5 font-semibold">Information</th><th scope="col" className="px-4 py-3.5 font-semibold">Details</th></tr>
        </thead>
        <tbody className="divide-y divide-line max-sm:block">
          {rows.map((r, i) => (
            <tr key={r.label} className="align-top even:bg-mist/50 max-sm:grid max-sm:grid-cols-[2.5rem_1fr]">
              <td className="px-4 py-3.5 text-muted max-sm:row-span-2">{i + 1}</td>
              <th scope="row" className="px-4 py-3.5 font-medium text-navy max-sm:pb-1">{r.label}</th>
              <td className="px-4 py-3.5 max-sm:pt-0">{r.value ? (r.value.startsWith('http') ? <a href={r.value} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-royal underline">View <ExternalLink aria-hidden className="size-3.5" /></a> : r.value) : <Awaiting />}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DocTable({ rows, caption }: { rows: DocRow[]; caption: string }) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-left text-sm max-sm:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-navy text-white max-sm:hidden">
          <tr><th scope="col" className="w-14 px-4 py-3.5 font-semibold">S.No.</th><th scope="col" className="px-4 py-3.5 font-semibold">Documents / Information</th><th scope="col" className="w-48 px-4 py-3.5 font-semibold">Link</th></tr>
        </thead>
        <tbody className="divide-y divide-line max-sm:block">
          {rows.map((r, i) => (
            <tr key={r.label} className="align-top even:bg-mist/50 max-sm:grid max-sm:grid-cols-[2.5rem_1fr]">
              <td className="px-4 py-3.5 text-muted max-sm:row-span-2">{i + 1}</td>
              <th scope="row" className="px-4 py-3.5 font-medium text-navy max-sm:pb-1">
                <span className="flex gap-2"><FileText aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />{r.label}</span>
                {r.updated && <span className="mt-1 block pl-6 text-xs font-normal text-muted">Updated {formatDate(r.updated)}</span>}
              </th>
              <td className="px-4 py-3.5 max-sm:pt-0">
                {r.file ? (
                  <span className="flex gap-3">
                    <a href={r.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-royal hover:text-navy">View <ExternalLink aria-hidden className="size-3.5" /></a>
                    <a href={r.file} download className="inline-flex items-center gap-1 font-semibold text-royal hover:text-navy">Download <Download aria-hidden className="size-3.5" /></a>
                  </span>
                ) : (
                  <Awaiting />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ResultsTable({ title, rows }: { title: string; rows: ResultRow[] }) {
  return (
    <div className="mt-8">
      <h3 className="text-base font-semibold">{title}</h3>
      {rows.length ? (
        <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-mist text-navy"><tr>{['Year', 'No. of registered students', 'No. of students passed', 'Pass percentage', 'Remarks'].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-line max-sm:block">{rows.map((r) => <tr key={r.year}><td className="px-4 py-3">{r.year}</td><td className="px-4 py-3">{r.registered}</td><td className="px-4 py-3">{r.passed}</td><td className="px-4 py-3">{r.percentage}</td><td className="px-4 py-3">{r.remarks ?? '—'}</td></tr>)}</tbody>
          </table>
        </div>
      ) : (
        <p className="mt-3"><Awaiting /></p>
      )}
    </div>
  )
}

export default function Disclosure() {
  return (
    <InnerPage>
      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-[16rem_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Disclosure sections" className="rounded-2xl border border-line p-3">
              <ul className="space-y-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-mist hover:text-navy">
                      <span className="font-display text-xs font-semibold text-gold-ink">{s.letter}</span>{s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className={cn('mt-4 rounded-xl bg-mist p-4 text-xs leading-relaxed text-muted')}>
              <strong className="block text-navy">Last updated</strong>
              {disclosureLastUpdated ? formatDate(disclosureLastUpdated) : 'To be updated by the school'}
            </p>
          </aside>
          <div className="min-w-0 space-y-16">
            <p className="prose-body">This page provides information required under the CBSE Mandatory Public Disclosure norms. Documents are published in PDF format and can be viewed or downloaded.</p>
            <div><Heading id="general" /><InfoTable rows={generalInfo} caption="General information" /></div>
            <div><Heading id="documents" /><DocTable rows={documents} caption="Documents and information" /></div>
            <div>
              <Heading id="results" />
              <DocTable rows={resultsAcademics} caption="Results and academics" />
              <ResultsTable title="Result of Class X Board examination" rows={resultsClassX} />
              <ResultsTable title="Result of Class XII Board examination" rows={resultsClassXII} />
            </div>
            <div><Heading id="staff" /><InfoTable rows={staff} caption="Staff (teaching)" /></div>
            <div><Heading id="infrastructure" /><InfoTable rows={infrastructure} caption="School infrastructure" /></div>
          </div>
        </div>
      </section>
    </InnerPage>
  )
}
