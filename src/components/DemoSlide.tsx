import { Children, Fragment, isValidElement, useContext, useMemo, useState, type ReactNode } from 'react'
import { FACTS, type FactId } from '../data/facts'
import { useLang } from '../hooks/useLang'
import { useWide } from '../hooks/useWide'
import { FitToScreen } from './FitToScreen'
import { Advanced, BasicOnly } from './LevelContent'
import { Frame } from './frame'
import { StageFit } from './StageFit'

type Props = {
  /** Kept for existing slides; no longer shown (the header already names the topic). */
  kicker?: string
  title: string
  lead?: ReactNode
  /** The interactive picture. */
  visual: ReactNode
  /** Controls and readouts shown beside the visual. */
  panel?: ReactNode
  /**
   * Keep Basic tips and Advanced notes in the side panel. By default they move under the
   * visual, where there is usually spare room, so the slide fits the screen at a larger size.
   */
  notesBeside?: boolean
  /** A key fact for the foot of the side panel, on slides whose panel has room. */
  fact?: FactId
  /** A drawn border under the title. */
  border?: ReactNode
}

function KeyFact({ id }: { id: FactId }) {
  const { t } = useLang()
  const { big, text } = FACTS[id]
  return (
    <aside className="shrink-0 border-t border-space-700 bg-tasc/10 px-[1.125rem] py-3">
      <p className="font-display text-2xl leading-tight font-extrabold text-tasc">{t(...big)}</p>
      <p className="mt-1 text-[0.9375rem] leading-snug text-pretty text-star">{t(...text)}</p>
    </aside>
  )
}

/** Splits the panel into controls/readouts and level-specific notes (BasicOnly / Advanced). */
function splitPanel(panel: ReactNode) {
  const items = isValidElement<{ children?: ReactNode }>(panel) && panel.type === Fragment ? Children.toArray(panel.props.children) : Children.toArray(panel)
  const side: ReactNode[] = []
  const notes: ReactNode[] = []
  for (const item of items) {
    if (isValidElement(item) && (item.type === BasicOnly || item.type === Advanced)) notes.push(item)
    else side.push(item)
  }
  return { side, notes }
}

/**
 * Layout for an interactive slide. On laptops and projectors every slide has the same frame: title on
 * top, a large picture on the left and one panel on the right, always in the same places. On phones
 * and small tablets the parts are stacked.
 */
export function DemoSlide({ title, lead, visual, panel, notesBeside = false, fact, border }: Props) {
  const wide = useWide()
  const [stage, setStage] = useState<HTMLElement | null>(null)
  const frame = useMemo(() => ({ stage }), [stage])
  const { side, notes }: { side: ReactNode; notes: ReactNode[] } = notesBeside ? { side: panel, notes: [] } : splitPanel(panel)
  if (wide)
    return (
      <Frame value={frame}>
        <div data-frame className="flex h-full flex-col">
          <h1 className="font-display text-[2.375rem] leading-[1.1] font-extrabold tracking-[-0.025em] whitespace-nowrap">{title}</h1>
          {border}
          {/* Always two lines tall, so the picture starts at the same height on every slide */}
          <p className="mt-1 min-h-[2lh] max-w-[76rem] text-[1.0625rem] leading-snug text-pretty text-dim">{lead}</p>
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_35%] gap-4">
            <div ref={setStage} className="stage relative flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-space-700 bg-[#03040b]">
              <div className="min-h-0 flex-1 p-3"><StageFit>{visual}</StageFit></div>
              {notes.length > 0 && <div className="stage-notes shrink-0 text-[0.9375rem] leading-snug">{notes}</div>}
            </div>
            <div className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-space-700 bg-space-900/75">
              <div className="min-h-0 flex-1"><FitToScreen minWidth={0} centre={false}><div className="side-panel">{side}</div></FitToScreen></div>
              {fact && <KeyFact id={fact} />}
            </div>
          </div>
        </div>
      </Frame>
    )
  return (
    <div className="mx-auto w-full max-w-7xl">
      <h1 className="font-display text-3xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.625rem]">{title}</h1>
      {border}
      {lead && <p className="mt-2 max-w-5xl text-lg leading-snug text-pretty text-dim">{lead}</p>}
      <div className="mt-4 space-y-3">
        {visual}
        {side}
        {notes}
        {fact && <div className="overflow-hidden rounded-2xl border border-space-700"><KeyFact id={fact} /></div>}
      </div>
    </div>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  const framed = useContext(Frame)
  return <div className={framed ? className : `rounded-2xl border border-space-700 bg-space-900/75 p-4 backdrop-blur ${className}`}>{children}</div>
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div>
      <div className="text-sm font-medium text-dim">{label}</div>
      <div className="mt-0.5 text-xl font-semibold text-star tabular-nums">{value}</div>
      {hint && <div className="text-sm text-dim">{hint}</div>}
    </div>
  )
}

/** Big, readable callout for the result of an interaction: the one highlighted thing on a slide. */
export function Callout({ children, color = 'var(--color-sun)' }: { children: ReactNode; color?: string }) {
  return (
    <div className="callout rounded-xl px-4 py-3 text-lg leading-snug font-semibold" style={{ color: `color-mix(in srgb, ${color} var(--ink), #05060f)`, background: 'color-mix(in srgb, currentColor 14%, transparent)' }} aria-live="polite">
      {children}
    </div>
  )
}
