import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { length, taBig } from '../../lib/format'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const W = 640
const H = 400
const VIEW = [0, 0, W, H] as const
const C = 2.998e8
const YEAR = 3.156e7
const Z_MIN = 0.55
const Z_MAX = 27.4

type Kind = 'person' | 'mountain' | 'dome' | 'body' | 'region' | 'galaxy'
/** `beside`: drawn next to that object for a size comparison, rather than centred. */
type Obj = { name: Bi; size: number; kind: Kind; color: string; fact: Bi; beside?: string }

/** Sizes are diameters (or heights) in metres. */
const OBJECTS: Obj[] = [
  { name: bi('You', 'நீங்கள்'), size: 1.7, kind: 'person', color: '#fbbf24', fact: bi('About 1.7 m tall. Every step on this slide makes the view 10 times wider.', 'சுமார் 1.7 மீ உயரம். இந்த ஸ்லைடில் ஒவ்வொரு படியும் காட்சியை 10 மடங்கு அகலமாக்கும்.') },
  { name: bi('Taj Mahal', 'தாஜ் மஹால்'), size: 73, kind: 'dome', color: '#e5e7eb', fact: bi('About 73 m tall: roughly 40 people standing on each other.', 'சுமார் 73 மீ உயரம்: ஏறக்குறைய 40 பேர் ஒருவர் மேல் ஒருவர் நிற்பது போல.') },
  { name: bi('Mount Everest', 'எவரெஸ்ட் சிகரம்'), size: 8849, kind: 'mountain', color: '#94a3b8', fact: bi('The highest mountain: 8.8 km above sea level. Planes fly just above it.', 'மிக உயர்ந்த மலை: கடல் மட்டத்திலிருந்து 8.8 கி.மீ. விமானங்கள் அதற்குச் சற்று மேலே பறக்கின்றன.') },
  { name: bi('Moon', 'நிலா'), size: 3.474e6, kind: 'body', color: '#d1d5db', fact: bi('The Moon is about a quarter the width of Earth: roughly the width of Australia. (Here it is drawn beside Earth; really it is 30 Earth-widths away.)', 'நிலாவின் அகலம் பூமியில் சுமார் கால் பங்கு: ஏறக்குறைய ஆஸ்திரேலியாவின் அகலம். (இங்கே பூமியின் அருகில் வரைந்துள்ளோம்; உண்மையில் 30 பூமி அகலத் தொலைவில் உள்ளது.)'), beside: 'Earth' },
  { name: bi('Earth', 'பூமி'), size: 1.274e7, kind: 'body', color: '#3b82f6', fact: bi('Earth is 12,742 km across. Light could go around it 7 times in one second.', 'பூமியின் அகலம் 12,742 கி.மீ. ஒளி ஒரு வினாடியில் அதை 7 முறை சுற்றிவிடும்.') },
  { name: bi('Moon’s orbit', 'நிலாவின் சுற்றுப்பாதை'), size: 7.69e8, kind: 'region', color: '#d1d5db', fact: bi('The Moon is 384,000 km away: about 30 Earths lined up.', 'நிலா 3,84,000 கி.மீ தொலைவில் உள்ளது: சுமார் 30 பூமிகளை வரிசையாக வைத்தது போல.') },
  { name: bi('Sun', 'சூரியன்'), size: 1.39e9, kind: 'body', color: '#fbbf24', fact: bi('The Sun is 109 Earths wide: the Moon’s whole orbit would fit inside it! Over a million Earths could fit inside the Sun.', 'சூரியனின் அகலம் 109 பூமிகள்: நிலாவின் முழுச் சுற்றுப்பாதையும் அதற்குள் அடங்கும்! 10 லட்சத்துக்கும் மேற்பட்ட பூமிகள் சூரியனுக்குள் அடங்கும்.') },
  { name: bi('Earth’s orbit', 'பூமியின் சுற்றுப்பாதை'), size: 2.99e11, kind: 'region', color: '#3b82f6', fact: bi('Earth orbits 150 million km from the Sun (1 AU). Sunlight takes 8 minutes to reach us.', 'பூமி சூரியனிலிருந்து 15 கோடி கி.மீ (1 AU) தொலைவில் சுற்றுகிறது. சூரிய ஒளி நம்மை அடைய 8 நிமிடம்.') },
  { name: bi('Neptune’s orbit', 'நெப்டியூனின் சுற்றுப்பாதை'), size: 9e12, kind: 'region', color: '#60a5fa', fact: bi('The planets end at Neptune, 30 AU out. Light takes 4 hours to get there.', '30 AU தொலைவில் நெப்டியூனுடன் கோள்கள் முடிகின்றன. ஒளி அங்கே செல்ல 4 மணி நேரம்.') },
  { name: bi('Oort Cloud', 'ஊர்ட் மேகம்'), size: 3e16, kind: 'region', color: '#a5b4fc', fact: bi('A huge shell of icy comets, perhaps 1.5 light-years out. The edge of the Sun’s family.', 'பனி வால்மீன்களின் மிகப்பெரிய கூடு; ஒருவேளை 1.5 ஒளியாண்டு வரை. சூரியக் குடும்பத்தின் எல்லை.') },
  { name: bi('Nearest stars', 'அருகிலுள்ள விண்மீன்கள்'), size: 1.6e17, kind: 'region', color: '#fde68a', fact: bi('Proxima Centauri is 4.2 light-years away. Our fastest probe would need ~70,000 years.', 'பிராக்சிமா சென்டாரி 4.2 ஒளியாண்டு தொலைவில் உள்ளது. நம் விண்கலம் செல்ல ~70,000 ஆண்டுகள் ஆகும்.') },
  { name: bi('Milky Way', 'பால்வெளி'), size: 9.5e20, kind: 'galaxy', color: '#c4b5fd', fact: bi('Our galaxy: about 100,000 light-years across, with 100–400 billion stars.', 'நம் விண்மீன் திரள்: அகலம் சுமார் 1,00,000 ஒளியாண்டு; 10,000–40,000 கோடி விண்மீன்கள்.') },
  { name: bi('Local Group', 'உள்ளூர்த் தொகுதி'), size: 9.5e22, kind: 'region', color: '#f0abfc', fact: bi('The Milky Way, Andromeda and ~80 smaller galaxies, about 10 million light-years across.', 'பால்வெளி, ஆண்ட்ரோமெடா, ~80 சிறிய திரள்கள்; அகலம் சுமார் 1 கோடி ஒளியாண்டு.') },
  { name: bi('Laniakea Supercluster', 'லானியாகேயா பெருங்கொத்து'), size: 4.9e24, kind: 'region', color: '#fca5a5', fact: bi('“Immeasurable heaven”: about 100,000 galaxies flowing together, 500 million light-years across.', '“அளவிட முடியாத வானம்”: ஒன்றாக நகரும் சுமார் 1,00,000 திரள்கள்; அகலம் 50 கோடி ஒளியாண்டு.') },
  { name: bi('Observable Universe', 'காணக்கூடிய பிரபஞ்சம்'), size: 8.8e26, kind: 'region', color: '#fb923c', fact: bi('93 billion light-years across: as far as light has had time to reach us since the Big Bang.', 'அகலம் 9,300 கோடி ஒளியாண்டு: பெருவெடிப்பிலிருந்து ஒளி நம்மை வந்தடைய நேரம் கிடைத்த தொலைவு வரை.') },
]

const isSolid = (o: Obj) => o.kind !== 'region'

function Shape({ o, r, dx = 0 }: { o: Obj; r: number; dx?: number }) {
  const cx = W / 2 + dx
  const cy = H / 2
  switch (o.kind) {
    case 'person':
      return (
        <g stroke={o.color} strokeWidth={Math.max(1, r * 0.08)} strokeLinecap="round" fill="none">
          <circle cx={cx} cy={cy - r * 0.8} r={r * 0.17} fill={o.color} />
          <line x1={cx} y1={cy - r * 0.6} x2={cx} y2={cy + r * 0.2} />
          <line x1={cx} y1={cy + r * 0.2} x2={cx - r * 0.25} y2={cy + r} />
          <line x1={cx} y1={cy + r * 0.2} x2={cx + r * 0.25} y2={cy + r} />
          <line x1={cx - r * 0.4} y1={cy - r * 0.3} x2={cx + r * 0.4} y2={cy - r * 0.3} />
        </g>
      )
    case 'dome':
      return (
        <g fill={o.color} opacity={0.9}>
          <rect x={cx - r * 0.9} y={cy - r * 0.1} width={r * 1.8} height={r * 1.1} />
          <circle cx={cx} cy={cy - r * 0.35} r={r * 0.45} />
          <rect x={cx - r * 0.03} y={cy - r} width={r * 0.06} height={r * 0.25} />
          {[-1.15, 1.15].map((k) => <rect key={k} x={cx + k * r - r * 0.04} y={cy - r * 0.6} width={r * 0.08} height={r * 1.6} />)}
        </g>
      )
    case 'mountain':
      return (
        <g>
          <path d={`M ${cx - r * 1.8} ${cy + r} L ${cx} ${cy - r} L ${cx + r * 1.8} ${cy + r} Z`} fill={o.color} />
          <path d={`M ${cx - r * 0.45} ${cy - r * 0.5} L ${cx} ${cy - r} L ${cx + r * 0.45} ${cy - r * 0.5} Z`} fill="#fff" />
        </g>
      )
    case 'galaxy':
      return (
        <g>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.92} fill="url(#p10-gal)" />
          {[0, 1].map((k) => (
            <path key={k} d={`M ${cx} ${cy} ${Array.from({ length: 40 }, (_, i) => { const t = i / 39; const a = k * Math.PI + t * 5; return `L ${cx + Math.cos(a) * r * t * 0.95} ${cy + Math.sin(a) * r * t * 0.85}` }).join(' ')}`} fill="none" stroke="#e9d5ff" strokeOpacity={0.35} strokeWidth={Math.max(1, r * 0.08)} strokeLinecap="round" />
          ))}
          <circle cx={cx} cy={cy} r={r * 0.12} fill="#fde68a" opacity={0.8} />
        </g>
      )
    case 'body':
      return <circle cx={cx} cy={cy} r={r} fill={o.color} />
    case 'region':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={o.color} fillOpacity={0.06} stroke="#03040b" strokeOpacity={0.6} strokeWidth={5} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={o.color} strokeWidth={2.5} strokeDasharray="6 5" />
        </g>
      )
  }
}

/** The 3D version of an object; orbits and regions stay as drawings. */
function solid(o: Obj, r: number, dx: number, z: number): Item | null {
  const x = W / 2 + dx
  const y = H / 2
  switch (o.kind) {
    case 'person':
      return { k: 'person', x, y: y + r, h: r * 2, color: o.color, z }
    case 'dome':
      return { k: 'taj', x, y: y + r, h: r * 2, z }
    case 'mountain':
      return { k: 'cone', x, y: y + r, r: r * 1.8, h: r * 2, color: o.color, z, snow: true }
    case 'body': {
      const at = { x, y, r, z, depth: 40 }
      if (o.name[0] === 'Sun') return { k: 'sun', ...at, detail: r > 60 ? 4 : 1 }
      return o.name[0] === 'Earth' ? { k: 'earth', ...at, detail: r > 40 ? 5 : 2 } : { k: 'moon', ...at }
    }
    case 'galaxy':
      return { k: 'galaxy', type: 'MilkyWay', x, y, r, z, depth: 40, pitch: 67 }
    default:
      return null
  }
}

function fmtLightTime(m: number) {
  const s = m / C
  if (s < 1e-6) return bi(`${(s * 1e9).toPrecision(2)} nanoseconds`, `${(s * 1e9).toPrecision(2)} நானோவினாடி`)
  if (s < 1e-3) return bi(`${(s * 1e6).toPrecision(2)} microseconds`, `${(s * 1e6).toPrecision(2)} மைக்ரோவினாடி`)
  if (s < 1) return bi(`${(s * 1000).toPrecision(2)} milliseconds`, `${(s * 1000).toPrecision(2)} மில்லிவினாடி`)
  if (s < 120) return bi(`${s.toPrecision(2)} seconds`, `${s.toPrecision(2)} வினாடி`)
  if (s < 7200) return bi(`${Math.round(s / 60)} minutes`, `${Math.round(s / 60)} நிமிடம்`)
  if (s < 86400 * 2) return bi(`${Math.round(s / 3600)} hours`, `${Math.round(s / 3600)} மணி நேரம்`)
  if (s < YEAR) return bi(`${Math.round(s / 86400)} days`, `${Math.round(s / 86400)} நாட்கள்`)
  const y = s / YEAR
  if (y < 1e6) return bi(`${y.toLocaleString(undefined, { maximumSignificantDigits: 2 })} years`, `${y.toLocaleString('en-IN', { maximumSignificantDigits: 2 })} ஆண்டுகள்`)
  if (y < 1e9) return bi(`${Math.round(y / 1e6)} million years`, `${taBig(Math.round(y / 1e6) * 1e6)} ஆண்டுகள்`)
  return bi(`${(y / 1e9).toFixed(0)} billion years`, `${taBig(Math.round(y / 1e9) * 1e9)} ஆண்டுகள்`)
}

export function PowersOfTenSlide() {
  const { lang, t } = useLang()
  const [z, setZ] = useState(Z_MIN)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => {
    const n = Math.min(Z_MAX, z + dt * 1.1)
    setZ(n)
    if (n >= Z_MAX) setPlaying(false)
  })

  const view = 10 ** z // metres across the picture
  const px = (m: number) => (m / 2 / view) * W
  const offset = (o: Obj) => {
    const host = o.beside && OBJECTS.find((b) => b.name[0] === o.beside)
    return host ? px(host.size) + px(o.size) + 12 : 0
  }
  const visible = OBJECTS.filter((o) => px(o.size) > 2 && px(o.size) < W * 3)
  // The "star" of the moment: the object whose size best fills the view
  const featured = OBJECTS.reduce((best, o) => (Math.abs(Math.log10(o.size / (view * 0.4))) < Math.abs(Math.log10(best.size / (view * 0.4))) ? o : best))
  // Biggest first, so smaller things are drawn on top
  const drawOrder = [...visible].sort((a, b) => b.size - a.size)

  const items: Item[] = drawOrder.flatMap((o, i) => solid(o, px(o.size), offset(o), i * 45) ?? [])

  return (
    <DemoSlide
      notesBeside
      kicker="Scale of the Universe"
      title={t('Powers of ten', 'பத்தின் அடுக்குகள்')}
      lead={<>{lang === 'ta' ? <>உங்களிடமிருந்து தொடங்கி விலகிச் செல்லுங்கள். ஒவ்வொரு படியும் காட்சியை <strong className="text-star">10 மடங்கு அகலமாக்கும்</strong>. தொலைவுகள் விரைவில் மிகப் பெரிதாகி, <Term id="light-year">ஒளியாண்டுகளில்</Term> அளக்க வேண்டியிருக்கும்.</> : <>Start with yourself and zoom out. Each step on the slider makes the picture <strong className="text-star">10 times wider</strong>. Distances soon become so large we measure them in <Term id="light-year">light-years</Term>.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D
            viewBox={VIEW}
            className="w-full"
            label={t(`View ${length(view)[0]} wide, showing ${featured.name[0]}`, `காட்சியின் அகலம் ${length(view)[1]}: ${featured.name[1]}`)}
            items={items}
            under={
            <defs>
              <radialGradient id="p10-gal"><stop offset="0%" stopColor="#c4b5fd" stopOpacity={0.55} /><stop offset="100%" stopColor="#c4b5fd" stopOpacity={0} /></radialGradient>
            </defs>
            }
          >
            {(flat) => (<>
              {flat && drawOrder.filter(isSolid).map((o) => <Shape key={o.name[0]} o={o} r={px(o.size)} dx={offset(o)} />)}
              {/* Orbits go on top, so a bigger body behind them cannot hide them */}
              {drawOrder.filter((o) => o.kind === 'region').map((o) => <Shape key={o.name[0]} o={o} r={px(o.size)} dx={offset(o)} />)}
              {visible.map((o) => {
                const r = px(o.size)
                const big = r > H / 2 - 30
                if (r < 6 || (big && o !== featured) || r > W) return null
                const below = o.kind === 'person' || o.kind === 'dome' || o.kind === 'mountain'
                const y = big ? 28 : below ? H / 2 + r + 22 : H / 2 - r - 10
                return (
                  <text key={o.name[0]} x={big ? 16 : W / 2 + offset(o)} y={y} fill={o.color} fontSize={o === featured ? 20 : 18} fontWeight={o === featured ? 700 : 500} textAnchor={big ? 'start' : 'middle'} stroke="#03040b" strokeWidth={4} paintOrder="stroke">
                    {t(...o.name)}
                  </text>
                )
              })}
            {/* Scale bar: a tenth of the width */}
            <line x1={20} y1={H - 20} x2={20 + W / 10} y2={H - 20} stroke="#fff" strokeWidth={2} />
            <line x1={20} y1={H - 26} x2={20} y2={H - 14} stroke="#fff" strokeWidth={2} />
            <line x1={20 + W / 10} y1={H - 26} x2={20 + W / 10} y2={H - 14} stroke="#fff" strokeWidth={2} />
            <text x={20 + W / 10 + 8} y={H - 14} fill="#fff" fontSize={18}>{t(...length(view / 10))}</text>
            </>)}
          </Stage3D>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <Stat label={t('Width of view', 'காட்சியின் அகலம்')} value={t(...length(view))} hint={<>10<sup>{z.toFixed(1)}</sup> {t('metres', 'மீட்டர்')}</>} />
              <PlayButton playing={playing} onToggle={() => { if (z >= Z_MAX) setZ(Z_MIN); setPlaying((p) => !p) }} />
            </div>
            <Slider label={t('Zoom out', 'விலகிச் செல்')} value={z} min={Z_MIN} max={Z_MAX} step={0.05} onChange={(v) => { setPlaying(false); setZ(v) }} display={`×10^${Math.floor(z)}`} accent="#fb923c" />
          </Panel>
          <Callout color={featured.color}>{t(...featured.name)}</Callout>
          <Panel>
            <p className="text-dim">{t(...featured.fact)}</p>
            <p className="mt-2 text-sm text-dim">{t('Light takes', 'ஒளி இதைக் கடக்க:')} <span className="text-star">{t(...fmtLightTime(featured.size))}</span>{t(' to cross it.', '')}</p>
          </Panel>
          <BasicOnly>
            <Panel>
              <p className="text-dim">{t('Try it: shout out the name of each object before it appears. The jump from the Solar System to the nearest star is the biggest surprise: space is mostly empty.', 'முயன்று பாருங்கள்: ஒவ்வொரு பொருளும் தோன்றும் முன் அதன் பெயரைச் சொல்லுங்கள். சூரியக் குடும்பத்திலிருந்து அருகிலுள்ள விண்மீனுக்கான தாவலே மிகப்பெரிய வியப்பு: விண்வெளி பெரும்பாலும் வெற்றிடம்.')}</p>
            </Panel>
          </BasicOnly>
          <Advanced title={t('Why 93 billion, not 27.6?', 'ஏன் 9,300 கோடி? 2,760 கோடி இல்லையா?')}>
            <p>{lang === 'ta' ? <>பிரபஞ்சத்தின் வயது 1,380 கோடி ஆண்டுகள்; ஆனால் நாம் காணும் எல்லை எல்லாத் திசையிலும் ~4,600 கோடி ஒளியாண்டு தொலைவில் உள்ளது. மிகப் பழைய ஒளி நம்மை நோக்கிப் பயணித்தபோதே விண்வெளி விரிந்து, அதன் மூலத்தை மேலும் தொலைவுக்குக் கொண்டுசென்றது. உங்களிடமிருந்து காணக்கூடிய பிரபஞ்சத்தின் எல்லை வரை சுமார் 10<sup>27</sup> மடங்கு.</> : <>The Universe is 13.8 billion years old, yet the edge of what we can see is ~46 billion light-years away in every direction. While the oldest light was travelling to us, space kept expanding, carrying its source much farther away. From you to the edge of the observable Universe is a factor of about 10<sup>27</sup>: a billion billion billion.</>}</p>
          </Advanced>
        </>
      }
    />
  )
}
