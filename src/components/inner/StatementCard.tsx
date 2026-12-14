import type { LucideIcon } from 'lucide-react'
import { Pending } from '../common/Pending'

export function StatementCard({ icon: Icon, label, text, approved, dark }: { icon: LucideIcon; label: string; text: string; approved: boolean; dark?: boolean }) {
  return (
    <article className={dark ? 'relative h-full overflow-hidden rounded-3xl bg-navy p-8 text-white sm:p-10' : 'relative h-full overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-soft sm:p-10'}>
      <span aria-hidden className={dark ? 'absolute -right-10 -top-10 size-40 rounded-full border-[16px] border-white/5' : 'absolute -right-10 -top-10 size-40 rounded-full border-[16px] border-gold/10'} />
      <span className={dark ? 'grid size-12 place-items-center rounded-xl bg-white/10 text-gold' : 'grid size-12 place-items-center rounded-xl bg-navy text-gold'}>
        <Icon aria-hidden className="size-5" />
      </span>
      <h2 className={dark ? 'mt-6 text-2xl font-semibold text-white' : 'mt-6 text-2xl font-semibold'}>{label}</h2>
      <p className={dark ? 'mt-4 font-display text-lg leading-relaxed text-white/85' : 'mt-4 font-display text-lg leading-relaxed text-ink/80'}>“{text}”</p>
      {!approved && <Pending label="Draft – awaiting school approval" tone={dark ? 'light' : 'dark'} className="mt-5" />}
    </article>
  )
}
