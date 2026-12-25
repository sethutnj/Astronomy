import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { More } from '../../components/More'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const GM = 3.986e14
const R = 6.371e6
const CX = 320
const CY = 190
const ORBIT_PX = 170
const SECONDS_PER_ORBIT_ON_SCREEN = 8

type Preset = 'iss' | 'gps' | 'geo'
const PRESETS: Record<Preset, { km: number; label: Bi }> = {
  iss: { km: 400, label: bi('ISS (400 km)', 'ISS (400 கி.மீ)') },
  gps: { km: 20_200, label: bi('GPS (20,200 km)', 'GPS (20,200 கி.மீ)') },
  geo: { km: 35_786, label: bi('Geostationary', 'புவிநிலை') },
}

const LIFE = [
  { title: bi('Sleeping', 'உறக்கம்'), text: bi('Astronauts sleep in sleeping bags tied to the wall, so they don’t drift around.', 'விண்வெளி வீரர்கள் மிதந்து செல்லாமல் இருக்க, சுவரில் கட்டிய உறக்கப்பைகளில் தூங்குகிறார்கள்.') },
  { title: bi('Water', 'நீர்'), text: bi('About 98% of water, including sweat and urine, is cleaned and reused.', 'வியர்வை, சிறுநீர் உட்பட சுமார் 98% நீர் சுத்திகரிக்கப்பட்டு மீண்டும் பயன்படுகிறது.') },
  { title: bi('Exercise', 'உடற்பயிற்சி'), text: bi('Two hours a day on a treadmill and weights, or muscles and bones weaken.', 'தினமும் இரண்டு மணி நேரப் பயிற்சி; இல்லையெனில் தசைகளும் எலும்புகளும் பலவீனமாகும்.') },
  { title: bi('Food', 'உணவு'), text: bi('No crumbs allowed: tortillas instead of bread, and drinks sipped from pouches.', 'துகள்கள் சிதறக்கூடாது: ரொட்டிக்குப் பதில் சப்பாத்தி போன்ற டார்ட்டியா; பானங்களைப் பைகளிலிருந்து உறிஞ்சுகிறார்கள்.') },
]

function fmtPeriod(s: number) {
  const h = Math.floor(s / 3600)
  const m = Math.round((s % 3600) / 60)
  return h ? bi(`${h} h ${m} min`, `${h} மணி ${m} நிமி`) : bi(`${m} min`, `${m} நிமிடம்`)
}

const VIEW = [0, 0, 640, 380] as const

export function ISSSlide() {
  const { lang, t } = useLang()
  const [logH, setLogH] = useState(Math.log10(400))
  const [sim, setSim] = useState({ theta: Math.PI, minutes: 0, sunrises: 0 })
  const [playing, setPlaying] = useState(true)

  const h = 10 ** logH * 1000
  const r = R + h
  const v = Math.sqrt(GM / r)
  const T = (2 * Math.PI * r) / v
  const g = (R / r) ** 2
  const earthPx = (ORBIT_PX * R) / r
  const inShadow = (th: number) => Math.cos(th) > 0 && Math.abs(Math.sin(th) * ORBIT_PX) < earthPx

  usePlayLoop(playing, (dt) => {
    const dTheta = (dt / SECONDS_PER_ORBIT_ON_SCREEN) * 2 * Math.PI
    const theta = sim.theta + dTheta
    const sunrise = inShadow(sim.theta) && !inShadow(theta)
    setSim({ theta, minutes: sim.minutes + (dt / SECONDS_PER_ORBIT_ON_SCREEN) * (T / 60), sunrises: sim.sunrises + (sunrise ? 1 : 0) })
  })

  const setAltitude = (lh: number) => {
    setLogH(lh)
    setSim((s) => ({ ...s, minutes: 0, sunrises: 0 }))
  }
  const preset = (Object.keys(PRESETS) as Preset[]).find((k) => Math.abs(Math.log10(PRESETS[k].km) - logH) < 0.005)
  // Screen y grows downward, so subtract sin to orbit anticlockwise.
  const sx = CX + ORBIT_PX * Math.cos(sim.theta)
  const sy = CY - ORBIT_PX * Math.sin(sim.theta)
  const dark = inShadow(sim.theta)

  const items: Item[] = [
    // From above the North Pole, turning once in 23 h 56 min like the real Earth.
    { k: 'earth', x: CX, y: CY, r: earthPx, pitch: 90, tilt: 0, turn: (sim.minutes / 1436) * 360, sun: [-1, 0, 0], detail: 5 },
    { k: 'station', x: sx, y: sy, r: 17, angle: sim.theta, dim: dark },
  ]

  return (
    <DemoSlide
      kicker="Space exploration · 3"
      title={t('Living in orbit', 'சுற்றுப்பாதையில் வாழ்க்கை')}
      lead={<>{lang === 'ta' ? <>பன்னாட்டு விண்வெளி நிலையம் சுமார் 400 கி.மீ உயரத்தில் பூமியைச் சுற்றுகிறது; இது டெல்லி–மும்பை தூரத்தை விடக் குறைவு. வீரர்கள் மிதப்பது ஈர்ப்பு இல்லாததால் அல்ல; அவர்கள் எப்போதும் பூமியைச் சுற்றி விழுந்துகொண்டே இருப்பதால்: அதுவே <Term id="orbit">சுற்றுப்பாதை</Term>.</> : <>The International Space Station circles Earth about 400 km up, which is closer than Delhi is to Mumbai. Astronauts float not because gravity is gone, but because they are always falling around Earth: <Term id="orbit">orbiting</Term>.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D
            viewBox={VIEW}
            className="w-full"
            label={t(`Satellite at ${Math.round(h / 1000)} km, orbit every ${fmtPeriod(T)[0]}`, `${Math.round(h / 1000)} கி.மீ உயரத்தில் துணைக்கோள்; ஒரு சுற்று ${fmtPeriod(T)[1]}`)}
            items={items}
            under={
              <>
                {/* Earth's shadow */}
                <rect x={CX} y={CY - earthPx} width={340} height={earthPx * 2} fill="#000" opacity={0.45} />
                <circle cx={CX} cy={CY} r={ORBIT_PX} fill="none" stroke="var(--color-space-600)" strokeDasharray="4 5" />
              </>
            }
          >
            {(flat) => (<>
            {/* Sunlight from the left */}
            {[60, 120, 190, 260, 320].map((y) => <line key={y} x1={0} y1={y} x2={40} y2={y} stroke="#fbbf24" strokeWidth={2} opacity={0.6} />)}
            <text x={8} y={30} fill="#fbbf24" fontSize={20}>{t('Sunlight →', 'சூரிய ஒளி →')}</text>
            {flat && <circle cx={CX} cy={CY} r={earthPx} fill="#1d4ed8" />}
            {flat && <g transform={`translate(${sx} ${sy}) rotate(${(-sim.theta * 180) / Math.PI})`} opacity={dark ? 0.55 : 1}>
              <rect x={-14} y={-3} width={28} height={6} fill={dark ? '#64748b' : '#fbbf24'} />
              <rect x={-3} y={-9} width={6} height={18} fill="#e5e7eb" />
            </g>}
            <text x={630} y={370} fill="var(--color-dim)" fontSize={20} textAnchor="end">{t('orbit to scale · time sped up', 'பாதை உண்மை அளவில் · வேகமான நேரம்')}</text>
            </>)}
          </Stage3D>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Segmented<Preset | 'custom'> label={t('Orbit', 'சுற்றுப்பாதை')} value={preset ?? 'custom'} onChange={(k) => k !== 'custom' && setAltitude(Math.log10(PRESETS[k].km))} options={(Object.keys(PRESETS) as Preset[]).map((k) => ({ value: k, label: t(...PRESETS[k].label) }))} />
            <Slider label={t('Height above Earth', 'பூமிக்கு மேல் உயரம்')} value={logH} min={Math.log10(200)} max={Math.log10(36_000)} step={0.005} onChange={setAltitude} display={t(`${Math.round(h / 1000).toLocaleString()} km`, `${Math.round(h / 1000).toLocaleString()} கி.மீ`)} accent="#60a5fa" />
            <div className="grid grid-cols-2 gap-3">
              <Stat label={t('Speed', 'வேகம்')} value={t(`${(v / 1000).toFixed(2)} km/s`, `${(v / 1000).toFixed(2)} கி.மீ/வி`)} hint={t(`${Math.round((v * 3.6) / 1000).toLocaleString()} thousand km/h`, `மணிக்கு ${Math.round((v * 3.6) / 1000).toLocaleString()} ஆயிரம் கி.மீ`)} />
              <Stat label={t('One orbit', 'ஒரு சுற்று')} value={t(...fmtPeriod(T))} />
              <Stat label={t('Sunrises per day', 'ஒரு நாளில் சூரிய உதயம்')} value={(86400 / T).toFixed(1)} />
              <Stat label={t('Gravity there', 'அங்கே ஈர்ப்பு')} value={`${Math.round(g * 100)}%`} hint={t('of what you feel', 'நீங்கள் உணர்வதில்')} />
            </div>
            <div className="flex items-center justify-between text-sm text-dim">
              <span>{t('Elapsed:', 'கடந்தது:')} {t(...fmtPeriod(sim.minutes * 60))} · {t('sunrises seen:', 'கண்ட உதயங்கள்:')} <span className="text-star">{sim.sunrises}</span></span>
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
          </Panel>
          <Callout color="#60a5fa">{preset === 'geo' ? t('One orbit = one day: it hovers over the same spot', 'ஒரு சுற்று = ஒரு நாள்: ஒரே இடத்தின் மேல் நிற்கும்') : t(`${Math.round(g * 100)}% of gravity, yet weightless: free fall!`, `${Math.round(g * 100)}% ஈர்ப்பு இருந்தும் எடையின்மை: தடையற்ற வீழ்ச்சி!`)}</Callout>
          <BasicOnly>
            <More title={t('How astronauts live: sleep, water, exercise and food', 'வீரர்களின் வாழ்க்கை: உறக்கம், நீர், பயிற்சி, உணவு')}>
              <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {LIFE.map((l) => (
                  <div key={l.title[0]}><dt className="font-semibold">{t(...l.title)}</dt><dd className="text-dim">{t(...l.text)}</dd></div>
                ))}
              </dl>
            </More>
          </BasicOnly>
          <Advanced title={t('Orbital speed', 'சுற்றுப்பாதை வேகம்')}>
            <p>{lang === 'ta' ? <>ஈர்ப்பே மையநோக்கு விசையைத் தருகிறது: <span className="font-mono text-star">v = √(GM/r)</span>, <span className="font-mono text-star">T = 2π√(r³/GM)</span> (கெப்ளரின் மூன்றாம் விதி). உயரமான பாதைகளில் வேகம் குறைவு. 35,786 கி.மீ-இல் T ஒரு விண்மீன் நாளுக்குச் சமம் (23 மணி 56 நிமிடம்); எனவே புவிநிலைத் துணைக்கோள்கள் (டிவி, வானிலை, INSAT/GSAT) வானில் ஒரே இடத்தில் நிற்கின்றன.</> : <>Gravity provides the centripetal force: <span className="font-mono text-star">v = √(GM/r)</span> and <span className="font-mono text-star">T = 2π√(r³/GM)</span> (Kepler’s third law). Higher orbits are slower. At 35,786 km T equals one sidereal day (23 h 56 min), so geostationary satellites (TV, weather, INSAT/GSAT) stay fixed in the sky.</>}</p>
          </Advanced>
        </>
      }
    />
  )
}
