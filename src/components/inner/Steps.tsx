import { Reveal } from '../common/Reveal'

export type Step = { title: string; description: string }

/** Numbered process timeline: horizontal on desktop, vertical on mobile. */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
      <span aria-hidden className="absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-gold via-royal/30 to-gold lg:block" />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-5 lg:flex-col lg:gap-0">
          {i < steps.length - 1 && <span aria-hidden className="absolute left-6 top-12 h-[calc(100%-1.5rem)] w-px bg-line lg:hidden" />}
          <Reveal delay={i * 0.06} className="contents">
            <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-semibold text-gold ring-[6px] ring-white">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="pb-2 lg:mt-5 lg:pr-4">
              <h3 className="text-base font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
