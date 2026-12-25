import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../hooks/useLang'
import { bi } from '../lib/bi'

const PAGES = [
  ['/concept', bi('Stone and Sky', 'கல்லும் வானமும்')],
  ['/glossary', bi('Glossary', 'கலைச்சொல் அகராதி')],
  ['/notes', bi('Notes', 'குறிப்புகள்')],
] as const

const TEXT = 'inline-flex items-center font-semibold whitespace-nowrap underline-offset-4 hover:underline pointer-coarse:min-h-[44px]'

/** The home page's other pages, as plain words that open in the footer line beside More. */
export function MoreMenu() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    window.addEventListener('pointerdown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={box} className="contents" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="more-pages" onClick={() => setOpen((o) => !o)} className={`${TEXT} ${open ? 'text-tasc' : 'text-star'}`}>
        {t('More', 'மேலும்')}
      </button>
      {open && (
        <ul id="more-pages" className="contents">
          {PAGES.map(([to, name]) => (
            <li key={to}><Link to={to} className={`${TEXT} text-star`}>{t(...name)}</Link></li>
          ))}
        </ul>
      )}
    </div>
  )
}
