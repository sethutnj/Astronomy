import { useRef, useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { deg, mod } from '../../lib/svg'
import { CONSTELLATIONS, POLARIS } from './catalog'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

type V3 = [number, number, number]
const CX = 300
const CY = 250
const R = 200
const OBLIQUITY = deg(23.44)

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const monthOf = (day: number) => MONTHS[Math.min(11, Math.floor(mod(day, 365) / 30.42))]

/** Unit vector for right ascension (radians) and declination (radians); z points to the north celestial pole. */
const eq = (ra: number, dec: number): V3 => [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)]
/** Point on the ecliptic at ecliptic longitude `lon` (radians). */
const ecl = (lon: number): V3 => [Math.cos(lon), Math.cos(OBLIQUITY) * Math.sin(lon), Math.sin(OBLIQUITY) * Math.sin(lon)]

function makeView(yaw: number, pitch: number) {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  return ([x, y, z]: V3) => {
    const x1 = x * cy - y * sy
    const y1 = x * sy + y * cy
    const y2 = y1 * cp - z * sp
    const z2 = y1 * sp + z * cp
    return { x: CX + R * x1, y: CY - R * z2, front: y2 < 0 }
  }
}

type Project = ReturnType<typeof makeView>

/** A great/small circle drawn as front (solid) and back (dashed) segments. */
function Curve({ points, project, color, width = 2, closed = true }: { points: V3[]; project: Project; color: string; width?: number; closed?: boolean }) {
  const pts = points.map(project)
  if (closed) pts.push(pts[0])
  const segs: { front: boolean; d: string }[] = []
  pts.forEach((p, i) => {
    const prev = segs[segs.length - 1]
    if (!prev || prev.front !== p.front) {
      const start = i > 0 ? pts[i - 1] : p
      segs.push({ front: p.front, d: `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} L ${p.x.toFixed(1)} ${p.y.toFixed(1)}` })
    } else prev.d += ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  })
  return (
    <g fill="none" stroke={color} strokeWidth={width}>
      {segs.map((s, i) => (
        <path key={i} d={s.d} strokeOpacity={s.front ? 0.95 : 0.25} strokeDasharray={s.front ? undefined : '4 6'} />
      ))}
    </g>
  )
}

const circle = (fn: (t: number) => V3, n = 96) => Array.from({ length: n }, (_, i) => fn((i / n) * Math.PI * 2))

const BRIGHT = [POLARIS, ...CONSTELLATIONS.flatMap((c) => c.stars.filter((s) => s.mag < 2.5))]

const VIEW = [0, 0, 600, 500] as const

export function CelestialSphereSlide() {
  const [yaw, setYaw] = useState(deg(55))
  const [pitch, setPitch] = useState(deg(22))
  const [spin, setSpin] = useState(false)
  const [day, setDay] = useState(171)
  const [grid, setGrid] = useState<'on' | 'off'>('on')
  const [horizon, setHorizon] = useState<'on' | 'off'>('off')
  const [lat, setLat] = useState(28)
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null)
  usePlayLoop(spin, (dt) => setYaw((y) => y + dt * 0.4))

  const project = makeView(yaw, pitch)
  const sunLon = ((day - 79) / 365) * Math.PI * 2
  const sun = project(ecl(sunLon))
  const sunDec = Math.asin(Math.sin(OBLIQUITY) * Math.sin(sunLon))

  const phi = deg(lat)
  const zenith: V3 = [Math.cos(phi), 0, Math.sin(phi)]
  const north: V3 = [-Math.sin(phi), 0, Math.cos(phi)]
  const horizonPts = circle((t) => [north[0] * Math.cos(t), Math.sin(t), north[2] * Math.cos(t)])

  const label = (v: V3, text: string, color: string, dy = -10) => {
    const p = project(v)
    return (
      <text x={p.x} y={p.y + dy} fill={color} fontSize={19} fontWeight={600} textAnchor="middle" opacity={p.front ? 1 : 0.45}>
        {text}
      </text>
    )
  }

  const items: Item[] = [
    { k: 'earth', x: CX, y: CY, r: 30, turn: (yaw * 180) / Math.PI, pitch: (pitch * 180) / Math.PI, tilt: 0 },
    ...(sun.front ? [{ k: 'sun', x: sun.x, y: sun.y, r: 19, z: 20 } as const] : []),
  ]

  return (
    <DemoSlide
      fact="celestial-sphere"
      kicker="The Night Sky · 2"
      title="The celestial sphere"
      lead="Imagine the sky as a giant ball around Earth with the stars painted on it. Earth's axis points to the celestial poles, Earth's equator extends to the celestial equator, and the Sun travels along a tilted path: the ecliptic. Drag to turn it."
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={64}
          className="w-full rounded-2xl border border-space-700 bg-space-950/60"
          label="Celestial sphere with celestial equator, ecliptic and poles. Drag to rotate."
          items={items}
          under={
            <>
          <defs>
            <radialGradient id="cs-ball" cx="40%" cy="35%">
              <stop offset="0%" stopColor="rgba(80,100,200,0.25)" />
              <stop offset="100%" stopColor="rgba(20,24,52,0.15)" />
            </radialGradient>
          </defs>
          <circle cx={CX} cy={CY} r={R} fill="url(#cs-ball)" stroke="var(--color-space-600)" />

          {grid === 'on' && (
            <>
              {[-60, -30, 30, 60].map((d) => (
                <Curve key={d} points={circle((t) => eq(t, deg(d)))} project={project} color="#3b4377" width={1} />
              ))}
              {Array.from({ length: 12 }, (_, i) => (
                <Curve key={i} points={Array.from({ length: 49 }, (_, j) => eq((i / 12) * Math.PI * 2, deg(-90 + (j / 48) * 180)))} project={project} color="#3b4377" width={1} closed={false} />
              ))}
            </>
          )}

          {horizon === 'on' && (
            <>
              <path d={horizonPts.map(project).map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ') + ' Z'} fill="rgba(74,222,155,0.12)" />
              <Curve points={horizonPts} project={project} color="#4ade9b" width={2.5} />
            </>
          )}

          <Curve points={circle((t) => eq(t, 0))} project={project} color="#38bdf8" width={3} />
          <Curve points={circle(ecl)} project={project} color="#fbbf24" width={3} />

          {(() => {
            const n = project([0, 0, 1.12])
            const s = project([0, 0, -1.12])
            return <line x1={s.x} y1={s.y} x2={n.x} y2={n.y} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} strokeDasharray="6 5" />
          })()}
            </>
          }
          svgProps={{
            className: 'cursor-grab touch-none active:cursor-grabbing',
            onPointerDown: (e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              drag.current = { x: e.clientX, y: e.clientY, yaw, pitch }
            },
            onPointerMove: (e) => {
              const d = drag.current
              if (!d) return
              setYaw(d.yaw + (e.clientX - d.x) * 0.01)
              setPitch(Math.max(-1.4, Math.min(1.4, d.pitch + (e.clientY - d.y) * 0.01)))
            },
            onPointerUp: () => (drag.current = null),
          }}
        >
          {(flat) => (<>
          {flat && <circle cx={CX} cy={CY} r={22} fill="#2a6fb0" stroke="#6ec3ff" />}
          {horizon === 'on' && label(zenith, 'Zenith (overhead)', '#4ade9b')}

          {BRIGHT.map((s) => {
            const p = project(eq((s.ra / 24) * Math.PI * 2, deg(s.dec)))
            return <circle key={s.name} cx={p.x} cy={p.y} r={Math.max(1.5, 3.6 - s.mag)} fill="#fff" opacity={p.front ? 0.95 : 0.25} />
          })}

          {(flat || !sun.front) && <circle cx={sun.x} cy={sun.y} r={13} fill="#ffb347" opacity={sun.front ? 1 : 0.4} stroke="#fff3c4" strokeWidth={2} />}
          {label([0, 0, 1.12], 'North celestial pole', '#fff', -14)}
          {label([0, 0, -1.12], 'South celestial pole', '#fff', 28)}
          {label(eq(deg(150), 0), 'Celestial equator', '#38bdf8', 28)}
          {label(ecl(deg(225)), 'Ecliptic (Sun’s path)', '#fbbf24', 28)}
          {label(ecl(0), 'March equinox', '#fde68a', -16)}
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Slider label="Date (Sun's place on the ecliptic)" value={day} min={0} max={364} onChange={setDay} display={monthOf(day)} accent="#fbbf24" />
            <div className="grid grid-cols-2 gap-3">
              <Segmented label="Grid" value={grid} onChange={setGrid} options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} />
              <Segmented label="Your horizon" value={horizon} onChange={setHorizon} options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} />
            </div>
            {horizon === 'on' && <Slider label="Your latitude" value={lat} min={-80} max={80} onChange={setLat} display={`${Math.abs(lat)}° ${lat >= 0 ? 'N' : 'S'}`} accent="#4ade9b" />}
            <div className="flex items-center justify-between">
              <span className="text-sm text-dim">Spin the view</span>
              <PlayButton playing={spin} onToggle={() => setSpin((s) => !s)} />
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Sun's declination" value={`${((sunDec * 180) / Math.PI).toFixed(1)}°`} hint={sunDec > 0 ? 'north of the equator' : 'south of the equator'} />
            <Stat label="Tilt between circles" value="23.4°" hint="= Earth's axial tilt" />
          </Panel>
          <BasicOnly>
            <p className="text-dim">The yellow and blue circles cross at two points: the equinoxes in March and September, when day and night are equal everywhere.</p>
          </BasicOnly>
          <Advanced title="Sky coordinates">
            <p>
              <strong className="text-star">Declination</strong> is like latitude on the sky (−90° to +90°). <strong className="text-star">Right ascension</strong> is like longitude, measured in hours (0–24 h) eastward from the March equinox point ♈.
            </p>
            <p className="mt-2">Turn on the horizon: you can see everything on the zenith side of the green circle. Its tilt depends on your latitude, which is why different places see different stars.</p>
          </Advanced>
        </>
      }
    />
  )
}
