import { rnd } from '../../components/ink/shape'
import { GREATEST, moonAt } from '../takkolam/art'
import { InkEclipse } from './InkEclipse'

/*
 * The three pictures on the concepts page, 1000 wide and 600 tall. A closed panel shows only the middle 300 or so,
 * so the subject stands there; the rest comes into view as the panel opens. Words cover the lowest third.
 */

const Stars = ({ seed, below = 600 }: { seed: number; below?: number }) => (
  <g fill="#fff">{Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rnd(i + seed) * 1000} cy={rnd(i + seed + 200) * below} r={0.5 + rnd(i + seed + 400) ** 3 * 1.6} opacity={0.25 + rnd(i + seed + 600) * 0.6} />)}</g>
)

const HEX = 38
/** Centre of each of Webb's eighteen mirrors, and its outline. */
const MIRRORS = [-2, -1, 0, 1, 2].flatMap((q) => [-2, -1, 0, 1, 2].filter((r) => Math.abs(q + r) <= 2 && (q !== 0 || r !== 0)).map((r) => {
  const [x, y] = [HEX * 1.5 * q, HEX * Math.sqrt(3) * (r + q / 2)]
  const points = Array.from({ length: 6 }, (_, i) => `${(x + (HEX - 1.6) * Math.cos((i * Math.PI) / 3)).toFixed(1)},${(y + (HEX - 1.6) * Math.sin((i * Math.PI) / 3)).toFixed(1)}`).join(' ')
  return { x, y, points }
}))

/** The gold mirror of the Webb telescope, catching starlight. */
export function TelescopeArt() {
  return (
    <g>
      <defs>
        <radialGradient id="pa-space" cx=".5" cy=".36" r=".62"><stop offset="0" stopColor="#24356f" /><stop offset=".55" stopColor="#0f1838" /><stop offset="1" stopColor="#070a16" /></radialGradient>
        <linearGradient id="pa-gold" gradientUnits="userSpaceOnUse" x1={-150} y1={-170} x2={150} y2={170}><stop offset="0" stopColor="#fff0bd" /><stop offset=".32" stopColor="#f0bd52" /><stop offset=".62" stopColor="#b9782a" /><stop offset="1" stopColor="#6d3f1c" /></linearGradient>
        <linearGradient id="pa-shine" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <linearGradient id="pa-ray" gradientUnits="userSpaceOnUse" x1={860} y1={-60} x2={500} y2={215}><stop offset="0" stopColor="#bcd6ff" stopOpacity="0" /><stop offset="1" stopColor="#e6f0ff" stopOpacity=".5" /></linearGradient>
      </defs>
      <rect width={1000} height={600} fill="url(#pa-space)" /><Stars seed={3} />
      <g fill="none" stroke="#a9bce8" strokeOpacity={0.13}>{[215, 290, 380, 480].map((r) => <circle key={r} cx={500} cy={205} r={r} />)}</g>
      <g stroke="url(#pa-ray)" strokeWidth={1.4}>{[-90, -45, 0, 45, 90].map((d) => <path key={d} d={`M${860 + d} ${-60 + d * 0.9}L${500 + d} ${205 + d * 0.9}`} />)}</g>
      <g transform="translate(500 188) rotate(-8) scale(0.9)">
        {MIRRORS.map((m, i) => (
          <g key={m.points}>
            <polygon points={m.points} fill="url(#pa-gold)" stroke="#2a1a10" strokeWidth={1.4} />
            <polygon points={m.points} fill="url(#pa-shine)" opacity={0.25 + rnd(i + 9) * 0.75} />
          </g>
        ))}
        <path d="M0 0V-172M0 0L-128 104M0 0L128 104" stroke="#0a0d19" strokeWidth={6} /><path d="M0 0V-172M0 0L-128 104M0 0L128 104" stroke="#8f9cbd" strokeWidth={1.6} />
        <circle r={15} fill="#10162c" stroke="#8f9cbd" strokeWidth={1.6} />
      </g>
    </g>
  )
}

const LINES = ['ஸ்வஸ்திஸ்ரீ கோவிராசகேசரி பன்மற்க்கு யாண்டு', 'இருபத்து நாலாவது ஆனித்தலைப்பிறையால் தீண்டின', 'நான்று திருவூறல் மாதேவர்க்கு மாரமரையர் மகனார்', 'பிரிதிபதியார் குடுத்த வெள்ளிக்கெண்டி நிரை', 'முன்நூற்று ஒருபத்தேழு கழஞ்சு', 'இது பன்மாஹேச்வரர் ரக்ஷை']

/** The eclipse the Takkolam inscription records, over the words of the stone. */
export function InscriptionArt() {
  return (
    <g>
      <defs><radialGradient id="pa-ember" cx=".5" cy=".34" r=".6"><stop offset="0" stopColor="#6b3216" /><stop offset=".5" stopColor="#25131b" /><stop offset="1" stopColor="#090912" /></radialGradient></defs>
      <rect width={1000} height={600} fill="url(#pa-ember)" />
      <g lang="ta" fontSize={42} fontWeight={600} textAnchor="middle" fill="#ffd9a3">
        {LINES.map((line, i) => <text key={line} x={500} y={62 + i * 70} opacity={i === 1 ? 0.5 : 0.17}>{line}</text>)}
      </g>
      <InkEclipse x={500} y={190} r={108} moon={moonAt(GREATEST).moon} />
    </g>
  )
}

const STONES = [
  { x: 268, h: 150, d: 'M-.2 .02L-.215 -.3L-.18 -.62L-.15 -.88L-.06 -.985L.04 -1L.12 -.93L.165 -.7L.2 -.36L.215 .02Z' },
  { x: 474, h: 292, d: 'M-.17 .02L-.19 -.34L-.165 -.7L-.1 -.93L.02 -1L.1 -.955L.135 -.76L.17 -.4L.19 .02Z' },
  { x: 742, h: 190, d: 'M-.23 .02L-.22 -.28L-.2 -.6L-.2 -.82L-.1 -.95L.05 -.98L.16 -1L.19 -.72L.2 -.34L.225 .02Z' },
]

/** Three standing stones with the Sun coming up behind the tallest. */
export function StonesArt() {
  return (
    <g>
      <defs>
        <linearGradient id="pa-dawn" x2="0" y2="1"><stop offset="0" stopColor="#0a1030" /><stop offset=".2" stopColor="#2b2454" /><stop offset=".36" stopColor="#8a3f4d" /><stop offset=".48" stopColor="#f0913f" /></linearGradient>
        <radialGradient id="pa-sun"><stop offset="0" stopColor="#fff3cf" /><stop offset=".2" stopColor="#ffd27a" stopOpacity=".85" /><stop offset=".5" stopColor="#ff9a3d" stopOpacity=".3" /><stop offset="1" stopColor="#ff9a3d" stopOpacity="0" /></radialGradient>
        <linearGradient id="pa-stone"><stop offset="0" stopColor="#0d0b18" /><stop offset=".6" stopColor="#1f1626" /><stop offset="1" stopColor="#7a4530" /></linearGradient>
      </defs>
      <rect width={1000} height={600} fill="url(#pa-dawn)" /><Stars seed={40} below={170} />
      <g transform="translate(0 -62)">
      <path d="M230 330Q500 -40 770 330" fill="none" stroke="#ffe2ad" strokeWidth={1.4} strokeDasharray="2 9" strokeLinecap="round" opacity={0.55} />
      <circle cx={532} cy={296} r={230} fill="url(#pa-sun)" /><circle cx={532} cy={296} r={44} fill="#fff6dc" />
      <path d="M0 338Q120 306 240 330T480 326T720 318T1000 334V600H0Z" fill="#4a2738" opacity={0.75} />
      <path d="M0 362Q160 346 330 358T690 352T1000 360V700H0Z" fill="#120d1c" />
      {STONES.map((s) => <path key={s.x} transform={`translate(${s.x} 392) scale(${s.h})`} d={s.d} fill="url(#pa-stone)" stroke="#ffb366" strokeWidth={1.3 / s.h} strokeOpacity={0.7} />)}
      </g>
    </g>
  )
}
