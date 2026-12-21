import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { SpaceDefs } from '../../components/SpaceDefs'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { deg, mod } from '../../lib/svg'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTH_START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]

const dateLabel = (day: number) => {
  const d = Math.floor(mod(day, 365))
  const m = MONTH_START.findLastIndex((s) => s <= d)
  return `${d - MONTH_START[m] + 1} ${MONTHS[m]}`
}

/** Sun's declination (degrees) on a given day of the year for a given axial tilt. */
const declination = (day: number, tilt: number) => -tilt * Math.cos(((day + 10) / 365) * Math.PI * 2)

/** Hours of daylight at latitude `lat` when the Sun's declination is `dec` (degrees). */
function dayLength(lat: number, dec: number) {
  const x = -Math.tan(deg(lat)) * Math.tan(deg(dec))
  if (x <= -1) return 24
  if (x >= 1) return 0
  return ((2 * Math.acos(x) * 180) / Math.PI) / 15
}

function seasonName(day: number, lat: number) {
  // Astronomical seasons for the northern hemisphere, flipped for the southern.
  const d = mod(day, 365)
  const north = d < 79 || d >= 355 ? 'Winter' : d < 171 ? 'Spring' : d < 265 ? 'Summer' : 'Autumn'
  if (lat >= 0) return north
  return { Winter: 'Summer', Summer: 'Winter', Spring: 'Autumn', Autumn: 'Spring' }[north]
}

const fmtHours = (h: number) => `${Math.floor(h)} h ${String(Math.round((h % 1) * 60)).padStart(2, '0')} min`

// Orbit view
const OX = 175
const OY = 200
const ORX = 120
const ORY = 62
// Close-up view
const EX = 470
const EY = 200
const ER = 105

const VIEW = [0, 0, 620, 406] as const

export function SeasonsSlide() {
  const [day, setDay] = useState(171)
  const [tilt, setTilt] = useState(23.4)
  const [lat, setLat] = useState(20)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => setDay((d) => mod(d + dt * 40, 365)))

  const dec = declination(day, tilt)
  const hours = dayLength(lat, dec)
  const noonAlt = 90 - Math.abs(lat - dec)
  const season = seasonName(day, lat)

  // Earth's place on its orbit: June solstice on the right, where the north pole leans toward the Sun.
  const a = ((day - 171) / 365) * Math.PI * 2
  const px = OX + ORX * Math.cos(a)
  const py = OY - ORY * Math.sin(a)

  // Close-up: axis leans toward the Sun (left) by the declination.
  const ax = -Math.sin(deg(dec))
  const ay = -Math.cos(deg(dec))
  const latY = Math.sin(deg(lat)) * ER
  const latHalf = Math.cos(deg(lat)) * ER
  // Latitude line endpoints (perpendicular to the axis, offset along it).
  const lc = { x: EX + ax * latY, y: EY + ay * latY }
  const perp = { x: -ay, y: ax }
  const l1 = { x: lc.x - perp.x * latHalf, y: lc.y - perp.y * latHalf }
  const l2 = { x: lc.x + perp.x * latHalf, y: lc.y + perp.y * latHalf }
  const eq1 = { x: EX - perp.x * ER, y: EY - perp.y * ER }
  const eq2 = { x: EX + perp.x * ER, y: EY + perp.y * ER }
  // Noon observer: the end of the latitude line nearest the Sun.
  const noon = l1.x < l2.x ? l1 : l2

  const [sinT, cosT] = [Math.sin(deg(tilt)), Math.cos(deg(tilt))]

  const result =
    hours >= 24 ? 'The Sun never sets: polar day!' : hours <= 0 ? 'The Sun never rises: polar night!' : `${fmtHours(hours)} of daylight`

  const items: Item[] = [
    { k: 'sun', x: OX, y: OY, r: 27 },
    { k: 'rod', from: [px + 25 * sinT, py + 25 * cosT], to: [px - 25 * sinT, py - 25 * cosT], r: 1.4, color: '#ffffff' },
    // The orbit is seen at a slant, so sunlight reaches the small Earth from in front or behind too.
    { k: 'earth', x: px, y: py, r: 15, tilt, pitch: 0, sun: [-Math.cos(a), -0.52 * Math.sin(a), 0.86 * Math.sin(a)], night: 0.12 },
    { k: 'rod', from: [EX - ax * (ER + 28), EY - ay * (ER + 28)], to: [EX + ax * (ER + 28), EY + ay * (ER + 28)], r: 2.2, color: '#ffffff' },
    { k: 'earth', x: EX, y: EY, r: ER, tilt: dec, pitch: 0, sun: [-1, 0, 0], detail: 5 },
  ]

  return (
    <DemoSlide
      kicker="Earth, Moon & Sun · 2"
      title="What causes the seasons?"
      lead="Not our distance from the Sun! Earth's axis is tilted by 23.4°. As Earth orbits, first one hemisphere then the other leans toward the Sun, getting higher sunshine and longer days."
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={60}
          className="w-full"
          label={`Earth on ${dateLabel(day)}. ${season} at latitude ${lat}°. ${result}.`}
          items={items}
          under={
            <>
              <SpaceDefs id="ss" />
              <ellipse cx={OX} cy={OY} rx={ORX} ry={ORY} fill="none" stroke="var(--color-space-600)" strokeDasharray="5 6" />
              <circle cx={OX} cy={OY} r={56} fill="url(#ss-glow)" />
            </>
          }
        >
          {(flat) => (<>
          {/* Orbit view */}
          <text x={OX} y={40} fill="var(--color-dim)" fontSize={17} textAnchor="middle">Earth's orbit</text>
          {flat && <circle cx={OX} cy={OY} r={22} fill="var(--color-sun)" />}
          {[
            ['Jun', 171],
            ['Sep', 265],
            ['Dec', 355],
            ['Mar', 79],
          ].map(([label, d]) => {
            const t = ((Number(d) - 171) / 365) * Math.PI * 2
            return (
              <text key={label} x={OX + (ORX + 36) * Math.cos(t)} y={OY - (ORY + 22) * Math.sin(t) + 5} fill="var(--color-dim)" fontSize={17} textAnchor="middle">
                {label}
              </text>
            )
          })}
          {flat && <g transform={`translate(${px} ${py})`}>
            <line x1={18 * Math.sin(deg(tilt))} y1={18 * Math.cos(deg(tilt))} x2={-18 * Math.sin(deg(tilt))} y2={-18 * Math.cos(deg(tilt))} stroke="#fff" strokeWidth={2} />
            <circle r={10} fill="var(--color-earth)" />
          </g>}
          <text x={OX} y={OY + ORY + 60} fill="var(--color-dim)" fontSize={17} textAnchor="middle">
            The axis always points
          </text>
          <text x={OX} y={OY + ORY + 81} fill="var(--color-dim)" fontSize={17} textAnchor="middle">
            the same way in space
          </text>

          {/* Close-up */}
          <text x={EX} y={40} fill="var(--color-dim)" fontSize={17} textAnchor="middle">Close-up: sunlight from the left</text>
          {[110, 155, 200, 245, 290].map((y) => (
            <line key={y} x1={320} y1={y} x2={355} y2={y} stroke="rgba(255,200,100,0.5)" strokeWidth={2} strokeDasharray="5 5" />
          ))}
          {flat && <circle cx={EX} cy={EY} r={ER} fill="#2a6fb0" />}
          {flat && <path d={`M ${EX} ${EY - ER} A ${ER} ${ER} 0 0 1 ${EX} ${EY + ER} Z`} fill="rgba(3,5,20,0.7)" />}
          <line x1={eq1.x} y1={eq1.y} x2={eq2.x} y2={eq2.y} stroke="rgba(255,255,255,0.35)" strokeDasharray="4 5" />
          <line x1={l1.x} y1={l1.y} x2={l2.x} y2={l2.y} stroke="#ff5d73" strokeWidth={3} />
          <circle cx={noon.x} cy={noon.y} r={6} fill="#ff5d73" stroke="#fff" strokeWidth={2} />
          {flat && <line x1={EX - ax * (ER + 28)} y1={EY - ay * (ER + 28)} x2={EX + ax * (ER + 28)} y2={EY + ay * (ER + 28)} stroke="#fff" strokeWidth={2.5} />}
          <text x={EX + ax * (ER + 42)} y={EY + ay * (ER + 42) + 5} fill="#fff" fontSize={17} textAnchor="middle">N</text>
          <text x={EX} y={EY + ER + 50} fill="#ff8a9b" fontSize={17} textAnchor="middle">
            Red line: latitude {Math.abs(lat)}°{lat >= 0 ? 'N' : 'S'}
          </text>
          <text x={EX} y={EY + ER + 74} fill="var(--color-dim)" fontSize={17} textAnchor="middle">
            Its sunlit part ≈ the share
          </text>
          <text x={EX} y={EY + ER + 95} fill="var(--color-dim)" fontSize={17} textAnchor="middle">
            of the day in daylight
          </text>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <div className="flex items-center justify-between">
              <Stat label="Date" value={dateLabel(day)} hint={`${season} at ${Math.abs(lat)}°${lat >= 0 ? 'N' : 'S'}`} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider label="Day of the year" value={Math.round(day)} min={0} max={364} onChange={(v) => { setPlaying(false); setDay(v) }} display={dateLabel(day)} accent="var(--color-earth)" />
            <Slider label="Your latitude" value={lat} min={-80} max={80} onChange={setLat} display={`${Math.abs(lat)}° ${lat >= 0 ? 'N' : 'S'}`} accent="#ff5d73" />
            <Slider label="Axial tilt" value={tilt} min={0} max={45} step={0.1} onChange={setTilt} display={`${tilt.toFixed(1)}°`} />
          </Panel>
          <Callout color={hours >= 12 ? 'var(--color-sun)' : 'var(--color-earth)'}>{result}</Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Noon Sun height" value={noonAlt > 0 ? `${noonAlt.toFixed(0)}°` : 'Below horizon'} hint="above the horizon" />
            <Stat label="Sun overhead at" value={`${Math.abs(dec).toFixed(1)}° ${dec >= 0 ? 'N' : 'S'}`} hint="latitude" />
          </Panel>
          <BasicOnly>
            <p className="text-dim">Try it: set the tilt to 0°. What happens to the seasons?</p>
          </BasicOnly>
          <Advanced title="The maths">
            <p>Sun's declination: δ ≈ −ε · cos(2π(d + 10)/365), with tilt ε = 23.44°.</p>
            <p className="mt-2">Noon altitude = 90° − |φ − δ|. Day length: cos H₀ = −tan φ · tan δ, hours = 2H₀ / 15°.</p>
            <p className="mt-2">Earth is actually <em>closest</em> to the Sun in early January (perihelion), during northern winter.</p>
          </Advanced>
        </>
      }
    />
  )
}

