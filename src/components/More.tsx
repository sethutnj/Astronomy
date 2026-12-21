import { useContext, useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../hooks/useLang'
import { FitToScreen } from './FitToScreen'
import { Frame } from './frame'
import { ChevronRight } from './Icons'

/**
 * Extra material kept out of the way of the picture. In the fixed slide frame it is one button; pressing
 * it lays the material over the picture. On phones, where slides scroll, it is simply shown.
 */
export function More({ title, label, children }: { title: string; /** Small coloured word before the title. */ label?: string; children: ReactNode }) {
  const frame = useContext(Frame)
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    // Esc closes this first; without this it would leave the slide
    const close = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      e.stopImmediatePropagation()
      setOpen(false)
    }
    window.addEventListener('keydown', close, true)
    return () => window.removeEventListener('keydown', close, true)
  }, [open])
  if (!frame)
    return (
      <div className="rounded-2xl border border-space-700 bg-space-900/75 p-4">
        <h2 className="mb-2 font-semibold">{title}</h2>
        {children}
      </div>
    )
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)} aria-expanded={open} className="flex w-full items-center justify-between gap-3 text-left font-semibold text-star">
        <span>{label && <span className="mr-2 text-nebula">{label}</span>}{title}</span>
        <ChevronRight className="h-4 w-4 shrink-0 text-dim" />
      </button>
      {open && frame.stage && createPortal(
        <div role="dialog" aria-label={title} className="absolute inset-0 z-20 flex flex-col bg-space-900 p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em]">{title}</h2>
            <button type="button" autoFocus onClick={() => setOpen(false)} className="rounded-full border border-space-600 px-4 py-1.5 text-sm font-medium text-star hover:bg-space-800">{t('Close', 'மூடு')}</button>
          </div>
          <div className="mt-5 min-h-0 flex-1 text-xl leading-relaxed text-dim"><FitToScreen minWidth={0} centre={false}>{children}</FitToScreen></div>
        </div>,
        frame.stage,
      )}
    </div>
  )
}
