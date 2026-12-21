import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced } from '../../components/LevelContent'
import { SpaceDefs, SunRays } from '../../components/SpaceDefs'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { mod } from '../../lib/svg'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const CX = 380
const CY = 190
const R = 120

const formatTime = (h: number) => {
  const total = Math.round(mod(h, 24) * 60) % (24 * 60)
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

function describe(hour: number) {
  const sunHeight = Math.cos(((hour - 12) / 24) * Math.PI * 2) // 1 at noon, -1 at midnight
  if (sunHeight > 0.12) return { label: 'Daytime: the Sun is up', color: 'var(--color-sun)' }
  if (sunHeight < -0.12) return { label: 'Night-time: you face away from the Sun', color: 'var(--color-earth)' }
  return hour < 12
    ? { label: 'Sunrise: turning into the light', color: '#fb923c' }
    : { label: 'Sunset: turning out of the light', color: '#fb923c' }
}

// Simple continent-like blobs so the spin is visible.
const LAND = [
  'M -60 -70 q 30 -20 55 5 q 10 25 -15 40 q -30 5 -40 -45 z',
  'M 30 20 q 35 -10 50 20 q -5 35 -40 30 q -20 -20 -10 -50 z',
  'M -80 30 q 20 -5 30 15 q -5 25 -30 20 q -10 -15 0 -35 z',
  'M 40 -80 q 25 5 30 30 q -20 10 -35 -5 z',
]

const VIEW = [0, 0, 600, 380] as const

export function DayNightSlide() {
  const [hour, setHour] = useState(9)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => setHour((h) => mod(h + dt * 2.5, 24)))

  const spin = (hour - 12) * 15 // degrees turned since noon
  const state = describe(hour)
  /** Your place on Earth's rim, at a distance from its centre. */
  const youAt = (d: number) => [CX - d * Math.cos((spin * Math.PI) / 180), CY + d * Math.sin((spin * Math.PI) / 180)] as const

  const items: Item[] = [
    { k: 'sun', x: -20, y: CY, r: 74, detail: 2 },
    // 78° E faces the Sun at noon, so "you" stand in India.
    { k: 'earth', x: CX, y: CY, r: R, turn: 180 - 78 + spin, pitch: 90, tilt: 0, sun: [-1, 0, 0], detail: 5 },
    { k: 'rod', from: youAt(R - 6), to: youAt(R + 18), r: 1.8, color: '#ffffff' },
    { k: 'ball', x: youAt(R + 24)[0], y: youAt(R + 24)[1], r: 10, color: '#ff5d73', glow: true },
  ]

  return (
    <DemoSlide
      fact="day-night"
      kicker="Earth, Moon & Sun · 1"
      title="Why do we have day and night?"
      lead={
        <>
          The Sun always lights one half of Earth. Earth spins once a day, carrying you from the lit half into the dark
          half and back again. We are looking down on the North Pole.
        </>
      }
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={62}
          className="w-full"
          label={`Earth seen from above the North Pole at ${formatTime(hour)}. ${state.label}.`}
          items={items}
          under={
            <>
              <SpaceDefs id="dn" />
              <circle cx={0} cy={CY} r={150} fill="url(#dn-glow)" />
            </>
          }
        >
          {(flat) => (<>
          {flat && <circle cx={-20} cy={CY} r={70} fill="var(--color-sun)" />}
          <text x={20} y={CY + 100} fill="var(--color-sun)" fontSize={16} fontWeight={600}>Sun</text>
          <SunRays x1={70} x2={240} ys={[80, 135, 190, 245, 300]} />

          {/* Earth, spinning */}
          {flat && <g transform={`rotate(${-spin} ${CX} ${CY})`}>
            <circle cx={CX} cy={CY} r={R} fill="#2a6fb0" />
            <g transform={`translate(${CX} ${CY})`} fill="#4f9d5a">
              {LAND.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            {/* You */}
            <g transform={`translate(${CX - R} ${CY})`}>
              <line x1={0} y1={0} x2={-22} y2={0} stroke="#fff" strokeWidth={3} />
              <circle cx={-26} cy={0} r={8} fill="#ff5d73" stroke="#fff" strokeWidth={2} />
            </g>
          </g>}
          {/* Night side (fixed: always away from the Sun) */}
          {flat && <path d={`M ${CX} ${CY - R} A ${R} ${R} 0 0 1 ${CX} ${CY + R} Z`} fill="rgba(3,5,20,0.72)" />}
          <line x1={CX} y1={CY - R - 14} x2={CX} y2={CY + R + 14} stroke="rgba(255,255,255,0.25)" strokeDasharray="4 6" />
          <circle cx={CX} cy={CY} r={5} fill="#fff" />
          <text x={CX - 80} y={CY - R - 22} fill="var(--color-sun)" fontSize={15} textAnchor="middle">Day side</text>
          <text x={CX + 80} y={CY - R - 22} fill="var(--color-earth)" fontSize={15} textAnchor="middle">Night side</text>
          {/* Spin direction */}
          <path d={`M ${CX + R + 30} ${CY + 60} A ${R + 30} ${R + 30} 0 0 0 ${CX + R + 30} ${CY - 60}`} fill="none" stroke="var(--color-dim)" strokeWidth={2} />
          <path d={`M ${CX + R + 22} ${CY - 52} L ${CX + R + 31} ${CY - 62} L ${CX + R + 40} ${CY - 50}`} fill="none" stroke="var(--color-dim)" strokeWidth={2} />
          <text x={CX + R + 20} y={CY + 90} fill="var(--color-dim)" fontSize={15} textAnchor="middle">spin</text>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <div className="flex items-center justify-between">
              <Stat label="Your local time" value={formatTime(hour)} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider
              label="Time of day"
              value={hour}
              min={0}
              max={24}
              step={0.25}
              onChange={(v) => {
                setPlaying(false)
                setHour(v)
              }}
              display={formatTime(hour)}
              accent="var(--color-sun)"
            />
          </Panel>
          <Callout color={state.color}>{state.label}</Callout>
          <Panel>
            <p className="text-dim">
              The red dot is you. Noon is when you face the Sun directly; midnight is when you face straight away from it.
              The Sun doesn't move around us: <em>we</em> turn.
            </p>
          </Panel>
          <Advanced title="Sidereal vs solar day">
            <p>
              Earth turns 360° in <strong className="text-star">23 h 56 min</strong> (a sidereal day). But Earth also moves
              about 1° along its <Term id="orbit">orbit</Term> each day, so it must turn ~361° for the Sun to return to the same
              place: the 24 h solar day.
            </p>
            <p className="mt-2">At the equator the ground moves at about 1,670 km/h; at latitude φ it is 1,670 × cos φ km/h.</p>
          </Advanced>
        </>
      }
    />
  )
}
