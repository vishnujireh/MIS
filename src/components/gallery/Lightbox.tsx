import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImage } from '../../data/gallery'

type Props = { items: GalleryImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }

/** Accessible modal lightbox: Esc closes, arrow keys navigate, focus is trapped and restored. */
export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const dialog = useRef<HTMLDivElement>(null)
  const open = index !== null
  const prev = () => index !== null && onIndex((index - 1 + items.length) % items.length)
  const next = () => index !== null && onIndex((index + 1) % items.length)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => dialog.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus(), 30)
    return () => {
      document.body.style.overflow = ''
      opener?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>('button')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const item = index !== null ? items[index] : null
  return createPortal(
    <AnimatePresence>
      {item && (
        <m.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${index! + 1} of ${items.length}: ${item.caption}`}
          className="fixed inset-0 z-[70] flex flex-col bg-navy/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
            <p className="text-sm text-white/70">{index! + 1} / {items.length}</p>
            <button type="button" data-autofocus onClick={onClose} aria-label="Close image viewer" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20">
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <m.figure key={index} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} className="flex max-h-full flex-col items-center">
              {item.src ? (
                <img src={item.src} alt={item.alt} className="max-h-[calc(100vh-11rem)] w-auto max-w-full rounded-xl object-contain shadow-2xl" />
              ) : (
                <div className="grid aspect-[4/3] w-[min(80vw,48rem)] place-items-center rounded-xl bg-white/5 text-white/60">{item.alt}</div>
              )}
              <figcaption className="mt-4 text-center text-sm text-white">
                <span className="font-semibold">{item.caption}</span>
                <span className="text-white/60"> · {item.category}</span>
              </figcaption>
            </m.figure>
            {items.length > 1 && (
              <>
                <button type="button" onClick={prev} aria-label="Previous image" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6">
                  <ChevronLeft aria-hidden className="size-6" />
                </button>
                <button type="button" onClick={next} aria-label="Next image" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6">
                  <ChevronRight aria-hidden className="size-6" />
                </button>
              </>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
