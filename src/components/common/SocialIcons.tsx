import { school } from '../../data/school'
import { cn } from '../../utils/cn'

const paths = {
  facebook: 'M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z',
  instagram:
    'M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm5-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.1c-.1-1.6-.4-3-1.6-4.2S16.7 2.4 15.1 2.3c-1.6-.1-6.6-.1-8.2 0-1.6.1-3 .4-4.2 1.6S1.2 6.5 1.1 8.1c-.1 1.6-.1 6.6 0 8.2.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.6.1 8.2 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.6 0-8.2Zm-2 9.9a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4A3.2 3.2 0 0 1 4 18c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.2 3.2 0 0 1 5.8 4.8c1.3-.5 4.3-.4 5.7-.4s4.4-.1 5.7.4A3.2 3.2 0 0 1 19 6.6c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7Z',
  youtube:
    'M22 8.2a2.7 2.7 0 0 0-1.9-1.9C18.4 5.9 12 5.9 12 5.9s-6.4 0-8.1.4A2.7 2.7 0 0 0 2 8.2 28 28 0 0 0 1.6 12 28 28 0 0 0 2 15.8a2.7 2.7 0 0 0 1.9 1.9c1.7.4 8.1.4 8.1.4s6.4 0 8.1-.4a2.7 2.7 0 0 0 1.9-1.9 28 28 0 0 0 .4-3.8 28 28 0 0 0-.4-3.8ZM10 14.9V9.1l5.2 2.9L10 14.9Z',
}

const labels = { facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube' }

/** Renders only the social profiles configured in data/school.ts. */
export function SocialIcons({ className, itemClassName }: { className?: string; itemClassName?: string }) {
  const entries = (Object.keys(paths) as Array<keyof typeof paths>).filter((k) => school.social[k])
  if (!entries.length) return null
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {entries.map((k) => (
        <li key={k}>
          <a
            href={school.social[k]!}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${school.name} on ${labels[k]}`}
            className={cn('grid size-8 place-items-center rounded-full transition-colors', itemClassName)}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-current">
              <path d={paths[k]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

export const hasSocial = Object.values(school.social).some(Boolean)
