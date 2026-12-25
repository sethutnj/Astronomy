import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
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
const MONTHS_TA = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
const monthOf = (day: number) => {
  const m = Math.min(11, Math.floor(mod(day, 365) / 30.42))
  return bi(MONTHS[m], MONTHS_TA[m])
}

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
  const { lang, t } = useLang()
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
  const horizonPts = circle((a) => [north[0] * Math.cos(a), Math.sin(a), north[2] * Math.cos(a)])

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
      title={t('The celestial sphere', 'வானக் கோளம்')}
      lead={t("Imagine the sky as a giant ball around Earth with the stars painted on it. Earth's axis points to the celestial poles, Earth's equator extends to the celestial equator, and the Sun travels along a tilted path: the ecliptic. Drag to turn it.", 'வானத்தைப் பூமியைச் சுற்றிய ஒரு பெரிய பந்தாகக் கற்பனை செய்யுங்கள். பூமியின் அச்சு வான துருவங்களை நோக்கும்; நிலநடுக்கோடு வான நடுவரையாக நீளும்; சூரியன் சாய்ந்த பாதையில் (சூரியப் பாதை) நகரும். இழுத்துத் திருப்புங்கள்.')}
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={64}
          className="w-full rounded-2xl border border-space-700 bg-space-950/60"
          label={t('Celestial sphere with celestial equator, ecliptic and poles. Drag to rotate.', 'வான நடுவரை, சூரியப் பாதை, துருவங்கள் கொண்ட வானக் கோளம். இழுத்துத் திருப்புங்கள்.')}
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
                <Curve key={d} points={circle((a) => eq(a, deg(d)))} project={project} color="#3b4377" width={1} />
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

          <Curve points={circle((a) => eq(a, 0))} project={project} color="#38bdf8" width={3} />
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
          {horizon === 'on' && label(zenith, t('Zenith (overhead)', 'உச்சி (நேர் மேலே)'), '#4ade9b')}

          {BRIGHT.map((s) => {
            const p = project(eq((s.ra / 24) * Math.PI * 2, deg(s.dec)))
            return <circle key={s.name} cx={p.x} cy={p.y} r={Math.max(1.5, 3.6 - s.mag)} fill="#fff" opacity={p.front ? 0.95 : 0.25} />
          })}

          {(flat || !sun.front) && <circle cx={sun.x} cy={sun.y} r={13} fill="#ffb347" opacity={sun.front ? 1 : 0.4} stroke="#fff3c4" strokeWidth={2} />}
          {label([0, 0, 1.12], t('North celestial pole', 'வட வான துருவம்'), '#fff', -14)}
          {label([0, 0, -1.12], t('South celestial pole', 'தென் வான துருவம்'), '#fff', 28)}
          {label(eq(deg(150), 0), t('Celestial equator', 'வான நடுவரை'), '#38bdf8', 28)}
          {label(ecl(deg(225)), t('Ecliptic (Sun’s path)', 'சூரியப் பாதை'), '#fbbf24', 28)}
          {label(ecl(0), t('March equinox', 'மார்ச் சம இரவுப் புள்ளி'), '#fde68a', -16)}
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Slider label={t("Date (Sun's place on the ecliptic)", 'நாள் (பாதையில் சூரியனின் இடம்)')} value={day} min={0} max={364} onChange={setDay} display={t(...monthOf(day))} accent="#fbbf24" />
            <div className="grid grid-cols-2 gap-3">
              <Segmented label={t('Grid', 'கட்டக் கோடுகள்')} value={grid} onChange={setGrid} options={[{ value: 'on', label: t('On', 'காட்டு') }, { value: 'off', label: t('Off', 'மறை') }]} />
              <Segmented label={t('Your horizon', 'உங்கள் அடிவானம்')} value={horizon} onChange={setHorizon} options={[{ value: 'off', label: t('Off', 'மறை') }, { value: 'on', label: t('On', 'காட்டு') }]} />
            </div>
            {horizon === 'on' && <Slider label={t('Your latitude', 'உங்கள் அட்சரேகை')} value={lat} min={-80} max={80} onChange={setLat} display={`${Math.abs(lat)}° ${lat >= 0 ? t('N', 'வ') : t('S', 'தெ')}`} accent="#4ade9b" />}
            <div className="flex items-center justify-between">
              <span className="text-sm text-dim">{t('Spin the view', 'காட்சியைச் சுழற்று')}</span>
              <PlayButton playing={spin} onToggle={() => setSpin((s) => !s)} />
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t("Sun's declination", 'சூரியனின் நடுவரை விலக்கம்')} value={`${((sunDec * 180) / Math.PI).toFixed(1)}°`} hint={sunDec > 0 ? t('north of the equator', 'நடுவரைக்கு வடக்கே') : t('south of the equator', 'நடுவரைக்குத் தெற்கே')} />
            <Stat label={t('Tilt between circles', 'வட்டங்களுக்கு இடையே சாய்வு')} value="23.4°" hint={t("= Earth's axial tilt", '= பூமியின் அச்சுச் சாய்வு')} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t('The yellow and blue circles cross at two points: the equinoxes in March and September, when day and night are equal everywhere.', 'மஞ்சள், நீல வட்டங்கள் இரு இடங்களில் வெட்டுகின்றன: மார்ச், செப்டம்பர் சம இரவு நாட்கள். அப்போது எங்கும் பகலும் இரவும் ஏறக்குறைய சமம்.')}</p>
          </BasicOnly>
          <Advanced title={t('Sky coordinates', 'வானில் இடம் குறிக்கும் முறை')}>
            <p>
              {lang === 'ta' ? <><strong className="text-star">நடுவரை விலக்கம்</strong> வானின் அட்சரேகை போன்றது (−90° முதல் +90° வரை). <strong className="text-star">வல ஏற்றம்</strong> தீர்க்கரேகை போன்றது; மார்ச் சம இரவுப் புள்ளி ♈-இலிருந்து கிழக்கே மணிகளில் (0–24) அளக்கப்படுகிறது.</> : <><strong className="text-star">Declination</strong> is like latitude on the sky (−90° to +90°). <strong className="text-star">Right ascension</strong> is like longitude, measured in hours (0–24 h) eastward from the March equinox point ♈.</>}
            </p>
            <p className="mt-2">{t('Turn on the horizon: you can see everything on the zenith side of the green circle. Its tilt depends on your latitude, which is why different places see different stars.', 'அடிவானத்தைக் காட்டுங்கள்: பச்சை வட்டத்தின் உச்சிப் பக்கம் உள்ள அனைத்தும் உங்களுக்குத் தெரியும். அதன் சாய்வு உங்கள் அட்சரேகையைச் சார்ந்தது; எனவேதான் வெவ்வேறு இடங்களில் வெவ்வேறு விண்மீன்கள் தெரிகின்றன.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
