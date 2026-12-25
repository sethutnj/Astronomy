import { useId } from 'react'
import { PLANET_NAMES } from '../data/planetNames'
import type { SkyEvent } from '../data/skyEvents'
import { useLang } from '../hooks/useLang'
import { bodySpot, moonAngle, moonLook, starSpot, type PlanetName } from '../lib/sky'
import { at, nearestFacing, type SkyTarget } from '../lib/skyView'
import { DawnArt } from '../topics/concept/DawnScene'
import type { View } from '../topics/concept/scene'
import { Vimana } from '../topics/concept/Vimana'
import { MoonDisc } from './MoonDisc'
import { SkyPicture } from './SkyPicture'

const RAD = Math.PI / 180
const GLOW: Record<PlanetName, readonly [color: string, r: number]> = { mercury: ['#d8d0c4', 4], venus: ['#fffbe8', 8], mars: ['#ff9a62', 5], jupiter: ['#ffe9c4', 7], saturn: ['#f3dca0', 5] }

/** What binoculars would show: two bodies at their true distance and angle, 2.4 degrees from edge to edge. */
function CloseUp({ ms, a, b, x }: { ms: number; a: SkyTarget; b: SkyTarget; x: number }) {
  const { t } = useLang()
  const clip = useId()
  const [R, y] = [112, 146]
  const deg = R / 1.2
  const [p, q] = [bodySpot(a, ms), bodySpot(b, ms)]
  const dx = (q.az - p.az) * Math.cos(p.alt * RAD) * deg
  const dy = -(q.alt - p.alt) * deg
  const age = moonAngle(ms) * RAD
  const look = moonLook(ms, bodySpot('moon', ms).az).sun
  const draw = (body: SkyTarget, cx: number, cy: number, side: number) => (
    <g key={body}>
      {body === 'moon' ? (
        // The disc is lit from the right, then turned to face the Sun
        <g transform={`rotate(${(-Math.atan2(look[1], look[0]) / RAD).toFixed(1)} ${cx} ${cy})`}><MoonDisc angle={age > Math.PI ? 2 * Math.PI - age : age} r={0.26 * deg} cx={cx} cy={cy} /></g>
      ) : (
        <><circle cx={cx} cy={cy} r={GLOW[body][1] * 2.6} fill={GLOW[body][0]} opacity={0.2} /><circle cx={cx} cy={cy} r={GLOW[body][1]} fill={GLOW[body][0]} /></>
      )}
      <text x={cx} y={cy + side * (body === 'moon' ? 42 : 30) + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill="#fff">{body === 'moon' ? t('Moon', 'நிலா') : t(...PLANET_NAMES[body])}</text>
    </g>
  )
  const below = dy >= 0 ? 1 : -1
  return (
    <g>
      <clipPath id={clip}><circle cx={x} cy={y} r={R} /></clipPath>
      <circle cx={x} cy={y} r={R} fill="#0a0e28" />
      <g clipPath={`url(#${clip})`}>
        {draw(a, x - dx / 2, y - dy / 2, -below)}
        {draw(b, x + dx / 2, y + dy / 2, below)}
      </g>
      <circle cx={x} cy={y} r={R} fill="none" stroke="var(--color-tasc)" strokeWidth={2.5} />
      <text x={x} y={y + R + 26} textAnchor="middle" fontSize={18} fontWeight={600} fill="#fff" stroke="#0a0d22" strokeWidth={4} paintOrder="stroke">{t('In binoculars', 'இருகண்ணோக்கியில்')}</text>
    </g>
  )
}

const ECLIPSE_VIEW: View = [800, 130, 800, 480]
/** The Moon at 4:55 pm on 2 August 2027 from Thanjavur, in Sun radii. */
const ECLIPSE_MOON = { x: -0.777, y: -0.674, k: 1.068 }

function EclipsePicture() {
  const { t } = useLang()
  return (
    <svg viewBox={ECLIPSE_VIEW.join(' ')} className="w-full rounded-xl" role="img" aria-label={t('The Sun with its lower left half covered by the Moon', 'கீழ் இடப்பக்கம் பாதி மறைக்கப்பட்ட சூரியன்')}>
      <DawnArt light={0.95} sun={{ x: 1110, up: 262, r: 118, moon: ECLIPSE_MOON }} view={ECLIPSE_VIEW}><Vimana x={1360} y={606} h={190} /></DawnArt>
      <text x={1110} y={500} textAnchor="middle" fontSize={20} fontWeight={700} fill="#fff" stroke="#3a1c26" strokeWidth={4} paintOrder="stroke">{t('4:55 pm, drawn enlarged', 'மாலை 4:55, பெரிதாக்கிய படம்')}</text>
    </svg>
  )
}

/** Three upright things in noon sunlight, each standing on its own shadow. */
function ZeroShadowPicture() {
  const { t } = useLang()
  const post = (x: number, y: number, w: number, h: number, color: string) => (
    <g key={x}>
      <ellipse cx={x} cy={y} rx={w * 0.52} ry={w * 0.15} fill="#3b2716" />
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={color} />
      <rect x={x + w * 0.18} y={y - h} width={w * 0.32} height={h} fill="#000" opacity={0.18} />
      <ellipse cx={x} cy={y - h} rx={w / 2} ry={w * 0.14} fill="#fff6dc" />
    </g>
  )
  return (
    <svg viewBox="0 0 1000 600" className="w-full rounded-xl" role="img" aria-label={t('The Sun straight overhead and three upright posts without shadows', 'தலைக்கு நேர் மேலே சூரியன்; நிழல் இல்லாத மூன்று கம்பங்கள்')}>
      <defs>
        <linearGradient id="noon-sky" x2="0" y2="1"><stop offset="0" stopColor="#1c6fb5" /><stop offset="1" stopColor="#a5d8ee" /></linearGradient>
        <linearGradient id="noon-ground" x2="0" y2="1"><stop offset="0" stopColor="#c99a62" /><stop offset="1" stopColor="#a87443" /></linearGradient>
        <radialGradient id="noon-sun"><stop offset="0" stopColor="#fff" /><stop offset=".2" stopColor="#fff3bf" /><stop offset=".45" stopColor="#ffe08a" stopOpacity=".45" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1000} height={600} fill="url(#noon-sky)" />
      <rect y={400} width={1000} height={200} fill="url(#noon-ground)" />
      <path d="M500 90V492" stroke="#fff" strokeWidth={3} strokeDasharray="4 12" opacity={0.75} />
      <circle cx={500} cy={62} r={150} fill="url(#noon-sun)" />
      {post(300, 470, 44, 150, '#6ec3ff')}
      {post(500, 500, 62, 215, '#f47721')}
      {post(700, 470, 44, 150, '#4ade9b')}
      <text x={500} y={560} textAnchor="middle" fontSize={26} fontWeight={700} fill="#2a190b">{t('No shadow at the side', 'பக்கத்தில் நிழல் இல்லை')}</text>
    </svg>
  )
}

/** The sky at the best moment of an event, as seen from Thanjavur. */
export function EventPicture({ event }: { event: SkyEvent }) {
  const { show, at: ms } = event
  if (show === 'eclipse') return <EclipsePicture />
  if (show === 'zero-shadow') return <ZeroShadowPicture />
  if ('radiant' in show) return <SkyPicture ms={ms} facing={nearestFacing(starSpot(show.radiant[0], show.radiant[1], ms).az)} radiant={show.radiant} />
  const spot = bodySpot(show.body, ms)
  const facing = nearestFacing(spot.az)
  const x = at(spot, facing)?.[0] ?? 0
  return (
    <SkyPicture ms={ms} facing={facing} target={show.body} unnamed={show.body === 'moon' && show.beside !== 'moon' ? show.beside : undefined}>
      {show.beside && <CloseUp ms={ms} a={show.body} b={show.beside} x={x > 500 ? 150 : 850} />}
    </SkyPicture>
  )
}
