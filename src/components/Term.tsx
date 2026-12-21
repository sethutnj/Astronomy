import { useCallback, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { glossary, type GlossaryId } from '../data/glossary'
import { glossaryTa } from '../data/glossary.ta'
import { useLang } from '../hooks/useLang'

const MARGIN = 12

/** An inline glossary word: hover or focus (Tab) to show its definition. */
export function Term({ id, children }: { id: GlossaryId; children?: ReactNode }) {
  const { lang } = useLang()
  const entry = lang === 'ta' ? glossaryTa[id] : glossary[id]
  const tipId = useId()
  const anchorRef = useRef<HTMLSpanElement>(null)
  const tipRef = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)

  const show = useCallback(() => setOpen(true), [])
  const hide = useCallback(() => {
    setOpen(false)
    setPos(null)
  }, [])

  // Place the tooltip above the word (or below if there is no room), kept inside the viewport.
  useLayoutEffect(() => {
    if (!open || !anchorRef.current || !tipRef.current) return
    const a = anchorRef.current.getBoundingClientRect()
    const t = tipRef.current.getBoundingClientRect()
    const centered = a.left + a.width / 2 - t.width / 2
    const left = Math.min(Math.max(centered, MARGIN), window.innerWidth - t.width - MARGIN)
    const above = a.top - t.height - 10
    const top = above >= MARGIN ? above : a.bottom + 10
    setPos({ left, top })
  }, [open])

  return (
    <span className="relative inline" onMouseEnter={show} onMouseLeave={hide}>
      <span
        ref={anchorRef}
        tabIndex={0}
        aria-describedby={open ? tipId : undefined}
        onFocus={show}
        onBlur={hide}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return
          // Esc closes only the tooltip.
          e.stopPropagation()
          hide()
        }}
        className="cursor-help border-b-2 border-dotted border-nebula/80 font-medium text-star"
      >
        {children ?? entry.term}
      </span>
      {/* Portalled to <body> so slide scaling (a CSS transform) can't shift the fixed tooltip. */}
      {open && createPortal(
        <span
          ref={tipRef}
          role="tooltip"
          id={tipId}
          className="pointer-events-none fixed z-50 block w-72 max-w-[calc(100vw-24px)] rounded-xl border border-space-600 bg-space-800/95 p-3 text-left text-sm leading-snug text-dim shadow-2xl backdrop-blur transition-opacity duration-150"
          style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, opacity: pos ? 1 : 0 }}
        >
          <span className="mb-1 block font-semibold text-star">{entry.term}</span>
          {entry.definition}
        </span>,
        document.body,
      )}
    </span>
  )
}
