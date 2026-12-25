/** Where the Big Temple's tower stands in the picture, and its measures: about twice as tall as it is wide. */
const CX = 236
const GROUND = 197
const WALL = 25
const TIERS = 13
const TIER_TOP = GROUND - 4 - WALL
const STEP = 4.3
const half = (i: number) => 23 - (i * 16) / TIERS

/** One storey of the tower, lit on the left and in shade on the right, with a ledge along its top. */
function Tier({ i }: { i: number }) {
  const y = TIER_TOP - i * STEP
  const w = half(i)
  const edge = CX + w * 0.28
  return (
    <g>
      <path d={`M${CX - w} ${y}h${w * 1.28}v${-STEP}h${-w * 1.28 + 0.9}z`} fill={i % 2 ? '#e9ab6c' : '#d9945a'} />
      <path d={`M${edge} ${y}H${CX + w}l-0.900 ${-STEP}H${edge}z`} fill={i % 2 ? '#94504f' : '#824349'} />
      <path d={`M${CX - w - 0.6} ${y - STEP}H${edge}v1.100H${CX - w - 0.6}z`} fill="#ffd9a0" />
      <path d={`M${edge} ${y - STEP}H${CX + w + 0.6}v1.100H${edge}z`} fill="#b56a5a" />
    </g>
  )
}

const STARS = [[20, 112, 0.9], [44, 98, 0.7], [118, 104, 1], [140, 124, 0.8], [160, 101, 0.9], [298, 72, 1], [306, 112, 0.8], [178, 138, 0.7], [128, 146, 0.8], [18, 146, 0.8], [290, 30, 0.8], [168, 12, 0.7], [216, 18, 0.8], [306, 48, 0.7]]
// Orion, the Mirugasirisham of the Sangam poems
const ORION = [[70, 104], [96, 108], [79, 124.500], [84, 123], [89, 121.500], [74, 143], [100, 140]]
const LINES = [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1], [5, 6]]

/** A palmyra: a slim trunk under a round head of stiff fan leaves. */
function Palm({ x, y, h }: { x: number; y: number; h: number }) {
  const r = h * 0.3
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-1.500 0L-0.800 ${-h}H0.800L1.800 0z`} fill="#3a1f3f" />
      {[-200, -172, -144, -118, -92, -66, -38, -10, 18].map((a, i) => (
        <path key={a} transform={`translate(0 ${-h}) rotate(${a})`} d={`M0 0L${r * 0.75} ${-r * 0.2}L${r} 0L${r * 0.75} ${r * 0.2}z`} fill={i % 2 ? '#1f6b5e' : '#2f8f74'} />
      ))}
    </g>
  )
}

/** Someone looking up; `arm` points at the sky. */
const Watcher = ({ x, y, s, color, arm }: { x: number; y: number; s: number; color: string; arm?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-2 0L-1.700 -6H1.700L2 0H0.600L0 -4L-0.600 0z" fill="#1a1030" />
    <path d="M-2.300 -5.500L-1.700 -11.500H1.700L2.300 -5.500z" fill={color} />
    {arm && <path d="M-1.200 -11L-6.500 -15.500" stroke={color} strokeWidth="1.300" strokeLinecap="round" />}
    <circle cy="-13.600" r="1.900" fill="#8a5038" />
  </g>
)

/** The Big Temple of Thanjavur under a full Moon, for the Tamil Astronomy card. Fills its box from the bottom up. */
export function TempleNight({ className, label }: { className?: string; label: string }) {
  const top = TIER_TOP - TIERS * STEP
  return (
    <svg viewBox="0 0 320 216" preserveAspectRatio="xMaxYMax slice" className={className} role="img" aria-label={label} data-view="flat">
      <defs>
        <linearGradient id="tn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0d2a" /><stop offset="0.500" stopColor="#1a1a48" /><stop offset="0.900" stopColor="#4a3566" /><stop offset="1" stopColor="#5d4070" />
        </linearGradient>
        <radialGradient id="tn-glow"><stop offset="0.450" stopColor="#ffe2a8" stopOpacity="0.250" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x="-400" y="-400" width="1120" height="410" fill="#0b0d2a" />
      <rect x="-400" width="1120" height="216" fill="url(#tn-sky)" />
      {STARS.map(([x, y, r]) => <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill="#fff4dc" />)}
      <g stroke="#bfe3ff" strokeOpacity="0.450" strokeWidth="0.600">
        {LINES.map(([a, b]) => <line key={`${a}-${b}`} x1={ORION[a][0]} y1={ORION[a][1]} x2={ORION[b][0]} y2={ORION[b][1]} />)}
      </g>
      {ORION.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i === 0 || i === 6 ? 2 : 1.5} fill={i === 0 ? '#ffb48a' : '#d8efff'} />)}

      {/* The Moon, cut in flat faces like the site's other bodies */}
      <circle cx={CX} cy="131" r="68" fill="url(#tn-glow)" />
      <path d="M236 91L256 96.500L271 111L276 131L271 151L256 165.500L236 171L216 165.500L201 151L196 131L201 111L216 96.500z" fill="#ffe9bd" />
      <path d="M236 91L256 96.500L271 111L254 120L236 108z" fill="#fff6dd" />
      <path d="M271 111L276 131L271 151L258 140L254 120z" fill="#ffdf9f" />
      <path d="M196 131L201 111L216 122L212 142L201 151z" fill="#f9d793" />
      <path d="M216 96.500L236 91L236 108L216 122L201 111z" fill="#fff0cd" />

      {/* Far hills */}
      <path d="M-400 190L0 188L34 176L66 184L104 172L142 185L180 178L214 188L262 180L296 186L320 176L720 184V216H-400z" fill="#33264f" />
      <path d="M34 176L66 184L52 192L20 190zM104 172L142 185L118 194L92 188zM296 186L320 176V192H290z" fill="#3f2e5c" />

      {/* The long hall in front of the tower */}
      <path d={`M150 ${GROUND}V183H214V${GROUND}z`} fill="#c98250" />
      <path d="M147 183L151 179.500H214V183z" fill="#ffd9a0" />
      {[155, 163, 171, 179, 187, 195, 203].map((x) => <path key={x} d={`M${x} ${GROUND}V187H${x + 4}V${GROUND}z`} fill="#5a2a45" />)}
      {/* Walls, thirteen storeys, dome and gold finial */}
      <path d={`M${CX - 27} ${GROUND}v-4h35v4z`} fill="#e9ab6c" /><path d={`M${CX + 8} ${GROUND}v-4h19v4z`} fill="#824349" />
      <path d={`M${CX - 23} ${GROUND - 4}v${-WALL}h29.400v${WALL}z`} fill="#d9945a" />
      <path d={`M${CX + 6.4} ${GROUND - 4}v${-WALL}h16.600v${WALL}z`} fill="#7c3f48" />
      <path d={`M${CX - 24.5} ${TIER_TOP + 12}h31v1.600h-31z`} fill="#ffd9a0" /><path d={`M${CX + 6.4} ${TIER_TOP + 12}h18.100v1.600h-18.100z`} fill="#b56a5a" />
      {[-19, -11, -3].map((dx) => <g key={dx} fill="#ffcf6b"><path d={`M${CX + dx} ${TIER_TOP + 9}v-5l1.700 -1.700l1.700 1.700v5z`} /><path d={`M${CX + dx} ${TIER_TOP + 23}v-5l1.700 -1.700l1.700 1.700v5z`} /></g>)}
      {Array.from({ length: TIERS }, (_, i) => <Tier key={i} i={i} />)}
      <path d={`M${CX - 5.5} ${top}v-3h11v3z`} fill="#a8605a" />
      <path d={`M${CX - 8} ${top - 3}l1 -5l4 -4.500h4.500l1 9.500z`} fill="#f2bd7e" />
      <path d={`M${CX + 2.5} ${top - 3}l-1 -9.500h1.500l4 4.500l1 5z`} fill="#9a5552" />
      <path d={`M${CX - 1.6} ${top - 12.5}l-0.600 -2.500l2.200 -4.500l2.200 4.500l-0.600 2.500z`} fill="#ffc53d" />

      {/* Near ground */}
      <path d="M-400 202L0 200L60 194L130 199L210 196L270 198L320 193L720 198V216H-400z" fill="#1d1734" />
      <path d="M0 200L60 194L84 206L30 216H0zM130 199L210 196L190 208L140 212zM270 198L320 193V210L292 208z" fill="#271e42" />
      <Palm x={24} y={203} h={48} /><Palm x={44} y={200} h={34} /><Palm x={296} y={201} h={42} />
      <Watcher x={114} y={204} s={1.15} color="#ff8a3d" arm /><Watcher x={124} y={204} s={0.9} color="#6ec3ff" />
    </svg>
  )
}
