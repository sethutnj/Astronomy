import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { MoonDisc } from '../../components/MoonDisc'
import { SpaceDefs, SunRays } from '../../components/SpaceDefs'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { mod } from '../../lib/svg'
import { PHASES, SYNODIC_MONTH, litFraction, nearSide, phaseName } from './moon'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const CX = 300
const CY = 200
const OR = 140

const VIEW = [0, 0, 600, 400] as const

export function MoonPhasesSlide() {
  const [age, setAge] = useState(5)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => setAge((a) => mod(a + dt * 3, SYNODIC_MONTH)))

  const angle = (age / SYNODIC_MONTH) * Math.PI * 2
  const mx = CX - OR * Math.cos(angle)
  const my = CY + OR * Math.sin(angle)
  const name = phaseName(age)
  const lit = litFraction(angle)

  const items: Item[] = [
    // Seen from above the North Pole; sunlight comes from the left.
    { k: 'earth', x: CX, y: CY, r: 34, pitch: 90, tilt: 0, sun: [-1, 0, 0] },
    { k: 'moon', x: mx, y: my, r: 19, pitch: 90, turn: nearSide(angle), sun: [-1, 0, 0] },
    // The same Moon from Earth: at New Moon the Sun is behind it, at Full Moon behind us.
    { k: 'moon', x: 530, y: 106, r: 44, turn: 0, sun: [Math.sin(angle), 0, -Math.cos(angle)], night: 0.13, detail: 4 },
  ]

  return (
    <DemoSlide
      fact="moon-phases"
      kicker="Earth, Moon & Sun · 3"
      title="Why does the Moon change shape?"
      lead="The Sun always lights half of the Moon. As the Moon orbits Earth, we see different amounts of that lit half."
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={60}
          className="w-full"
          label={`Moon at day ${age.toFixed(1)} of its cycle: ${name}, ${(lit * 100).toFixed(0)}% lit.`}
          items={items}
          under={
            <>
              <circle cx={CX} cy={CY} r={OR} fill="none" stroke="var(--color-space-600)" strokeDasharray="5 6" />
              <line x1={CX} y1={CY} x2={mx} y2={my} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 5" />
              <rect x={470} y={20} width={120} height={150} rx={14} fill="rgba(11,13,31,0.85)" stroke="var(--color-space-600)" />
            </>
          }
        >
          {(flat) => (<>
          <SpaceDefs id="mp" />
          <SunRays x1={10} x2={90} ys={[60, 130, 200, 270, 340]} />
          <text x={20} y={30} fill="var(--color-sun)" fontSize={15}>Sunlight →</text>

          {/* Ghost positions of the 8 phases */}
          {PHASES.map((p) => {
            const a = (p.day / SYNODIC_MONTH) * Math.PI * 2
            // The Moon itself covers the marker it is passing
            if (Math.cos(a - angle) > 0.985) return null
            return (
              <circle
                key={p.name}
                cx={CX - OR * Math.cos(a)}
                cy={CY + OR * Math.sin(a)}
                r={5}
                fill="var(--color-space-600)"
                className="cursor-pointer"
                onClick={() => { setPlaying(false); setAge(p.day) }}
              >
                <title>{p.name}</title>
              </circle>
            )
          })}

          {/* Earth: lit on the Sun side */}
          {flat && <circle cx={CX} cy={CY} r={30} fill="#2a6fb0" />}
          {flat && <path d={`M ${CX} ${CY - 30} A 30 30 0 0 1 ${CX} ${CY + 30} Z`} fill="rgba(3,5,20,0.7)" />}
          <text x={CX} y={CY + 58} fill="var(--color-dim)" fontSize={15} textAnchor="middle">Earth</text>

          {/* Moon: the Sun-facing half is always lit */}
          {flat && <g transform={`translate(${mx} ${my})`}>
            <circle r={16} fill="#2a2b36" />
            <path d="M 0 -16 A 16 16 0 0 0 0 16 Z" fill="#eceadf" />
            <circle r={16} fill="none" stroke="rgba(255,255,255,0.3)" />
          </g>}
          <text x={mx} y={my - 28} fill="var(--color-star)" fontSize={15} textAnchor="middle">Moon</text>

          {/* View from Earth */}
          <g>
            <text x={530} y={42} fill="var(--color-dim)" fontSize={15} textAnchor="middle">Seen from Earth</text>
            {flat && <MoonDisc angle={angle} r={42} cx={530} cy={104} />}
          </g>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <div className="flex items-center justify-between">
              <Stat label="Moon's age" value={`Day ${age.toFixed(1)}`} hint={`of ${SYNODIC_MONTH} days`} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider label="Days since New Moon" value={age} min={0} max={SYNODIC_MONTH} step={0.1} onChange={(v) => { setPlaying(false); setAge(v) }} display={age.toFixed(1)} accent="#eceadf" />
            <div className="grid grid-cols-4 gap-1.5">
              {PHASES.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => { setPlaying(false); setAge(p.day) }}
                  className={`rounded-lg border px-1 py-1.5 text-xs leading-tight transition-[color,background-color,border-color,scale] duration-150 ease-snappy ${name === p.name ? 'border-star bg-space-700 text-star' : 'border-space-700 text-dim hover:text-star'}`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </Panel>
          <Callout color="#eceadf">
            {name} · {(lit * 100).toFixed(0)}% lit
          </Callout>
          <BasicOnly>
            <p className="text-dim">
              Notice: half of the Moon is <em>always</em> lit. The phase only depends on how much of that half faces us.
            </p>
          </BasicOnly>
          <Advanced title="Two kinds of month">
            <p>
              The Moon orbits Earth in <strong className="text-star">27.3 days</strong> (sidereal month), but phases repeat
              every <strong className="text-star">29.5 days</strong> (synodic month): Earth has moved along its orbit, so the
              Moon must go a bit further to line up with the Sun again.
            </p>
            <p className="mt-2">Lit fraction = (1 − cos θ) / 2, where θ is the Sun–Earth–Moon angle.</p>
            <p className="mt-2">The Moon is tidally locked: it spins once per orbit, so we always see the same face.</p>
          </Advanced>
        </>
      }
    />
  )
}
