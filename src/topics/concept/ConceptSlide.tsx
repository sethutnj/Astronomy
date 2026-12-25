import type { ReactNode } from 'react'
import { InkStar } from '../../components/ink/Ink'
import { Plate, rnd, rough } from '../../components/ink/shape'
import { useWide } from '../../hooks/useWide'
import { HORIZON, type View } from './scene'
import { InkEclipse, type MoonSpot } from './InkEclipse'

const [W, H] = [1600, 800]
/** The land runs on past the left of the picture, so it still reaches the edge of a very wide screen. */
const LEFT = -820
const EDGE_OF_LAND = rough(Array.from({ length: 31 }, (_, i) => [i * 82 + LEFT, HORIZON + (rnd(i + 3) - 0.5) * 4] as const), false, 2, 3)
const HILLS = `${rough(Array.from({ length: 25 }, (_, i) => [i * 102 + LEFT, HORIZON - 10 - rnd(i + 11) * 34] as const), false, 5, 6)}V${HORIZON + 20}H${LEFT}Z`
/** Faint circles of height above the horizon, as on a star chart. */
const RINGS = [170, 320, 470, 620, 770]

const STARS = [[900, 120, 6], [1080, 60, 5], [1300, 96, 7], [1500, 170, 6], [1420, 300, 5], [980, 260, 5], [1190, 210, 4], [1560, 60, 5], [1010, 400, 4], [1350, 420, 4]] as const

type Props = {
  label: string
  /** How far the light has come: 0 at night, 1 with the Sun up. */
  light?: number
  /** The Sun: x, height of its centre above the horizon, radius, and the Moon in front of it. */
  sun?: { x: number; up: number; r?: number; moon?: MoonSpot }
  /** False for a plain sky with no land. */
  land?: boolean
  /** Part of the picture shown on phones. */
  phoneView?: View
  /** The words and controls, over the open sky on the left. */
  text: ReactNode
  /** Further reading and sources. On phones these go under the picture, so controls sit right above it. */
  after?: ReactNode
  /** Drawn in front of everything, between about 850 and 1580 across. */
  children?: ReactNode
}

/** A full-frame fine-line picture with words on the left. On phones the words come first and the picture sits under them. */
export function ConceptSlide({ label, light = 0, sun, land = true, phoneView = [840, 330, 640, 470], text, after, children }: Props) {
  const wide = useWide()
  const view: View = wide ? [0, 0, W, H] : phoneView
  return (
    <div data-frame={wide ? '' : undefined} className="stage relative flex flex-col overflow-hidden rounded-xl border border-space-700 bg-[#070a16] text-star lg:h-full">
      <svg viewBox={view.join(' ')} preserveAspectRatio={wide ? 'xMaxYMax meet' : 'xMidYMax slice'} data-view="ink" className={wide ? 'absolute inset-0 h-full w-full overflow-visible' : 'order-2 w-full'} role="img" aria-label={label}>
        <defs>
          <linearGradient id="concept-shade" gradientUnits="userSpaceOnUse" x2={W}><stop offset="0" stopColor="#070a16" stopOpacity=".94" /><stop offset=".44" stopColor="#070a16" stopOpacity=".86" /><stop offset=".6" stopColor="#070a16" stopOpacity="0" /></linearGradient>
          <radialGradient id="concept-depth"><stop offset="0" stopColor="#2a3d85" stopOpacity=".5" /><stop offset=".5" stopColor="#1a2657" stopOpacity=".26" /><stop offset="1" stopColor="#0f1838" stopOpacity="0" /></radialGradient>
          <linearGradient id="concept-dawn" x2="0" y2="1"><stop offset="0" stopColor="#c4703a" stopOpacity="0" /><stop offset="1" stopColor="#c4703a" stopOpacity=".42" /></linearGradient>
          <linearGradient id="concept-land" x2="0" y2="1"><stop offset="0" stopColor="#141b33" /><stop offset="1" stopColor="#090d1b" /></linearGradient>
        </defs>
        <circle cx={1220} cy={400} r={760} fill="url(#concept-depth)" />
        <g fill="none" stroke="#8fa3d0" strokeOpacity={0.09} strokeWidth={1.5}>
          {RINGS.map((r) => <circle key={r} cx={1220} cy={land ? HORIZON : 400} r={r} />)}
          {land ? <path d={`M1220 ${HORIZON}V0M1220 ${HORIZON}L820 0M1220 ${HORIZON}L1620 0`} /> : <path d="M1220 -400V1200M420 400H2020" />}
        </g>
        {land && <rect x={LEFT} y={240} width={W - LEFT} height={HORIZON - 230} fill="url(#concept-dawn)" opacity={light} />}
        {land && <g opacity={Math.max(0, 1 - light * 1.1)}><Plate value>{STARS.map(([x, y, r]) => <InkStar key={x} x={x} y={y} r={r} />)}</Plate></g>}
        {land && <path d={HILLS} fill="#10162b" />}
        {sun && <InkEclipse x={sun.x} y={HORIZON - sun.up} r={sun.r ?? 44} moon={sun.moon} />}
        {land && <><path d={`${EDGE_OF_LAND}V${H + 20}H${LEFT}Z`} fill="url(#concept-land)" /><path d={EDGE_OF_LAND} fill="none" stroke="#7485b0" strokeWidth={1.5} /></>}
        {wide && <rect x={LEFT} y={-H} width={W - LEFT} height={2 * H + 20} fill="url(#concept-shade)" />}
        <Plate value>{children}</Plate>
      </svg>
      <div className="relative order-1 flex flex-col px-5 pt-6 pb-2 lg:h-full lg:w-[52%] lg:justify-center lg:py-4 lg:pr-4 lg:pl-12">{text}{wide && after}</div>
      {!wide && after && <div className="relative order-3 px-5 pb-5">{after}</div>}
    </div>
  )
}
